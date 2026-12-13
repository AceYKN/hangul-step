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
  const path = request.url === '/hangul-step/' ? 'index.html' : request.url.replace(/^\/hangul-step\//,'')
  if(files.has(path)){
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
    // Only speechSynthesis is simulated. Audio and Web Audio remain native.
    const syn=new EventTarget()
    syn.voices=[]
    syn.getVoices=()=>syn.voices
    syn.calls=[]
    syn.cancel=()=>{}
    syn.speak=u=>{syn.calls.push(u);u.onstart?.()}
    Object.defineProperty(window,'speechSynthesis',{value:syn})
    Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text}}})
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
    assert.deepEqual(dimensions,{overflow:false,siblings:3,rows:1,credit:'./audio/credits.html'},'player layout: '+width+'px '+JSON.stringify(dimensions))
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
    assert.equal(result.src,base+'audio/ai.mp3')
    assert.equal(result.rate,rate)
    assert.equal(result.pitch,true)
    assert.ok(result.time>.25&&Math.abs(result.duration-result.time)<.05)
  }
  assert.equal(await page.evaluate(()=>speechSynthesis.calls.length),0)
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
  const fail='暂时无法朗读。请检查设备音量并安装韩语语音，也可以先按口型提示练习。'
  const notice=page.locator('#notice')
  await page.evaluate(()=>{
    speechSynthesis.voices=[{lang:'en-US',name:'English',default:true}]
    speak('아이예요',false)
  })
  assert.equal(await notice.textContent(),fail)
  assert.equal(await page.evaluate(()=>speechSynthesis.calls.length),0)
  const choice=await page.evaluate(()=>{
    const syn=speechSynthesis
    syn.voices=[]
    speak('아이예요',false)
    speak('물 주세요',true)
    syn.voices=[{lang:'en-US',name:'English',default:true},{lang:'ko',name:'Korean'},{lang:'ko-KR',name:'Standard',localService:true},{lang:'ko_KR',name:'Natural'}]
    syn.dispatchEvent(new Event('voiceschanged'))
    return syn.calls.map(u=>[u.text,u.voice.name,u.rate,u.lang])
  })
  assert.deepEqual(choice,[['물 주세요','Natural',.78,'ko-KR']])
  await page.route('**/audio/ai.mp3',r=>r.fulfill({status:404,body:''}))
  await page.locator('.listen .sound').click()
  await page.waitForFunction(()=>speechSynthesis.calls.length===2)
  assert.equal(await notice.textContent(),'录音暂不可用，改用设备合成音。')
  assert.deepEqual(await page.evaluate(()=>speechSynthesis.calls.map(u=>[u.text,u.rate])),[['물 주세요',.78],['아이',1]])
  await page.evaluate(()=>{speechSynthesis.voices=[{lang:'en-US',name:'English'}]})
  await page.locator('.listen .slow').click()
  await page.waitForFunction(f=>document.querySelector('#notice').textContent===f,fail)
  assert.equal(await page.evaluate(()=>speechSynthesis.calls.length),2)
  await page.evaluate(()=>{
    speechSynthesis.voices=[]
    speak('오이',true)
  })
  await page.waitForFunction(f=>document.querySelector('#notice').textContent===f,fail,{timeout:5000})
  assert.equal(await page.evaluate(()=>speechSynthesis.calls.length),2)
  assert.deepEqual(errors,[])
  console.log('OK · simulated Korean voice preference, delayed voice list, missing MP3, missing Korean voice, empty-list timeout')
}finally{
  await browser?.close()
  server.close()
}
