// U1.15 independent browser gate; f1158f2 tests not used as a #206 pass.
// In your checkout save as tests/u1-15-browser-gates.mjs and run after build.
// Only unavailable audio is simulated here; this proves no grade on transport
// failure, not a native audio result.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
import {readFileSync as read} from 'node:fs'
const {chromium}=createRequire(import.meta.url)('playwright')
const sha=s=>createHash('sha256').update(s).digest('hex')
const bundle=read('stages/stage-1.json'),menu=read('curriculum/manifest.json'),html=read('index.html')
const packet=JSON.parse(bundle),manifest=JSON.parse(menu)
const published=manifest.stages.find(x=>x.stage===1),root='https://u115-assessment.invalid/hangul-step/'
assert.equal(packet.last,206,'requires a full built candidate, not a skipped test')
assert.equal(published.sha,sha(bundle))
assert(html.toString().includes('createCurriculumPackets("'+sha(menu)+'")'))
assert(!manifest.index.some(r=>r.no>=207))
assert(!manifest.stages.some(r=>r.stage===2))
const b=packet.lessons.find(l=>l.lessonNo===203).assessmentPractice
assert(b?.sections?.length===2&&!b.officialEvidence)
const readBank=b.sections.find(s=>s.skill==='read'),listenBank=b.sections.find(s=>s.skill==='listen')
const [a,z]=readBank.items
const v1=JSON.stringify({records:Array.from({length:116},()=>({round:3,due:0})),mistakes:['0:2','76:2'],step:3})
const oldSave='hangul-step.v1',curSave='hangul-step.curriculum.v1'
const initialTime=Date.parse('2026-12-27T22:58:00+08:00')
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,390,1280]){
  const p=await browser.newPage({viewport:{width,height:800},timezoneId:'Asia/Taipei',reducedMotion:'reduce'})
  p.setDefaultTimeout(5000)
  const errors=[],requested=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>requested.push(r.url()))
  await p.clock.install({time:new Date(initialTime)})
  await p.addInitScript(({v1,oldSave})=>{
   localStorage.setItem('hangul-step.ja','off')
   if(localStorage.getItem(oldSave)===null)localStorage.setItem(oldSave,v1)
   window.__auditPlayCalls=0
   window.Audio=class {
    constructor(src){this.src=src;this.muted=false;this.volume=1;this.duration=7}
    play(){window.__auditPlayCalls++;return Promise.reject(new Error('offline'))}
    pause(){}
   }
  },{v1,oldSave})
  await p.route('**/*',route=>{
   const u=route.request().url()
   if(u===root)return route.fulfill({body:html,contentType:'text/html; charset=utf-8'})
   if(u===root+'curriculum/manifest.json')return route.fulfill({body:menu,contentType:'application/json'})
   if(u===new URL(published.url,root).href)return route.fulfill({body:bundle,contentType:'application/json'})
   return route.fulfill({status:404})
  })
  const status=async skill=>p.evaluate(skill=>{
   const keys=Object.keys(localStorage).filter(k=>k.startsWith('hangul-step.assessment.v1:')&&k.includes('l1-topik-mini-mock')&&k.endsWith(':'+skill))
   if(!keys.length)return null
   if(keys.length!==1)throw Error('Duplicate independent track archive')
   return JSON.parse(localStorage.getItem(keys[0]))
  },skill)
  const view=p.locator('[data-cur-assessment]')
  const track=s=>view.locator('[data-assessment-track="'+s+'"]')
  const readTrack=track('read'),listenTrack=track('listen')
  const start=s=>s.locator('[data-assess-start]')
  const commit=s=>s.locator('[data-assess-commit]')
  const result=s=>s.locator('[data-assess-summary]')
  const counter=async(s,name)=>Number(await result(s).getAttribute('data-'+name))
  const sameSave=()=>p.evaluate(([k1,k2])=>[localStorage.getItem(k1),localStorage.getItem(k2)],[oldSave,curSave])
  const selectable=async x=>(await x.count())>0&&!(await x.first().isDisabled())
  const hidden=async()=>{
   const shown=await view.evaluate(el=>[el.textContent,...[...el.querySelectorAll('*')].flatMap(t=>t.getAttributeNames().map(k=>t.getAttribute(k)))])
   for(const item of listenBank.items){
    const script=item.audio.script.map(t=>t.text).join(' ')
    for(const text of [script,item.audio.translation,item.why].filter(t=>t.length>=5)){
     assert(!shown.some(x=>x.includes(text)),'early listening material '+item.id+': '+text)
    }
   }
   for(const item of [...readBank.items,...listenBank.items]){
    for(const s of [item.why,item.afterSubmit?.chinesePrompt,...item.distractors].filter(v=>v&&v.length>=5))
     assert(!shown.some(x=>x.includes(s)),'early after-submit coaching '+item.id+': '+s)
   }
   assert.equal(await view.locator('[data-assess-review-list]').count(),0)
   assert.equal(await view.locator('[data-assess-transcript]').count(),0)
  }
  const choose=async(t,lesson,index)=>{
   const label=lesson.options[index].label
   assert((await t.innerText()).includes(label),'original choice visible: '+label)
   const control=t.locator('[data-assess-choice="'+index+'"]')
   if(await control.getAttribute('type')==='radio')await control.check()
   else await control.press('Enter')
  }
  await p.goto(root+'#lesson/203')
  await view.waitFor()
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'scroll overflow '+width)
  const boundary=await view.innerText()
  assert.match(boundary,/不是官方考试/u)
  assert.match(boundary,/页面呈现不是官方试卷界面的复制/u)
  assert.match(await listenTrack.locator('[data-assess-mode] option[value="timed-practice"]').innerText(),/12 分钟/u)
  assert.match(await readTrack.locator('[data-assess-mode] option[value="timed-practice"]').innerText(),/18 分钟/u)
  assert.match(await listenTrack.locator('[data-assess-mode] option[value="extended"]').innerText(),/18 分钟/u)
  assert.match(await readTrack.locator('[data-assess-mode] option[value="extended"]').innerText(),/27 分钟/u)
  assert.doesNotMatch(boundary,/(?:官方|真题|试卷)\s*(?:PBT|iBT)\s*[：:]?[\s\d]|(?:PBT|iBT)\s*[：:]?\s*(?:12|18)\s*分钟/u)
  const prior=await sameSave()
  await hidden()
  const mode=readTrack.locator('[data-assess-mode]')
  const timed=mode.locator('option[value="timed-practice"]')
  if(await timed.count())await mode.selectOption('timed-practice')
  else await readTrack.locator('[data-assess-mode="timed-practice"]').press('Enter')
  await start(readTrack).press('Enter')
  const began=await status('read')
  assert(began?.phase==='active'&&began.end===null)
  assert.equal(began.deadline-began.startedAt,1080_000)
  await choose(readTrack,a,a.correctIndex)
  await commit(readTrack).press('Enter')
  assert.equal((await status('read')).answers[a.id].status,'answered')
  await hidden()
  assert.equal(await result(readTrack).count(),0)
  if(await readTrack.locator('[data-assess-next]').count())await readTrack.locator('[data-assess-next]').press('Enter')
  await choose(readTrack,z,z.correctIndex)
  assert.equal((await status('read')).answers[z.id].choice,null,'highlight is not committed')
  await p.reload()
  await view.waitFor()
  const pending=await status('read')
  assert.equal(pending.deadline,began.deadline,'refresh must not restart a timed track')
  assert.equal(pending.answers[z.id].choice,null)
  await hidden()
  if(await listenTrack.locator('[data-assess-probe]').count()){
   await listenTrack.locator('[data-assess-probe]').press('Enter')
   await p.waitForFunction(()=>__auditPlayCalls>0)
   await p.waitForFunction(()=>document.querySelector('[data-assessment-track="listen"] [data-assess-status]')?.textContent.includes('听力未测'))
  }
  const listen=await status('listen')
  assert(!listen?.probe)
  assert(!await selectable(commit(listenTrack)))
  assert(!Object.values(listen?.answers??{}).some(x=>x.status==='answered'))
  assert.equal((await status('read')).answers[a.id].choice,a.correctIndex)
  await listenTrack.locator('[data-assess-abandon-listen]').press('Enter')
  await result(listenTrack).waitFor()
  assert.equal(await result(listenTrack).getAttribute('data-ended'),'unavailable')
  assert.equal(await counter(listenTrack,'answered'),0)
  assert.equal(await counter(listenTrack,'unmeasured'),15)
  assert.equal(await result(listenTrack).getAttribute('data-right'),null,'unavailable hearing cannot be scored zero')
  assert.equal(await listenTrack.locator('[data-assess-review-list] [data-review-lesson]').count(),0,'no listening weakness can be inferred from missing sound')
  for(const item of listenBank.items){
   const script=item.audio.script.map(t=>t.text).join(' ')
   assert(!(await listenTrack.innerText()).includes(script),'no transcript on unavailable path')
  }
  await p.clock.fastForward(1081_000)
  await result(readTrack).waitFor()
  const after=await status('read')
  assert.deepEqual([after.phase,after.end,after.deadline],['submitted','timeout',began.deadline])
  assert.equal(Object.values(after.answers).filter(x=>x.status==='answered').length,1)
  assert.equal(await result(readTrack).getAttribute('data-ended'),'timeout')
  assert.deepEqual(await Promise.all(['answered','right','unanswered','skipped','unmeasured'].map(n=>counter(readTrack,n))),[1,1,19,0,0])
  assert.equal(after.answers[z.id]?.choice??null,null)
  assert(!await selectable(commit(readTrack)))
  const report=await result(readTrack).innerText()
  assert.match(report,/未答|到时|用时结束/u)
  assert.doesNotMatch(report,/(?:换算|折算)为\s*TOPIK|\b(?:PBT|iBT)\s*[：:]?\s*\d+\s*分|已达\s*[1２2]\s*级|已解锁/u)
  assert(!Object.values((await status('listen'))?.answers??{}).some(x=>x.status==='answered'))
  await p.reload()
  await result(readTrack).waitFor()
  assert.deepEqual(await status('read'),after)
  assert.equal(await readTrack.locator('[data-assess-review-list] [data-review-lesson]').count(),0,'one correct and nineteen unanswered do not show weaknesses')
  assert.deepEqual(await sameSave(),prior,'assessment must not mutate mastery/legacy state')
  // Separate replay: two committed wrong answers (each cites 199/200/202),
  // one deliberately skipped, an unanswered different type, and an unmeasured
  // listening track. Only the confirmed errors may nominate review lessons.
  await readTrack.locator('[data-assess-restart]').press('Enter')
  await readTrack.locator('[data-assess-mode]').selectOption('untimed')
  await start(readTrack).press('Enter')
  await choose(readTrack,a,(a.correctIndex+1)%4)
  await commit(readTrack).press('Enter')
  await readTrack.locator('[data-assess-next]').press('Enter')
  await choose(readTrack,z,(z.correctIndex+1)%4)
  await commit(readTrack).press('Enter')
  await readTrack.locator('[data-assess-next]').press('Enter')
  await readTrack.locator('[data-assess-skip]').press('Enter')
  await readTrack.locator('[data-assess-submit-track]').press('Enter')
  const tally=new Map()
  for(const q of [a,z])for(const n of q.review)tally.set(n,1+(tally.get(n)??0))
  const expected=[...tally].sort((a,b)=>b[1]-a[1]||a[0]-b[0])
  const weak=await readTrack.locator('[data-assess-review-list] [data-review-lesson]').evaluateAll(l=>l.map(n=>[Number(n.dataset.reviewLesson),Number(n.dataset.reviewCount)]))
  assert.deepEqual(weak,expected,'review list counts only confirmed errors, without duplicates')
  assert.deepEqual(await sameSave(),prior,'retake and review suggestions are practice only')
  await p.goto(root+'#lesson/206')
  await p.locator('.cur-classroom h1').waitFor()
  assert.equal(await p.locator('a[href="#lesson/207"]').count(),0,'no unlock link')
  await p.goto(root+'#lesson/207')
  await p.locator('.cur-classroom').waitFor({state:'detached'})
  assert.equal(await p.locator('.cur-classroom').count(),0,'unreleased lesson cannot be opened directly')
  assert(!requested.some(u=>u.includes('/stages/stage-2.json')))
  assert.deepEqual(await sameSave(),prior)
  assert.deepEqual(errors,[])
  await p.close()
  console.log('PASS',width,'#203 committed read only; omitted audio unmeasured; timeout survives reload; #207 unavailable')
 }
}finally{await browser.close()}
