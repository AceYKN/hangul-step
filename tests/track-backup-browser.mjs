// Ephemeral local browser contexts only. The second page uses a synthetic
// classroom packet, not a lesson available to learners.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {serveStage} from './lib/serve-stage.mjs'
import {classroomFixture} from './lib/classroom-view-fixture.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const course=classroomFixture({lessons:[{no:117,stage:1,edition:1,lessonId:'test',title:'测试',exercises:[
 {id:'p1',targetId:'word',kind:'compose',skill:'write'}]}]})
const server=createServer((req,res)=>{
 res.setHeader("Content-Type","text/html; charset=utf-8")
 if(serveStage(req,res))return
 if(req.url==='/hangul-step/')return res.end(readFileSync('index.html'))
 if(req.url==='/hangul-step/?fixture')return res.end(course)
 if(req.url==='/hangul-step/curriculum/manifest.json')return res.end(readFileSync('curriculum/manifest.json'))
 res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
const failures=[],s='hangul-step.spiral.v1',c='hangul-step.curriculum.v1',help=s+'.aid.s46-ime-coda-space:1:s46-r1'
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:810},timezoneId:'Asia/Taipei',reducedMotion:'reduce'})
  page.on('pageerror',e=>failures.push(e.message))
  page.setDefaultTimeout(6500)
  await page.route('**/*',r=>{
   const url=r.request().url()
   if(url.startsWith(base)||url.startsWith('blob:'))return r.continue()
   failures.push(url)
   return r.abort()
  })
  const panel=key=>page.locator('#transfer-'+key)
  const get=k=>page.evaluate(k=>localStorage.getItem(k),k)
  const set=(k,v)=>page.evaluate(([k,v])=>localStorage.setItem(k,v),[k,v])
  const checkFit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)
  const download=async key=>{
   const wait=page.waitForEvent('download')
   await panel(key).locator('a').first().click()
   const f=await wait
   assert(f.suggestedFilename().startsWith('hangul-step-'+key+'-'))
   return readFileSync(await f.path(),'utf8')
  }
  const put=(track,raw)=>panel(track).locator('input').setInputFiles({name:'saved.json',mimeType:'application/json',buffer:Buffer.from(raw)})
  const main=panel('spiral')
  const progress=async n=>{
   await main.getByText('入门主线：已完成 '+n+' / 48 课，进度保存在当前浏览器。',{exact:true}).waitFor()
   assert.equal(await page.locator('#progress').textContent(),n+' / 48 入门课')
   assert.equal(await page.locator('#progress i').evaluate(i=>i.style.getPropertyValue('--p')),n/48*100+'%')
  }
  await page.goto(base+'#home')
  const prior=await page.evaluate(({s,c,help})=>{
   const R=HangulRetrieval,day=R.localDayFromNow(Date.now())
   const l=HangulSpiralPilot.SPIRAL_LESSONS[0]
   const {state}=R.recordAttempt(R.createRetrievalState(),{lessonId:l.lessonId,zone:'Asia/Taipei',day,
    taskId:'s01-l1',skill:'listen',audioSource:'licensed-demo',correct:false})
   localStorage.setItem(s,JSON.stringify({completed:[l.lessonId],retrieval:state,previewAll:true}))
   localStorage.setItem(help,day)
   localStorage.setItem(c,JSON.stringify({version:1,completed:{},srs:{},writingDrafts:{text:'private'}}))
   return state
  },{s,c,help})
  await page.locator('article').filter({hasText:'随课补充'}).locator('a[href="#backup"]').click()
  await progress(1)
  await page.locator('nav a[href="#path"]').click()
  await page.locator('article').filter({hasText:'需要复查时'}).locator('a[href="#backup"]').click()
  await progress(1)
  const raw=await download('spiral')
  assert(await checkFit())
  assert(!raw.includes('private')&&!raw.includes('previewAll'))
  assert.deepEqual(JSON.parse(raw).data.retrieval,prior)
  await page.locator('.backup summary').click()
  await panel('curriculum').getByText(/没有可核对/).waitFor()
  assert.equal(await panel('curriculum').locator('a').count(),0)
  const empty=JSON.stringify({completed:[],previewAll:false})
  await set(s,empty)
  await page.evaluate(k=>localStorage.removeItem(k),help)
  await page.reload()
  await progress(0)
  await put('spiral',raw)
  await main.locator('[data-preview]').waitFor()
  assert(await checkFit())
  assert.equal(await get(s),empty)
  await main.locator('[data-no]').click()
  await progress(0)
  assert.equal(await get(s),empty)
  await put('spiral',raw)
  await main.locator('[data-yes]').click()
  await main.locator('[data-undo]').waitFor()
  await progress(1)
  assert.deepEqual(JSON.parse(await get(s)).retrieval,prior)
  assert.equal(await get(help),null)
  await page.reload()
  await main.locator('[data-undo]').click()
  await main.locator('[data-yes]').click()
  await main.getByText(/已撤销本次/).waitFor()
  await progress(0)
  assert.deepEqual(JSON.parse(await get(s)).completed,[])
  await put('spiral',raw)
  await main.locator('[data-yes]').click()
  await main.locator('[data-undo]').waitFor()
  await page.goto(base+'#spiral/45')
  await page.locator('.classroom').waitFor()
  for(let i=0;i<8&&await page.locator('.lesson-page').count();i++)await page.locator('#sp-next').click()
  await page.locator('[data-sp-choice]').filter({hasText:'抢跑'}).click()
  await page.locator('#sp-next').click()
  await page.locator('#ime-help').filter({hasText:'跟练'}).waitFor()
  await page.locator('#ime-field').fill('문이')
  await page.locator('#sp-check').click()
  const write=JSON.parse(await get(s)).retrieval.targets['s46-ime-coda-space:core:write:1']
  assert.equal(write.history[0].category,'guided')
  assert.equal(write.history[0].assisted,true)
  await page.goto(base+'#backup')
  await main.locator('a').waitFor()
  assert(!(await main.locator('[data-undo]').isVisible()))
  const untouched=await get(s)
  const old=await get('hangul-step.v1')
  await page.goto(base+'?fixture#backup')
  const advanced=panel('curriculum')
  await page.locator('.backup summary').click()
  const blank=await download('curriculum')
  assert(!blank.includes('private'))
  await put('curriculum',raw)
  await advanced.getByText(/分区/).waitFor()
  assert(!(await advanced.locator('[data-yes]').isVisible()))
  const partial=JSON.stringify({version:1,completed:{117:{lessonId:'test',doneAt:9000,stage:1,independent:false}},
   srs:{},writingDrafts:{text:'local'},speakLogs:{practice:'here'}})
  await set(c,partial)
  await page.reload()
  await page.locator('.backup summary').click()
  await put('curriculum',blank)
  await advanced.locator('[data-yes]').click()
  await advanced.locator('[data-undo]').waitFor()
  const after=JSON.parse(await get(c))
  assert.deepEqual(after.completed,{})
  assert.equal(after.writingDrafts.text,'local')
  assert.equal(after.speakLogs.practice,'here')
  await advanced.locator('[data-undo]').click()
  await advanced.locator('[data-yes]').click()
  await advanced.getByText(/已撤销本次/).waitFor()
  assert.deepEqual(JSON.parse(await get(c)),JSON.parse(partial))
  assert.equal(await get(s),untouched)
  assert.equal(await get('hangul-step.v1'),old)
  assert.equal(await get('hangul-step.v2'),null)
  await page.close()
  console.log('OK · '+width+' px: track files on one route, explicit confirmation, undo, no private fields, restored help stays guided')
 }
 assert.deepEqual(failures,[])
}finally{if(browser)await browser.close();server.close()}
