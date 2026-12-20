import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {compileSite} from '../lib/site-build.mjs'
import {curriculumText} from '../lib/curriculum-release.mjs'
import {archiveDirectory,makeStage1Archive} from '../lib/curriculum-archive.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const sha=body=>createHash('sha256').update(body).digest('hex')
const legacy=compileSite()
const immutable=compileSite({curriculumMode:'content-addressed'})
const legacyText=curriculumText(legacy)
assert.deepEqual(immutable.packets,legacy.packets,'no legacy packet bytes changed')
assert.equal(curriculumText(immutable),legacyText)
const prefix='/hangul-step/'
function assetPack(archive){
 const name=Object.keys(archive).find(x=>x.startsWith('manifest.'))
 const manifest=archive[name]
 const stage=JSON.parse(manifest).stages[0]
 return {sha:sha(manifest),catalog:prefix+archiveDirectory+'/'+name,packet:prefix+stage.url.slice(2),
  files:Object.entries(archive).map(([key,text])=>[prefix+archiveDirectory+'/'+key,text])}
}
const first=assetPack(immutable.curriculumArchive)
const firstMarker='createCurriculumPackets("'+first.sha+'",undefined,"content-addressed")'
assert.equal(immutable.html.split(firstMarker).length,2)

const other=JSON.parse(legacy.packets['stage-1.json'])
other.lessons[0].goal='用于本地发布测试的第二份课程包。'
const packet=JSON.stringify(other)+'\n', digest=sha(packet)
const next=assetPack(makeStage1Archive({
 manifest:{...legacy.manifest,published:legacy.manifest.published.map(m=>m.stage!=='stage-1'?m:
  {...m,sha:digest,bytes:Buffer.byteLength(packet),url:'./stages/stage-1.json?v='+digest.slice(0,16)})},
 packets:{...legacy.packets,'stage-1.json':packet}
}))
assert.notEqual(next.sha,first.sha)
const nextHtml=immutable.html.replace(firstMarker,'createCurriculumPackets("'+next.sha+'",undefined,"content-addressed")')
const legacyCatalog=prefix+'curriculum/manifest.json',legacyStage=prefix+'stages/stage-1.json'
const legacyPackets=Object.entries(legacy.packets).map(([name,text])=>[prefix+'stages/'+name,text])
const files=new Map([[legacyCatalog,legacyText],...legacyPackets,...first.files,...next.files])
const seen=[]
let shell=immutable.html, special=null
const server=createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(path===prefix)return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(shell)
 if(path==='/favicon.ico'||path===prefix+'favicon.ico')return res.writeHead(404).end()
 seen.push(req.url)
 if(special&&special(path,res))return
 if(!files.has(path))return res.writeHead(404).end()
 res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(files.get(path))
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port+prefix
const history='hangul-step.curriculum.v1',oldHistory='hangul-step.v1'
const seed={
 [oldHistory]:'{"records":[{"round":3,"due":0}],"mistakes":[],"step":0} \n',
 [history]:JSON.stringify({version:1,completed:{117:{lessonId:'l1-sov-word-order',stage:1,independent:true}},
  srs:{194:{dueDate:'2027-02-02'}},speakLogs:{},writingDrafts:{keep:'기록'}}),
 'hangul-step.ja':'off',
 'hangul-step.capstone-writing.v1':'{"保留":"草稿"}'
}
const errors=[]
async function deadline(p,label,ms=8000){
 let timer
 try{return await Promise.race([p,new Promise((_,reject)=>{
  timer=setTimeout(()=>reject(Error('Timeout: '+label()+'; requests '+JSON.stringify(seen))),ms)
 })])}finally{clearTimeout(timer)}
}
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,timeout:12000})
 const open=async (width,stored=seed)=>{
  const context=await browser.newContext({viewport:{width,height:820}})
  await context.addInitScript(stored=>{
   for(const [key,value] of Object.entries(stored))if(localStorage.getItem(key)===null)localStorage.setItem(key,value)
   window.archiveWrites=[]
   for(const name of ['setItem','removeItem','clear']){
    const old=Storage.prototype[name]
    Storage.prototype[name]=function(...args){window.archiveWrites.push([name,args[0]]);return old.apply(this,args)}
   }
  },stored)
  const page=await context.newPage()
  page.setDefaultTimeout(8000)
  page.on('pageerror',e=>errors.push(e.message))
  return {context,page}
 }
 const unchanged=async page=>{
  const actual=await page.evaluate(keys=>({
   values:Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),writes:window.archiveWrites
  }),Object.keys(seed))
  assert.deepEqual(actual,{values:seed,writes:[]})
 }
 const plan=async page=>{
  await page.locator('.cur-planned h1').waitFor()
  assert.match(await page.locator('.cur-planned h1').innerText(),/尚未开放/)
  assert.equal(await page.locator('.cur-resource-error').count(),0)
 }
 const error=async (page,initialized=true)=>{
  await page.getByRole('heading',{name:'课程暂时打不开'}).waitFor()
  assert(!(await page.locator('main').innerText()).includes('尚未开放试读'))
  assert.equal(await page.locator('.cur-classroom,#cur-q').count(),0)
  if(initialized)await unchanged(page)
 }
 console.log('Checking immutable curriculum routes at 320/390/1280 px')
 for(const width of [320,390,1280]){
  shell=immutable.html
  const {context,page}=await open(width)
  seen.length=0
  await page.goto(base+'#curriculum')
  await page.locator('#cur-q').waitFor()
  assert.match(await page.locator('.cur-hub').innerText(),/90 \/ 550/)
  await page.evaluate(()=>{location.hash='#lesson/117'})
  await page.locator('.cur-classroom').waitFor()
  assert.deepEqual(seen,[first.catalog,first.packet])
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.evaluate(()=>{location.hash='#lesson/207'})
  await plan(page)
  assert.deepEqual(seen,[first.catalog,first.packet],'closed lesson does not fetch a Stage 2 packet')
  await unchanged(page)
  await context.close()
 }
 console.log('Checking legacy routing and first-run storage behavior')
 // Old legacy aliases remain independently usable, never an immutable fallback.
 {
  shell=legacy.html
  const {context,page}=await open(390)
  seen.length=0
  await page.goto(base+'#lesson/117')
  await page.locator('.cur-classroom').waitFor()
  assert.deepEqual(seen,[legacyCatalog,legacyStage+'?v='+JSON.parse(legacyText).stages[0].sha.slice(0,16)])
  await unchanged(page)
  await context.close()
 }
 // The pre-existing v1 bootstrap creates an empty record once if absent.
 // A failed curriculum fetch never adds a write to initialized learner data.
 {
  const virgin={...seed}
  delete virgin[oldHistory]
  for(const [html,path] of [[legacy.html,legacyCatalog],[immutable.html,first.catalog]]){
   shell=html
   const {context,page}=await open(390,virgin)
   special=(candidate,res)=>{if(candidate!==path)return false;res.writeHead(404).end();return true}
   await page.goto(base+'#curriculum')
   await error(page,false)
   const actual=await page.evaluate(key=>({value:localStorage.getItem(key),writes:window.archiveWrites}),oldHistory)
   assert.deepEqual(actual,{value:'{"records":[],"mistakes":[],"step":0}',writes:[['setItem',oldHistory]]})
   const kept=await page.evaluate(keys=>Object.fromEntries(keys.map(key=>[key,localStorage.getItem(key)])),Object.keys(virgin))
   assert.deepEqual(kept,virgin)
   special=null
   await context.close()
  }
 }
 console.log('Checking missing and corrupt resources, redirects and explicit reload')
 // A missing pinned catalogue is not zero released lessons. Reload is explicit.
 {
  shell=immutable.html
  const {context,page}=await open(320)
  const old=files.get(first.catalog)
  files.delete(first.catalog)
  seen.length=0
  await page.goto(base+'#curriculum')
  await error(page)
  assert.deepEqual(seen,[first.catalog])
  files.set(first.catalog,old)
  assert.equal(await page.locator('.cur-resource-error').count(),1,'no hidden retry')
  await Promise.all([page.waitForEvent('framenavigated'),page.getByRole('button',{name:'刷新当前页面'}).click()])
  await page.locator('#cur-q').waitFor()
  assert.equal(page.url(),base+'#curriculum')
  assert.deepEqual(seen,[first.catalog,first.catalog])
  await unchanged(page)
  await context.close()
 }
 for(const kind of ['missing','wrong-digest','redirect']){
  shell=immutable.html
  const {context,page}=await open(390)
  const old=files.get(first.packet)
  const wrong=Buffer.from(old)
  wrong[wrong.length-1]^=1
  special=(path,res)=>{
   if(path!==first.packet)return false
   if(kind==='missing')res.writeHead(404).end()
   else if(kind==='wrong-digest')res.writeHead(200,{'Content-Type':'application/json'}).end(wrong)
   else res.writeHead(302,{Location:legacyStage}).end()
   return true
  }
  seen.length=0
  await page.goto(base+'#lesson/117')
  await error(page)
  assert.deepEqual(seen,[first.catalog,first.packet])
  special=null
  await context.close()
 }
 console.log('Checking retained, warm and expired shells')
 // An old loaded shell without warm packet data survives a later switch while
 // both pinned files are retained; a genuinely expired unopened one fails closed.
 {
  shell=immutable.html
  const kept=await open(390),expired=await open(390)
  await kept.page.goto(base+'#home')
  await expired.page.goto(base+'#home')
  shell=nextHtml
  const fresh=await open(390)
  seen.length=0
  await fresh.page.goto(base+'#lesson/117')
  await fresh.page.getByText(other.lessons[0].goal,{exact:true}).waitFor()
  await kept.page.evaluate(()=>{location.hash='#lesson/117'})
  await kept.page.locator('.cur-classroom').waitFor()
  assert.deepEqual(seen,[next.catalog,next.packet,first.catalog,first.packet])
  files.delete(first.catalog)
  files.delete(first.packet)
  await expired.page.evaluate(()=>{location.hash='#lesson/117'})
  await error(expired.page)
  assert.deepEqual(seen,[next.catalog,next.packet,first.catalog,first.packet,first.catalog])
  await kept.page.evaluate(()=>{location.hash='#lesson/118'})
  await kept.page.getByText('第 118 / 666 课',{exact:true}).waitFor()
  assert.deepEqual(seen,[next.catalog,next.packet,first.catalog,first.packet,first.catalog],'verified in-session copy remains usable')
  await unchanged(fresh.page)
  await unchanged(kept.page)
  for(const [path,text] of first.files)files.set(path,text)
  for(const context of [fresh.context,kept.context,expired.context])await context.close()
 }
 console.log('Checking a delayed resource failure during navigation')
 // An earlier failure must not repaint a newer hash route.
 {
  shell=immutable.html
  const {context,page}=await open(390)
  await page.addInitScript(expected=>{
   const nativeFetch=window.fetch
   window.lateCurriculumFetch=[]
   window.fetch=function(...args){
    const fetching=nativeFetch.apply(this,args)
    if(typeof args[0]==='string'&&new URL(args[0],location.href).pathname===expected)
     fetching.then(r=>window.lateCurriculumFetch.push({status:r.status}),
      error=>window.lateCurriculumFetch.push({error:error.name}))
    return fetching
   }
  },first.catalog)
  let releaseOld, startOld, finishOld
  const started=new Promise(resolve=>{startOld=resolve})
  const serverOutcome=new Promise(resolve=>{finishOld=resolve})
  special=(path,res)=>{
   if(path!==first.catalog||releaseOld)return false
   res.once('finish',()=>finishOld('finished'))
   res.once('close',()=>{if(!res.writableFinished)finishOld('closed before response finished')})
   releaseOld=()=>{if(!res.destroyed)res.writeHead(404).end()}
   startOld()
   return true
  }
  seen.length=0
  await page.goto(base+'#curriculum',{waitUntil:'domcontentloaded'})
  await deadline(started,()=> 'old catalogue request did not reach the server')
  await page.evaluate(()=>{location.hash='#home'})
  await page.locator('.hero h1').waitFor()
  await page.evaluate(()=>{
   window.staleCurriculumPaint=false
   new MutationObserver(records=>{
    if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&
       (n.matches('.cur-resource-error')||n.querySelector('.cur-resource-error')))))
     window.staleCurriculumPaint=true
   }).observe(document.querySelector('main'),{subtree:true,childList:true})
  })
  releaseOld()
  assert.equal(await deadline(serverOutcome,()=> 'old response did not finish on the server'),'finished')
  await page.waitForFunction(()=>window.lateCurriculumFetch.length>0,undefined,{polling:25})
  // The fetch observer returns the original Promise. Give the awaiting route
  // continuations one task turn, then check both transient paint and the DOM.
  const outcome=await deadline(page.evaluate(()=>new Promise(resolve=>setTimeout(()=>resolve({
   fetches:window.lateCurriculumFetch,paint:window.staleCurriculumPaint
  }),0))),()=> 'old response did not settle in the browser')
  assert.deepEqual(outcome,{fetches:[{status:404}],paint:false})
  assert.deepEqual(seen,[first.catalog])
  await page.locator('.hero h1').waitFor()
  assert.equal(await page.locator('.cur-resource-error').count(),0)
  special=null
  await unchanged(page)
  await context.close()
 }
 assert.deepEqual(errors,[])
 console.log('OK · immutable subpath, legacy compatibility, retained/expired shells, explicit reload, fail-closed errors and preserved progress')
}finally{
 const stopped=new Promise(resolve=>server.close(resolve))
 server.closeAllConnections()
 try{await deadline(stopped,()=> 'local fixture server shutdown')}
 finally{await deadline(browser?.close()??Promise.resolve(),()=> 'browser shutdown')}
}
