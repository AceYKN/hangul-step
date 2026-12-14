// Render the actual lesson sequence. Skipping a listening or speaking item
// checks only how the pictures are wired, not the quality of anyone's speech.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-step.invalid/hangul-step/'
const html=readFileSync('index.html')
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const errors=[]
try{
 for(const width of [320,390,1280]){
  const page=await b.newPage({viewport:{width,height:812},hasTouch:width<500,timezoneId:'Asia/Taipei'})
  page.setDefaultTimeout(7000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
  await page.route('**/*',r=>r.request().url()===base?r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort())
  await page.clock.setFixedTime(new Date('2026-12-14T12:00:00+08:00'))
  await page.goto(base+'#spiral/0')
  await page.locator('.classroom').waitFor()
  const scene=async(labels,hidden)=>{
   const result=await page.evaluate(()=>{
    const main=document.querySelector('main')
    const images=[...main.querySelectorAll('.sp-picture svg,.sp-pictures svg')]
    return {markup:main.innerHTML.normalize('NFC'),text:main.textContent,images:images.map(el=>{
     const box=el.getBoundingClientRect(),ink=el.getBBox()
     return {alt:el.getAttribute('aria-label'),title:el.querySelector('title')?.textContent,
      role:el.getAttribute('role'),svg:el.outerHTML,geometry:[box.width,box.height,ink.width,ink.height],
      fits:box.left>=0&&box.right<=innerWidth&&ink.x>=0&&ink.y>=0&&ink.x+ink.width<=112&&ink.y+ink.height<=72}
    }),overflow:document.documentElement.scrollWidth>innerWidth}
   })
   assert.equal(result.overflow,false)
   assert.equal(result.images.length,labels.length)
   assert.equal(new Set(result.images.map(r=>r.svg)).size,labels.length)
   assert.equal(await page.locator('.layer-ja,article .big,article [data-word]').count(),0)
   for(const [i,img] of result.images.entries()){
    assert.ok(img.fits,JSON.stringify(img.geometry))
    assert.ok(img.geometry.every(x=>x>=40))
    assert.equal(img.role,'img')
    assert.ok(img.alt.includes(labels[i]),img.alt)
    assert.equal(img.alt,img.title)
    assert.doesNotMatch(img.svg,/[가-힣ㄱ-ㅣᄀ-ᇿ]/u)
    assert.ok(await page.getByRole('img',{name:img.alt,exact:true}).isVisible())
   }
   for(const word of hidden){
    assert.ok(!result.markup.includes(word),'answer in markup: '+word)
    assert.ok(!result.text.replace(/[^가-힣]/gu,'').includes(word),'answer in text: '+word)
   }
  }
  const click=sel=>page.locator(sel).click(),next=()=>click('#sp-next')
  const skipListen=async()=>{await click('#sp-skip-listen');await next()}
  const enter=async(keys,answer)=>{
   await page.evaluate(keys=>{
    for(const key of keys)document.querySelector('[data-sp-key="'+key+'"]:enabled').click()
   },keys)
   await click('#sp-check')
   assert.ok((await page.locator('.good').innerText()).includes(answer))
   await next()
  }
  for(const [idx,label,answer,keys] of [[0,'孩子','아이','ㅇㅏㅇㅣ'],[1,'黄瓜','오이','ㅇㅗㅇㅣ'],[3,'树','나무','ㄴㅏㅁㅜ'],[6,'牛奶','우유','ㅇㅜㅇㅠ']]){
   await page.evaluate(i=>HangulSpiralApp.spiralLesson(i),idx)
   const prose=()=>page.locator('.explanation').innerText()
   if(idx===0)assert.match(await prose(),/一个词.*音节.*字母/s)
   if(idx===3)assert.match(await page.locator('.layer-ref').textContent(),/刚学了 ㅁ/)
   await next()
   if(idx===0)assert.match(await prose(),/两个字母/)
   if(idx!==3)await next()
   if(idx===6)assert.match(await prose(),/只数横线下的短竖/)
   await next()
   if(idx!==0)await skipListen()
   if(idx!==3)await enter(keys,answer)
   await scene([label],[answer])
   await click('[data-sp-key="'+keys[0]+'"]:enabled')
   await scene([label],[answer])
   await click('#sp-undo')
   await enter(keys,answer)
   if(idx!==1)await skipListen()
   const labels=idx===3?['孩子','黄瓜','自己','树']:[label]
   const hidden=idx===3?['아이','오이','나','나무']:[answer]
   await scene(labels,hidden)
   assert.match(await page.locator('.scaffold-head').innerText(),/先自己说/)
   assert.doesNotMatch(await page.locator('.scaffold-head').innerText(),/跟拼/)
   await click('[data-speak-step="spoke"]')
   await scene(labels,hidden)
   await click('#sp-skip-model')
   await next()
  }
  const cues=await page.evaluate(()=>HangulSpiralPilot.SPIRAL_LESSONS.flatMap(l=>l.exercises)
   .filter(e=>e.scenes&&e.kind==='spell').map(e=>[e.answer,[e.prompt,...e.hints].join('')]))
  assert.equal(cues.length,4)
  for(const [answer,cue] of cues){
   const korean=cue.replace(/[^가-힣ㄱ-ㅣᄀ-ᇿ]/gu,'').normalize('NFKC')
   assert.ok(!korean.includes(answer),'complete answer through joined cues')
  }
  const data=await page.evaluate(()=>HangulSpiralApp.loadSpiralSave())
  const writing=Object.values(data.retrieval.targets).filter(t=>t.skill==='write')
  assert.equal(writing.length,4)
  for(const t of writing){
   assert.equal(t.edition,1)
   assert.deepEqual(t.history.map(h=>[h.assisted,h.result]),[[false,'correct']])
  }
  // No pictured preview for a different, unseen combination or a spaced item.
  await page.evaluate(()=>HangulSpiralApp.spiralLesson(2))
  await next();await next();await skipListen()
  await enter('ㄴㅏ','나')
  await scene([],['노'])
  await page.clock.setFixedTime(new Date('2026-12-15T12:00:00+08:00'))
  await page.goto(base+'#spiral-review/0/write')
  await page.locator('[data-review-notice]').waitFor({state:'attached'})
  await scene([],['아이'])
  await page.close()
  console.log('OK · '+width+'px: S01/S02/S04/S07 real picture prompts, Chinese labels, clean recall and speaking, no carryover to transfer/review')
 }
 assert.deepEqual(errors,[])
}finally{await b.close()}
