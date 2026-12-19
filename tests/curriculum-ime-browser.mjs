import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {classroomFixture} from './lib/classroom-view-fixture.mjs'
import {serveStage} from './lib/serve-stage.mjs'

// Synthetic exercises, served in memory only. No test lesson in the live manifest.
// Chromium dispatches composition events; this is NOT physical-keyboard evidence.
const {chromium}=createRequire(import.meta.url)('playwright')
const exercises=[
 {tier:'transfer',allowHintBeforeFirst:false},
 {checkSpacing:false},
 {checkPunctuation:false},
 {checkSpacing:false,checkPunctuation:false},
 {id:'intentionally-unfinished'}
].map((extra,i)=>({
 id:'input-'+i,skill:'ime',targetId:'fixture-'+i,tier:'recall',kind:'compose',
 prompt:'测试组合输入、词界和标点。',accepted:['가 나.','나 가.'],hints:['检查两块的位置。'],...extra
}))
const lesson={no:117,lessonId:'test-ime-only',stage:1,unit:'1.1',title:'输入测试',kind:'core',
 core:{lead:'仅用测试字串。',examples:[]},layers:{},exercises}
const packet={stage:1,first:117,last:117,units:[{code:lesson.unit}],lessons:[lesson]}
const manifest={schema:1,stages:[{stage:1,first:117,last:117,count:1}],index:[{no:117,stage:1,lessonId:lesson.lessonId}]}
const html=classroomFixture(packet,manifest)
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 const path=req.url.split('?')[0]
 if(path==='/hangul-step/')return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
 res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:800},hasTouch:width===320})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(6000)
  await page.goto('http://127.0.0.1:'+server.address().port+'/hangul-step/#lesson/117')
  const el=(key,i=0)=>page.locator('[data-cur-'+key+'="'+i+'"]')
  const field=el('input'),submit=el('submit')
  await field.waitFor().catch(async err=>{console.error(errors,(await page.locator("body").innerText()).slice(0,500));throw err})
  const clean=async()=>{
   assert.equal(await el('hint').count(),0)
   assert.equal(await page.locator('.cur-ex-card .bad,.cur-ex-passed').count(),0)
   assert.equal(await page.evaluate(()=>localStorage.getItem('hangul-step.curriculum.v1')),null)
  }
  const event=type=>field.evaluate((f,t)=>f.dispatchEvent(new CompositionEvent(t,{bubbles:true})),type)
  const press=b=>width===320?b.tap():b.click()
  await field.fill('가 나.')
  await event('compositionstart')
  await field.press('Enter')
  await clean()
  await submit.dispatchEvent('pointerdown')
  await event('compositionend')
  await submit.dispatchEvent('click')
  await clean()
  assert.match(await el('ime').innerText(),/还在拼字/)
  await field.press('Enter')
  await clean()
  for(const text of ['','abc','ㄱㅏ','가 ㄴ','가ː 나.']){
   await field.fill(text);await press(submit)
   assert((await el('ime').innerText()).length>0,'invalid keyboard or reading annotation: '+text)
   await clean()
  }
  const attempt=async(i,text,ok)=>{
   await el('input',i).fill(text)
   await press(el('submit',i))
   const card=page.locator('[data-ex-idx="'+i+'"]')
   assert.equal(await card.locator(ok?'.good':'.bad').count(),1,'input '+i+' '+text)
   assert.equal(await el('input',i).isDisabled(),ok)
  }
  await field.fill('가나.')
  await submit.focus()
  await page.keyboard.press('Enter')
  const feedback=page.getByRole('group',{name:'再核对一下',exact:true})
  assert.equal(await feedback.evaluate(el=>document.activeElement===el),true)
  assert.match(await feedback.innerText(),/你写了/u)
  for(const invalid of ['가나.','가  나.','가 나?','가 나','가 나. '])await attempt(0,invalid,false)
  assert.equal(await el('hint').count(),1)
  await attempt(0,'나 가.'.normalize('NFD'),true)
  await attempt(1,'가나?',false);await attempt(1,'가나.',true)
  await attempt(2,'가나',false);await attempt(2,'가 나',true)
  await attempt(3,'가나',true)
  assert.deepEqual(errors,[])
  await page.close()
 }
 console.log('OK · Stage classroom: composition, pointer latch, no implicit submit, no premature transfer hints, NFC, accepted forms and explicit layout policies at 320/390/1280px.')
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
