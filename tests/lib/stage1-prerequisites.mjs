// v2.1 prerequisites are stable IDs. Do not insert S/R rows into the 1–116
// progress sequence or infer that completing a legacy lesson passed a clinic.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const read=name=>readFileSync(new URL('../../'+name,import.meta.url),'utf8')
export function foundationRows(){
 const ctx={}
 for(const file of ['spiral-pilot','spiral-ext','ref-clinics'])runInNewContext(read('src/'+file+'.js'),ctx)
 const rows=JSON.parse(JSON.stringify([...ctx.HangulSpiralPilot.SPIRAL_LESSONS,...ctx.HangulRefClinics.REF_CLINICS]))
 const spec=read('spec/00-phonology-orthography.md')
 const expected=[...spec.matchAll(/\|\s*([SR]\d\d)\s*\|\s*`([a-z0-9-]+)`\s*\|/gu)].map(m=>[m[1],m[2]])
 assert.equal(expected.length,66,'48 spiral lessons and 18 clinics')
 assert.deepEqual(rows.map(r=>[r.code,r.lessonId]),expected,'foundation identifiers must match spec/00')
 return rows
}

export function stageOnePlan(foundationIds){
 const plan=new Map()
 for(const line of read('spec/01-topik1-level1.md').split(/\r?\n/)){
  if(!/^\|\s*\d{3}\s*\|/u.test(line))continue
  const [,number,key,,,depends]=line.split('|').map(s=>s.trim())
  const no=Number(number)
  assert.equal(no,117+plan.size,'non-contiguous spec/01 row')
  assert.match(key,/^`[a-z0-9-]+`$/u,'invalid stable ID in spec/01')
  const prerequisites=depends.split(/,\s*/u).map(dep=>{
   if(foundationIds.has(dep))return dep
   const row=plan.get(Number(dep))
   assert(row,'Lesson '+no+': unknown or forward prerequisite '+dep)
   return row.lessonId
  })
  assert.equal(new Set(prerequisites).size,prerequisites.length,'duplicate prerequisite in spec/01')
  plan.set(no,{lessonId:key.slice(1,-1),prerequisites})
 }
 assert.equal(plan.size,90,'stage 1 specification size')
 return plan
}

export function checkStageOneDependencies(lessons,plan){
 for(const l of lessons){
  const expected=plan.get(l.lessonNo)
  assert(expected,'unknown stage 1 lesson '+l.lessonNo)
  assert.equal(l.lessonId,expected.lessonId,'Lesson '+l.lessonNo+': spec/01 lessonId')
  assert.deepEqual([...l.prerequisites].sort(),[...expected.prerequisites].sort(),'Lesson '+l.lessonNo+': spec/01 exact prerequisites')
 }
}
