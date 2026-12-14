// Exercise the due-day route with genuine Spiral exercises and the actual
// scheduling engine. Seeds model earlier answers, never a live learner.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createServer} from 'node:http'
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
let browser
const errors=[]
const key='hangul-step.spiral.v1'
async function open(width){
 const context=await browser.newContext({viewport:{width,height:820},hasTouch:width===320,timezoneId:'Asia/Taipei'})
 const page=await context.newPage()
 page.setDefaultTimeout(6500)
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(base+'spiral')
 await page.locator('.spiral-shell').waitFor()
 return page
}
async function seed(page,rows){
 await page.evaluate(({rows,key})=>{
  const R=HangulRetrieval,today=R.localDayFromNow(Date.now()),yesterday=R.addDays(today,-1)
  let state=R.createRetrievalState()
  for(const [idx,skill,taskId,correct=true]of rows){
   const lesson=HangulSpiralPilot.SPIRAL_LESSONS[idx]
   const {lessonId}=lesson,edition=HangulSpiralPilot.skillEdition(lesson,skill)
   state=R.recordAttempt(state,{lessonId,edition,pointId:'core',skill,taskId,correct,day:yesterday}).state
  }
  localStorage.setItem(key,JSON.stringify({retrieval:state,completed:[],previewAll:false,unrelated:'keep'}))
 },{rows,key})
}
const store=page=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
const target=async(page,skill)=>Object.values((await store(page)).retrieval.targets).find(t=>t.skill===skill)
const press=async(page,keys)=>{
 for(const k of keys)await page.locator('[data-sp-key="'+k+'"]:enabled').first().click()
 await page.locator('#sp-check').click()
}
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 for(const width of [320,390,1280]){
  const page=await open(width)
  const orig=await page.evaluate(()=>localStorage.getItem('hangul-step.v1'))
  await page.goto(base+'home')
  await page.locator('nav a[href="#spiral-review"]').click()
  await page.getByText(/目前没有到期/).waitFor()
  assert.equal(await page.locator('nav a.active').getAttribute('href'),'#spiral-review')
  assert.equal(await page.locator('a[href="#review"],a[href="#archive"]').count(),0)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.locator('main a[href="#spiral"]').click()
  await page.locator('.spiral-shell').waitFor()
  const day=days=>page.evaluate(d=>HangulRetrieval.localDayFromNow(Date.now(),d),days)
  await seed(page,[[0,'write','s01-r1'],[15,'read','s16-c1']])
  await page.reload()
  await page.locator('a[href="#spiral-review/0/write"]').click()
  await page.locator('[data-review-notice]').waitFor({state:'attached'})
  assert.equal(await page.locator('main .board, main .layer-stack').count(),0)
  assert(!(await page.locator('main').innerHTML()).includes('아이'))
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await press(page,'ㅇㅏㅇㅣ')
  const write=await target(page,'write')
  assert.equal(write.round,1)
  assert.equal(write.dueDate,await day(3))
  assert.equal(write.history.at(-1).zone,'Asia/Taipei')
  assert.equal(write.history.at(-1).category,'retention')
  assert.equal(write.transferPassed,false)
  assert.equal(write.history.at(-1).inputMode,'screen')
  assert.equal((await target(page,'read')).round,0)
  await page.locator('#sp-next').click()
  await page.locator('[data-sp-choice]').filter({hasText:'응'}).waitFor()
  assert.equal(await page.locator('main .layer-stack').count(),0)
  await page.locator('[data-sp-choice]').filter({hasText:'응'}).click()
  await page.locator('[data-sp-choice]').filter({hasText:'네'}).click()
  const read=await target(page,'read')
  assert.deepEqual(read.history.slice(-2).map(h=>h.category),['miss','correction'])
  assert.equal(read.consecutiveMisses,1)
  assert.equal(read.dueDate,await day(1))
  await page.locator('#sp-next').click()
  await page.getByText(/目前没有到期/).waitFor()
  await page.goto(base+'spiral-review/0/write')
  await page.getByText(/目前没有到期/).waitFor()
  assert.deepEqual(await target(page,'write'),write)
  assert.deepEqual((await store(page)).completed,[])
  assert.equal((await store(page)).unrelated,'keep')
  assert.equal(await page.evaluate(()=>localStorage.getItem('hangul-step.v1')),orig)
  await page.context().close()
 }
 const page=await open(390)
 await seed(page,[[0,'write','s01-r1']])
 await page.goto(base+'spiral-review/0/write')
 await page.locator('#sp-hint').click()
 await page.reload()
 await press(page,'ㅇㅏㅇㅣ')
 const assisted=await target(page,'write')
 assert.equal(assisted.history.at(-1).category,'guided')
 assert.equal(assisted.round,0)
 assert.equal(assisted.consecutiveMisses,0)
 assert.equal(assisted.recheckPending,true)
 // A second tab must not replay the first one's decision or overwrite its work.
 await seed(page,[[15,'read','s16-c1']])
 const other=await page.context().newPage()
 other.setDefaultTimeout(6000)
 other.on('pageerror',e=>errors.push(e.message))
 for(const pg of [page,other]){
  await pg.goto(base+'spiral-review/15/read')
  await pg.locator('[data-sp-choice]').filter({hasText:'네'}).waitFor()
 }
 await page.locator('[data-sp-choice]').filter({hasText:'네'}).click()
 const accepted=await store(page)
 assert.equal(Object.values(accepted.retrieval.targets)[0].history.at(-1).category,'recognition')
 await other.locator('[data-sp-choice]').filter({hasText:'응'}).click()
 await other.locator('[data-review-notice].bad').waitFor()
 assert.deepEqual(await store(other),accepted)
 await other.close()
 // An uncompleted MP3 must not unlock a choice or count as a miss.
 await seed(page,[[0,'listen','s01-l1']])
 await page.goto(base+'spiral-review/0/listen')
 await page.locator('[data-gate-play]').waitFor()
 assert.equal(await page.locator('[data-gate-choice]').count(),0)
 assert(!(await page.locator('main').innerHTML()).includes('아'))
 await page.route(/\/audio\/.*\.mp3/,r=>r.fulfill({status:404}),{times:1})
 await page.locator('[data-gate-play]').click()
 await page.getByText('播放未完成',{exact:true}).waitFor()
 const invalid=await target(page,'listen')
 assert.equal(invalid.history.at(-1).category,'invalid')
 assert.equal(invalid.consecutiveMisses,0)
 assert.equal(await page.locator('[data-gate-choice]').count(),0)
 await page.locator('[data-gate-rate="0.8"]').click()
 await page.locator('[data-gate-play]').click()
 await page.locator('[data-gate-choice]').filter({hasText:'이'}).click()
 await page.locator('#sp-replay').click()
 await page.locator('[data-gate-play]').click()
 await page.locator('[data-gate-choice]').filter({hasText:'아'}).click()
 const heard=await target(page,'listen')
 assert.deepEqual(heard.history.slice(-2).map(h=>h.category),['miss','correction'])
 assert.equal(heard.history.at(-1).listeningEvidence,false)
 assert.equal(heard.round,0)
 assert.deepEqual(heard.history.at(-2).rates,[0.8])
 assert.equal(heard.history.at(-1).plays,1)
 await seed(page,[[45,'write','s46-r1']])
 await page.goto(base+'spiral-review/45/write')
 await page.locator('#ime-field').waitFor()
 assert(!(await page.locator('main').innerHTML()).includes('문이'))
 assert.equal(await page.locator('[data-sp-listen],[data-word],.layer-stack').count(),0)
 await page.locator('#ime-field').fill('문이')
 await page.locator('#sp-check').click()
 assert.equal((await target(page,'write')).history.at(-1).inputMode,'ime')
 // A failed attempt on the second familiar task must not fall back to task one.
 await seed(page,[[9,'write','s10-r2',false],[9,'write','s10-r1']])
 await page.goto(base+'spiral-review/9/write')
 await page.locator('main h2').filter({hasText:'香蕉'}).waitFor()
 assert.equal((await target(page,'write')).history.length,2)
 await page.locator('#sp-prev').click()
 await page.locator('a[href="#spiral-review/9/write"]').waitFor()
 assert.equal((await target(page,'write')).history.length,2)
 // D0 Dec 30 → D1 Dec 31 → D4 Jan 3 miss → D5 Jan 4 → D12 Jan 11.
 const late=await open(390)
 const jump=day=>late.clock.setFixedTime(new Date(Date.UTC(2026,11,day,10,0)))
 await jump(31)
 await seed(late,[[0,'write','s01-r1']])
 const revisit=async()=>{
  await late.goto(base+'spiral-review/0/write')
  await late.reload()
  await late.locator('#sp-check').waitFor()
 }
 await revisit()
 await press(late,'ㅇㅏㅇㅣ')
 assert.equal((await target(late,'write')).dueDate,'2027-01-03')
 await jump(34)
 await revisit()
 await press(late,'ㅇㅏㅇㅏ')
 await late.locator('[data-sp-key="ㅣ"]:enabled').first().click()
 await late.locator('#sp-check').click()
 const failed=await target(late,'write')
 assert.equal(failed.round,1)
 assert.equal(failed.dueDate,'2027-01-04')
 assert.deepEqual(failed.history.slice(-2).map(h=>h.category),['miss','correction'])
 await jump(35)
 await revisit()
 await press(late,'ㅇㅏㅇㅣ')
 assert.equal((await target(late,'write')).round,2)
 assert.equal((await target(late,'write')).dueDate,'2027-01-11')
 await jump(42)
 await revisit()
 await jump(43)
 const unchanged=await store(late)
 await press(late,'ㅇㅏㅇㅣ')
 await late.locator('[data-review-notice].bad').waitFor()
 assert.deepEqual(await store(late),unchanged)
 await revisit()
 // Refused localStorage must report the failure, not announce a future due date.
 await late.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('quota')}})
 await press(late,'ㅇㅏㅇㅣ')
 await late.locator('[data-review-notice].bad').waitFor()
 assert.deepEqual(await store(late),unchanged)
 await late.context().close()
 // A skip stays due here, not in the separate classroom catch-up list.
 await seed(page,[[0,'listen','s01-l1']])
 await page.goto(base+'spiral-review/0/listen')
 await page.locator('#sp-skip-listen').click()
 const skipped=await target(page,'listen')
 assert.equal(skipped.history.at(-1).reason,'skipped')
 assert.equal(skipped.round,0)
 await page.goto(base+'spiral')
 await page.locator('a[href="#spiral-review/0/listen"]').waitFor()
 assert.equal(await page.locator('a[href="#spiral/0/s01-l1"]').count(),0)
 // A changed scenario may retain both lesson and task identifiers. Keep the
 // archived attempt, but do not carry its due date across the edition boundary.
 await seed(page,[[33,'read','s34-c1']])
 await page.goto(base+'spiral-review/33/read')
 await page.locator('[data-sp-choice]').first().waitFor()
 const older=await store(page)
 await page.evaluate(()=>{
  const list=HangulSpiralPilot.SPIRAL_LESSONS,l=list[33]
  list[33]={...l,edition:l.edition+1}
  try{
   HangulSpiralApp.spiralHome()
   if(document.querySelector('a[href="#spiral-review/33/read"]'))throw Error('Previous edition still due')
   HangulSpiralApp.spiralReview(33,'read')
  }finally{list[33]=l}
 })
 await page.getByText(/目前没有到期/).waitFor()
 assert.equal(await page.locator('[data-sp-choice]').count(),0)
 assert.deepEqual(await store(page),older)
 // Open a normal class and a directory first. A later answer from another
 // tab must survive a grade, lesson completion and a stale preview toggle.
 const classroom=await page.context().newPage()
 const directory=await page.context().newPage()
 for(const pg of [classroom,directory]){
  pg.setDefaultTimeout(6000)
  pg.on('pageerror',e=>errors.push(e.message))
 }
 const openClass=async()=>{
  await classroom.goto(base+'spiral')
  await classroom.reload()
  await classroom.locator('.spiral-shell').waitFor()
  await classroom.evaluate(()=>{
   const row=HangulSpiralPilot.SPIRAL_LESSONS[15]
   row.coreSteps=[]
   row.exercises=[row.exercises.find(e=>e.id==='s16-c1')]
   HangulSpiralApp.spiralLesson(15)
  })
 }
 const pickYes=pg=>pg.locator('[data-sp-choice]').filter({hasText:'네'}).click()
 await seed(page,[[0,'write','s01-r1']])
 await directory.goto(base+'spiral')
 await directory.locator('#spiral-preview-toggle').waitFor()
 await openClass()
 await page.goto(base+'spiral-review/0/write')
 await press(page,'ㅇㅏㅇㅣ')
 const retained=await target(page,'write')
 assert.equal(retained.round,1)
 await pickYes(classroom)
 assert.deepEqual(await target(page,'write'),retained)
 const both=await store(page)
 assert.equal(Object.keys(both.retrieval.targets).length,2)
 await classroom.locator('#sp-next').click()
 assert.deepEqual((await store(page)).retrieval,both.retrieval)
 const finished=await store(page)
 assert.equal(finished.completed.length,1)
 await directory.locator('#spiral-preview-toggle').click()
 assert.deepEqual(await store(page),{...finished,previewAll:true})
 // An actual same-target conflict cannot grant completion or override a
 // different answer. Guard both the first click and the final save.
 await seed(page,[[15,'read','s16-c1']])
 await openClass()
 await page.goto(base+'spiral-review/15/read')
 await page.locator('[data-sp-choice]').filter({hasText:'응'}).click()
 const firstMiss=await store(page)
 await pickYes(classroom)
 await classroom.locator('main [role="alert"]').waitFor()
 assert.deepEqual(await store(page),firstMiss)
 await classroom.locator('#sp-next').click()
 await classroom.getByRole('heading',{name:'练习未保存'}).waitFor()
 assert.deepEqual(await store(page),firstMiss)
 // Neither a broken import nor a conflicting write during grading can be
 // silently replaced by the current page's old object.
 await directory.reload()
 await directory.locator('#spiral-preview-toggle').waitFor()
 await page.evaluate(key=>localStorage.setItem(key,'{broken'),key)
 await directory.locator('#spiral-preview-toggle').click()
 assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),'{broken')
 await directory.close()
 await classroom.close()
 await seed(page,[[15,'read','s16-c1']])
 await page.reload()
 await page.locator('[data-sp-choice]').first().waitFor()
 const guarded=await store(page)
 await page.evaluate(key=>{
  const read=Storage.prototype.getItem
  let n=0
  Storage.prototype.getItem=function(k){
   if(k===key&&++n===2){
    const newer=JSON.parse(read.call(this,k))
    newer.unrelated='another tab'
    this.setItem(k,JSON.stringify(newer))
    Storage.prototype.getItem=read
   }
   return read.call(this,k)
  }
 },key)
 await pickYes(page)
 await page.locator('[data-review-notice].bad').waitFor()
 assert.deepEqual(await store(page),{...guarded,unrelated:'another tab'})
 // An old or invalid record is not a license to ask an unseen question.
 const blocked=await page.evaluate(key=>{
  const original=localStorage.getItem(key),bad=[]
  for(const [name,alter] of [
   ['legacy',t=>t.legacyWrittenOnly=true],['missing',t=>t.history=[]],
   ['unknown',t=>t.history[0].category='future'],['undated',t=>delete t.history[0].day],
   ['invalid',t=>t.history[0].category='invalid'],['bare correction',t=>t.history[0].category='correction'],
   ['missing outcome',t=>delete t.history[0].result],['not exposed',t=>t.exposed=[]]
  ]){
   const data=JSON.parse(original)
   alter(Object.values(data.retrieval.targets)[0])
   const raw=JSON.stringify(data)
   localStorage.setItem(key,raw)
   HangulSpiralApp.spiralReview(15,'read')
   if(document.querySelector('[data-sp-choice]')||localStorage.getItem(key)!==raw)bad.push(name)
  }
  localStorage.setItem(key,original)
  return bad
 },key)
 assert.deepEqual(blocked,[])
 // Enumerate every real exercise in a fresh single-target fixture. No model,
 // drawer, target audio text, prefilled answer or fresh transfer on first load.
 const stats=await page.evaluate(key=>{
  const R=HangulRetrieval,day=R.localDayFromNow(Date.now(),-1)
  const errors=[],counts={listen:0,read:0,write:0}
  for(const [idx,l]of HangulSpiralPilot.SPIRAL_LESSONS.entries()){
   for(const ex of l.exercises){
    if(ex.tier==='guided')continue
    const skill=ex.kind==='spell'?'write':ex.kind==='choice'?'read':ex.kind.startsWith('listen_pick_')?'listen':null
    if(!skill)continue
    const {state}=R.recordAttempt(R.createRetrievalState(),{lessonId:l.lessonId,edition:HangulSpiralPilot.skillEdition(l,skill),pointId:'core',
     skill,taskId:ex.id,correct:true,day})
    const raw=JSON.stringify({retrieval:state,completed:[],previewAll:false})
    localStorage.setItem(key,raw)
    HangulSpiralApp.spiralReview(idx,skill)
    const root=document.querySelector('main'),has=s=>root.querySelector(s)
    if(!has('[data-review-notice]')||!has('[data-tier="spaced"]')||
     has('.board,.layer-stack,[data-word],[data-sp-listen],[data-gate-choice]')||
     (skill==='write'&&(!has('#sp-check')||root.innerHTML.includes(ex.answer)))||
     (skill==='listen'&&(!has('[data-gate-play]')||root.innerHTML.includes(ex.audioText)))||
     (skill==='read'&&!has('[data-sp-choice]'))||
     localStorage.getItem(key)!==raw)errors.push(ex.id)
    counts[skill]++
   }
  }
  return {errors,counts}
 },key)
 assert.deepEqual(stats.errors,[])
 assert.ok(stats.counts.write>=54&&stats.counts.read>=9&&stats.counts.listen>=55)
 console.log('OK · due queue against authored items',stats.counts)
 assert.deepEqual(errors,[])
 await page.context().close()
 console.log('OK · standalone due-day Spiral practice: D1, corrections, assistance, audio recovery, no evidence inflation, replay and stale tabs.')
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
