// Optional writing is not an exercise. Exercise the real hash-pinned #193
// packet when available, or attach a synthetic workbook to a test-only lesson.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {publishedCurriculumFiles,readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
import {createRequire} from 'node:module'
import {runInNewContext} from 'node:vm'

const {chromium}=createRequire(import.meta.url)('playwright')
const read=f=>readFileSync(f,'utf8')
const sha=s=>createHash('sha256').update(s).digest('hex')
const html=read('index.html'),catalogText=read('curriculum/manifest.json')
const stage=JSON.parse(read('stages/stage-1.json'))
const real=stage.lessons.find(l=>l.lessonNo===193&&l.writingPractice)
const lesson=real??stage.lessons[0]
const sample='친구하고 이야기해요. 아침마다 공원에 가요. 날씨가 맑아서 바람이 좋아요. 어제는 시장에 가서 바나나를 샀어요.'
const fallback={
 version:1,id:'test-diary',title:'日常短文',prompt:'写自己一天的生活。',
 targetLength:{min:30,max:70,unit:'hangul-syllables'},
 plan:['先想一件昨天的事。','再想今天的计划。'],
 criteria:[
  {id:'story',question:'谁在做事？',howToFix:'请读一遍找主语。'},
  {id:'time',question:'事情是什么时候发生的？',howToFix:'加一个说明时间的词。'},
  {id:'place',question:'在哪里做？',howToFix:'加地点。'}
 ],
 initialDraft:{text:'날씨가 좋어요. 가게에 오었어요.',note:'把两处动词形式改过来。'},
 example:{text:sample,note:'写清地点和经过。'},
 revisionNotes:['写完后检查有没有重复的动作。'],officialEvidence:false
}
const practice=real?.writingPractice??(process.env.HANGUL_WRITING_DRAFT?
 JSON.parse(read(process.env.HANGUL_WRITING_DRAFT)).writingPractice:fallback)
lesson.writingPractice=practice
function repin(packet){
 const catalog=JSON.parse(catalogText),body=JSON.stringify(packet)+'\n',digest=sha(body)
 Object.assign(catalog.stages[0],{sha:digest,bytes:Buffer.byteLength(body),url:'./stages/stage-1.json?v='+digest.slice(0,16)})
 const index=JSON.stringify(catalog,null,1)+'\n'
 const shell=html.replace('createCurriculumPackets("'+sha(catalogText)+'")','createCurriculumPackets("'+sha(index)+'")')
 return {body,index,shell}
}
const {body,index,shell}=repin(stage)
if(real){assert.equal(shell,html);assert.equal(index,catalogText)}
// The mutated-packet checks retain the explicit legacy fixture above.
// With an approved lesson present, the positive browser path instead uses
// the one built index and the exact resources selected by its policy.
const released=real?publishedCurriculumFiles():null
const browserFiles=released?.files??{'index.html':shell,'curriculum/manifest.json':index,'stages/stage-1.json':body}
if(released)assert.equal(released.packet.toString('utf8'),body)

assert(!index.includes(practice.example.text)&&!shell.includes(practice.example.text))
const load=runInNewContext(['curriculum-morphology','curriculum-notices','curriculum-repair','curriculum-assessment','curriculum-long-listen','curriculum-capstone','curriculum-readiness','curriculum-packet'].map(n=>read('src/'+n+'.js')).join('\n;')+'\ncreateCurriculumPackets',{crypto,TextDecoder})
async function project(change){
 const pack=structuredClone(stage),w=pack.lessons.find(l=>l.lessonNo===lesson.lessonNo).writingPractice
 change(w)
 const {body,index}=repin(pack)
 const loader=load(sha(index),url=>Buffer.from(url.startsWith('./stages/')?body:index))
 return (await loader.stage(await loader.catalog(),1)).lessons.find(l=>l.no===lesson.lessonNo)
}
const projected=await project(()=>{})
assert.deepEqual(JSON.parse(JSON.stringify(projected.writingPractice)),practice)
assert.equal(projected.exercises.length,lesson.checks.length+1)
assert.deepEqual(Array.from(projected.exercises.at(-1).accepted),lesson.production.accepted)
const malformed=[
 w=>w.version=2,w=>w.officialEvidence=true,w=>w.grade=true,
 w=>w.example.text='좋아요.',w=>w.example.note='<div>不要渲染</div>',
 w=>w.initialDraft.text='[가ː]',w=>w.criteria[0].howToFix='缺少可见的字\u200b',
 w=>w.criteria[0].id=w.criteria[1].id,w=>w.targetLength.unit='words'
]
for(const change of malformed)await assert.rejects(project(change),/课程包与本页版本不符/)

const base='http://127.0.0.1:7431/hangul-step/'
const key='hangul-step.writing-note.v1.'+lesson.lessonId+'.'+practice.id
const historyKey='hangul-step.curriculum.v1'
const initialDetails=Array.from({length:48},(_,i)=>['older-'+i,'旧稿 '+i])
const seed=JSON.stringify({
 version:1,completed:{123:{lessonId:'l1-haeyo-eoyo',date:'2026-12-12'}},srs:{124:{dueDate:'2027-01-03'}},
 writingDrafts:Object.fromEntries(initialDetails),speakLogs:{}
})
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const errors=[],unexpected=[]
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:820}})
  page.setDefaultTimeout(6500)
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',route=>{
   const url=route.request().url()
   if(route.request().method()!=='GET'||!url.startsWith(base)){
    unexpected.push(route.request().method()+' '+url)
    return route.abort()
   }
   const path=url.slice(base.length).split('?')[0]||'index.html'
   if(Object.hasOwn(browserFiles,path))return route.fulfill({body:browserFiles[path],contentType:
    path==='index.html'?'text/html; charset=utf-8':'application/json'})
   return route.fulfill({status:404})
  })
  await page.addInitScript(({historyKey,seed})=>{
   if(localStorage.getItem(historyKey)===null)localStorage.setItem(historyKey,seed)
   localStorage.setItem('hangul-step.ja','off')
  },{historyKey,seed})
  const w=page.locator('[data-cur-workbook]')
  const draft=w.getByLabel('我的韩语草稿')
  const save=w.getByRole('button',{name:'保存草稿并开始自查'})
  const remove=w.getByRole('button',{name:'删除草稿'})
  const show=w.getByRole('button',{name:/查看讲评范例/})
  const check=w.locator('[data-workbook-selfcheck]')
  const checkCount=async()=>await w.locator('[data-workbook-count]').textContent()
  const stored=async()=>await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
  const notShown=async()=>{
   for(const o of [practice.initialDraft,practice.example])assert(!(await page.locator('body').innerText()).includes(o.text))
   assert.equal(await w.locator('.cur-workbook-sample').count(),0)
  }
  await page.goto(base+'#lesson/'+lesson.lessonNo)
  await w.waitFor()
  assert.equal(await page.locator('[data-ex-idx]').count(),lesson.checks.length+1)
  assert.equal(await page.locator('.cur-ex-passed').count(),0)
  assert.equal(await check.count(),0)
  assert.equal(await show.count(),0)
  await notShown()
  assert.equal(await w.evaluate(el=>el.scrollWidth<=el.clientWidth+2),true)
  await save.focus()
  await page.keyboard.press('Enter')
  assert.match(await w.getByRole('status').textContent(),/还是空的/)
  assert.equal(await stored(),null)
  const address='가 3 😸\n가'
  await draft.fill(address)
  assert.equal(await checkCount(),'2')
  assert.equal(await stored(),null)
  await draft.dispatchEvent('compositionstart')
  await save.press('Space')
  assert.equal(await stored(),null)
  await draft.dispatchEvent('compositionend')
  await save.press('Space')
  await check.waitFor()
  assert.equal(await check.evaluate(el=>el===document.activeElement),true)
  assert.equal((await stored()).draft,address)
  assert.equal((await stored()).exampleSeen,false)
  await notShown()
  assert.equal(await w.getByRole('checkbox').count(),practice.criteria.length)
  await w.getByRole('checkbox').first().check()
  await draft.fill('미저장') // not persisted by a subsequent model reveal
  await show.press('Enter')
  assert.equal(await w.locator('[data-workbook-opened]').evaluate(el=>el===document.activeElement),true)
  assert.equal((await stored()).draft,address)
  assert.equal((await stored()).exampleSeen,true)
  assert.deepEqual(await w.locator('.cur-workbook-sample').allTextContents(),[practice.initialDraft.text,practice.example.text])
  assert(await w.getByRole('checkbox').first().isChecked())
  await w.getByRole('button',{name:'收起讲评范例'}).press('Enter')
  await notShown()
  await page.reload()
  await w.waitFor()
  assert.equal(await draft.inputValue(),address)
  assert.match(await show.innerText(),/已看过/)
  await notShown()
  page.once('dialog',d=>d.dismiss())
  await remove.press('Enter')
  assert.equal((await stored()).draft,address)
  page.once('dialog',d=>d.accept())
  await remove.press('Enter')
  assert.equal(await draft.inputValue(),'')
  assert.equal(await check.count(),0)
  assert.equal(await show.count(),0)
  assert.deepEqual(await stored(),{v:1,draft:'',exampleSeen:true})
  await notShown()
  await page.reload()
  await w.waitFor()
  assert.equal(await draft.inputValue(),'')
  assert.equal(await check.count(),0)
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),historyKey),seed)
  assert.equal(await page.locator('.cur-complete').count(),0)
  assert.equal(await page.locator('.cur-ex-passed').count(),0)

  // Do not overwrite a new draft saved by a different tab.
  const other={v:1,draft:'다른 창',exampleSeen:true}
  await page.evaluate(({key,other})=>localStorage.setItem(key,JSON.stringify(other)),{key,other})
  await draft.fill('이 페이지')
  await save.press('Enter')
  assert.match(await w.getByRole('status').textContent(),/另一页更新/)
  assert.deepEqual(await stored(),other)
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),historyKey),seed)
  await page.close()
 }
 assert.deepEqual(errors,[])
 assert.deepEqual(unexpected,[])
 console.log('writing workspace: '+(released?'real #193 ('+released.publication.mode+')':'hash-pinned fixture')+' / 320,390,1280 / IME / keyboard / explicit local save, reveal and delete / unchanged 48 old drafts / '+malformed.length+' bad packets rejected')
}finally{await browser.close()}
