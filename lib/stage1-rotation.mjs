// Prototype: validate the edge between two exact, independently compiled
// release snapshots. The ordinary build validates only one snapshot.
// No deployment, network access or approvals are performed here.
import assert from 'node:assert/strict'
import {archiveDirectory} from './curriculum-archive.mjs'
import {legacyCurriculumPaths,planCurriculumPublication} from './curriculum-publication.mjs'

function checked({site,policy,files}){
 assert(files instanceof Map,'a rotation snapshot needs exact file bytes')
 const read=path=>{
  const value=files.get(path)
  assert(Buffer.isBuffer(value),'missing rotation snapshot file: '+path)
  return value
 }
 const archiveNames=[...files.keys()].filter(p=>p.startsWith(archiveDirectory+'/'))
 const selection=planCurriculumPublication(site,policy,{
  read,archiveNames:archiveNames.map(p=>p.slice(archiveDirectory.length+1))
 })
 assert.equal(selection.mode,'content-addressed','Stage 1 rotation requires an immutable shell')
 const html=read('index.html')
 assert(html.equals(Buffer.from(site.html)),'rotation snapshot canonical HTML does not match source')
 const shell=site.html.split('createCurriculumPackets("'+policy.active+'",undefined,"content-addressed")')
 assert.equal(shell.length,2,
  'rotation snapshot canonical HTML does not match its active pin')
 return {policy,read,archiveNames,html,shell}
}
function status(p){
 assert.equal(p.companion?.role,'previous','transient rotation needs a retained previous Stage 1 generation')
 if(!p.transition)return 'steady'
 return (p.grace?'grace-':'')+p.transition.role
}
function archiveDiff(from,to){
 const a=new Set(from.archiveNames),b=new Set(to.archiveNames)
 const added=[...b].filter(p=>!a.has(p)).sort()
 const removed=[...a].filter(p=>!b.has(p)).sort()
 for(const path of a)if(b.has(path))
  assert(from.read(path).equals(to.read(path)),'retained archive bytes changed: '+path)
 return {added,removed}
}

function archivePair(snapshot,pin){
 const name=archiveDirectory+'/manifest.'+pin+'.json'
 // checked() has already passed this manifest through the projection gate.
 return [name,JSON.parse(snapshot.read(name)).stages[0].url.slice(2)]
}
function verifyObserved(from,to,observed,rollback){
 // These are raw 200 response bodies from same-site HTTPS checks, validated
 // by the caller; never substitute a filesystem read for this evidence.
 assert(observed instanceof Map,'exact HTTP predecessor evidence is required')
 const html=observed.get('index.html')
 // A failed promotion can leave a legitimate old HTML cache. Rollback
 // recovers that exact shell and needs the rollback destination to work;
 // the broken C addresses remain on disk but cannot prevent recovery.
 assert(Buffer.isBuffer(html)&&(html.equals(from.html)||(rollback&&html.equals(to.html))),
  'deployed predecessor verification: index.html')
 const files=[...legacyCurriculumPaths,...from.archiveNames]
 const preserved=rollback?new Set([to.policy.active,to.policy.companion.sha,to.policy.grace?.sha]
  .filter(Boolean).flatMap(pin=>archivePair(to,pin))):new Set()
 const optional=rollback?archivePair(from,from.policy.active).filter(path=>!preserved.has(path)):[]
 for(const path of files){
  if(optional.includes(path))continue
  const actual=observed.get(path)
  assert(Buffer.isBuffer(actual)&&actual.equals(from.read(path)),'deployed predecessor verification: '+path)
 }
}

export function verifyStage1Rotation(before,after,{observedBefore,retirePin=null}={}){
 const from=checked(before),to=checked(after)
 const p=from.policy,q=to.policy
 assert.deepEqual(q.stage0,p.stage0,'do not mix a Stage 0 pointer change into a Stage 1 rotation')
 assert.deepEqual(q.frozenAliases,p.frozenAliases,'frozen aliases must agree with the predecessor policy')
 for(const path of legacyCurriculumPaths)assert(from.read(path).equals(to.read(path)),'old alias changed: '+path)
 assert.deepEqual(to.shell,from.shell,'only the Stage 1 catalogue pin may change in the canonical shell')
 const edge=status(p)+'→'+status(q)
 verifyObserved(from,to,observedBefore,['holdover→prepared','grace-holdover→grace-prepared'].includes(edge))
 const keptPair=()=>q.active===p.active&&q.companion.sha===p.companion.sha
 const sameHtml=()=>assert(from.html.equals(to.html),'no canonical switch on warm/retire')
 const {added,removed}=archiveDiff(from,to)
 switch(edge){
  case 'holdover→grace-prepared':
   assert.equal(q.grace.sha,p.transition.sha,'carry the exact older Stage 1 archive into grace')
   // Fall through to the additive warm checks.
  case 'steady→prepared':
   assert(keptPair(),'warm must preserve both current and previous pins')
   sameHtml()
   assert(added.length>0&&!removed.length,'warm may add only the declared prepared archive')
   return {operation:'warm',added,removed}
  case 'prepared→holdover':
  case 'grace-prepared→grace-holdover':
   assert.deepEqual(q.grace,p.grace,'keep the exact Stage 1 grace pin on promote')
   assert(q.active===p.transition.sha&&q.companion.sha===p.active&&q.transition.sha===p.companion.sha,
    'promote must keep the selected current and previous pins as previous and holdover')
   assert(!added.length&&!removed.length,'promote does not add or retire any archive')
   return {operation:'promote',added,removed}
  case 'holdover→prepared':
  case 'grace-holdover→grace-prepared':
   assert.deepEqual(q.grace,p.grace,'keep the exact Stage 1 grace pin on rollback')
   assert(q.active===p.companion.sha&&q.companion.sha===p.transition.sha&&q.transition.sha===p.active,
    'rollback must restore the previous authoring source and keep all three generations')
   assert(!added.length&&!removed.length,'rollback does not add or retire any archive')
   return {operation:'rollback',added,removed}
  case 'prepared→steady':
  case 'holdover→steady':
   assert(keptPair(),'retire must preserve the active and previous pins')
   sameHtml()
   assert.equal(retirePin,p.transition.sha,'the exact transient generation needs separately reviewed retirement')
   assert(!added.length&&removed.length>0,'retire only the exclusive files of the transient archive')
   return {operation:status(p)==='holdover'?'retire-holdover':'retire-prepared',added,removed}
  case 'grace-prepared→holdover':
   assert(keptPair(),'retire must preserve the active and previous pins')
   sameHtml()
   assert.equal(q.transition.sha,p.grace.sha,'restore the original Stage 1 holdover')
   assert.equal(retirePin,p.transition.sha,'the exact prepared generation needs separately reviewed retirement')
   assert(!added.length&&removed.length>0,'retire only the exclusive files of the prepared archive')
   return {operation:'retire-prepared',added,removed}
  case 'grace-holdover→holdover':
   assert(keptPair(),'retire must preserve the active and previous pins')
   sameHtml()
   assert.equal(q.transition.sha,p.transition.sha,'keep the existing Stage 1 holdover')
   assert.equal(retirePin,p.grace.sha,'the exact grace generation needs separately reviewed retirement')
   assert(!added.length&&removed.length>0,'retire only the exclusive files of the grace archive')
   return {operation:'retire-grace',added,removed}
  default:
   assert.fail('unsupported Stage 1 rotation edge: '+edge)
 }
}
