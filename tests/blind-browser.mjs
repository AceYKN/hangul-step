import {serveStage} from './lib/serve-stage.mjs'
// Optional: use the same external Playwright installation as tests/audio.mjs.
// The lesson is real browser UI. Speech callbacks are simulated, not heard.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
const { chromium }=createRequire(import.meta.url)('playwright')
const html=readFileSync('index.html')
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 if(req.url==='/hangul-step/')res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
 else res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
let browser
try{
 const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(3000)
 await page.addInitScript(()=>{
   const syn=new EventTarget()
   syn.calls=[]
   syn.voices=[{lang:'ko-KR',name:'Simulated'}]
   syn.getVoices=()=>syn.voices
   syn.cancel=()=>{}
   syn.speak=u=>{syn.calls.push(u);u.onstart()}
   Object.defineProperty(window,'speechSynthesis',{value:syn})
   Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text}}})
   localStorage.setItem('hangul-step.ja','off')
 })
 const seed=async count=>{
   await page.evaluate(n=>{
     const records=Array.from({length:n},()=>({round:3,due:0}))
     localStorage.setItem('hangul-step.v1',JSON.stringify({records,mistakes:['0:2'],step:1}))
   },count)
   await page.reload()
 }
 const progress=()=>page.evaluate(()=>[localStorage.getItem('hangul-step.v1'),JSON.stringify(state)])
 const checkWidth=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&
   [...document.querySelectorAll('main button,main a')].every(b=>b.getBoundingClientRect().right<=innerWidth)))
 const snapshots=async()=>{
   // Includes hidden descendants, attributes, titles, pseudo entry points and
   // accessible text. No word, answer index or correct-choice flag may vary.
   const dom=await page.locator('main').evaluate(m=>m.outerHTML)
   assert.doesNotMatch(dom,/[가-힣ㄱ-ㅣ]|data-word|data-answer|data-correct|<audio|<details/i)
   const ax=await page.locator('body').ariaSnapshot()
   assert.doesNotMatch(ax,/[가-힣ㄱ-ㅣ]/)
   return {dom,ax}
 }
 const hear=page.locator('#hear'),choices=page.locator('#hear-options button')
 const end=()=>page.evaluate(()=>speechSynthesis.calls.at(-1).onend())
 await page.goto(base+'#blind')
 for(const count of [0,44]){
   await seed(count)
   assert.equal(await hear.count(),0)
   assert.equal(await page.locator('main a[href="#blind"]').count(),0)
 }
 await seed(96)
 const before=await progress()
 const reviews=page.locator('main a[href="#review"]')
 for(const [group,width] of [320,390,1280].entries()){
   await page.setViewportSize({width,height:820})
   let prior,priorOptions
   for(let index=0;index<3;index++){
     await reviews.click()
     await page.evaluate(([g,i])=>{
       const values=[(g+.1)/3,(i+.1)/3],random=Math.random
       Math.random=()=>{const n=values.shift();if(!values.length)Math.random=random;return n}
     },[group,index])
     await page.locator('main a[href="#blind"]').click()
     await hear.waitFor()
     await checkWidth()
     const start=await snapshots()
     if(prior)assert.deepEqual(start,prior)
     prior=start
     await hear.focus()
     await page.keyboard.press('Enter')
     await page.evaluate(()=>document.querySelector('#hear').click()) // racing click
     assert.equal(await choices.count(),0)
     await snapshots()
     const expected=await page.evaluate(([g,i])=>course[blindGroups[g][i][0]-1].word,[group,index])
     assert.deepEqual(await page.evaluate(()=>speechSynthesis.calls.map(u=>[u.text,u.rate])),[[expected,1]])
     await end()
     assert.equal(await choices.count(),4)
     await checkWidth()
     const opts=await snapshots()
     if(priorOptions)assert.deepEqual(opts,priorOptions)
     priorOptions=opts
     for(const speed of [.8,1.15]){
       await page.locator('main [data-rate="'+speed+'"]').click()
       await hear.click()
       assert.equal(await choices.first().isDisabled(),true)
       await end()
     }
     await page.evaluate(()=>document.querySelector('#hear').click())
     assert.deepEqual(await page.evaluate(()=>speechSynthesis.calls.map(u=>u.rate)),[1,.8,1.15])
     await snapshots()
     // For each group try matching, mismatching and transparent opt-out.
     await choices.nth([0,2,3][index]).click()
     assert.ok((await page.locator('main h2').innerText()).includes(expected))
     // Juxtaposing two labels, even on the result screen, can disclose a
     // future independent spelling. The chosen distractor gets a Chinese cue.
     assert.equal((await page.locator('main').textContent()).replace(/[^가-힣]/g,''),expected)
     assert.equal(await page.locator('main h1').innerText(),['听到的意思对上了','对照两个词','再认一遍'][index])
     await checkWidth()
     assert.deepEqual(await progress(),before)
     await page.evaluate(()=>speechSynthesis.calls.length=0)
   }
 }
 await page.locator('#hear-next').click()
 await page.evaluate(()=>speechSynthesis.voices=[{lang:'en-US'}])
 await hear.click()
 assert.match(await page.locator('#hear-status').innerText(),/不扣次数.*3 遍/)
 assert.equal(await choices.count(),0)
 await snapshots()
 await page.evaluate(()=>speechSynthesis.voices=[{lang:'ko'}])
 await hear.click()
 await page.evaluate(()=>speechSynthesis.calls[0].onerror())
 assert.equal(await choices.count(),0)
 await hear.click()
 await reviews.click()
 await page.locator('main a[href="#blind"]').click()
 await hear.click()
 await page.evaluate(()=>speechSynthesis.calls[1].onend())
 assert.equal(await choices.count(),0)
 await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')))
 await end()
 assert.equal(await choices.count(),0)
 await hear.click()
 await end()
 assert.equal(await choices.count(),4)
 await page.reload()
 assert.equal(await choices.count(),0)
 await snapshots()
 assert.deepEqual(await progress(),before)
 assert.deepEqual(errors,[])
 console.log('OK · Chromium 320/390/1280, masked DOM + AX, 9 choices, 3 rates, unavailable/expired playback, refresh, v1 unchanged (simulated speech)')
}finally{
 await browser?.close()
 server.close()
}
