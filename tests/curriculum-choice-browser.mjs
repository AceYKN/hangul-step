// Exercise the actual pinned packet. Deterministic RNG proves a non-identity
// order without making the test depend on which choice a writer marked correct.
import assert from 'node:assert/strict'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-step.invalid/hangul-step/'
const {html,manifest,packet:body,entry:stage,publication}=publishedCurriculumFiles()
const {lessons}=JSON.parse(body)
assert.equal(lessons.length,stage.count)
assert(lessons.length)
// Two exact recognition items are paused, and one exact worked example
// stays interactive without grading. Never derive these from the runtime.
const worked={no:117,lessonId:'l1-sov-word-order',edition:1,id:'c3'}
const workedLesson=lessons.find(l=>l.lessonNo===worked.no)
assert.equal(workedLesson?.lessonId,worked.lessonId)
assert.equal(workedLesson?.edition,worked.edition)
const workedCheck=workedLesson.checks.find(c=>c.id===worked.id)
assert.equal(workedCheck?.choices.length,3)
const heldId='l1-neg-mot'
const heldChecks=['c1','c3']
const heldLesson=lessons.find(l=>l.lessonNo===145)
assert.equal(heldLesson?.lessonId,heldId)
assert.deepEqual(heldLesson.checks.filter(c=>heldChecks.includes(c.id)).map(c=>[c.id,c.choices.length]),[['c1',3],['c3',3]])
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 const page=await browser.newPage({viewport:{width:360,height:800}})
 page.setDefaultTimeout(5000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>{
  const url=r.request().url()
  if(url===base)return r.fulfill({body:html,contentType:'text/html; charset=utf-8'})
  if(url===base+publication.manifest)return r.fulfill({body:manifest,contentType:'application/json'})
  if(url===new URL(stage.url,base).href)return r.fulfill({body,contentType:'application/json'})
  return r.abort()
 })
 await page.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
 await page.goto(base+'#lesson/'+lessons[0].lessonNo)
 await page.locator('[data-ex-idx="0"]').waitFor()
 const observed=await page.evaluate(async ({lessons,heldId,heldChecks,worked})=>{
  const key='hangul-step.curriculum.v1'
  const rng=Math.random
  let count=0
  const held=[],workedAttempts=[]
  try{
   for(const rotate of [true,false])for(const l of lessons){
    localStorage.removeItem(key)
    Math.random=()=>rotate?0:0.99999
    await HangulCurriculumApp.lessonPage(l.lessonNo)
    // A redraw must never move a button under the learner's finger.
    Math.random=()=>rotate?0.99999:0
    for(const [i,c]of l.checks.entries()){
     const expected=c.choices.slice()
     if(rotate)expected.push(expected.shift())
     const card=()=>document.querySelector('[data-ex-idx="'+i+'"]')
     const buttons=()=>[...card().querySelectorAll('[data-cur-choice]')]
     const check=(ok,msg)=>{if(!ok)throw Error(l.lessonNo+'/'+c.id+': '+msg)}
     if(l.lessonId===heldId&&heldChecks.includes(c.id)){
      check(card()?.dataset.curHeld===c.id&&card().querySelector('h3')?.textContent==='这道旧题暂停计分','expected the exact held-study placeholder')
      check(!card().querySelector('button,input,select,textarea,[data-cur-choice]'),'held item has answer controls')
      check(!c.choices.some(choice=>[choice.text,choice.why].some(text=>card().textContent.includes(text))),'held item exposes old choice or feedback')
      held.push(l.lessonNo+'/'+c.id)
      continue
     }
     check(!card()?.hasAttribute('data-cur-held'),'unapproved recognition item held')
     const practiceOnly=l.lessonNo===worked.no&&l.lessonId===worked.lessonId&&l.edition===worked.edition&&c.id===worked.id
     const badge=()=>card().querySelector('[data-cur-worked-recognition]')
     check(practiceOnly?
      badge()?.dataset.curWorkedRecognition===c.id&&badge().textContent.includes('本题只练习，不计独立成绩，也不新增复习安排')
      :!badge(),'only the scoped worked example may be ungraded')
     const order=()=>check(JSON.stringify(buttons().map(b=>b.textContent))===JSON.stringify(expected.map(v=>v.text)),'choice order changed or not shuffled')
     order()
     for(const v of [...expected.filter(x=>!x.correct),expected.find(x=>x.correct)]){
      const index=expected.indexOf(v)
      const button=buttons()[index]
      check(!button.disabled,'premature lock')
      const before=practiceOnly?localStorage.getItem(key):undefined
      button.click()
      order()
      check(card().querySelector(v.correct?'.good p':'.bad p')?.textContent===v.why,'feedback mismatch: '+v.text)
      check(buttons().every(b=>b.disabled===v.correct),'grading mismatch')
      if(!v.correct)check(card().querySelector('.cur-backstep summary')?.textContent.startsWith('回看第 '+v.backStep+' 步'),'wrong review anchor')
      if(practiceOnly){
       check(badge()?.dataset.curWorkedRecognition===c.id,'worked badge lost on redraw')
       check(localStorage.getItem(key)===before,'worked attempt changed exact archive bytes')
       workedAttempts.push([l.lessonNo+'/'+c.id,v.correct])
       continue
      }
      const saved=JSON.parse(localStorage.getItem(key))
      const histories=Object.values(saved.srs[l.lessonNo].retrieval.targets).flatMap(t=>t.history).filter(h=>h.taskId===c.id)
      const last=histories.at(-1)
      check(last?.mode==='recognition'&&last.result===(v.correct?'correct':histories.length===1?'miss':'retry'),'history mismatch: '+JSON.stringify(last))
      check(last.category===(histories.length===1?'miss':'correction'),'mistake must not count as independent')
      count++
     }
    }
    if(l.lessonId===heldId){
     const saved=JSON.parse(localStorage.getItem(key))
     const history=Object.values(saved.srs[l.lessonNo].retrieval.targets).flatMap(t=>t.history)
     if(history.some(h=>heldChecks.includes(h.taskId)))throw Error('a held choice wrote a result')
    }
   }
  }finally{Math.random=rng;localStorage.removeItem(key)}
  return {attempts:count,held,workedAttempts}
 },{lessons,heldId,heldChecks,worked})
 assert.deepEqual(observed.held,['145/c1','145/c3','145/c1','145/c3'])
 assert.deepEqual(observed.workedAttempts,[
  ['117/c3',false],['117/c3',false],['117/c3',true],
  ['117/c3',false],['117/c3',false],['117/c3',true]
 ])
 const optionCount=lessons.reduce((n,l)=>n+l.checks.reduce((m,c)=>m+c.choices.length,0),0)
 assert.equal(observed.attempts,2*(optionCount-6-workedCheck.choices.length))
 const lesson=lessons[0]
 await page.evaluate(async n=>{Math.random=()=>0;await HangulCurriculumApp.lessonPage(n)},lesson.lessonNo)
 const buttons=page.locator('[data-ex-idx="0"] [data-cur-choice]')
 const labels=await buttons.allTextContents()
 const buttonFor=correct=>buttons.nth(labels.indexOf(lesson.checks[0].choices.find(v=>v.correct===correct).text))
 const wrong=buttonFor(false)
 await wrong.focus()
 await page.keyboard.press('Enter')
 assert(await wrong.evaluate(b=>document.activeElement===b&&document.getElementById(b.getAttribute('aria-describedby'))?.classList.contains('bad')))
 await buttonFor(true).focus()
 await page.keyboard.press('Space')
 assert(await page.locator('[data-ex-idx="0"] .good').evaluate(el=>document.activeElement===el))
 await page.keyboard.press('Tab')
 assert(await page.evaluate(()=>document.activeElement.closest('[data-ex-idx]')?.dataset.exIdx==='1'))
 for(const [i,c]of lesson.checks.entries()){
  if(!i)continue
  const choices=page.locator('[data-ex-idx="'+i+'"] [data-cur-choice]')
  const text=c.choices.find(v=>v.correct).text
  await choices.nth((await choices.allTextContents()).indexOf(text)).click()
 }
 const writeIndex=lesson.checks.length
 await page.locator('[data-cur-input="'+writeIndex+'"]').fill(lesson.production.accepted[0])
 await page.locator('[data-cur-submit="'+writeIndex+'"]').click()
 await page.locator('.cur-complete').waitFor()
 const archive=await page.evaluate(()=>JSON.parse(localStorage.getItem('hangul-step.curriculum.v1')))
 assert.equal(archive.completed[lesson.lessonNo].independent,false)
 assert(!JSON.stringify(archive).includes(lesson.production.accepted[0]))
 assert.deepEqual(errors,[])
 console.log('OK · '+observed.attempts+' graded choices across '+lessons.length+' lessons, two exact held placeholders × two orders, six worked-example attempts with byte-identical storage, stable order, retry focus, keyboard and corrected-work evidence.')
}finally{await browser.close()}
