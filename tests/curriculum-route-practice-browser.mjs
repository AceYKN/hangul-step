// Browser exercise for an optional crossroad. On older releases, attach a
// synthetic fixture in memory only. Once a route is shipped test it in place.
import assert from 'node:assert/strict'
import {publishedCurriculumFiles,readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import {createServer} from 'node:http'
import {runInNewContext} from 'node:vm'
import {checkSpoilers} from './lib/stage-contract.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const read=f=>readFileSync(f,'utf8')
const sha=s=>createHash('sha256').update(s).digest('hex')
const html=read('index.html'),index=read('curriculum/manifest.json')
const stage=JSON.parse(read('stages/stage-1.json'))
const live=stage.lessons.find(l=>l.routePractice)
const lesson=live??stage.lessons[0]
if(!live)lesson.routePractice={
 grid:[['—','학교 学校','—'],['은행 银行','사거리 十字路口','공원 公园'],['—','역 车站 ↑','—']],
 prompts:[
  {script:'왼쪽으로 가세요.',destination:'은행',explanation:'测试左转。'},
  {script:'오른쪽으로 가세요.',destination:'공원',explanation:'测试右转。'},
  {script:'똑바로 가세요.',destination:'학교',explanation:'测试直行。'}
 ],source:'tts',evidence:false
}
const route=lesson.routePractice
if(!live)lesson.steps[0].diagram=['matrix','测试十字路口',...route.grid]
function seal(){
 const manifest=JSON.parse(index),body=JSON.stringify(stage)+'\n',digest=sha(body)
 Object.assign(manifest.stages[0],{sha:digest,bytes:Buffer.byteLength(body),url:'./stages/stage-1.json?v='+digest.slice(0,16)})
 const catalog=JSON.stringify(manifest,null,1)+'\n'
 const shell=html.replace('createCurriculumPackets("'+sha(index)+'")','createCurriculumPackets("'+sha(catalog)+'")')
 return {body,catalog,shell}
}
const {body,catalog,shell}=seal()
if(live){assert.equal(shell,html);assert.equal(catalog,index)}
// The mutated-packet checks retain the explicit legacy fixture above.
// With an approved lesson present, the positive browser path instead uses
// the one built index and the exact resources selected by its policy.
const released=live?publishedCurriculumFiles():null
const browserFiles=released?.files??{'index.html':shell,'curriculum/manifest.json':catalog,'stages/stage-1.json':body}
if(released)assert.equal(released.packet.toString('utf8'),body)

assert(!catalog.includes('routePractice'))
for(const p of route.prompts){
 assert(!catalog.includes(p.script)&&!shell.includes(p.script))
 const row=structuredClone(lesson)
 row.routePractice.prompts[0].explanation=row.production.accepted[0]
 assert.throws(()=>checkSpoilers([row],{forms:[],hidden:[],panels:[]}),/route .* exposes/)
}
// Re-pin each malformed packet. Integrity alone must not accept a spoofed
// source, non-orthographic script or a destination that isn't on this map.
const load=runInNewContext(['curriculum-morphology','curriculum-notices','curriculum-repair','curriculum-assessment','curriculum-long-listen','curriculum-capstone','curriculum-readiness','curriculum-packet'].map(n=>read('src/'+n+'.js')).join('\n;')+'\ncreateCurriculumPackets',{crypto,TextDecoder})
async function project(change){
 lesson.routePractice=structuredClone(route)
 change(lesson.routePractice)
 const {body,catalog}=seal()
 const packets=load(sha(catalog),url=>Buffer.from(url.startsWith('./stages/')?body:catalog))
 const parsed=await packets.stage(await packets.catalog(),1)
 return parsed.lessons.find(l=>l.no===lesson.lessonNo).routePractice
}
for(const change of [
 r=>r.source='licensed-reviewed',r=>r.evidence=true,r=>r.grid[0][1]='<img src=x>',
 r=>r.prompts[0].script='[가ː]',r=>r.prompts[0].script=r.prompts[1].script,
 r=>r.prompts[1].destination='역',r=>r.prompts[0].destination=r.prompts[1].destination,
 r=>r.grid[2].pop(),r=>r.prompts.pop()
])await assert.rejects(project(change),/课程包与本页版本不符/)
const projected=await project(r=>{r.html='spoiler';r.prompts[0].url='https://invalid.example/'})
assert.deepEqual(JSON.parse(JSON.stringify(projected)),route)
const server=createServer((req,res)=>{
 const path=req.url.split('?')[0].replace(/^\/hangul-step\//,'')
 const key=path||'index.html'
 if(Object.hasOwn(browserFiles,key))return res.writeHead(200,{'Content-Type':
  key==='index.html'?'text/html; charset=utf-8':'application/json'}).end(browserFiles[key])
 if(live&&/^audio\/ko\/[0-9a-f]\/[0-9a-f]{8}\.mp3$/.test(path)){
  try{
   const bytes=readFileSync(path)
   return res.writeHead(200,{'Content-Type':'audio/mpeg','Content-Length':bytes.length}).end(bytes)
  }catch{}
 }
 return res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
const errors=[],dom=[]
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 for(const [i,width] of [320,390,1280].entries()){
  const page=await browser.newPage({viewport:{width,height:840}})
  page.setDefaultTimeout(5000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(i=>{
   localStorage.setItem('hangul-step.ja','off')
   Math.random=()=>(i+.25)/3
   window.mode='muted'
   const RealAudio=window.Audio
   window.Audio=class{
    constructor(src){
     if(window.mode==='native')return new RealAudio(src)
     this.src=src;this.muted=window.mode==='muted';this.volume=1
     window.clip=this
    }
    play(){
     if(window.mode==='offline')return Promise.reject(new Error('fixture'))
     this.onplaying()
     return Promise.resolve()
    }
    pause(){this.paused=true}
   }
  },i)
  await page.goto(base+'#lesson/'+lesson.lessonNo)
  const card=page.locator('[data-cur-route]')
  await card.waitFor()
  const play=card.locator('[data-gate-play]'),choices=card.locator('[data-gate-choice]')
  const draft=page.locator('[data-cur-input]').first(),key='hangul-step.curriculum.v1'
  const storage=()=>page.evaluate(key=>localStorage.getItem(key),key)
  const before=await storage()
  const item=route.prompts[i]
  await draft.fill('아직')
  assert.match(await card.innerText(),/预制合成音/)
  assert.equal(await card.locator('td').count(),9)
  const example=page.locator('.cur-core .route-map').first()
  assert.deepEqual(await example.locator('td').allTextContents(),route.grid.flat())
  assert(await example.evaluate(el=>{
   const [left,middle,right]=el.rows[1].cells
   return left.offsetLeft<middle.offsetLeft&&middle.offsetLeft<right.offsetLeft&&
    el.rows[0].offsetTop<el.rows[1].offsetTop&&el.rows[1].offsetTop<el.rows[2].offsetTop&&
    el.scrollWidth<=el.clientWidth
  }))
  assert.equal(await choices.count(),0)
  assert(await card.evaluate(el=>el.scrollWidth<=el.clientWidth))
  for(const mode of ['muted','offline']){
   await page.evaluate(mode=>window.mode=mode,mode)
   await play.click()
   await card.locator('[role=alert]').waitFor()
   assert.equal(await choices.count(),0)
   assert.match(await card.innerText(),/已播 0/)
  }
  await page.evaluate(()=>window.mode='manual')
  await play.click()
  await card.locator('[data-route-skip]').click()
  assert(await page.evaluate(()=>clip.paused))
  assert.match(await card.innerText(),/听力未测/)
  assert.equal(await choices.count(),0)
  assert.equal(await draft.inputValue(),'아직')
  await card.locator('[data-route-new]').click()
  await card.locator('[data-gate-rate="0.8"]').press('Enter')
  await play.press('Enter')
  assert.equal(await choices.count(),0)
  assert(await page.evaluate(script=>clip.src===clipPath(script)&&clip.playbackRate===0.8,item.script))
  await page.evaluate(()=>clip.onended())
  assert.equal(await choices.count(),3)
  assert(await choices.first().evaluate(el=>el===document.activeElement))
  const hidden=await card.innerHTML()
  dom.push(hidden)
  assert(!/data-correct|data-answer/.test(hidden))
  assert(!route.prompts.some(p=>hidden.includes(p.explanation)))
  const all=(await card.textContent()).replace(/[^가-힣]/gu,'')
  assert(!route.prompts.some(p=>all.includes(p.script.replace(/[^가-힣]/gu,''))))
  await play.click()
  assert(await choices.first().isDisabled())
  await draft.focus()
  await page.evaluate(()=>clip.onended())
  assert(await draft.evaluate(el=>el===document.activeElement))
  await play.click()
  await page.evaluate(()=>clip.onended())
  assert(await play.isDisabled())
  const correct=i!==1
  const target=correct?item.destination:route.prompts[0].destination
  await choices.filter({hasText:target}).press('Enter')
  const feedback=card.locator('[data-route-feedback]')
  assert(await feedback.evaluate(el=>el===document.activeElement))
  assert.equal(await feedback.evaluate(el=>el.classList.contains('good')),correct)
  assert((await feedback.textContent()).includes(item.explanation))
  assert((await feedback.textContent()).includes(item.script))
  assert.equal(await storage(),before)
  await card.locator('[data-route-new]').click()
  assert.equal(await choices.count(),0)
  assert.equal(await feedback.count(),0)
  if(live){
   await page.evaluate(()=>window.mode='native')
   await play.click()
   await choices.first().waitFor({timeout:23000})
   assert.equal(await storage(),before)
   await page.evaluate(()=>window.mode='manual')
  }
  await play.click()
  await page.evaluate(()=>location.hash='curriculum')
  await page.locator('.cur-hub').waitFor()
  await page.evaluate(()=>clip.onended())
  assert.equal(await card.count(),0)
  assert.equal(await storage(),before)
  await page.close()
 }
 assert.equal(new Set(dom).size,1,'the map, choices and metadata must not reveal which sound played')
 assert.deepEqual(errors,[])
 console.log('OK · map listening: three exits, hidden markup, rates, skip, mute/failure, keyboard, navigation, zero storage. '+(released?'Bundled route playback checked ('+released.publication.mode+').':'Synthetic fixture, no audio claims.'))
}finally{
 await browser?.close()
 server.close()
}
