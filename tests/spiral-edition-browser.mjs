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

 // Two independent browser contexts simulate a transfer. The histories use
 // the old task IDs. Old writing stays inspectable but is not active practice.
 for(const width of [320,390,1280]){
  const open=async()=>{
   const p=await browser.newPage({viewport:{width,height:810},hasTouch:true,timezoneId:'Asia/Taipei'})
   p.setDefaultTimeout(5000)
   p.on('pageerror',e=>errors.push(e.message))
   await p.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
   await p.route('**/*',r=>r.request().url()===base?r.fulfill({contentType:'text/html; charset=utf-8',body:readFileSync('index.html')}):r.abort())
   await p.goto(base+'#spiral')
   await p.locator('.spiral-shell').waitFor()
   return p
  }
  const storageKey='hangul-step.spiral.v1'
  const save=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),storageKey)
  const panel='#transfer-spiral'
  const download=async p=>{
   await p.goto(base+'#backup')
   const ready=p.waitForEvent('download')
   await p.locator(panel+' a').first().click()
   return readFileSync(await (await ready).path())
  }
  const restore=async(p,buffer,attempts,active,scheduled)=>{
   assert.equal(await save(p),null)
   await p.goto(base+'#backup')
   await p.locator(panel+' input').setInputFiles({name:'spiral.json',mimeType:'application/json',buffer})
   await p.locator(panel+' [data-preview]').waitFor()
   const preview=await p.locator(panel+' tbody tr').evaluateAll(rows=>Object.fromEntries(
    rows.map(r=>[r.cells[0].textContent,Number(r.cells[2].textContent)])))
   assert.deepEqual(preview,{'完成课数':2,'练习记录':attempts,'复习目标':active,'已排复习':scheduled})
   await p.locator(panel+' [data-yes]').click()
   await p.locator(panel+' [data-undo]').waitFor()
   assert.equal(await p.locator(panel+' [data-stat]').textContent(),'练习记录 '+attempts+' 条 · 已排复习 '+scheduled+' 项')
   await p.reload()
   await p.goto(base+'#spiral')
   await p.locator('.spiral-shell').waitFor()
  }
  const previous=await open()
  const old=await previous.evaluate(k=>{
   const R=HangulRetrieval,L=HangulSpiralPilot.SPIRAL_LESSONS,day=R.localDayFromNow(Date.now(),-1)
   let state=R.createRetrievalState()
   for(const idx of [2,17]){
    const lesson=L[idx]
    for(const e of lesson.exercises){
     const write=e.kind==='spell',skip=!write&&idx===2
     state=R.recordAttempt(state,{lessonId:lesson.lessonId,edition:1,taskId:e.id,day,
      skill:write?'write':'listen',correct:!skip,zone:'Asia/Taipei',
      invalidReason:skip?'skipped':null,audioSource:e.audioSource}).state
    }
   }
   const record={completed:[L[2].lessonId,L[17].lessonId],retrieval:state}
   localStorage.setItem(k,JSON.stringify(record))
   return record
  },storageKey)
  const file=await download(previous)
  await previous.close()
  const p=await open()
  await restore(p,file,6,2,1)
  assert.deepEqual((await save(p)).retrieval,old.retrieval)
  const links=async()=>p.locator('main a[href^="#spiral-review/"]').evaluateAll(rows=>rows.map(a=>a.hash))
  assert.deepEqual(await links(),['#spiral-review/17/listen'])
  assert.equal(await p.locator('main a[href="#spiral/2/s03-l1"]').count(),1)
  for(const i of [3,18])assert.equal(await p.locator('main a[href="#spiral/'+i+'"]').count(),1)
  await p.goto(base+'#spiral/14')
  await p.locator('.layer-ref summary').tap()
  assert.doesNotMatch(await p.locator('.layer-ref').innerText(),/물이에요|元音助词/u)
  for(const [i,steps,letters,answer] of [[2,2,['ㄴㅏ','ㄴㅗ'],'노'],[17,3,['ㅇㅘㅇ','ㅁㅜㄹㅇㅣㅇㅔㅇㅛ'],'물이에요']]){
   await p.goto(base+'#spiral/'+i)
   await p.locator('.explanation>.tip').waitFor()
   assert.equal(await p.locator('.layer-ja').count(),0)
   const next=()=>p.locator('#sp-next').tap()
   for(let n=0;n<steps;n++){
    assert(!(await p.locator('.classroom').textContent()).includes(answer))
    await next()
   }
   await p.locator('#sp-skip-listen').tap()
   await next()
   for(const keys of letters){
    assert(!(await p.locator('main').textContent()).includes(answer))
    for(const c of keys)await p.locator('[data-sp-key="'+c+'"]:enabled').tap()
    await p.locator('#sp-check').tap()
    await p.locator('.good').waitFor()
    await next()
   }
   const current=await save(p),id=old.completed[i===2?0:1]
   const writing=current.retrieval.targets[id+':core:write:2']
   assert.deepEqual(current.retrieval.targets[id+':core:write:1'],old.retrieval.targets[id+':core:write:1'])
   assert.deepEqual(current.retrieval.targets[id+':core:listen:1'].history.slice(0,1),old.retrieval.targets[id+':core:listen:1'].history)
   assert.equal(current.retrieval.targets[id+':core:listen:2'],undefined)
   assert.equal(writing.history.length,2)
   assert.equal(writing.transferPassed,false)
   assert.equal(await p.locator('main .tip').first().textContent(),await p.evaluate(t=>HangulRetrieval.formatTargetStatus(t),writing))
   assert.deepEqual(current.completed,old.completed)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  const merged=await save(p),secondFile=await download(p)
  await p.close()
  const q=await open()
  await restore(q,secondFile,12,4,3)
  assert.deepEqual((await save(q)).retrieval,merged.retrieval)
  assert.deepEqual((await save(q)).completed,old.completed)
  assert.equal(await q.locator('main a[href$="/write"]').count(),0)
  assert.equal(await q.locator('main a[href="#spiral/2/s03-l1"]').count(),1)
  await q.close()
  assert.deepEqual(errors,[])
  console.log('OK · S03/S18 isolated writing edition, old listen, backup → restore → reattempt → restore at '+width+'px')
 }
}finally{await browser.close()}
