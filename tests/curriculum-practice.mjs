// In-memory interface examples only. No public route or real lesson data.
import assert from 'node:assert/strict'
import {readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
import {createHash,webcrypto} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {validExample} from './fixtures/stage-v2-sample.mjs'
import {projectCurriculum} from '../lib/curriculum-release.mjs'
const source=['retrieval','ime','curriculum-morphology','curriculum-notices','curriculum-repair','curriculum-assessment','curriculum-long-listen','curriculum-capstone','curriculum-readiness','curriculum-packet','curriculum-practice'].map(name=>readFileSync('src/'+name+'.js','utf8')).join('\n;')
const {R,create,load,actionable}=runInNewContext(source+'\n;({R:HangulRetrieval,create:l=>createCurriculumPractice(HangulRetrieval,l,imeText),load:createCurriculumPackets,actionable:curriculumActionableTargets})',{TextDecoder,crypto:webcrypto})
const sha=body=>createHash('sha256').update(body).digest('hex')
async function lesson(mutate=()=>{}){
 const lessons=Array.from({length:5},(_,i)=>{
  const l=structuredClone(validExample)
  l.lessonNo+=i
  l.lessonId='scheduled-test-'+i
  if(i===0)mutate(l)
  for(const q of [l.production,...l.revisit,...l.repairVariants])q.accepted=q.accepted.map(a=>'가나다라마'[i]+a)
  return l
 })
 const body=JSON.stringify({schema:2,stage:'stage-1',first:117,last:121,lessons})
 const meta={stage:'stage-1',first:117,last:121,sha:sha(body),bytes:Buffer.byteLength(body),url:'./stages/stage-1.json?v='+sha(body).slice(0,16)}
 const catalog=JSON.stringify(projectCurriculum({manifest:{schema:2,published:[meta]},packets:{'stage-1.json':body}}))
 const packets=load(sha(catalog),async url=>new TextEncoder().encode(url===meta.url?body:catalog))
 const verified=await packets.catalog()
 assert.throws(()=>create(verified.index[0]))
 return (await packets.stage(verified,1)).lessons[0]
}
const L=await lesson(),P=create(L)
const day=i=>R.addDays('2026-12-28',i)
const zone='Asia/Taipei',correctOf=(row,id)=>[...row.exercises,...row.revisit,...row.repairVariants].find(x=>x.id===id).accepted[0]
const desc=(l,id='p1',skill='write')=>({lessonId:l.lessonId,pointId:id,skill,edition:l.edition})
function start(l=L,correct=true){
 return R.recordAttempt(R.createRetrievalState(),{...desc(l,l.exercises.at(-1).targetId),day:day(0),zone,taskId:'p1',correct}).state
}
const target=(state,id='p1',skill='write')=>state.targets[R.targetKey(desc(L,id,skill))]
function ticket(p,state,d,id,mode='review'){
 const saved=JSON.stringify(state)
 const q=p.plan(state,day(d)).tickets.find(x=>x.taskId===id)
 assert.equal(saved,JSON.stringify(state))
 assert.equal(q?.mode,mode,id+':'+d+' '+JSON.stringify(p.plan(state,day(d))))
 assert(!/accepted|hints|explanation|correctIndex|backStep|modelWhy|why|rubric/.test(JSON.stringify(q)))
 return q
}
function submit(p,state,d,id,input,mode='review',extra={}){
 const q=ticket(p,state,d,id,mode)
 const saved=JSON.stringify(state)
 const event=p.submit(state,q.token,{day:day(d),zone,input,...extra})
 assert.equal(saved,JSON.stringify(state))
 assert.notEqual(event.status,'stale')
 return event
}
const a=id=>correctOf(L,id)
const initial=start()
const withHelp=create(await lesson(l=>{l.revisit[0].tier='spaced';l.revisit[0].allowHintBeforeFirst=true}))
const helpRequest=withHelp.ask(initial,ticket(withHelp,initial,1,'d1').token,day(1))
assert(!target(initial).help)
assert.equal(target(helpRequest).history.length,1)
const guided=submit(withHelp,R.importRetrieval(R.exportRetrieval(helpRequest)),1,'d1',a('d1'))
assert.equal(guided.category,'guided')
assert.equal(target(guided.state).round,0)
assert.equal(target(guided.state).dueDate,day(2))
assert.equal(target(guided.state).consecutiveMisses,0)
assert(!target(guided.state).help)
assert.equal(P.ask(initial,ticket(P,initial,1,'d1').token,day(1)),null)

assert.equal(P.coverage.length,0)
assert.equal(P.plan(initial,day(0)).tickets.length,0)
const t1=ticket(P,initial,1,'d1')
for(const q of [L.exercises.at(-1),...L.revisit,...L.repairVariants])assert(!JSON.stringify(t1).includes(q.accepted[0]))
for(const input of ['',null,'ㄱ','abc','[거]','문\n장']){
 const e=submit(P,initial,1,'d1',input)
 assert.equal(e.status,'incomplete')
 assert.equal(e.state,initial)
}
const d1=submit(P,initial,1,'d1',a('d1').normalize('NFD')).state
assert.equal(target(d1).dueDate,day(4))
assert.equal(target(d1).round,1)
assert.equal(target(d1).history.at(-1).zone,zone)
assert.equal(P.plan(d1,day(3)).tickets.length,0)
assert.equal(P.submit(d1,t1.token,{day:day(0),zone}).status,'clock')
assert.equal(P.submit(d1,t1.token,{day:day(1),zone}).status,'stale')
assert.equal(P.submit(R.importRetrieval(R.exportRetrieval(d1)),t1.token,{day:day(4),zone}).status,'stale')
const d4=submit(P,d1,4,'d4',a('d4')).state
assert.equal(target(d4).dueDate,day(11))
const d11=submit(P,d4,11,'d11',a('d11')).state
assert.equal(target(d11).phase,'maintenance')
assert.equal(target(d11).dueDate,day(41))
const d41=submit(P,d11,41,'d1',a('d1')).state
assert.equal(target(d41).dueDate,day(101))
const d41Miss=submit(P,d11,41,'d1','가').state
const d42=submit(P,d41Miss,42,'d4',a('d4')).state
assert.equal(target(d42).dueDate,day(72))

const skipped=submit(P,d1,4,'d4',null,'review',{invalidReason:'skipped'}).state
assert.equal(target(skipped).dueDate,day(4))
assert(!target(skipped).exposed.includes('d4'))
const assisted=submit(P,skipped,4,'d4',a('d4'),'review',{assisted:true}).state
assert.equal(target(assisted).round,1)
assert.equal(target(assisted).consecutiveMisses,0)
assert.equal(target(assisted).dueDate,day(5))
const late=submit(P,assisted,8,'d4',a('d4'),'review',{zone:'America/New_York'}).state
assert.equal(target(late).dueDate,day(15))
assert.equal(target(late).history.at(-1).zone,'America/New_York')
const shown=submit(P,d1,4,'d4',null,'review',{invalidReason:'skipped',answerShown:true}).state
assert(target(shown).exposed.includes('d4'))
assert.equal(submit(P,shown,4,'d4',a('d4')).category,'guided')
const miss=submit(P,d1,4,'d4',a('d4').replace(' ',''))
assert.equal(miss.status,'retry')
assert.match(miss.feedback.reason,/空格/)
assert.equal(miss.feedback.backStep,1)
assert(!JSON.stringify(miss).includes(a('d4')))
const wrongAgain=submit(P,miss.state,4,'d4',a('d4').slice(0,-1),'correction').state
assert.equal(target(wrongAgain).consecutiveMisses,1)
const fixed=submit(P,wrongAgain,4,'d4',a('d4'),'correction').state
assert.equal(target(fixed).history.at(-1).category,'correction')
assert.equal(target(fixed).round,1)
assert.equal(target(fixed).dueDate,day(5))
assert.equal(P.plan(fixed,day(5)).tickets[0].taskId,'d4')
const untagged=submit(P,fixed,4,'v1',a('v1'),'repair')
assert.equal(untagged.transfer,false)
assert.equal(target(untagged.state).pendingTransfer,true)
assert.equal(P.plan(untagged.state,day(4)).tickets.length,0)
assert(!target(untagged.state).exposed.includes('v2'))
const d5Miss=submit(P,fixed,5,'d4','가').state
assert.equal(target(d5Miss).round,0)
assert.equal(target(d5Miss).dueDate,day(6))
ticket(P,d5Miss,6,'d1')
const missedV=submit(P,fixed,4,'v1','가','repair').state
const correctedV=submit(P,missedV,4,'v1',a('v1'),'correction').state
const spent=submit(P,correctedV,4,'v2',null,'repair',{invalidReason:'skipped',answerShown:true}).state
const resumed=R.importRetrieval(R.exportRetrieval(spent))
assert.equal(P.plan(resumed,day(4)).tickets.length,0)
assert.equal(P.plan(resumed,day(4)).waiting[0].label,'旧题巩固，迁移待测')
const d5=submit(P,resumed,5,'d4',a('d4')).state
assert.equal(target(d5).round,2)
assert.equal(target(d5).dueDate,day(12))
assert.equal(target(d5).pendingTransfer,true)
assert.equal(target(d5).transferPassed,false)
ticket(P,d5,12,'d11')
assert.equal(JSON.stringify(d5).includes(a('v1')),false)

// A missing declaration never turns a transfer tier into actual evidence.
const added=await lesson(l=>{
 l.production.targetId='p1'
 l.repairVariants.push({...l.repairVariants[0],id:'v3',prompt:'测试新条件',accepted:['토끼가 있어요.'],
  use:'same-target-repair',targetId:'p1',tier:'transfer',allowHintBeforeFirst:false,changeType:'context'})
})
const Q=create(added)
const last=submit(Q,d5,5,'v3',correctOf(added,'v3'),'repair')
assert.equal(last.transfer,true)
assert.equal(target(last.state).pendingTransfer,false)
assert.equal(target(last.state).dueDate,day(12))
assert.equal(Q.plan(last.state,day(5)).tickets.length,0)
const trained=submit(Q,d5,5,'v3',correctOf(added,'v3'),'repair',{assisted:true})
assert.equal(trained.transfer,false)
assert.equal(target(trained.state).pendingTransfer,true)
const firstMiss=start(L,false)
const d0Fix=submit(P,firstMiss,0,'p1',a('p1'),'correction').state
ticket(P,d0Fix,0,'v1','repair')
const afterExit=submit(P,firstMiss,1,'d1',a('d1')).state
assert.equal(target(afterExit).pendingTransfer,true)
ticket(P,afterExit,1,'v1','repair')
const changed=structuredClone(L)
changed.repairVariants[0].changeType='condition'
changed.repairVariants[0].use='same-target-repair'
const changedP=create(changed)
const recheck=submit(changedP,d0Fix,0,'v1',a('v1'),'repair')
assert.equal(recheck.transfer,true)
assert.equal(changedP.plan(recheck.state,day(0)).tickets.length,0)
assert.equal(target(recheck.state).dueDate,day(1))
const bothMissed=submit(P,correctedV,4,'v2','가','repair').state
const bothCorrected=submit(P,bothMissed,4,'v2',a('v2'),'correction').state
assert.equal(P.plan(bothCorrected,day(4)).waiting[0].label,'旧题巩固，迁移待测')
assert.equal(target(bothCorrected).consecutiveMisses,1)
assert.equal(target(bothCorrected).round,1)
ticket(P,bothCorrected,5,'d4')
const mechanical=structuredClone(L)
mechanical.repairVariants[0].changeType='number_swap'
assert.equal(submit(create(mechanical),fixed,4,'v1',a('v1'),'repair').transfer,false)

const mixed=await lesson(l=>{
 l.production.targetId='role'
 l.revisit[2].targetId='ownership'
 l.repairVariants[0].targetId='time'
 l.repairVariants[1].targetId='manner'
 for(const [i,noun]of ['토끼','소'].entries())l.repairVariants.push({...l.repairVariants[0],id:'v'+(3+i),targetId:'role',prompt:'合成角色测试'+i,accepted:[noun+'가 있어요.']})
})
const M=create(mixed)
assert(M.coverage.some(c=>c.id==='d11'&&c.reason==='target-mismatch'))
assert.equal(M.coverage.filter(c=>c.reason==='no-initial-task').length,3)
const m1=submit(M,start(mixed),1,'d1',a('d1')).state
const m4=submit(M,m1,4,'d4',a('d4')).state
const old=ticket(M,m4,11,'d1')
assert.equal(old.uncovered,'d11')
const m11=submit(M,m4,11,'d1','가').state
const mFix=submit(M,m11,11,'d1',a('d1'),'correction').state
ticket(M,mFix,11,'v3','repair')
assert.equal(Object.keys(mFix.targets).length,1)
assert.equal(target(mFix,'role').transferPassed,false)
assert.equal(target(mFix,'ownership'),undefined)
const wrongEdition=create({...mixed,edition:2}).plan(mFix,day(12))
assert.equal(wrongEdition.tickets.length,0)
assert.equal(wrongEdition.blocked[0].reason,'unknown-target')

const two=R.recordAttempt(initial,{...desc(L,'c1','read'),taskId:'c1',day:day(0),correct:true}).state
assert.equal(P.plan(two,day(1)).tickets.length,2)
const c0=submit(P,two,1,'c1',null)
assert.equal(c0.status,'incomplete')
const c1=submit(P,two,1,'c1',1)
assert.equal(c1.feedback.backStep,1)
const retryChoice=submit(P,c1.state,1,'c1',0,'correction').state
assert.equal(target(retryChoice,'c1','read').dueDate,day(2))
const c2=submit(P,retryChoice,2,'c1',0)
assert.equal(c2.category,'recognition')
assert.equal(c2.transfer,false)
assert.equal(target(c2.state).dueDate,day(1))
assert.throws(()=>P.plan({...initial,seenSubmissions:null},day(1)))
assert.throws(()=>P.plan(initial,'2026-02-29'))
assert.throws(()=>create({...L,repairVariants:[]}))
assert.throws(()=>create({...L,revisit:[...L.revisit.slice(0,2),L.revisit[1]]}))
console.log('private practice: digest-verified synthetic packet / D1-D4-D11 / 30-60 / corrections / honest transfer / exhaustion / target isolation / replay / clock OK')

// Exercise the actual built, hash-pinned packet as well. Synthetic examples alone
// cannot detect a lesson dropping a revisit slot during projection.
{
 const catalog=readFileSync('curriculum/manifest.json','utf8')
 const body=readFileSync('stages/stage-1.json','utf8')
 const url=JSON.parse(catalog).stages.find(s=>s.stage===1).url
 const packets=load(sha(catalog),async path=>new TextEncoder().encode(path===url?body:catalog))
 const verified=await packets.catalog()
 const curriculum=await packets.stage(verified,1)
 let spaced=0,repairs=0
 for(const row of curriculum.lessons){
  const engine=create(row)
  assert.equal(engine.coverage.length,0,'verify all authored targets for '+row.no)
  const main=row.exercises.at(-1).targetId
  const stateAt=s=>s.targets[R.targetKey(desc(row,main))]
  const exercise=(s,d,t,mode,input)=>{
   const next=submit(engine,s,d,t.id,input,mode)
   assert(!JSON.stringify(next.state).includes(t.accepted[0]))
   return next
  }
  let fresh=start(row)
  for(const [i,slot] of row.revisit.entries()){
   const dayOffset=[1,4,11][i]
   const event=exercise(fresh,dayOffset,slot,'review',slot.accepted.at(-1))
   assert.equal(event.category,'retention')
   assert.equal(stateAt(event.state).round,i+1)
   assert(!event.transfer)
   fresh=event.state
   spaced++
  }
  let retrying=exercise(start(row,false),0,row.exercises.at(-1),'correction',row.exercises.at(-1).accepted[0]).state
  for(const slot of row.repairVariants.filter(t=>t.use!=='independent-challenge')){
   const miss=exercise(retrying,0,slot,'repair','틀려요.')
   assert.equal(miss.status,'retry')
   assert.equal(miss.feedback.backStep,slot.backStep)
   const correction=exercise(miss.state,0,slot,'correction',slot.accepted[0])
   assert.equal(correction.category,'correction')
   assert(!correction.transfer)
   assert.equal(stateAt(correction.state).round,0)
   assert.equal(stateAt(correction.state).dueDate,day(1))
   retrying=correction.state
   repairs++
  }
  assert(!engine.plan(retrying,day(0)).tickets.length)
  assert.equal(stateAt(retrying).transferPassed,false)
  ticket(engine,retrying,1,'d1')
 }
 for(const [no,lessonId,pointId] of [[204,'l1-write-capstone','coherent-diary-timeline'],[206,'stage1-capstone','stage-one-written-time-link']]){
  const cap=curriculum.lessons.find(l=>l.no===no)
  if(!cap)continue
  const planner=create(cap),point=desc(cap,pointId),key=R.targetKey(point)
  const backup=runInNewContext(readFileSync('src/track-backup.js','utf8')+'\n;createTrackBackup',{crypto:webcrypto,TextEncoder})
  const stable=s=>s.targets[key]
  const answer=id=>correctOf(cap,id)
  assert.equal(key,lessonId+':'+pointId+':write:1')
  const fixed=submit(planner,start(cap,false),0,'p1',answer('p1'),'correction').state
  for(const id of ['v1','v2']){
   let before=fixed
   if(id==='v2'){
    const miss=submit(planner,before,0,'v1','틀려요.','repair')
    before=submit(planner,miss.state,0,'v1',answer('v1'),'correction').state
   }
   const result=submit(planner,before,0,id,answer(id),'repair')
   assert.equal(result.transfer,false)
   assert.equal(result.category,'recall')
   assert.equal(stable(result.state).transferPassed,false)
   assert.equal(stable(result.state).pendingTransfer,true)
   // Replay one old independent success, preserving its original evidence.
   const q=ticket(planner,before,0,id,'repair')
   const old=R.recordAttempt(before,{...point,taskId:id,correct:true,day:day(0),zone,
    submissionId:q.token,changeType:'condition'}).state
   Object.assign(stable(old).history.at(-1),{mode:'production',queueMode:'repair',use:'same-target-repair'})
   assert.equal(stable(old).transferPassed,true)
   assert.equal(stable(old).pendingTransfer,false)
   for(const state of [old,result.state]){
    const snapshot=JSON.stringify(state)
    const plan=planner.plan(state,day(0))
    assert.equal(plan.tickets.length,0,'a successful drill must not burn both alternatives')
    assert.match(plan.waiting[0].label,/迁移待测/)
    assert.equal(stable(state).round,0)
    assert.equal(stable(state).dueDate,day(1))
    const d1=submit(planner,state,1,'d1',answer('d1')).state
    assert.equal(stable(d1).round,1)
    assert.equal(stable(d1).dueDate,day(4))
    if(id==='v1'){
     ticket(planner,d1,1,'v2','repair')
     const more=submit(planner,d1,1,'v2',answer('v2'),'repair')
     assert.equal(more.transfer,false)
     assert.match(planner.plan(more.state,day(1)).waiting[0].label,/迁移待测/)
    }else assert.match(planner.plan(d1,day(1)).waiting[0].label,/迁移待测/)
    assert.equal(JSON.stringify(state),snapshot)
    const raw=JSON.stringify({version:1,completed:{},srs:{[no]:{round:0,dueDate:day(1),retrieval:state}}})
    const view=await backup('curriculum',[cap],{getItem:()=>raw,setItem(){assert.fail('read-only')}},R).open()
    const parts=await view.backupParts()
    assert.equal((await view.inspect(parts)).after.targets,1)
    assert.equal(JSON.stringify(JSON.parse(parts[0]).data.srs[no].retrieval),snapshot)
   }
  }
  console.log('PASS · #'+no+' v1/v2 recall, legacy flags preserved on read and backup, pending transfer independent of D1')
 }
 // Real #117 fixture: the D0 example is no longer a scheduled read target.
 const worked117=curriculum.lessons.find(l=>l.no===117)
 if(worked117?.lessonId==='l1-sov-word-order'){
  const p=create(worked117),c3=worked117.exercises.find(x=>x.id==='c3')
  assert.equal(c3.targetId,'c3')
  assert.equal(c3.kind,'choice')
  const key=R.targetKey(desc(worked117,'c3','read'))
  assert.equal(key,'l1-sov-word-order:c3:read:1')
  let old=R.recordAttempt(R.createRetrievalState(),{...desc(worked117,'c3','read'),
   taskId:c3.id,day:day(0),zone,correct:true,submissionId:'old-c3'}).state
  Object.assign(old.targets[key].history.at(-1),{mode:'recognition',category:'recognition'})
  // A legacy engine would still issue a review for this record. A neighboring
  // projection intentionally keeps its ordinary choice behavior.
  const unheld=create({...worked117,no:118})
  const stale=ticket(unheld,old,1,'c3')
  const summary=JSON.stringify(old),savedRow=JSON.stringify(old.targets[key])
  assert.equal(actionable(117,old).length,0)
  assert.equal(actionable(118,old).length,1)
  assert.equal(p.plan(old,day(1)).tickets.length,0)
  assert.equal(p.plan(old,day(1)).blocked.length,0)
  assert.equal(p.submit(old,stale.token,{day:day(1),zone,input:c3.correctIndex}).status,'stale')
  assert.equal(JSON.stringify(old),summary)

  let mix=old
  for(const id of ['c1','c2','p1']){
   const ex=worked117.exercises.find(x=>x.id===id)
   mix=R.recordAttempt(mix,{...desc(worked117,ex.targetId,ex.skill),
    taskId:ex.id,day:day(0),zone,correct:true,submissionId:'new-'+id}).state
  }
  assert.deepEqual(Array.from(p.plan(mix,day(1)).tickets,x=>x.taskId).sort(),['c1','c2','d1'])
  const review=submit(p,mix,1,'d1',correctOf(worked117,'d1')).state
  assert.equal(JSON.stringify(review.targets[key]),savedRow)
  assert.deepEqual(Array.from(review.seenSubmissions.slice(0,old.seenSubmissions.length)),Array.from(old.seenSubmissions))

  // No scored c3 record required to unlock an otherwise eligible extra.
  // Synthetic added choice is only a scheduler test, not a new public task.
  const extra={...worked117.repairVariants[0],targetId:'worked117-extra-test',use:'independent-challenge'}
  const l={...worked117,repairVariants:[extra,...worked117.repairVariants.slice(1)]}
  const fresh=Object.create(null)
  Object.assign(fresh,mix.targets)
  delete fresh[key]
  const withoutC3={...mix,targets:fresh}
  assert(create(l).plan(withoutC3,day(0)).extras.some(x=>x.taskId==='v1'&&x.separate))
  console.log('OK · #117 c3 plan held without rewriting old recognition, stale ticket or unrelated schedules')
 }
 const clinic=curriculum.lessons.find(l=>l.no===173)
 if(clinic){
  const practice=create(clinic)
  const main=desc(clinic,'future-plan')
  const retired=desc(clinic,'p1')
  const retiredKey=R.targetKey(retired)
  const planKey=R.targetKey(main)
  let archive=R.createRetrievalState()
  for(const id of ['p1','d1','d4','d11'])archive=R.recordAttempt(archive,{...retired,day:day(({p1:0,d1:1,d4:4,d11:11})[id]),zone,taskId:id,correct:true}).state
  const legacy=JSON.stringify(archive.targets[retiredKey])
  assert.equal(archive.targets[retiredKey].round,3)
  assert.equal(archive.targets[planKey],undefined)
  assert.equal(practice.plan(archive,day(50)).tickets.length,0)
  assert.equal(practice.plan(archive,day(50)).blocked.length,0)
  assert.equal(actionable(173,archive).length,0)
  assert.equal(actionable(172,archive).length,1)
  for(const ex of clinic.exercises)archive=R.recordAttempt(archive,{...desc(clinic,ex.targetId,ex.skill),day:day(50),zone,taskId:ex.id,correct:true}).state
  assert.equal(archive.targets[planKey].round,0)
  for(const ex of clinic.repairVariants.filter(t=>t.use==='independent-challenge')){
   const q=practice.plan(archive,day(50)).extras.find(t=>t.taskId===ex.id)
   assert(q?.separate)
   const before=JSON.stringify(archive.targets[planKey])
   archive=practice.submit(archive,q.token,{day:day(50),zone,input:ex.accepted[0]}).state
   assert.equal(JSON.stringify(archive.targets[planKey]),before)
  }
  for(const [i,n]of [1,4,11].entries()){
   const ex=clinic.revisit[i]
   archive=submit(practice,archive,50+n,ex.id,ex.accepted[0]).state
   assert.equal(archive.targets[planKey].round,i+1)
  }
  assert.equal(JSON.stringify(archive.targets[retiredKey]),legacy)
  console.log('OK · #173 old mixed writes are audit only; new plan and three independent goals are separate')
 }
 console.log('OK · built curriculum',curriculum.lessons.length,'lessons:',spaced,'spaced tasks,',repairs,'unseen repairs, round and day preserved')
}
