// Exercises the real #192 panel when present. Before integration, tests an
// in-memory classroom without publishing or altering any lesson source.
import assert from 'node:assert/strict'
import {publishedCurriculumFiles,readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import {runInNewContext} from 'node:vm'

const {chromium}=createRequire(import.meta.url)('playwright')
const read=f=>readFileSync(f,'utf8')
const sha=s=>createHash('sha256').update(s).digest('hex')
const html=read('index.html'),indexText=read('curriculum/manifest.json')
const stage=JSON.parse(read('stages/stage-1.json'))
const live=stage.lessons.find(l=>l.morphologyPractice)
const lesson=live??stage.lessons[0]
const memory=process.env.HANGUL_MORPH_DRAFT
const columns=[
 {id:'present',label:'现在礼貌体'},{id:'past',label:'过去礼貌体'},
 {id:'condition',label:'条件（如果）'},{id:'prediction',label:'预测'}
]
const wordStem=['막','늦','곱','빗','깎','갚','굳','깊','감','맑']
const drill=live?.morphologyPractice??(memory?JSON.parse(read(memory)).morphologyPractice:{
 version:1,kind:'morphology-grid',title:'动词写四次',instructions:'一行写四格。',officialEvidence:false,columns,
 // Only exercise UI/grade isolation on private fixtures. Authored rules and
 // forms are validated against the independent #192 workbook review.
 rows:wordStem.map((v,i)=>({id:'test-'+i,lemma:v+'다',meaning:'测试词'+(i+1),context:'只写需要的词尾。',
  backStep:1,cells:columns.map(({id},j)=>({columnId:id,answer:v+['아요','았어요','으면','을 거예요'][j],
   why:'再看这个词干和词尾。',backStep:j+1}))}))
})
lesson.morphologyPractice=drill
function seal(packet){
 const index=JSON.parse(indexText),body=JSON.stringify(packet)+'\n',digest=sha(body)
 Object.assign(index.stages[0],{sha:digest,bytes:Buffer.byteLength(body),url:'./stages/stage-1.json?v='+digest.slice(0,16)})
 const catalog=JSON.stringify(index,null,1)+'\n'
 const shell=html.replace('createCurriculumPackets("'+sha(indexText)+'")','createCurriculumPackets("'+sha(catalog)+'")')
 return {catalog,shell,body}
}
const {catalog,shell,body}=seal(stage)
if(live){assert.equal(catalog,indexText);assert.equal(shell,html)}
// The mutated-packet checks retain the explicit legacy fixture above.
// With an approved lesson present, the positive browser path instead uses
// the one built index and the exact resources selected by its policy.
const released=live?publishedCurriculumFiles():null
const browserFiles=released?.files??{'index.html':shell,'curriculum/manifest.json':catalog,'stages/stage-1.json':body}
if(released)assert.equal(released.packet.toString('utf8'),body)

assert(!catalog.includes('morphologyPractice'))
const load=runInNewContext(['curriculum-morphology','curriculum-notices','curriculum-repair','curriculum-assessment','curriculum-long-listen','curriculum-capstone','curriculum-readiness','curriculum-packet'].map(n=>read('src/'+n+'.js')).join('\n;')+'\ncreateCurriculumPackets',{crypto,TextDecoder})
async function project(change){
 const packet=structuredClone(stage),l=packet.lessons.find(row=>row.lessonNo===lesson.lessonNo)
 change(l.morphologyPractice)
 const {catalog,body}=seal(packet)
 const packets=load(sha(catalog),url=>Buffer.from(url.startsWith('./stages/')?body:catalog))
 return (await packets.stage(await packets.catalog(),1)).lessons.find(row=>row.no===lesson.lessonNo).morphologyPractice
}
assert.deepEqual(JSON.parse(JSON.stringify(await project(()=>{}))),drill)
for(const mutate of [
 g=>g.officialEvidence=true,g=>g.rows.pop(),g=>g.columns.reverse(),g=>g.rows[0].cells.pop(),
 g=>g.rows[1].id=g.rows[0].id,g=>g.rows[0].cells[0].backStep=0,g=>g.rows[0].cells[0].answer='[가ː]',
 g=>g.rows[0].cells[3].answer='읽을거예요',g=>g.rows[0].cells[0].answer=g.rows[1].cells[0].answer,
 g=>g.rows[0].cells[0].why=g.rows[0].cells[1].answer,g=>g.rows[0].context=g.rows[0].cells[0].answer,
 g=>g.rows[0].cells[0].url='https://invalid.example',g=>g.instructions='<script>invalid</script>'
])await assert.rejects(project(mutate),/课程包与本页版本不符/)

const base='http://127.0.0.1:7432/hangul-step/'
const errors=[]
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce'})
  page.setDefaultTimeout(5000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
  await page.route('**/*',r=>{
   const url=r.request().url()
   if(!url.startsWith(base))return r.abort()
   const f=url.slice(base.length).split('?')[0]||'index.html'
   if(Object.hasOwn(browserFiles,f))return r.fulfill({body:browserFiles[f],contentType:
    f==='index.html'?'text/html; charset=utf-8':'application/json'})
   return r.fulfill({status:404})
  })
  await page.goto(base+'#lesson/'+lesson.lessonNo)
  const box=page.locator('[data-cur-morph]'),c=i=>box.locator('[data-morph-cell="'+i+'"]')
  const field=i=>c(i).locator('input')
  const check=i=>c(i).locator('[data-morph-check]').press('Enter')
  const count=box.locator('[data-morph-total]')
  const state=()=>page.evaluate(()=>localStorage.getItem('hangul-step.curriculum.v1'))
  await box.waitFor()
  const before=await state()
  assert.match(await box.innerText(),/不是独立迁移或正式成绩/)
  assert.equal(await box.locator('input').count(),4)
  assert.equal(await box.locator('option').count(),10)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  const first=drill.rows[0].cells[0],previous=drill.rows[0].cells[1]
  await field(0).fill(first.answer)
  await field(0).dispatchEvent('compositionstart')
  await field(0).press('Enter')
  await check(0)
  assert.match(await c(0).locator('[role="status"]').innerText(),/还在拼字/)
  assert.equal(await c(0).locator('.good').count(),0)
  await field(0).dispatchEvent('compositionend')
  assert.equal(await c(0).locator('.good').count(),0)
  await field(0).fill('틀려요')
  await check(0)
  assert.equal(await box.locator('[data-morph-answer]').count(),0)
  assert.equal(await c(1).locator('[data-morph-feedback] > *').count(),0)
  await c(0).locator('[data-morph-show]').press('Enter')
  assert.equal(await c(0).locator('[data-morph-answer]').innerText(),first.answer)
  assert.equal(await box.locator('[data-morph-answer]').count(),1)
  assert(!((await c(1).innerHTML()).includes(previous.answer)))
  assert(await c(0).locator('[data-morph-result]').evaluate(el=>el===document.activeElement))
  await c(0).locator('[data-morph-back]').press('Enter')
  assert((await page.locator(':focus').innerText()).startsWith('第 '+first.backStep+' 步'))
  await field(0).fill(first.answer)
  await check(0)
  assert.match(await c(0).locator('.good').innerText(),/跟练写对了/)
  await field(1).fill(previous.answer)
  await field(1).press('Enter')
  assert.equal(await c(1).locator('.good').count(),0)
  await box.locator('[data-morph-next]').press('Enter')
  assert(await box.locator('[data-morph-row-title]').evaluate(el=>el===document.activeElement))
  assert.match(await box.locator('[data-morph-row-title]').innerText(),/^第 2/)
  await page.reload()
  await box.waitFor()
  assert.match(await box.locator('[data-morph-row-title]').innerText(),/^第 2/)
  await box.locator('#morph-row').selectOption('0')
  assert.equal(await field(1).inputValue(),previous.answer)
  assert.match(await c(0).locator('.good').innerText(),/跟练写对了/)
  assert.match(await count.innerText(),/1 \/ 40/)
  for(const [i,row]of drill.rows.entries()){
   await box.locator('#morph-row').selectOption(String(i))
   for(const [j,t]of row.cells.entries()){
    await field(j).fill(t.answer)
    await check(j)
    assert.match(await c(j).locator('.good').innerText(),/写对了/)
   }
   assert.equal(await box.locator('[data-morph-answer]').count(),0)
  }
  assert.match(await count.innerText(),/40 \/ 40/)
  assert.equal(await state(),before,'worksheet must not create lesson or review evidence')
  await page.reload()
  assert.match(await count.innerText(),/40 \/ 40/)
  assert.equal(await state(),before)
  await page.close()
  console.log('OK',width,'#'+lesson.lessonNo,(released?'live package ('+released.publication.mode+')':memory?'authored preview':'synthetic fixture'),'· 40 cells · IME, copy isolation, local resume, zero curriculum evidence')
 }
}finally{await browser.close()}
assert.deepEqual(errors,[])
