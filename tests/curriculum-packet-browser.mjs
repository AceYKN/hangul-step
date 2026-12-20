// In-memory, synthetic interface fixtures only: no author data, no release flag,
// no static course created. Only the page's expected catalog digest is repinned.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {projectCurriculum} from '../lib/curriculum-release.mjs'
import {legacyIndex,validateStage1} from './lib/stage-contract.mjs'
import {foundationRows} from './lib/stage1-prerequisites.mjs'
import {validExample} from './fixtures/stage-v2-sample.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const html=readFileSync('index.html','utf8')
const production=readFileSync('curriculum/manifest.json','utf8')
const sha=s=>createHash('sha256').update(s).digest('hex')
const pin=s=>'const curriculumPackets=createCurriculumPackets("'+sha(s)+'")'
assert.equal(html.split(pin(production)).length,2)
const liveManifest=JSON.parse(production)
assert.equal(liveManifest.schema,1)
assert.equal(liveManifest.stages.length,1)
assert.deepEqual(liveManifest.index.map(r=>r.no),Array.from({length:90},(_,k)=>117+k))
assert.deepEqual(liveManifest.stages.map(s=>[s.first,s.last,s.count,s.units]),[[117,206,90,15]])
async function pick(page,i,choice){
 const buttons=page.locator('[data-ex-idx="'+i+'"] [data-cur-choice]')
 const labels=await buttons.allTextContents()
 assert.equal(labels.filter(text=>text===choice.text).length,1)
 await buttons.nth(labels.indexOf(choice.text)).click()
}
function makeFixture(change=()=>{}){
 const lessons=Array.from({length:5},(_,i)=>{
  const l=structuredClone(validExample)
  l.lessonNo=117+i
  l.lessonId='test-packet-'+i
  l.title='测试界面 '+l.lessonNo
  if(!i){
   l.production.targetId='own-role'
   l.repairVariants[0].targetId='own-time'
   l.repairVariants[1].targetId='own-manner'
  }
  for(const [j,c]of l.checks.entries())c.choices.push(...c.choices.splice(0,(i+j)%3))
  l.steps[0].diagram=['matrix','读图测试',['甲','乙','丙'],['一','二','三']]
  for(const t of [l.production,...l.revisit,...l.repairVariants])t.accepted=t.accepted.map(a=>'가나다라마'[i]+a)
  return l
 })
 const packet={schema:2,stage:'stage-1',first:117,last:121,lessons}
 const body=JSON.stringify(packet)+'\n'
 const meta={stage:'stage-1',first:117,last:121,sha:sha(body),bytes:Buffer.byteLength(body),url:'./stages/stage-1.json?v='+sha(body).slice(0,16)}
 const catalog=projectCurriculum({manifest:{schema:2,published:[meta]},packets:{'stage-1.json':body}})
 const state={body,catalog}
 change(state)
 const text=JSON.stringify(state.catalog,null,1)+'\n'
 return {html:html.replace(pin(production),pin(text)),text,body:state.body,lessons}
}
// The exercise fixtures must satisfy the generic stage validator, but
// intentionally cannot pass semantic release checks for an authored unit.
const rows=['0a','0b'].flatMap(code=>JSON.parse(readFileSync('stages/stage-'+code+'.json','utf8')).lessons)
const prior=legacyIndex({course:rows.map(r=>r.course),guides:rows.map(r=>r.guide),
 studyMaps:Object.fromEntries(rows.map(r=>[r.guide.id,r.studyMaps])),foundation:foundationRows()})
assert.equal(validateStage1(makeFixture().lessons,prior).writes,30)
function resealInvalid(mutate){
 return state=>{
  const packet=JSON.parse(state.body)
  mutate(packet.lessons)
  state.body=JSON.stringify(packet)+'\n'
  const digest=sha(state.body)
  Object.assign(state.catalog.stages[0],{bytes:Buffer.byteLength(state.body),sha:digest,
   url:'./stages/stage-1.json?v='+digest.slice(0,16)})
 }
}
const server=createServer((req,res)=>res.writeHead(404).end())
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
const errors=[],unexpected=[]
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const open=async(fixture,width=390,first=null)=>{
  const page=await browser.newPage({viewport:{width,height:820},reducedMotion:'reduce'})
  page.setDefaultTimeout(5000)
  page.on('pageerror',e=>errors.push(e.message))
  const hits=[]
  await page.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
  await page.route('**/*',r=>{
   const url=r.request().url()
   if(url===base)return r.fulfill({body:fixture.html,contentType:'text/html; charset=utf-8'})
   if(url===base+'curriculum/manifest.json')return r.fulfill({body:fixture.text,contentType:'application/json'})
   if(url.startsWith(base+'stages/stage-1.json?v=')){
    hits.push(url)
    if(first&&hits.length===1)return first(r)
    return r.fulfill({body:fixture.body,contentType:'application/json'})
   }
   if(url.includes('/stages/')||url.includes('/curriculum/'))unexpected.push(url)
   return r.fulfill({status:404})
  })
  return {page,hits}
 }
 for(const width of [320,390,1280]){
  const f=makeFixture()
  const {page,hits}=await open(f,width)
  await page.goto(base+'#curriculum')
  await page.locator('#cur-q').fill('121')
  assert.equal(await page.locator('#cur-results a[href="#lesson/121"]').count(),1)
  assert.equal(hits.length,0,'no lesson data before stage entry')
  await page.locator('main a[href="#stage/1"]').click()
  await page.locator('.cur-stage-page').waitFor()
  assert.equal(await page.locator('.cur-unit a').count(),5)
  assert.equal(await page.locator('main a[href="#stage/2"]').count(),0)
  await page.locator('.cur-stage-cta .primary').click()
  for(const l of f.lessons){
   await page.locator('.cur-classroom h1').getByText(l.title,{exact:true}).waitFor()
   assert.equal(await page.locator('.cur-classroom .study-map').count(),1)
   assert.equal(await page.locator('.cur-ex-card').count(),3)
   assert.equal(await page.locator('[data-ja-note]').count(),0)
   const rendered=async()=>page.locator('main').evaluate(el=>el.textContent+' '+el.innerHTML)
   const initial=await rendered()
   assert(initial.includes(l.faq[0].q)&&initial.includes(l.faq[0].a))
   assert(!initial.includes(l.compareJa.text))
   for(const t of [l.production,...l.revisit,...l.repairVariants]){
    assert(!initial.includes(t.accepted[0])&&!initial.includes(t.modelWhy),'premature answer')
   }
   assert.equal(await page.locator('[data-cur-hint]').count(),0)
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow')
   for(const c of l.checks)for(const v of c.choices)assert(!initial.includes(v.why))
   assert(!initial.includes(l.production.acceptableNotes))
   const [a,b]=l.checks.map(c=>c.choices.find(v=>v.correct))
   await page.locator('[data-cur-input="2"]').fill('기록')
   await pick(page,0,l.checks[0].choices.find(v=>!v.correct))
   await page.locator('.cur-ex-card .bad').waitFor()
   await page.locator('.cur-backstep summary').click()
   assert((await page.locator('.cur-backstep').innerText()).includes(l.steps[0].body))
   assert.equal(await page.locator('[data-cur-input="2"]').inputValue(),'기록')
   await pick(page,0,a)
   await pick(page,1,b)
   await page.locator('[data-cur-input="2"]').fill('오답.')
   await page.locator('[data-cur-submit="2"]').click()
   await page.locator('[data-cur-hint="2"]').waitFor()
   await page.locator('[data-cur-hint="2"]').click()
   await page.locator('[data-cur-input="2"]').fill(l.production.accepted[0])
   await page.locator('[data-cur-submit="2"]').click()
   await page.locator('.cur-complete').waitFor()
   assert((await page.locator('.cur-practice').innerText()).includes(l.production.acceptableNotes))
   const archive=await page.evaluate(()=>JSON.parse(localStorage.getItem('hangul-step.curriculum.v1')))
   assert.equal(archive.completed[l.lessonNo].independent,false)
   assert.equal(archive.completed[l.lessonNo].lessonId,l.lessonId)
   assert(!JSON.stringify(archive).includes(l.production.accepted[0]))
   const completed=await rendered()
   for(const t of [...l.revisit,...l.repairVariants])assert(!completed.includes(t.accepted[0]))
   if(l.lessonNo===121)assert.equal(await page.locator('main a[href="#lesson/122"]').count(),0)
   else await page.locator('main a[href="#lesson/'+(l.lessonNo+1)+'"]').last().click()
  }
  assert.equal(hits.length,1,'same verified packet serves the entire unit')
  await page.close()
 }
 // Direct links to unpublished stages are plans, not network errors.
 for(const [fixture,routes]of [
  [{html,text:production},['stage/2','stage/3','stage/4','stage/5','stage/6','lesson/'+(liveManifest.index.at(-1).no+1)]],
  [makeFixture(),['stage/2','stage/6','lesson/122']]
 ]){
  const {page,hits}=await open(fixture)
  for(const route of routes){
   await page.goto(base+'#'+route)
   await page.waitForFunction(expected=>document.querySelector('.cur-planned')?.innerText.includes(expected),
    route.startsWith('lesson/')?'第 '+route.split('/')[1]+' 课':'阶段 '+route.split('/')[1]+' ·')
   assert.equal(await page.locator('.cur-planned .bad,.cur-planned [href^="#lesson/"]').count(),0)
  }
  assert.equal(hits.length,0,'an unopened stage cannot make a packet request')
  await page.close()
 }
 {
  const {page}=await open(makeFixture())
  await page.goto(base+'#home')
  const rows=await page.evaluate(async()=>{
   const {lessons}=await curriculumPackets.stage(await curriculumPackets.catalog(),1)
   return lessons.slice(0,2).map(l=>[l.exercises.at(-1),...l.revisit,...l.repairVariants].map(t=>t.id+':'+t.targetId))
  })
  assert.deepEqual(rows[0],['p1:own-role','d1:own-role','d4:own-role','d11:own-role','v1:own-time','v2:own-manner'])
  assert.deepEqual(rows[1],['p1:p1','d1:p1','d4:p1','d11:p1','v1:p1','v2:p1'])
  await page.close()
 }
 // The generic fixture still works without any optional authoring layer.
 // Probe a richer fixture separately, including the actual wrong-answer path.
 {
  const f=makeFixture(resealInvalid(([l])=>{
   l.layers={
    deepDive:[{title:'先看 <i>词尾</i>',body:'先遮住这一格。',backStep:1,mapHtml:'<i id="raw">unsafe</i>'},
     {title:'再比较',body:'重新看两格。'}],
    traps:[{id:'first',title:'第一类',body:'不要拆开。',backStep:1,counterExample:'贴在名词后。'},
     {trapId:'other',title:'第二类',body:'从句尾检查。',answer:'do not render'}]}
   const tasks=[...l.checks,l.production,...l.revisit,...l.repairVariants]
   for(const [i,t]of tasks.entries())t.trapId=i%2?'first':'other'
  }))
  const {page}=await open(f,320)
  await page.goto(base+'#lesson/117')
  const deep=page.locator('.layer-deep'),traps=page.locator('.layer-traps')
  await deep.waitFor()
  assert.equal(await deep.locator('.layer-item').count(),2)
  assert.equal(await traps.locator('[data-trap-id]').count(),2)
  assert.equal(await traps.locator('.trap-intro').textContent(),f.lessons[0].l1Trap)
  assert.equal(await page.locator('.layer-stack details[open],.layer-stack i').count(),0)
  assert.equal(await deep.locator('.layer-body').isVisible(),false)
  assert(!(await page.locator('main').textContent()).includes('do not render'))
  await deep.locator('summary').click()
  assert.equal(await deep.locator('h4').first().innerText(),'先看 <i>词尾</i>')
  assert.equal(await deep.locator('.layer-item small').innerText(),'第 1 步')
  assert.equal(await page.locator('[data-ja-note]').count(),0)
  for(const t of [f.lessons[0].production,...f.lessons[0].revisit,...f.lessons[0].repairVariants]){
   assert(!(await page.locator('.layer-stack').textContent()).includes(t.accepted[0]))
  }
  for(const [i,c]of f.lessons[0].checks.entries()){
   await pick(page,i,c.choices.find(v=>!v.correct))
   assert.equal(await traps.locator('.trap-focus').getAttribute('data-trap-id'),i?'first':'other')
  }
  assert.equal(await traps.locator('.trap-focus .tip').innerText(),'反例：贴在名词后。')
  await page.locator('[data-cur-input="2"]').fill('틀려요.')
  await page.locator('[data-cur-submit="2"]').click()
  assert.equal(await traps.locator('.trap-focus').getAttribute('data-trap-id'),'other')
  await page.goto(base+'#lesson/118')
  await page.locator('.cur-classroom h1').getByText(f.lessons[1].title,{exact:true}).waitFor()
  assert.equal(await page.locator('.layer-deep,.trap-intro,.trap-focus').count(),0)
  assert.equal(await page.locator('[data-trap-id="l1"]').count(),1)
  await page.close()
 }
 // A mismatched catalog is still refused against production HTML, while real Unit 1.1 opens cleanly.
 {
  const {page,hits}=await open({html,text:makeFixture().text})
  await page.goto(base+'#lesson/117')
  await page.locator('main .bad').waitFor()
  await assert.rejects(page.evaluate(doc=>curriculumPackets.stage(doc,1),JSON.parse(makeFixture().text)),/课程包与本页版本不符/)
  assert.equal(hits.length,0)
  assert.equal(await page.locator('.cur-classroom').count(),0)
  await page.close()
 }
 {
  const realBody=readFileSync('stages/stage-1.json','utf8')
  const {page,hits}=await open({html,text:production,body:realBody})
  await page.goto(base+'#lesson/117')
  await page.locator('.cur-classroom h1').getByText('谁在看谁',{exact:true}).waitFor()
  assert.equal(hits.length,1)
  assert.equal(await page.locator('.cur-ex-card').count(),4)
  await page.close()
 }
 for(const change of [
  state=>state.body=state.body.replace('测试界面 117','测试界面 118'),
  state=>state.catalog.index[3].lessonId='wrong-id',
  state=>state.catalog.stages[0].url='./curriculum/level-1.json',
  state=>state.catalog.index.pop(),
  state=>state.body=state.body.slice(0,-1),
  resealInvalid(rows=>rows[4].revisit.pop()),
  resealInvalid(rows=>rows[4].repairVariants[1].accepted=rows[0].production.accepted),
  resealInvalid(rows=>rows[4].checks[1].choices[0].backStep=0),
  resealInvalid(rows=>rows[4].checks[1].skill='listen'),
  resealInvalid(rows=>rows[4].layers={deepDive:[{body:42,title:'补充'}]}),
  resealInvalid(rows=>rows[4].layers={deepDive:[{body:'说明',title:'补充',backStep:0}]}),
  resealInvalid(rows=>rows[4].layers={traps:{}}),
  resealInvalid(rows=>rows[4].repairVariants[0].trapId='missing'),
  resealInvalid(rows=>{
   const l=rows[0],trap={id:'same',title:'示例',body:'例子'}
   l.layers={traps:[trap,trap]}
   for(const t of [...l.checks,l.production,...l.revisit,...l.repairVariants])t.trapId=trap.id
  }),
  resealInvalid(rows=>rows[4].steps[0].audio.evidence=true)
 ]){
  const {page}=await open(makeFixture(change))
  await page.goto(base+'#lesson/117')
  await page.locator('main .bad').waitFor()
  assert.equal(await page.locator('.cur-classroom').count(),0)
  assert.equal(await page.evaluate(()=>localStorage.getItem('hangul-step.curriculum.v1')),null)
  await page.close()
 }
 // Late but authentic packets must not repaint or populate the cache after navigation.
 const f=makeFixture()
 let release
 const held=new Promise(resolve=>{release=resolve})
 const {page,hits}=await open(f,390,r=>{release(r)})
 await page.goto(base+'#home')
 await page.evaluate(()=>{history.replaceState(null,'','#lesson/117');window.late=route()})
 const request=await held
 await page.goto(base+'#curriculum')
 await page.locator('#cur-q').focus()
 await request.fulfill({body:f.body,contentType:'application/json'})
 await page.evaluate(()=>window.late)
 assert.equal(await page.locator('#cur-q:focus').count(),1)
 await page.locator('main a[href="#stage/1"]').click()
 await page.locator('.cur-stage-page').waitFor()
 assert.equal(hits.length,2)
 await page.close()
 assert.deepEqual(unexpected,[])
 assert.deepEqual(errors,[])
 console.log('OK · five synthetic schema-2 classrooms at 320/390/1280; stale, mixed and alternate data refused')
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
