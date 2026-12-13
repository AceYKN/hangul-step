// Use the same external Chromium + Playwright environment as tests/audio.mjs.
// Optional LEGACY_INDEX points at the previous single-file build for comparison.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {serveStage} from './lib/serve-stage.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const html=readFileSync('index.html'),old=process.env.LEGACY_INDEX&&readFileSync(process.env.LEGACY_INDEX)
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 const bytes=req.url==='/hangul-step/'?html:req.url==='/old/'?old:null
 if(bytes)res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':bytes.length}).end(bytes)
 else res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
const complete=()=>({round:3,due:0})
const progress=(n=116)=>({records:Array.from({length:n},complete),mistakes:['0:2','76:2'],step:1})
const errors=[]
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 async function open(width,seed,setup){
  const page=await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce'})
  const paths=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.on('request',r=>{
   const url=new URL(r.url())
   if(url.pathname.includes('/stages/'))paths.push(url.pathname+'?'+url.searchParams.get('v'))
  })
  page.setDefaultTimeout(15000)
  if(seed)await page.addInitScript(raw=>{
    if(localStorage.getItem('hangul-step.v1')===null)localStorage.setItem('hangul-step.v1',raw)
    localStorage.setItem('hangul-step.ja','off')
  },JSON.stringify(seed))
  if(setup)await setup(page)
  const go=hash=>page.evaluate(h=>{location.hash=h},hash)
  const on=(i,mode)=>page.waitForFunction(([k,m])=>current?.i===k&&(!m||current.mode===m),[i,mode])
  const stored=()=>page.evaluate(()=>localStorage.getItem('hangul-step.v1'))
  const fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&
   [...main.querySelectorAll('button,a,summary')].every(n=>n.getBoundingClientRect().right<=innerWidth))
  return {page,go,on,paths,stored,fit}
 }
 const size=page=>page.evaluate(()=>performance.getEntriesByType('navigation')[0].decodedBodySize)
 if(old){
  const {page}=await open(320)
  await page.goto(base+'../old/')
  assert.equal(await size(page),old.length)
  console.log('Chromium navigation body before split: '+old.length+' bytes')
  await page.close()
 }
 const a=/^\/hangul-step\/stages\/stage-0a\.json\?[0-9a-f]{16}$/
 const b=/^\/hangul-step\/stages\/stage-0b\.json\?[0-9a-f]{16}$/
 for(const width of [320,390,1280]){
  const {page,paths,go,on,stored,fit}=await open(width)
  await page.goto(base)
  assert.equal(await size(page),html.length)
  assert.equal(await page.locator('details.book-stage').count(),2)
  assert.equal(await page.locator('details.book-stage[open]').count(),1)
  assert.equal(await page.locator('details.unit').count(),31)
  assert(await fit())
  await go('learn/76')
  await page.waitForFunction(()=>location.hash==='#learn/76'&&!!document.querySelector('.hero')&&!current)
  await go('path')
  await page.locator('.stage').first().waitFor()
  assert.equal(await page.locator('.stage a[href^="#learn/"]').count(),0)
  assert.deepEqual(paths,[])
  await go('learn/0')
  await on(0)
  assert(await fit())
  assert.equal(paths.length,1)
  assert.match(paths[0],a)
  await page.locator('[data-act="next"]').click()
  const active=await stored()
  assert.equal(JSON.parse(active).step,1)
  await page.reload()
  await on(0)
  assert.equal(await page.evaluate(()=>current.step),1)
  assert.equal(await stored(),active)
  console.log('OK · '+width+'px · initial page '+html.length+' bytes; no stage requests until lesson 1, reload resumes step')
  await page.close()
 }
 {
  const s=progress()
  s.records[0]={round:0,due:0,dueDate:'2000-01-01'}
  s.records[76]={round:1,due:0,dueDate:'2000-01-01'}
  const {page,paths,go,on,stored}=await open(320,s)
  await page.goto(base+'#review')
  await page.locator('a[href="#mistake/76/2"]').waitFor()
  assert.equal(paths.length,0)
  await page.locator('a[href="#due/76"]').click()
  await on(76,'due')
  assert.equal(await page.evaluate(()=>current.q),4)
  assert.equal(paths.length,1)
  assert.match(paths[0],b)
  await go('mistake/0/2')
  await on(0,'mistake')
  assert.match(paths[1],a)
  await go('mistake/76/2')
  await on(76,'mistake')
  await go('due/0')
  await on(0,'due')
  await go('learn/115')
  await on(115)
  await go('learn/116')
  await page.locator('.hero').waitFor()
  assert.equal(await page.locator('[href="#learn/116"]').count(),0)
  assert.equal(paths.length,2)
  assert.equal(await stored(),JSON.stringify(s))
  console.log('OK · on-demand, cached reviews and mistakes in both directions; future lesson unavailable')
  await page.close()
 }
 for(const staleFailure of [false,true]){
  const {page,paths,go,on,stored}=await open(390,progress())
  let release,started
  const barrier=new Promise(resolve=>{release=resolve})
  const called=new Promise(resolve=>{started=resolve})
  await page.route('**/stage-0a.json*',async r=>{
   started()
   await barrier
   if(staleFailure)await r.fulfill({status:503,body:'retry later'})
   else await r.continue()
  })
  await page.goto(base+'#learn/0')
  await called
  const before=await stored()
  // Join the in-flight request solely to observe its resolution.
  await page.evaluate(()=>{window.settled=false;stageStore.load(1).catch(()=>{}).then(()=>{window.settled=true})})
  await go('learn/76')
  await on(76)
  await page.locator('[data-act="next"]').focus()
  release()
  await page.waitForFunction(()=>window.settled)
  assert.equal(await page.evaluate(()=>current?.i),76)
  assert.equal(await page.evaluate(()=>document.activeElement?.dataset.act),'next')
  assert.equal(await page.locator('main [role="alert"]').count(),0)
  assert.equal(paths.length,2)
  assert.equal(await stored(),before)
  console.log('OK · late '+(staleFailure?'failure':'success')+' cannot replace a newer route or take focus')
  await page.close()
 }
 for(const recovering of [false,true]){
  const seed=progress(77)
  if(recovering)seed.records[76]={round:0,due:0,repair:null,attempted:[]}
  const {page,paths,stored}=await open(320,seed)
  let failed=false
  await page.route('**/stage-0b.json*',r=>{
   if(failed)return r.continue()
   failed=true
   return recovering?r.fulfill({status:200,body:'<html>not a packet</html>'}):r.fulfill({status:404,body:''})
  })
  await page.goto(base+(recovering?'#review':'#learn/76'))
  await page.locator('main [role="alert"]').waitFor()
  assert.equal(await stored(),JSON.stringify(seed))
  await page.locator('[data-act="retry-stage"]').click()
  if(recovering){
   const extra=page.locator('a[href^="#extra/76/"]')
   await extra.waitFor()
   await extra.click()
   await page.waitForFunction(()=>current?.mode==='extra'&&current.i===76)
  }else await page.locator('.board').waitFor()
  assert.equal(await stored(),JSON.stringify(seed))
  assert.equal(paths.length,2)
  assert(paths.every(p=>b.test(p)))
  console.log('OK · '+(recovering?'bad packet on repair restore':'HTTP 404 on deep link')+' retried; v1 intact')
  await page.close()
 }
 {
  const seed=progress(76)
  seed.records[0]={round:0,due:Date.UTC(2026,11,14,14)}
  const {page,stored,paths}=await open(390,seed)
  await page.route('**/stage-0b.json*',r=>r.abort(),{times:1})
  await page.goto(base+'#learn/76')
  await page.locator('main [role="alert"]').waitFor()
  assert.equal(await stored(),JSON.stringify(seed))
  await page.locator('[data-act=retry-stage]').click()
  await page.locator('.board').waitFor()
  const migrated=JSON.parse(await stored())
  assert.equal(migrated.records[0].dueDate,await page.evaluate(()=>localDay(Date.UTC(2026,11,14,14))))
  assert.equal(migrated.step,1)
  assert(paths.every(p=>b.test(p)))
  await page.reload()
  await page.locator('.board').waitFor()
  assert.equal(await stored(),JSON.stringify(migrated))
  await page.close()
  console.log('OK · one-time legacy local-day migration deferred until its first successful route')
 }
 {
  const {page,on}=await open(390)
  await page.addInitScript(()=>{
   window.deniedWrites=0
   Storage.prototype.getItem=()=>{throw new Error('denied')}
   Storage.prototype.setItem=()=>{window.deniedWrites++}
  })
  await page.goto(base+'#learn/0')
  await on(0)
  await page.locator('[data-act=next]').click()
  assert.equal(await page.evaluate(()=>window.deniedWrites),0)
  assert.match(await page.locator('#notice').innerText(),/无法保存/)
  await page.close()
 }
 {
  const raw=progress(117)
  const {page,paths,stored}=await open(320,raw)
  await page.goto(base)
  await page.locator('main [role=alert]').waitFor()
  assert.equal(await stored(),JSON.stringify(raw))
  assert.deepEqual(paths,[])
  await page.close()
 }
 {
  const raw=progress(78)
  const {page,paths,stored,fit}=await open(320,raw)
  await page.goto(new URL('../index.html#learn/0',import.meta.url).href)
  assert.equal(await page.locator('main code').count(),2)
  assert(await fit())
  assert.equal(await stored(),JSON.stringify(raw))
  assert.deepEqual(paths,[])
  await page.close()
 }
 assert.deepEqual(errors,[])
 console.log('OK · newer save and direct local file detection never overwrite progress')
}finally{
 await browser?.close()
 server.close()
}
