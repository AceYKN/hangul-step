import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {serveStage} from './lib/serve-stage.mjs'

// Synthetic exercises, served in memory only. No test lesson in the live manifest.
// No real audio is played here: the speech widget is stubbed only to test the
// boundary between a saved self-report and scored evidence.
const {chromium}=createRequire(import.meta.url)('playwright')
const html=readFileSync('index.html')
const choice={id:'read',targetId:'word',kind:'choice',tier:'recall',skill:'read',prompt:'哪一项是本课的词？',
 options:[{label:'甲',why:'对。'},{label:'乙',why:'再看一次。'}],correctIndex:0}
const compose={id:'word.input',targetId:'word',kind:'compose',tier:'recall',skill:'ime',prompt:'试试拼写。',
 accepted:['가 나.'],hints:['先确定词界。']}
const base={stage:1,unit:'1.1',edition:2,kind:'core',core:{lead:'仅用测试字串。',examples:[]},layers:{}}
const lessons=[
 {...base,no:117,lessonId:'test-recall',title:'两种技能',exercises:[choice,compose]},
 {...base,no:118,lessonId:'test-self',title:'自查',exercises:[
  {...choice,id:'hearing',skill:'listen',audio:{sourceType:'pregenerated_tts'}},
  {...choice,id:'speaking-choice',skill:'speak'},
  {kind:'speak_selfcheck',id:'voice',tier:'recall',skill:'speak',prompt:'先说一遍，再对照。',modelText:'네.'},
  {kind:'writing_workshop',id:'writing',tier:'recall',skill:'write',prompt:'自己写一段。'}
 ]},
 {...base,no:119,lessonId:'test-guided',title:'跟练',exercises:[{...compose,tier:'guided'}]}
]
const packet={stage:1,first:117,last:119,units:[{code:base.unit}],lessons}
const manifest={schema:1,stages:[{stage:1,first:117,last:119,count:3}],index:lessons.map(({no,stage,lessonId})=>({no,stage,lessonId}))}
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 const path=req.url.split('?')[0]
 if(path==='/hangul-step/')return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
 const data=path==='/hangul-step/curriculum/level-1.json'?packet:path==='/hangul-step/curriculum/manifest.json'?manifest:null
 if(data)return res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(data))
 res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const url='http://127.0.0.1:'+server.address().port+'/hangul-step/'
 const key='hangul-step.curriculum.v1'
 const page=await browser.newPage({viewport:{width:390,height:844},timezoneId:'Asia/Taipei'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(5000)
 const day=async d=>page.clock.setFixedTime(new Date(d+'T23:45:00+08:00'))
 const load=async(no=117)=>{
  await page.goto(url+'#lesson/'+no)
  await page.locator('.cur-classroom h1').waitFor()
 }
 const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 const target=async skill=>(await read()).srs[117].retrieval.targets['test-recall:word:'+skill+':2']
 const el=(key,i=0)=>page.locator('[data-cur-'+key+'="'+i+'"]')
 const input=async(text='가 나.',i=1)=>{
  await el('input',i).fill(text)
  await el('submit',i).click()
 }
 const pick=i=>el('choice',i+':0').click()
 await day('2026-12-31')
 await load()
 await pick(0)
 assert.equal((await read()).completed[117],undefined)
 assert.equal((await target('read')).history[0].category,'recognition')
 await input()
 await page.locator('.cur-complete').waitFor()
 assert.equal((await read()).completed[117].independent,true)
 assert.equal((await read()).srs[117].dueDate,'2027-01-01')
 assert.equal((await target('ime')).history[0].category,'recall')
 assert.equal((await target('ime')).history[0].zone,'Asia/Taipei')
 assert(!JSON.stringify((await read()).srs).includes('가 나.'))
 await day('2027-01-01')
 await page.goto(url+'#curriculum')
 await page.locator('.cur-due a[href="#lesson/117"]').click()
 await pick(0);await input()
 assert.equal((await read()).srs[117].dueDate,'2027-01-04')
 await day('2027-01-04')
 await page.reload()
 await pick(0);await input('가나.')
 assert.equal((await target('ime')).round,1)
 assert.equal((await target('ime')).consecutiveMisses,1)
 assert.equal((await target('read')).dueDate,'2027-01-11')
 assert.equal((await read()).srs[117].dueDate,'2027-01-05')
 await page.reload()
 await input();await pick(0)
 assert.equal((await read()).completed[117].independent,false)
 assert.deepEqual((await target('ime')).history.slice(-2).map(x=>x.category),['miss','correction'])
 assert.equal((await target('ime')).dueDate,'2027-01-05')
 assert.equal((await target('read')).round,2)
 assert.equal((await target('ime')).transferPassed,false)
 await day('2027-01-05')
 await page.reload()
 await el('hint',1).click();await input()
 assert.equal((await target('ime')).history.at(-1).category,'guided')
 assert.equal((await target('ime')).dueDate,'2027-01-06')
 assert.equal((await target('ime')).consecutiveMisses,1)
 await day('2027-01-06')
 await page.reload()
 await input()
 assert.equal((await target('ime')).dueDate,'2027-01-13')
 assert.equal((await read()).srs[117].dueDate,'2027-01-11')
 await page.evaluate(()=>{
  window.HangulV2UI={...window.HangulV2UI,createSpeakSelfCheck:()=>({
   renderHtml:()=>'<button data-speak-submit="1">测试自查</button>',
   bindModel(){}, // Some classroom builds bind playback at render time.
   submit:()=>({ok:true,mode:'starter'})
  })}
 })
 await load(118)
 await pick(0);await pick(1)
 await page.locator('[data-speak-submit]').click()
 await el('writing',3).fill('한글로 씁니다.')
 await el('writing-done',3).click()
 assert.match(await page.locator('.cur-complete').innerText(),/不计独立成绩/)
 assert.equal((await read()).completed[118].independent,false)
 assert.equal((await read()).speakLogs['test-self'].mode,'starter')
 assert.equal((await read()).srs[118],undefined)
 await load(119)
 await input('가 나.',0)
 assert.equal((await read()).completed[119].independent,false)
 assert.equal(Object.values((await read()).srs[119].retrieval.targets)[0].history[0].category,'guided')
 // A stale page must not overwrite another tab's progress or a corrupt archive.
 await load()
 await page.evaluate(k=>localStorage.setItem(k,'{unreadable'),key)
 await pick(0);await input()
 assert.match(await page.locator('.cur-complete').innerText(),/没有保存/)
 await page.reload();await pick(0);await input()
 assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),'{unreadable')
 assert.deepEqual(errors,[])
 console.log('OK · classroom evidence by target, assisted and independent review, reload, no self-check promotion, preserved unreadable archive.')
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
