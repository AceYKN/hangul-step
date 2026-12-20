// Check a directed Stage 0 release edge before making any public change.
// Raw observed bytes are supplied by the same-site HTTP verification caller.
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'
import {archiveDirectory} from './curriculum-archive.mjs'
import {legacyCurriculumPaths,planCurriculumPublication} from './curriculum-publication.mjs'
import {foundationStages} from './stage0-archive.mjs'

const pairPaths=pins=>foundationStages.map(stage=>archiveDirectory+'/'+stage+'.'+pins[stage]+'.json')
const stage1=p=>({active:p.active,companion:p.companion,transition:p.transition??null})
function checked({site,policy,files}){
 assert(files instanceof Map,'Stage 0 rotation needs exact bytes')
 const read=path=>{
  const value=files.get(path)
  assert(Buffer.isBuffer(value),'missing Stage 0 rotation file: '+path)
  return value
 }
 const archiveNames=[...files.keys()].filter(path=>path.startsWith(archiveDirectory+'/'))
 const selected=planCurriculumPublication(site,policy,{
  read,archiveNames:archiveNames.map(path=>path.slice(archiveDirectory.length+1))
 })
 assert.equal(selected.stage0Mode,'content-addressed','Stage 0 rotation needs immutable foundation volumes')
 const state=policy.stage0
 assert.equal(state.companion?.role,'previous','Stage 0 rotation needs a retained previous pair')
 const html=read('index.html')
 assert(html.equals(Buffer.from(site.html)),'Stage 0 rotation needs exact canonical HTML')
 const catalog=JSON.stringify(site.foundation.listing).replaceAll('<','\\u003c')
 const selector='const stageStore=createStageStore('+catalog+',undefined,"content-addressed")'
 const parts=site.html.split(selector)
 assert.equal(parts.length,2,'the canonical HTML must include exactly one selected foundation catalogue')
 return {policy,state,mode:state.transition?.role??'steady',read,archiveNames,html,withoutPair:parts}
}
function changes(from,to){
 const a=new Set(from.archiveNames),b=new Set(to.archiveNames)
 const added=[...b].filter(p=>!a.has(p)).sort()
 const removed=[...a].filter(p=>!b.has(p)).sort()
 for(const p of a)if(b.has(p))assert(from.read(p).equals(to.read(p)),'retained archive bytes changed: '+p)
 return {added,removed}
}
function verifyObserved(from,to,observed,rollback){
 assert(observed instanceof Map,'Stage 0 rotation requires exact deployed HTTP bytes')
 const html=observed.get('index.html')
 assert(Buffer.isBuffer(html)&&(html.equals(from.html)||(rollback&&html.equals(to.html))),
  'Stage 0 deployed predecessor: index.html')
 // Allow the staged C resources alone to be missing while rolling back. A
 // volume shared by A/B or any Stage 1 pin is never optional, including 0B.
 const requiredPair=new Set([...pairPaths(to.state.active),...pairPaths(to.state.companion.pins)])
 const optional=rollback?pairPaths(from.state.active).filter(name=>!requiredPair.has(name)):[]
 for(const path of [...legacyCurriculumPaths,...from.archiveNames]){
  if(optional.includes(path))continue
  const raw=observed.get(path)
  assert(Buffer.isBuffer(raw)&&raw.equals(from.read(path)),'Stage 0 deployed predecessor: '+path)
 }
}

export function verifyStage0Rotation(before,after,{observedBefore,retirePins=null}={}){
 const f=checked(before),t=checked(after)
 const p=f.state,q=t.state
 assert.deepEqual(stage1(t.policy),stage1(f.policy),'do not mix a Stage 1 pointer or retention change into Stage 0')
 assert.deepEqual(t.policy.frozenAliases,f.policy.frozenAliases,'frozen alias policy changed across the Stage 0 edge')
 for(const path of legacyCurriculumPaths)
  assert(f.read(path).equals(t.read(path)),'old alias changed: '+path)
 // A Stage 0 content rotation may update only its inline descriptors. A
 // separate application change cannot be smuggled in with a Foundation flip.
 assert.deepEqual(t.withoutPair,f.withoutPair,'only the foundation catalogue may change in the canonical shell')
 const operation=f.mode+'→'+t.mode
 verifyObserved(f,t,observedBefore,operation==='holdover→prepared')
 const {added,removed}=changes(f,t)
 const keep=()=>assert(isDeepStrictEqual(q.active,p.active)&&isDeepStrictEqual(q.companion.pins,p.companion.pins)&&
  t.html.equals(f.html),'keep both current and previous foundation pins and exact canonical HTML')
 switch(operation){
  case 'steady→prepared':
   keep()
   assert(!removed.length,'warming a foundation pair cannot retire earlier assets')
   return {operation:'warm',added,removed}
  case 'prepared→holdover':
   assert.deepEqual(q.active,p.transition.pins,'promote the exact warm foundation pair')
   assert.deepEqual(q.companion.pins,p.active,'keep the current foundation as previous')
   assert.deepEqual(q.transition.pins,p.companion.pins,'keep the older foundation as holdover')
   assert(!added.length&&!removed.length,'promotion must retain all verified bytes')
   return {operation:'promote',added,removed}
  case 'holdover→prepared':
   assert.deepEqual(q.active,p.companion.pins,'rollback restores the previous foundation')
   assert.deepEqual(q.companion.pins,p.transition.pins,'rollback restores the older foundation')
   assert.deepEqual(q.transition.pins,p.active,'rollback retains the failed candidate')
   assert(!added.length&&!removed.length,'rollback must retain all verified bytes')
   return {operation:'rollback',added,removed}
  case 'prepared→steady':
  case 'holdover→steady':
   keep()
   assert.deepEqual(retirePins,p.transition.pins,'the exact foundation pair requires independently reviewed retirement')
   assert(!added.length,'retirement may only remove unused files')
   return {operation:f.mode==='holdover'?'retire-holdover':'retire-prepared',added,removed}
  default:
   assert.fail('unsupported Stage 0 rotation edge: '+operation)
 }
}
