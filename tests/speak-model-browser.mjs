// Real MP3 decoding and browser cancellation on all three speaking surfaces.
// A single in-memory synthetic lesson exercises only the unreleased stage UI.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {serveStage} from './lib/serve-stage.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const model={id:'test-model',tier:'guided',kind:'speak_selfcheck',prompt:'说出“黄瓜”。',modelText:'오이'}
const sample={no:117,stage:1,unit:'test',lessonId:'fixture',title:'仅测试',core:{},layers:{},exercises:[model]}
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 const path=req.url.split('?')[0].replace(/^\/hangul-step\//,'')
 if(!path)return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(readFileSync('index.html'))
 if(path==='curriculum/level-1.json')return res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify({units:[],lessons:[sample]}))
 if(/^audio\/(ko\/[a-f0-9]\/)?\w+\.mp3$/.test(path)){
  try{
   const bytes=readFileSync(path)
   return res.writeHead(200,{'Content-Type':'audio/mpeg','Cache-Control':'no-store'}).end(bytes)
  }catch{}
 }
 res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const page=await browser.newPage({viewport:{width:390,height:844}})
 page.setDefaultTimeout(6000)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const spoke=page.locator('[data-speak-step="spoke"]')
 const listen=page.locator('[data-speak-step="model"]')
 const submit=page.locator('[data-speak-submit]')
 const next=page.locator('#sp-next')
 async function expectLocked(){
  assert.equal(await page.locator('.speak-checklist').count(),0)
  assert.equal(await submit.count(),0)
 }
 async function begin(){
  await spoke.waitFor()
  assert.equal(await listen.isDisabled(),true)
  await expectLocked()
  await spoke.click()
  assert.equal(await listen.isEnabled(),true)
  await expectLocked()
 }
 await page.goto(base+'#learn/0')
 await page.locator('.listen .sound').first().waitFor()
 await page.evaluate(()=>speakCheckPage(0))
 await begin()
 await page.route('**/audio/ai.mp3*',route=>route.fulfill({status:404}),{times:1})
 await listen.click()
 await page.getByText('示范没播完，请重新播放。').waitFor()
 await expectLocked()
 await listen.click()
 await page.waitForFunction(()=>currentClip?.currentTime>0)
 await expectLocked()
 await submit.waitFor()
 assert.equal(await page.evaluate(()=>currentClip===null),true)
 assert.match(await page.locator('.speak-checklist').innerText(),/아이/)
 await page.locator('[data-speak-check="0"]').check()
 await listen.click()
 await page.waitForFunction(()=>!currentClip)
 assert.equal(await page.locator('[data-speak-check="0"]').isChecked(),true)

 await page.goto(base+'#lesson/117')
 await begin()
 await listen.click()
 await submit.waitFor()
 assert.match(await page.locator('.speak-checklist').innerText(),/오이/)

 await page.goto(base+'#spiral/0')
 for(let i=0;i<3;i++)await next.click()
 for(let i=0;i<2;i++){
  for(const key of 'ㅇㅏㅇㅣ')await page.locator('[data-sp-key="'+key+'"]').click()
  await page.locator('#sp-check').click()
  await next.click()
 }
 await page.locator('[data-gate-play]').click()
 await page.locator('[data-gate-choice="0"]').click()
 await next.click()
 await begin()
 await listen.click()
 await page.waitForFunction(()=>currentClip?.currentTime>0)
 await page.locator('#sp-skip-model').click()
 await page.getByText(/口语未测/).waitFor()
 await expectLocked()
 await next.click()
 await page.getByRole('link',{name:/下一课 S02/}).waitFor()
 assert.deepEqual(errors,[])
 console.log('OK · speak-first, no early reveal, 404 retry, native and synthetic playback, replay and mid-clip skip; legacy / spiral / stage fixture')
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
