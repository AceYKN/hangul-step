// Re-pin an in-memory fixture when the live packet has no scene dialogues.
// With published scenes, also verify every real MP3's decoded duration.
import assert from 'node:assert/strict'
import {publishedCurriculumFiles,readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import {runInNewContext} from 'node:vm'
import {checkSpoilers} from './lib/stage-contract.mjs'

const {chromium}=createRequire(import.meta.url)('playwright')
const read=f=>readFileSync(f,'utf8')
const sha=s=>createHash('sha256').update(s).digest('hex')
const html=read('index.html'),catalogText=read('curriculum/manifest.json')
const stage=JSON.parse(read('stages/stage-1.json'))
const live=stage.lessons.filter(l=>l.audioPractice)
const draft=process.env.HANGUL_AUDIO_DRAFT
const synthetic={source:'tts',evidence:false,items:[
 {id:'fixture-1',prompt:'最后说的集合安排是什么？',script:'수요일 저녁에 만나요. 학교 앞에서 기다려 주세요. 고마워요.',
  translation:'周三晚上见。请在学校前等我。谢谢。',
  choices:[{label:'周四晚上 · 邮局',feedback:'你把日期和地点听混了。',backStep:2},
   {label:'周三晚上 · 学校门口',feedback:'日期和地点都听对了。'}],
  correctIndex:1,backStep:1},
 {id:'fixture-2',prompt:'最后说的集合安排是什么？',script:'이 옷은 이만 원이에요. 지금은 오천 원 더 싸요. 만 오천 원이에요.',
  translation:'这件衣服两万韩元。现在便宜五千，卖一万五。',
  choices:[{label:'两万韩元',feedback:'那是原价。'},{label:'五千韩元',feedback:'这是便宜的金额。'},
   {label:'一万五千韩元',feedback:'听到了最后成交价格。'}],correctIndex:2,backStep:2}
]}
const lesson=live[0]??stage.lessons[0]
const exercise=lesson.audioPractice??(draft?JSON.parse(read(draft)):synthetic)
lesson.audioPractice=exercise
function repin(packet){
 const catalog=JSON.parse(catalogText),body=JSON.stringify(packet)+'\n',digest=sha(body)
 Object.assign(catalog.stages[0],{sha:digest,bytes:Buffer.byteLength(body),url:'./stages/stage-1.json?v='+digest.slice(0,16)})
 const index=JSON.stringify(catalog,null,1)+'\n'
 const shell=html.replace('createCurriculumPackets("'+sha(catalogText)+'")','createCurriculumPackets("'+sha(index)+'")')
 return {body,index,shell}
}
const {body,index,shell}=repin(stage)
if(live.length){assert.equal(shell,html);assert.equal(index,catalogText)}
// The mutated-packet checks retain the explicit legacy fixture above.
// With an approved lesson present, the positive browser path instead uses
// the one built index and the exact resources selected by its policy.
const released=live.length?publishedCurriculumFiles():null
const browserFiles=released?.files??{'index.html':shell,'curriculum/manifest.json':index,'stages/stage-1.json':body}
if(released)assert.equal(released.packet.toString('utf8'),body)

const load=runInNewContext(['curriculum-morphology','curriculum-notices','curriculum-repair','curriculum-assessment','curriculum-long-listen','curriculum-capstone','curriculum-readiness','curriculum-packet'].map(n=>read('src/'+n+'.js')).join('\n;')+'\ncreateCurriculumPackets',{crypto,TextDecoder})
async function project(change){
 const packet=structuredClone(stage),row=packet.lessons.find(l=>l.lessonNo===lesson.lessonNo)
 change(row.audioPractice)
 const {body,index}=repin(packet)
 const packets=load(sha(index),url=>Buffer.from(url.startsWith('./stages/')?body:index))
 return (await packets.stage(await packets.catalog(),1)).lessons.find(l=>l.no===lesson.lessonNo).audioPractice
}
assert.deepEqual(JSON.parse(JSON.stringify(await project(()=>{}))),exercise)
assert(!/audioPractice|correctIndex/.test(index))
for(const item of exercise.items)assert(!shell.includes(item.script)&&!index.includes(item.script))
for(const change of [
 a=>a.source='licensed-reviewed',a=>a.evidence=true,a=>a.items.pop(),
 a=>a.items[0].id=a.items[1].id,a=>a.items[0].script=a.items[1].script,
 a=>a.items[0].script='[가ː]',
 a=>a.items[0].url='https://invalid.example/audio.mp3',a=>a.items[0].translation='<b>中文</b>',
 a=>a.items[0].choices[0].label='답',a=>a.items[0].choices[0].backStep=999,
 a=>a.items[0].choices[0].feedback='秘密\u200b字段',a=>a.items[0].choices[1].label=a.items[0].choices[0].label,
 a=>a.items[0].prompt+=' '+a.items[0].choices[0].label,a=>a.items[0].correctIndex=100
])await assert.rejects(project(change),/课程包与本页版本不符/)

const blank={forms:[],hidden:[],panels:[]},spoiler=structuredClone(lesson)
for(const target of ['translation','script','feedback']){
 const mut=structuredClone(spoiler),a=mut.audioPractice.items[0]
 if(target==='feedback')a.choices[0][target]=mut.production.accepted[0]
 else a[target]=mut.production.accepted[0]
 assert.throws(()=>checkSpoilers([mut],blank),/audio reveal exposes/)
}
spoiler.steps[0].body+=spoiler.audioPractice.items[0].script
assert.throws(()=>checkSpoilers([spoiler],blank),/exposes blind dialogue/)

const base='http://127.0.0.1:7426/hangul-step/'
const nativeRequests=[]
const curricularKey='hangul-step.curriculum.v1'
let browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const errors=[]
try{
 for(const [j,width]of [320,390,1280].entries()){
  const row=live[j%Math.max(1,live.length)]??lesson
  const [first,second]=row.audioPractice.items
  const page=await browser.newPage({viewport:{width,height:820}})
  page.setDefaultTimeout(5000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',route=>{
   const url=route.request().url()
   if(!url.startsWith(base))return route.abort()
   const path=url.slice(base.length).split('?')[0]||'index.html'
   if(Object.hasOwn(browserFiles,path))return route.fulfill({body:browserFiles[path],contentType:
    path==='index.html'?'text/html; charset=utf-8':'application/json'})
   if(/^audio\/ko\/[a-f\d]\/[a-f\d]{8}\.mp3$/.test(path)){
    nativeRequests.push(path)
    if(live.length&&j===2){
     try{return route.fulfill({body:readFileSync(path),contentType:'audio/mpeg'})}catch{}
    }
   }
   return route.fulfill({status:404})
  })
  await page.addInitScript(()=>{
   localStorage.setItem('hangul-step.ja','off')
   window.sceneAudioMode='mock'
   const Native=window.Audio
   window.Audio=class{
    constructor(src){
     if(window.sceneAudioMode==='native')return new Native(src)
     this.src=src
     this.duration=({short:8,long:46})[window.sceneAudioMode]??31
     this.muted=window.sceneAudioMode==='muted'
     this.volume=1
     window.sceneClip=this
    }
    play(){
     if(window.sceneAudioMode==='offline')return Promise.reject(new Error('fixture file error'))
     this.onplaying()
     return Promise.resolve()
    }
    pause(){this.paused=true}
   }
  })
  const open=async()=>{
   await page.goto(base+'#lesson/'+row.lessonNo)
   await page.locator('[data-cur-dialogues]').waitFor()
  }
  const item=i=>page.locator('[data-dialogue-slot="'+i+'"]')
  const choices=i=>item(i).locator('[data-gate-choice]')
  const play=i=>item(i).locator('[data-gate-play]')
  const end=()=>page.evaluate(()=>sceneClip.onended())
  const mode=value=>page.evaluate(s=>window.sceneAudioMode=s,value)
  const stored=()=>page.evaluate(key=>localStorage.getItem(key),curricularKey)
  const hidden=async i=>{
   const shown=await item(i).innerHTML()
   assert(!shown.includes(row.audioPractice.items[i].script))
   assert(!shown.includes(row.audioPractice.items[i].translation))
   assert.doesNotMatch(shown,/data-answer|data-correct|data-dialogue-script/)
  }
  const answer=async(i,choice)=>{
   const labels=await choices(i).allTextContents()
   assert.deepEqual(labels.slice().sort(),row.audioPractice.items[i].choices.map(o=>o.label).sort())
   await choices(i).nth(labels.indexOf(row.audioPractice.items[i].choices[choice].label)).press('Enter')
   await item(i).locator('[data-dialogue-script]').waitFor()
   assert(await item(i).locator('[data-dialogue-result]').evaluate(el=>el===document.activeElement))
   assert((await item(i).textContent()).includes(row.audioPractice.items[i].translation))
  }

  await open()
  assert.match(await page.locator('[data-cur-dialogues]').innerText(),/不计真人听力/)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  const initial=await stored()
  assert.equal(await choices(0).count()+await choices(1).count(),0)
  await hidden(0)
  await hidden(1)
  const draftInput=page.locator('[data-cur-input]').first()
  await draftInput.fill('아직')
  // Invalid audio cannot unlock choices or insert text/model/study evidence.
  for(const s of ['muted','offline','short','long',...(j===0?['native']:[])]){
   await mode(s)
   await play(0).press('Enter')
   await item(0).locator('[role="alert"]').waitFor()
   assert.equal(await choices(0).count(),0)
   await hidden(0)
  }
  if(j===0){
   assert(nativeRequests.length>0,'actual missing-media request')
   assert(nativeRequests.every(p=>!/[가-힣]/u.test(p)))
  }
  await mode('mock')
  await play(0).press('Enter')
  assert.equal(await choices(0).count(),0,'play started, but not complete')
  assert(await page.evaluate(script=>sceneClip.src===clipPath(script)&&sceneClip.playbackRate===0.85,first.script))
  await item(1).locator('[data-gate-rate="1"]').press('Enter')
  await play(1).press('Enter') // cancels the first card's incomplete audio
  await item(0).locator('[role="alert"]').waitFor()
  assert.equal(await choices(0).count(),0)
  assert(await page.evaluate(script=>sceneClip.src===clipPath(script)&&sceneClip.playbackRate===1,second.script))
  await end()
  assert(await choices(1).first().evaluate(el=>el===document.activeElement))
  await hidden(1)

  await mode('offline')
  await play(1).press('Enter') // bad replay invalidates option gate
  await item(1).locator('[role="alert"]').waitFor()
  assert.equal(await choices(1).count(),0)
  await mode('mock')
  await play(1).press('Enter')
  await end()
  assert.equal(await item(1).locator('[data-gate-options] button').count(),second.choices.length)
  await answer(1,second.correctIndex)
  assert.equal(await draftInput.inputValue(),'아직')
  await item(0).locator('[data-dialogue-skip]').press('Enter')
  assert.match(await item(0).innerText(),/本段听力未测/)
  await hidden(0)
  assert.equal(await stored(),initial)

  await page.reload()
  await item(1).locator('[data-dialogue-script]').waitFor()
  await item(0).locator('[data-dialogue-restart]').press('Enter')
  assert.equal(await choices(0).count(),0)
  await hidden(0)
  await play(0).press('Enter')
  await end()
  await answer(0,(first.correctIndex+1)%first.choices.length)
  const backStep=first.choices[(first.correctIndex+1)%first.choices.length].backStep??first.backStep
  assert.match(await item(0).locator('.cur-backstep summary').innerText(),new RegExp('回看第 '+backStep+' 步'))
  await item(0).locator('[data-dialogue-restart]').press('Enter')
  await hidden(0)
  assert.equal(await choices(0).count(),0)
  await play(0).press('Enter')
  await page.evaluate(()=>window.staleClip=sceneClip)
  await page.goto(base+'#lesson/'+(row.lessonNo===117?118:117))
  await page.locator('.cur-classroom h1').waitFor()
  await page.evaluate(()=>staleClip.onended())
  assert.equal(await page.locator('[data-dialogue-script]').count(),0)
  assert.equal(await stored(),initial)
  // Decode the actual local files on release; fixtures do not pretend to be a native audit.
  if(live.length&&j===2)for(const l of live)for(const t of l.audioPractice.items){
   const duration=await page.evaluate(script=>new Promise((resolve,reject)=>{
    window.sceneAudioMode='native'
    const a=new Audio(clipPath(script))
    a.preload='metadata'
    const watchdog=setTimeout(()=>reject(Error('decode timed out')),4000)
    a.onloadedmetadata=()=>{clearTimeout(watchdog);resolve(a.duration)}
    a.onerror=()=>{clearTimeout(watchdog);reject(Error('cannot decode packaged dialogue'))}
    // The simulated constructor returns a native Audio in native mode.
    a.load()
   }),t.script)
   assert(duration>=20&&duration<=45,l.lessonNo+':'+t.id+' decoded duration '+duration)
  }
  console.log('OK',width,'#'+row.lessonNo,(live.length?'live package':draft?'author preview':'fixture only'),'· two independent items, no leak or evidence')
  await page.close()
 }
}finally{await browser.close()}
assert.deepEqual(errors,[])
