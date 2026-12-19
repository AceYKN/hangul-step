// Tests the exact built #201–203 routes, or explicitly mounts a supplied
// private author bank on a real compiled shell before assembly. Audio events
// in this test are mocked; packaged native playback is a separate gate.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const files=Object.fromEntries(['index.html','curriculum/manifest.json','stages/stage-1.json'].map(f=>[f,readFileSync(f)]))
const live=JSON.parse(files['stages/stage-1.json']).lessons.filter(l=>l.assessmentPractice)
const draft=process.env.HANGUL_ASSESS_BANK
if(!live.length&&!draft){console.log('SKIP: no built assessment bank or explicit private source');process.exit(0)}
const banks=live.length?live.map(x=>x.assessmentPractice):JSON.parse(readFileSync(draft)).lessons
assert.deepEqual(banks.map(x=>x.lessonNo),[201,202,203])
const lessons=live.length?live:banks.map((w,i)=>({lessonNo:w.lessonNo,no:w.lessonNo,edition:1,steps:Array(4).fill({}),
 lessonId:['l1-topik-listen-intro','l1-topik-read-intro','l1-topik-mini-mock'][i]}))
const base='https://hangul-step-assessment.invalid/hangul-step/'
const appKey='hangul-step.curriculum.v1'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const errors=[]
try{
 for(const width of [320,390,1280]){
  const p=await browser.newPage({viewport:{width,height:830},reducedMotion:'reduce',timezoneId:'Asia/Taipei'})
  p.setDefaultTimeout(7000)
  p.on('pageerror',e=>errors.push(e.message))
  await p.route('**/*',r=>{
   const u=r.request().url()
   if(!u.startsWith(base))return r.abort()
   const f=u.slice(base.length).split('?')[0]||'index.html'
   return files[f]?r.fulfill({body:files[f],contentType:f.endsWith('.json')?'application/json':'text/html; charset=utf-8'}):r.fulfill({status:404})
  })
  await p.addInitScript(()=>{
   window.audioMode='ok'
   window.Audio=class{
    constructor(src){this.src=src;this.duration=4;this.volume=1;this.muted=audioMode==='mute';window.lastAudio=this}
    play(){if(audioMode==='error')return Promise.reject(Error('missing'));this.onplaying();return Promise.resolve()}
    pause(){this.paused=true}
   }
  })
  const attach=async n=>{
   if(live.length)return
   await p.evaluate(([bank,l])=>{
    const x=document.createElement('article')
    x.dataset.curAssessment=''
    document.querySelector('main').replaceChildren(x)
    const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
    const requirePacket=ok=>{if(!ok)throw Error('private authored bank schema')}
    const schema=projectAssessmentPractice(bank,l,requirePacket)
    mountAssessmentPractice({...l,assessmentPractice:schema},()=>true,{esc,markKo:esc,playClip,stopSound,goBackStep:()=>{}})(x)
   },[banks[n-201],lessons[n-201]])
  }
  const go=async n=>{
   if(!live.length)await p.goto(base)
   await p.goto(base+'#lesson/'+(live.length?n:200))
   await p.locator('.cur-classroom h1').waitFor()
   await attach(n)
   await p.locator('[data-cur-assessment]').waitFor()
  }
  const track=s=>p.locator('[data-assessment-track="'+s+'"]')
  const b=(s,k)=>track(s).locator('[data-assess-'+k+']')
  const press=(s,k)=>b(s,k).press('Enter')
  const choice=(s,i)=>track(s).locator('[data-assess-choice="'+i+'"]')
  const end=()=>p.evaluate(()=>lastAudio.onended())
  const mode=value=>p.evaluate(v=>window.audioMode=v,value)
  const store=()=>p.evaluate(k=>localStorage.getItem(k),appKey)
  const noOverflow=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)
  const hidden=async(s,q)=>{
   const html=await track(s).innerHTML()
   const script=q.audio?.script.map(t=>t.text).join(' ')
   assert(!html.includes('data-assess-transcript')&&!html.includes('data-assess-item-feedback'))
   if(script)assert(!html.includes(script))
   if(q.afterSubmit){assert(!html.includes(q.afterSubmit.chinesePrompt));assert((await track(s).innerText()).includes(q.prompt))}
  }

  await go(201)
  const before=await store(),i=banks[0].items.findIndex(q=>q.type==='picture'),photo=banks[0].items[i]
  await press('listen','start')
  for(let j=0;j<i;j++)await press('listen','next')
  await hidden('listen',photo)
  assert.equal(await b('listen','choice').count(),0)
  assert.equal(await track('listen').locator('svg').count(),0)
  await mode('mute');await press('listen','play')
  assert.match(await b('listen','status').innerText(),/听力未测/)
  assert.equal(await b('listen','choice').count(),0)
  await mode('ok');await press('listen','play')
  assert.equal(await p.evaluate(()=>lastAudio.playbackRate),1)
  assert.equal(await b('listen','choice').count(),0)
  await end();await hidden('listen',photo)
  assert.equal(await b('listen','choice').count(),4)
  assert.equal(await track('listen').locator('svg[aria-hidden=true]').count(),4)
  assert(await noOverflow())
  await choice('listen',photo.correctIndex).press('Space')
  await mode('error');await press('listen','play')
  await p.waitForFunction(()=>document.querySelector('[data-assessment-track=listen] [data-assess-status]').textContent.includes('先前已完整听过'))
  await hidden('listen',photo)
  assert.equal(await b('listen','choice').count(),4)
  assert(await choice('listen',photo.correctIndex).isChecked(),'failed replay preserves the learner’s selection')
  assert.equal(await b('listen','commit').isDisabled(),false)
  await mode('ok');await press('listen','play')
  assert.equal(await b('listen','choice').count(),0)
  await end();await hidden('listen',photo)
  assert(await choice('listen',photo.correctIndex).isChecked(),'successful replay preserves the learner’s selection')
  assert(await b('listen','play').isDisabled(),'two completed listens retain the existing cap')
  await press('listen','commit')
  assert.equal(await b('listen','transcript').count(),1)

  await go(202)
  const j=banks[1].items.findIndex(q=>q.type==='notice'),notice=banks[1].items[j]
  await press('read','start')
  for(let a=0;a<j;a++)await press('read','next')
  assert.equal(await track('read').locator('table caption').innerText(),notice.table.title)
  assert.equal(await track('read').locator('th[scope=col]').count(),notice.table.columns.length)
  await hidden('read',notice)
  await choice('read',notice.correctIndex).check();await press('read','commit')
  assert.equal(await b('read','item-feedback').count(),1)
  assert(await noOverflow())

  const mock=banks[2],r=mock.sections.find(s=>s.skill==='read').items,l=mock.sections.find(s=>s.skill==='listen').items
  await go(203)
  await p.clock.setFixedTime(new Date('2026-12-20T12:00:00+08:00'))
  assert.equal(await b('listen','start').isDisabled(),true)
  await mode('error');await press('listen','probe')
  await p.waitForFunction(()=>document.querySelector('[data-assessment-track=listen] [data-assess-status]').textContent.includes('听力未测'))
  assert.equal(await b('listen','start').isDisabled(),true)
  assert.equal(await b('listen','commit').count(),0)
  assert.equal(await b('listen','review-list').count(),0)
  assert.equal(await b('read','review-list').count(),0)
  await press('read','start')
  await choice('read',r[0].correctIndex).check();await press('read','commit')
  await hidden('read',r[0])
  await press('read','next')
  await choice('read',r[1].correctIndex).check() // selected but never confirmed
  await press('listen','abandon-listen')
  let summary=b('listen','summary')
  assert.equal(await summary.getAttribute('data-unmeasured'),'15')
  assert.equal(await summary.getAttribute('data-right'),null)
  assert.equal(await track('read').getAttribute('data-phase'),'active')
  await p.clock.setFixedTime(new Date('2026-12-20T12:20:00+08:00'))
  await p.reload();await p.locator('.cur-classroom h1').waitFor();await attach(203)
  summary=b('read','summary')
  assert.equal(await summary.getAttribute('data-ended'),'timeout')
  assert.equal(await summary.getAttribute('data-answered'),'1')
  assert.equal(await summary.getAttribute('data-unanswered'),'19')
  assert.equal(await summary.getAttribute('data-right'),'1')
  await press('listen','restart')
  await mode('ok');await press('listen','probe')
  assert((await p.evaluate(()=>lastAudio.src)).includes('/audio/ai.mp3'))
  await end()
  await b('listen','mode').selectOption('untimed')
  await press('listen','start')
  await press('listen','play')
  assert.equal(await b('listen','choice').count(),0)
  await end();await hidden('listen',l[0])
  await choice('listen',l[0].correctIndex).check();await press('listen','commit')
  await hidden('listen',l[0])
  assert.equal(await b('listen','play').isDisabled(),true)
  await press('listen','next')
  await mode('error');await press('listen','play')
  await p.waitForFunction(()=>document.querySelector('[data-assessment-track=listen] [data-assess-status]').textContent.includes('听力未测'))
  await press('listen','skip');await press('listen','submit-track')
  summary=b('listen','summary')
  assert.equal(await summary.getAttribute('data-answered'),'1')
  assert.equal(await summary.getAttribute('data-unmeasured'),'1')
  assert.equal(await summary.getAttribute('data-unanswered'),'13')
  assert.match(await track('listen').locator('[data-assess-item-result="'+l[1].id+'"] summary').innerText(),/未测/u)
  assert.match(await track('listen').locator('[data-assess-item-result="'+l[2].id+'"] summary').innerText(),/未答/u)
  assert.equal(await summary.getAttribute('data-right'),null)
  assert.equal(await b('read','summary').getAttribute('data-right'),'1')
  assert.equal(await b('listen','review-list').locator('li').count(),0)
  assert.equal(await b('read','review-list').locator('li').count(),0)
  const result=track('listen').locator('[data-assess-item-result="'+l[0].id+'"]')
  await result.locator('summary').press('Enter')
  assert.equal(await result.locator('[data-assess-transcript]').count(),1)
  assert.equal(await track('listen').locator('[data-assess-item-result="'+l[1].id+'"] [data-assess-transcript]').count(),0)
  // On retake, only submitted wrong answers recommend lessons; repeated
  // review targets merge, and a wrong but uncommitted selection adds none.
  await press('read','restart')
  await b('read','mode').selectOption('untimed')
  await press('read','start')
  const misses=[r[0],r[1],r.find(q=>q.type!==r[0].type)]
  assert(misses.every(Boolean))
  for(const [j,q] of r.entries()){
   assert.match(await b('read','heading').innerText(),new RegExp('第 '+(j+1)+' /'))
   if(misses.includes(q)){
    await choice('read',(q.correctIndex+1)%4).check();await press('read','commit')
   }else if(j===2){
    await choice('read',(q.correctIndex+1)%4).check()
   }else if(j===3){
    await press('read','skip')
    continue
   }
   if(q===misses[2])break
   await press('read','next')
  }
  assert.equal(await b('read','review-list').count(),0)
  await press('read','submit-track')
  const list=b('read','review-list')
  const expected={}
  for(const q of misses)for(const n of q.review)expected[n]=(expected[n]??0)+1
  assert.deepEqual(await list.locator('[data-review-lesson]').evaluateAll(els=>els.map(e=>[
   Number(e.dataset.reviewLesson),Number(e.dataset.reviewCount),e.querySelector('a').getAttribute('href')
  ])),Object.entries(expected).sort(([n,a],[m,b])=>b-a||n-m).map(([n,count])=>[Number(n),count,'#lesson/'+n]))
  for(const q of misses)assert((await list.innerText()).includes(q.topic))
  assert.equal(await store(),before)
  assert.equal(await p.locator('[data-cur-assessment] a[href="#lesson/207"]').count(),0)
  assert(await noOverflow())
  await p.close()
  console.log('OK',width,live.length?'built U1.15 routes':'explicit private author bank',
   '· picture/table semantics, gated listening, separate track deadline, missing media and delayed reveal')
 }
}finally{await browser.close()}
assert.deepEqual(errors,[])
