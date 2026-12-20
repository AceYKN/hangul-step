import assert from 'node:assert/strict'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const release=publishedCurriculumFiles()
const lessons=JSON.parse(release.packet).lessons
const base='http://127.0.0.1:7422/hangul-step/'
const key='hangul-step.curriculum.v1'
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 const scenarios=[[0,320],[lessons.length-1,390],[Math.floor(lessons.length/2),1280]]
 const writingIndex=lessons.findIndex(l=>l.lessonNo===204&&l.production.targetId==='coherent-diary-timeline')
 if(writingIndex>=0)scenarios.push([writingIndex,390])
 const clinicIndex=lessons.findIndex(l=>l.lessonNo===173&&l.production.targetId==='future-plan')
 if(clinicIndex>=0&&!scenarios.some(([index])=>index===clinicIndex))scenarios.push([clinicIndex,390])
 for(const [index,width] of scenarios){
 const l=lessons[index],n=l.lessonNo
 const p=await b.newPage({viewport:{width,height:780},timezoneId:'Asia/Taipei',reducedMotion:'reduce'})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
 await p.route('**/*',r=>{
  const url=r.request().url().split('?')[0]
  const file=url.slice(base.length)||'index.html'
  if(url.startsWith(base)&&Object.hasOwn(release.files,file))return r.fulfill({body:release.files[file],contentType:file.endsWith('.json')?'application/json':'text/html; charset=utf-8'})
  return r.fulfill({status:404})
 })
 const date=day=>p.clock.setFixedTime(new Date(Date.parse('2026-12-27T23:58:00+08:00')+day*86400000))
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 const target=async()=>Object.values((await read()).srs[n].retrieval.targets).find(t=>t.skill==='write'&&t.pointId===(l.production.targetId??'p1'))
 const go=async()=>{await p.goto(base+'#lesson/'+n);await p.locator('.cur-classroom h1').waitFor()}
 const enter=async(miss)=>{
   await go()
   for(const [i,c] of l.checks.entries()){
    const row=p.locator('[data-ex-idx="'+i+'"] [data-cur-choice]')
    const labels=await row.allTextContents(),a=c.choices.find(o=>o.correct).text
    assert.equal(labels.filter(x=>x===a).length,1)
    await row.nth(labels.indexOf(a)).click()
   }
   if(miss){
    await p.locator('[data-cur-input]').fill('틀려요.')
    await p.locator('[data-cur-submit]').click()
    await p.locator('[data-cur-hint]').click()
   }
   await p.locator('[data-cur-input]').fill(l.production.accepted[0])
   await p.locator('[data-cur-submit]').click()
   await p.locator('.cur-complete').waitFor()
 }
 const verify=async t=>{
   await p.locator('[data-review-id="'+t.id+'"]').waitFor()
   const raw=await p.locator('main').innerHTML()
   for(const w of [...l.revisit,...l.repairVariants])for(const a of w.accepted)assert(!raw.includes(a),'premature model '+n+':'+t.id)
   assert.equal(await p.locator('.cur-core,.cur-vocab,.cur-examples').count(),0)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 const submit=async a=>{
   await p.locator('#cur-review-answer').fill(a)
   await p.locator('[data-review-check]').click()
 }
 await date(0)
 let oldMixed=null
 const oldKey='l1-future-wish-clinic:p1:write:1'
 if(index===clinicIndex){
  await go()
  oldMixed=await p.evaluate(({key,oldKey,lessonId,title})=>{
   const R=window.HangulRetrieval
   let retrieval=R.createRetrievalState()
   for(const [taskId,day] of [['p1','2026-10-01'],['d1','2026-10-02'],['d4','2026-10-05'],['d11','2026-10-12']]){
    retrieval=R.recordAttempt(retrieval,{lessonId,pointId:'p1',skill:'write',edition:1,day,zone:'Asia/Taipei',taskId,correct:true}).state
   }
   const day= retrieval.targets[oldKey].dueDate
   localStorage.setItem(key,JSON.stringify({version:1,completed:{},srs:{173:{title,dueDate:day,round:3,retrieval}},speakLogs:{},writingDrafts:{}}))
   return retrieval.targets[oldKey]
  },{key,oldKey,lessonId:l.lessonId,title:l.title})
  await p.goto(base+'#curriculum')
  await p.locator('.cur-hub h1').waitFor({state:'attached'})
  assert.equal(await p.locator('.cur-due [href="#lesson/173/review"]').count(),0,'retired mixed evidence cannot create a ghost due card')
  assert.equal(await target(),undefined)
 }
 await enter(true)
 if(oldMixed)assert.deepEqual((await read()).srs[n].retrieval.targets[oldKey],oldMixed)
 const baseline=(await read()).completed[n]
 assert.equal(baseline.independent,false)
 await p.locator('.cur-complete [href="#lesson/'+n+'/review"]').click()
 await verify(l.repairVariants[0])
 await submit('틀려요.')
 await p.locator('.cur-backstep summary').click()
 assert((await p.locator('.cur-backstep').innerText()).includes(l.steps[l.repairVariants[0].backStep-1].body))
 await submit(l.repairVariants[0].accepted[0])
 await p.locator('[data-review-next]').click()
 await verify(l.repairVariants[1])
 await submit(l.repairVariants[1].accepted.at(-1))
 assert.equal((await target()).transferPassed,false)
 assert.equal((await target()).pendingTransfer,true)
 assert.equal((await target()).round,0)
 const snapshot=await read()
 await date(1)
 await enter(false)
 assert.deepEqual(await read(),snapshot,'regular classroom must not erase prior evidence or take due slots')
 for(const [i,d] of [1,4,11].entries()){
  await date(d)
  await p.goto(base+'#curriculum')
  await p.locator('.cur-due [href="#lesson/'+n+'/review"]').click()
  const t=l.revisit[i]
  await verify(t)
  await submit(t.accepted.at(-1))
  const after=await target()
  assert.equal(after.round,i+1)
  assert.equal(after.history.at(-1).taskId,t.id)
  for(let j=0;j<l.checks.length;j++){
    await p.locator('[data-review-next]').click()
    const id=await p.locator('[data-review-id]').getAttribute('data-review-id')
    const check=l.checks.find(c=>c.id===id)
    const row=p.locator('[data-review-choice]')
    const right=check.choices.find(o=>o.correct).text
    await row.nth((await row.allTextContents()).indexOf(right)).click()
  }
  assert.deepEqual(after,await target())
  assert.equal(await p.locator('[data-review-next]').count(),0)
  assert.deepEqual((await read()).completed[n],baseline)
 }
 if(oldMixed)assert.deepEqual((await read()).srs[n].retrieval.targets[oldKey],oldMixed)
 const archive=JSON.stringify(await read())
 for(const t of [...l.revisit,...l.repairVariants])assert(!archive.includes(t.accepted[0]))
 assert.deepEqual(errors,[])
 console.log('OK',width,'#'+n,'actual lesson: wrong → correct → unseen variant → wrong → next variant; replay cannot consume D1/D4/D11')
 await p.close()
 }
}finally{await b.close()}
