// Use bundled audio in the generated classroom; do not infer real-speaker evidence.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {existsSync,readFileSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)('playwright')
const home='https://hangul-step.invalid/hangul-step/'
const html=readFileSync('index.html')
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,390,1280]){
  for(const [index,steps,id,task] of [[46,2,'s47-integrated-scenes','s47-l1'],[47,1,'s48-stage0-capstone','s48-fl1']]){
   for(const action of ['back','skip','idle']){
    const page=await b.newPage({viewport:{width,height:820}})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    try{
     await page.addInitScript(action=>{
      localStorage.setItem('hangul-step.ja','off')
      localStorage.setItem('hangul-step.spiral.v1',JSON.stringify({completed:[],previewAll:true}))
      const play=Audio.prototype.play
      Audio.prototype.play=function(){
       this.addEventListener('playing',()=>{
        const el=this
        setTimeout(()=>{
         window.observed={t:el.currentTime,d:el.duration}
         const selector=action==='skip'?'#sp-skip-listen':'#sp-prev'
         document.querySelector(selector)?.click()
        },45)
       },{once:true})
       return play.call(this)
      }
     },action)
     await page.route(home+'**',r=>{
      const file=new URL(r.request().url()).pathname.split('/hangul-step/')[1]
      if(!file)return r.fulfill({contentType:'text/html; charset=utf-8',body:html})
      if(/^audio\/[a-z0-9/._-]+\.mp3$/i.test(file)&&existsSync(file))return r.fulfill({contentType:'audio/mpeg',body:readFileSync(file)})
      return r.abort()
     })
     await page.goto(home+'#spiral/'+index)
     await page.locator('.classroom').waitFor()
     for(let i=0;i<steps;i++)await page.locator('#sp-next').press('Enter')
     await page.locator('[data-gate-play]').waitFor()
     assert.equal(await page.locator('[data-gate-choice]').count(),0)
     if(action==='idle')await page.locator('#sp-prev').press('Enter')
     else{
      await page.locator('[data-gate-play]').press('Enter')
      await page.waitForFunction(()=>window.observed)
      const {t,d}=await page.evaluate(()=>window.observed)
      assert(t>=0&&t<d&&d>0,'exercise left after actual audio started but before completion')
      if(action==='skip'){
       await page.locator('#sp-gate-feedback').waitFor()
       await page.locator('#sp-prev').press('Enter')
      }
     }
     await page.locator('[data-gate-play]').waitFor({state:'detached'})
     const target=await page.evaluate(id=>HangulSpiralApp.loadSpiralSave().retrieval?.targets?.[id+':core:listen:1']??null,id)
     assert.deepEqual(target?.history?.map(e=>[e.category,e.reason])||[],action==='idle'?[]:[['invalid',action==='skip'?'skipped':'playback_incomplete']])
     assert(!target?.lastIndependentDay&&!target?.transferPassed)
     await page.goto(home+'#spiral')
     const link=page.locator('a[href="#spiral/'+index+'/'+task+'"]')
     if(action==='idle')assert.equal(await link.count(),0)
     else{
      await link.waitFor()
      await link.press('Enter')
      await page.locator('[data-gate-play]').waitFor()
      assert.equal(await page.locator('[data-gate-choice]').count(),0)
     }
     assert.deepEqual(errors,[])
    }finally{await page.close()}
   }
  }
  console.log('OK · '+width+'px S47/S48 unfinished Back, skipped Back, untouched Back, zero credit and exact retry routes')
 }
}finally{await b.close()}
