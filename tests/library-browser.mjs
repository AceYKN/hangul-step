import {checkLessons} from './lesson-reading-browser.mjs'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync,existsSync} from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',mp3:'audio/mpeg',jpg:'image/jpeg',json:'application/json'}
const server=createServer((req,res)=>{
 const p=new URL(req.url,'http://localhost').pathname.replace(/^\/hangul-step\//,'')
 const file=p.endsWith('/')||!p?p+'index.html':p
 if(!/^[\w./-]+$/.test(file)||file.includes('..')||file.startsWith('/')||!existsSync(file))return res.writeHead(404).end()
 res.writeHead(200,{'Content-Type':types[file.split('.').at(-1)]}).end(readFileSync(file))
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base=process.env.HANGUL_URL||'http://127.0.0.1:'+server.address().port+'/hangul-step/'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 await checkLessons(browser,base)
 const page=await browser.newPage({viewport:{width:390,height:844}})
 page.setDefaultTimeout(15000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const action=name=>page.locator('[data-action="'+name+'"]')
 const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url())
 await page.goto(base)
 const progress=()=>page.evaluate(()=>localStorage.getItem('hangul-step.v1'))
 await page.waitForSelector('.reading-link')
 const initial=await progress()
 await page.locator('.reading-link').click()
 await page.waitForSelector('#card-first')
 assert.equal(await page.locator('.book').count(),31)
 assert.equal(await page.locator('.hero a').getAttribute('href'),'#first')
 await fit()
 const url=base+'library/?after=4'
 await page.goto(url)
 assert.equal(await page.locator('.hero a').getAttribute('href'),'#listen-na')
 await page.locator('.hero a').click()
 await action('all').click()
 await page.waitForSelector('.choice')
 assert.deepEqual(await page.locator('.choice').allTextContents(),['第 1 段','第 2 段'])
 await action('pick-0').click()
 const position=await action('pick-0').textContent()==='第 1 段'?0:1
 assert.match(await page.locator('#review .ko').nth(position).textContent(),/^나는/)
 await page.goto(url+'#people')
 await page.waitForFunction(()=>shelfPage.current==='people')
 await action('all').click()
 await page.waitForSelector('.choice')
 await action('pick-0').click()
 const word=await page.locator('#review .ko').textContent()
 await action('again').click()
 await action('reveal').click()
 assert.notEqual(await page.locator('#review .ko').textContent(),word)
 await page.goto(url+'#0008')
 await action('slow').click()
 await action('part-0').click()
 await page.waitForFunction(()=>document.querySelector('#status')?.textContent.includes('这段听完'))
 assert.equal(await page.locator('.choice, .ko, article img').count(),0)
 await action('all').click()
 await page.waitForSelector('.choice')
 await action('pick-1').click()
 assert.equal(await page.locator('.wrong').count(),1)
 assert.equal(await page.locator('#review img').count(),3)
 await fit()
 await page.locator('.reader > .row:first-child a[href="#shelf"]').click()
 await page.setViewportSize({width:320,height:680})
 await page.waitForSelector('#card-0008')
 assert.match(await page.locator('#card-0008').textContent(),/练过/)
 await fit()
 const ids=await page.locator('.book').evaluateAll(cards=>cards.map(c=>c.hash))
 for(const id of ids){
  await page.goto(url+id)
  await page.waitForFunction(()=>location.hash==='#'+shelfPage.current)
  if(await action('read').count())await action('read').click()
  await action('pick-0').click()
  await page.waitForSelector('.correct')
  await fit()
 }
 await page.setViewportSize({width:1280,height:860})
 await page.route('**/0302-02.mp3',route=>route.abort())
 await page.goto(url+'#0302')
 await action('all').click()
 await page.waitForSelector('.status.error')
 assert.equal(await page.locator('.choice').count(),0)
 await action('read').click()
 await page.waitForSelector('.choice')
 await page.unroute('**/0302-02.mp3')
 await action('all').click()
 await page.locator('.reader > .row:first-child a[href="#shelf"]').click()
 await page.waitForSelector('#card-first')
 assert.equal(await page.evaluate(()=>!shelfPage.playing),true)
 await fit()
 const count=await page.evaluate(async()=>{
  const ctx=new AudioContext()
  let n=0
  const clips=new Set(entries.flatMap(b=>b.lines?.map(l=>l.clip).filter(Boolean)||[]))
  for(const clip of clips){
   const img=new Image()
   img.src='media/'+clip+'.jpg'
   await img.decode()
   const response=await fetch('media/'+clip+'.mp3')
   const data=await ctx.decodeAudioData(await response.arrayBuffer())
   if(data.duration<.5||data.numberOfChannels!==1)throw Error(clip)
   n++
  }
  await ctx.close()
  return n
 })
 assert.equal(count,59)
 assert.equal(await progress(),initial)
 assert.deepEqual(errors,[])
 console.log('OK · 31 reading/listening activities, 59 recording and illustration pairs, playback, fallback, retries and mobile layouts')
}finally{
 await browser.close()
 server.close()
}
