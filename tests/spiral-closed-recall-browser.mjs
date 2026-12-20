// Real-browser regression for the five written semantic-recall tasks.
// Fixtures mount only the selected real task; learner UI, input, audio and
// retrieval writes are not stubbed. No claim of learner or native audio QA.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {serveStage} from './lib/serve-stage.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const tasks=Object.entries({
 's28-t1':'모자를 봐요.',
 's33-t1':'빵 주세요.',
 's37-t1':'세 잔',
 's41-t1':'한 시 반',
 's48-r1':'국물'
})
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
const url='http://127.0.0.1:'+server.address().port+'/hangul-step/#spiral'
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:800},hasTouch:width===320,timezoneId:'Asia/Taipei'})
  const errors=[],audioRequests=[]
  page.setDefaultTimeout(6500)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if(r.url().includes('/audio/'))audioRequests.push(r.url())})
  await page.goto(url)
  await page.locator('#spiral-preview-toggle').waitFor()
  const press=loc=>width===320?loc.tap():loc.click()
  const openItem=id=>page.evaluate(id=>{
   const list=HangulSpiralPilot.SPIRAL_LESSONS
   const idx=list.findIndex(l=>l.exercises.some(t=>t.id===id))
   const lesson=list[idx]
   const task=lesson.exercises.find(t=>t.id===id)
   try{
    list[idx]={...lesson,coreSteps:[],exercises:[task]}
    HangulSpiralApp.spiralLesson(idx)
   }finally{list[idx]=lesson}
   return {keys:spell(task.answer),path:new URL(clipPath(task.orthography||task.answer),document.baseURI).href}
  },id)
  const readTarget=id=>page.evaluate(id=>Object.values(HangulSpiralApp.loadSpiralSave().retrieval.targets)
   .find(t=>t.skill==='write'&&t.history.some(h=>h.taskId===id))??null,id)
  const aidMarkers=()=>page.evaluate(()=>Object.keys(localStorage)
   .filter(k=>k.startsWith('hangul-step.spiral.v1.aid.')))
  const key=k=>page.locator('[data-sp-key="'+k+'"]:enabled')
  const enabledRow=()=>page.locator('[data-sp-key]:enabled')
  const type=async keys=>{for(const k of keys)await press(key(k))}
  const noEarlyAid=async word=>{
   assert.equal(await page.locator('[data-sp-listen],#sp-hint,article [data-word],article details').count(),0)
   assert(!(await page.locator('article').innerHTML()).includes(word))
  }
  for(const [index,[id,word]] of tasks.entries()){
   await page.evaluate(()=>localStorage.clear())
   const before=audioRequests.length
   let {keys,path}=await openItem(id)
   await noEarlyAid(word)
   const enter=()=>id==='s48-r1'?page.locator('#ime-field').fill(word):type(keys)
   await enter();await press(page.locator('#sp-check'))
   assert.equal(audioRequests.length,before,'a written submission never plays the model automatically')
   assert.match(await page.locator('.good').innerText(),/独立拼写正确/)
   assert.equal(await page.locator('.good [data-word]').getAttribute('data-word'),word)
   let record=await readTarget(id)
   assert.deepEqual(record.history.map(h=>[h.taskId,h.result,h.assisted]),[[id,'correct',false]])
   assert(record.lastIndependentDay)
   assert.deepEqual(await aidMarkers(),[],'unused feedback audio does not retroactively assist a correct answer')

   await page.evaluate(()=>localStorage.clear())
   ;({keys,path}=await openItem(id))
   await noEarlyAid(word)
   if(id==='s48-r1')await page.locator('#ime-field').fill('국불')
   else{
    const wrong=(await enabledRow().evaluateAll((els,k)=>els.find(b=>b.dataset.spKey!==k)?.dataset.spKey,keys[0]))
    assert(wrong&&wrong!==keys[0])
    await type(wrong+keys.slice(1))
   }
   await press(page.locator('#sp-check'))
   assert.equal(await page.locator('[data-sp-listen]').count(),2)
   assert(await page.locator('#sp-hint').isVisible())
   assert.match(await page.locator('.bad').innerText(),/再试一次/)
   const missed=await readTarget(id)
   assert.deepEqual(missed.history.map(h=>[h.taskId,h.category,h.assisted]),[[id,'miss',false]])
   assert.deepEqual(await aidMarkers(),[],'opening the repair choices is not hearing the answer')
   const slow=index%2===1
   const play=page.locator('[data-sp-listen="'+(slow?'slow':'normal')+'"]')
   await press(play)
   await page.waitForFunction(({path,rate})=>currentClip?.src===path&&currentClip.playbackRate===rate&&currentClip.currentTime>0,
    {path,rate:slow?0.8:1})
   assert.equal((await aidMarkers()).length,1)
   assert.deepEqual(await readTarget(id),missed,'click-to-preview does not make up or rewrite a result')

   await page.reload()
   await openItem(id);await noEarlyAid(word)
   await enter();await press(page.locator('#sp-check'))
   assert.match(await page.locator('.good').innerText(),/已订正/)
   record=await readTarget(id)
   assert.deepEqual(record.history.slice(0,-1),missed.history,'the original independent miss is untouched')
   assert.deepEqual([record.history.at(-1).category,record.history.at(-1).result,record.history.at(-1).assisted],
    ['correction','correct',true])
   assert.equal(record.lastIndependentDay,missed.lastIndependentDay)
   assert.equal(record.dueDate,missed.dueDate)
  }
  // A previously existing lesson actually intended as listen-then-spell
  // retains its first-response model and optional hint in the same classroom.
  await page.evaluate(()=>localStorage.clear())
  const dictation=await openItem('s29-r1')
  assert.equal(await page.locator('[data-sp-listen]').count(),2)
  assert(await page.locator('#sp-hint').isVisible())
  await press(page.locator('[data-sp-listen="normal"]'))
  await page.waitForFunction(path=>currentClip?.src===path&&currentClip.currentTime>0,dictation.path)
  assert.deepEqual(await aidMarkers(),[],'the ordinary dictation prompt is not a hint')
  await type(dictation.keys)
  await press(page.locator('#sp-check'))
  assert.deepEqual((await readTarget('s29-r1')).history.map(h=>[h.taskId,h.result,h.assisted]),[['s29-r1','correct',false]])
  assert.deepEqual(errors,[])
  await page.close()
  console.log('OK · '+width+'px, five cold written recalls, real audio-assisted correction across reload, ordinary listening cue preserved')
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
