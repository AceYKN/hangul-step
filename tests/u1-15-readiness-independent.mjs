// Release-only #206 audit. Run with cwd the fully built candidate; no fixtures,
// no mocked successful listening, no authored listening transcripts on disk.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
import {readFileSync as read} from 'node:fs'
const {chromium}=createRequire(import.meta.url)('playwright')
const hash=s=>createHash('sha256').update(s).digest('hex')
const packetBytes=read('stages/stage-1.json'), menu=read('curriculum/manifest.json'), html=read('index.html')
const packet=JSON.parse(packetBytes), manifest=JSON.parse(menu), lesson=packet.lessons.find(v=>v.lessonNo===206)
assert.equal(packet.last,206)
const stage=manifest.stages.find(v=>v.stage===1)
assert.equal(stage.sha,hash(packetBytes))
assert(html.toString().includes('createCurriculumPackets("'+hash(menu)+'")'))
const source=lesson.readinessTrial
assert(source,'strict gate requires the candidate with #206 readiness projected')
assert.deepEqual(source.listening,{status:'unmeasured',plannedItems:5})
assert.deepEqual(source.policy,{draftOnly:true,officialEvidence:false,totalScore:false,stage2Unlocked:false,generateCertificate:false})
assert.equal(source.reading.items.length,5)
assert(!packetBytes.toString().includes('s1-exit-listen-'),'unapproved listening question leaked into packet')
assert(!html.toString().includes('s1-exit-listen-'))
assert.equal(manifest.stages.some(v=>v.stage===2),false)
assert.equal(manifest.index.some(v=>v.no>=207),false)
const root='https://u115-trial-independent.invalid/hangul-step/'
const bytes=new Map([[root,{body:html,contentType:'text/html; charset=utf-8'}],
 [root+'curriculum/manifest.json',{body:menu,contentType:'application/json'}],
 [new URL(stage.url,root).href,{body:packetBytes,contentType:'application/json'}]])
const v1=JSON.stringify({records:Array.from({length:116},()=>({round:3,due:0})),mistakes:['0:2','76:2'],step:3})
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,390,1280]){
  const p=await browser.newPage({viewport:{width,height:780},reducedMotion:'reduce',timezoneId:'Asia/Taipei'})
  p.setDefaultTimeout(6500)
  const errors=[],requests=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>requests.push([r.method(),r.url(),r.postData()]))
  await p.addInitScript(v1=>{
   localStorage.setItem('hangul-step.ja','off')
   if(localStorage.getItem('hangul-step.v1')===null)localStorage.setItem('hangul-step.v1',v1)
  },v1)
  await p.route('**/*',r=>r.fulfill(bytes.get(r.request().url())??{status:404}))
  const workspace=p.locator('[data-cur-readiness]')
  const track=k=>workspace.locator('[data-readiness-track="'+k+'"]')
  const l=track('listen'),r=track('read'),w=track('write')
  const save=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])))
  const action=(sel,box)=>box.locator(sel).press('Enter')
  const count=(box,name)=>box.locator('[data-assess-'+name+']').count()
  const chosen=ordinal=>r.locator('[data-assess-choice="'+ordinal+'"]')
  const coach=()=>r.locator('[data-assess-trial-coaching]')
  const textAndNames=()=>r.evaluate(e=>[e.textContent,...Array.from(e.querySelectorAll('*'),n=>n.getAttributeNames().map(k=>n.getAttribute(k))).flat()])
  const beforeFeedback=async()=>{
   assert.equal(await coach().count(),0)
   const exposed=await textAndNames()
   for(const {id,afterAnswer:a} of source.reading.items){
    for(const t of [a.zhPrompt,a.translation,...a.zhChoices,...a.feedback].filter(x=>x.length>=5))
     assert(!exposed.some(v=>v.includes(t)),id+' before confirmation leaked '+t)
   }
  }
  const noScore=async()=>{
   assert.equal(await workspace.locator('[data-right], [data-total-score], [data-official-evidence], [data-stage-unlock]').count(),0)
   const t=await workspace.innerText()
   assert.match(t,/不合计分数或判断是否合格/u)
   assert.match(t,/不提供官方等级或解锁下一阶段/u)
   assert.doesNotMatch(t,/总分[：:]?\s*\d|听力\s*[：:]?\s*(?:0|零)\s*分|已达\s*[1-6]\s*级|已通过阶段验收/u)
   assert.match(await l.innerText(),/听力未测/u)
   assert.equal(await l.locator('audio, [data-assess-play], [data-assess-choice], [data-assess-transcript], [data-assess-summary]').count(),0)
   assert.equal(await w.locator('[data-cap-save],[data-cap-export],[data-cap-reveal],[data-assess-summary]').count(),0)
  }
  await p.goto(root+'#lesson/206')
  await workspace.waitFor()
  assert.deepEqual(await workspace.locator('[data-readiness-track]').evaluateAll(xs=>xs.map(x=>x.dataset.readinessTrack).sort()),['listen','read','write'])
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow at '+width)
  const old=await save()
  await noScore()
  await beforeFeedback()
  // A displayed Korean stem/choices can be answered without ever playing
  // audio; merely selecting a radio must not reveal its Chinese meaning.
  await action('[data-assess-start]',r)
  const q1=source.reading.items[0]
  const ko=await r.locator('[data-assess-passage]').innerText()
  assert.equal(ko,q1.text)
  assert.match(ko,/[가-힣]/u)
  assert.doesNotMatch(ko,/\p{Script=Han}/u)
  assert((await r.innerText()).includes(q1.prompt))
  assert.deepEqual(await r.locator('label.assess-option span').evaluateAll(items=>items.filter(x=>!x.closest('span[lang]')).map(x=>x.textContent)),q1.choices.map(x=>x.label))
  await beforeFeedback()
  const wrong=(q1.correctIndex+1)%4
  await chosen(wrong).press('Space')
  await beforeFeedback()
  await action('[data-assess-commit]',r)
  await coach().waitFor()
  const reveal=await coach().innerText()
  assert(reveal.includes(q1.afterAnswer.translation))
  assert.equal(await coach().locator('li').count(),4)
  for(const reason of q1.afterAnswer.feedback)assert(reveal.includes(reason),q1.id+' missing a reason')
  await action('[data-assess-next]',r)
  await beforeFeedback()
  const q2=source.reading.items[1]
  await chosen(q2.correctIndex).check()
  // Leave second item selected but uncommitted even during a reading submit.
  await action('[data-assess-submit-track]',r)
  const summary=r.locator('[data-assess-summary]')
  await summary.waitFor()
  assert.equal(await summary.getAttribute('data-answered'),'1')
  assert.equal(await summary.getAttribute('data-unanswered'),'4')
  assert.equal(await r.locator('[data-assess-item-result="'+q2.id+'"] [data-assess-trial-coaching]').count(),0)
  await noScore()
  // Independent no-save writing: one cannot self-check an empty or unconfirmed
  // draft. Preserve the original while editing a second draft. Never a grade.
  const first=w.locator('[data-cap-draft="first"]')
  await action('[data-cap-lock]',w)
  assert.equal(await w.locator('[data-cap-rubric]').count(),0)
  const privateFixture='저는 오늘 학교에 가요. 내일 같이 책을 읽어요.'
  await first.fill(privateFixture)
  assert.equal(Number(await w.locator('[data-cap-count="first"]').innerText()),privateFixture.match(/[가-힣]/gu).length)
  await action('[data-cap-lock]',w)
  assert.equal(await w.locator('[data-cap-rubric]').count(),0)
  await w.locator('[data-cap-proof]').check()
  await action('[data-cap-lock]',w)
  assert.equal(await first.getAttribute('readonly'),'')
  assert.equal(new Set(await w.locator('[data-cap-rubric]').evaluateAll(xs=>xs.map(v=>v.dataset.capRubric))).size,5)
  await action('[data-cap-revise]',w)
  await w.locator('[data-cap-draft="second"]').fill('내일 학교 앞에서 만나요.')
  assert.equal(await first.inputValue(),privateFixture)
  await noScore()
  assert.deepEqual(await save(),old,'#206 reading or writing wrote persistent data/mastery')
  assert(!requests.some(v=>v[0]!=='GET'||v[2]?.includes(privateFixture)))
  await p.reload()
  await workspace.waitFor()
  assert.equal(await first.inputValue(),'')
  await beforeFeedback()
  await noScore()
  assert.deepEqual(await save(),old)
  assert.equal(await p.locator('a[href="#lesson/207"]').count(),0)
  await p.goto(root+'#lesson/207')
  await workspace.waitFor({state:'detached'})
  assert(!requests.some(([,s])=>s.includes('/stages/stage-2.json')||s.includes('/audio/')||s.includes('listen-0')))
  assert.deepEqual(errors,[])
  await p.close()
  console.log('PASS width='+width+': #206 Korean-only until commit, 5-item reading has no score, listening unmeasured, writing cleared/not combined, #207 closed')
 }
}finally{await browser.close()}
