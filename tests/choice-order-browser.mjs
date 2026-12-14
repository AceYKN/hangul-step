// One shuffle per attempt, never per redraw. Check every option against its
// own authored label, explanation and scoring in both identity and rotated order.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const base='https://hangul-step.invalid/hangul-step/'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 const page=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>r.request().url()===base?r.fulfill({contentType:'text/html; charset=utf-8',body:readFileSync('index.html')}):r.abort())
 await page.goto(base+'#clinics')
 const stats=await page.evaluate(()=>{
  const all=HangulSpiralPilot,clinics=HangulRefClinics.REF_CLINICS
  const original=JSON.stringify([all,clinics])
  // Only completion is simulated here; the browser audio tests use real MP3s.
  window.playClip=(_,__,done)=>done(true)
  const counts={clinics:0,reading:0,listening:0,checks:0}
  function verify(task,start,kind,name){
   counts[kind]++
   const listen=kind==='listening'
   const buttons=()=>[...document.querySelectorAll('main .choices .choice')]
   const labels=()=>buttons().map(b=>b.textContent)
   const authored=task.options.map(o=>o.label)
   const check=(ok,detail)=>{if(!ok)throw Error(name+': '+detail)}
   check(new Set(authored).size===authored.length,'ambiguous duplicate')
   for(const rotate of [true,false]){
    const expected=rotate?authored.slice(1).concat(authored[0]):authored
    const same=()=>check(JSON.stringify(labels())===JSON.stringify(expected),'order '+JSON.stringify(labels())+' expected '+JSON.stringify(expected))
    for(const [i,{label,why}] of task.options.entries()){
     localStorage.removeItem('hangul-step.spiral.v1')
     Math.random=()=>rotate?0:.99999
     start()
     Math.random=()=>rotate?.99999:0
     if(listen){
      check(buttons().length===0,'options before playback')
      document.querySelector('[data-gate-play]').click()
      same()
      document.querySelector('[data-gate-rate="0.8"]').click()
      same()
      document.querySelector('[data-gate-play]').click()
     }
     same()
     buttons()[expected.indexOf(label)].click()
     same()
     const fb=document.querySelector(i===task.correctIndex?'main .good p':'main .bad p')
     const prefix=listen?'刚才播的是 '+task.audioText+(task.meaning?'（'+task.meaning+'）':'')+'。':''
     check(why&&fb?.textContent===prefix+why,'feedback for '+label+' was '+fb?.textContent)
     if(kind==='reading'&&i!==task.correctIndex&&task.tier!=='guided'){
      // A learner may correct the choice after seeing the explanation.
      // The first miss, review schedule and evidence must stand.
      const read=()=>Object.values(HangulSpiralApp.loadSpiralSave().retrieval.targets).find(t=>t.skill==='read')
      const before=read()
      check(before?.history.length===1&&before.history[0].result==='miss','first miss')
      buttons()[expected.indexOf(authored[task.correctIndex])].click()
      same()
      check(document.querySelector('main .good p')?.textContent===task.options[task.correctIndex].why,'retry diagnosis')
      const after=read()
      check(after.history.length===2&&after.history[1].category==='correction'&&after.history[1].result==='correct','correction')
      check(JSON.stringify({...after,history:before.history})===JSON.stringify(before),'retry changed schedule or evidence')
     }
     if(listen)check(buttons().every(b=>b.disabled),'answered listening options remain enabled')
     if(listen&&i!==task.correctIndex&&task.tier!=='guided'){
      // Playback reveals both the transcript and the explanation. Opening the
      // same item again on the same day doesn't make that answer unseen.
      const read=()=>Object.values(HangulSpiralApp.loadSpiralSave().retrieval.targets).find(t=>t.skill==='listen')
      const before=read()
      check(before?.history.length===1&&before.history[0].result==='miss','first listening miss')
      start()
      document.querySelector('[data-gate-play]').click()
      buttons().find(b=>b.textContent===authored[task.correctIndex]).click()
      const after=read()
      check(after.history.length===2&&after.history[1].category==='correction'&&after.history[1].result==='correct','listen retry after transcript')
      check(JSON.stringify({...after,history:before.history})===JSON.stringify(before),'listening retry changed evidence')
     }
     counts.checks++
    }
   }
  }
  clinics.forEach((c,i)=>verify(c.check,()=>HangulSpiralApp.clinicDetail(i),'clinics',c.code))
  for(const l of all.SPIRAL_LESSONS)for(const e of l.exercises)if(e.options){
   // Route directly to each existing question without completing other tasks.
   window.HangulSpiralPilot={...all,SPIRAL_LESSONS:[{...l,coreSteps:[],exercises:[e]}]}
   verify(e,()=>HangulSpiralApp.spiralLesson(0),e.kind==='choice'?'reading':'listening',e.id)
  }
  if(JSON.stringify([all,clinics])!==original)throw Error('source modified')
  return counts
 })
 assert.equal(stats.clinics,18)
 assert.ok(stats.reading>=9&&stats.listening>=55)
 assert.deepEqual(errors,[])
 console.log('OK · choice order, stable redraw and per-option diagnosis',stats)
}finally{await browser.close()}
