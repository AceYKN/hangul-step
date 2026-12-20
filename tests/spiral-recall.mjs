// Prompt visibility and help attribution, not a test of learner mastery.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const ctx={}
for(const module of ['spiral-pilot','spiral-ext','v2-ui']){
 runInNewContext(readFileSync('src/'+module+'.js','utf8'),ctx)
}
const {createScaffoldController}=ctx.HangulV2UI
const spells=ctx.HangulSpiralPilot.SPIRAL_LESSONS.flatMap(l=>l.exercises).filter(t=>t.kind==='spell')
const syllables=s=>s.normalize('NFC').replace(/[^가-힣]/gu,'')
const {spell}=runInNewContext(readFileSync('src/engine.js','utf8')+'\n;({spell})')
const keys=s=>s.normalize('NFC').replace(/[^가-힣ㄱ-ㅣᄀ-ᇿ]/gu,'').normalize('NFC').replace(/[가-힣]/gu,ch=>spell(ch))
function noCopy(t){
 // Guided modelling and post-error correction may teach the entire answer.
 // Check pre-response cues, one at a time and across successive hints.
 const parts=[t.prompt,...t.hints||[]]
 for(const cue of [...parts,parts.join(' ')]){
  assert(!syllables(cue).includes(t.answer),t.id+': full spelling in recall help')
  assert(!keys(cue).includes(spell(t.answer)),t.id+': complete key sequence in recall help')
 }
}
const focused=spells.filter(t=>t.tier==='recall')
assert(focused.length>=45)
assert.deepEqual(Array.from(focused.filter(q=>q.allowHintBeforeFirst===false),q=>q.id).sort(),
 ['s28-t1','s33-t1','s37-t1','s41-t1','s48-r1'],'the five published closed written recalls')
for(const n of [16,17,23,31,33,37,38,39,41,43]){
 assert(focused.some(q=>q.id==='s'+n+'-r1'))
}
for(const q of focused){
 assert(q.hints.length>=2,q.id+': first cue, then more specific cue')
 assert.notEqual(q.hints[0],q.hints[1])
 noCopy(q)
 const cold=createScaffoldController(q)
 if(q.allowHintBeforeFirst===false){
  assert.equal(cold.canRequestHint,false,q.id+': no hints before the cold attempt')
  assert.equal(cold.requestHint().allowed,false)
  assert.equal(cold.hintsUsed,0)
 }
 assert.equal(cold.recordFirstAttempt().independent,true)
 for(const tier of ['recall','spaced']){
  const supported=createScaffoldController({...q,tier})
  if(q.allowHintBeforeFirst===false){
   assert.equal(supported.requestHint().allowed,false,q.id+': a spaced replay still begins without a hint')
   assert(supported.recordFirstAttempt().independent,q.id+': blocked hints do not mark an attempt assisted')
  }
  for(const h of q.hints){
   assert(supported.canRequestHint)
   assert.equal(supported.requestHint().hint,h)
   assert.equal(supported.independent,false)
  }
  assert(!supported.requestHint().allowed)
  const result=supported.recordFirstAttempt()
  assert(result.assisted&&!result.independent,q.id+': hint cannot earn an independent result')
 }
}
for(const t of spells.filter(t=>t.tier==='transfer')){
 const gate=createScaffoldController(t)
 assert(!gate.requestHint().allowed,t.id+': transfer before first response')
 assert.equal(gate.recordFirstAttempt().independent,true)
}
const sample={id:'probe',prompt:'读提示',hints:['한','잔'],answer:'한잔'}
assert.throws(()=>noCopy(sample),/full spelling/)
assert.throws(()=>noCopy({...sample,hints:['한 · 잔']}),/full spelling/)
assert.throws(()=>noCopy({...sample,hints:['ㅎ + ㅏ + ㄴ','잔']}),/complete key sequence/)
assert.throws(()=>noCopy({...sample,hints:['ᄒ + ᅡ + ᆫ','잔']}),/full spelling|complete key sequence/)
assert.throws(()=>noCopy({...sample,answer:'문',hints:['ㅁ','ㅜ, ㄴ']}),/complete key sequence/)
console.log('OK · Recall cues, assisted results and transfer first attempts:',focused.length)
