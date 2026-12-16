// Run from the repo root after node build.mjs. Exercise the pinned production
// bundle via the actual catalog. No fixture, no JS state injection for answers.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-step.invalid/hangul-step/'
// Use one deployment snapshot for the entire run. Reloading from disk can
// otherwise mix a newly built shell/catalogue with the initial packet.
const html=readFileSync('index.html')
const manifest=readFileSync('curriculum/manifest.json')
const packet=readFileSync('stages/stage-1.json')
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const lessons=JSON.parse(packet).lessons.filter(l=>l.lessonNo>=180&&l.lessonNo<=187)
assert.deepEqual(lessons.map(l=>l.lessonNo),[180,181,182,183,184,185,186,187],'U1.12 is not fully built')
const stage=JSON.parse(manifest).stages.find(s=>s.stage===1)
assert(html.includes('createCurriculumPackets("'+digest(manifest)+'")'),
 'test snapshot has mixed index.html and curriculum/manifest.json; finish building before running the test')
assert(stage?.sha===digest(packet)&&stage.bytes===packet.byteLength,
 'test snapshot has mixed curriculum/manifest.json and stages/stage-1.json; finish building before running the test')
const key='hangul-step.curriculum.v1'
const compact=s=>s.normalize('NFC').replace(/[^가-힣]/gu,'')
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:790},timezoneId:'Asia/Taipei',reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(5000)
  await page.route('**/*',r=>{
   const url=r.request().url()
   if(url===base)return r.fulfill({body:html,contentType:'text/html; charset=utf-8'})
   if(url===base+'curriculum/manifest.json')return r.fulfill({body:manifest,contentType:'application/json'})
   if(url===new URL(stage.url,base).href)return r.fulfill({body:packet,contentType:'application/json'})
   return r.abort() // Even without media, written learning stays usable.
  })
  await page.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
  const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const lookup=async n=>{
   await page.goto(base+'#curriculum')
   await page.locator('#cur-q').fill(String(n))
   await page.locator('#cur-results a[href="#lesson/'+n+'"]').click()
  }
  await lookup(179)
  await page.locator('.cur-classroom a[href="#lesson/180"]').click()
  for(const l of lessons){
   const n=l.lessonNo
   if(n!==180)await lookup(n)
   await page.locator('.cur-classroom h1').filter({hasText:l.title}).waitFor()
   assert.equal(await page.locator('.cur-classroom h1').textContent(),l.title)
   assert.equal(await page.locator('[data-ja-note],[data-cur-hint]').count(),0,'L'+n+': optional JA and pre-hints absent')
   assert.deepEqual(await page.locator('.cur-ex-note').allTextContents(),l.steps.map(s=>s.body))
   assert.deepEqual(await page.locator('.cur-ex-zh').allTextContents(),l.steps.map(s=>s.gloss))
   assert.equal(await page.locator('.cur-core figure').count(),l.steps.filter(s=>s.diagram).length)
   const hidden=[l.production,...l.revisit,...l.repairVariants].flatMap(t=>t.accepted)
   const guard=async()=>{
    const fields=await page.locator('main').evaluate(el=>[el.textContent,...[...el.querySelectorAll('*')].flatMap(t=>t.getAttributeNames().map(k=>t.getAttribute(k)))])
    const visible=fields.map(compact)
    for(const a of hidden)assert(!visible.some(f=>f.includes(compact(a))),'L'+n+': early model in text or attribute: '+a)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'L'+n+': overflow at '+width)
   }
   await guard()
   for(const [i,c] of l.checks.entries()){
    const row=page.locator('[data-ex-idx="'+i+'"] [data-cur-choice]')
    const labels=await row.allTextContents(), answer=c.choices.find(v=>v.correct).text
    assert.equal(labels.filter(x=>x===answer).length,1)
    await row.nth(labels.indexOf(answer)).click()
   }
   await guard()
   const input=page.locator('[data-cur-input]'),submit=page.locator('[data-cur-submit]')
   await input.fill('틀려요.')
   await submit.click()
   await page.locator('.cur-backstep summary').click()
   assert((await page.locator('.cur-backstep').textContent()).includes(l.steps[l.production.backStep-1].body),'L'+n+': inline review')
   await page.locator('[data-cur-hint]').click()
   await guard()
   await input.fill(l.production.accepted.at(-1).normalize('NFD'))
   await submit.click()
   await page.locator('.cur-complete').waitFor()
   const archived=await read()
   assert.equal(archived.completed[n].lessonId,l.lessonId)
   assert.equal(archived.completed[n].independent,false,'corrected work ≠ independent')
   for(const a of hidden)assert(!JSON.stringify(archived).includes(a),'stored model: '+a)
   await page.reload()
   await page.locator('.cur-complete').waitFor()
   assert.deepEqual(await read(),archived)
  }
  assert.deepEqual(errors,[])
  await page.close()
  console.log('OK '+width+'px: #179 → 180 and catalog through #187, JA off, no media, hidden answers, corrected work, NFC and reload.')
 }
}finally{await browser.close()}
