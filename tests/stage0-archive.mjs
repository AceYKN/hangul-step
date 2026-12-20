import assert from 'node:assert/strict'
import {createHash,webcrypto} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {archiveDirectory} from '../lib/curriculum-archive.mjs'
import {legacyCurriculumPaths,planCurriculumPublication,validatePublication} from '../lib/curriculum-publication.mjs'
import {curriculumPath,curriculumText} from '../lib/curriculum-release.mjs'
import {compileSite} from '../lib/site-build.mjs'
import {foundationStages,makeFoundationArchive} from '../lib/stage0-archive.mjs'

const sha=body=>createHash('sha256').update(body).digest('hex')
const legacy=compileSite()
const copy=data=>JSON.parse(JSON.stringify(data))
const full=compileSite({curriculumMode:'content-addressed',stage0Mode:'content-addressed'})
const legacyFiles=new Map([[curriculumPath,Buffer.from(curriculumText(legacy))],
 ...Object.entries(legacy.packets).map(([name,body])=>['stages/'+name,Buffer.from(body)])])
const frozenAliases=Object.fromEntries(legacyCurriculumPaths.map(path=>[path,sha(legacyFiles.get(path))]))
const fileEntries=files=>Object.entries(files).map(([name,body])=>[archiveDirectory+'/'+name,Buffer.from(body)])
const stage1Files=fileEntries(full.curriculumArchive)
const stage1Sha=stage1Files.find(([k])=>k.includes('/manifest.'))[0].split('.')[1]
const old=full.foundation
const active={version:2,mode:'content-addressed',active:stage1Sha,companion:null,frozenAliases,
 stage0:{active:old.pins,companion:null}}
const warming={version:2,mode:'legacy',active:null,companion:{role:'prepared',sha:stage1Sha},frozenAliases:null,
 stage0:{active:null,companion:{role:'prepared',pins:old.pins}}}
const files=new Map([...legacyFiles,...stage1Files,...fileEntries(old.files)])
const run=(site,policy,contents=files,names=[...contents.keys()]
 .filter(p=>p.startsWith(archiveDirectory+'/')).map(p=>p.split('/').at(-1)))=>
 planCurriculumPublication(site,policy,{archiveNames:names,read:path=>{
  assert(contents.has(path),'missing tested archive path: '+path)
  return contents.get(path)
 }})

assert.deepEqual(copy(full.v1Manifest),copy(legacy.v1Manifest),'authoring fixture still has exact legacy descriptor')
assert.deepEqual(full.packets,legacy.packets,'archive name does not change packet serialization')
assert.deepEqual(full.foundation,makeFoundationArchive(full))
assert(full.html.includes('const stageStore=createStageStore('+JSON.stringify(old.listing).replaceAll('<','\\u003c')+',undefined,"content-addressed")'))
assert.equal(run(legacy,warming).stage0Mode,'legacy')
const selected=run(full,active)
assert.equal(selected.stage0Mode,'content-addressed')
assert.deepEqual(Object.entries(selected.stage0),old.listing.published.map(p=>[p.stage,p.url.slice(2)]))
for(const path of Object.values(selected.stage0))assert.equal(sha(files.get(path)),path.split('.')[1])
assert.throws(()=>run(full,warming),/Stage 0 mode/)
assert.throws(()=>run(legacy,active),/Stage 0 mode/)

function advance(stage,mutate){
 const oldBody=full.packets[stage+'.json']
 const parsed=JSON.parse(oldBody)
 mutate(parsed)
 const body=JSON.stringify(parsed)+'\n',pin=sha(body)
 const site={...full,packets:{...full.packets,[stage+'.json']:body},
  v1Manifest:{...full.v1Manifest,published:full.v1Manifest.published.map(p=>p.stage===stage?
   {...p,sha:pin,bytes:Buffer.byteLength(body),url:'./stages/'+stage+'.json?v='+pin.slice(0,16)}:p)}}
 return {...site,foundation:makeFoundationArchive(site)}
}

// A Stage 0-only course prose edit retains the Stage 1 pin and one deduplicated
// unchanged volume. A prepared pair cannot change the active shell by itself.
const next=advance('stage-0a',p=>{p.lessons[59].course.steps[7][2]+='（测试演练）'})
const overlap=new Map([...files,...fileEntries(next.foundation.files)])
assert.equal(next.foundation.pins['stage-0b'],old.pins['stage-0b'])
assert.deepEqual(Object.keys(next.foundation.pins),foundationStages)
const prepared={...active,stage0:{active:old.pins,companion:{role:'prepared',pins:next.foundation.pins}}}
const promoted={...active,stage0:{active:next.foundation.pins,companion:{role:'previous',pins:old.pins}}}
assert.deepEqual(run(full,prepared,overlap).stage0,selected.stage0)
const forward=run(next,promoted,overlap)
assert.notEqual(forward.stage0['stage-0a'],selected.stage0['stage-0a'])
assert.equal(forward.stage0['stage-0b'],selected.stage0['stage-0b'])
assert.equal(forward.manifest,selected.manifest)
assert.equal(forward.stage1,selected.stage1)
assert.throws(()=>run(next,prepared,overlap),/active Stage 0 must exactly match/)
assert.throws(()=>run(full,active,overlap),/pinned snapshot set/)
const missing=new Map(overlap)
missing.delete(selected.stage0['stage-0a'])
assert.throws(()=>run(next,promoted,missing),/missing tested archive path/)
const noUpgradeStage0={...active,stage0:{active:null,companion:null}}
const curriculumOnly=compileSite({curriculumMode:'content-addressed'})
assert.throws(()=>run({...curriculumOnly,packets:next.packets},noUpgradeStage0,
 new Map([...legacyFiles,...stage1Files])),/Stage 0 still uses its frozen alias/)

for(const path of legacyCurriculumPaths){
 const changed=new Map(overlap)
 changed.set(path,Buffer.concat([changed.get(path),Buffer.from(' ')]))
 assert.throws(()=>run(next,promoted,changed),/frozen alias/)
}
const poisoned=new Map(overlap)
poisoned.set(forward.stage0['stage-0a'],files.get(selected.stage0['stage-0a']))
assert.throws(()=>run(next,promoted,poisoned),/Stage 0 archive digest/)
for(const mutate of [
 p=>p.lessons[59].course.write.reverse(),
 p=>p.lessons[59].guide.variants[0][1]+='!',
 p=>p.lessons[59].course.steps[7][0]='아',
 p=>p.lessons[59].course.lessonId='different',
 p=>p.stage='stage-0b',
 p=>p.lessons.reverse()
]){
 const bad=advance('stage-0a',mutate),content=new Map([...files,...fileEntries(bad.foundation.files)])
 assert.throws(()=>run(full,{...active,stage0:{active:old.pins,companion:{role:'prepared',pins:bad.foundation.pins}}},content),
  /preserve grading and media|stable lesson metadata|packet partition/)
}
for(const change of [
 p=>p.version=3,p=>delete p.stage0.active,p=>p.stage0.active['stage-2']='0'.repeat(64),
 p=>p.stage0.active['stage-0b']+='\n',p=>p.stage0.companion={role:'previous',pins:p.stage0.active}
]){
 const broken=copy(active)
 change(broken)
 assert.throws(()=>validatePublication(broken))
}
assert.throws(()=>validatePublication({...warming,stage0:{...warming.stage0,active:old.pins}}),/requires frozen legacy aliases/)

const source=readFileSync('src/stage-loader.js','utf8')
const factory=runInNewContext(source+'\n;createStageStore',{crypto:webcrypto,TextDecoder})
const bodyFor=path=>Buffer.from(old.files[path.split('/').at(-1)])
const arrayBuffer=body=>Uint8Array.from(body).buffer
for(const mutate of [
 x=>x.url='https://example.invalid/'+x.url.slice(2),x=>x.url=x.url.replace('./','//'),
 x=>x.url=x.url.replace('/stage-0a.','/../curriculum-assets/stage-0a.'),x=>x.url+='?x=0',
 x=>x.url=x.url.replace('stage-0a.','stage-0b.'),x=>x.url=x.url.replace(x.sha,x.sha.slice(0,16)),
 x=>x.url=x.url.replace(x.sha,x.sha.toUpperCase()),x=>x.sha+='\n',x=>x.url=legacy.v1Manifest.published[0].url
]){
 const invalid=copy(old.listing)
 mutate(invalid.published[0])
 assert.throws(()=>factory(invalid,()=>assert.fail('invalid descriptor must not fetch'),'content-addressed'))
}
assert.throws(()=>factory(copy(old.listing),undefined,'fallback'))
assert.throws(()=>factory(copy(old.listing),undefined,'legacy'))
assert.throws(()=>factory(copy(legacy.v1Manifest),undefined,'content-addressed'))
const requests=[]
const [p,q]=old.listing.published
let fail=true
const book=factory(copy(old.listing),async path=>{
 requests.push(path)
 const body=bodyFor(path)
 if(path===q.url&&fail){fail=false;body[body.length-2]^=1}
 return arrayBuffer(body)
},'content-addressed')
assert.equal(book.addressMode,'content-addressed')
const first=book.load(75)
assert.equal(first,book.load(0),'one in-flight exact file for the entire stage')
await first
const interrupted=book.load(76)
assert.equal(interrupted,book.load(115))
await assert.rejects(interrupted)
assert(book.ready(75)&&!book.ready(76)&&!book.ready(115))
assert.equal(book.course[76].steps,undefined)
assert.equal(book.guides[115],undefined)
await book.load(115)
assert(book.ready(76)&&book.ready(115))
assert.deepEqual(requests,[p.url,q.url,q.url],'failed digest refetches the same pin without an alias fallback')
for(const n of [116,206,665])await assert.rejects(book.load(n))
console.log('OK · Stage 0 strict immutable mode: exact pins, two generations, independent prepared pair, frozen aliases, legacy score compatibility, no fallback')
