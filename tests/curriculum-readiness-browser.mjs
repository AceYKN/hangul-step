// #206 is a reading/writing trial, not a graded exam; the author listening
// material remains private, even in the stage JSON. Real DOM if registered.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'
import {runInNewContext} from 'node:vm'
const {chromium}=createRequire(import.meta.url)('playwright')
const read=f=>readFileSync(f,'utf8')
const sha=s=>createHash('sha256').update(s).digest('hex')
const runtime=read('src/curriculum-readiness.js')
const core=read('src/curriculum-capstone.js')+'\n'+read('src/curriculum-assessment.js')+'\n'+runtime
const release=publishedCurriculumFiles()
const stageText=release.packet.toString('utf8')
const stage=JSON.parse(stageText),actual=stage.lessons.find(x=>x.lessonNo===206)?.readinessTrial
const frozen=process.env.HANGUL_206_FROZEN
const mock=()=>{
 const topic=['월요일','화요일','수요일','목요일','금요일']
 return {version:1,id:'stage1-end-read-listen-write',kind:'stage1-readiness-blueprint',lessonNo:206,officialEvidence:false,
  stage2:{opens:false},reporting:{draftOnly:true,doNotAverage:true,doNotUnlockFromDraft:true,doNotIssueCertificates:true,stage2Unlocked:false},
  lanes:{
   reading:{questionLocale:'ko',coachingLocale:'zh-Hans',coachingGate:'after-committed-answer',
    items:topic.map((t,i)=>({id:'s1-exit-read-0'+(i+1),target:'test-'+i,review:[195,200],
     prompt:'언제 친구를 봐요?',text:t+'에 친구를 봐요.',choices:['월요일','화요일','수요일','목요일'].map(label=>({label})),
     correctIndex:i%4,afterAnswer:{zhPrompt:'哪天见朋友？',zhChoices:['星期一','星期二','星期三','星期四'],
      feedback:['对应原文的日期。','核对这个日期。','再次定位时间。','和段落里的时间比一比。'],translation:'这段测试材料单独说明时间，不参与正式评定。'}}))},
   listening:{state:'unrecorded',items:topic.map(t=>({prompt:'어디에서 만나요?',script:t+'에 우체국에서 만날 거예요.',
    audioEvidence:false,source:'not-recorded-awaiting-licensed-native-speakers'}))},
   writing:{targetLength:{min:80,max:120,metric:'NFC Hangul blocks'},prompt:'请写一条消息给同伴。',
    requirements:['先介绍自己。','说明过去发生的事。','定下未来的时间。','写自己的经历。','逐项核对人和事。'],
    review:[146,195,204],assessmentLabel:'站内写作自查，不计入笔试。'},
   speaking:{status:'口语另练。'}
  }}
}
const f=frozen?read(frozen):null
if(f!==null)assert.equal(sha(f),'486e42066ef7ad1057f2030107ca8de950c3d3a71f5dcd9753facb73130109dd')
const b=f===null?mock():JSON.parse(f)
const {prepare,project}=runInNewContext(runtime+'\nHangulReadiness')
const safe=prepare(b),l={lessonNo:206,lessonId:'stage1-capstone'},need=x=>assert(x,'unapproved trial')
const d=actual??safe
assert.equal(project(d,l,need).officialEvidence,false)
assert.equal(project(d,l,need).totalScore,false)
assert.equal(project(d,l,need).stage2Unlocked,false)
assert.deepEqual(JSON.parse(JSON.stringify(project(d,l,need).listening)),{status:'unmeasured',plannedItems:5})
if(actual&&f)assert.deepEqual(actual,JSON.parse(JSON.stringify(safe)))
for(const mutate of [
 x=>x.stage2.opens=true,x=>x.reporting.doNotAverage=false,x=>x.lanes.listening.items[1].audioEvidence=true,
 x=>x.lanes.reading.coachingGate='before-first-attempt',x=>x.lanes.reading.items[0].choices[1].label='中文选项',
 x=>x.lanes.reading.items[0].afterAnswer.translation='<script>真值</script>'
]){const a=structuredClone(b);mutate(a);assert.throws(()=>prepare(a))}
for(const mutate of [
 x=>x.policy.stage2Unlocked=true,x=>x.policy.totalScore=true,x=>x.listening.status='complete',
 x=>x.listening.items=[{text:'가',answer:'나'}],x=>x.writing.score=100,x=>x.reading.items[0].choices[0].afterAnswer='提前泄露'
]){const a=structuredClone(d);mutate(a);assert.throws(()=>project(a,l,need))}
assert.throws(()=>project(b,l,need))
const rawListen=b.lanes.listening.items.flatMap(q=>[q.script,...(q.afterAnswer?.transcript??[]).map(o=>o.text)]).filter(Boolean)
const body=actual?release.html.toString('utf8'):(
 '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
 '<style>'+read('src/style.css')+'</style><main></main><script>'+core+'\n'+
 'const candidate='+JSON.stringify(d)+';const main=document.querySelector("main");const only=x=>{if(!x)throw Error("bad trial")};'+
 'const view=HangulReadiness.project(candidate,{lessonNo:206,lessonId:"stage1-capstone"},only);'+
 'const esc=value=>{const p=document.createElement("p");p.textContent=value;return p.innerHTML};'+
 'function route(){const h=location.hash;main.replaceChildren();if(h!=="#lesson/206"){main.textContent="尚未开放";return}'+
 'main.innerHTML="<h2 tabindex=\\"-1\\" data-trial-back>第一步</h2><article class=\\"card pad\\" data-cur-readiness></article>";'+
 'HangulReadiness.createMount({no:206,lessonId:"stage1-capstone",edition:1,readinessTrial:view},()=>location.hash===h,{esc,markKo:esc,'+
 'goBackStep:()=>main.querySelector("[data-trial-back]").focus()})(main.querySelector("[data-cur-readiness]"));}'+
 'addEventListener("hashchange",route);route();</script></html>')
for(const x of rawListen)assert(!body.includes(x)&&!JSON.stringify(d).includes(x)&&!stageText.includes(x),'unlicensed listening script leaked')
if(actual){
 const manifest=JSON.parse(release.manifest)
 assert.equal(manifest.stages.at(-1).last,206)
 assert(!manifest.index.some(r=>r.no>=207),'a trial must not open the next stage')
}
const base='http://127.0.0.1:9411/hangul-step/'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const history='hangul-step.curriculum.v1',draftKey='hangul-step.capstone-writing.v1'
const seedHistory=completed=>JSON.stringify({version:1,completed,srs:{194:{dueDate:'2027-02-02'}},speakLogs:{},writingDrafts:{old:'보존'}})
const older=JSON.stringify({v:1,first:'저는 기존 초고를 보관해요.',second:'기존 수정본입니다.',locked:true,seen:true,editing:true,check:{}})
const errors=[],unexpected=[]
try{
 for(const width of [320,390,1280]){
  const completed=Boolean(actual&&width!==390)
  const seed=seedHistory(completed?{206:true}:{})
  const context=await browser.newContext({viewport:{width,height:820}})
  const page=await context.newPage();page.setDefaultTimeout(6500)
  page.on('pageerror',e=>errors.push(e.message))
  await context.route('**/*',route=>{
   const q=route.request(),u=q.url(),path=u.slice(base.length).split('?')[0]
   if(q.method()!=='GET'||!u.startsWith(base)||path.startsWith('audio/')){unexpected.push(q.method()+' '+u);return route.abort()}
   if(!path)return route.fulfill({body,contentType:'text/html; charset=utf-8'})
   if([release.publication.manifest,release.publication.stage1].includes(path))
    return route.fulfill({body:release.files[path],contentType:'application/json'})
   return route.fulfill({status:404})
  })
  await page.addInitScript(({history,seed,draftKey,older})=>{
   localStorage.setItem('hangul-step.ja','off')
   if(!localStorage.getItem(history))localStorage.setItem(history,seed)
   if(!localStorage.getItem(draftKey))localStorage.setItem(draftKey,older)
   window.readinessStorageWrites=[]
   const set=Storage.prototype.setItem
   Storage.prototype.setItem=function(k,v){window.readinessStorageWrites.push(k);return set.call(this,k,v)}
   const drop=Storage.prototype.removeItem
   Storage.prototype.removeItem=function(k){window.readinessStorageWrites.push('-'+k);return drop.call(this,k)}
  },{history,seed,draftKey,older})
  await page.goto(base+'#lesson/206')
  const trial=page.locator('[data-cur-readiness]'),r=trial.locator('[data-readiness-track="read"]'),
   a=trial.locator('[data-readiness-track="listen"]'),w=trial.locator('[data-readiness-track="write"]')
  await trial.waitFor()
  if(actual){
   const pageHeader=page.locator('.cur-classroom > .eyebrow')
   const localCard=page.locator('.cur-classroom .cur-complete')
   assert.equal(await localCard.count(),completed?1:0)
   if(completed){
    assert.match(await pageHeader.innerText(),/✓ 当堂练习已完成/)
    assert.match(await localCard.innerText(),/只记录当堂练习[\s\S]*正式听力仍未测[\s\S]*不代表阶段结业[\s\S]*不解锁第 207 课/)
    assert.equal(await localCard.locator('a[href="#lesson/207"]').count(),0)
   }
  }
  assert.equal(await trial.evaluate(node=>node.scrollWidth>node.clientWidth+2),false)
  assert.match(await a.innerText(),/听力未测/)
  assert.equal(await a.getByRole('button').count(),0)
  assert.equal(await a.locator('audio').count(),0)
  assert.equal(await trial.locator('[data-assessment-track="listen"],[data-assess-play]').count(),0)
  assert.equal(await trial.locator('a[href="#lesson/207"]').count(),0)
  await trial.getByRole('button',{name:'阅读试练',exact:true}).press('Enter')
  assert.equal(await r.evaluate(x=>x===document.activeElement),true)
  await r.locator('[data-assess-start]').press('Enter')
  const item=d.reading.items[0]
  assert((await r.innerText()).includes(item.prompt))
  assert((await r.innerText()).includes(item.text))
  for(const i of d.reading.items)for(const x of Object.values(i.afterAnswer).flat())assert(!(await page.locator('body').innerText()).includes(x),'early coaching leak: '+x)
  const variant=(item.correctIndex+1)%4
  await r.locator('[data-assess-choice]').nth(variant).check()
  assert.equal(await r.locator('[data-assess-trial-coaching]').count(),0)
  await r.locator('[data-assess-commit]').press('Enter')
  const coach=r.locator('[data-assess-item-feedback]')
  for(const x of Object.values(item.afterAnswer).flat())assert((await coach.innerText()).includes(x),'missing answer coaching: '+x)
  assert.equal(await coach.evaluate(node=>node===document.activeElement),true)
  assert((await r.locator('[data-assess-choice]').nth(variant).isDisabled()))
  assert.equal(await r.locator('[data-assess-review-item]').count(),0)
  await r.locator('[data-assess-back]').press('Enter')
  assert(await page.evaluate(()=>document.activeElement.matches('[data-trial-back], .cur-core .cur-ex-row h4')))
  await r.locator('[data-assess-next]').press('Enter')
  const unshown=d.reading.items[1].afterAnswer.translation
  assert(!(await r.innerText()).includes(unshown))
  await r.locator('[data-assess-prev]').press('Enter')
  assert(await r.locator('[data-assess-choice]').nth(variant).isChecked())
  await r.locator('[data-assess-submit-track]').press('Enter')
  assert.equal(await r.locator('[data-right],[data-assess-restart]').count(),0)
  assert.match(await r.innerText(),/不统计正确率/)
  assert(!(await r.innerText()).includes(unshown))
  assert.match(await a.innerText(),/听力未测/)

  const first=w.locator('[data-cap-draft="first"]'), second=w.locator('[data-cap-draft="second"]')
  assert.equal(await first.inputValue(),'')
  assert.equal(await w.locator('[data-cap-export],[data-cap-save],[data-cap-consent]').count(),0)
  const draft='오늘 학교에 가요. 어제는 바빠서 못 갔어요.'
  await first.fill(draft)
  await w.locator('[data-cap-proof]').check()
  await w.locator('[data-cap-lock]').press('Enter')
  assert.equal(await first.inputValue(),draft)
  assert.equal(await first.getAttribute('readonly'),'')
  assert.equal(await w.locator('[data-cap-reveal]').count(),0)
  await w.locator('[data-cap-revise]').press('Enter')
  await second.fill('내일 학교에서 만나요.')
  assert.equal(await first.inputValue(),draft)
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),history),seed)
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),draftKey),older)
  assert.deepEqual(await page.evaluate(()=>window.readinessStorageWrites.filter(k=>/assess|capstone|^hangul-step\.curriculum/.test(k))),[])
  await page.reload();await trial.waitFor()
  assert.equal(await first.inputValue(),'')
  assert.equal(await second.count(),0)
  assert.equal(await r.locator('[data-assess-result]').count(),0)
  await page.goto(base+'#lesson/207')
  await page.getByText(/尚未开放/).first().waitFor()
  assert.equal(await trial.count(),0)
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),history),seed)
  await context.close()
 }
 assert.deepEqual(errors,[])
 assert.deepEqual(unexpected,[])
 console.log('readiness trial: '+(actual?'integrated #206':'isolated fixture')+'; Korean first, feedback only after committing, no aggregate score, listening unmeasured and absent from packet, no text/grade persistence, #207 closed; 320/390/1280 Chromium')
}finally{await browser.close()}
