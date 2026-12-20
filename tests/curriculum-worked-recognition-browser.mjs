// Real published lesson, with archived v1 c3 evidence. The test uses an
// isolated browser profile; it never reads an account's actual progress.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import {createServer} from 'node:http'
import {join} from 'node:path'

const {chromium}=createRequire(import.meta.url)('playwright')
const digest=body=>createHash('sha256').update(body).digest('hex')
// A fixture follows its OWN shipped shell, never the other checkout's
// policy or a frozen alias in place of selected immutable bytes.
function snapshot(root){
 const read=path=>readFileSync(join(root,path))
 const html=read('index.html')
 const pin=html.toString('utf8').match(/^const curriculumPackets=createCurriculumPackets\("([a-f0-9]{64})"(?:,undefined,"(content-addressed)")?\)\r?$/m)
 assert(pin,'fixture shell must pin its curriculum manifest: '+root)
 const [,sha,mode]=pin
 if(existsSync(join(root,'curriculum-publication.json'))){
  const policy=JSON.parse(read('curriculum-publication.json'))
  assert.equal(policy.mode,mode??'legacy','shell must follow its publication mode')
  assert.equal(policy.active,mode?sha:null,'shell must pin its policy-selected manifest')
 }
 const manifestPath=mode?'curriculum-assets/manifest.'+sha+'.json':'curriculum/manifest.json'
 const manifest=read(manifestPath)
 assert.equal(digest(manifest),sha,'fixture manifest must match its shell pin')
 const entry=JSON.parse(manifest).stages.find(e=>e.stage===1)
 assert.match(entry?.sha??'',/^[a-f0-9]{64}$/)
 const path=mode?'curriculum-assets/stage-1.'+entry.sha+'.json':'stages/stage-1.json'
 const url=mode?path:path+'?v='+entry.sha.slice(0,16)
 assert.equal(entry.url,'./'+url,'fixture must serve the selected packet URL exactly')
 const packet=read(path)
 assert.equal(packet.length,entry.bytes)
 assert.equal(digest(packet),entry.sha,'fixture packet must match selected manifest')
 return {stage:JSON.parse(packet),files:new Map([['index.html',html],[manifestPath,manifest],[url,packet]])}
}
const current=snapshot(process.env.HANGUL_C3_CURRENT_DIR||'.')
const legacy=process.env.HANGUL_C3_LEGACY_DIR&&snapshot(process.env.HANGUL_C3_LEGACY_DIR)
const L=current.stage.lessons.find(l=>l.lessonNo===117),next=current.stage.lessons.find(l=>l.lessonNo===118)
assert.equal(L.lessonId,'l1-sov-word-order')
assert.equal(L.edition,1)
const server=createServer((req,res)=>{
 const m=req.url.match(/^\/(current|legacy)\/(.*)$/)
 const path=m?.[2]||'index.html'
 const bytes=m&&(m[1]==='legacy'?legacy:current)?.files.get(path)
 if(!bytes)return res.writeHead(404).end()
 return res.writeHead(200,{'Content-Type':path==='index.html'?'text/html; charset=utf-8':'application/json; charset=utf-8'}).end(bytes)
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const origin='http://127.0.0.1:'+server.address().port+'/'
const key='hangul-step.curriculum.v1',worked=L.lessonId+':c3:read:1'
const D0='2026-12-27',D1='2026-12-28',D2='2026-12-29'
const widths=process.env.HANGUL_C3_TEST_WIDTHS?.split(',').map(Number)||[320,390,1280]
const errors=[]
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 for(const width of widths){
  const context=await browser.newContext({viewport:{width,height:810},timezoneId:'Asia/Taipei',reducedMotion:'reduce'})
  const page=await context.newPage()
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(4500)
  await page.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
  const date=d=>page.clock.setFixedTime(new Date(d+'T23:45:00+08:00'))
  const raw=()=>page.evaluate(k=>localStorage.getItem(k),key)
  const read=async()=>JSON.parse(await raw())
  const go=async(hash,rev='current',css='.cur-classroom h1')=>{
   await page.goto(origin+rev+'/#'+hash)
   await page.locator(css).waitFor()
  }
  const button=async(l,i,correct=true)=>{
   const answer=l.checks[i].choices.find(o=>o.correct===correct).text
   const choices=page.locator('[data-ex-idx="'+i+'"] [data-cur-choice]')
   const labels=await choices.allTextContents()
   assert.equal(labels.filter(s=>s===answer).length,1)
   return choices.nth(labels.indexOf(answer))
  }
  const pick=async(l,i)=>{await (await button(l,i)).click()}
  const compose=async(l)=>{
   await page.locator('[data-cur-input]').fill(l.production.accepted[0])
   await page.locator('[data-cur-submit]').click()
   await page.locator('.cur-complete').waitFor()
  }
  const pageFits=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)
  const panel=page.locator('#transfer-curriculum')
  const openBackup=async(rev='current')=>{
   await go('backup',rev,'.backup summary')
   const detail=panel.locator('..')
   if(await detail.getAttribute('open')===null)await page.locator('.backup summary').click()
  }
  const download=async(rev='current')=>{
   await openBackup(rev)
   const status=panel.locator('[data-message]')
   const control=panel.locator('a')
   await Promise.race([control.waitFor(),status.filter({hasText:/记录格式不符|无法核对/}).waitFor()])
   assert.doesNotMatch(await status.textContent(),/记录格式不符|无法核对/,'the historical due summary must still pass backup validation')
   const ready=page.waitForEvent('download')
   await control.click()
   return readFileSync(await (await ready).path(),'utf8')
  }
  const upload=contents=>panel.locator('input').setInputFiles({name:'saved.json',mimeType:'application/json',buffer:Buffer.from(contents)})
  const restore=async(contents,rev='current')=>{
   await openBackup(rev)
   await panel.locator('a').waitFor()
   const before=await raw()
   await upload(contents)
   await panel.locator('[data-preview]').waitFor()
   assert.equal(await raw(),before)
   await panel.locator('[data-yes]').click()
   await panel.locator('[data-message]').filter({hasText:'已替换进阶课程进度'}).waitFor()
   await panel.locator('a').waitFor()
  }

  await date(D0)
  const first=legacy?'legacy':'current'
  // If an actual old deployment snapshot is supplied, produce the historical
  // artifacts using its real screens and downloads. Otherwise, reproduce the
  // same valid schema-1 attempt with the shared engine and legacy token shape.
  await go('lesson/118',first)
  await pick(next,0)
  await go('lesson/117',first)
  if(legacy)await pick(L,2)
  else await page.evaluate(({key,worked,id,D0})=>{
   const R=window.HangulRetrieval,store=JSON.parse(localStorage.getItem(key))
   const retrieval=R.recordAttempt(R.createRetrievalState(),{lessonId:id,pointId:'c3',skill:'read',edition:1,
    zone:'Asia/Taipei',day:D0,taskId:'c3',correct:true,answerShown:true,submissionId:JSON.stringify([worked,'c3',D0,0])}).state
   const target=retrieval.targets[worked],row=target.history.at(-1)
   Object.assign(row,{mode:'recognition',category:'recognition'})
   store.srs[117]={title:'谁在看谁',dueDate:target.dueDate,round:target.round,retrieval}
   localStorage.setItem(key,JSON.stringify(store))
  },{key,worked,id:L.lessonId,D0})
  const old=await read(),oldRaw=await raw(),oldC3=old.srs[117].retrieval.targets[worked]
  assert.equal(oldC3.dueDate,D1)
  const oldFile=await download(first),oldData=JSON.parse(oldFile).data
  assert.equal(await raw(),oldRaw)
  assert.deepEqual(oldData.srs[117].retrieval.targets[worked],oldC3)
  await date(D1)
  const hub=rev=>go('curriculum',rev,'.cur-hub h1')
  const due117=page.locator('.cur-due [href="#lesson/117/review"]')
  const due118=page.locator('.cur-due [href="#lesson/118/review"]')
  if(legacy){
   await hub('legacy');await due117.waitFor()
   await due117.click();await page.locator('[data-review-id=c3]').waitFor()
  }
  // Confirm a historical backup in the upgraded runtime; retain c3 and its
  // due date in the archive without making it a live review card.
  await restore(oldFile)
  const imported=await read(),importedRaw=await raw()
  assert.deepEqual(imported.srs[117].retrieval,old.srs[117].retrieval)
  assert.deepEqual(imported.srs[118],old.srs[118])
  await hub('current')
  await due118.waitFor()
  assert.equal(await due117.count(),0)
  await go('lesson/117/review')
  assert.match(await page.locator('.cur-scheduled h1').innerText(),/暂时不需要重做/)
  assert.equal(await raw(),importedRaw)
  await go('lesson/117')
  const shown=page.locator('[data-cur-worked-recognition=c3]')
  await shown.getByText('跟着示范辨认').waitFor()
  assert.match(await shown.innerText(),/不计独立成绩，也不新增复习安排/)
  assert.match(await page.locator('.cur-ex-row').nth(3).innerText(),/사자가 원숭이를 봐요\./)
  assert(await pageFits())
  const c3=page.locator('[data-ex-idx="2"]'),wrong=await button(L,2,false)
  await wrong.press('Enter')
  await c3.locator('.bad').waitFor()
  assert.equal(await wrong.getAttribute('aria-describedby'),'cur-diagnosis-2')
  assert(await wrong.evaluate(el=>el===document.activeElement))
  assert.equal(await raw(),importedRaw)
  await (await button(L,2)).press('Enter')
  await c3.locator('.good').waitFor()
  assert(await c3.locator('.good').evaluate(el=>el===document.activeElement))
  assert.equal(await raw(),importedRaw)

  // First-try success must still not label the whole lesson independent.
  // A missed c3 alone would already suppress it in the old release.
  await page.reload()
  await shown.waitFor()
  await (await button(L,2)).press('Enter')
  await c3.locator('.good').waitFor()
  assert.equal(await raw(),importedRaw)

  // Old c3 is chronologically earlier than all new actionable targets. Within
  // backups its due date must survive; classroom+hub must ignore it.
  await pick(L,0);await pick(L,1);await compose(L)
  assert.match(await page.locator('.cur-complete').innerText(),new RegExp('下次复习：'+D2))
  const mixed=await read()
  assert.equal(mixed.completed[117].independent,false)
  assert.deepEqual(mixed.srs[117].retrieval.targets[worked],oldC3)
  assert.deepEqual(mixed.srs[118],imported.srs[118])
  assert.equal(mixed.srs[117].retrieval.targets[L.lessonId+':p1:write:1'].dueDate,D2)
  await hub('current')
  assert.equal(await due117.count(),0)
  const mixedFile=await download()
  assert.equal(JSON.parse(mixedFile).data.srs[117].dueDate,D1)
  const {checksum,...body}=JSON.parse(mixedFile)
  assert.equal(checksum,createHash('sha256').update(JSON.stringify(body)).digest('hex'))

  // Restore a current exported backup into the unmodified validator, if
  // available. Also restore in the current UI and prove D1 still works.
  if(legacy){
   await restore(mixedFile,'legacy')
   assert.deepEqual((await read()).srs[117].retrieval,mixed.srs[117].retrieval)
  }
  await restore(mixedFile)
  assert.deepEqual((await read()).srs[117].retrieval,mixed.srs[117].retrieval)
  assert.deepEqual((await read()).completed[117],mixed.completed[117])
  await date(D2)
  await hub('current')
  await due117.click()
  await page.locator('[data-review-id=d1]').waitFor()
  await page.locator('#cur-review-answer').fill(L.revisit[0].accepted[0])
  await page.locator('[data-review-check]').click()
  await page.getByRole('heading',{name:'独立写对了'}).waitFor()
  const reviewed=await read(),r=reviewed.srs[117].retrieval
  assert.deepEqual(r.targets[worked],oldC3)
  assert.deepEqual(r.seenSubmissions.slice(0,old.srs[117].retrieval.seenSubmissions.length),old.srs[117].retrieval.seenSubmissions)
  assert.equal(r.targets[L.lessonId+':p1:write:1'].history.at(-1).taskId,'d1')
  assert.equal(r.targets[L.lessonId+':p1:write:1'].round,1)
  assert.deepEqual(reviewed.completed[117],mixed.completed[117])
  // Re-export after a scheduled save too; the serializer remains strict.
  await download()
  if(legacy){
   // Preserve an old completion the old app genuinely recorded as
   // independent. It is a historical receipt, never a new mastery claim.
   await page.evaluate(k=>localStorage.removeItem(k),key)
   await date(D0)
   await go('lesson/117','legacy')
   for(const i of [0,1,2])await pick(L,i)
   await compose(L)
   const past=(await read()).completed[117],pastFile=await download('legacy')
   assert.equal(past.independent,true)
   const archived=JSON.parse(pastFile).data
   await date(D1)
   await restore(pastFile)
   assert.deepEqual((await read()).completed[117],past)
   assert.deepEqual(JSON.parse(await download()).data,archived)
   const preserved=await raw()
   await go('lesson/117')
   for(const i of [0,1,2])await pick(L,i)
   await compose(L)
   assert.equal(await raw(),preserved)
  }
  await context.close()
  console.log('OK · '+width+'px #117 guided-only keyboard, isolated #118, '+(legacy?'real old/new':'legacy-shape')+' backup roundtrip and D1')
 }
 assert.deepEqual(errors,[])
}finally{
 await browser?.close()
 await new Promise(resolve=>server.close(resolve))
}
