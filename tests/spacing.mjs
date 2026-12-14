import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const source=['course','guide','engine'].map(f=>readFileSync('src/'+f+'.js','utf8')).join('\n')
const {course,guides,writingFormats,layoutKeys,keyLimit,letters,question,spell,parts,
 attemptKey,writingForms,writingError}=runInNewContext(source+
 '\n;({course,guides,writingFormats,layoutKeys,keyLimit,letters,question,spell,parts,attemptKey,writingForms,writingError})')
const keys=s=>[...s].map(parts).join('')
assert.equal(spell('여기요!'),spell('여기요'))
assert.ok(writingForms({format:'punctuation',answer:'여기요!'})[0].endsWith('!'))
const validate=(item,allowed)=>{
 const {answer,format}=item
 assert.ok(Object.hasOwn(layoutKeys,format),'unknown keyboard')
 // No transcription marks, double gaps, detached punctuation or unmatched digits.
 const text=format==='date'?answer.replace(/(^| )\d+ ?([년월일])(?=[ .,?]|$)/gu,'$1$2'):answer
 assert.match(text,/^[가-힣]+(?:[.,?]? [가-힣]+)*[.?]?$/u,'canonical spelling')
 const id=attemptKey(answer)
 assert.ok(id.length<=24&&[...id].every(c=>allowed.includes(c)),'untaught letter or too many letters')
 for(const form of writingForms(item)){
  assert.ok(form.length<=keyLimit(format),'too many keystrokes')
  assert.ok([...form].every(k=>(allowed+layoutKeys[format]).includes(k)),'missing key')
  assert.equal(writingError(item,form),'')
 }
 return id
}
for(const id of Object.keys(writingFormats))assert.ok(course.some(l=>l.lessonId===id),'orphan keyboard: '+id)
const seen=new Set()
for(const [i,{lessonId}] of course.entries()){
 const plan=writingFormats[lessonId]
 const count=1+course[i].revisit.length+guides[i].variants.length
 if(i<102)assert.equal(plan,undefined,'Legacy scoring must not change')
 if(['spacing-fundamentals','spacing-punctuation'].includes(lessonId))assert.ok(plan,'Missing writing plan')
 if(plan){
  assert.deepEqual(Object.keys(plan).sort(),['revisit','variants','write'])
  assert.ok(Array.isArray(plan.revisit)&&plan.revisit.length===3,'Register D1, D4 and D11')
  assert.ok(Array.isArray(plan.variants)&&plan.variants.length===guides[i].variants.length,'Register each repair')
 }
 for(let j=0;j<count;j++){
  const item=question(i,j+2),id=attemptKey(item.answer)
  if(plan){
   assert.equal(item.format,[plan.write,...plan.revisit,...plan.variants][j])
   assert.equal(validate(item,letters(i)),id)
   assert.ok(!seen.has(id),'Only digits, spacing or punctuation differ: '+item.answer)
  }else{
   assert.equal(item.format,undefined)
   assert.equal(id,spell(item.answer))
   assert.equal(writingForms(item).length,1)
   assert.equal(writingForms(item)[0],id)
   assert.equal(writingError(item,id),'')
  }
  seen.add(id)
 }
}
// Test-only examples: do not insert future exercise data into the published lessons.
const gap={format:'spacing',answer:'집이 커요.'}
const marks={format:'punctuation',answer:'네, 커요. 커요?'}
const date={format:'date',answer:'2026년 12 월 1일.'}
for(const item of [gap,marks,date])validate(item,letters(101))
assert.equal(writingError(gap,keys('집이 커요')),'')
assert.match(writingError(gap,keys('집이커요')),/第 6 键.*漏了空格/)
for(const text of [' 집이 커요','집 이 커요','집이  커요','집이 커요 '])assert.match(writingError(gap,keys(text)),/多了空格/)
assert.equal(writingError(marks,keys(marks.answer)),'')
for(const text of ['네 , 커요. 커요?','네,커요. 커요?','네, 커요.커요?','네, 커요. 커요.','네, 커요. 커요']){
 assert.match(writingError(marks,keys(text)),/空格|标点/)
}
assert.equal(writingForms(date).length,8)
for(const y of ['',' '])for(const m of ['',' '])for(const d of ['',' ']){
 const text='2026'+y+'년 12'+m+'월 1'+d+'일.'
 assert.equal(writingError(date,keys(text)),'')
 assert.equal(attemptKey(text),attemptKey('2025년 3월 2일?'))
}
for(const text of ['20 26년 12월 1일.','2026년12월 1일.','2026년 12월1일.','2026  년 12월 1일.','2026 년 12 월 1 일 .']){
 assert.match(writingError(date,keys(text)),/空格/)
}
assert.match(writingError(date,keys('2026 년 13월 1일.')),/第 11 键.*数字/)
assert.match(writingError(date,keys('2026 년 12월 1일?')),/标点/)
for(const answer of ['가  나',' 가','2026년','가 , 나','가.나','가ː','[가]','가'.repeat(13)])
 assert.throws(()=>validate({...marks,answer},letters(101)))
for(const answer of ['20 26년','한 해','5년 6월 7일 8일','1월 2일 3'])
 assert.throws(()=>validate({...date,answer},letters(101)))
assert.throws(()=>validate({...date,answer:'2026년 12월 3일 가가가가 가가가'},letters(101)),/too many keystrokes/)
assert.throws(()=>validate({...gap,format:'typo'},letters(101)),/unknown keyboard/)
assert.throws(()=>validate(gap,letters(0)),/untaught letter/)
console.log('OK · opt-in spacing, punctuation, date variants and legacy letter-only answers')
