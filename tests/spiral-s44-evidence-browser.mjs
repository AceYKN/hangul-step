// Real public S44 route and existing bundled audio; no listener/native claims.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {serveStage} from './lib/serve-stage.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 const path=req.url.split('?')[0].replace(/^\/hangul-step\//,'')
 if(!path)return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(readFileSync('index.html'))
 if(/^audio\/(ko\/[a-f0-9]\/)?\w+\.mp3$/.test(path)){
  try{return res.writeHead(200,{'Content-Type':'audio/mpeg'}).end(readFileSync(path))}catch{}
 }
 res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port+'/hangul-step/#'
const items=[
 ['s44-fl1','오늘 오후 한 시','今天下午一点',1],
 ['s44-fl2','카페에 가요.','去咖啡店',0.8]
]
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:800},hasTouch:width===320,timezoneId:'Asia/Taipei'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(6500)
  const press=l=>width===320?l.tap():l.click()
  await page.goto(base+'spiral')
  await press(page.locator('#spiral-preview-toggle'))
  const legacy=await page.evaluate(()=>localStorage.getItem('hangul-step.v1'))
  await page.evaluate(()=>{
   // Observe the real gate and retrieval result, not stubbed audio or scores.
   // The published APIs are frozen, so instrument via pass-through wrappers.
   const ui=HangulV2UI,engine=HangulRetrieval
   window.s44QA={gate:[],records:[]}
   window.HangulV2UI={...ui,createAudioGateController(task,play){
    const gate=ui.createAudioGateController(task,play)
    const choose=gate.choose
    gate.choose=index=>{
     const result=choose(index)
     if(result.accepted&&task.id.startsWith('s44-')){
      window.s44QA.gate.push([task.id,result.correct,result.plays,result.audioSource,result.countsAsBlindListeningEvidence])
     }
     return result
    }
    return gate
   }}
   window.HangulRetrieval={...engine,recordAttempt(state,attempt){
    const result=engine.recordAttempt(state,attempt)
    if(attempt.taskId?.startsWith('s44-')){
     window.s44QA.records.push([attempt.taskId,result.outcome.category,result.outcome.listeningEvidence,
      result.outcome.countsForTransfer,result.outcome.countsForRetention])
    }
    return result
   }}
  })
  await page.goto(base+'spiral/43')
  const ja=page.locator('[data-act="spiral-ja"]')
  if(await ja.count()&&await ja.getAttribute('aria-pressed')==='true')await press(ja)
  assert.doesNotMatch(await page.locator('article').innerText(),/第二条.{0,12}去咖啡店|凭上一条.{0,14}地点/u)
  await press(page.locator('#sp-next'))
  for(const [id,korean,label,rate] of items){
   assert.match(await page.locator('.audio-gate .eyebrow').innerText(),/预制合成音.*不计真人听力证据/)
   assert.equal(await page.locator('[data-gate-choice],.layer-stack').count(),0,id+': closed gate')
   assert(!(await page.locator('article').innerHTML()).includes(korean),id+': no Korean transcript before listening')
   assert(!(await page.locator('article').innerHTML()).includes(label),id+': no correct choice text before listening')
   if(rate!==1)await press(page.locator('[data-gate-rate="'+rate+'"]'))
   const asset=await page.evaluate(word=>new URL(clipPath(word),document.baseURI).href,korean)
   const response=page.waitForResponse(r=>r.url()===asset)
   const busyCheck=page.evaluate(()=>new Promise(resolve=>{
    const root=document.querySelector('.audio-gate')
    let timer;
    const ob=new MutationObserver(()=>{
     if(!root.querySelector('[data-gate-play][aria-disabled=true]'))return
     ob.disconnect()
     clearTimeout(timer)
     resolve(root.querySelectorAll('[data-gate-choice]').length)
    })
    ob.observe(root,{subtree:true,attributes:true,attributeFilter:['aria-disabled']})
    timer=setTimeout(()=>{ob.disconnect();resolve(-1)},2500)
   }))
   await press(page.locator('[data-gate-play]'))
   assert.equal(await busyCheck,0,id+': no choice during playback')
   assert((await response).ok(),id+': real bundled MP3 available')
   const choice=page.locator('[data-gate-choice]').filter({hasText:label})
   await choice.waitFor()
   assert.match(await page.locator('.gate-status').innerText(),/已播 1 \/ 3 遍/)
   assert.equal(await page.locator('.layer-stack').count(),0,id+': feedback still hidden before answer')
   await press(choice)
   assert.match(await page.locator('#sp-gate-feedback').innerText(),/听辨正确/)
   assert((await page.locator('#sp-gate-feedback').innerText()).includes(korean))
   await press(page.locator('#sp-next'))
  }
  assert(await page.locator('[data-speak-source]').isVisible(),'follow-up is a local self-check')
  assert.match(await page.locator('[data-speak-source]').innerText(),/仅供跟读自查/)
  const observed=await page.evaluate(()=>window.s44QA)
  assert.deepEqual(observed.gate,items.map(([id])=>[id,true,1,'tts',false]))
  assert.deepEqual(observed.records,items.map(([id])=>[id,'recall',false,false,true]))
  const stored=await page.evaluate(()=>Object.values(HangulSpiralApp.loadSpiralSave().retrieval.targets))
  assert.equal(stored.length,1)
  const t=stored[0]
  assert.equal(t.lessonId,'s44-routine-fluency')
  assert.equal(t.skill,'listen')
  assert.equal(t.transferPassed,false)
  assert.equal(t.round,0)
  assert(t.lastIndependentDay,'scheduler may retain familiar listening practice')
  assert.deepEqual(t.history.map(h=>[h.taskId,h.category,h.result]),items.map(([id],i)=>[id,'recall',i?'practice_ok':'correct']))
  assert.equal(await page.evaluate(()=>localStorage.getItem('hangul-step.v1')),legacy)
  assert.deepEqual(errors,[])
  console.log('OK · '+width+'px S44 two completed MP3 gates, labels hidden until playback, familiar recall only; no blind/native or transfer evidence')
  await page.close()
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
