// Assert keyboard interaction and Chromium accessibility semantics, not a
// real screen-reader session. Skip once to exercise preservation of retries.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)('playwright')
const home='https://hangul-step.invalid/hangul-step/'
const html=readFileSync('index.html')
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,390,1280]){
  for(const [idx,steps,task] of [[46,2,'s47-l1'],[47,1,'s48-fl1']]){
   const page=await browser.newPage({viewport:{width,height:820}})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   try{
    await page.addInitScript(()=>{
     if(!localStorage.getItem('hangul-step.ja'))localStorage.setItem('hangul-step.ja','off')
     if(!localStorage.getItem('hangul-step.spiral.v1'))localStorage.setItem('hangul-step.spiral.v1',JSON.stringify({completed:[],previewAll:true}))
    })
    await page.route('**/*',r=>r.request().url()===home?r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort())
    const open=()=>page.goto(home+'#spiral/'+idx)
    await open()
    await page.locator('.classroom').waitFor()
    const next=()=>page.locator('#sp-next').press('Enter')
    for(let i=0;i<steps;i++)await next()
    await page.locator('#sp-skip-listen').press('Enter')
    await page.locator('#sp-gate-feedback').waitFor()
    const save=()=>page.evaluate(()=>localStorage.getItem('hangul-step.spiral.v1'))
    const before=await save()
    await page.locator('#sp-prev').press('Enter')
    const toggle=page.getByRole('button',{name:'日韩对照',exact:true})
    const trap=page.locator('details.layer-traps')
    await trap.locator('summary').click()
    await toggle.focus()
    assert.equal(await toggle.getAttribute('aria-pressed'),'false')
    await page.keyboard.press('Enter')
    assert.equal(await toggle.getAttribute('aria-pressed'),'true')
    assert(await toggle.evaluate(el=>el===document.activeElement))
    assert(await trap.evaluate(el=>el.open))
    assert.equal(await page.locator('[data-ja-note]').count(),1)
    await page.keyboard.press('Space')
    assert.equal(await toggle.getAttribute('aria-pressed'),'false')
    assert(await toggle.evaluate(el=>el===document.activeElement))
    assert(await trap.evaluate(el=>el.open))
    assert.equal(await page.locator('[data-ja-note]').count(),0)
    assert.equal(await save(),before)
    await page.goto(home+'#spiral')
    await page.locator('a[href="#spiral/'+idx+'/'+task+'"]').waitFor()
    assert.equal(await save(),before)
    assert.deepEqual(errors,[])
   }finally{await page.close()}
  }
  console.log('OK · '+width+'px S47/S48 stable optional-JA button, focus, drawer, and saved retry')
 }
}finally{await browser.close()}
