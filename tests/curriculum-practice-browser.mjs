// No production files are changed. A synthetic packet is pinned to a
// temporary in-memory catalogue and served on loopback for browser tests.
import assert from 'node:assert/strict'
import {readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
import {createHash} from 'node:crypto'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {projectCurriculum} from '../lib/curriculum-release.mjs'
import {validExample} from './fixtures/stage-v2-sample.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const sha=b=>createHash('sha256').update(b).digest('hex')
const key='hangul-step.curriculum.v1'
function synthetic(){
 return Array.from({length:5},(_,i)=>{
  const l=structuredClone(validExample)
  l.lessonId='test-practice-'+i
  l.lessonNo+=i
  const extra=i===0?[1,2,5]:i===4?[1,2]:[]
  const count=2+extra.length
  while(l.repairVariants.length<count){
   const id='v'+(l.repairVariants.length+1)
   l.repairVariants.push({...l.repairVariants[0],id,prompt:'测试不同任务 '+id,accepted:['카메라가 있어요.']})
  }
  for(const t of [l.production,...l.revisit,...l.repairVariants]){
   const spaced=t.id.startsWith('d'),variant=t.id.startsWith('v')
   const other=variant&&extra.includes(Number(t.id.slice(1)))
   Object.assign(t,{tier:spaced?'spaced':'transfer',targetId:other?'alt-'+(i===4?1:t.id):'main',
    allowHintBeforeFirst:spaced,changeType:spaced?'none':'condition',modality:'scene-'+t.id})
   if(variant)t.use=other?'independent-challenge':'same-target-repair'
   t.accepted=t.accepted.map(a=>'가나다라마'[i]+(variant?'사아자차카'[Number(t.id.slice(1))-1]:'')+a)
  }
  const words=[['v1','v1','v5','v2'],[],['v2'],['v1'],['v1','v2','v3']][i]
  l.vocabLedger=words.map(firstRequired=>({firstRequired,role:'productive',needsExposure:true}))
  return l
 })
}
export async function runReview(lessons,setup=async()=>{}){
 const body=JSON.stringify({schema:2,stage:'stage-1',first:117,last:121,lessons})+'\n'
 const url='./stages/stage-1.json?v='+sha(body).slice(0,16)
 const meta={stage:'stage-1',first:117,last:121,sha:sha(body),bytes:Buffer.byteLength(body),url}
 const text=JSON.stringify(projectCurriculum({manifest:{schema:2,published:[meta]},packets:{'stage-1.json':body}}))
 const html=readFileSync('index.html','utf8')
 const prod=readFileSync('curriculum/manifest.json','utf8')
 assert.equal(html.split('createCurriculumPackets("'+sha(prod)+'")').length,2)
 const pageHtml=html.replace(sha(prod),sha(text))
 const server=createServer((req,res)=>{
  const path=req.url.slice('/hangul-step/'.length)
  const content=path===''?pageHtml:path==='curriculum/manifest.json'?text:path===url.slice(2)?body:null
  if(!content)return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':path?'application/json':'text/html; charset=utf-8'}).end(content)
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
 let browser
 const errors=[]
 try{
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
  for(const width of [320,390,1280]){
   const ctx=await browser.newContext({viewport:{width,height:800},timezoneId:'Asia/Taipei'})
   const page=await ctx.newPage()
   page.setDefaultTimeout(4000)
   page.on('pageerror',e=>errors.push(e.message))
   await setup(page)
   const [l]=lessons
   const day=async d=>page.clock.setFixedTime(new Date(Date.parse('2026-12-28T23:59:44+08:00')+d*86400000))
   const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
   const target=async(q,point=q.production.targetId)=>Object.values((await read()).srs[q.lessonNo].retrieval.targets).find(t=>t.skill==='write'&&t.pointId===point)
   const open=async(q,suffix='')=>{await page.goto(base+'#lesson/'+q.lessonNo+suffix);await page.locator('.cur-classroom h1').waitFor()}
   const submit=async input=>{
    await page.locator('#cur-review-answer').fill(input)
    await page.locator('[data-review-check]').click()
   }
   const main=async q=>{
    await open(q)
    for(const [i,c] of q.checks.entries()){
     const right=c.choices.find(o=>o.correct)
     const buttons=page.locator('[data-ex-idx="'+i+'"] [data-cur-choice]')
     const labels=await buttons.allTextContents()
     assert.equal(labels.filter(x=>x===right.text).length,1)
     await buttons.nth(labels.indexOf(right.text)).click()
    }
    await page.locator('[data-cur-input]').fill(q.production.accepted[0])
    await page.locator('[data-cur-submit]').click()
    await page.locator('.cur-complete').waitFor()
   }
   const verify=async(q,id)=>{
    await page.locator('[data-review-id="'+id+'"]').waitFor()
    const initial=await page.locator('main').innerHTML()
    for(const t of [...q.revisit,...q.repairVariants])for(const a of t.accepted)
     assert(!initial.includes(a),'unseen answer rendered before grading: '+q.lessonNo+':'+id)
    assert.equal(await page.locator('.cur-core,.cur-vocab,.cur-examples').count(),0)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow')
   }
   const due=async(q,id)=>{
    await page.goto(base+'#curriculum')
    await page.locator('.cur-due [href="#lesson/'+q.lessonNo+'/review"]').click()
    await verify(q,id)
   }
   await day(0)
   await open(l,'/v1')
   assert.equal(await page.locator('[data-review-id]').count(),0)
   let independent=0,opportunity=0
   for(const q of lessons){
    await main(q)
    const expected=q.repairVariants.filter(e=>e.use==='independent-challenge'||q.vocabLedger.some(v=>v.needsExposure&&v.firstRequired===e.id))
    assert.equal(await page.locator('[data-cur-extra]').count(),expected.length)
    assert.equal((await read()).completed[q.lessonNo].independent,true)
    for(const t of expected){
     const before=await target(q)
     await page.locator('[data-cur-extra="'+t.id+'"]').click()
     await verify(q,t.id)
     assert.equal(await page.locator('[data-review-help]').count(),0)
     await submit(t.accepted.at(-1))
     const row=(await target(q,t.targetId)).history.at(-1)
     assert.equal(row.taskId,t.id)
     assert.equal(row.modality,t.modality)
     assert.equal(row.queueMode,'extra')
     if(t.use==='independent-challenge'){
      assert.deepEqual(await target(q),before,'different goal changed the main target')
      independent++
     }else{
      const after=await target(q)
      assert.equal(after.round,before.round)
      assert.equal(after.dueDate,before.dueDate)
      opportunity++
     }
     await open(q)
     assert.equal(await page.locator('[data-cur-extra="'+t.id+'"]').count(),0)
    }
   }
   assert.equal(independent,5)
   assert.equal(opportunity,3)
   // A replay at the original lesson URL cannot consume a delayed slot.
   const saved=await read()
   await day(1)
   await open(l)
   await page.locator('[data-cur-input]').fill(l.production.accepted[0])
   await page.locator('[data-cur-submit]').click()
   assert.deepEqual(await target(l),Object.values(saved.srs[117].retrieval.targets).find(t=>t.skill==='write'&&t.pointId===l.production.targetId))
   for(const [i,n]of [1,4,11].entries()){
    await day(n)
    for(const q of lessons){
     const id='d'+n
     await due(q,id)
     const ex=q.revisit[i]
     await submit(ex.accepted.at(-1))
     const t=await target(q),row=t.history.at(-1)
     assert.equal(row.taskId,id)
     assert.equal(row.modality,ex.modality)
     assert.equal(row.category,'retention')
     assert.equal(row.zone,'Asia/Taipei')
     assert.equal(t.round,i+1)
     assert.equal(t.dueDate,['2027-01-01','2027-01-08','2027-02-07'][i])
     // Every remaining due row is strictly its own skill and target.
     for(let k=0;k<10&&await page.locator('[data-review-next]').count();k++){
      await page.locator('[data-review-next]').click()
      const name=await page.locator('[data-review-id]').getAttribute('data-review-id')
      if(name.startsWith('c')){
       const c=q.checks.find(x=>x.id===name)
       await page.locator('[data-review-choice="'+c.choices.findIndex(o=>o.correct)+'"]').click()
      }else{
       const alt=q.repairVariants.find(x=>x.id===name)
       assert.equal(alt.use,'independent-challenge')
       await submit(alt.accepted[0])
      }
     }
     assert.deepEqual(await target(q),t)
     assert.equal((await read()).srs[q.lessonNo].dueDate,t.dueDate)
    }
   }
   const restore=async()=>{await page.evaluate(({k,v})=>localStorage.setItem(k,JSON.stringify(v)),{k:key,v:saved});await day(1);await due(l,'d1')}
   await restore()
   const before=await target(l)
   await page.locator('#cur-review-answer').fill('ㄱ')
   await page.locator('[data-review-check]').click()
   assert.deepEqual(await target(l),before)
   await page.locator('[data-review-help]').click()
   await page.reload()
   await verify(l,'d1')
   assert.equal(await page.locator('[data-review-help]').count(),0)
   await submit(l.revisit[0].accepted[0])
   const guided=await target(l)
   assert.equal(guided.history.at(-1).category,'guided')
   assert.equal(guided.round,0)
   assert.equal(guided.consecutiveMisses,0)
   assert.equal(guided.dueDate,'2026-12-30')
   await restore()
   const other=await ctx.newPage()
   await other.clock.setFixedTime(new Date('2026-12-29T23:59:44+08:00'))
   await other.goto(base+'#lesson/117/review')
   await other.locator('#cur-review-answer').waitFor()
   await submit('오답.')
   const miss=await target(l)
   await other.locator('#cur-review-answer').fill(l.revisit[0].accepted[0])
   await other.locator('[data-review-check]').click()
   assert.match(await other.locator('[role=alert]').innerText(),/没有保存/)
   assert.deepEqual(await target(l),miss)
   await other.close()
   await page.reload()
   await verify(l,'d1')
   await submit(l.revisit[0].accepted[0])
   assert.deepEqual((await target(l)).history.slice(-2).map(x=>x.category),['miss','correction'])
   const variants=l.repairVariants.filter(t=>t.use==='same-target-repair')
   for(const v of variants){
    await page.locator('[data-review-next]').click()
    await verify(l,v.id)
    await submit('오답.')
    await submit(v.accepted[0])
   }
   const pending=await target(l)
   assert.equal(pending.round,0)
   assert.equal(pending.consecutiveMisses,1)
   assert.equal(pending.pendingTransfer,true)
   assert.equal(pending.dueDate,'2026-12-30')
   await open(l)
   assert.match(await page.locator('.cur-complete').innerText(),/旧题巩固，迁移待测/)
   await day(2)
   await due(l,'d1')
   await submit(l.revisit[0].accepted[0])
   assert.equal((await target(l)).round,1)
   assert.equal((await target(l)).pendingTransfer,true)
   for(const q of lessons)for(const t of [q.production,...q.revisit,...q.repairVariants])
    assert(!JSON.stringify(await read()).includes(t.accepted[0]))
   assert.deepEqual(errors,[])
   await ctx.close()
   console.log('OK',width,'15 due / 5 distinct + 3 optional / first help + CAS / matched repair + pool exhaustion')
  }
 }finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await runReview(synthetic())
