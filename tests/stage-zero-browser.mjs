import {serveStage} from './lib/serve-stage.mjs'
// Optional: use the same external Playwright installation as tests/audio.mjs.
// The lesson is real browser UI. Speech callbacks are simulated, not heard.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
const { chromium }=createRequire(import.meta.url)('playwright')
const html=readFileSync('index.html')
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 if(req.url==='/hangul-step/')res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
 else res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
let browser
try{
 const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(15000)
 await page.addInitScript(()=>{
   const syn=new EventTarget()
   syn.calls=[]
   syn.voices=[{lang:'ko-KR',name:'Simulated'}]
   syn.getVoices=()=>syn.voices
   syn.cancel=()=>{}
   syn.speak=u=>{syn.calls.push(u);u.onstart()}
   Object.defineProperty(window,'speechSynthesis',{value:syn})
   Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text}}})
   localStorage.setItem('hangul-step.ja','off')
 })
 await page.goto(base)
 // Use one UI loop per width. Submitting goes through rendered buttons;
 // simulated composition and speech never stand for hardware validation.
 for(const width of [320,390,1280]){
   await page.setViewportSize({width,height:820})
   await page.evaluate(()=>{
     const records=Array.from({length:111},()=>({round:3,due:0}))
     localStorage.setItem('hangul-step.v1',JSON.stringify({records,mistakes:['0:2'],step:0}))
     history.replaceState(null,'','#learn/111')
   })
   await page.reload()
   await page.waitForFunction(()=>current?.i===111)
   await page.evaluate(()=>{
     const verify=(ok,why)=>{if(!ok)throw new Error(location.hash+' · '+why)}
     const btn=query=>{const node=document.querySelector(query);verify(node&&!node.disabled&&!node.hidden,'not available '+query);node.click()}
     const fit=()=>{
      verify(document.documentElement.scrollWidth<=innerWidth,'overflow on '+main.innerText.slice(0,45))
      verify(!main.querySelector('[lang=ja]'),'comparison is off')
     }
     const visit=h=>{history.replaceState(null,'','#'+h);route();fit()}
     const ime=text=>{const f=$('#ime-field');f.value=text;f.dispatchEvent(new InputEvent('input'));btn('#ime-check')}
     const soft=text=>{
       if($('#ime-pad').hidden)btn('#ime-switch')
       for(const c of [...text].map(parts).join(''))btn('#ime-pad [data-key="'+c+'"]')
       btn('#ime-pad [data-act=submit]')
     }
     verify(known()===111&&!japanese,'seed')
     const old=JSON.stringify(state.records)
     for(const name of ['four','zero','letters','typing/113']){
       visit(name)
       verify(!$('#go-read')&&!$('#start-four')&&!$('#letter-0')&&!$('#copy-next'),'opened too early')
     }
     for(let i=111;i<116;i++){
       visit('learn/'+i)
       if(i<115){
         const link=$('main a[href^="#typing/"]')
         verify(link?.hash==='#typing/'+(i+1),'missing follow-along')
         visit(link.hash.slice(1))
         for(const [j,[word]] of typingModels[i+1].entries()){
          verify(main.innerText.includes(word),'wrong follow-along')
          fit()
          if(j%2){
           soft(word)
           verify($('#ime-status').innerText.includes('一样'),'pad copy '+word)
           btn('#ime-switch')
          }else{
           ime(word.normalize('NFD'))
           verify($('#ime-status').innerText.includes('一样'),'system copy '+word)
          }
          btn('#copy-next')
         }
         visit('learn/'+i)
       }
       const count=course[i].steps.length+1
       for(let j=0;j<count;j++){fit();btn('main [data-act=next]')}
       for(let q=0;q<2;q++){
         fit()
         btn('main [data-index="0"]')
         btn('main [data-act=advance]')
       }
       fit()
       const answer=question(i,2).answer
       verify(!main.outerHTML.includes(answer),'visible key')
       const prev=JSON.stringify(state),field=$('#ime-field')
       field.dispatchEvent(new CompositionEvent('compositionstart'))
       ime('아')
       verify(!solved&&prev===JSON.stringify(state),'composition changed progress')
       field.dispatchEvent(new CompositionEvent('compositionend'))
       ime(answer.normalize('NFD'))
       verify(solved,'system spelling '+(i+1))
       btn('main [data-act=advance]')
       verify(known()===i+1,'next not unlocked')
       if(i===114)verify($('main a[href="#four"]'),'four not linked')
       if(i===115)verify($('main a[href="#zero"]'),'four axes not linked')
     }
     verify(JSON.stringify(state.records.slice(0,111))===old,'old progress changed')
     const stable=()=>JSON.stringify([state,localStorage.getItem('hangul-step.v1')])
     const saved=stable()
     visit('review')
     verify($('main a[href="#four"]')&&$('main a[href="#zero"]'),'review entries')
     visit('four')
     btn('#start-four')
     for(const [i,[,text]] of timedPractice.entries()){
       fit()
       verify(!main.outerHTML.includes(text),'visible timed key')
       if(i===0)ime(text.replace(' ',''))
       if(i===3)soft(text)
       else ime(text)
     }
     verify(main.innerText.includes('3 / 4')&&main.innerText.includes('屏幕键盘 1 句'),'timed report')
     visit('zero')
     for(const axis of ['read','type','listen','dictate']){
       btn('#go-'+axis)
       const audio=!!$('#zero-hear')
       if(audio)btn('#zero-hear')
       btn('main a[href="#zero"]')
       if(audio)speechSynthesis.calls.at(-1).onend()
       verify($('#go-read')&&!$('#zero-input'),'same hash return '+axis)
     }
     btn('#go-read')
     for(let i=0;i<12;i++){
       const correct=readingEdges.find(([,text])=>main.innerText.includes(text))?.[2]
       verify(correct,'cannot identify reading edge')
       fit()
       const match=$('#read-0').innerText===correct
       btn('#read-'+(match===(i>0)?0:1))
       btn('#read-next')
     }
     verify(main.innerText.includes('11 / 12')&&zeroResults.read.review.length===1,'reading result')
     btn('#go-type')
     ime(stageKeyboard[1])
     verify(zeroResults.type.summary.includes('一致'),'keyboard result')
     for(const axis of ['listen','dictate']){
       btn('#go-'+axis)
       verify(!/[가-힣ㄱ-ㅣ]/u.test(main.outerHTML),'unmasked before hearing')
       btn('#zero-hear')
       speechSynthesis.calls.at(-1).onerror()
       verify(!$('#zero-input').childElementCount&&$('#zero-status').innerText.includes('3 遍'),'bad audio')
       btn('#zero-skip')
       verify(zeroResults[axis].summary.includes('未测'),'skipping')
       btn('#go-'+axis)
       for(let i=0;i<3;i++){
         btn('#zero-hear')
         verify($('#zero-input').inert,'not locked while busy')
         speechSynthesis.calls.at(-1).onend()
       }
       const word=speechSynthesis.calls.at(-1).text
       verify($('#zero-hear').disabled&&!main.outerHTML.includes(word),'replay or leak')
       if(axis==='dictate')ime(word)
       else{
         const gloss=stageListening.find(([s])=>s===word)[1]
         const b=[...main.querySelectorAll('button.choice')].find(e=>e.innerText===gloss)
         verify(b,'no matching option')
         b.click()
       }
       verify(main.innerText.includes(word)&&zeroResults[axis].summary.includes('对上'),'post-check')
       btn('#zero-finish')
     }
     visit('letters')
     for(let i=0;i<67;i++){
       const letter=main.querySelector('h2 [lang=ko]').textContent
       const text=orderKeys(layoutTable[letter])
       const b=[...main.querySelectorAll('button.choice')].find(e=>e.innerText===text)
       verify(b,'missing key '+letter)
       b.click()
     }
     verify(main.innerText.includes('67 / 67'),'key review')
     verify(saved===stable(),'workshops changed v1')
     // Exercise a *real* last-unit due item. Rewriting the same phrase via
     // the screen keys must not count as the independent transfer.
     const i=113,r=state.records[i]
     r.round=0
     schedule(r,new Date(2000,0,1).getTime())
     visit('due/'+i)
     const original=question(i,3).answer
     ime(original.replace(' ',''))
     verify(r.repair===3&&$('#feedback').innerText.includes('漏了空格'),'due spacing diagnosis')
     btn('[data-act=recap]')
     btn('[data-act=resume]')
     verify($('#ime-field').value===original.replace(' ',''),'lost correction draft')
     soft(original)
     verify(r.repair===null&&nextExtra(state,i)===6,'repair was credited as transfer')
     visit('extra/'+i+'/6')
     const variant=question(i,6).answer
     verify(!main.outerHTML.includes(variant)&&original!==variant,'variant displayed or reused')
     ime(variant)
     verify(!('repair' in r)&&r.attempted?.length===1&&r.round===0&&r.dueDate>localDay(Date.now()),'no new schedule')
     verify(JSON.stringify(state.records.slice(0,111))===old,'repair changed previous records')
   })
   await page.goto(base+'#zero')
   await page.reload()
   assert.ok(await page.evaluate(()=>known()===116&&state.records[113].attempted?.length===1&&$('#go-read')&&Object.keys(zeroResults).length===0))
   assert.deepEqual(errors,[])
   console.log('OK · '+width+'px · #112–116, 17 follow-alongs, timed work, separate reports, 67 letter positions and independent repair; simulated audio and IME')
 }
}finally{
 await browser?.close()
 server.close()
}
