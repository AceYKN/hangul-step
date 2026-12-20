import assert from 'node:assert/strict'
import {legacyCurriculumPaths,planCurriculumPublication,validatePublication} from '../lib/curriculum-publication.mjs'
import {verifyStage0Rotation} from '../lib/stage0-rotation.mjs'
import {verifyStage1Rotation} from '../lib/stage1-rotation.mjs'
import * as Stage1 from './lib/stage1-rotation-model.mjs'
import {foundationRevision,stage0RotationModel} from './lib/stage0-rotation-model.mjs'
import {archiveEntries,foundationPaths,stage0GraceModel,stage1GraceModel} from './lib/retention-grace-model.mjs'

const run0=(a,b,o={})=>verifyStage0Rotation(a,b,{observedBefore:new Map(a.files),...o})
const run1=(a,b,o={})=>verifyStage1Rotation(a,b,{observedBefore:new Map(a.files),...o})
const base=stage0RotationModel(Stage1.observing).observing
const f=stage0GraceModel(base),s=stage1GraceModel(base)
const onlyAdded=(before,after)=>[...after.files.keys()].filter(path=>!before.files.has(path)).sort()
const onlyRemoved=(before,after)=>onlyAdded(after,before)
for(const [model,run,retire] of [
 [f,run0,pin=>({retirePins:pin})],
 [s,run1,pin=>({retirePin:pin})]
]){
 const {warm,promoted,settled,C,D}=model
 assert.equal(base.policy.version,3)
 assert.equal(warm.policy.version,4)
 assert(warm.files.get('index.html').equals(base.files.get('index.html')))
 assert.notDeepEqual(promoted.files.get('index.html'),base.files.get('index.html'))
 const added=onlyAdded(base,warm),removed=onlyRemoved(promoted,settled)
 assert(added.length>0&&removed.length>0)
 assert.deepEqual(run(base,warm),{operation:'warm',added,removed:[]})
 assert.deepEqual(run(warm,promoted),{operation:'promote',added:[],removed:[]})
 assert.deepEqual(run(promoted,warm),{operation:'rollback',added:[],removed:[]})
 assert.deepEqual(run(warm,base,retire(D)),{operation:'retire-prepared',added:[],removed:added})
 assert.deepEqual(run(promoted,settled,retire(C)),{operation:'retire-grace',added:[],removed})
 assert.equal(settled.policy.version,3)
 assert.throws(()=>run(promoted,settled),/reviewed retirement/)
 assert.throws(()=>run(promoted,settled,retire(D)),/reviewed retirement/)
 assert.throws(()=>run(warm,base,retire(C)),/reviewed retirement/)
 assert.throws(()=>run(base,promoted),/unsupported/)
 assert.throws(()=>run(warm,settled,retire(C)),/preserve|keep both/)
 for(const alias of legacyCurriculumPaths)
  assert(base.files.get(alias).equals(promoted.files.get(alias)))
 for(const path of [...removed,...added]){
  const missing=new Map(warm.files);missing.delete(path)
  assert.throws(()=>run(warm,promoted,{observedBefore:missing}),/deployed predecessor/)
 }
 const stale=new Map([...promoted.files,['index.html',warm.files.get('index.html')]])
 for(const path of added)stale.delete(path)
 assert.equal(run(promoted,warm,{observedBefore:stale}).operation,'rollback')
 stale.delete(removed[0])
 assert.throws(()=>run(promoted,warm,{observedBefore:stale}),/deployed predecessor/,
  'the grace-only files are needed even in rollback')

 const notWarm=new Map(warm.files);notWarm.delete(removed[0])
 assert.throws(()=>run(base,{...warm,files:notWarm}),/missing/)
 const corrupt=new Map(warm.files);corrupt.set(removed[0],Buffer.from('{}'))
 assert.throws(()=>run(base,{...warm,files:corrupt}),/digest/)
 const unselected=new Map(warm.files);unselected.set('curriculum-assets/other.json',Buffer.from('{}'))
 assert.throws(()=>run(base,{...warm,files:unselected}),/pinned snapshot set/)
 const superseded={...promoted.site,html:promoted.site.html+'<!-- unrelated change -->'}
 const changedShell=new Map([...promoted.files,['index.html',Buffer.from(superseded.html)]])
 assert.throws(()=>run(warm,{...promoted,site:superseded,files:changedShell}),/only .*catalogue/)
}
assert.equal(onlyAdded(base,f.warm).length,1,'shared foundation 0B already exists')
assert.equal(onlyAdded(base,s.warm).length,2)

const nested=stage0GraceModel(s.promoted),outer=stage1GraceModel(f.promoted)
assert.equal(run0(s.promoted,nested.warm).operation,'warm')
assert.equal(run0(nested.warm,nested.promoted).operation,'promote')
assert.equal(run1(f.promoted,outer.warm).operation,'warm')
assert.equal(run1(outer.warm,outer.promoted).operation,'promote')
assert.equal(run0(nested.promoted,nested.settled,{retirePins:nested.C}).operation,'retire-grace')
assert.equal(run1(outer.promoted,outer.settled,{retirePin:outer.C}).operation,'retire-grace')
assert.equal(nested.settled.policy.version,4,'the other track still has grace')
assert.equal(outer.settled.policy.version,4,'the other track still has grace')
assert.throws(()=>run0(base,nested.warm),/do not mix a Stage 1/)
assert.throws(()=>run1(base,outer.warm),/do not mix a Stage 0/)
const fifth0=stage0GraceModel(f.promoted,foundationRevision(f.promoted.site,'私有验算：第五份基础课文')).warm
const fifth1=stage1GraceModel(s.promoted,Stage1.stage1Revision(s.promoted.site,'私有验算：第五份进阶课文')).warm
for(const [prior,fifth,run,graceFiles] of [
 [f.promoted,fifth0,run0,onlyRemoved(f.promoted,f.settled)],
 [s.promoted,fifth1,run1,onlyRemoved(s.promoted,s.settled)]
]){
 assert.throws(()=>run(prior,fifth),/pinned snapshot set/,'a fifth unpinned bundle cannot be staged')
 const illicitEviction={...fifth,files:new Map(fifth.files)}
 for(const path of graceFiles)illicitEviction.files.delete(path)
 assert.throws(()=>run(prior,illicitEviction),/keep the exact .* grace .* on rollback/,'a pin and its bytes cannot be evicted to fit a fifth')
}

// D shares an otherwise grace-only 0B with C. Even rollback on an earlier
// HTML edge must verify that 0B, not treat all of D's files as optional.
const cShared=foundationRevision(base.site,'私有验算：共享第 0B 卷',undefined,'stage-0b')
const sharedPath=foundationPaths(cShared.foundation.pins)[1]
const earlier0aOnly=foundationPaths(base.policy.stage0.transition.pins)[0]
const unusual={...base,policy:{...base.policy,stage0:{...base.policy.stage0,
 transition:{role:'holdover',pins:cShared.foundation.pins}}},
 files:new Map([...base.files,...archiveEntries(cShared.foundation.files)].filter(([path])=>path!==earlier0aOnly))}
const shared=stage0GraceModel(unusual,foundationRevision(cShared,'私有验算：第 0A 卷第四套'))
assert.equal(run0(unusual,shared.warm).operation,'warm')
assert.equal(run0(shared.warm,shared.promoted).operation,'promote')
const partial=new Map(shared.promoted.files)
partial.delete(foundationPaths(shared.D)[0])
assert.equal(run0(shared.promoted,shared.warm,{observedBefore:partial}).operation,'rollback')
partial.delete(sharedPath)
assert.throws(()=>run0(shared.promoted,shared.warm,{observedBefore:partial}),/deployed predecessor/)
assert.equal(run0(shared.promoted,shared.settled,{retirePins:shared.C}).removed.length,0,
 'both grace paths are still referenced by other retained pairs')

const badPolicies=[
 [s.warm.policy,p=>p.version=3],
 [s.warm.policy,p=>delete p.grace],
 [s.warm.policy,p=>delete p.transition],
 [s.warm.policy,p=>p.grace=[{sha:s.C}]],
 [s.warm.policy,p=>p.grace={sha:s.C,until:'now'}],
 [s.warm.policy,p=>p.grace.sha=s.B],
 [s.warm.policy,p=>p.grace.sha=s.D],
 [s.warm.policy,p=>p.grace.sha=s.C+'\n'],
 [f.warm.policy,p=>p.version=3],
 [f.warm.policy,p=>delete p.stage0.grace],
 [f.warm.policy,p=>delete p.stage0.transition],
 [f.warm.policy,p=>p.stage0.grace.pins={...f.C,'stage-2':'a'.repeat(64)}],
 [f.warm.policy,p=>p.stage0.grace.pins=f.A],
 [f.warm.policy,p=>p.stage0.grace.pins=f.B],
 [f.warm.policy,p=>p.stage0.grace.pins=f.D]
]
for(const [original,edit] of badPolicies){
 const invalid=structuredClone(original);edit(invalid)
 assert.throws(()=>validatePublication(invalid))
}

const verifyCandidate=({site,policy,files})=>planCurriculumPublication(site,policy,{
 archiveNames:[...files.keys()].filter(path=>path.startsWith('curriculum-assets/')).map(path=>path.slice('curriculum-assets/'.length)),
 read:path=>files.get(path)
})
const huge0=foundationRevision(base.site,'一'.repeat(700_000))
const huge1=Stage1.stage1Revision(base.site,'一'.repeat(700_000))
const huge0Candidate={...f.warm,policy:{...f.warm.policy,stage0:{...f.warm.policy.stage0,grace:{pins:huge0.foundation.pins}}},
 files:new Map([...f.warm.files,...archiveEntries(huge0.foundation.files)])}
const huge1Candidate={...s.warm,policy:{...s.warm.policy,grace:{sha:huge1.pin}},
 files:new Map([...s.warm.files,...archiveEntries(huge1.site.curriculumArchive)])}
assert.throws(()=>verifyCandidate(huge0Candidate),/Stage 0 grace bundle exceeds 2 MiB/)
assert.throws(()=>verifyCandidate(huge1Candidate),/Stage 1 grace bundle exceeds 2 MiB/)
console.log('OK · bounded fourth snapshot per track, exact additive edges, no mixed pointers or implicit retirement')
