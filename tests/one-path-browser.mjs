// Public entry has one foundation. A returning learner's valid old link must
// still resume, but it must not select a second curriculum or award new credit.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'
import {serveStage} from './lib/serve-stage.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const {html,manifest:catalog,publication}=publishedCurriculumFiles()
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 const url=req.url.split('?')[0]
 if(url==='/hangul-step/')return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
 if(url==='/hangul-step/'+publication.manifest)return res.writeHead(200,{'Content-Type':'application/json'}).end(catalog)
 res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const url='http://127.0.0.1:'+server.address().port+'/hangul-step/'
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce',timezoneId:'Asia/Taipei'})
  const errors=[],requests=[]
  page.setDefaultTimeout(6500)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if(/\/(stages|curriculum|curriculum-assets)\//.test(r.url()))requests.push(new URL(r.url()).pathname)})
  const checkPublic=async()=>{
   const key=new URL(page.url()).hash
   if(key!=='#backup')assert.doesNotMatch(await page.locator('body').innerText(),/原版|旧版|新版|两条入门|换一种学法|116\s*课|\/\s*116\b/,key)
   // An old link hidden in a collapsed drawer is still a public entry.
   assert.deepEqual(await page.locator('a[href^="#learn/"],a[href="#archive"],a[href="#review"],details.book-stage')
    .evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')||n.className)),[],key)
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),key+' horizontal overflow')
  }
  const count=async n=>assert.match(await page.locator('#progress').textContent(),new RegExp('^\\s*'+n+'\\s*/\\s*48\\b'))
  const next=async(href,selector='.hero')=>{
   const action=page.locator(selector+' a.primary')
   await action.waitFor()
   assert.equal(await action.count(),1,selector+' main action')
   assert.equal(await action.getAttribute('href'),href,selector)
   return action
  }
  const old=()=>page.evaluate(()=>localStorage.getItem('hangul-step.v1'))
  const save=()=>page.evaluate(()=>HangulSpiralApp.loadSpiralSave())
  await page.goto(url)
  await checkPublic();await count(0)
  await (await next('#spiral/0')).click()
  await page.locator('#sp-next').waitFor()
  assert.match(await page.locator('main').innerText(),/S01/)
  await checkPublic()
  for(const [hash,visible]of [['spiral','#spiral-preview-toggle'],['path','.stage'],['clinics','.spiral-shell'],['lab','main h1'],['backup','.backup']]){
   await page.goto(url+'#'+hash)
   await page.locator(visible).first().waitFor()
   if(hash==='backup')await page.locator('a[href="#spiral"]').waitFor()
   await checkPublic()
  }
  assert(!requests.some(p=>/(?:\/stages\/|\/curriculum-assets\/stage-0[ab]\.)/.test(p)),'fresh main path fetched archived courses')

  // A real v1 cursor crosses both legacy packets. It is neither discarded
  // nor translated to 76 completed activities on the new path.
  const legacy=JSON.stringify({records:Array.from({length:76},()=>({round:3,due:0})),mistakes:[],step:1})
  await page.evaluate(raw=>localStorage.setItem('hangul-step.v1',raw),legacy)
  await page.goto(url+'#home')
  await page.reload()
  await next('#spiral/0');await checkPublic();await count(0)
  assert.equal(await old(),legacy)
  await page.goto(url+'#learn/76')
  await page.waitForFunction(()=>current?.i===76&&current.step===1)
  await page.reload()
  await page.waitForFunction(()=>current?.i===76&&current.step===1)
  await page.goto(url+'#learn/0')
  await page.waitForFunction(()=>current?.i===0)
  assert.equal(await old(),legacy)
  assert.deepEqual((await save()).completed,[])
  await page.goto(url+'#backup')
  await page.locator('a[href="#archive"]').click()
  await page.locator('details.book-stage').first().waitFor()
  assert.equal(await page.locator('details.book-stage').count(),2)
  assert.equal(await page.locator('details.unit').count(),31)

  // Only real IDs drive the public count. Old, duplicate, or unfamiliar
  // IDs cannot redirect a learner or produce e.g. 49/48.
  const ids=await page.evaluate(()=>HangulSpiralPilot.SPIRAL_LESSONS.map(l=>l.lessonId))
  assert.equal(ids.length,48)
  const seed=completed=>page.evaluate(value=>localStorage.setItem('hangul-step.spiral.v1',JSON.stringify({completed:value})),completed)
  await seed([ids[0],ids[0],ids[2],'s99-unknown'])
  await page.goto(url+'#home')
  await next('#spiral/1');await checkPublic();await count(2)
  await page.goto(url+'#spiral')
  await next('#spiral/1','.spiral-banner')
  assert.match(await page.locator('main').innerText(),/已完成\s*2\s*\/\s*48/)
  await seed(ids.slice(0,-1))
  await page.goto(url+'#home')
  await next('#spiral/47');await count(47)
  await (await next('#spiral/47')).click()
  // Follow the real capstone. Skipping sound is not evidence of passing it.
  const advance=()=>page.locator('#sp-next').click()
  await advance()
  await page.locator('#sp-skip-listen').click()
  await advance()
  await page.locator('[data-sp-choice]').filter({hasText:'아이스 커피 두 잔 주세요. / 사천 원'}).click()
  await advance()
  await page.locator('#ime-field').fill('국물')
  await page.locator('#sp-check').click()
  await advance()
  await page.locator('#sp-skip-model').click()
  await advance()
  await page.locator('a[href="#spiral/47/s48-fl1"]').waitFor()
  await checkPublic();await count(48)
  const after=await save()
  assert.deepEqual(after.completed,ids)
  assert.equal(after.retrieval.targets[ids[47]+':core:listen:1'].history.at(-1).category,'invalid')
  await (await next('#curriculum','main .actions')).click()
  await page.locator('.cur-hub').waitFor()
  await checkPublic()
  assert(requests.includes('/hangul-step/'+publication.manifest))
  if(!JSON.parse(catalog).index.length){
   assert.match(await page.locator('.cur-hub').innerText(),/未开放/)
   assert.equal(await page.locator('main a[href^="#lesson/"],main a[href^="#stage/"],#cur-q').count(),0)
   assert(!requests.includes('/hangul-step/'+publication.stage1))
  }
  for(const [hash,selector]of [['home','.hero'],['spiral','.spiral-banner']]){
   await page.goto(url+'#'+hash)
   await page.reload()
   await next('#curriculum',selector)
   await checkPublic();await count(48)
  }
  await page.locator('a[href="#spiral/47/s48-fl1"]').waitFor()
  assert.equal(await old(),legacy)
  assert.deepEqual((await save()).completed,ids)
  assert.deepEqual(errors,[])
  await page.close()
  console.log('OK · '+width+'px, one entry, old links and exact cursor retained, mixed saves, S48 → roadmap with listening retry')
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
