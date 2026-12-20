// Real Chromium checks with authored data if supplied. On the live preview
// with #204/#205 registered, use the real app and its authenticated packet.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'
import {join} from 'node:path'
import {runInNewContext} from 'node:vm'
const {chromium}=createRequire(import.meta.url)('playwright')
const read=f=>readFileSync(f,'utf8')
const code=read('src/curriculum-capstone.js')
const release=publishedCurriculumFiles()
const stage=JSON.parse(release.packet)
const liveW=stage.lessons.find(x=>x.lessonNo===204)?.capstoneWriting
const liveS=stage.lessons.find(x=>x.lessonNo===205)?.capstoneSpeaking
assert.equal(Boolean(liveW),Boolean(liveS),'both sidecars must be present in the integrated candidate')
const mock=()=>{
 const text='오늘 좋은 날이에요. 친구하고 버스를 기다려요. '
 const a=(id,count)=>{const k=(text.repeat(count)+(id==='low'?'집에 가요.':'저녁에 쉬어요.'));return {id,title:id==='low'?'初稿展示':'改稿展示',text:k,changes:[['组织','按时间调整句子。']],hangulBlocks:(k.match(/[가-힣]/g)||[]).length}}
 return [
  {lessonNo:204,id:'stage1-diary-two-drafts',kind:'stage1-private-writing',officialEvidence:false,status:'test',
   requiredBeforeModels:['own-first-draft','acknowledge-no-model-before-first'],prompt:'写一段虚构小故事。',
   length:{min:80,max:120,target:100,metric:'Hangul syllables'},outline:['先想人物。','再想地点。'],steps:['先写。','再改。'],
   anchors:[a('low',5),a('high',5)],rubric:['facts','order','tense','spacing','register'].map(id=>({id,title:'自查项目',levels:['还没做到','做了一部分','这次做到了']})),
   revisionLog:['找一处调整。'],completion:'这是自查，不计分。'},
  {lessonNo:205,id:'stage1-oral-self-check',kind:'local-oral-self-review',status:'test',evidence:false,scope:'选一项口述。',
   attempt:{transcriptBeforeFirst:false,exampleAfterOwnAttempt:true,recording:{optIn:true,upload:false,defaultOff:true,noMic:'可以出声自练',delete:'丢弃后不计成绩',scope:'只在本页'}},
   dimensions:['task','clear','register','repair'].map(id=>({id,name:'检查项目',guide:['待检查','试说一次','已做自查']})),
   cards:['oral-meal','oral-direction','oral-intro'].map((id,i)=>({id,title:'场景 '+(i+1),prompt:'请先试说。',pre:[155],needs:['说出时间。'],
    model:['이번 주에는 전화해요.','다음 주에는 도서관에 가요.','어제는 친구를 봤어요.'][i],modelWhy:'听者能理解你的意思。'}))}
 ]
}
const author=process.env.HANGUL_CAPSTONE_DRAFT
const [w,s]=liveW?[liveW,liveS]:author?
 ['writing-204.private.json','speaking-205-r2.private.json'].map(f=>JSON.parse(read(join(author,f)))):mock()
const cap=runInNewContext(code+'\nHangulCapstone')
const need=ok=>assert(ok,'invalid capstone payload')
assert.equal(cap.projectWriting(w,{lessonNo:204},need).evidence,false)
assert.equal(cap.projectSpeaking(s,{lessonNo:205},need).evidence,false)
for(const [source,action,method,no] of [
 [w,x=>x.officialEvidence=true,'projectWriting',204],
 [w,x=>x.anchors[0].hangulBlocks=2,'projectWriting',204],
 [w,x=>x.anchors[0].text='<script>가</script>','projectWriting',204],
 [w,x=>x.rubric[0].levels.pop(),'projectWriting',204],
 [w,x=>x.requiredBeforeModels.pop(),'projectWriting',204],
 [s,x=>x.evidence=true,'projectSpeaking',205],
 [s,x=>x.attempt.recording.upload=true,'projectSpeaking',205],
 [s,x=>x.attempt.recording.defaultOff=false,'projectSpeaking',205],
 [s,x=>x.attempt.transcriptBeforeFirst=true,'projectSpeaking',205],
 [s,x=>x.cards[0].pre=null,'projectSpeaking',205],
 [s,x=>x.cards[0].audioUrl='https://example.invalid/','projectSpeaking',205]
]){
 const x=structuredClone(source);action(x);assert.throws(()=>cap[method](x,{lessonNo:no},need),/invalid capstone payload/)
}
const mode=liveW?'integrated #204/#205':'standalone workspace with isolated '+(author?'frozen author':'synthetic')+' inputs'
const html=liveW?release.html.toString('utf8'):('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+
 read('src/style.css')+'</style><main></main><script>'+code+'\n'+
 'const ws='+JSON.stringify(w)+',ss='+JSON.stringify(s)+';\n'+
 'const need=ok=>{if(!ok)throw Error("bad fixture")};const main=document.querySelector("main");function route(){const h=location.hash;'+
 'const to=main.replaceChildren();if(h==="#lesson/204"){main.innerHTML="<article class=\\"card pad cur-capstone\\" data-cap-writing></article>";'+
 'HangulCapstone.createWriting(HangulCapstone.projectWriting(ws,{lessonNo:204},need),()=>location.hash===h)(main.firstChild)}'+
 'if(h==="#lesson/205"){main.innerHTML="<article class=\\"card pad cur-capstone\\" data-cap-speaking></article>";'+
 'HangulCapstone.createSpeaking(HangulCapstone.projectSpeaking(ss,{lessonNo:205},need),()=>location.hash===h)(main.firstChild)}'+
 'if(h==="#lesson/200")main.textContent="第 200 课";}route();addEventListener("hashchange",route);</script></html>')
const base='http://127.0.0.1:9777/hangul-step/'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
 args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']})
const drafts='hangul-step.capstone-writing.v1',history='hangul-step.curriculum.v1'
const saved=JSON.stringify({version:1,completed:{172:{lessonId:'l1-third-person-hope'}},srs:{173:{dueDate:'2027-02-14'}},
 speakLogs:{old:'unchanged'},writingDrafts:{old:'unchanged'}})
const errors=[],badRequests=[]
try{
 for(const width of [320,390,1280]){
  const context=await browser.newContext({viewport:{width,height:820},acceptDownloads:true})
  const page=await context.newPage()
  page.setDefaultTimeout(5200)
  page.on('pageerror',e=>errors.push(e.message))
  await context.route('**/*',route=>{
   const req=route.request(),url=req.url()
   if(req.method()!=='GET'||!url.startsWith(base)){badRequests.push(req.method()+' '+url);return route.abort()}
   const path=url.slice(base.length).split('?')[0]
   if(!path)return route.fulfill({body:html,contentType:'text/html; charset=utf-8'})
   if([release.publication.manifest,release.publication.stage1].includes(path))
    return route.fulfill({body:release.files[path],contentType:'application/json'})
   return route.fulfill({status:404})
  })
  await context.addInitScript(({history,saved})=>{
   const media=navigator.mediaDevices
   const deviceCall=media.getUserMedia.bind(media)
   window.requestsForMic=0;window.tracks=[];window.micMode='reject';window.exportedUrls=[]
   media.getUserMedia=async (...args)=>{
    ++window.requestsForMic
    if(window.micMode==='reject')throw new DOMException('test denial','NotAllowedError')
    if(window.micMode==='no-device')throw new DOMException('test absent','NotFoundError')
    if(window.micMode==='late')await new Promise(resolve=>window.allowLate=resolve)
    const stream=await deviceCall(...args)
    window.tracks.push(...stream.getTracks())
    return stream
   }
   const make=URL.createObjectURL.bind(URL),drop=URL.revokeObjectURL.bind(URL)
   URL.createObjectURL=blob=>{const u=make(blob);window.exportedUrls.push(u);return u}
   URL.revokeObjectURL=u=>{window.exportedUrls=window.exportedUrls.filter(x=>x!==u);drop(u)}
   if(localStorage.getItem(history)===null)localStorage.setItem(history,saved)
   localStorage.setItem('hangul-step.ja','off')
  },{history,saved})
  const next=async n=>{await page.goto(base+'#lesson/'+n)}
  const wBox=page.locator('[data-cap-writing]'),sBox=page.locator('[data-cap-speaking]')
  const anchorModel=wBox.locator('.cur-cap-model')
  const spModel=sBox.locator('.cur-cap-model')
  const first=wBox.locator('[data-cap-draft="first"]'), second=wBox.locator('[data-cap-draft="second"]')
  const trackStates=()=>page.evaluate(()=>window.tracks.map(t=>t.readyState))
  const get=k=>page.evaluate(k=>localStorage.getItem(k),k)
  const overflow=box=>box.evaluate(node=>node.scrollWidth>node.clientWidth+2)
  await next(204);await wBox.waitFor()
  assert.equal(await overflow(wBox),false)
  assert.equal(await anchorModel.count(),0)
  assert.equal(await wBox.locator('[data-cap-rubric]').count(),0)
  assert.equal(await wBox.locator('[data-cap-save]').isDisabled(),true)
  const a='안녕 1?\n가 개인 초고예요.',b='개정한 문장입니다.'
  await first.fill(a);assert.equal(await get(drafts),null)
  assert.equal(await wBox.locator('[data-cap-count="first"]').textContent(),String((a.normalize('NFC').match(/[가-힣]/g)||[]).length))
  await wBox.locator('[data-cap-lock]').press('Enter')
  assert.equal(await anchorModel.count(),0)
  assert.equal(await wBox.locator('[data-cap-rubric]').count(),0)
  await wBox.locator('[data-cap-proof]').check()
  await first.dispatchEvent('compositionstart')
  await wBox.locator('[data-cap-lock]').press('Space')
  assert.equal(await wBox.locator('[data-cap-rubric]').count(),0)
  await first.dispatchEvent('compositionend')
  await wBox.locator('[data-cap-lock]').press('Space')
  assert.equal(await first.getAttribute('readonly'),'')
  assert.equal(await wBox.locator('[data-cap-rubric]').count(),15)
  assert.equal(await anchorModel.count(),0)
  assert.equal(await wBox.locator('[data-cap-self]').evaluate(el=>el===document.activeElement),true)
  await wBox.locator('[data-cap-rubric]').first().check()
  await wBox.locator('[data-cap-reveal]').press('Enter')
  assert.deepEqual(await anchorModel.allTextContents(),w.anchors.map(a=>a.text))
  assert.equal(await wBox.locator('[data-cap-read]').evaluate(el=>el===document.activeElement),true)
  await wBox.locator('[data-cap-revise]').press('Enter')
  await second.fill(b)
  assert.equal(await first.inputValue(),a)
  assert.equal(await get(drafts),null)
  await wBox.locator('[data-cap-consent]').check()
  await wBox.locator('[data-cap-save]').press('Enter')
  const store=JSON.parse(await get(drafts))
  assert.deepEqual([store.first,store.second,store.seen],[a,b,true])
  await page.reload();await wBox.waitFor()
  assert.equal(await first.inputValue(),a)
  assert.equal(await second.inputValue(),b)
  assert.equal(await anchorModel.count(),0)
  assert.match(await wBox.locator('[data-cap-reveal]').innerText(),/已看过/)
  if(width===1280){
   const download=page.waitForEvent('download')
   await wBox.locator('[data-cap-export]').press('Enter')
   const file=await download
   assert.equal(file.suggestedFilename(),'hangul-step-204.txt')
   assert.equal(read(await file.path()),'初稿\n'+a+'\n\n二稿\n'+b+'\n')
  }
  page.once('dialog',d=>d.dismiss())
  await wBox.locator('[data-cap-clear]').press('Enter')
  assert.equal(await first.inputValue(),a)
  page.once('dialog',d=>d.accept())
  await wBox.locator('[data-cap-clear]').press('Enter')
  assert.equal(await first.inputValue(),'')
  assert.equal(await get(drafts),null)
  assert.equal(await get(history),saved)

  await next(205);await sBox.waitFor()
  assert.equal(await overflow(sBox),false)
  assert.equal(await page.evaluate(()=>window.requestsForMic),0)
  assert.equal(await spModel.count(),0)
  const record=sBox.locator('[data-cap-record]'),consent=sBox.locator('[data-cap-mic-consent]')
  const ready=sBox.locator('[data-cap-oral-status]')
  assert(await record.isDisabled())
  await consent.check()
  await record.press('Enter')
  await ready.filter({hasText:/没有取得麦克风权限/}).waitFor()
  assert.equal(await page.evaluate(()=>window.requestsForMic),1)
  assert.equal(await spModel.count(),0)
  await page.evaluate(()=>window.micMode='no-device')
  await record.press('Enter')
  await ready.filter({hasText:/没有可用设备/}).waitFor()
  assert.equal(await page.evaluate(()=>window.requestsForMic),2)
  await sBox.locator('[data-cap-tried]').press('Enter')
  assert.equal(await sBox.locator('[data-cap-dimension]').count(),12)
  assert.equal(await spModel.count(),0)
  await sBox.locator('[data-cap-oral-model]').press('Enter')
  assert.deepEqual(await spModel.allTextContents(),[s.cards[0].model])
  await sBox.locator('select').selectOption('1')
  assert.equal(await spModel.count(),0)
  assert(await record.isDisabled())
  assert.equal(await sBox.locator('[data-cap-dimension]').count(),0)

  await page.evaluate(()=>window.micMode='ok')
  await consent.check()
  await record.press('Enter')
  await ready.filter({hasText:/正在录音，/}).waitFor()
  assert(await page.evaluate(()=>window.tracks.some(t=>t.readyState==='live')))
  await page.waitForTimeout(750)
  await record.press('Enter')
  await sBox.locator('audio').waitFor()
  await page.waitForFunction(()=>document.querySelector('[data-cap-speaking] audio')?.readyState>=1)
  assert((await trackStates()).every(x=>x==='ended'))
  const firstClip=await sBox.locator('audio').getAttribute('src')
  assert.match(firstClip,/^blob:/)
  page.once('dialog',d=>d.dismiss())
  await sBox.locator('[data-cap-discard]').press('Enter')
  assert.equal(await sBox.locator('audio').count(),1)
  page.once('dialog',d=>d.accept())
  await sBox.locator('[data-cap-discard]').press('Enter')
  assert.equal(await sBox.locator('audio').count(),0)
  assert.equal(await page.evaluate(u=>window.exportedUrls.includes(u),firstClip),false)
  await page.evaluate(()=>window.micMode='late')
  await record.press('Enter')
  await ready.filter({hasText:/等待麦克风权限/}).waitFor()
  await record.press('Enter')
  await page.evaluate(()=>window.allowLate())
  await page.waitForFunction(()=>window.tracks.length>1&&window.tracks.every(t=>t.readyState==='ended'))
  assert.equal(await sBox.locator('audio').count(),0)
  await page.evaluate(()=>window.micMode='ok')
  await record.press('Enter')
  await ready.filter({hasText:/正在录音，/}).waitFor()
  await next(200)
  await page.waitForFunction(()=>window.tracks.every(t=>t.readyState==='ended'))
  assert.equal(await get(history),saved)
  assert.equal(await get(drafts),null)
  await context.close()
 }
 assert.deepEqual(errors,[])
 assert.deepEqual(badRequests,[])
 console.log('capstone writing/speaking: '+mode+'; 320/390/1280; no autosave, no premature model, IME, restore/export/delete, real Chromium fake mic, denial/no-device, stop/discard/late permission/navigation; no networks or progress writes')
}finally{await browser.close()}
