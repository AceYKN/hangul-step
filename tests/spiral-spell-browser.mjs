import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {serveStage} from './lib/serve-stage.mjs'

// Local generated build only. Dispatch composition events; no claim of physical
// keyboard / IME or learner verification. Audio assets are tested separately.
const {chromium}=createRequire(import.meta.url)('playwright')
const html=readFileSync('index.html')
const server=createServer((req,res)=>{
 if(serveStage(req,res))return
 if(req.url.split('?')[0]==='/hangul-step/')return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
 res.writeHead(404).end()
})
const canonical={
 's17-r1':'우유예요.','s17-t1':'나무예요.','s18-t1':'물이에요.','s19-r2':'뭐예요?',
 's20-t1':'아니요, 문이에요.','s23-r1':'저는 미나예요.','s23-t1':'저는 유나예요.',
 's28-t1':'모자를 봐요.','s33-r1':'차 주세요.','s33-t1':'빵 주세요.',
 's37-r1':'한 잔','s37-t1':'세 잔','s38-r1':'삼천 원','s39-r1':'얼마예요?',
 's41-r1':'두 시 반','s41-t1':'한 시 반','s43-r1':'카페에 가요.'
}
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const base='http://127.0.0.1:'+server.address().port+'/hangul-step/'
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:800},hasTouch:width===320,timezoneId:'Asia/Taipei'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(6000)
  const field=page.locator('#ime-field'),submit=page.locator('#sp-check'),swap=page.locator('#sp-swap')
  const press=b=>width===320?b.tap():b.click()
  const start=async code=>{
   if(page.url()===base+'#spiral/'+(code-1))await page.reload()
   else await page.goto(base+'#spiral/'+(code-1))
   await page.waitForFunction(n=>document.querySelector('.classroom')?.innerText.includes('S'+n),code)
   for(let n=0;n<5&&!await page.locator('[data-sp-choice]').count();n++)await press(page.locator('#sp-next'))
   await press(page.locator('[data-sp-choice]').filter({hasText:code===45?'ㅗ 和 ㅏ':'抢跑成'}))
   await press(page.locator('#sp-next'))
   await field.waitFor()
  }
  const writtenHistory=async()=>page.evaluate(()=>Object.values(HangulSpiralApp.loadSpiralSave().retrieval.targets)
   .filter(t=>t.skill==='write').flatMap(t=>t.history))
  await start(45)
  const typeGuided=async word=>{
   assert.equal(await page.locator('article .big').textContent(),word)
   await field.fill(word);await press(submit)
   assert.match(await page.locator('.good').innerText(),/跟练完成/)
   await press(page.locator('#sp-next'))
  }
  for(const word of ['아이','커피','토끼'])await typeGuided(word)
  const event=type=>field.evaluate((f,t)=>f.dispatchEvent(new CompositionEvent(t,{bubbles:true})),type)
  await field.fill('돼지')
  await event('compositionstart')
  await field.press('Enter')
  await swap.dispatchEvent('click')
  assert(await field.isVisible())
  await submit.dispatchEvent('pointerdown')
  await event('compositionend')
  await submit.dispatchEvent('click')
  assert.match(await page.locator('#ime-status').innerText(),/还在拼字/)
  assert.equal(await page.locator('main .good,main .bad').count(),0)
  for(const text of ['','abc','ㄱㅏ','가 ㄴ','가ː 나.']){
   await field.fill(text);await press(submit)
   assert((await page.locator('#ime-status').innerText()).length>0)
   assert.equal(await page.locator('main .good,main .bad').count(),0)
  }
  await field.fill('커')
  await press(swap)
  await press(page.locator('[data-sp-key="ㄷ"]'))
  await press(swap)
  assert.equal(await field.inputValue(),'커')
  await press(swap)
  assert.match(await page.locator('#sp-phrase').textContent(),/^ㄷ/)
  await press(swap)
  await field.fill('돼지'.normalize('NFD'));await press(submit)
  assert.match(await page.locator('.good').innerText(),/跟练完成/)
  await press(page.locator('#sp-next'))
  await typeGuided('의자')
  assert.deepEqual(await writtenHistory(),[],'copying is not independent')
  await start(46)
  assert.equal(await page.locator('article [data-word],article details').count(),0)
  await field.fill('무니');await press(submit)
  const first=await page.locator('.bad').innerText()
  assert.match(first,/第 1 格的收音/)
  assert(!/문이|ㄴ/.test(first))
  assert.equal(await field.inputValue(),'무니')
  await press(submit)
  assert.match(await page.locator('.bad').innerText(),/ㄴ/)
  await start(46)
  await field.fill('문 이');await press(submit)
  assert.match(await page.locator('.bad').innerText(),/空格/)
  await field.fill('문이');await press(submit)
  assert.match(await page.locator('.good').innerText(),/订正/)
  const hist=await writtenHistory()
  assert.deepEqual(hist.map(h=>h.category),['miss','correction','correction','correction'])
  assert(hist.every(h=>h.taskId==='s46-r1'&&h.zone==='Asia/Taipei'&&h.inputMode==='ime'))
  await press(page.locator('#sp-next'))
  assert.equal(await page.locator('#sp-hint,[data-sp-listen],article [data-word]').count(),0)
  await field.fill('밥이');await press(submit)
  assert.match(await page.locator('.good').innerText(),/独立拼写正确/)
  assert.equal((await writtenHistory())[0].result,'miss')
  const sentences=['빵이 커요.','빵을 봐요.','물을 주세요.']
  for(const [i,word] of sentences.entries()){
   await press(page.locator('#sp-next'))
   assert.match(await page.locator('#ime-help').innerText(),/空格和半角标点/)
   assert(!(await page.locator('article').innerHTML()).includes(word),'premature complete answer')
   if(i===2)assert.equal(await page.locator('#sp-hint,[data-sp-listen],article [data-word]').count(),0)
   for(const text of [word.replace(' ',''),word.replace(' ','  '),word.slice(0,-1),word+' ']){
    await field.fill(text);await press(submit)
    assert.match(await page.locator('.bad').innerText(),/格后/)
    assert.equal(await field.inputValue(),text)
   }
   await field.fill(word);await press(submit)
   assert.match(await page.locator('.good').innerText(),/订正/)
   assert.equal(await page.locator('.good [data-word]').getAttribute('data-word'),word)
  }
  assert.equal((await writtenHistory()).filter(e=>e.category==='condition_transfer').length,0,'do not promote corrected conditions')
  await start(46)
  await press(swap)
  for(const k of 'ㅁㅜㅁㅇㅣ')await press(page.locator('[data-sp-key="'+k+'"]'))
  await press(submit)
  assert(!/문이|ㄴ/.test(await page.locator('.bad').innerText()))
  await press(submit)
  assert.match(await page.locator('.bad').innerText(),/ㄴ/)
  await press(page.locator('[data-sp-key="ㄴ"]'));await press(submit)
  assert.match(await page.locator('.good').innerText(),/不计输入法实打/)
  const correction=(await writtenHistory()).at(-1)
  assert.equal(correction.inputMode,'screen')
  assert.equal(correction.category,'correction')
  assert.equal(correction.assisted,true)
  // Isolate every real exercise in memory, without changing the source data.
  const result=await page.evaluate(canonical=>{
   const q=s=>document.querySelector(s)
   const ids=[],formats=[]
   const check=(ok,msg)=>{if(!ok)throw Error(ids.at(-1)+': '+msg)}
   for(const [idx,lesson] of HangulSpiralPilot.SPIRAL_LESSONS.entries()){
    const original=lesson.exercises
    try{
     for(const ex of original.filter(e=>e.kind==='spell')){
      ids.push(ex.id)
      const word=ex.orthography||ex.answer
      if(canonical[ex.id]){
       check(word===canonical[ex.id],'orthography')
       check(word.replace(/[ .,?]/g,'')===ex.answer,'legacy answer')
       formats.push(ex.id)
      }
      lesson.exercises=[ex]
      HangulSpiralApp.spiralLesson(idx)
      for(const step of lesson.coreSteps)q('#sp-next').click()
      q('#sp-swap')?.click()
      if(ex.tier!=='guided'){
       check(!q('article [data-word],article details'),'premature answer in DOM')
       const allowsSpokenCue=ex.tier==='recall'&&ex.allowHintBeforeFirst!==false
       check(!!q('[data-sp-listen]')===allowsSpokenCue,'listening cue only on its intended task')
       if(ex.allowHintBeforeFirst===false)check(!q('#sp-hint'),'closed first answer has no text hint')
      }
      const keys=[...document.querySelectorAll('[data-sp-key]')].map(b=>b.dataset.spKey)
      const taught=HangulSpiralPilot.SPIRAL_LESSONS.slice(0,idx+1).map(l=>l.add).join('')
      check(keys.every(k=>taught.includes(k)),'untaught distractor')
      check(keys.length>=(idx>=24?8:1)&&keys.length<=16&&keys.length===new Set(keys).size,'key count')
      check([...document.querySelectorAll('.spiral-builder .keys')].every(row=>row.querySelectorAll('[data-sp-key]').length<=8),'row size')
      check(q('#sp-check').disabled,'empty grade')
      for(const k of spell(ex.answer)){
       const btn=q('[data-sp-key="'+k+'"]:enabled')
       check(btn,'key unavailable: '+k)
       btn.click()
      }
      check(q('#sp-phrase').textContent===word,'screen grouping')
      check(document.documentElement.scrollWidth<=innerWidth+1,'overflow: '+document.documentElement.scrollWidth)
      q('#sp-check').click()
      check(q('.good')?.textContent.includes(word),'feedback')
      check(q('#cue')?.textContent==='拼出了 '+word,'cue')
      check(!q('#sp-next').hidden,'next')
     }
    }finally{lesson.exercises=original}
   }
   return {total:ids.length,formats:formats.sort()}
  },canonical)
  assert.deepEqual(result.formats,Object.keys(canonical).sort())
  assert(result.total>=70)
  // Replay a *fresh* sentence, rather than the earlier correction. Seeing
  // the ready-made spaces/coda slots before returning to IME is assistance.
  const openItem=async id=>page.evaluate(id=>{
   const row=HangulSpiralPilot.SPIRAL_LESSONS[45]
   const saved=row.exercises
   try{
    row.exercises=[saved.find(x=>x.id===id)]
    HangulSpiralApp.spiralLesson(45)
    for(const step of row.coreSteps)document.querySelector('#sp-next').click()
   }finally{row.exercises=saved}
  },id)
  const reset=async()=>page.evaluate(()=>localStorage.clear())
  const checkLatest=async(mode,category)=>{
   const [row]=await writtenHistory()
   assert.equal(row.inputMode,mode)
   assert.equal(row.category,category)
   assert.equal(row.assisted,category==='guided')
  }
  const water='물을 주세요.'
  await reset();await openItem('s46-t2')
  await field.fill(water);await press(submit)
  await checkLatest('ime','condition_transfer')
  await reset();await openItem('s46-t2')
  await press(swap);await press(swap)
  assert.deepEqual(await writtenHistory(),[],'showing a scaffold is not an answer')
  await field.fill(water);await press(submit)
  await checkLatest('ime','guided')
  assert.match(await page.locator('.good').innerText(),/借助/)
  await reset();await openItem('s46-t2');await press(swap)
  await page.reload();await openItem('s46-t2')
  await field.fill(water);await press(submit)
  await checkLatest('ime','guided')
  await reset();await openItem('s46-r1');await press(page.locator('#sp-hint'))
  await page.reload();await openItem('s46-r1')
  await field.fill('문이');await press(submit)
  await checkLatest('ime','guided')
  await reset();await openItem('s46-t2');await press(swap)
  for(const k of 'ㅁㅜㄹㅇㅡㄹㅈㅜㅅㅔㅇㅛ')await press(page.locator('[data-sp-key="'+k+'"]'))
  await press(submit)
  await checkLatest('screen','guided')
  assert.match(await page.locator('.good').innerText(),/不计输入法实打/)
  assert.deepEqual(errors,[])
  console.log('OK · '+width+'px, '+result.total+' spiral spell tasks, 17 canonical forms, native composition guard, fallback drafts, graduated remediation and evidence.')
  await page.close()
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
