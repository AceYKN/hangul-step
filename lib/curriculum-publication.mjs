import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {existsSync,lstatSync,readFileSync,readdirSync} from 'node:fs'
import {archiveDirectory,makeStage1Archive} from './curriculum-archive.mjs'
import {curriculumPath,projectCurriculum} from './curriculum-release.mjs'
import {compileSite} from './site-build.mjs'
import {foundationAliases,foundationStages,makeFoundationArchive,readFoundationSnapshot,validateFoundationPins,
 verifyFoundationCompatibility} from './stage0-archive.mjs'

export const publicationPath='curriculum-publication.json'
const legacyStage1='stages/stage-1.json'
export const legacyCurriculumPaths=Object.freeze([curriculumPath,...foundationAliases,legacyStage1])
const sha256=body=>createHash('sha256').update(body).digest('hex')
const digest=sha=>typeof sha==='string'&&sha.length===64&&/^[0-9a-f]{64}$/.test(sha)
// One explicit fourth snapshot per track. Bound the whole retained grace
// bundle, even if one of its files is already shared by another snapshot.
const graceMaxBytes=2*1024*1024
function fields(value,names,message){
 assert(value&&typeof value==='object'&&!Array.isArray(value),message)
 assert.deepEqual(Object.keys(value).sort(),names.slice().sort(),message)
}

export function validatePublication(policy){
 assert(policy&&[1,2,3,4].includes(policy.version),'curriculum publication version')
 const names=['version','mode','active','companion','frozenAliases']
 if(policy.version>=2)names.push('stage0')
 const stage1Transition=policy.version>=3&&Object.hasOwn(policy,'transition')
 const stage0Transition=policy.version>=3&&!!policy.stage0&&Object.hasOwn(policy.stage0,'transition')
 const stage1Grace=policy.version===4&&Object.hasOwn(policy,'grace')
 const stage0Grace=policy.version===4&&!!policy.stage0&&Object.hasOwn(policy.stage0,'grace')
 if(stage1Transition)names.push('transition')
 if(stage1Grace)names.push('grace')
 fields(policy,names,'curriculum publication fields')
 assert(policy.version!==3||stage0Transition||stage1Transition,
  'transient publication version requires a Stage 0 or Stage 1 transition')
 assert(policy.version!==4||stage0Grace||stage1Grace,
  'grace publication version requires a Stage 0 or Stage 1 grace bundle')
 if(policy.companion!==null){
  fields(policy.companion,['role','sha'],'archive companion fields')
  assert(['previous','prepared'].includes(policy.companion.role)&&digest(policy.companion.sha),'archive companion')
 }
 if(policy.mode==='legacy'){
  assert(policy.active===null&&policy.frozenAliases===null&&
   (policy.companion===null||policy.companion.role==='prepared'),'legacy publication policy')
 }else{
  assert.equal(policy.mode,'content-addressed','curriculum publication mode')
  assert(digest(policy.active)&&policy.active!==policy.companion?.sha,'active archive digest')
  fields(policy.frozenAliases,legacyCurriculumPaths,'frozen alias fields')
  assert(Object.values(policy.frozenAliases).every(digest),'frozen alias digests')
 }
 if(stage1Transition){
  const {transition}=policy
  fields(transition,['role','sha'],'Stage 1 transition fields')
  assert(policy.mode==='content-addressed'&&policy.companion?.role==='previous'&&
   ['prepared','holdover'].includes(transition.role)&&digest(transition.sha)&&
   ![policy.active,policy.companion.sha].includes(transition.sha),'Stage 1 transition needs three distinct pins')
 }
 if(stage1Grace){
  fields(policy.grace,['sha'],'Stage 1 grace fields')
  assert(stage1Transition&&digest(policy.grace.sha)&&
   ![policy.active,policy.companion.sha,policy.transition.sha].includes(policy.grace.sha),
   'Stage 1 grace needs four distinct pins')
 }
 if(policy.version>=2){
  const {stage0}=policy
  fields(stage0,['active','companion',...(stage0Transition?['transition']:[]),...(stage0Grace?['grace']:[])],
   'Stage 0 publication fields')
  if(stage0.active!==null){
   assert.equal(policy.mode,'content-addressed','Stage 0 activation requires frozen legacy aliases')
   validateFoundationPins(stage0.active)
  }
  if(stage0.companion!==null){
   const {role,pins}=stage0.companion
   fields(stage0.companion,['role','pins'],'Stage 0 companion fields')
   assert(role==='prepared'||(role==='previous'&&stage0.active!==null),'Stage 0 companion role')
   validateFoundationPins(pins)
   assert(stage0.active===null||foundationStages.some(stage=>pins[stage]!==stage0.active[stage]),
    'Stage 0 companion must not be the entire active pair')
  }
  if(stage0Transition){
   const {transition}=stage0
   fields(transition,['role','pins'],'Stage 0 transition fields')
   assert(policy.mode==='content-addressed'&&stage0.active!==null&&stage0.companion?.role==='previous'&&
    ['prepared','holdover'].includes(transition.role),'Stage 0 transition requires active and previous foundation')
   validateFoundationPins(transition.pins)
   for(const pair of [stage0.active,stage0.companion.pins])
    assert(foundationStages.some(stage=>pair[stage]!==transition.pins[stage]),
     'Stage 0 transition needs three distinct pairs')
  }
  if(stage0Grace){
   fields(stage0.grace,['pins'],'Stage 0 grace fields')
   assert(stage0Transition,'Stage 0 grace requires a transition')
   validateFoundationPins(stage0.grace.pins)
   for(const pair of [stage0.active,stage0.companion.pins,stage0.transition.pins])
    assert(foundationStages.some(stage=>pair[stage]!==stage0.grace.pins[stage]),
     'Stage 0 grace needs four distinct pairs')
  }
 }
 return policy
}

function approvedSource(catalogue,packet){
 assert(catalogue&&Array.isArray(catalogue.stages)&&catalogue.stages.length===1,'one approved Stage 1 archive')
 const [r]=catalogue.stages
 assert(r?.code==='stage-1'&&digest(r.sha),'approved Stage 1 archive entry')
 return {
  manifest:{schema:2,published:[{stage:r.code,first:r.first,last:r.last,sha:r.sha,bytes:r.bytes,
   url:'./stages/stage-1.json?v='+r.sha.slice(0,16)}]},
  packets:{'stage-1.json':packet}
 }
}
function checkedArchive(digestPin,read){
 const manifest='manifest.'+digestPin+'.json'
 const raw=read(archiveDirectory+'/'+manifest)
 assert.equal(sha256(raw),digestPin,'archived curriculum manifest digest')
 const catalogue=JSON.parse(raw.toString('utf8'))
 const source=approvedSource(catalogue,'')
 const [entry]=source.manifest.published
 const stage='stage-1.'+entry.sha+'.json'
 const packet=read(archiveDirectory+'/'+stage)
 source.packets['stage-1.json']=packet.toString('utf8')
 const expected=makeStage1Archive(source)
 assert(Object.hasOwn(expected,manifest)&&raw.equals(Buffer.from(expected[manifest])),'canonical archived manifest bytes')
 assert(packet.equals(Buffer.from(expected[stage])),'canonical archived packet bytes')
 return {manifest,stage,files:expected}
}
function assertActiveArchive(actual,expected){
 const names=Object.keys(actual.files).sort()
 assert(expected&&names.join()===Object.keys(expected).sort().join()&&
  names.every(name=>actual.files[name]===expected[name]),'active archive must exactly match the approved curriculum sources')
}

// Read-only, before build.mjs touches the output. The reader supplies bytes
// from regular files at exact relative names; no network or probing fallbacks.
export function planCurriculumPublication(site,policy,{read,archiveNames}){
 validatePublication(policy)
 const current=policy.active===null?null:checkedArchive(policy.active,read)
 const companion=policy.companion===null?null:checkedArchive(policy.companion.sha,read)
 const transient=policy.transition?checkedArchive(policy.transition.sha,read):null
 const grace=policy.grace?checkedArchive(policy.grace.sha,read):null
 const stage0=policy.stage0
 const stage0Active=stage0?.active?readFoundationSnapshot(stage0.active,read,site.v1Manifest):null
 const stage0Companion=stage0?.companion?readFoundationSnapshot(stage0.companion.pins,read,site.v1Manifest):null
 const stage0Transient=stage0?.transition?readFoundationSnapshot(stage0.transition.pins,read,site.v1Manifest):null
 const stage0Grace=stage0?.grace?readFoundationSnapshot(stage0.grace.pins,read,site.v1Manifest):null
 if(grace)assert(Object.values(grace.files).reduce((n,text)=>n+Buffer.byteLength(text),0)<=graceMaxBytes,
  'Stage 1 grace bundle exceeds 2 MiB')
 if(stage0Grace)assert(Object.values(stage0Grace.packets).reduce((n,bytes)=>n+bytes.length,0)<=graceMaxBytes,
  'Stage 0 grace bundle exceeds 2 MiB')
 assert.equal(Boolean(site.foundation),Boolean(stage0Active),'compiled Stage 0 mode must match the active policy')
 const allowed=[...new Set([
  ...[current,companion,transient,grace].filter(Boolean).flatMap(p=>[p.manifest,p.stage]),
  ...[stage0Active,stage0Companion,stage0Transient,stage0Grace].filter(Boolean).flatMap(p=>p.files)
 ])].sort()
 assert.deepEqual(archiveNames.slice().sort(),allowed,'archive directory must match the pinned snapshot set')
 const stage0Paths=stage0?{
  stage0Mode:stage0Active?'content-addressed':'legacy',
  stage0:Object.fromEntries(foundationStages.map((stage,i)=>[stage,stage0Active?
   archiveDirectory+'/'+stage0Active.files[i]:foundationAliases[i]]))
 }:{}
 const canonicalFoundation=()=>Object.fromEntries(foundationStages.map(stage=>[stage,Buffer.from(site.packets[stage+'.json'])]))
 if(policy.mode==='legacy'){
  if(companion)assertActiveArchive(companion,makeStage1Archive(site))
  if(stage0Companion)verifyFoundationCompatibility(stage0Companion.packets,canonicalFoundation(),site.v1Manifest)
  return {mode:policy.mode,manifest:curriculumPath,stage1:legacyStage1,...stage0Paths}
 }
 assertActiveArchive(current,site.curriculumArchive)
 const old=new Map(legacyCurriculumPaths.map(path=>[path,read(path)]))
 for(const path of legacyCurriculumPaths)assert.equal(sha256(old.get(path)),policy.frozenAliases[path],'frozen alias: '+path)
 if(stage0Active){
  const expected=makeFoundationArchive(site)
  assert.deepEqual(stage0.active,expected.pins,'active Stage 0 must exactly match current source')
  assert.deepEqual(site.foundation,expected,'embedded Stage 0 catalogue must match the active files')
  const currentFoundation=canonicalFoundation()
  for(const stage of foundationStages)assert(stage0Active.packets[stage].equals(currentFoundation[stage]),
   'active Stage 0 source bytes: '+stage)
 }else{
  for(const path of foundationAliases)
   assert.equal(sha256(site.packets[path.slice('stages/'.length)]),policy.frozenAliases[path],
    'Stage 0 still uses its frozen alias: '+path)
 }
 if(stage0Active||stage0Companion||stage0Transient||stage0Grace){
  const frozenFoundation=Object.fromEntries(foundationStages.map((stage,i)=>[stage,old.get(foundationAliases[i])]))
  for(const snapshot of [stage0Active,stage0Companion,stage0Transient,stage0Grace].filter(Boolean))
   verifyFoundationCompatibility(snapshot.packets,frozenFoundation,site.v1Manifest)
 }
 const oldManifest=old.get(curriculumPath)
 const oldPacket=old.get(legacyStage1)
 const oldPacketText=oldPacket.toString('utf8')
 assert(oldPacket.equals(Buffer.from(oldPacketText)),'frozen legacy packet must remain valid UTF-8')
 const source=approvedSource(JSON.parse(oldManifest.toString('utf8')),oldPacketText)
 const restored=JSON.stringify(projectCurriculum(source),null,1)+'\n'
 assert(oldManifest.equals(Buffer.from(restored)),'frozen legacy catalogue and Stage 1 packet must agree')
 return {mode:policy.mode,manifest:archiveDirectory+'/'+current.manifest,stage1:archiveDirectory+'/'+current.stage,...stage0Paths}
}

export function compilePublishedSite(){
 const policy=validatePublication(JSON.parse(readFileSync(publicationPath,'utf8')))
 const site=compileSite({curriculumMode:policy.mode,stage0Mode:policy.stage0?.active?'content-addressed':'legacy'})
 const archive=existsSync(archiveDirectory)?readdirSync(archiveDirectory,{withFileTypes:true}):[]
 assert(archive.every(file=>file.isFile()),'only regular files in the curriculum archive namespace')
 const read=path=>{
  if(policy.version>=2&&policy.mode==='content-addressed'&&legacyCurriculumPaths.includes(path))
   assert(lstatSync(path).isFile(),'legacy alias must be a regular file: '+path)
  return readFileSync(path)
 }
 const publication=planCurriculumPublication(site,policy,{read,archiveNames:archive.map(file=>file.name)})
 return {...site,publication}
}
