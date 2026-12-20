// Exact built Stage 1 #150: label honest recall without changing evidence.
// An optional positional previous-build directory additionally compares raw archives.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'
import {createRequire} from 'node:module'
import {join} from 'node:path'

const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-classroom-recall.invalid/hangul-step/'
const store='hangul-step.curriculum.v1',legacy='hangul-step.v1',route='#lesson/150'
const seed=JSON.stringify({version:1,completed:{149:{lessonId:'l1-sino-numbers',stage:1,doneAt:123,independent:false}},
 srs:{149:{title:'older review archive',round:2,dueDate:'2027-01-03'}},speakLogs:{},writingDrafts:{}})
const old=JSON.stringify({records:Array.from({length:116},()=>({round:3,due:0})),mistakes:['0:2','76:2'],step:1})
const day=n=>new Date('2026-12-'+n+'T16:00:00+08:00')
const sha=v=>createHash('sha256').update(v).digest('hex')
function build(dir){
 const live=dir==='.'?publishedCurriculumFiles():null
 const read=file=>readFileSync(join(dir,file))
 const html=live?.html??read('index.html'),manifest=live?.manifest??read('curriculum/manifest.json'),
  packet=live?.packet??read('stages/stage-1.json')
 const catalog=JSON.parse(manifest),entry=catalog.stages.find(s=>s.stage===1)
 assert(html.includes(live?.loaderPin??'createCurriculumPackets("'+sha(manifest)+'")'))
 assert.equal(entry.sha,sha(packet));assert.equal(entry.bytes,packet.length)
 const data=JSON.parse(packet),lesson=data.lessons.find(l=>l.lessonNo===150)
 return {data,lesson,assets:new Map([[base,[html,'text/html; charset=utf-8']],
  [base+(live?.publication.manifest??'curriculum/manifest.json'),[manifest,'application/json']],
  [new URL(entry.url,base).href,[packet,'application/json']]])}
}
const current=build('.'),prior=process.argv[2]?build(process.argv[2]):null
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
async function play(source,modern,repair){
 const width=repair?390:320
 const ctx=await browser.newContext({viewport:{width,height:780},locale:'zh-CN',timezoneId:'Asia/Taipei',
  serviceWorkers:'block',reducedMotion:'reduce'})
 const p=await ctx.newPage(),errors=[],unexpected=[],records={}
 const lesson=source.lesson,p1=lesson.production,[v1]=lesson.repairVariants
 const all=[p1,...lesson.revisit,...lesson.repairVariants]
 const holder=p.locator('.cur-classroom:not(.cur-scheduled)'),scheduled=p.locator('.cur-scheduled')
 const card=holder.locator('[data-ex-idx="'+lesson.checks.length+'"]')
 const active=scheduled.locator('[data-review-id]')
 const unfinishedMessage=scheduled.getByRole('heading',{name:'这项练习暂时不需要重做',exact:true})
 const raw=(k=store)=>p.evaluate(n=>localStorage.getItem(n),k)
 const focus=el=>el.evaluate(e=>e===document.activeElement)
 const clinic=()=>holder.locator('.cur-complete')
 const noSpoiler=async(el,except=null)=>{
  const content=(await el.textContent()).normalize('NFC').replace(/\s+/gu,' ')
  for(const t of all)if(t.id!==except)
   assert(t.accepted.every(a=>!content.includes(a)),t.id+' answer displayed outside its reveal')
 }
 async function submit(input,button,answer){
  await input.fill(answer)
  for(let i=0;i<3&&!(await focus(button));i++)await p.keyboard.press('Tab')
  assert(await focus(button),'Tab must reach the check control')
  await p.keyboard.press('Enter')
 }
 async function pick(options,t){
  const labels=await options.allTextContents(),correct=t.choices.find(o=>o.correct).text
  assert.equal(labels.filter(s=>s===correct).length,1)
  await options.nth(labels.indexOf(correct)).press('Enter')
 }
 async function snapshot(name){
  records[name]=await raw()
  const before=JSON.parse(seed),next=JSON.parse(records[name])
  assert.equal(await raw(legacy),old,'read-only legacy record')
  assert.deepEqual(next.srs[149],before.srs[149])
  assert.deepEqual(next.completed[149],before.completed[149])
  const write=Object.values(next.srs[150].retrieval.targets).find(q=>q.skill==='write')
  assert.equal(write.transferPassed,false)
  assert(write.history.every(x=>x.mode==='production'&&!x.category.endsWith('_transfer')))
  assert(!records[name].includes('presentationTier'))
  return {write,saved:next.completed[150]}
 }
 async function slot(t){
  await active.waitFor()
  assert.equal(await active.getAttribute('data-review-id'),t.id)
  assert.equal(await active.locator('#cur-review-answer').inputValue(),'')
  assert.equal(await scheduled.locator('.cur-core,.cur-vocab,.layer-stack,[data-review-help]').count(),0)
  await noSpoiler(scheduled)
 }
 async function scheduledAnswer(t){
  await submit(active.locator('#cur-review-answer'),active.locator('[data-review-check]'),t.accepted[0])
  await scheduled.getByRole('heading',{name:'独立写对了',exact:true}).waitFor()
  await noSpoiler(scheduled,t.id)
 }
 try{
  p.setDefaultTimeout(7500)
  p.on('pageerror',e=>errors.push(e.message));p.on('crash',()=>errors.push('renderer crash'))
  await ctx.addInitScript(({store,legacy,seed,old})=>{
   localStorage.setItem('hangul-step.ja','off')
   for(const [key,value] of [[store,seed],[legacy,old]])if(localStorage.getItem(key)===null)localStorage.setItem(key,value)
  },{store,legacy,seed,old})
  await ctx.route('**/*',r=>{
   const q=r.request(),v=source.assets.get(q.url())
   if(q.method()!=='GET'||!v){unexpected.push(q.url());return r.abort()}
   return r.fulfill({body:v[0],contentType:v[1],headers:{'Cache-Control':'no-store'}})
  })
  await p.clock.setFixedTime(day(20))
  const control=source.data.lessons.find(l=>l.lessonNo===151)
  await p.goto(base+'#lesson/151')
  await holder.getByRole('heading',{name:control.title,exact:true,level:1}).waitFor()
  const stable=holder.locator('[data-ex-idx="'+control.checks.length+'"]')
  assert.equal(await stable.locator('.scaffold-head').getAttribute('data-tier'),'transfer')
  assert.match(await stable.innerText(),/迁移题首次作答前不提供提示/u)
  const controlMarkup=await stable.innerHTML()
  const farewells=source.data.lessons.find(l=>l.lessonNo===130)
  await p.goto(base+'#lesson/130')
  await holder.getByRole('heading',{name:farewells.title,exact:true,level:1}).waitFor()
  const farewellCard=holder.locator('[data-ex-idx="'+farewells.checks.length+'"]')
  const farewellBadge=farewellCard.locator('.scaffold-head')
  assert.equal(await farewellBadge.getAttribute('data-tier'),modern?'recall':'transfer','#130 classroom badge')
  assert.match(await farewellBadge.innerText(),modern?/当堂句式回忆.*不算新情境迁移/su:/全新情境或未见组合/u)
  const farewellBefore=(await holder.textContent()).normalize('NFC').replace(/\s+/gu,' ')
  for(const t of [farewells.production,...farewells.revisit,...farewells.repairVariants]){
   if(modern)assert(t.accepted.every(a=>!farewellBefore.includes(a)),t.id+' leaked in #130')
  }
  assert.equal(await raw(),seed,'viewing #130 cannot migrate progress')
  const clockLesson=source.data.lessons.find(l=>l.lessonNo===152)
  await p.goto(base+'#lesson/152')
  await holder.getByRole('heading',{name:clockLesson.title,exact:true,level:1}).waitFor()
  const clockCard=holder.locator('[data-ex-idx="'+clockLesson.checks.length+'"]')
  const clockBadge=clockCard.locator('.scaffold-head')
  assert.equal(await clockBadge.getAttribute('data-tier'),modern?'recall':'transfer','#152 classroom badge')
  assert.match(await clockBadge.innerText(),modern?/当堂句式回忆.*不算新情境迁移/su:/全新情境或未见组合/u)
  assert.equal(await clockCard.locator('[data-cur-hint]').count(),0)
  for(const key of clockLesson.production.accepted){
   assert(!(await clockCard.innerText()).includes(key),'#152 accepted form disclosed before attempt')
  }
  assert.equal(await raw(),seed,'viewing #152 cannot change storage')
  await p.goto(base+route)
  await holder.getByRole('heading',{name:lesson.title,exact:true,level:1}).waitFor()
  assert.equal(await raw(),seed,'viewing either classroom cannot migrate storage')
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.equal(await holder.locator('[data-ja-note]').count(),0)
  const badge=card.locator('.scaffold-head')
  assert.equal(await badge.getAttribute('data-tier'),modern?'recall':'transfer','#150 classroom badge')
  assert.match(await badge.innerText(),modern?/当堂句式回忆.*不算新情境迁移/su:/全新情境或未见组合/u)
  assert.match(await card.locator('.cur-compose').innerText(),modern?/答错后可以看提示/u:/迁移题首次作答前不提供提示/u)
  if(modern){
   assert.doesNotMatch(await card.innerText(),/独立表达|全新情境或未见组合|迁移题首次/u)
   assert.equal(p1.tier,'recall')
  }
  assert.equal(await card.locator('[data-cur-hint]').count(),0)
  await noSpoiler(holder)
  if(!repair){
   const projected=await p.evaluate(async()=>{
    const pkg=await curriculumPackets.stage(await curriculumPackets.catalog(),1)
    return pkg.lessons.map(l=>{
     const p=l.exercises.find(x=>x.id==='p1')
     const marked=[...l.exercises,...l.revisit,...l.repairVariants].filter(x=>Object.hasOwn(x,'presentationTier'))
     return [l.no,p.tier,p.allowHintBeforeFirst,marked.map(x=>[x.id,x.presentationTier])]
    })
   })
   assert.deepEqual(projected,source.data.lessons.map(l=>[l.lessonNo,'transfer',false,l.production.tier==='recall'?[['p1','recall']]:[]]),
    'only an exact authored p1 recall gains the display flag; base and scheduled engine stay unchanged')
   assert.deepEqual(source.data.lessons.filter(l=>l.production.tier==='recall').map(l=>l.lessonNo),modern?[130,150,152]:[])
   assert(!source.data.lessons.find(l=>l.lessonNo===151).production.tier)
   assert(source.data.lessons.some(l=>l.production.tier==='transfer'),'explicit transfer is also a negative control')
  }
  for(const [i,t] of lesson.checks.entries())await pick(holder.locator('[data-ex-idx="'+i+'"] [data-cur-choice]'),t)
  const field=card.locator('[data-cur-input]'),check=card.locator('[data-cur-submit]')
  if(repair){
   const wrong='열 살이에요.'
   assert(all.every(q=>!q.accepted.includes(wrong)))
   await submit(field,check,wrong)
   await card.locator('.bad').waitFor()
   const first=await snapshot('miss')
   assert.deepEqual(first.write.history.map(x=>[x.taskId,x.category,x.assisted]),[['p1','miss',false]])
   await noSpoiler(holder)
   const hint=card.locator('[data-cur-hint]')
   await hint.press('Enter')
   assert((await card.innerText()).includes(p1.hint))
   assert.equal(await raw(),records.miss,'requesting classroom hint does not rewrite an attempt')
  }
  await submit(field,check,p1.accepted[0])
  await card.locator('.good').waitFor()
  await noSpoiler(holder,'p1')
  const after=await snapshot('classroom')
  const completionMarkup=await clinic().innerHTML()
  const events=write=>write.history.map(x=>[x.taskId,x.category,x.assisted])
  assert.equal(after.write.round,0);assert.equal(after.write.dueDate,'2026-12-21')
  assert.equal(after.saved.independent,!repair)
  assert.deepEqual(events(after.write),repair?[['p1','miss',false],['p1','correction',true]]:[['p1','recall',false]])
  if(repair){
   await clinic().locator('[href="'+route+'/review"]').press('Enter')
   await slot(v1)
   await scheduledAnswer(v1)
   const afterV=await snapshot('repair')
   assert.deepEqual(events(afterV.write),[['p1','miss',false],['p1','correction',true],['v1','recall',false]])
   assert.equal(afterV.write.history.at(-1).queueMode,'repair')
   assert.equal(afterV.write.round,0);assert.equal(afterV.write.dueDate,'2026-12-21')
   assert.equal(afterV.write.pendingTransfer,true)
  }else{
   await p.goto(base+route+'/review')
   await unfinishedMessage.waitFor()
   assert.equal(await raw(),records.classroom,'early review cannot spend a delayed slot')
   for(const [i,t] of lesson.revisit.entries()){
    await p.clock.setFixedTime(day([21,24,31][i]))
    await p.goto(base+'#curriculum')
    const link=p.locator('[href="'+route+'/review"]').first()
    await link.press('Enter')
    await slot(t)
    await scheduledAnswer(t)
    const afterD=await snapshot(t.id)
    assert.equal(afterD.write.history.at(-1).category,'retention')
    assert.equal(afterD.write.history.at(-1).queueMode,'review')
    assert.equal(afterD.write.round,i+1)
    assert.equal(afterD.write.dueDate,['2026-12-24','2026-12-31','2027-01-30'][i])
    for(let j=0;j<lesson.checks.length;j++){
     await scheduled.locator('[data-review-next]').press('Enter')
     const id=await active.getAttribute('data-review-id')
     const checkQuestion=lesson.checks.find(x=>x.id===id)
     assert(checkQuestion)
     await pick(active.locator('[data-review-choice]'),checkQuestion)
     await scheduled.getByRole('heading',{name:'辨认正确',exact:true}).waitFor()
    }
    const afterRead=await snapshot(t.id+' and recognition')
    assert.deepEqual(afterRead.write,afterD.write)
    assert.equal(await scheduled.locator('[data-review-next]').count(),0)
   }
  }
  assert.deepEqual(errors,[]);assert.deepEqual(unexpected,[])
  return {records,controlMarkup,completionMarkup}
 }finally{await ctx.close()}
}
try{
 if(prior){
  const stripped=structuredClone(current.data)
  const source=prior.lesson
  const candidate=stripped.lessons.find(l=>l.lessonNo===150)
  delete candidate.production.tier
  candidate.production.prompt=source.production.prompt
  const clock=stripped.lessons.find(l=>l.lessonNo===152).production
  const oldClock=prior.data.lessons.find(l=>l.lessonNo===152).production
  assert.equal(clock.tier,'recall')
  assert(clock.prompt===oldClock.prompt||
   (/^独立报时：/u.test(oldClock.prompt)&&clock.prompt===oldClock.prompt.replace(/^独立报时：/u,'报时写法回忆：')))
  delete clock.tier
  clock.prompt=oldClock.prompt
  assert.deepEqual(stripped,prior.data,'only approved #150 and #152 production presentation fields changed')
 }
 for(const repair of [false,true]){
  const actual=await play(current,true,repair)
  if(prior){
   const unchanged=await play(prior,false,repair)
   assert.deepEqual(actual,unchanged,'exact legacy/current bytes, control layout, completion and due/repair parity')
  }
  console.log('OK · #150 '+(repair?'wrong → hint → correction → v1':'first recall → D1/D4/D11')+
   '; #151 and saved record checks; '+(prior?'prior byte parity: ':'archive pins: ')+
   JSON.stringify(Object.fromEntries(Object.entries(actual.records).map(([name,raw])=>[name,sha(raw)]))))
 }
}finally{await browser.close()}
