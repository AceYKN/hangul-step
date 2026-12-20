import assert from 'node:assert/strict'
import {validatePublication} from '../lib/curriculum-publication.mjs'
import {verifyStage0Rotation} from '../lib/stage0-rotation.mjs'
import {verifyStage1Rotation} from '../lib/stage1-rotation.mjs'
import * as Stage1 from './lib/stage1-rotation-model.mjs'
import {stage0RotationModel,foundationRevision} from './lib/stage0-rotation-model.mjs'

const run=(f,t,extra={})=>verifyStage0Rotation(f,t,{observedBefore:new Map(f.files),...extra})
for(const existing of [Stage1.steady,Stage1.observing]){
 const {A,B,C,a,b,c,steady,warming,observing,settled}=stage0RotationModel(existing)
 assert.equal(steady.policy.version,existing.policy.grace?4:existing.policy.transition?3:2)
 assert.deepEqual(steady.policy.transition,existing.policy.transition)
 assert.deepEqual(observing.policy.transition,existing.policy.transition)
 assert.deepEqual(observing.policy.grace,existing.policy.grace)
 for(const p of [...Stage1.a,...Stage1.b, ...(existing.policy.transition?Stage1.c:[])])
  assert(observing.files.get(p).equals(steady.files.get(p)),'all retained Stage 1 bytes stay identical')
 assert.equal(a[1],b[1]);assert.equal(b[1],c[1])
 assert.deepEqual(run(steady,warming),{operation:'warm',added:[c[0]],removed:[]})
 assert.deepEqual(run(warming,observing),{operation:'promote',added:[],removed:[]})
 assert.deepEqual(run(observing,warming),{operation:'rollback',added:[],removed:[]})
 assert.deepEqual(run(observing,settled,{retirePins:B}),{operation:'retire-holdover',added:[],removed:[b[0]]})
 assert.deepEqual(run(warming,steady,{retirePins:C}),{operation:'retire-prepared',added:[],removed:[c[0]]})
 const rollbackCDN=new Map([...observing.files,['index.html',warming.files.get('index.html')]])
 rollbackCDN.delete(c[0])
 assert.equal(run(observing,warming,{observedBefore:rollbackCDN}).operation,'rollback')
 rollbackCDN.delete(a[1])
 assert.throws(()=>run(observing,warming,{observedBefore:rollbackCDN}),/Stage 0 deployed predecessor/,
  'shared 0B is needed for rollback, never an optional C-only file')
 const staleWarm=new Map(warming.files)
 staleWarm.delete(b[0])
 assert.throws(()=>run(warming,observing,{observedBefore:staleWarm}),/Stage 0 deployed predecessor/)
 const missing=new Map(warming.files)
 missing.delete(b[0])
 assert.throws(()=>run(steady,{...warming,files:missing}),/missing Stage 0 rotation file/)
 const poisoned=new Map(warming.files)
 poisoned.set(c[0],Buffer.from('{}'))
 assert.throws(()=>run(steady,{...warming,files:poisoned}),/Stage 0 archive digest/)
 const cStruck=new Map(warming.files)
 cStruck.delete(c[0])
 assert.throws(()=>run(steady,{...warming,files:cStruck}),/missing Stage 0 rotation file/)
 const forged=foundationRevision(steady.site,'测试更改答案准入',p=>{const w=p.lessons[52].course.write;w.reverse()})
 const changedPath='curriculum-assets/stage-0a.'+forged.foundation.pins['stage-0a']+'.json'
 const invalidTransition={...warming.policy,stage0:{...warming.policy.stage0,
  transition:{role:'prepared',pins:forged.foundation.pins}}}
 const invalidFiles=new Map(warming.files)
 invalidFiles.delete(c[0])
 invalidFiles.set(changedPath,Buffer.from(forged.foundation.files[changedPath.split('/')[1]]))
 assert.throws(()=>run(steady,{...warming,policy:invalidTransition,files:invalidFiles}),/preserve grading and media/)
 const extra=new Map(warming.files)
 extra.set('curriculum-assets/not-a-snapshot.txt',Buffer.from('not supported'))
 assert.throws(()=>run(steady,{...warming,files:extra}),/pinned snapshot set/)
 assert.throws(()=>run(steady,observing),/unsupported Stage 0 rotation edge/)
 assert.throws(()=>run(warming,settled,{retirePins:B}),/keep both current and previous foundation/)
 assert.throws(()=>run(observing,settled),/independently reviewed retirement/)
 assert.throws(()=>run(observing,settled,{retirePins:A}),/independently reviewed retirement/)
 const changedShell={...observing,site:{...observing.site,html:observing.site.html+'<!-- mixed application change -->'}}
 changedShell.files=new Map([...observing.files,['index.html',Buffer.from(changedShell.site.html)]])
 assert.throws(()=>run(warming,changedShell),/only the foundation catalogue/)
 for(const edit of [
  p=>p.version=2,
  p=>p.stage0.transition=null,
  p=>p.stage0.active=null,
  p=>p.stage0.companion=null,
  p=>p.stage0.companion.role='prepared',
  p=>p.stage0.transition.role='previous',
  p=>p.stage0.transition.pins=A,
  p=>p.stage0.transition.pins=B,
  p=>p.stage0.transition.pins['stage-0a']+='\n',
  p=>p.stage0.transition.path='https://invalid.test/',
  p=>p.stage0.transition.pins['stage-0c']='0'.repeat(64)
 ]){
  const invalid=structuredClone(warming.policy)
  edit(invalid)
  assert.throws(()=>validatePublication(invalid))
 }
}
// Stage 1 checks still work when the Foundation is already held over; the
// semantic Stage 1 state depends on its own transition, not the v3 flag.
const [base1,warm1,hold1,retire1]=[Stage1.steady,Stage1.warming,Stage1.observing,Stage1.settled]
 .map(s=>stage0RotationModel(s).observing)
assert.equal(base1.policy.version,3)
assert.equal(base1.policy.transition,undefined)
assert.equal(verifyStage1Rotation(base1,warm1,{observedBefore:base1.files}).operation,'warm')
assert.equal(verifyStage1Rotation(warm1,hold1,{observedBefore:warm1.files}).operation,'promote')
assert.equal(verifyStage1Rotation(hold1,warm1,{observedBefore:hold1.files}).operation,'rollback')
assert.equal(verifyStage1Rotation(hold1,retire1,{observedBefore:hold1.files,retirePin:Stage1.B}).operation,'retire-holdover')
// Both snapshots valid separately, but changing Stage 1 from steady to
// prepared at the same time as warming Stage 0 is not a legal single edge.
const before=stage0RotationModel(Stage1.steady).steady
const mixed=stage0RotationModel(Stage1.warming).warming
assert.throws(()=>run(before,mixed),/do not mix a Stage 1 pointer or retention change/)
console.log('OK · independent Stage 0 and Stage 1 transitions, shared foundation 0B, no premature archive retirement or mixed pointers')
