// Phase A is intentionally separate from the production build.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {cpSync,existsSync,mkdirSync,mkdtempSync,readdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname,join} from 'node:path'
import {archiveDirectory,makeStage1Archive} from '../lib/curriculum-archive.mjs'
import {compileSite} from '../lib/site-build.mjs'
import {curriculumPath,curriculumText,projectCurriculum} from '../lib/curriculum-release.mjs'
import {compilePublishedSite} from '../lib/curriculum-publication.mjs'

const sha256=body=>createHash('sha256').update(body).digest('hex')
const site=compileSite()
const canonical=new Map([['index.html',site.html],[curriculumPath,curriculumText(site)],
 ...Object.entries(site.packets).map(([name,text])=>['stages/'+name,text])]
 .map(([name,text])=>[name,Buffer.from(text)]))
const observed=new Map([...canonical.keys()].map(file=>[file,readFileSync(file)]))
const {publication}=compilePublishedSite()
const archived=makeStage1Archive(site)
const catalog=JSON.parse(canonical.get(curriculumPath).toString('utf8'))
const [stage]=catalog.stages
const stageName='stage-1.'+stage.sha+'.json'
const manifestName=Object.keys(archived).find(n=>n.startsWith('manifest.'))
assert.equal(manifestName,'manifest.'+sha256(archived[manifestName])+'.json')
assert.deepEqual(Object.keys(archived).sort(),[manifestName,stageName].sort())
assert(Buffer.from(archived[stageName]).equals(canonical.get('stages/stage-1.json')))
if(publication.mode==='content-addressed'){
 assert.equal(publication.stage1,archiveDirectory+'/'+stageName)
 assert.equal(publication.manifest,archiveDirectory+'/'+manifestName)
 assert(readFileSync(publication.stage1).equals(Buffer.from(archived[stageName])))
 assert(readFileSync(publication.manifest).equals(Buffer.from(archived[manifestName])))
}else{
 for(const [file,expected] of canonical)assert(observed.get(file).equals(expected),'build exact legacy source: '+file)
}
assert.equal(Buffer.byteLength(archived[stageName]),stage.bytes)
assert.equal(sha256(archived[stageName]),stage.sha)
assert.deepEqual(JSON.parse(archived[manifestName]),
 {...catalog,stages:[{...stage,url:'./'+archiveDirectory+'/'+stageName}]})
assert.deepEqual(projectCurriculum(site),catalog,'archive generation does not mutate the canonical projection')

const invalid=()=>{
 const packet=JSON.stringify({schema:2,stage:'stage-2',first:207,last:207,lessons:[]})+'\n'
 const sha=sha256(packet)
 return {
  manifest:{...site.manifest,published:[...site.manifest.published,{
   stage:'stage-2',first:207,last:207,sha,bytes:Buffer.byteLength(packet),url:'./stages/stage-2.json?v='+sha.slice(0,16)
  }]},
  packets:{...site.packets,'stage-2.json':packet}
 }
}
assert.throws(()=>makeStage1Archive(invalid()),/unregistered advanced stage/)
assert.throws(()=>makeStage1Archive({...site,packets:{...site.packets,'stage-1.json':archived[stageName].replace('schema','schemb')}}),/stage digest/)
assert.throws(()=>makeStage1Archive({...site,manifest:{...site.manifest,
 published:site.manifest.published.map(p=>p.stage==='stage-1'?{...p,url:'./'+archiveDirectory+'/'+stageName}:p)
}}),/stage URL/)
const withoutStage1={...site,manifest:{...site.manifest,published:site.manifest.published.filter(p=>p.stage!=='stage-1')},
 packets:Object.fromEntries(Object.entries(site.packets).filter(([name])=>name!=='stage-1.json'))}
assert.throws(()=>makeStage1Archive(withoutStage1),/archive only the approved Stage 1 release/)

const sourceArchive=()=>existsSync(archiveDirectory)?
 readdirSync(archiveDirectory,{withFileTypes:true}).map(e=>[e.name,e.isFile()?sha256(readFileSync(join(archiveDirectory,e.name))):null])
  .sort(([a],[b])=>a.localeCompare(b)):null
const originalArchive=sourceArchive()
const root=mkdtempSync(join(tmpdir(),'hangul-curriculum-archive-'))
try{
 const run=(path,cwd=process.cwd())=>spawnSync(process.execPath,['stage-curriculum-assets.mjs',path],{cwd,encoding:'utf8'})
 let fixture=process.cwd()
 if(publication.mode==='content-addressed'){
  // Phase A must still refuse the serving archived checkout. Exercise its
  // normal legacy CLI from a disposable canonical build instead.
  const rejected=join(root,'rejected')
  mkdirSync(rejected)
  const live=run(rejected)
  assert.notEqual(live.status,0)
  assert.match(live.stderr,/rebuild and verify exact legacy bytes/)
  assert.deepEqual(readdirSync(rejected),[])
  fixture=join(root,'legacy-source')
  mkdirSync(fixture)
  for(const dir of ['src','lib','library','audio'])cpSync(dir,join(fixture,dir),{recursive:true})
  cpSync('stage-curriculum-assets.mjs',join(fixture,'stage-curriculum-assets.mjs'))
  for(const [name,bytes] of canonical){
   const file=join(fixture,name)
   mkdirSync(dirname(file),{recursive:true})
   writeFileSync(file,bytes)
  }
 }
 const dirs=['a','b'].map(name=>join(root,name))
 for(const dir of dirs){
  mkdirSync(dir)
  const result=run(dir,fixture)
  assert.equal(result.status,0,result.stderr)
  assert.deepEqual(readdirSync(dir),[archiveDirectory])
  const output=join(dir,archiveDirectory)
  assert.deepEqual(readdirSync(output).sort(),Object.keys(archived).sort())
  for(const [name,text] of Object.entries(archived))
   assert(readFileSync(join(output,name)).equals(Buffer.from(text)),'deterministic output: '+name)
 }
 const existing=run(dirs[0],fixture)
 assert.notEqual(existing.status,0)
 assert.match(existing.stderr,/archive output already exists/)
 for(const [name,text] of Object.entries(archived))
  assert(readFileSync(join(dirs[0],archiveDirectory,name)).equals(Buffer.from(text)),'no overwrite: '+name)
 const source=run('.',fixture)
 assert.notEqual(source.status,0)
 assert.match(source.stderr,/output directory must be outside the source checkout/)
 assert.deepEqual(sourceArchive(),originalArchive,'source archive namespace was not changed')
 for(const [file,body] of observed)assert(readFileSync(file).equals(body),'unchanged input: '+file)
}finally{
 rmSync(root,{recursive:true,force:true})
}
console.log('OK · additive immutable Stage 1 archive, deterministic bytes, no legacy or Stage 2 changes')
