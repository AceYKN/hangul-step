// Real rendered classroom and browser-local records, not learner evidence.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-step.invalid/hangul-step/'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const day='2026-12-14',tomorrow='2026-12-15'
const aidId='s01-block-ai:1:s01-r1'
const now=d=>new Date(d+'T13:00:00+08:00')
const errors=[]
try{
 for(const width of [320,390,1280]){
  const context=await browser.newContext({viewport:{width,height:815},hasTouch:true,timezoneId:'Asia/Taipei'})
  await context.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
  await context.route('**/*',r=>r.request().url()===base?r.fulfill({contentType:'text/html; charset=utf-8',body:readFileSync('index.html')}):r.abort())
  await context.clock.setFixedTime(now(day))
  const open=async()=>{
   const p=await context.newPage()
   p.setDefaultTimeout(6000)
   p.on('pageerror',e=>errors.push(e.message))
   await p.goto(base+'#spiral/0')
   await p.locator('.classroom').waitFor()
   return p
  }
  const page=await open()
  const start=async(p,reset=false)=>p.evaluate(reset=>{
   if(reset)localStorage.clear()
   HangulSpiralApp.spiralLesson(0)
   for(let i=0;i<3;i++)document.querySelector('#sp-next').click()
   if(!document.querySelector('article .big'))throw Error('expected worked example')
   for(const c of 'ㅇㅏㅇㅣ')document.querySelector('[data-sp-key="'+c+'"]:enabled').click()
   document.querySelector('#sp-check').click()
   document.querySelector('#sp-next').click()
   if(!document.querySelector('#sp-hint'))throw Error('expected first recall')
  },reset)
  const type=async(p,keys='ㅇㅏㅇㅣ')=>p.evaluate(keys=>{
   for(const c of keys)document.querySelector('[data-sp-key="'+c+'"]:enabled').click()
   document.querySelector('#sp-check').click()
  },keys)
  const target=p=>p.evaluate(()=>HangulSpiralApp.loadSpiralSave().retrieval.targets['s01-block-ai:core:write:1'])
  const marker=p=>p.evaluate(id=>localStorage.getItem('hangul-step.spiral.v1.aid.'+id),aidId)
  const hint=async p=>{
   await p.locator('#sp-hint').tap()
   assert.equal(await marker(p),day)
   assert.equal(await target(p),undefined)
  }
  const assisted=async p=>{
   await type(p)
   assert.match(await p.locator('.good').innerText(),/借助提示/)
   const t=await target(p)
   assert.deepEqual(t.history.map(h=>[h.category,h.result,h.assisted]),[['guided','assisted_ok',true]])
   assert.equal(t.round,0)
   assert.equal(t.consecutiveMisses,0)
   assert.equal(t.lastIndependentDay,null)
   assert.equal(t.recheckPending,true)
   assert.equal(t.dueDate,tomorrow)
   assert.equal(t.transferPassed,false)
  }

  // The normal S01 board and cursor directions are not answer assistance.
  await start(page,true)
  await page.locator('[data-sp-key="ㅇ"]').tap()
  await page.locator('#sp-undo').tap()
  assert.equal(await marker(page),null)
  await type(page)
  assert.match(await page.locator('.good').innerText(),/独立拼写/)
  assert.equal((await target(page)).history[0].assisted,false)
  await start(page,true)
  await hint(page)
  await page.locator('#sp-hint').tap()
  await page.locator('#sp-prev').tap()
  await type(page)
  await page.locator('#sp-next').tap()
  await assisted(page)

  await start(page,true)
  await hint(page)
  await page.reload()
  await page.locator('.classroom').waitFor()
  await start(page)
  await assisted(page)

  // An existing tab must check help markers at submission, not only at mount.
  await start(page,true)
  const peer=await open()
  await start(peer)
  await hint(page)
  await assisted(peer)
  await peer.close()

  // Assistance is not a wrong answer. A genuine independent miss stays the
  // first event, even if the learner seeks help and reopens the classroom.
  await start(page,true)
  await type(page,'ㅇㅣㅇㅣ')
  assert.equal(await marker(page),null)
  await page.locator('#sp-hint').tap()
  await start(page)
  await type(page)
  const fixed=await target(page)
  assert.deepEqual(fixed.history.map(h=>h.category),['miss','correction'])
  assert.equal(fixed.history[1].assisted,true)
  assert.equal(fixed.consecutiveMisses,1)

  // Export *before* an answer, then restore with no aid key on this device.
  await start(page,true)
  await hint(page)
  await page.goto(base+'#backup')
  const ready=page.waitForEvent('download')
  await page.locator('#transfer-spiral a').first().click()
  const buffer=readFileSync(await (await ready).path())
  const raw=JSON.parse(buffer.toString())
  assert.deepEqual(raw.data.aid,{[aidId]:day})
  assert.equal(raw.data.retrieval,undefined)
  assert(!buffer.toString().includes('아이'))
  await page.evaluate(()=>localStorage.clear())
  await page.reload()
  await page.locator('#transfer-spiral input').setInputFiles({name:'saved.json',mimeType:'application/json',buffer})
  await page.locator('#transfer-spiral [data-yes]').click()
  await page.locator('#transfer-spiral [data-undo]').waitFor()
  await page.goto(base+'#spiral/0')
  await page.locator('.classroom').waitFor()
  assert.equal(await marker(page),null)
  await start(page)
  await assisted(page)

  // The next calendar day must still permit an unassisted attempt.
  await context.clock.setFixedTime(now(tomorrow))
  await start(page)
  await type(page)
  const recovered=await target(page)
  assert.equal(recovered.history.at(-1).assisted,false)
  assert.equal(recovered.lastIndependentDay,tomorrow)
  assert.equal(recovered.consecutiveMisses,0)
  await context.close()
  assert.deepEqual(errors,[])
  console.log('OK · '+width+'px: S01 help persists on Back, refresh, other tab and backup; normal board, independent miss and next-day recovery remain distinct')
 }
}finally{await browser.close()}
