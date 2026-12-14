// Simulated checks only. Human first-time readers still need to test the steps.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const ctx={}
for(const f of ['spiral-pilot','spiral-ext'])runInNewContext(readFileSync('src/'+f+'.js','utf8'),ctx)
const lessons=JSON.parse(JSON.stringify(ctx.HangulSpiralPilot.SPIRAL_LESSONS))
const {spell}=runInNewContext(readFileSync('src/engine.js','utf8')+'\n;({spell})')
const plain=s=>s.normalize('NFC').replace(/[^가-힣]/gu,'')
const byCode=code=>lessons.find(l=>l.code===code)
let spells=0,transfers=0
function checkFoundations(rows){
 const letters=new Set()
 let before=''
 for(const {exercises,...lesson}of rows){
  for(const key of lesson.add)letters.add(key)
  before+=plain(JSON.stringify(lesson))
  for(const e of exercises){
   if(e.kind==='spell'){
    for(const key of spell(e.answer)){
     assert(letters.has(key),e.id+': unseen key '+key)
     assert(e.padLetters.includes(key),e.id+': missing fallback key '+key)
    }
    spells++
   }
   if(e.tier==='transfer'){
    const key=plain(e.answer||e.audioText)
    assert(key&&!before.includes(key),e.id+': already seen')
    const clues=[e.prompt,...e.hints||[]].join(' ')
    assert(!plain(clues).includes(key),e.id+': answer in question or hint')
    transfers++
   }
   before+=plain(JSON.stringify(e))
  }
 }
}
checkFoundations(lessons)
const counts={spells,transfers}
const copy=structuredClone(lessons)
copy[44].layers.reference[0].body+=' 밥 이!'
assert.throws(()=>checkFoundations(copy),/s46-t1: already seen/)
const [ime,edge,cafe,cap]=['S45','S46','S47','S48'].map(byCode)
const task=(l,k)=>l.exercises.find(e=>e.id===k)
assert.match(ime.coreSteps[0].body,/Shift（上档键）/)
assert.match(edge.coreSteps[1].body,/半角句号.*不是/)
assert.match(edge.layers.deepDive.map(d=>d.body).join(''),/S28.*主语.*宾语/)
assert.match(edge.exercises.find(e=>e.id==='s46-t2').prompt,/S33/)
assert.equal(cafe.coreSteps[0].gloss,'你好。')
assert.equal(cafe.coreSteps[1].gloss,'请给我两杯咖啡。')
assert.equal(cap.coreSteps[0].gloss,'谢谢。')
const intro=task(cafe,'s47-c1')
assert.match(intro.prompt,/王敏/)
assert.equal(intro.options[intro.correctIndex].label,'안녕하세요. 저는 왕민이에요. 만나서 반갑습니다.')
for(const option of intro.options){
 assert.match(option.label,/^안녕하세요\. 저는 .+\. 만나서 반갑습니다\.$/)
 assert(option.why.includes('S23'))
}
const price=task(cafe,'s47-l1')
const model=plain(JSON.stringify({...cafe,exercises:[]}))
assert(!model.includes(plain(price.audioText)),'sample order should not give the listening price')
assert(!model.includes(plain(task(cap,'s48-fl1').audioText)),'sample appointment gives next listening response')
assert.match(cafe.coreSteps[0].body,/营业/)
assert.match(cafe.layers.traps[0].body,/이거 뭐예요\?.*这是什么/)
const capWrite=task(cap,'s48-r1')
assert.equal(capWrite.answer,'국물')
assert(capWrite.hints.length>=2&&capWrite.hints.every(h=>!plain(h).includes(capWrite.answer)))
const capListen=task(cap,'s48-fl1')
assert.equal(capListen.audioSource,'tts')
assert.match(capListen.prompt,/练习/)
assert.doesNotMatch(JSON.stringify([cafe,cap]),/盲听|你已具备|已经能独立|均已完整覆盖/)
for(const l of [ime,edge,cafe,cap]){
 for(const e of l.exercises.filter(e=>e.options)){
  assert.equal(e.options.length,3,e.id)
  assert.equal(new Set(e.options.map(v=>v.label)).size,3,e.id)
  for(const [i,v]of e.options.entries()){
   if(i===e.correctIndex)continue
   const src=v.why.match(/回看 (S\d{2}) 第 (\d+) 步/)
   assert(src,e.id+': feedback should cite a review step')
   assert(byCode(src[1])?.coreSteps[Number(src[2])-1]&&src[1]<=l.code,e.id+': invalid review step')
   assert(v.why.split('。').filter(Boolean).length>=3,e.id+': identify, correct, revisit')
  }
 }
}
console.log('OK · S01–48 spelling and transfers',counts,'S45–48 glossary, prerequisites, plausible distractors and per-option review anchors.')
