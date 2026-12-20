// Full prior → appended, pinned release on the same browser origin.
// Run after build.mjs. Only the older prefix is reconstructed; no authoring
// fixtures are used for the new packet, its exercises, or its save state.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import {readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const r=f=>readFileSync(f,'utf8')
const sha=s=>createHash('sha256').update(s).digest('hex')
const packet=r('stages/stage-1.json'),catalog=r('curriculum/manifest.json')
const shell=r('index.html'),newPacket=JSON.parse(packet),newCatalog=JSON.parse(catalog)
assert.deepEqual(newPacket.lessons.filter(l=>l.lessonNo>=188&&l.lessonNo<=194).map(l=>l.lessonNo),[188,189,190,191,192,193,194])
const previous=newPacket.lessons.filter(l=>l.lessonNo<=187)
const snapshot=process.env.HANGUL_U113_PREVIOUS_PACKET
const oldPacket=snapshot?r(snapshot):JSON.stringify({...newPacket,last:187,lessons:previous})+'\n'
if(snapshot){
 const old=JSON.parse(oldPacket)
 assert.equal(old.last,187)
 assert.deepEqual(old.lessons,previous,'release must not rewrite already-live lesson data')
}
const oldDigest=sha(oldPacket)
const oldCatalog=JSON.stringify({...newCatalog,index:newCatalog.index.filter(l=>l.no<=187),stages:newCatalog.stages.map(s=>s.stage!==1?s:
 {...s,last:187,count:71,units:12,sha:oldDigest,bytes:Buffer.byteLength(oldPacket),url:'./stages/stage-1.json?v='+oldDigest.slice(0,16)})},null,1)+'\n'
const pin=s=>'createCurriculumPackets("'+sha(s)+'")'
assert(shell.includes(pin(catalog)))
const oldShell=shell.replace(pin(catalog),pin(oldCatalog))
const key='hangul-step.curriculum.v1',v1='hangul-step.v1'
const old=JSON.stringify({records:Array.from({length:116},()=>({round:3,due:0})),mistakes:['0:2','76:2'],step:1})
const base='https://u113-progress.invalid/hangul-step/'
const tokens=s=>'|'+(s.normalize('NFC').match(/[가-힣]+/gu)??[]).join('|')+'|'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:800},timezoneId:'Asia/Taipei',reducedMotion:'reduce'})
  page.setDefaultTimeout(5000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  let legacy=true
  const serve=(route,body,type)=>route.fulfill({body,contentType:type})
  await page.route('**/*',route=>{
   const u=route.request().url()
   if(u===base)return serve(route,legacy?oldShell:shell,'text/html; charset=utf-8')
   if(u===base+'curriculum/manifest.json')return serve(route,legacy?oldCatalog:catalog,'application/json')
   if(u===new URL((legacy?JSON.parse(oldCatalog):newCatalog).stages.find(s=>s.stage===1).url,base).href){
    return serve(route,legacy?oldPacket:packet,'application/json')
   }
   return route.abort() // no media in this progress test
  })
  await page.addInitScript(({key,untouched})=>{
   if(localStorage.getItem(key)===null)localStorage.setItem(key,untouched)
   localStorage.setItem('hangul-step.ja','off')
  },{key:v1,untouched:old})
  await page.clock.setFixedTime(new Date('2026-12-27T23:58:00+08:00'))
  const saved=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const legacySave=()=>page.evaluate(k=>localStorage.getItem(k),v1)
  const open=async no=>{
   await page.goto(base+'#lesson/'+no)
   await page.locator('.cur-classroom h1').waitFor()
  }
  const passChecks=async l=>{
   for(const [i,c]of l.checks.entries()){
    const options=page.locator('[data-ex-idx="'+i+'"] [data-cur-choice]')
    const labels=await options.allTextContents(),answer=c.choices.find(o=>o.correct).text
    assert.equal(labels.filter(x=>x===answer).length,1)
    await options.nth(labels.indexOf(answer)).click()
   }
  }
  const submit=async a=>{
   await page.locator('[data-cur-input]').fill(a)
   await page.locator('[data-cur-submit]').click()
  }
  const oldLesson=previous.at(-1)
  await open(187)
  await passChecks(oldLesson)
  await submit(oldLesson.production.accepted[0])
  await page.locator('.cur-complete').waitFor()
  const before=await saved()
  assert.equal(before.completed[187].lessonId,oldLesson.lessonId)
  assert.equal(before.completed[187].independent,true)
  assert(before.srs[187].retrieval.targets)
  assert.equal(await legacySave(),old)
  legacy=false
  await page.reload()
  await page.locator('.cur-complete').waitFor()
  assert.deepEqual(await saved(),before,'old current-stage completion and retrieval after packet upgrade')
  await page.locator('.cur-classroom a[href="#lesson/188"]').click()
  const l=newPacket.lessons.find(x=>x.lessonNo===188)
  await page.locator('.cur-classroom h1').filter({hasText:l.title}).waitFor()
  assert.equal(await page.locator('[data-ja-note]').count(),0)
  const independent=[l.production,...l.revisit,...l.repairVariants].flatMap(t=>t.accepted.flatMap(a=>{
   const [x,y,z,...f]=a.split(' ')
   return [x,y,z,f.join(' ')]
  }))
  assert.equal(new Set(independent).size,24)
  const guard=async (userText='')=>{
   const reads=await page.locator('main').evaluate((el,own)=>[el.textContent,
    ...[...el.querySelectorAll('*')].flatMap(t=>t.getAttributeNames().filter(k=>
     !(k==='value'&&t.hasAttribute('data-cur-input')&&t.getAttribute(k)===own)
    ).map(k=>t.getAttribute(k)))],userText)
   // The UI intentionally repeats the learner's submission. Exclude that one
   // exact echo, never any unsubmitted field or hidden key in DOM metadata.
   if(userText)reads[0]=reads[0].replace('你写了「'+userText+'」','')
   for(const a of independent)assert(!reads.some(s=>tokens(s).includes(tokens(a))),'cell prematurely visible: '+a)
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow at '+width)
  }
  await guard()
  await passChecks(l)
  await guard()
  const good=l.production.accepted.at(-1)
  const partial=good.split(' ').slice(0,-2).join(' ')
  await submit(partial) // only 3/4 fields: record a miss, not a pass
  assert.equal(await page.locator('.cur-complete').count(),0)
  const miss=await saved()
  assert.equal(miss.completed[188],undefined)
  assert.deepEqual(miss.srs[187],before.srs[187])
  const newWrite=Object.values(miss.srs[188].retrieval.targets).find(t=>t.skill==='write')
  assert(newWrite&&newWrite.round===0&&newWrite.transferPassed===false)
  assert.equal(newWrite.history.at(-1).result,'miss')
  await page.locator('.cur-backstep summary').click()
  await page.locator('[data-cur-hint]').click()
  await guard(partial)
  await submit(good.normalize('NFD'))
  await page.locator('.cur-complete').waitFor()
  const after=await saved()
  assert.equal(after.completed[188].lessonId,l.lessonId)
  assert.equal(after.completed[188].independent,false)
  assert.deepEqual(after.completed[187],before.completed[187])
  assert.deepEqual(after.srs[187],before.srs[187])
  assert.equal(await legacySave(),old,'old v1 save byte identical')
  await page.reload()
  await page.locator('.cur-complete').waitFor()
  assert.deepEqual(await saved(),after)
  assert.deepEqual(errors,[])
  await page.close()
  console.log('OK',width,'preserved v1 and #187 SRS; #188 all 24 cells hidden; 3/4 forms fail; corrected NFD survives reload')
 }
}finally{await browser.close()}
