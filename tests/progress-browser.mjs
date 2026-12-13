// Exercises the published storage bridge against the real v1 app in a fresh
// browser context. Do not open or alter a learner's actual browser profile.
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {serveStage} from './lib/serve-stage.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const html=readFileSync('index.html')
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 if(req.url==='/hangul-step/')res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
 else res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
const errors=[],requests=[]
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const context=await browser.newContext({viewport:{width:320,height:780},timezoneId:'Asia/Taipei'})
 await context.route('**/*',route=>{
  const url=route.request().url()
  if(!url.startsWith(base)){requests.push(url);return route.abort()}
  return route.continue()
 })
 const page=async()=>{
  const tab=await context.newPage()
  tab.on('pageerror',error=>errors.push(error.message))
  await tab.goto(base)
  await tab.evaluate(()=>{
   window.vault=createProgressVault({catalogue:book.manifest.lessons,storage:localStorage,ensure:book.load})
  })
  return tab
 }
 const a=await page()
 // Exercise actual next-step save, not a hand-made initial seed.
 await a.evaluate(()=>{location.hash='learn/0'})
 await a.locator('[data-act="next"]').click()
 const legacy=await a.evaluate(()=>localStorage.getItem('hangul-step.v1'))
 assert.equal(JSON.parse(legacy).step,1)
 const b=await page()
 const preview=async tab=>tab.evaluate(async()=>{
  const v=window.vault,current=await v.open()
  const file=await v.backup(current)
  window.pending=await v.inspect(current,file)
  return {source:current.source,canUndo:current.canUndo,step:pending.after.step,
   writes:localStorage.getItem('hangul-step.v2'),locks:Boolean(navigator.locks)}
 })
 const left=await preview(a),right=await preview(b)
 assert.deepEqual(left,right)
 assert.equal(left.step,1)
 assert.equal(left.source,'v1')
 assert.equal(left.writes,null)
 assert(left.locks)
 const commit=tab=>tab.evaluate(async()=>{
  try{const saved=await vault.confirm(pending);return saved.revision}
  catch(error){return error.message}
 })
 const results=await Promise.all([commit(a),commit(b)])
 assert.equal(results.filter(x=>x===1).length,1)
 assert.equal(results.filter(x=>typeof x==='string'&&x.includes('另一页')).length,1)
 assert.equal(await a.evaluate(()=>localStorage.getItem('hangul-step.v1')),legacy)
 const c=await page()
 const actual=await c.evaluate(async()=>{
  const restored=await vault.open(),previous=vault.rollback(restored)
  const value=await vault.confirm(previous)
  const raw=localStorage.getItem('hangul-step.v2')
  const file=JSON.parse(await vault.backup(value))
  file.data.step=5
  let refused=false
  try{await vault.inspect(value,JSON.stringify(file))}catch{refused=true}
  return {revision:value.revision,step:(await vault.project(value)).step,refused,
   unchanged:raw===localStorage.getItem('hangul-step.v2'),legacy:localStorage.getItem('hangul-step.v1')}
 })
 assert.deepEqual(actual,{revision:2,step:1,refused:true,unchanged:true,legacy})
 // Replay an actual correction chain with stage-B jamo on the old engine.
 const original=await c.evaluate(async()=>{
  await book.load(76)
  const value=emptyState(),date=Date.parse('2026-12-12T19:30:00')
  for(let i=0;i<77;i++)finish(value,i,date)
  recordReview(value,76,false,date+86400000)
  value.mistakes.push('76:3')
  correctReview(value,76,3)
  recordExtra(value,76,nextExtra(value,76),false,date+86400000)
  value.mistakes.push('76:6')
  const text=JSON.stringify(value)
  const preview=await vault.inspect(await vault.open(),text)
  const after=await vault.confirm(preview)
  return {store:JSON.parse(text),file:await vault.backup(after)}
 })
 assert(!/[ㄱ-ㅣ가-힣]/u.test(original.file))
 const d=await page()
 // The real application now projects restored archives during boot. It must
 // already have loaded exactly the needed stage and not the other stage.
 await d.waitForFunction(()=>restored&&book.ready(76))
 const projected=await d.evaluate(async()=>{
  const s=await vault.open()
  const before=[book.ready(0),book.ready(76)]
  const state=await vault.project(s)
  return {state,before,after:[book.ready(0),book.ready(76)]}
 })
 assert.deepEqual(projected.before,[false,true])
 assert.deepEqual(projected.after,[false,true])
 assert.deepEqual(projected.state,original.store)
 assert.equal(await d.evaluate(()=>localStorage.getItem('hangul-step.v1')),legacy)
 // Exercise Chromium's actual per-origin quota inside this disposable
 // context. Find the largest remaining allocation, then require growth.
 const quota=await d.evaluate(async()=>{
  const view=await vault.open()
  const before=localStorage.getItem('hangul-step.v2'),old=localStorage.getItem('hangul-step.v1')
  const ticket=await vault.inspect(view,await vault.backup(view))
  const filler='quota-fixture'
  try{
   let low=0,high=8*1024*1024
   while(low+1<high){
    const size=Math.floor((low+high)/2)
    try{localStorage.setItem(filler,'q'.repeat(size));low=size}
    catch(error){if(error.name!=='QuotaExceededError')throw error;high=size}
   }
   try{await vault.confirm(ticket)}catch(error){
    return {refused:error.message.includes('空间不足'),v1:old===localStorage.getItem('hangul-step.v1'),
     v2:before===localStorage.getItem('hangul-step.v2')}
   }
  }finally{localStorage.removeItem(filler)}
 })
 assert.deepEqual(quota,{refused:true,v1:true,v2:true})
 assert.deepEqual(errors,[])
 assert.deepEqual(requests,[])
 console.log('OK · Chromium /hangul-step/ 320px · v1 actual next-step + stage-B repair · 2-tab Web Locks · real quota rejection, rollback & rejected corruption · no external request')
}finally{
 await browser?.close()
 server.closeAllConnections()
 server.close()
}
