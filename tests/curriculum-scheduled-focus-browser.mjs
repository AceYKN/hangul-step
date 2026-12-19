// Actual approved beginner lesson, no fixture data in the release. Browser
// clock and local archive are disposable; this is not a real learner result.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'

const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-scheduled-focus.invalid/hangul-step/'
const html=readFileSync('index.html'),catalog=readFileSync('curriculum/manifest.json'),packet=readFileSync('stages/stage-1.json')
const meta=JSON.parse(catalog).stages.find(r=>r.stage===1)
const lesson=JSON.parse(packet).lessons.find(l=>l.lessonNo===121)
const route='#lesson/'+lesson.lessonNo,[v1,v2]=lesson.repairVariants,[d1]=lesson.revisit
const key='hangul-step.curriculum.v1',wrong='틀려요.'
const built=new Map([[base,[html,'text/html; charset=utf-8']],[base+'curriculum/manifest.json',[catalog,'application/json']],
 [new URL(meta.url,base).href,[packet,'application/json']]])
const now=Date.parse('2026-12-20T16:00:00+08:00')
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
const focused=element=>element.evaluate(el=>el===document.activeElement)
try{
 for(const [width,touch]of [[320,false],[390,false],[1280,false],[320,true],[390,true]]){
  const ctx=await browser.newContext({viewport:{width,height:760},hasTouch:touch,isMobile:touch,
   timezoneId:'Asia/Taipei',locale:'zh-CN',reducedMotion:'reduce',serviceWorkers:'block'})
  const p=await ctx.newPage(),errors=[],unexpected=[]
  p.setDefaultTimeout(6500)
  p.on('pageerror',e=>errors.push(e.message))
  try{
   await ctx.addInitScript(()=>localStorage.setItem('hangul-step.ja','off'))
   await ctx.route('**/*',r=>{
    const u=r.request().url(),payload=built.get(u)
    if(!payload||r.request().method()!=='GET'){unexpected.push(u);return r.abort()}
    return r.fulfill({body:payload[0],contentType:payload[1]})
   })
   const act=el=>touch?el.tap():el.press('Enter')
   const read=()=>p.evaluate(k=>localStorage.getItem(k),key)
   const stage=p.locator('.cur-scheduled'),task=stage.locator('[data-review-id]')
   const field=task.locator('#cur-review-answer'),check=task.locator('[data-review-check]')
   const heading=text=>stage.getByRole('heading',{level:1,name:text,exact:true})
   async function submit(input,button,answer){
    await input.fill(answer)
    if(touch)await button.tap()
    else{
     for(let i=0;i<3&&!(await focused(button));i++)await p.keyboard.press('Tab')
     assert(await focused(button))
     await p.keyboard.press('Enter')
    }
   }
   async function expectTask(t){
    await task.waitFor()
    assert.equal(await task.getAttribute('data-review-id'),t.id)
    const shown=(await stage.textContent()).normalize('NFC').replace(/\s+/gu,' ')
    assert(t.accepted.every(a=>!shown.includes(a)),'future answer shown on '+t.id)
    assert.equal(await stage.locator('.cur-examples,.cur-vocab,.cur-backstep,[data-ja-note]').count(),0)
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
   async function viewFocus(h,keyboard,where){
    await h.waitFor()
    assert.equal(await h.count(),1)
    assert.equal(await focused(h),keyboard,width+'px '+where)
    if(keyboard){
     assert.equal(await h.getAttribute('tabindex'),'-1')
     assert(await h.evaluate(e=>e.getBoundingClientRect().top<innerHeight&&e.getBoundingClientRect().bottom>0))
    }
   }
   await p.clock.setFixedTime(new Date(now))
   await p.goto(base+route)
   await p.locator('.cur-classroom h1').waitFor()
   for(const [i,c]of lesson.checks.entries()){
    const options=p.locator('[data-ex-idx="'+i+'"] [data-cur-choice]')
    const slot=(await options.allTextContents()).indexOf(c.choices.find(o=>o.correct).text)
    assert(slot>=0)
    await act(options.nth(slot))
   }
   const classField=p.locator('[data-cur-input]'),classCheck=p.locator('[data-cur-submit]')
   assert(!lesson.production.accepted.includes(wrong)&&!v1.accepted.includes(wrong))
   await submit(classField,classCheck,wrong)
   await p.locator('.cur-ex-card .bad').waitFor()
   await submit(classField,classCheck,lesson.production.accepted[0])
   await act(p.locator('.cur-complete [href="'+route+'/review"]'))
   await expectTask(v1)
   await viewFocus(heading('第 121 课 · 换个情境再试'),false,'first navigation must not move focus to result heading')
   await submit(field,check,wrong)
   await task.locator('[data-review-response] .bad').waitFor()
   if(!touch)assert(await focused(check),'an in-place error should keep its answer control')
   await submit(field,check,v1.accepted[0])
   await viewFocus(heading('已订正，保留首次结果'),!touch,'scheduled correction result must retain keyboard focus')
   const next=stage.getByRole('button',{name:'继续下一题',exact:true})
   if(!touch){
    await p.keyboard.press('Tab')
    assert(await focused(next),width+'px Tab from scheduled result must reach Continue')
    await p.keyboard.press('Enter')
   }else await next.tap()
   assert.equal(new URL(p.url()).hash,route+'/review')
   await expectTask(v2)
   const newHeading=heading('第 121 课 · 换个情境再试')
   await viewFocus(newHeading,!touch,'same-hash next question keyboard focus')
   if(!touch){
    await p.keyboard.press('Tab')
    assert(await focused(field),width+'px Tab from next prompt must reach the answer')
   }
   const beforeReload=await read()
   await p.reload()
   await expectTask(v2)
   await viewFocus(newHeading,false,'reload must not claim a keyboard-triggered continuation')
   assert.equal(await read(),beforeReload)
   await submit(field,check,v2.accepted[0])
   await viewFocus(heading('独立写对了'),!touch,'scheduled independent result focus')
   const after=await read(),targets=Object.values(JSON.parse(after).srs[lesson.lessonNo].retrieval.targets)
   const t=targets.find(x=>x.skill==='write'&&x.pointId===(lesson.production.targetId??'p1'))
   assert.deepEqual(t.history.map(h=>[h.taskId,h.category]),[['p1','miss'],['p1','correction'],
    ['v1','miss'],['v1','correction'],['v2','recall']])
   assert.deepEqual([t.round,t.dueDate,t.transferPassed],[0,'2026-12-21',false])
   await act(stage.locator('[href="#curriculum"]'))
   await p.locator('.cur-hub').waitFor()
   const due=p.locator('.cur-due [href="'+route+'/review"]')
   assert.equal(await due.count(),0)
   await p.goBack()
   await viewFocus(heading('这项练习暂时不需要重做'),false,'browser Back must not use continuation focus')
   assert.equal(await read(),after)
   await p.goForward()
   await p.locator('.cur-hub').waitFor()
   assert.equal(await read(),after)
   await p.clock.setFixedTime(new Date(now+86400000))
   await p.reload()
   await due.waitFor()
   await act(due)
   await expectTask(d1)
   await viewFocus(heading('第 121 课 · 到期复习'),false,'day-1 navigation must use the normal route focus')
   assert.equal(await read(),after,'opening delayed review must not score it')
   assert.deepEqual(errors,[])
   assert.deepEqual(unexpected,[])
   console.log('OK · '+width+'px '+(touch?'touch':'keyboard')+' #121: correction→next→answer; reload, Back/Forward, due and no extra writes')
  }finally{await ctx.close()}
 }
}finally{await browser.close()}
