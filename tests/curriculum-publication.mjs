import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {archiveDirectory,makeStage1Archive} from '../lib/curriculum-archive.mjs'
import {curriculumPath,curriculumText} from '../lib/curriculum-release.mjs'
import {legacyCurriculumPaths,planCurriculumPublication,validatePublication} from '../lib/curriculum-publication.mjs'
import {compileSite} from '../lib/site-build.mjs'

const sha=body=>createHash('sha256').update(body).digest('hex')
const legacy=compileSite()
const active=compileSite({curriculumMode:'content-addressed'})
const rawLegacy=new Map([[curriculumPath,Buffer.from(curriculumText(legacy))],
 ...Object.entries(legacy.packets).map(([name,body])=>['stages/'+name,Buffer.from(body)])])
const pinned=Object.fromEntries(legacyCurriculumPaths.map(path=>[path,sha(rawLegacy.get(path))]))
const archive=site=>{
 const names=Object.keys(site.curriculumArchive)
 const manifest=names.find(name=>name.startsWith('manifest.'))
 const manifestBody=site.curriculumArchive[manifest]
 return {names,sha:sha(manifestBody),files:Object.entries(site.curriculumArchive).map(([path,body])=>[archiveDirectory+'/'+path,Buffer.from(body)])}
}
const now=archive(active)
const files=new Map([...rawLegacy,...now.files])
const config={version:1,mode:'content-addressed',active:now.sha,companion:null,frozenAliases:pinned}
const run=(site,policy,files,names)=>planCurriculumPublication(site,policy,{
 archiveNames:names,read:path=>{assert(files.has(path),'missing publication asset: '+path);return files.get(path)}
})
const old={version:1,mode:'legacy',active:null,companion:null,frozenAliases:null}
assert.deepEqual(run(legacy,old,rawLegacy,[]),{mode:'legacy',manifest:curriculumPath,stage1:'stages/stage-1.json'})
assert.deepEqual(run(legacy,{...old,companion:{role:'prepared',sha:now.sha}},files,now.names),
 {mode:'legacy',manifest:curriculumPath,stage1:'stages/stage-1.json'})
assert.throws(()=>run(legacy,old,files,now.names),/pinned snapshot set/)
const promoted=run(active,config,files,now.names)
assert.equal(promoted.manifest,archiveDirectory+'/manifest.'+now.sha+'.json')
assert.equal(sha(files.get(promoted.stage1)),pinned['stages/stage-1.json'])

const currentStage=JSON.parse(active.packets['stage-1.json'])
currentStage.lessons[0].goal='这是一条用于私有发布演练的新课文目标。'
const nextPacket=JSON.stringify(currentStage)+'\n'
const nextSha=sha(nextPacket)
const next={...active,manifest:{...active.manifest,published:active.manifest.published.map(entry=>
 entry.stage==='stage-1'?{...entry,bytes:Buffer.byteLength(nextPacket),sha:nextSha,url:'./stages/stage-1.json?v='+nextSha.slice(0,16)}:entry)},
 packets:{...active.packets,'stage-1.json':nextPacket}}
next.curriculumArchive=makeStage1Archive(next)
const warm=archive(next)
const overlap=new Map([...files,...warm.files])
assert.equal(run(active,{...config,companion:{role:'prepared',sha:warm.sha}},overlap,[...now.names,...warm.names]).manifest,promoted.manifest)
const flipped={...config,active:warm.sha,companion:{role:'previous',sha:now.sha}}
assert.equal(run(next,flipped,overlap,[...now.names,...warm.names]).manifest,archiveDirectory+'/manifest.'+warm.sha+'.json')
assert.deepEqual(flipped.frozenAliases,pinned)
assert.throws(()=>run(next,config,files,now.names),/match the approved curriculum sources/)
assert.throws(()=>run(active,config,overlap,[...now.names,...warm.names]),/pinned snapshot set/)
assert.throws(()=>run(next,flipped,new Map([...rawLegacy,...warm.files]),warm.names),/missing publication asset/)
assert.throws(()=>run(active,config,files,[...now.names,'stage-2.'+'a'.repeat(64)+'.json']),/pinned snapshot set/)
assert.throws(()=>run(active,config,new Map([...files,[promoted.manifest,Buffer.from('{}')]]),now.names),/manifest digest/)
assert.throws(()=>run(active,config,new Map([...files,[promoted.stage1,Buffer.from('{}')]]),now.names),/stage digest/)
assert.throws(()=>run(active,config,new Map([...files,[[...rawLegacy.keys()][0],Buffer.from('{}')]]),now.names),/frozen alias/)
assert.throws(()=>run(active,config,new Map([...files,[curriculumPath,Buffer.concat([rawLegacy.get(curriculumPath),Buffer.from(' ')])]]),now.names),/frozen alias/)
assert.throws(()=>run({...active,packets:{...active.packets,'stage-0a.json':'changed'}},config,files,now.names),/Stage 0 still uses its frozen alias/)
assert.throws(()=>validatePublication({...config,active:now.sha+'\n'}),/active archive digest/)
assert.throws(()=>validatePublication({...config,companion:{role:'previous',sha:now.sha}}),/active archive digest/)
assert.throws(()=>validatePublication({...config,frozenAliases:{...pinned,'stages/stage-2.json':nextSha}}),/frozen alias fields/)
console.log('OK · tracked publication mode, validated archive pair, frozen aliases, no silent pointer advance')
