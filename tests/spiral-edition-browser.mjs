// Simulate a new scenario under the same lesson ID. A past completion still
// unlocks the following lesson, but its review is not due in the new edition.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-step.invalid/hangul-step/'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>r.request().url()===base?r.fulfill({contentType:'text/html; charset=utf-8',body:readFileSync('index.html')}):r.abort())
 await page.goto(base+'#spiral')
 const results=await page.evaluate(()=>{
  const app=HangulSpiralApp,R=HangulRetrieval,all=HangulSpiralPilot
  const prior=all.SPIRAL_LESSONS[33],lessonId=prior.lessonId
  const task=prior.exercises.find(e=>e.kind==='choice')
  const lessons=all.SPIRAL_LESSONS.slice()
  lessons[33]={...prior,edition:2,coreSteps:[],exercises:[task]}
  window.HangulSpiralPilot={...all,SPIRAL_LESSONS:lessons}
  const saved=app.loadSpiralSave()
  saved.completed=[lessonId]
  const old=R.ensureTarget(saved.retrieval,{lessonId,skill:'write',edition:1})
  old.dueDate='2000-01-01'
  old.history.push({taskId:'original',day:'1999-12-31',result:'correct'})
  // Prime an actual historical task under its old edition. This would
  // otherwise be eligible in the new scenario because the task ID is stable.
  const grade=edition=>{saved.retrieval=R.recordAttempt(saved.retrieval,{
   lessonId,skill:'read',edition,taskId:task.id,correct:true,day:'2001-02-02'
  }).state}
  grade(1)
  const persist=()=>localStorage.setItem('hangul-step.spiral.v1',JSON.stringify(saved))
  const due=()=>[...document.querySelectorAll('main h2')].find(h=>h.textContent.includes('项到期'))?.textContent||''
  persist()
  app.spiralHome()
  const oldDue=due(),unlocked=!!document.querySelector('main a[href="#spiral/34"]')
  const current=R.ensureTarget(saved.retrieval,{lessonId,skill:'listen',edition:2})
  current.dueDate='2001-02-03'
  // A pending listen target without an answered listen task is not a
  // review item; the current read attempt is the only actionable one.
  grade(2)
  persist()
  app.spiralHome()
  const newDue=due()
  const dueLinks=[...document.querySelectorAll('main a[href^="#spiral-review/"]')].map(a=>a.getAttribute('href'))
  app.spiralLesson(33)
  ;[...document.querySelectorAll('[data-sp-choice]')].find(b=>b.textContent===task.options[task.correctIndex].label).click()
  document.querySelector('#sp-next').click()
  const state=app.loadSpiralSave()
  return {oldDue,newDue,dueLinks,unlocked,lessonId,completed:state.completed,status:document.querySelector('main .tip')?.textContent,
   expected:R.formatTargetStatus(current),untouched:JSON.stringify(old)===JSON.stringify(state.retrieval.targets[R.targetKey(old)])}
 })
 assert.equal(results.oldDue,'')
 assert.match(results.newDue,/\b1 项到期/)
 assert.deepEqual(results.dueLinks,['#spiral-review/33/read'])
 assert.equal(results.status,results.expected)
 assert.equal(results.untouched,true)
 assert.equal(results.unlocked,true)
 assert.deepEqual(results.completed,[results.lessonId])
 assert.deepEqual(errors,[])
 console.log('OK · only current spiral edition due and shown on completion; historical records and next unlock preserved')
}finally{await browser.close()}
