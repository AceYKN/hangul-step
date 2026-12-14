// Test 37 revised recall tasks in the generated classroom. Local, synthetic records only.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const ids=["s16-r1","s17-r1","s23-r1","s31-r1","s33-r1","s37-r1","s38-r1","s39-r1","s41-r1","s43-r1","s03-r1","s05-r1","s08-r1","s09-r1","s10-r1","s10-r2","s13-r1","s14-r1","s14-r2","s15-r1","s18-r1","s19-r1","s19-r2","s21-r1","s22-r1","s25-r1","s25-r2","s26-r1","s26-r2","s27-r1","s27-r2","s29-r1","s29-r2","s30-r1","s35-r1","s35-r2","s42-r1"]
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const base='https://hangul-step.invalid/hangul-step/'
try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:800},timezoneId:'Asia/Taipei'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',r=>r.request().url()===base?r.fulfill({contentType:'text/html; charset=utf-8',body:readFileSync('index.html')}):r.abort())
  await page.clock.setFixedTime(new Date('2026-12-14T22:22:00+08:00'))
  await page.goto(base+'#spiral/0')
  await page.locator('.classroom').waitFor()
  const result=await page.evaluate(ids=>{
   const q=s=>document.querySelector(s), done=[]
   for(const [idx,l] of HangulSpiralPilot.SPIRAL_LESSONS.entries()){
    const original=l.exercises
    try{
     for(const ex of original.filter(e=>ids.includes(e.id))){
      const ensure=(ok,msg)=>{if(!ok)throw Error(ex.id+': '+msg)}
      localStorage.clear()
      localStorage.setItem('hangul-step.ja','off')
      const enter=()=>{
       l.exercises=[ex]
       HangulSpiralApp.spiralLesson(idx)
       for(const step of l.coreSteps)q('#sp-next').click()
      }
      enter()
      ensure(!q('#clue')&&!q('article details, article .big'),'answer shown on first paint')
      for(const h of ex.hints){
       q('#sp-hint').click()
       ensure(q('#clue').textContent.endsWith(h),'unexpected hint')
       ensure(document.documentElement.scrollWidth<=innerWidth+1,'hint overflow')
      }
      ensure(!q('#sp-hint'),'hint not exhausted')
      const key='hangul-step.spiral.v1.aid.'+[l.lessonId,HangulSpiralPilot.skillEdition(l,'write'),ex.id].join(':')
      ensure(localStorage.getItem(key)==='2026-12-14','assistance marker missing')
      enter()
      for(const k of spell(ex.answer))q('[data-sp-key="'+k+'"]:enabled').click()
      q('#sp-check').click()
      ensure(q('.good')?.innerText.includes('借助提示'),'assisted mark lost after re-entry')
      const [t]=Object.values(HangulSpiralApp.loadSpiralSave().retrieval.targets).filter(t=>t.skill==='write')
      ensure(t.history.length===1&&t.history[0].assisted&&t.history[0].result==='assisted_ok','unexpected score')
      ensure(t.lastIndependentDay===null&&t.round===0&&!t.transferPassed,'restored hint counted independently')
      done.push(ex.id)
     }
    }finally{l.exercises=original}
   }
   return done
  },ids)
  assert.deepEqual(result.sort(),[...ids].sort())
  assert.deepEqual(errors,[])
  await page.close()
  console.log('OK · '+width+'px: '+result.length+' real prompts, no initial model, two visible hint levels, assisted record retained after re-entry')
 }
}finally{await browser.close()}
