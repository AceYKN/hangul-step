import assert from 'node:assert/strict'
import {validatePublication} from '../lib/curriculum-publication.mjs'
import {verifyStage1Rotation} from '../lib/stage1-rotation.mjs'
import {A,B,C,a,b,c,steady,warming,observing,settled} from './lib/stage1-rotation-model.mjs'

const paths=x=>x.slice().sort()
const run=(from,to,extra={})=>verifyStage1Rotation(from,to,{observedBefore:new Map(from.files),...extra})
assert.deepEqual(run(steady,warming),{operation:'warm',added:paths(c),removed:[]})
assert.deepEqual(run(warming,observing),{operation:'promote',added:[],removed:[]})
assert.deepEqual(run(observing,warming),{operation:'rollback',added:[],removed:[]})
assert.deepEqual(run(observing,settled,{retirePin:B}),{operation:'retire-holdover',added:[],removed:paths(b)})
assert.deepEqual(run(warming,steady,{retirePin:C}),{operation:'retire-prepared',added:[],removed:paths(c)})

// An initially failed CDN switch is not a reason to overwrite old data. The
// rollback target is A and B; preserve C on disk even if C alone is not live.
const partiallyPublished=new Map(observing.files)
partiallyPublished.set('index.html',steady.files.get('index.html'))
for(const p of c)partiallyPublished.delete(p)
assert.equal(run(observing,warming,{observedBefore:partiallyPublished}).operation,'rollback')
const missingRollbackDestination=new Map(partiallyPublished)
missingRollbackDestination.delete(a[1])
assert.throws(()=>run(observing,warming,{observedBefore:missingRollbackDestination}),/deployed predecessor verification/)

assert.throws(()=>run(steady,observing),/unsupported Stage 1 rotation edge/)
assert.throws(()=>run(steady,settled,{retirePin:B}),/unsupported Stage 1 rotation edge/)
assert.throws(()=>run(warming,settled,{retirePin:B}),/retire must preserve/)
assert.throws(()=>run(observing,settled),/separately reviewed retirement/)
assert.throws(()=>run(observing,settled,{retirePin:A}),/separately reviewed retirement/)
const badPrevious=new Map(warming.files)
badPrevious.delete(b[1])
assert.throws(()=>run(steady,{...warming,files:badPrevious}),/missing rotation snapshot file/)
const staleEdge=new Map(warming.files)
staleEdge.delete(c[1])
assert.throws(()=>run(warming,observing,{observedBefore:staleEdge}),/deployed predecessor verification/)
const missingEarlierB=new Map(warming.files)
missingEarlierB.delete(b[0])
assert.throws(()=>run(warming,observing,{observedBefore:missingEarlierB}),/deployed predecessor verification/)
const changedThird=new Map(warming.files)
changedThird.set(c[1],Buffer.from('different served file'))
assert.throws(()=>run(warming,observing,{observedBefore:changedThird}),/deployed predecessor verification/)
assert.throws(()=>verifyStage1Rotation(steady,warming),/exact HTTP predecessor evidence/)
// This hypothetical change must itself be a valid publication snapshot.
// The synthetic Stage 1 warm has a transition but no grace. Removing the
// only grace (Foundation's) hypothetically therefore downgrades to v3.
const ignoredStage0={...warming.policy,version:3,stage0:{active:warming.policy.stage0.active,companion:null}}
const retiredStage0Names=[warming.policy.stage0.companion,warming.policy.stage0.transition,warming.policy.stage0.grace]
 .flatMap(s=>Object.entries(s?.pins??{}))
 .filter(([code,pin])=>warming.policy.stage0.active?.[code]!==pin)
 .map(([code,pin])=>'curriculum-assets/'+code+'.'+pin+'.json')
if(retiredStage0Names.length){
 assert.doesNotThrow(()=>validatePublication(ignoredStage0))
 const changedStage0=new Map([...warming.files].filter(([path])=>!retiredStage0Names.includes(path)))
 assert.throws(()=>run(steady,{...warming,policy:ignoredStage0,files:changedStage0}),/do not mix a Stage 0 pointer change/)
}
const staleCanonical=new Map(warming.files)
staleCanonical.set('index.html',observing.files.get('index.html'))
assert.throws(()=>run(steady,{...warming,files:staleCanonical}),/canonical HTML does not match source/)
const changedAlias=new Map(warming.files)
changedAlias.set('stages/stage-0a.json',Buffer.from('{}'))
assert.throws(()=>run(steady,{...warming,files:changedAlias}),/frozen alias/)
const corruptThird=new Map(warming.files)
corruptThird.set(c[1],Buffer.from('{}'))
assert.throws(()=>run(steady,{...warming,files:corruptThird}),/digest|JSON/)
const extras=new Map(warming.files)
extras.set('curriculum-assets/unlisted.json',Buffer.from('{}'))
assert.throws(()=>run(steady,{...warming,files:extras}),/archive directory/)
for(const edit of [
 p=>p.version=2,
 p=>p.companion=null,
 p=>p.companion={...p.companion,role:'prepared'},
 p=>p.transition.sha=A,
 p=>p.transition.sha=B,
 p=>p.transition.sha+='\n',
 p=>p.transition.role='previous',
 p=>p.transition.path='http://invalid.test/',
 p=>p.extra={sha:'a'.repeat(64)}
]){
 const invalid=structuredClone(warming.policy)
 edit(invalid)
 assert.throws(()=>validatePublication(invalid))
}
console.log('OK · exact Stage 1 A/B/C warm, promote, rollback with partial HTTP, explicit cleanup, no early retirement/re-pin or missing data')
