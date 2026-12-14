// Run from the site root. Exercise only published data under its Pages prefix.
// A route owns first focus; late responses and in-place retries do not.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-step.invalid/hangul-step/'
const manifest=readFileSync('curriculum/manifest.json')
const stage=JSON.parse(manifest).stages.find(m=>m.stage===1)
const packet=readFileSync('stages/stage-1.json')
const {lessons:[first]}=JSON.parse(packet)
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:680},reducedMotion:'reduce'})
  const errors=[]
  let hold=null
  page.setDefaultTimeout(5000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',async r=>{
   const url=r.request().url()
   if(url===base)return r.fulfill({path:'index.html',contentType:'text/html; charset=utf-8'})
   if(url===base+'curriculum/manifest.json')return r.fulfill({body:manifest,contentType:'application/json'})
   if(url===new URL(stage.url,base).href){
    if(hold)await hold
    return r.fulfill({body:packet,contentType:'application/json'})
   }
   errors.push('Unexpected request: '+url)
   return r.abort()
  })
  async function check(selector){
   await page.locator(selector+' h1').waitFor()
   const state=await page.locator(selector+' h1').evaluate(h=>({
    main:document.activeElement===document.querySelector('main'),
    visible:h.getBoundingClientRect().top>=0&&h.getBoundingClientRect().top<innerHeight
   }))
   assert.deepEqual(state,{main:true,visible:true},width+'px '+selector+' focus and heading')
  }
  const enter=selector=>page.locator(selector).first().press('Enter')
  await page.goto(base)
  await enter('main a[href="#curriculum"]')
  await check('.cur-hub')
  await enter('.cur-hub a[href="#stage/1"]')
  await check('.cur-stage-page')
  await enter('.cur-stage-cta a')
  await check('.cur-classroom')
  // The existing diagnosis and retry retain the keyboard user's place.
  const wrong=first.checks[0].choices.find(c=>!c.correct)
  const options=page.locator('[data-ex-idx="0"] [data-cur-choice]')
  const offset=(await options.allTextContents()).indexOf(wrong.text)
  assert.ok(offset>=0)
  await options.nth(offset).press('Enter')
  await page.locator('[data-ex-idx="0"] .bad').waitFor()
  assert(await page.evaluate(()=>document.activeElement.matches('[data-cur-choice][aria-describedby]')))
  await enter('.cur-classroom a[href="#stage/1"]')
  await check('.cur-stage-page')
  await page.goto(base+'#stage/2')
  await check('.cur-planned')
  // Hold a real verified packet, move focus to the header as a learner can
  // do while waiting, then test both a late completion and a route change.
  for(const leave of [false,true]){
   await page.goto(base+'#home')
   await page.reload()
   // Observe the actual async navigation promise without simulating its
   // response, omitting digest checks or relying on a timing delay.
   await page.evaluate(()=>{
    const api=window.HangulCurriculumApp
    window.HangulCurriculumApp={...api,lessonPage(...args){
     return window.pendingLesson=api.lessonPage(...args)
    }}
   })
   let release
   hold=new Promise(resolve=>{release=resolve})
   const pending=page.waitForRequest(r=>r.url()===new URL(stage.url,base).href)
   await page.goto(base+'#lesson/'+stage.first)
   const request=await pending
   const brand=page.locator('header .brand')
   await brand.focus()
   if(leave){
    await brand.press('Enter')
    await page.locator('.hero').waitFor()
    await brand.focus()
   }
   release()
   hold=null
   await (await request.response()).finished()
   await page.evaluate(()=>window.pendingLesson)
   if(leave){
    assert.equal(await page.locator('.hero').count(),1)
    assert.equal(new URL(page.url()).hash,'#home')
    assert.equal(await page.locator('.cur-classroom').count(),0)
   }else await page.locator('.cur-classroom').waitFor()
   assert(await brand.evaluate(a=>a===document.activeElement),'late render must not steal header focus')
  }
  assert.deepEqual(errors,[])
  console.log('OK · '+width+'px keyboard: route start, title, in-place retry, delayed packet and stale route')
  await page.close()
 }
}finally{await browser.close()}
