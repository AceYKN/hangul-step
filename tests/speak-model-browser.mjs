// Real MP3 decoding and browser cancellation on all three speaking surfaces.
// A single in-memory synthetic lesson exercises only the unreleased stage UI.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {classroomFixture} from './lib/classroom-view-fixture.mjs'
import {serveStage} from './lib/serve-stage.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const model={id:'test-model',tier:'guided',kind:'speak_selfcheck',prompt:'说出“黄瓜”。',modelText:'오이'}
const sample={no:117,stage:1,unit:'test',lessonId:'fixture',title:'仅测试',core:{},layers:{},exercises:[model]}
const html=classroomFixture({units:[],lessons:[sample]})
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 const path=req.url.split('?')[0].replace(/^\/hangul-step\//,'')
 if(!path)return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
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
 assert.equal(await page.locator('[data-speak-source]').innerText(),'授权真人示范 · 仅供跟读自查')
 assert.doesNotMatch(await page.locator('.speak-card').innerText(),/아이/)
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
 assert.equal(await page.locator('[data-speak-source]').innerText(),'预制合成音 · 仅供跟读自查')
 assert.doesNotMatch(await page.locator('.speak-card').innerText(),/오이/)
 const claimed=await page.evaluate(()=>HangulV2UI.createSpeakSelfCheck({modelText:'오이',audioSource:'licensed-reviewed'}).renderHtml())
 assert.match(claimed,/预制合成音/)
 assert.doesNotMatch(claimed,/真人|母语|오이/)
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
 const gatePlay=page.locator('[data-gate-play]')
 const skipListening=page.locator('#sp-skip-listen')
 const pending=page.locator('a[href="#spiral/0/s01-l1"]')
 const readListen=()=>page.evaluate(()=>HangulSpiralApp.loadSpiralSave().retrieval.targets['s01-block-ai:core:listen:1'])
 assert.equal(await page.locator('.layer-stack').count(),0)
 await page.route('**/audio/a.mp3*',route=>route.fulfill({status:404}),{times:1})
 await gatePlay.click()
 await page.getByText('播放未完成').waitFor()
 assert.equal(await page.locator('[data-gate-choice]').count(),0)
 assert.equal(await page.locator('.layer-stack').count(),0)
 await gatePlay.click()
 await page.waitForFunction(()=>currentClip?.currentTime>0)
 await skipListening.click()
 await page.getByText(/这题听力未测/).waitFor()
 const untested=await readListen()
 assert.deepEqual(untested.history.map(e=>e.reason),['audio_error','skipped'])
 assert.deepEqual(untested.exposed,[])
 assert.equal(untested.dueDate,null)
 assert.equal(untested.consecutiveMisses,0)
 await next.click()
 await spoke.waitFor()
 await page.goto(base+'#spiral')
 await pending.waitFor()
 await page.reload()
 await pending.click()
 await gatePlay.click()
 await page.locator('[data-gate-choice]').filter({hasText:/^아$/}).waitFor()
 assert.equal(await page.locator('.layer-stack').count(),0)
 await page.locator('[data-gate-choice]').filter({hasText:/^아$/}).click()
 assert.equal(await page.locator('.layer-stack').count(),1)
 assert.equal((await readListen()).history.at(-1).result,'correct')
 assert.equal(await next.innerText(),'返回螺旋目录')
 await next.click()
 await page.locator('#spiral-preview-toggle').waitFor()
 assert.equal(await pending.count(),0)
 assert.deepEqual(await page.evaluate(()=>HangulSpiralApp.loadSpiralSave().completed),[])

 await page.goto(base+'#spiral/0')
 for(let i=0;i<3;i++)await next.click()
 for(let i=0;i<2;i++){
  for(const key of 'ㅇㅏㅇㅣ')await page.locator('[data-sp-key="'+key+'"]').click()
  await page.locator('#sp-check').click()
  await next.click()
 }
 await gatePlay.click()
 await page.locator('[data-gate-choice]').filter({hasText:/^아$/}).click()
 await next.click()
 await begin()
 await listen.click()
 await page.waitForFunction(()=>currentClip?.currentTime>0)
 await page.locator('#sp-skip-model').click()
 await page.getByText(/口语未测/).waitFor()
 await expectLocked()
 await next.click()
 await page.getByRole('link',{name:/下一课 S02/}).waitFor()
 // A successful decoder event alone cannot unlock explicitly muted media.
 const silentCases=await page.evaluate(async()=>{
  const RealAudio=window.Audio
  let mode
  window.Audio=class extends RealAudio{
   constructor(...args){
    super(...args)
    if(mode==='muted')this.muted=true
    if(mode==='zero')this.volume=0
    if(mode==='mid')this.addEventListener('timeupdate',()=>{if(this.currentTime>.15)this.muted=true})
   }
  }
  const results=[]
  const panel=document.createElement('article')
  document.body.append(panel)
  try{
   const text='빵이 커요.'
   for(mode of ['muted','zero','mid','ordinary']){
    const gate=HangulV2UI.createAudioGateController({
     kind:'listen_pick_meaning',audioText:text,audioSource:'tts',
     options:[{label:'面包很大'},{label:'面包很小'}],correctIndex:0
    },playClip)
    const state=await new Promise(resolve=>gate.play(s=>{if(!s.busy)resolve(s)}))
    const result=gate.choose(0)
    const speaker=HangulV2UI.createSpeakSelfCheck({prompt:'请自己先说一句。',modelText:text})
    speaker.markSpokeFirst()
    const draw=()=>{panel.innerHTML=speaker.renderHtml()}
    draw()
    await new Promise(resolve=>{
     speaker.bindModel(panel,(word,rate,done)=>playClip(word,rate,ok=>{done(ok);resolve()}),draw)
     panel.querySelector('[data-speak-step="model"]').click()
    })
    results.push([mode,state.plays,result.accepted,!!result.countsAsBlindListeningEvidence,panel.querySelectorAll('[data-speak-check]').length])
   }
   return results
  }finally{window.Audio=RealAudio;panel.remove()}
 })
 assert.deepEqual(silentCases,[['muted',0,false,false,0],['zero',0,false,false,0],['mid',0,false,false,0],['ordinary',1,true,false,3]])
 console.log('OK · muted, zero volume and muting in progress lock listening and model self-checks; normal retry works')
 assert.deepEqual(errors,[])
 console.log('OK · listening: no drawers before answer; failed and interrupted playback, skip, reload, direct retry, no accidental completion')
 console.log('OK · speak-first, no early reveal, 404 retry, native and synthetic playback, replay and mid-clip skip; legacy / spiral / stage fixture')
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
