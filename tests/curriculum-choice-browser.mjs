// Exercise the actual pinned packet. Deterministic RNG proves a non-identity
// order without making the test depend on which choice a writer marked correct.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-step.invalid/hangul-step/'
const manifest=JSON.parse(readFileSync('curriculum/manifest.json'))
const stage=manifest.stages.find(s=>s.stage===1)
const body=readFileSync('stages/stage-1.json')
const {lessons}=JSON.parse(body)
assert.equal(lessons.length,stage.count)
assert(lessons.length)
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 const page=await browser.newPage({viewport:{width:360,height:800}})
 page.setDefaultTimeout(5000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>{
  const url=r.request().url()
  if(url===base)return r.fulfill({path:'index.html',contentType:'text/html; charset=utf-8'})
  if(url===base+'curriculum/manifest.json')return r.fulfill({path:'curriculum/manifest.json',contentType:'application/json'})
  if(url===new URL(stage.url,base).href)return r.fulfill({body,contentType:'application/json'})
  return r.abort()
 })
 await page.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
 await page.goto(base+'#lesson/'+lessons[0].lessonNo)
 await page.locator('[data-ex-idx="0"]').waitFor()
 const attempts=await page.evaluate(async lessons=>{
  const key='hangul-step.curriculum.v1'
  const rng=Math.random
  let count=0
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
     const order=()=>check(JSON.stringify(buttons().map(b=>b.textContent))===JSON.stringify(expected.map(v=>v.text)),'choice order changed or not shuffled')
     order()
     for(const v of [...expected.filter(x=>!x.correct),expected.find(x=>x.correct)]){
      const index=expected.indexOf(v)
      const button=buttons()[index]
      check(!button.disabled,'premature lock')
      button.click()
      order()
      check(card().querySelector(v.correct?'.good p':'.bad p')?.textContent===v.why,'feedback mismatch: '+v.text)
      check(buttons().every(b=>b.disabled===v.correct),'grading mismatch')
      if(!v.correct)check(card().querySelector('.cur-backstep summary')?.textContent.startsWith('回看第 '+v.backStep+' 步'),'wrong review anchor')
      const saved=JSON.parse(localStorage.getItem(key))
      const histories=Object.values(saved.srs[l.lessonNo].retrieval.targets).flatMap(t=>t.history).filter(h=>h.taskId===c.id)
      const last=histories.at(-1)
      check(last?.mode==='recognition'&&last.result===(v.correct?'correct':histories.length===1?'miss':'retry'),'history mismatch: '+JSON.stringify(last))
      check(last.category===(histories.length===1?'miss':'correction'),'mistake must not count as independent')
      count++
     }
    }
   }
  }finally{Math.random=rng;localStorage.removeItem(key)}
  return count
 },lessons)
 assert.equal(attempts,2*lessons.reduce((n,l)=>n+l.checks.reduce((m,c)=>m+c.choices.length,0),0))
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
 console.log('OK · '+attempts+' graded choices across '+lessons.length+' lessons, stable order, retry focus, keyboard, corrected-work evidence.')
}finally{await browser.close()}
