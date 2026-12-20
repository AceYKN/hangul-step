// Phase A is intentionally separate from the production build.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {existsSync,mkdirSync,mkdtempSync,readdirSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {archiveDirectory,makeStage1Archive} from '../lib/curriculum-archive.mjs'
import {compileSite} from '../lib/site-build.mjs'
import {curriculumPath,projectCurriculum} from '../lib/curriculum-release.mjs'

const sha256=body=>createHash('sha256').update(body).digest('hex')
const site=compileSite()
const legacyFiles=['index.html',curriculumPath,...Object.keys(site.packets).map(name=>'stages/'+name)]
const legacy=new Map(legacyFiles.map(file=>[file,readFileSync(file)]))
const archived=makeStage1Archive(site)
const catalog=JSON.parse(legacy.get(curriculumPath).toString('utf8'))
const [stage]=catalog.stages
const stageName='stage-1.'+stage.sha+'.json'
const manifestName=Object.keys(archived).find(n=>n.startsWith('manifest.'))
assert.equal(manifestName,'manifest.'+sha256(archived[manifestName])+'.json')
assert.deepEqual(Object.keys(archived).sort(),[manifestName,stageName].sort())
assert(Buffer.from(archived[stageName]).equals(legacy.get('stages/stage-1.json')))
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
 const run=path=>spawnSync(process.execPath,['stage-curriculum-assets.mjs',path],{encoding:'utf8'})
 const dirs=['a','b'].map(name=>join(root,name))
 for(const dir of dirs){
  mkdirSync(dir)
  const result=run(dir)
  assert.equal(result.status,0,result.stderr)
  assert.deepEqual(readdirSync(dir),[archiveDirectory])
  const output=join(dir,archiveDirectory)
  assert.deepEqual(readdirSync(output).sort(),Object.keys(archived).sort())
  for(const [name,text] of Object.entries(archived))
   assert(readFileSync(join(output,name)).equals(Buffer.from(text)),'deterministic output: '+name)
 }
 const existing=run(dirs[0])
 assert.notEqual(existing.status,0)
 assert.match(existing.stderr,/archive output already exists/)
 for(const [name,text] of Object.entries(archived))
  assert(readFileSync(join(dirs[0],archiveDirectory,name)).equals(Buffer.from(text)),'no overwrite: '+name)
 const source=run('.')
 assert.notEqual(source.status,0)
 assert.match(source.stderr,/output directory must be outside the source checkout/)
 assert.deepEqual(sourceArchive(),originalArchive,'source archive namespace was not changed')
 for(const [file,body] of legacy)assert(readFileSync(file).equals(body),'unchanged input: '+file)
}finally{
 rmSync(root,{recursive:true,force:true})
}
console.log('OK · additive immutable Stage 1 archive, deterministic bytes, no legacy or Stage 2 changes')
