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
 // The old pool and its interrupted/late-event cases remain covered in
 // blind-browser.mjs. Here every new track is exercised through all six pages.
 await page.goto(base+'#review')
 for(let n=107;n<=111;n++){
   await seed(n)
   const links=await page.locator('main a[href^="#ear/"]').evaluateAll(list=>list.map(a=>a.hash))
   assert.deepEqual(links,Array.from({length:n-107},(_,i)=>'#ear/'+(108+i)))
   if(n<111){
     await page.evaluate(n=>{location.hash='ear/'+(n+1)},n)
     await page.waitForFunction(()=>document.querySelector('main h1')?.innerText==='我的复习')
     assert.equal(await hear.count(),0)
     await page.evaluate(()=>{location.hash='review'})
   }
 }
 const before=await progress()
 const back=page.locator('main a[href="#review"]')
 const records=new Map(),seen=new Set()
 for(const [index,width] of [320,390,1280].entries()){
   await page.setViewportSize({width,height:820})
   for(let n=108;n<=111;n++){
     // Fix only sampling, never the answer path or speech controls.
     await page.evaluate(k=>{Math.random=()=>[.01,.4,.98][k]},index)
     const entry=page.locator('main a[href="#ear/'+n+'"]')
     await entry.click()
     for(let j=0;j<6;j++){
       await hear.waitFor()
       const key=n+'/'+j
       const expected=await page.evaluate(([n,j,index])=>{
         const data=earPractice[n][1][j],rows=data.rows||data
         const k=Math.floor([.01,.4,.98][index]*rows.length)
         return {word:rows[k][0],count:rows.length+1,step:rows[k][2]}
       },[n,j,index])
       await checkWidth()
       assert.match(await page.locator('main').innerText(),/设备合成音 · 不计分/)
       const start=await snapshots()
       if(index===0&&j===0){
         await page.evaluate(()=>speechSynthesis.voices=[{lang:'en'}])
         await hear.click()
         assert.match(await page.locator('#hear-status').innerText(),/不扣次数.*3 遍/)
         await page.evaluate(()=>speechSynthesis.voices=[{lang:'ko'}])
         await hear.click()
         await page.evaluate(()=>speechSynthesis.calls.at(-1).onerror())
         assert.equal(await choices.count(),0)
         await snapshots()
       }
       await hear.click()
       assert.equal(await choices.count(),0)
       const text=await page.evaluate(()=>speechSynthesis.calls.at(-1).text)
       assert.equal(text,expected.word)
       seen.add(n+'|'+text)
       await end()
       assert.equal(await choices.count(),expected.count)
       const completed=await snapshots()
       if(index===0)records.set(key,{start,completed})
       else assert.deepEqual({start,completed},records.get(key),'masked choices or attributes disclose target: '+key)
       await checkWidth()
       if(j===4){
         await page.locator('main [data-rate="0.8"]').click()
         await hear.click()
         assert.equal(await choices.first().isDisabled(),true)
         await end()
       }
       if(index===1&&j===3)await choices.last().click()
       else await choices.first().click()
       assert.equal((await page.locator('main').textContent()).replace(/[^가-힣]/g,''),text.replace(/[^가-힣]/g,''))
       assert.match(await page.locator('main').innerText(),new RegExp('第 '+n+' 课第 '+expected.step+' 步'))
       await checkWidth()
       assert.deepEqual(await progress(),before)
       await page.locator('#hear-next').click()
     }
     assert.match(await page.locator('main .eyebrow').innerText(),/1 \/ 6/)
     await back.click()
   }
 }
 assert.equal(seen.size,45)
 await page.locator('main a[href="#ear/111"]').click()
 await hear.click()
 await back.click()
 await page.locator('main a[href="#ear/108"]').click()
 await hear.waitFor()
 await end()
 assert.equal(await choices.count(),0,'stale speech from the sentence track')
 await snapshots()
 await page.reload()
 assert.equal(await choices.count(),0)
 await snapshots()
 assert.deepEqual(await progress(),before)
 assert.deepEqual(errors,[])
 console.log('OK · Chromium 320/390/1280 · 45 stimuli · no DOM/AX spoilers, TTS simulation only, v1 unchanged')
}finally{
 await browser?.close()
 server.close()
}
