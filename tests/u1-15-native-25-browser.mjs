// Exact-candidate #201/#203 native MP3 gate. No synthetic Audio callbacks.
// Browser decode/finish at 1x does not prove audibility, learner mastery or human narration.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
import {readFileSync as read} from 'node:fs'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'
import path from 'node:path'
const {chromium}=createRequire(import.meta.url)('playwright')
const sha=s=>createHash('sha256').update(s).digest('hex')
const {packet:stageBytes,manifest:menu,html,publication,loaderPin}=publishedCurriculumFiles()
const built=JSON.parse(stageBytes), manifest=JSON.parse(menu)
assert.equal(built.last,206)
const stage=manifest.stages.find(s=>s.stage===1)
assert.equal(stage.sha,sha(stageBytes))
assert(html.includes(loaderPin))
assert.equal(manifest.index.some(v=>v.no>=207),false)
const get=n=>built.lessons.find(l=>l.lessonNo===n)
const joined=q=>q.audio.script.map(turn=>turn.text).join(' ')
const mp3Name=s=>{
 let hash=2166136261
 for(const ch of s)hash=Math.imul(hash^ch.charCodeAt(0),16777619)
 const id=(hash>>>0).toString(16).padStart(8,'0')
 return 'audio/ko/'+id[0]+'/'+id+'.mp3'
}
const lanes=[[201,get(201).assessmentPractice.items],[203,get(203).assessmentPractice.sections.find(s=>s.skill==='listen').items]]
assert.deepEqual(lanes.map(([,items])=>items.length),[10,15])
const audioDir=process.env.HANGUL_U115_MEDIA_ROOT??process.cwd()
const root='https://u115-native-audio.invalid/hangul-step/'
const known=new Map([
 [root,{body:html,contentType:'text/html; charset=utf-8'}],
 [root+publication.manifest,{body:menu,contentType:'application/json'}],
 [new URL(stage.url,root).href,{body:stageBytes,contentType:'application/json'}]
])
const assets=new Map()
for(const [n,items] of lanes)for(const q of items){
 assert.equal(q.audio.evidence,false,n+':'+q.id)
 assert.equal(q.audio.source,'tts',n+':'+q.id)
 const f=mp3Name(joined(q))
 assert(!assets.has(f),'question audio collision '+q.id)
 const data=read(path.join(audioDir,f))
 assert(data.length>2000,'empty or too short '+q.id)
 assets.set(f,data)
}
assets.set('audio/ai.mp3',read('audio/ai.mp3')) // packaged existing neutral probe, never a question
assert.equal(assets.size,26)
if(get(206).readinessTrial)assert.deepEqual(get(206).readinessTrial.listening,{status:'unmeasured',plannedItems:5})
assert(!stageBytes.toString().includes('s1-exit-listen-'),'no #206 unpublished audio or script')
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,ignoreDefaultArgs:['--mute-audio']})
const evidence=[]
try{
 await Promise.all([320,390,1280].map(async(width,index)=>{
  const p=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce',timezoneId:'Asia/Taipei'})
  p.setDefaultTimeout(17000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{
   const Native=window.Audio
   const entries=[]
   window.__nativeLessons=entries
   window.Audio=class extends Native{
    constructor(src){
     super(src)
     const item={src,playing:[],ended:[],seeks:0,errors:0}
     entries.push(item)
     const visible=()=>document.querySelectorAll('[data-assessment-track="listen"] [data-assess-choice]').length
     const snapshot=e=>({
      at:performance.now(),trusted:e.isTrusted,options:visible(),rate:this.playbackRate,muted:this.muted,
      volume:this.volume,position:this.currentTime,total:this.duration,ended:this.ended
     })
     this.addEventListener('playing',e=>item.playing.push(snapshot(e)))
     this.addEventListener('ended',e=>item.ended.push(snapshot(e)))
     this.addEventListener('seeking',()=>item.seeks++)
     this.addEventListener('error',()=>item.errors++)
    }
   }
  })
  await p.route('**/*',r=>{
   const req=r.request(),u=req.url()
   if(known.has(u))return r.fulfill(known.get(u))
   if(!u.startsWith(root))return r.fulfill({status:404})
   const data=assets.get(u.slice(root.length).split('?')[0])
   if(!data)return r.fulfill({status:404})
   const range=req.headers().range?.match(/^bytes=(\d+)-(\d*)$/)
   if(!range)return r.fulfill({body:data,contentType:'audio/mpeg',headers:{'accept-ranges':'bytes'}})
   const lo=+range[1],hi=range[2]?Math.min(+range[2],data.length-1):data.length-1
   if(lo>hi)return r.fulfill({status:416,headers:{'content-range':'bytes */'+data.length}})
   return r.fulfill({status:206,body:data.subarray(lo,hi+1),contentType:'audio/mpeg',
    headers:{'accept-ranges':'bytes','content-range':'bytes '+lo+'-'+hi+'/'+data.length}})
  })
  const track=p.locator('[data-cur-assessment] [data-assessment-track="listen"]')
  const selector=k=>track.locator('[data-assess-'+k+']')
  const texts=()=>track.evaluate(e=>[e.textContent,...Array.from(e.querySelectorAll('*'),t=>t.getAttributeNames().map(k=>t.getAttribute(k))).flat()])
  const nAudio=()=>p.evaluate(()=>__nativeLessons.length)
  const assertHide=async(q,script)=>{
   assert.equal(await selector('transcript').count(),0,q.id+' transcript before its boundary')
   assert(!(await texts()).some(s=>s?.includes(script)||s?.includes(q.audio.translation)),q.id+' source or translation leaked')
  }
  async function clip(button,expected){
   const before=await nAudio()
   await button.press('Enter')
   const next=await p.waitForFunction(i=>globalThis.__nativeLessons[i]?.ended.length===1,before,{timeout:16000})
   assert(await next.jsonValue())
   const row=await p.evaluate(i=>__nativeLessons[i],before)
   assert.equal(new URL(row.src,root).pathname,new URL(expected,root).pathname)
   assert(row.playing.length>=1&&row.errors===0&&row.seeks===0)
   const first=row.playing[0],last=row.ended[0]
   assert(first.trusted&&last.trusted&&last.ended&&first.rate===1&&last.rate===1)
   assert(!first.muted&&!last.muted&&first.volume>0&&last.volume>0)
   assert.equal(first.options,0,'a listening answer became visible while the audio was playing')
   assert(first.position<0.25&&Math.abs(last.position-last.total)<0.08,'did not advance through entire file')
   assert(last.total>=0.25&&last.total<=35&&Math.abs(last.total-first.total)<0.08)
   assert(last.at-first.at>=last.total*850-150,'ended before normal-speed audio could complete')
   return last.total
  }
  for(const [n,items] of lanes){
   await p.goto(root+'#lesson/'+n)
   await track.waitFor()
   assert.match(await track.innerText(),/合成音/u)
   if(n===203){
    await selector('mode').selectOption('untimed')
    await clip(selector('probe'),'audio/ai.mp3')
   }
   await selector('start').press('Enter')
   const confirmed=[]
   for(const [i,q] of items.entries()){
    if(i%3===index){
     const script=joined(q)
     assert.equal(await selector('choice').count(),0,q.id+' exposed responses before listening')
     await assertHide(q,script)
     const duration=await clip(selector('play'),mp3Name(script))
     await selector('choice').first().waitFor()
     assert.equal(await selector('choice').count(),4)
     await assertHide(q,script)
     if(q.type==='picture')assert.equal(await track.locator('svg[aria-hidden=true]').count(),4)
     await track.locator('[data-assess-choice="'+q.correctIndex+'"]').press('Space')
     await assertHide(q,script)
     await selector('commit').press('Enter')
     if(n===201){
      await selector('transcript').waitFor()
      assert((await selector('transcript').innerText()).includes(q.audio.translation),q.id+' feedback translation missing')
     }else{
      await assertHide(q,script)
      assert.equal(await selector('play').isDisabled(),true,'#203 permits only one play')
     }
     confirmed.push(q)
     evidence.push({n,id:q.id,width,duration})
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),q.id+' horizontal overflow at '+width)
    }
    if(i+1<items.length)await selector('next').press('Enter')
   }
   if(n===203){
    await selector('submit-track').press('Enter')
    assert.equal(await selector('summary').getAttribute('data-answered'),String(confirmed.length))
    assert.equal(await selector('summary').getAttribute('data-unmeasured'),'0','no played clip failed or was skipped')
    assert.equal(await selector('summary').getAttribute('data-unanswered'),String(items.length-confirmed.length))
    assert.equal(await selector('summary').getAttribute('data-right'),String(confirmed.length))
    assert.match(await selector('summary').innerText(),new RegExp('正确 '+confirmed.length+' / '+confirmed.length+'（已提交的题）','u'))
    for(const q of items.filter(q=>!confirmed.includes(q))){
     const row=track.locator('[data-assess-item-result="'+q.id+'"]')
     assert.match(await row.locator('summary').innerText(),/未答/u)
     assert.equal(await row.locator('[data-assess-transcript],[data-assess-item-feedback]').count(),0)
    }
    assert.equal(await selector('transcript').count(),confirmed.length)
    for(const q of confirmed){
     const t=track.locator('[data-assess-item-result="'+q.id+'"] [data-assess-transcript]')
     assert.equal(await t.count(),1)
     assert((await t.textContent()).includes(q.audio.translation))
    }
   }
  }
  assert.deepEqual(errors,[])
  await p.close()
 }))
 assert.deepEqual(new Set(evidence.map(q=>q.id)),new Set(lanes.flatMap(([,items])=>items.map(q=>q.id))))
 assert.equal(evidence.length,25)
 console.log(JSON.stringify({scope:process.env.HANGUL_U115_MEDIA_ROOT?'exact shell + staged real MP3s':'exact built package MP3s',
  stageSha:sha(stageBytes),evidence:evidence.sort((a,b)=>a.id.localeCompare(b.id))},null,2))
}finally{await browser.close()}
