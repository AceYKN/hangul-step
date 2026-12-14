import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {serveStage} from './lib/serve-stage.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 const path=req.url.split('?')[0].replace(/^\/hangul-step\//,'')
 if(!path)return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(readFileSync('index.html'))
 if(/^audio\/(ko\/[a-f0-9]\/)?\w+\.mp3$/.test(path))
  return res.writeHead(200,{'Content-Type':'audio/mpeg'}).end(readFileSync(path))
 res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base=process.env.HANGUL_URL||'http://127.0.0.1:'+server.address().port+'/hangul-step/'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',res=>{if(res.status()>=400&&!res.url().includes('favicon'))errors.push(res.url())})
 page.setDefaultTimeout(12000)
 const act=name=>page.locator('[data-act="'+name+'"]').first()
 const click=name=>act(name).click()
 const key=k=>page.locator('.builder [data-key="'+k+'"]').click()
 const shot=async name=>{
  if(process.env.QA_DIR)await page.screenshot({path:process.env.QA_DIR+'/'+name+'.png',fullPage:true})
 }
 const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.goto(base+'#learn/0')
 for(const [i,keys] of ['ㅇㅏㅇㅣ','ㅇㅗㅇㅣ','ㄴㅏ','ㄴㅏㅁㅜ'].entries()){
  await act('next').waitFor()
  for(let j=0;await act('next').count();j++){
   await fit()
   if(i===1&&j===2){
    await page.setViewportSize({width:1280,height:840})
    await shot('compare')
    await page.setViewportSize({width:320,height:740})
    await fit()
    await shot('small')
   }
   await click('next')
  }
  for(let q=0;q<2;q++){
   await page.locator('[data-index="0"]').click()
   await click('advance')
  }
  await fit()
  if(i===3){
   await page.setViewportSize({width:390,height:844})
   await shot('tree')
  }
  await click('listen-task')
  await page.waitForFunction(()=>currentClip?.currentTime>0)
  await page.waitForFunction(()=>!currentClip)
  await click('hint')
  assert.ok(await page.locator('#clue').innerText())
  await key(keys[0])
  await click('undo')
  assert.equal(await act('submit').isDisabled(),true)
  for(const k of keys)await key(k)
  assert.equal(await page.locator('.block b').allTextContents().then(x=>x.join('')),['아이','오이','나','나무'][i])
  if(i===3){
   await page.locator('[data-pos="2"]').click()
   await key('ㄴ')
   await click('submit')
   assert.match(await page.locator('#feedback').innerText(),/第 2 格的开头/)
   await shot('fix')
   await click('recap')
   await click('resume')
   await key('ㅁ')
   assert.deepEqual(await page.locator('.block b').allTextContents(),['나','무'])
  }
  await click('submit')
  await click('advance')
  if(i<3)await page.locator('main a[href="#learn/'+(i+1)+'"]').click()
 }
 await page.locator('main a[href="#home"]').click()
 await page.waitForSelector('.hero a[href="#spiral/0"]')
 await page.locator('main a[href="#backup"]').click()
 await page.getByRole('link',{name:'打开历史学习记录'}).click()
 await page.reload()
 await page.waitForSelector('.warmup')
 await page.setViewportSize({width:1280,height:840})
 await shot('home')
 const progress=()=>page.evaluate(()=>JSON.stringify(state))
 const before=await progress()
 assert.equal(JSON.parse(before).records.length,4)
 await page.locator('.warmup a').last().click()
 for(const k of 'ㄴㅏㅁㅜ')await key(k)
 await click('submit')
 await click('advance')
 assert.equal(await progress(),before)
 assert.deepEqual(errors,[])
 console.log('OK · first four lessons, media playback, undo, local correction, recap, persisted progress and replay',base)
} finally {
 await browser.close()
 server.close()
}
