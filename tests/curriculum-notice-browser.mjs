// Run from a built repo. If #194 isn't released yet, opt into a private,
// in-memory catalog fixture: pass prior and later lesson draft paths plus workbook.
// No files produced by this fixture are eligible for publication.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const json=file=>JSON.parse(readFileSync(file,'utf8'))
const digest=body=>createHash('sha256').update(body).digest('hex')
const requestBase='https://hangul-step.invalid/hangul-step/'
const plan=json('curriculum/manifest.json')
const pack=json('stages/stage-1.json')
let pageHtml=readFileSync('index.html','utf8')
const args=process.argv.slice(2)
if(pack.last<194){
 assert.equal(pack.last,187)
 assert.equal(args.length,3,'supply private 188–190, 191–194 and workbook paths for synthetic release')
 const add=[...json(args[0]),...json(args[1])]
 assert.deepEqual(add.map(l=>l.lessonNo),[188,189,190,191,192,193,194])
 add.at(-1).readingPractice=json(args[2]).readingPractice
 pack.lessons.push(...add)
 pack.last=194
 plan.index.push(...add.map(l=>({no:l.lessonNo,lessonId:l.lessonId,stage:1,unit:l.unitId,kind:'core',title:l.title,pattern:l.focus})))
 const needle="{code:'u1-12',title:'礼貌请求、主语敬语与场景 7–9',first:180,last:187}"
 assert.equal(pageHtml.split(needle).length,2)
 pageHtml=pageHtml.replace(needle,needle+", {code:'u1-13',title:'未发布测试夹具',first:188,last:194}")
}
const lesson=pack.lessons.find(l=>l.lessonNo===194),items=lesson.readingPractice.items
const [mainStage]=plan.stages
const units=pack.last===194?13:new Set(pack.lessons.map(l=>l.unitId)).size
const priorDigest=digest(readFileSync('curriculum/manifest.json'))
const body=JSON.stringify(pack)
const sha=digest(body)
Object.assign(mainStage,{last:pack.last,count:pack.lessons.length,units,bytes:Buffer.byteLength(body),sha,url:'./stages/stage-1.json?v='+sha.slice(0,16)})
const manifest=JSON.stringify(plan)
assert.equal(pageHtml.split(priorDigest).length,2)
pageHtml=pageHtml.replace(priorDigest,digest(manifest))
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:780},reducedMotion:'reduce'})
  page.setDefaultTimeout(5500)
  const errors=[],requests=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
  await page.route('**/*',r=>{
   const url=r.request().url()
   requests.push(url)
   if(url===requestBase)return r.fulfill({body:pageHtml,contentType:'text/html; charset=utf-8'})
   if(url===requestBase+'curriculum/manifest.json')return r.fulfill({body:manifest,contentType:'application/json'})
   if(url===new URL(mainStage.url,requestBase).href)return r.fulfill({body,contentType:'application/json'})
   return r.abort()
  })
  const main=page.locator('main')
  const store=()=>page.evaluate(()=>JSON.stringify(Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))))
  await page.goto(requestBase+'#lesson/194')
  const widget=main.locator('[data-cur-notices]')
  await widget.waitFor()
  const forms=items.map(t=>widget.locator('[data-notice-id="'+t.id+'"]'))
  const assertHidden=async()=>{
   assert.equal(await widget.locator('[data-notice-reveal],[data-notice-translation]').count(),0)
   const dom=await widget.innerHTML()
   assert(!/correctIndex|data-correct/.test(dom),'answer metadata present in DOM')
   for(const t of items){
    assert(!dom.includes(t.translation),'premature translation')
    for(const c of t.choices)assert(!dom.includes(c.feedback),'premature rationale')
   }
  }
  await assertHidden()
  assert.deepEqual(await widget.locator('[data-notice-text]').allTextContents(),items.map(t=>t.text))
  assert.deepEqual(await widget.locator('[data-notice-text]').evaluateAll(nodes=>nodes.map(n=>n.lang)),['ko','ko'])
  const note0=await store(),initialCount=await main.locator('section.cur-practice h2').textContent()
  const count=await main.locator('.cur-ex-card').count()
  assert.equal(count,lesson.checks.length+1)
  const requestCount=requests.length
  const input=main.locator('[data-cur-input]').first()
  await input.fill('초안')
  const r=forms[0].getByRole('radio')
  await r.nth(items[0].correctIndex===0?1:0).focus()
  await page.keyboard.press('Space')
  await assertHidden()
  await page.keyboard.press('Tab')
  assert.equal(await forms[0].locator('[data-notice-submit]').evaluate(n=>document.activeElement===n),true)
  await page.keyboard.press('Enter')
  assert.equal(await forms[0].locator('[data-notice-reveal]').evaluate(n=>document.activeElement===n),true)
  assert((await forms[0].innerText()).includes(items[0].translation))
  assert.equal(await forms[1].locator('[data-notice-reveal]').count(),0)
  await forms[1].locator('[data-notice-skip]').click()
  assert.equal(await forms[1].locator('[data-notice-skipped]').count(),1)
  assert(!(await forms[1].innerText()).includes(items[1].translation))
  assert.equal(await forms[0].locator('[data-notice-reveal]').count(),1)
  await forms[1].locator('[data-notice-reset]').click()
  await forms[1].getByRole('radio').nth(items[1].correctIndex).check()
  assert.equal(await forms[1].locator('[data-notice-reveal]').count(),0)
  await forms[1].locator('[data-notice-submit]').click()
  assert((await forms[1].innerText()).includes(items[1].translation))
  await forms[0].locator('[data-notice-reset]').click()
  assert.equal(await forms[0].locator('[data-notice-reveal]').count(),0)
  assert(await forms[0].locator('[data-notice-submit]').isDisabled())
  assert.equal(await forms[1].locator('[data-notice-reveal]').count(),1)
  assert.equal(await input.inputValue(),'초안','optional widgets must not replace writing input')
  assert.equal(await main.locator('section.cur-practice h2').textContent(),initialCount)
  assert.equal(await store(),note0,'optional notices must not store or grade')
  assert.equal(requests.length,requestCount,'there is no media/network dependency')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'narrow viewport overflows')
  const option=lesson.checks[0].choices.find(c=>c.correct).text
  await main.locator('[data-ex-idx="0"] [data-cur-choice]').filter({hasText:option}).click()
  assert.equal(await forms[1].locator('[data-notice-reveal]').count(),1,'classroom rerender lost optional card state')
  assert.equal(await input.inputValue(),'초안','classroom rerender lost draft')
  await page.goto(requestBase+'#lesson/187')
  await main.locator('.cur-classroom h1').filter({hasText:pack.lessons[70].title}).waitFor()
  assert.equal(await widget.count(),0,'#187 must have no new panel')
  assert.deepEqual(errors,[])
  await page.close()
  console.log('notice browser PASS at '+width+'px')
 }
}finally{await browser.close()}
