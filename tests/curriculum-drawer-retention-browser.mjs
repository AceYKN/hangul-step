// Real published Stage 1 recognition and native optional disclosures.
// Local storage and pinch zoom are isolated browser fixtures.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'

const {chromium}=createRequire(import.meta.url)('playwright')
const root='https://hangul-drawer-retention.invalid/hangul-step/'
const html=readFileSync('index.html'),index=readFileSync('curriculum/manifest.json'),packet=readFileSync('stages/stage-1.json')
const stage=JSON.parse(index).stages.find(m=>m.stage===1),lessons=JSON.parse(packet).lessons
const assets=new Map([[root,[html,'text/html; charset=utf-8']],
 [root+'curriculum/manifest.json',[index,'application/json']],
 [new URL(stage.url,root).href,[packet,'application/json']]])
const store='hangul-step.curriculum.v1',legacy='hangul-step.v1'
const saved='{"version":1,"completed":{},"srs":{"194":{"title":"prior work","round":1,"dueDate":"2027-02-01"}},"speakLogs":{},"writingDrafts":{}}'
const old='{"records":[{"round":3,"due":0}],"mistakes":[],"step":0}'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const focused=loc=>loc.evaluate(el=>el===document.activeElement)
const cases=[
 [127,320,'keyboard','both',1,true],
 [128,390,'keyboard','neither',1,false],
 [131,1280,'keyboard','faq',1,false],
 [129,390,'mouse','both',1,false],
 [130,320,'touch','both',1,true],
 [130,390,'touch','faq',1,false],
 [127,320,'touch','both',1.25,false],
 [130,390,'touch','both',1.5,false],
 [130,320,'touch','faq',1.5,false]
]
try{
 for(const [no,width,input,opened,scale,leave]of cases){
  const l=lessons.find(x=>x.lessonNo===no)
  const qIndex=l.checks.findIndex(q=>q.choices.some(o=>!o.correct&&l.steps[o.backStep-1]?.diagram))
  assert(qIndex>=0)
  const authored=l.checks[qIndex],wrong=authored.choices.find(o=>!o.correct&&l.steps[o.backStep-1]?.diagram)
  const correct=authored.choices.find(o=>o.correct)
  const ctx=await browser.newContext({viewport:{width,height:760},hasTouch:input==='touch',isMobile:input==='touch',
   locale:'zh-CN',timezoneId:'Asia/Taipei',serviceWorkers:'block',reducedMotion:'reduce'})
  const p=await ctx.newPage(),errors=[],unexpected=[]
  p.setDefaultTimeout(7000)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('crash',()=>errors.push('Chromium renderer crashed'))
  try{
   await ctx.route('**/*',r=>{
    const q=r.request(),url=q.url(),asset=assets.get(url)
    if(q.method()!=='GET'||!asset){unexpected.push(url);return r.abort()}
    return r.fulfill({body:asset[0],contentType:asset[1]})
   })
   await ctx.addInitScript(s=>{
    localStorage.setItem('hangul-step.ja','off')
    if(localStorage.getItem(s.store)===null)localStorage.setItem(s.store,s.saved)
    if(localStorage.getItem(s.legacy)===null)localStorage.setItem(s.legacy,s.old)
    window.drawerTestWrites=[]
    window.drawerTestClick=null
    window.drawerTestScrolls=[]
    const set=Storage.prototype.setItem,scroll=window.scrollBy.bind(window)
    Storage.prototype.setItem=function(k,v){window.drawerTestWrites.push(k);return set.call(this,k,v)}
    window.scrollBy=(...args)=>{window.drawerTestScrolls.push(args);return scroll(...args)}
    document.addEventListener('click',event=>{
     const choice=event.target.closest?.('[data-cur-choice]')
     if(!choice)return
     const rect=choice.getBoundingClientRect(),v=visualViewport,top=v?.offsetTop??0,height=v?.height??innerHeight
     window.drawerTestClick={pointer:event.pointerType??null,trusted:event.isTrusted,detail:event.detail,
      top:rect.top-top,visible:rect.top>=top&&rect.bottom<=top+height+1,scale:v?.scale??1}
     window.drawerTestScrolls=[]
    },true)
   },{store,legacy,saved,old})
   const drawers=p.locator('.cur-classroom > .layer-stack'),layer=n=>drawers.locator('details[data-layer="'+n+'"]')
   const summary=n=>layer(n).locator(':scope > summary')
   const states=()=>drawers.locator(':scope > details').evaluateAll(ds=>ds.map(d=>d.open))
   const body=()=>drawers.locator('details[data-layer="2"] .layer-body,details[data-layer="4"] .layer-body').allTextContents()
   const read=()=>p.evaluate(k=>localStorage.getItem(k),store)
   const writes=()=>p.evaluate(()=>window.drawerTestWrites.slice())
   const act=loc=>input==='touch'?loc.tap():input==='keyboard'?loc.press('Enter'):loc.click()
   const pixels=button=>button.evaluate(b=>{
    const r=b.getBoundingClientRect(),v=visualViewport,top=v?.offsetTop??0,height=v?.height??innerHeight
    return {visible:r.top>=top&&r.bottom<=top+height+1,scale:v?.scale??1,
     focused:document.activeElement===b,focusTag:document.activeElement.tagName}
   })
   const ensureChoiceVisible=async button=>{
    await button.scrollIntoViewIfNeeded()
    if(scale>1)await button.evaluate(b=>{
     const v=visualViewport,r=b.getBoundingClientRect()
     window.scrollBy(0,r.top-(v.offsetTop+(v.height-r.height)/2))
    })
    await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
   }
   await p.clock.setFixedTime(new Date('2026-12-20T16:00:00+08:00'))
   await p.goto(root+'#lesson/'+no)
   await drawers.waitFor()
   assert.deepEqual(await states(),[false,false,false])
   assert.equal(await p.locator('[data-ja-note]').count(),0)
   if(opened!=='neither'){
    await act(summary(2))
    await act(summary(4))
    if(opened==='faq')await act(summary(2)) // deliberate learner close
   }
   const before=await states()
   assert.deepEqual(before,[opened==='both',false,opened!=='neither'])
   const text=await body()
   assert.equal(await read(),saved)
   assert.deepEqual(await writes(),[])
   if(scale>1){
    const cdp=await ctx.newCDPSession(p)
    try{
     await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:scale})
     await p.waitForFunction(f=>Math.abs(visualViewport.scale-f)<0.02,scale)
    }finally{await cdp.detach()}
   }
   const card=p.locator('[data-ex-idx="'+qIndex+'"]'),buttons=card.locator('[data-cur-choice]')
   const labels=await buttons.allTextContents()
   const wrongIndex=labels.indexOf(wrong.text),rightIndex=labels.indexOf(correct.text)
   assert(wrongIndex>=0&&rightIndex>=0)
   const retry=buttons.nth(wrongIndex)
   await ensureChoiceVisible(retry)
   await act(retry)
   await card.locator('.bad').waitFor()
   const expected=[before[0],true,before[2]]
   assert.deepEqual(await states(),expected,no+' '+width+' '+input+': voluntary drawers must keep their state on recognition redraw')
   assert.deepEqual(await body(),text)
   assert.equal(await p.locator('[data-ja-note]').count(),0)
   const outcome=await pixels(retry),click=await p.evaluate(()=>window.drawerTestClick)
   const movements=await p.evaluate(()=>window.drawerTestScrolls.slice())
   assert(click.trusted)
   assert(outcome.scale===click.scale)
   if(input==='touch') {
    assert.equal(click.pointer,'touch')
    assert(click.visible,'geometry must be based on a choice visible at the actual touch')
    assert(outcome.visible,'touch redraw displaced the retry outside the visual viewport')
    assert(!outcome.focused&&outcome.focusTag==='BODY')
    assert(movements.length<=1,'touch compensation ran more than once')
   }else{
    assert.deepEqual(movements,[])
    if(input==='keyboard'){
     assert(outcome.focused&&outcome.visible)
     assert(await retry.evaluate(el=>document.getElementById(el.getAttribute('aria-describedby'))?.classList.contains('bad')))
    }
   }
   const missRaw=await read()
   const recap=card.locator('.cur-backstep summary'),reveal=card.locator('.cur-backstep .study-map figcaption')
   assert.match(await recap.textContent(),new RegExp('^回看第 '+wrong.backStep+' 步'))
   await act(recap)
   assert.equal(await reveal.textContent(),l.steps[wrong.backStep-1].diagram[1])
   await act(recap)
   assert.equal(await read(),missRaw,'diagram activation changed the archive')
   const miss=JSON.parse(missRaw)
   assert.deepEqual(miss.srs[194],JSON.parse(saved).srs[194])
   assert.deepEqual(Object.values(miss.srs[no].retrieval.targets).flatMap(t=>t.history).map(h=>[h.taskId,h.category,h.mode]),
    [[authored.id,'miss','recognition']])
   assert.deepEqual(await writes(),[store])
   const right=buttons.nth(rightIndex)
   await ensureChoiceVisible(right)
   await act(right)
   await card.locator('.good').waitFor()
   assert.deepEqual(await states(),expected)
   if(input==='keyboard')assert(await focused(card.locator('.good')))
   assert.deepEqual(await p.evaluate(()=>window.drawerTestScrolls),[],'a closed retry should not be scroll-anchored')
   const correctionRaw=await read()
   assert.deepEqual(Object.values(JSON.parse(correctionRaw).srs[no].retrieval.targets).flatMap(t=>t.history)
    .map(h=>[h.taskId,h.category,h.mode]),[[authored.id,'miss','recognition'],[authored.id,'correction','recognition']])
   assert.deepEqual(await writes(),[store,store])
   if(leave){
    await act(p.locator('.cur-classroom a[href="#stage/1"]').first())
    await p.locator('.cur-stage-page').waitFor()
    await p.goBack()
    await drawers.waitFor()
    assert.deepEqual(await states(),[false,false,false],'drawer state survived a different route')
    assert.equal(await read(),correctionRaw)
   }
   assert.equal(await p.evaluate(k=>localStorage.getItem(k),legacy),old)
   assert.deepEqual(errors,[])
   assert.deepEqual(unexpected,[])
   console.log('OK · #'+no+' '+width+'px '+input+' '+scale+'× '+opened+' — drawer/focus/viewport/history'+(leave?'/route reset':''))
  }finally{await ctx.close()}
 }
}finally{await browser.close()}
