// Checks actual lesson routes with a compiled release or explicit private
// author input injected into byte-pinned TEST responses. Playback events in
// this test are mocks; physical audio duration and decode are separate gates.
import assert from 'node:assert/strict'
import {publishedCurriculumFiles,readLegacyCurriculumFixture as read} from './lib/curriculum-files.mjs'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import {runInNewContext} from 'node:vm'
const sha=b=>createHash('sha256').update(b).digest('hex')
const project=runInNewContext(read('src/curriculum-long-listen.js','utf8')+'\n;projectLongListeningPractice')
const passageId={201:['s1-long-time-01','s1-long-route-02'],203:['s1-long-topic-03','s1-long-order-04']}
let html=read('index.html','utf8'),raw=read('stages/stage-1.json','utf8'),menu=read('curriculum/manifest.json','utf8')
const data=JSON.parse(raw),manifest=JSON.parse(menu),file=process.env.HANGUL_LONG_LISTEN_SOURCE
const rows=data.lessons.filter(l=>[201,203].includes(l.lessonNo))
assert.deepEqual(rows.map(l=>l.lessonNo),[201,203])
const standalone=rows.every(l=>!l.longListeningPractice)
if(standalone&&!file){
 console.log('SKIP · no published long listening attachment or explicit private test source')
 process.exit(0)
}
if(standalone){
 const sourceBytes=read(file),source=JSON.parse(sourceBytes)
 assert(source.kind==='stage1-long-listen-follow-up'&&source.items.length===4)
 if(process.env.HANGUL_LONG_LISTEN_SHA)assert.equal(sha(sourceBytes),process.env.HANGUL_LONG_LISTEN_SHA)
 for(const l of rows){
  const {slot}=source.placement.find(p=>p.lessonNo===l.lessonNo)
  l.longListeningPractice={schema:1,slot,title:source.title,intro:source.intro,
   items:source.items.filter(q=>passageId[l.lessonNo].includes(q.id)).toReversed().map(q=>({...q,
    audio:{source:'tts',status:'practice-ready',evidence:false,seconds:32,script:q.audio.script}
   }))}
 }
 raw=JSON.stringify(data)+'\n'
 const ver=sha(raw),entry=manifest.stages.find(e=>e.stage===1)
 Object.assign(entry,{sha:ver,bytes:Buffer.byteLength(raw),url:'./stages/stage-1.json?v='+ver.slice(0,16)})
 const updated=JSON.stringify(manifest)
 const needle='createCurriculumPackets("'+sha(menu)+'")'
 assert(html.includes(needle))
 html=html.replace(needle,'createCurriculumPackets("'+sha(updated)+'")')
 menu=updated
}
const guard=t=>{if(!t)throw Error('long listening packet denied')}
for(const l of rows){
 const t=l.longListeningPractice
 const p=project(t,l,guard)
 assert.deepEqual(Array.from(p.items,q=>q.id),passageId[l.lessonNo])
 assert.deepEqual(Array.from(project({...t,items:[...t.items].reverse()},l,guard).items,q=>q.id),passageId[l.lessonNo])
 for(const mutate of [
  v=>v.items[0]=v.items[1],v=>v.items[0].id=passageId[l.lessonNo===201?203:201][0],
  v=>v.items[0].audio.seconds=19.999,v=>v.items[0].audio.seconds=45.001,
  v=>v.items[0].audio.source='not-recorded',v=>v.items[0].audio.status='unmeasured',
  v=>v.items[0].audio.evidence=true,v=>v.items[0].audio.url='https://invalid.example/',
  v=>v.items[0].audio.script[0].speaker='B',
  v=>v.items[0].prompt=v.items[0].choices[0].label,
  v=>v.intro=v.items[0].choices[0].label,
  v=>v.items[0].evidence[0].start='가나다라마바사아자차',
  v=>v.items[0].review.push(207),v=>v.items[0].correctIndex=3
 ]){
  const bad=structuredClone(t);mutate(bad)
  assert.throws(()=>project(bad,l,guard),/packet denied/u)
 }
 assert.throws(()=>project(t,{...l,lessonNo:206},guard),/packet denied/u)
}
const root='https://long-listen-practice.invalid/hangul-step/'
const released=standalone?null:publishedCurriculumFiles()
if(released)assert.equal(released.packet.toString('utf8'),raw)
const files=new Map([[root,{body:released?.html??html,contentType:'text/html; charset=utf-8'}],
 [root+(released?.publication.manifest??'curriculum/manifest.json'),{body:released?.manifest??menu,contentType:'application/json'}],
 [new URL((released?.entry??manifest.stages.find(x=>x.stage===1)).url,root).href,{body:released?.packet??raw,contentType:'application/json'}]])
const {chromium}=createRequire(import.meta.url)('playwright')
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:840},reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',route=>route.fulfill(files.get(route.request().url())??{status:404}))
  await page.addInitScript(()=>{
   window.media={duration:32,blocked:false}
   window.Audio=class {
    constructor(src){
     this.src=src;this.duration=media.duration;this.volume=1;this.muted=false
     window.currentLongAudio=this
    }
    play(){if(media.blocked)return Promise.reject(Error('offline'));this.onplaying();return Promise.resolve()}
    pause(){}
   }
  })
  const find=page.locator('[data-cur-long-listening]')
  const card=i=>find.locator('[data-long-slot="'+i+'"]')
  const b=(i,k)=>card(i).locator('[data-long-'+k+']')
  const go=async n=>{await page.goto(root+'#lesson/'+n);await page.locator('.cur-classroom h1').waitFor()}
  const end=()=>page.evaluate(()=>currentLongAudio.onended())
  const dur=n=>page.evaluate(x=>media.duration=x,n)
  const saved=()=>page.evaluate(()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])))
  const hidden=async(i,source)=>{
   assert.equal(await b(i,'transcript').count(),0)
   assert.equal(await b(i,'feedback').count(),0)
   assert.equal(await b(i,'choice').count(),0)
   const surface=await card(i).evaluate(el=>[el.textContent,...[...el.querySelectorAll('*')].flatMap(t=>t.getAttributeNames().map(k=>t.getAttribute(k)))])
   for(const text of [source.translation,...source.audio.script.map(v=>v.text),...source.choices.map(v=>v.label)])
    assert(!surface.some(t=>t.includes(text)),'long listening surface disclosed '+source.id)
  }
  await go(201)
  await find.waitFor()
  const long201=passageId[201].map(id=>rows[0].longListeningPractice.items.find(q=>q.id===id))
  const before=await saved()
  assert.equal(await card(0).count(),1)
  assert.equal(await card(1).count(),1)
  await hidden(0,long201[0]);await hidden(1,long201[1])
  assert.equal(await b(0,'rate').count(),0,'initial rate cannot be bypassed')
  await dur(19.999);await b(0,'play').press('Enter')
  assert.match(await b(0,'status').innerText(),/听力未测/u)
  await hidden(0,long201[0])
  await dur(45.001);await b(0,'play').press('Enter')
  assert.match(await b(0,'status').innerText(),/听力未测/u)
  await hidden(0,long201[0])
  await dur(32);await b(0,'play').press('Enter')
  assert.equal(await page.evaluate(()=>currentLongAudio.playbackRate),1)
  await hidden(0,long201[0]);await end()
  assert.equal(await b(0,'choice').count(),3)
  await b(0,'choice').first().press('Space')
  assert.equal(await b(0,'feedback').count(),0,'selection is not confirmed')
  await b(0,'rate').selectOption('0.85')
  await b(0,'play').press('Enter')
  assert.equal(await page.evaluate(()=>currentLongAudio.playbackRate),0.85)
  await hidden(0,long201[0]);await end()
  assert.equal(await b(0,'commit').isDisabled(),true,'replay does not retain a choice')
  await b(0,'choice').first().press('Space');await b(0,'commit').press('Enter')
  assert.equal(await b(0,'transcript').count(),1)
  assert.match(await b(0,'feedback').innerText(),/从哪句听出来/u)
  assert.equal(await b(0,'option-feedback').locator('li').count(),3)
  for(const r of long201[0].audio.script)assert((await b(0,'transcript').innerText()).includes(r.text))
  await hidden(1,long201[1])
  await b(1,'skip').press('Enter')
  assert.match(await b(1,'status').innerText(),/听力未测/u)
  await hidden(1,long201[1])
  assert.deepEqual(await saved(),before,'long exercise never writes a save')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await go(203)
  assert.equal(await find.isHidden(),true)
  assert.equal(await b(0,'play').count(),0,'no long prompt before listening submission')
  const listen=page.locator('[data-assessment-track=listen]'),read=page.locator('[data-assessment-track=read]')
  await read.locator('[data-assess-start]').press('Enter')
  await listen.locator('[data-assess-abandon-listen]').press('Enter')
  await find.waitFor()
  assert.equal(await read.getAttribute('data-phase'),'active')
  assert.equal(await listen.locator('[data-assess-summary]').getAttribute('data-unmeasured'),'15')
  const after=await saved(),long203=passageId[203].map(id=>rows[1].longListeningPractice.items.find(q=>q.id===id))
  await hidden(0,long203[0]);await hidden(1,long203[1])
  await page.evaluate(()=>media.blocked=true)
  await b(0,'play').press('Enter')
  await page.waitForFunction(()=>document.querySelector('[data-long-status]').textContent.includes('听力未测'))
  await hidden(0,long203[0])
  assert.equal(await read.getAttribute('data-phase'),'active')
  assert.deepEqual(await saved(),after)
  await page.reload();await find.waitFor()
  await hidden(0,long203[0])
  await listen.locator('[data-assess-restart]').press('Enter')
  assert.equal(await find.isHidden(),true)
  assert.equal(await b(0,'play').count(),0)
  await go(206)
  assert.equal(await find.count(),0)
  assert.equal(await page.locator('a[href="#lesson/207"]').count(),0)
  assert.deepEqual(errors,[])
  await page.close()
  console.log('OK',width,'long listening · two per lesson, play-through/20–45s, keyboard confirm, R3 unchanged, #203 after listening only')
 }
}finally{await browser.close()}
