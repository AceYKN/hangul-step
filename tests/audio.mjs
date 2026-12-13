import {serveStage} from './lib/serve-stage.mjs'
// Optional browser QA: install Playwright and its Chromium separately.
// Run after node build.mjs. No request goes to a voice provider.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
const { chromium } = createRequire(import.meta.url)('playwright')
const clips = { 아:'a', 이:'i', 아이:'ai', 나:'na', 너:'neo', 물:'mul', 입:'ip', 시:'si',
  어머니:'eomeoni', 안:'an', 마음:'maeum', 몸:'mom', 여기:'yeogi', 이거:'igeo', 어디:'eodi', 이야기:'iyagi', 의자:'uija' }
const files = new Set(['index.html','audio/credits.html',...Object.values(clips).map(id=>'audio/'+id+'.mp3')])
const server = createServer(async (request,response)=>{
  if(serveStage(request,response))return
  const path = request.url === '/hangul-step/' ? 'index.html' : request.url.split('?')[0].replace(/^\/hangul-step\//,'')
  if(files.has(path)||/^audio\/ko\/[a-f0-9]\/[a-f0-9]{8}\.mp3$/.test(path)){
    try{
      const bytes=await readFile(new URL('../'+path,import.meta.url))
      response.writeHead(200,{'Content-Type':path.endsWith('.mp3')?'audio/mpeg':'text/html; charset=utf-8','Content-Length':bytes.length})
      return response.end(bytes)
    }catch{}
  }
  response.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
let browser
try{
  const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    Object.defineProperty(window,'speechSynthesis',{get(){throw Error('Unexpected device speech')}})
  })
  await page.goto(base+'#learn/0')
  await page.locator('.listen .sound').waitFor()
  assert.deepEqual(await page.evaluate(()=>[...speechClips.keys()].sort()),Object.keys(clips).sort())
  assert.equal(new Set(Object.values(clips)).size,Object.keys(clips).length)
  // Decode, check actual samples rather than accepting a non-empty file, and
  // exercise the app's exact mapping under a GitHub Pages-style subpath.
  const decoded=await page.evaluate(async entries=>{
    const context=new OfflineAudioContext(1,44100,44100)
    return Promise.all(entries.map(async ([word,id])=>{
      const path=speechClips.get(word)
      if(path!=='./audio/'+id+'.mp3')throw Error('Unexpected mapping: '+word)
      const response=await fetch(path)
      const buffer=await context.decodeAudioData(await response.arrayBuffer())
      const data=buffer.getChannelData(0)
      let peak=0,active=0
      for(const sample of data){
        peak=Math.max(peak,Math.abs(sample))
        if(Math.abs(sample)>.005)active++
      }
      return {word,duration:buffer.duration,channels:buffer.numberOfChannels,active,peak}
    }))
  },Object.entries(clips))
  for(const data of decoded){
    assert.equal(data.channels,1)
    assert.ok(data.duration>.25&&data.duration<4&&data.peak>.02&&data.active>300,JSON.stringify(data))
  }
  console.log('OK · decoded mono MP3s:',decoded.map(d=>d.word+' '+d.duration.toFixed(3)+'s').join(', '))
  for(const width of [320,390,1280]){
    await page.setViewportSize({width,height:840})
    const dimensions=await page.evaluate(()=>{
      const links=[...document.querySelectorAll('.listen>*')]
      return {
        overflow:document.documentElement.scrollWidth>innerWidth,
        siblings:links.length,
        rows:new Set(links.map(x=>Math.round(x.getBoundingClientRect().top+x.getBoundingClientRect().height/2))).size,
        credit:document.querySelector('.audio-credit')?.getAttribute('href')
      }
    })
    assert.deepEqual(dimensions,{overflow:false,siblings:3,rows:width>800?2:1,credit:'./audio/credits.html'},'player layout: '+width+'px '+JSON.stringify(dimensions))
  }
  await page.setViewportSize({width:320,height:800})
  // Real clicks for both speeds. Require a completed playback and media time
  // advancement, not just play() being called or a rate property being set.
  for(const rate of [1,.8]){
    await page.locator(rate===1?'.listen .sound':'.listen .slow').click()
    const result=await page.evaluate(async ()=>{
      const clip=currentClip
      if(!clip)throw Error('No recording playing')
      await new Promise((resolve,reject)=>{
        const timeout=setTimeout(()=>reject(Error('Recording did not end')),5000)
        clip.addEventListener('ended',()=>{clearTimeout(timeout);resolve()},{once:true})
      })
      return {src:clip.currentSrc,rate:clip.playbackRate,pitch:clip.preservesPitch,time:clip.currentTime,duration:clip.duration}
    })
    assert.equal(result.src,base+'audio/ai.mp3?v=2')
    assert.equal(result.rate,rate)
    assert.equal(result.pitch,true)
    assert.ok(result.time>.25&&Math.abs(result.duration-result.time)<.05)
  }

  // Cancel a clip on navigation; the former clip must not launch a fallback.
  await page.locator('.listen .slow').click()
  await page.evaluate(()=>{window.previousClip=currentClip})
  await page.locator('[data-act=next]').click()
  assert.equal(await page.evaluate(()=>previousClip.paused&&currentClip===null),true)
  assert.equal(await page.locator('.listen .sound').getAttribute('data-word'),'아')
  await page.locator('[data-act=prev]').click()
  const [credits]=await Promise.all([page.waitForEvent('popup'),page.locator('.audio-credit').click()])
  await credits.waitForLoadState()
  assert.equal(credits.url(),base+'audio/credits.html')
  for(const word of Object.keys(clips))
    assert.equal(await credits.getByRole('link',{name:word,exact:true}).getAttribute('href'),'https://commons.wikimedia.org/wiki/File:Ko-'+word+'.ogg')
  assert.match(await credits.locator('body').innerText(),/HappyMidnight[\s\S]*CC BY-SA 4.0/)
  await credits.close()
  console.log('OK · 320/390/1280px, original and slow playback ended (1×, 0.8×), cancellation,',Object.keys(clips).length,'source links')
  await page.evaluate(()=>speak('오이',false))
  await page.waitForFunction(()=>currentClip?.currentTime>0)
  await page.waitForFunction(()=>!currentClip)
  assert.equal(await page.locator('#notice').innerText(),'')
  await page.route('**/audio/ai.mp3*',r=>r.fulfill({status:404,body:''}))
  await page.locator('.listen .sound').click()
  await page.waitForFunction(()=>document.querySelector('#notice').textContent.includes('没能播放'))
  assert.equal(await page.evaluate(()=>currentClip),null)
  assert.deepEqual(errors,[])
  console.log('OK · pre-rendered MP3 and 404 with no speech fallback')
}finally{
  await browser?.close()
  server.close()
}
