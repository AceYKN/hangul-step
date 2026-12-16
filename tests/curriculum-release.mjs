// Run separately or via tests/check.mjs. Fixtures never reach the public directory.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {compileSite} from '../lib/site-build.mjs'
import {projectCurriculum,curriculumPath,curriculumText} from '../lib/curriculum-release.mjs'

const site=compileSite()
assert.equal(readFileSync(curriculumPath,'utf8'),curriculumText(site),'Rebuild '+curriculumPath)
const live=projectCurriculum(site)
assert.equal(live.stages.length,1,'Stage 1 Units 1.1-1.15 in the build; Stage 2 still closed')
assert.deepEqual([live.stages[0].code,live.stages[0].first,live.stages[0].last,live.stages[0].count,live.stages[0].units],['stage-1',117,206,90,15])
assert.deepEqual(live.index.map(i=>i.no),Array.from({length:90},(_,k)=>117+k))
assert.deepEqual(live.index.filter(row=>row.unit==='u1-14').map(row=>row.no),[195,196,197,198,199,200])
assert.deepEqual(live.index.filter(row=>row.unit==='u1-15').map(row=>row.no),[201,202,203,204,205,206])
assert(!live.index.some(row=>row.no>=207),'Stage 2 must not be discoverable as a classroom')
assert.doesNotMatch(JSON.stringify(live),/repairPractice|extensivePractice|audioPractice|readingPractice|assessmentPractice|capstoneWriting|capstoneSpeaking|readinessTrial|afterAnswer|correctIndex/u)
assert.doesNotMatch(JSON.stringify(live),/accepted|production|revisit|repairVariants/u)

const fixture=()=>{
 const lessons=Array.from({length:5},(_,i)=>({
  lessonNo:117+i,lessonId:'sample-'+i,unitId:'u1-01',stage:'topik1-1',title:'样本 '+i,
  production:{accepted:['ANSWER']},revisit:['HINT'],repairVariants:['FEEDBACK']
 }))
 return {schema:2,stage:'stage-1',first:117,last:121,lessons}
}
const wrap=packet=>{
 const body=JSON.stringify(packet)
 const sha=createHash('sha256').update(body).digest('hex')
 const entry={stage:'stage-1',first:117,last:121,sha,bytes:Buffer.byteLength(body),
  url:'./stages/stage-1.json?v='+sha.slice(0,16)}
 return {manifest:{schema:2,published:[entry]},packets:{'stage-1.json':body}}
}
const projected=projectCurriculum(wrap(fixture()))
assert.equal(projected.stages[0].count,5)
assert.deepEqual(projected.index.map(i=>i.no),[117,118,119,120,121])
assert.doesNotMatch(JSON.stringify(projected),/ANSWER|HINT|FEEDBACK|accepted|production|revisit|repairVariants/u)
for(const change of [
 p=>p.lessons.pop(),p=>p.lessons.reverse(),p=>p.lessons[0].unitId='u1-02',
 p=>p.lessons[0].lessonId=p.lessons[1].lessonId,p=>p.last=206,p=>p.schema=1
]){
 const packet=fixture()
 change(packet)
 assert.throws(()=>projectCurriculum(wrap(packet)),assert.AssertionError)
}
for(const change of [
 s=>s.manifest.published.pop(),s=>s.manifest.published[0].sha='stale',
 s=>s.manifest.published[0].url='./curriculum/level-1.json',
 s=>s.manifest.published[0].last=120,s=>s.packets['stage-2.json']='{}'
]){
 const copy=wrap(fixture())
 change(copy)
 assert.throws(()=>projectCurriculum(copy),assert.AssertionError)
}
// Even a manifest entry for the next stage with exact bytes and a valid
// digest is still forbidden until that stage gets its own release gate.
const unauthorized=wrap(fixture())
const body2=JSON.stringify({schema:2,stage:'stage-2',first:207,last:207,lessons:[]})
const sha2=createHash('sha256').update(body2).digest('hex')
unauthorized.manifest.published.push({stage:'stage-2',first:207,last:207,sha:sha2,bytes:Buffer.byteLength(body2),url:'./stages/stage-2.json?v='+sha2.slice(0,16)})
unauthorized.packets['stage-2.json']=body2
assert.throws(()=>projectCurriculum(unauthorized),/unregistered advanced stage/)
console.log('OK · approved stage index parity; Stage 2 stays unadmitted')
