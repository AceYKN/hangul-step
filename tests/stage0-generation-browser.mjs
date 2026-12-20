// Real isolated Chromium: two successive Foundation generations, one
// canonical route, and a deliberately frozen, different legacy alias.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {compileSite} from '../lib/site-build.mjs'
import {makeFoundationArchive} from '../lib/stage0-archive.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const legacy=compileSite()
const immutable=compileSite({curriculumMode:'content-addressed',stage0Mode:'content-addressed'})
const prefix='/hangul-step/'
const inline=listing=>JSON.stringify(listing).replaceAll('<','\\u003c')
const sha=body=>createHash('sha256').update(body).digest('hex')
const a='stage-0a',b='stage-0b'
function revision(title){
 const packet=JSON.parse(immutable.packets[a+'.json'])
 packet.lessons[59].course.steps[0][1]=title
 const body=JSON.stringify(packet)+'\n',pin=sha(body)
 const v1Manifest={...immutable.v1Manifest,published:immutable.v1Manifest.published.map(entry=>entry.stage===a?
  {...entry,sha:pin,bytes:Buffer.byteLength(body),url:'./stages/'+a+'.json?v='+pin.slice(0,16)}:entry)}
 const foundation=makeFoundationArchive({v1Manifest,packets:{...immutable.packets,[a+'.json']:body}})
 const marker=inline(immutable.foundation.listing)
 assert.equal(immutable.html.split(marker).length,2,'test repins only the inline Stage 0 descriptors')
 return {
  title,html:immutable.html.replace(marker,()=>inline(foundation.listing)),
  paths:foundation.listing.published.map(p=>prefix+p.url.slice(2)),
  files:Object.fromEntries(Object.entries(foundation.files).map(([name,data])=>[prefix+'curriculum-assets/'+name,data]))
 }
}
const initial=revision('测试读法一'),next=revision('测试读法二')
const legacyA=prefix+legacy.v1Manifest.published[0].url.slice(2)
const legacyTitle=JSON.parse(legacy.packets[a+'.json']).lessons[59].course.steps[0][1]
const stage1=Object.fromEntries(Object.entries(immutable.curriculumArchive).map(([name,body])=>[prefix+'curriculum-assets/'+name,body]))
let html,available={},redirect=''
const server=createServer((req,res)=>{
 if(req.url===prefix)return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}).end(html)
 if(req.url===redirect)return res.writeHead(302,{Location:legacyA}).end()
 const url=req.url
 const alias=/^\/hangul-step\/stages\/(stage-0[ab]\.json)\?v=[a-f0-9]{16}$/.exec(url)
 const data=alias?legacy.packets[alias[1]]:(available[url]??stage1[url])
 if(data===undefined)return res.writeHead(404,{'Cache-Control':'no-store'}).end('')
 res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}).end(data)
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port+prefix
const raw=JSON.stringify({
 records:Array.from({length:78},()=>({round:3,due:0})),mistakes:['0:2','76:2'],step:1
})
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 for(const width of [320,390,1280]){
  html=legacy.html;available={};redirect=''
  const context=await browser.newContext({viewport:{width,height:810},reducedMotion:'reduce',timezoneId:'Asia/Taipei'})
  const errors=[]
  try{
   await context.addInitScript(raw=>{
    if(localStorage.getItem('hangul-step.v1')===null)localStorage.setItem('hangul-step.v1',raw)
    localStorage.setItem('hangul-step.ja','off')
   },raw)
   const open=async()=>{
    const page=await context.newPage(),hits=[]
    page.setDefaultTimeout(6500)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{
     const url=new URL(r.url())
     if(/\/stage-0[ab]\./.test(url.pathname))hits.push(url.pathname+url.search)
    })
    await page.goto(base+'#home')
    await page.locator('.hero').waitFor()
    return {page,hits}
   }
   const route=(holder,hash)=>holder.page.evaluate(hash=>{location.hash=hash},hash)
   const seen=(holder,n)=>holder.page.waitForFunction(i=>current?.i===i,n)
   const title=async(holder,label)=>{
    await seen(holder,59)
    await holder.page.getByText(label,{exact:true}).first().waitFor()
   }
   const saved=holder=>holder.page.evaluate(()=>localStorage.getItem('hangul-step.v1'))
   const old=await open()
   assert.deepEqual(old.hits,[])

   // Warm exactly the two archive files while the old shell still serves.
   available=initial.files
   html=initial.html
   await route(old,'learn/59');await title(old,legacyTitle)
   assert.deepEqual(old.hits,[legacyA],'last legacy shell still asks for the frozen alias')
   assert.equal(await saved(old),raw)

   const warm=await open(),cold=await open()
   await route(warm,'learn/59');await title(warm,initial.title)
   await route(warm,'learn/76');await seen(warm,76)
   assert.deepEqual(warm.hits,initial.paths,'new shell uses only exact generation addresses, both volumes')
   assert.deepEqual(cold.hits,[])

   const redirected=await open()
   redirect=initial.paths[0]
   await route(redirected,'learn/59')
   await redirected.page.getByRole('heading',{name:'暂时打不开课文'}).waitFor()
   assert.deepEqual(redirected.hits,[initial.paths[0]],'same-origin redirect must not fetch the old alias')
   assert.equal(await saved(redirected),raw)
   redirect=''
   await redirected.page.getByRole('button',{name:'重试当前版本'}).click()
   await title(redirected,initial.title)
   assert.deepEqual(redirected.hits,[initial.paths[0],initial.paths[0]])
   await redirected.page.close()

   // Exercise retained previous bytes in a cold tab, not only the warm cache.
   const expiring=await open()
   available={...initial.files,...next.files};html=next.html
   await route(cold,'learn/59');await title(cold,initial.title)
   assert.deepEqual(cold.hits,[initial.paths[0]])
   assert.equal(await saved(cold),raw)
   const latest=await open()
   await route(latest,'learn/59');await title(latest,next.title)
   assert.deepEqual(latest.hits,[next.paths[0]])
   await route(latest,'lesson/207')
   await latest.page.getByText(/尚未开放/).first().waitFor()
   assert.equal(await saved(latest),raw)

   // Simulated explicit retirement: preserved old aliases, no pointer
   // fallback, no write on miss, same-URL retry, then real full reload.
   available=next.files
   await route(warm,'learn/59');await title(warm,initial.title)
   assert.deepEqual(warm.hits,initial.paths,'warm tab uses the already verified in-memory packet')
   await route(expiring,'learn/59')
   await expiring.page.getByRole('heading',{name:'暂时打不开课文'}).waitFor()
   assert.equal(await saved(expiring),raw)
   await expiring.page.getByRole('button',{name:'重试当前版本'}).click()
   await expiring.page.getByRole('heading',{name:'暂时打不开课文'}).waitFor()
   assert.deepEqual(expiring.hits,[initial.paths[0],initial.paths[0]])
   const reloaded=expiring.page.waitForEvent('domcontentloaded')
   await expiring.page.getByRole('button',{name:'刷新到新版教材'}).click()
   await reloaded
   await title(expiring,next.title)
   assert.deepEqual(expiring.hits,[initial.paths[0],initial.paths[0],next.paths[0]])
   assert.equal(await saved(expiring),raw)
   assert.deepEqual(errors,[])
   console.log('OK · '+width+'px · frozen legacy, retained old, expired 404, rejected redirect and real refresh, saved bytes unchanged, #207 closed')
  }finally{await context.close()}
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
