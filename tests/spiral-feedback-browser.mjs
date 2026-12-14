// Exercise every rendered spelling answer in a throwaway browser. The retained
// target list is independent of the data so changed spacing cannot hide a 404.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {serveStage} from './lib/serve-stage.mjs'

const required={
 's19-r2':'뭐예요?', 's20-t1':'아니요, 문이에요.', 's23-r1':'저는 미나예요.',
 's23-t1':'저는 유나예요.', 's28-t1':'모자를 봐요.', 's33-r1':'차 주세요.',
 's33-t1':'빵 주세요.', 's37-r1':'한 잔', 's37-t1':'세 잔', 's38-r1':'삼천 원',
 's39-r1':'얼마예요?', 's41-r1':'두 시 반', 's41-t1':'한 시 반',
 's43-r1':'카페에 가요.', 's46-t1':'밥이', 's46-t2':'물을 주세요.'
}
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
const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.url().includes('/audio/')&&r.status()>=400)errors.push(r.url())})
 await page.goto(base+'#spiral')
 await page.locator('#spiral-preview-toggle').waitFor()
 const result=await page.evaluate(async targets=>{
  const {SPIRAL_LESSONS}=HangulSpiralPilot
  const seen={},played={},problems=[]
  let spells=0,choices=0,listens=0
  const audioContext=new AudioContext()
  for(const [idx,lesson] of SPIRAL_LESSONS.entries()){
   // Mount the actual production item first without passing earlier questions.
   // These fixtures never leave the isolated page.
   for(const ex of lesson.exercises){
    SPIRAL_LESSONS[idx]={...lesson,coreSteps:[],exercises:[ex]}
    HangulSpiralApp.spiralLesson(idx)
    const fail=message=>problems.push(ex.id+': '+message)
    if(ex.kind==='choice'){
     choices++
     if(main.querySelector('.layer-stack'))fail('drawer leaked before choosing')
     main.querySelector('[data-sp-choice]').click()
     if(!main.querySelector('.layer-stack')&&Object.keys(lesson.layers).length)fail('drawer missing after choice')
     continue
    }
    if(ex.kind.startsWith('listen_pick_')){
     listens++
     if(main.querySelector('.layer-stack,[data-gate-choice]')||main.innerHTML.includes(ex.audioText))fail('listener saw transcript')
     continue
    }
    if(ex.kind!=='spell')continue
    spells++
    // Only the starter pad grants the canonical keyboard order; follow each
    // enabled key rather than trying to change state or force a correct result.
    if(main.querySelector('#ime-field'))main.querySelector('#sp-swap')?.click()
    for(const key of spell(ex.answer)){
     const button=main.querySelector('[data-sp-key="'+key+'"]:enabled')
     if(!button){fail('missing key '+key);break}
     button.click()
    }
    main.querySelector('#sp-check')?.click()
    const good=main.querySelector('.good')
    const btn=good?.querySelector('button[data-act="play"]')
    const text=targets[ex.id]||ex.orthography||ex.answer
    if(!good?.textContent.includes(text)||btn?.dataset.word!==text){fail('wrong display or audio: '+text);continue}
    if(targets[ex.id]&&!good.textContent.includes('预制合成音'))fail('missing TTS disclosure')
    const path=clipPath(text)
    const resp=await fetch(path)
    if(!resp.ok){fail('replay HTTP '+resp.status);continue}
    const decoded=await audioContext.decodeAudioData(await resp.arrayBuffer())
    if(decoded.duration<0.2||decoded.numberOfChannels!==1)fail('undecodable feedback')
    if(!targets[ex.id])continue
    seen[ex.id]=text
    btn.click()
    const clip=currentClip
    if(!clip||clip.src!==new URL(path,document.baseURI).href){fail('wrong replay source');continue}
    const ok=await new Promise(resolve=>{
     const t=setTimeout(()=>resolve(false),6000)
     clip.addEventListener('ended',()=>{clearTimeout(t);resolve(clip.currentTime>0)},{once:true})
     clip.addEventListener('error',()=>{clearTimeout(t);resolve(false)},{once:true})
    })
    if(ok)played[ex.id]=text
    else fail('could not play to the end')
   }
   SPIRAL_LESSONS[idx]=lesson
  }
  await audioContext.close()
  return {spells,choices,listens,seen,played,problems}
 },required)
 assert.deepEqual(errors,[])
 assert.deepEqual(result.problems,[])
 assert.deepEqual(result.seen,required)
 assert.deepEqual(result.played,required)
 assert.ok(result.spells>=63&&result.choices>=9&&result.listens>=55)
 console.log('OK · '+result.spells+' spelling MP3s decoded, 15 former 404s and the S46 polite request played to completion, '+result.choices+' choices and '+result.listens+' listening tasks hide drawers before answering')
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
