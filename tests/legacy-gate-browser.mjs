import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {serveStage} from './lib/serve-stage.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 const path=req.url.split('?')[0].slice('/hangul-step/'.length)
 if(req.url.startsWith('/hangul-step/')&&(!path||/^audio\/(ko\/[a-f0-9]\/)?\w+\.mp3$/.test(path))){
  try{return res.writeHead(200,{'Content-Type':path?'audio/mpeg':'text/html; charset=utf-8'}).end(readFileSync(path||'index.html'))}catch{}
 }
 res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const url='http://127.0.0.1:'+server.address().port+'/hangul-step/#gate'
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:800},hasTouch:width===320})
  page.setDefaultTimeout(6500)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
   localStorage.setItem('hangul-step.v1',JSON.stringify({records:Array.from({length:60},()=>({round:3,due:0})),step:0,mistakes:[]}))
   localStorage.setItem('hangul-step.ja','off')
  })
  await page.goto(url)
  const controls=page.locator('[data-gate-choice]')
  const play=page.locator('[data-gate-play]')
  const pick=locator=>width===320?locator.tap():locator.click()
  await play.waitFor()
  const progress=async()=>page.evaluate(()=>localStorage.getItem('hangul-step.v1'))
  const baseline=await progress()
  assert.equal(JSON.parse(baseline).records.length,60)
  // Always sample the same position. The old rejection loop could never
  // finish here. Position 0 serves three proved low-level known words.
  await page.evaluate(()=>{Math.random=()=>0})
  await pick(page.locator('#gate-next'))
  assert.equal(await controls.count(),0)
  await pick(play)
  await controls.first().waitFor()
  assert.deepEqual(await controls.allTextContents(),['孩子','黄瓜','我（和熟人聊天时）'])
  await pick(controls.first())
  assert.match(await page.locator('.good').innerText(),/听辨正确/)
  assert.equal(await progress(),baseline)
  // The baseline selected #57 빗, #58 빚 and #59 빛 together
  // with these draws, despite their identical isolated pronunciation.
  await page.evaluate(()=>{
   const draws=[56.1/60,57.1/60,58.1/60,0.999999]
   Math.random=()=>draws.shift()??0
  })
  await pick(page.locator('#gate-next'))
  assert.equal(await controls.count(),0)
  await pick(play)
  await controls.first().waitFor()
  const labels=await controls.allTextContents()
  assert.equal(new Set(labels).size,3)
  assert(labels.every(label=>!/(债|光线|梳子|练习音|是牛奶)/.test(label)),labels.join('/'))
  await pick(controls.first())
  assert.match(await page.locator('.bad').innerText(),/再对照一遍/)
  assert.equal(await progress(),baseline)
  assert.deepEqual(errors,[])
  await page.close()
  console.log('OK · legacy listening gate · '+width+'px · actual MP3 ended, distinct contextual meanings, no score writes')
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
