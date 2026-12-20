// Exercise the exact built U1.14 sidecars, not screenshots/placeholders.
// Local fake playback detects gating, cancel and mode boundaries. The
// separate curriculum-audio-practice-browser covers real packaged MP3 decode.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const release=publishedCurriculumFiles()
const pack=JSON.parse(release.packet)
assert(pack.last>=200,'build the complete #195–200 candidate before the U1.14 release test')
const get=n=>pack.lessons.find(l=>l.lessonNo===n)
const clinic=get(196),editing=get(197),stories=get(199),bridge=get(200)
assert(clinic?.audioPractice?.items?.length===2&&stories?.audioPractice?.items?.length===2&&bridge?.audioPractice?.items?.length===2)
assert.equal(clinic.checks.length+1+clinic.revisit.length+clinic.audioPractice.items.length,8)
const repairs=editing?.repairPractice?.groups?.flatMap(g=>g.lines)
assert.equal(repairs.length,8)
assert.equal(stories.extensivePractice.checks.length,2)
assert.equal(bridge.readingPractice.items.length,2)
const base='http://127.0.0.1:7440/hangul-step/'
const src=(script)=>{let h=2166136261;for(const c of script)h=Math.imul(h^c.charCodeAt(0),16777619)
 const id=(h>>>0).toString(16).padStart(8,'0');return './audio/ko/'+id[0]+'/'+id+'.mp3'}
assert.deepEqual(clinic.audioPractice.items.map(t=>src(t.script)),['./audio/ko/b/bb067ba2.mp3','./audio/ko/2/2fa75983.mp3'])
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const errors=[]
try{
 for(const width of [320,390,1280]){
  const p=await browser.newPage({viewport:{width,height:830},reducedMotion:'reduce'})
  p.setDefaultTimeout(5200)
  p.on('pageerror',e=>errors.push(e.message))
  await p.route('**/*',r=>{
   const url=r.request().url()
   if(!url.startsWith(base))return r.abort()
   const name=url.slice(base.length).split('?')[0]||'index.html'
   if(!Object.hasOwn(release.files,name))return r.fulfill({status:404})
   return r.fulfill({body:release.files[name],contentType:name.endsWith('.json')?'application/json':'text/html; charset=utf-8'})
  })
  await p.addInitScript(()=>{
   localStorage.setItem('hangul-step.ja','off')
   window.soundMode='ok'
   window.Audio=class{
    constructor(src){this.src=src;this.duration=26;this.volume=1;this.muted=window.soundMode==='mute';window.lastAudio=this}
    play(){
     if(window.soundMode==='error')return Promise.reject(new Error('offline'))
     this.onplaying();return Promise.resolve()
    }
    pause(){this.paused=true}
   }
  })
  const go=async n=>{
   await p.goto(base+'#lesson/'+n)
   await p.locator('.cur-classroom h1').waitFor()
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  const store=()=>p.evaluate(()=>localStorage.getItem('hangul-step.curriculum.v1'))
  const mode=s=>p.evaluate(s=>window.soundMode=s,s)
  const deck=i=>p.locator('[data-dialogue-slot="'+i+'"]')
  const btn=(i,a)=>deck(i).locator('[data-'+a+']')
  const play=i=>btn(i,'gate-play').press('Enter')
  const checkHidden=async(i,t)=>{
   const html=await deck(i).innerHTML()
   assert(!html.includes(t.script)&&!html.includes(t.translation))
   assert(!html.includes('data-dialogue-script'))
  }
  const complete=()=>p.evaluate(()=>lastAudio.onended())
  const correct=async(i,t)=>{
   const buttons=btn(i,'gate-choice')
   const choice=t.choices[t.correctIndex].label,labels=await buttons.allTextContents()
   assert.equal(labels.length,t.choices.length)
   await buttons.nth(labels.indexOf(choice)).press('Enter')
   assert.equal(await btn(i,'dialogue-script').innerText(),t.script)
  }
  // #196: two true sound gates, not two visible transcripts.
  await go(196)
  const before=await store()
  for(const [i,t]of clinic.audioPractice.items.entries()){
   await checkHidden(i,t)
   await play(i)
   assert.equal(await btn(i,'gate-choice').count(),0)
   assert.equal(await p.evaluate(()=>lastAudio.src),src(t.script))
   await complete();await checkHidden(i,t);await correct(i,t)
  }
  assert.equal(await store(),before)

  // #197: all eight submissions, no adjacent models or inherited course credit.
  await go(197)
  for(const [i,t]of repairs.entries()){
   const card=p.locator('[data-repair-id="'+t.id+'"]'),input=card.locator('input')
   assert(!(await card.innerHTML()).includes(t.answer))
   await card.locator('[data-repair-copy]').press('Enter')
   assert.equal(await input.inputValue(),t.error)
   if(i===0){
    await input.dispatchEvent('compositionstart')
    await card.locator('[data-repair-check]').press('Enter')
    assert.match(await card.locator('[role=status]').innerText(),/还在拼字/)
    assert.equal(await card.locator('[data-repair-feedback] > *').count(),0)
    await input.dispatchEvent('compositionend')
   }
   await card.locator('[data-repair-check]').press('Enter')
   assert.equal(await p.locator('[data-repair-model]').count(),0)
   await card.locator('[data-repair-show]').press('Enter')
   assert.equal(await p.locator('[data-repair-model]').count(),1)
   assert.equal(await card.locator('[data-repair-model]').innerText(),t.answer)
   await input.fill(t.answer)
   await input.press('Enter')
   assert.equal(await card.locator('.good').count(),0)
   await card.locator('[data-repair-check]').press('Enter')
   assert.match(await card.locator('.good').innerText(),/这一处改对了/)
  }
  await p.reload()
  const fixed=p.locator('[data-repair-id] .good')
  await fixed.nth(7).waitFor() // packet-backed classroom mounts asynchronously
  assert.equal(await fixed.count(),8)
  assert.equal(await store(),before)

  // #199: wrong/silent playback can't score. Reading is a deliberate branch;
  // facts appear only after the learner hides the transcript and self-checks.
  await go(199)
  const [s1,s2]=stories.audioPractice.items
  await mode('mute');await play(0)
  await deck(0).locator('[role=alert]').waitFor()
  await checkHidden(0,s1)
  assert.equal(await btn(0,'gate-choice').count(),0)
  assert.equal(await btn(0,'dialogue-onlyread').count(),0)
  await btn(0,'dialogue-skip').press('Enter')
  await checkHidden(0,s1)
  await btn(0,'dialogue-onlyread').press('Enter')
  assert.match(await deck(0).innerText(),/本段听力未测/)
  assert.equal(await btn(0,'dialogue-script').innerText(),s1.script)
  assert.equal(await btn(0,'gate-choice').count(),0)
  await mode('ok');await play(1);await complete();await checkHidden(1,s2);await correct(1,s2)
  for(const [i,t]of stories.audioPractice.items.entries()){
   const row=stories.extensivePractice.checks.find(s=>s.clipId===t.id)
   await btn(i,'dialogue-retell').press('Enter')
   await checkHidden(i,t)
   const beforeFacts=await deck(i).innerText()
   for(const item of row.items){
    assert(beforeFacts.includes(item.question))
    assert(!beforeFacts.includes(item.fact),'retell fact revealed before self-check')
   }
   await btn(i,'dialogue-facts').press('Enter')
   assert.equal(await deck(i).locator('input[type=checkbox]').count(),3)
   const afterFacts=await deck(i).innerText()
   for(const item of row.items)assert(afterFacts.includes(item.fact))
   await btn(i,'dialogue-return-text').press('Enter')
   assert.equal(await btn(i,'dialogue-script').innerText(),t.script)
  }
  assert.equal(await store(),before)

  // #200: reading has two independent texts and no influence on audio.
  // First full playback is 1×; a consciously changed slow rate is labelled.
  await go(200)
  const [a,b]=bridge.audioPractice.items
  const notices=p.locator('[data-cur-notices]')
  assert.equal(await notices.locator('[data-notice-text]').count(),2)
  for(const [i,t]of bridge.readingPractice.items.entries()){
   const section=p.locator('[data-notice-id="'+t.id+'"]')
   assert(!(await section.innerText()).includes(t.translation))
   await section.locator('input').nth(t.correctIndex).check()
   await section.locator('[data-notice-submit]').press('Enter')
   assert((await section.locator('[data-notice-translation]').innerText()).includes(t.translation))
   await checkHidden(i,bridge.audioPractice.items[i])
  }
  // A failed first 1× play, including a callback fired late by the device,
  // cannot show the choices, count as a success, or advance the other item.
  await mode('error');await play(0)
  await deck(0).locator('[role=alert]').waitFor()
  assert.equal(await p.evaluate(()=>lastAudio.playbackRate),1)
  await p.evaluate(()=>lastAudio.onended?.())
  await checkHidden(0,a);await checkHidden(1,b)
  assert.equal(await btn(0,'gate-choice').count(),0)
  assert.equal(await btn(1,'gate-choice').count(),0)
  assert.equal(await store(),before)
  await mode('ok');await play(0);await complete()
  const wrong=a.choices.find((_,i)=>i!==a.correctIndex).label
  const shown=await btn(0,'gate-choice').allTextContents()
  assert(shown.includes(wrong))
  await btn(0,'gate-choice').nth(shown.indexOf(wrong)).press('Enter')
  assert.match(await btn(0,'dialogue-result').innerText(),/先核对答案/)
  await checkHidden(1,b)
  assert.equal(await store(),before)
  await btn(0,'dialogue-restart').press('Enter')
  await checkHidden(0,a)
  await play(0)
  assert.equal(await p.evaluate(()=>lastAudio.playbackRate),1)
  await complete();await checkHidden(0,a);await correct(0,a)
  assert(!(await deck(0).innerText()).includes('用了慢速'))
  await deck(1).locator('[data-gate-rate="0.85"]').press('Enter')
  await play(1)
  assert.equal(await p.evaluate(()=>lastAudio.playbackRate),0.85)
  await complete();await correct(1,b)
  assert.match(await deck(1).innerText(),/用了慢速跟练/)
  await p.reload()
  assert.match(await deck(1).innerText(),/用了慢速跟练/)
  assert.equal(await store(),before)
  console.log('OK',width,'U1.14 #196 2/8, #197 8 repairs, #199 paired read/retell, #200 1× separate listening/reading')
  await p.close()
 }
}finally{await browser.close()}
assert.deepEqual(errors,[])
