// #173 originally saved four different writing goals under p1:write:1.
// Keep those records intact for audit/backup, but never schedule or credit them.
const CLINIC_MIXED_WRITE_KEY='l1-future-wish-clinic:p1:write:1'
// Edition-1 worked recognition rows remain historical. #117 and #136
// repeat visible models; #173 c3 identifies its own error.
const WORKED_READ_117_KEY='l1-sov-word-order:c3:read:1'
const WORKED_READ_173_KEY='l1-future-wish-clinic:c3:read:1'
const WORKED_READ_136_KEYS=new Set(['l1-topic-contrast-object:c1:read:1','l1-topic-contrast-object:c2:read:1'])
function isWorkedRecognition(lesson,ex){
 if(lesson.edition===1&&lesson.no===136&&lesson.lessonId==='l1-topic-contrast-object'&&lesson.stage===1&&
  lesson.kind==='core'&&ex.kind==='choice'&&ex.skill==='read'&&ex.targetId===ex.id&&
  (ex.id==='c1'||ex.id==='c2'))return true
 return lesson.edition===1&&ex.id==='c3'&&(
  (lesson.no===117&&lesson.lessonId==='l1-sov-word-order')||
  (lesson.no===173&&lesson.lessonId==='l1-future-wish-clinic'&&lesson.stage===1&&lesson.kind==='core'&&
   ex.kind==='choice'&&ex.skill==='read'&&ex.targetId==='c3'))
}
function curriculumArchiveSummaryTargets(no,state){
 // Keep the existing mixed-writing summary policy; do not confuse the
 // newer worked recognition hold with that differently keyed migration.
 const n=Number(no)
 return Object.entries(state?.targets??{}).filter(([key])=>n!==173||key!==CLINIC_MIXED_WRITE_KEY)
}
function curriculumActionableTargets(no,state){
 const n=Number(no)
 return curriculumArchiveSummaryTargets(n,state).filter(([key])=>
  (n!==117||key!==WORKED_READ_117_KEY)&&(n!==173||key!==WORKED_READ_173_KEY)&&
  (n!==136||!WORKED_READ_136_KEYS.has(key)))
}

// Practice intents for a single, already verified lesson. Pass a classroom projection from createCurriculumPackets,
// never a manifest row or raw packet. No routing, clock reads, or storage here.
// The host must reread the versioned store before each submission and use CAS.
function createCurriculumPractice(R,lesson,normalizeIme){
 const slots=['d1','d4','d11']
 const tasks=new Map(),groups=new Map()
 const requireTask=ok=>{if(!ok)throw Error('复习题与课程包不匹配')}
 const text=x=>typeof x==='string'&&x.trim().length>0
 requireTask(lesson?.stage===1&&lesson.kind==='core'&&text(lesson.lessonId)&&!lesson.lessonId.includes(':')&&
  Number.isInteger(lesson.edition)&&lesson.edition>0&&Array.isArray(lesson.exercises)&&
  lesson.revisit?.length===3&&lesson.repairVariants?.length>=2)
 function add(ex,id,role){
  requireTask(ex.id===id&&!tasks.has(id)&&text(ex.targetId)&&!ex.targetId.includes(':')&&text(ex.prompt))
  if(role==='choice'){
   requireTask(ex.kind==='choice'&&ex.skill==='read'&&Array.isArray(ex.options)&&
    ex.options.every(o=>text(o.label))&&Number.isInteger(ex.correctIndex)&&ex.options[ex.correctIndex])
  }else{
   requireTask(ex.kind==='compose'&&ex.skill==='write'&&ex.checkSpacing===true&&ex.checkPunctuation===true&&
    Array.isArray(ex.accepted)&&ex.accepted.length&&ex.accepted.every(a=>text(a)&&normalizeIme(a).text))
  }
  const desc={lessonId:lesson.lessonId,pointId:ex.targetId,skill:ex.skill,edition:lesson.edition}
  const key=R.targetKey(desc)
  if(!groups.has(key))groups.set(key,{desc,base:[],spaced:[],variants:[]})
  const group=groups.get(key)
  const item={id,key,role,ex}
  tasks.set(id,item)
  if(role==='variant')group.variants.push(item)
  else if(role==='spaced')group.spaced.push(item)
  else group.base.push(item)
 }
 const n=lesson.exercises.length-1
 requireTask(n>=2&&n<=4)
 lesson.exercises.slice(0,n).forEach((e,i)=>add(e,'c'+(i+1),'choice'))
 add(lesson.exercises[n],'p1','base')
 lesson.revisit.forEach((e,i)=>add(e,slots[i],'spaced'))
 lesson.repairVariants.forEach((e,i)=>add(e,'v'+(i+1),'variant'))

 // Structural diagnostics, not learner-facing content. A D11 tagged for a
 // different target must not silently count as D11 for the production skill.
 const mainKey=tasks.get('p1').key
 const coverage=[]
 for(const [key,g]of groups){
  if(!g.base.length&&(g.spaced.length||g.variants.some(q=>q.ex.use!=='independent-challenge')))coverage.push({key,reason:'no-initial-task'})
  if(g.desc.skill!=='write'||!g.base.length)continue
  for(const id of slots)if(tasks.get(id).key!==key)coverage.push({key,reason:'target-mismatch',id})
  if(g.variants.length<2)coverage.push({key,reason:'short-repair-pool',count:g.variants.length})
 }
 // A classroom D0 miss schedules tomorrow, but the base retrieval engine
 // does not set pendingTransfer until the first *due* miss. Preserve it even
 // if the learner closes the page and returns after the calendar boundary.
 function outstandingClassMiss(t){
  const decision=t.history.findLast(h=>(h.taskId==='p1'&&h.result==='miss')||
   ['context_transfer','condition_transfer'].includes(h.category))
  return decision?.result==='miss'
 }
 // These version-1 prompts hand the learner the time/role decisions.
 // Keep their packet tags for byte-exact replay of old backups.
 const guidedTimelines=new Set([
  'l1-write-capstone:coherent-diary-timeline:write:1',
  'stage1-capstone:stage-one-written-time-link:write:1'
 ])
 const scaffolded=(key,id)=>guidedTimelines.has(key)&&(id==='v1'||id==='v2')
 function transferChange({key,id,ex}){
  return !scaffolded(key,id)&&ex.use&&['condition','context'].includes(ex.changeType)?ex.changeType:'none'
 }
 function historicalDrillOnly(key,t){
  if(!guidedTimelines.has(key)||!t.transferPassed)return false
  const credits=t.history.filter(h=>['condition_transfer','context_transfer'].includes(h.category))
  return credits.length>0&&credits.every(h=>scaffolded(key,h.taskId))
 }
 function plan(state,day){
  if(!R.isValidDay(day)||state?.schema!==R.RETRIEVAL_SCHEMA||!state.targets||Array.isArray(state.targets)||
   !Array.isArray(state.seenSubmissions)||(state.latestDay!==null&&!R.isValidDay(state.latestDay)))throw Error('复习记录或日期无效')
  const tickets=[],waiting=[],blocked=[],extras=[]
  const clockWarning=Boolean(state.latestDay&&day<state.latestDay)
  if(clockWarning)return {tickets,waiting,blocked,clockWarning,extras}
  for(const [key,t]of curriculumActionableTargets(lesson.no,state)){
   const group=groups.get(key)
   if(!group){blocked.push({key,reason:'unknown-target'});continue}
   if(R.targetKey(t)!==key||!Array.isArray(t.history)||!Array.isArray(t.exposed)||
    (t.dueDate!==null&&!R.isValidDay(t.dueDate))||!Number.isInteger(t.round)||t.round<0||t.round>3||
    (t.round===3?t.phase!=='maintenance':t.phase!=='active'))throw Error('复习记录不完整')
   if(!t.dueDate)continue
   const observed=t.history.some(h=>h&&h.category!=='invalid'&&h.category!=='correction'&&
    R.isValidDay(h.day)&&h.day<=day&&tasks.get(h.taskId)?.key===key&&t.exposed.includes(h.taskId))
   if(!observed||t.legacyWrittenOnly){blocked.push({key,reason:'no-observation'});continue}
   const write=t.skill==='write',seen=new Set(t.exposed)
   const fresh=group.variants.filter(x=>x.ex.use!=='independent-challenge'&&!seen.has(x.id))
   const last=t.history.findLast(h=>h.category!=='invalid')
   const retry=last?.day===day&&['miss','retry','practice_miss','assisted_retry'].includes(last.result)
   const pending=write&&(t.pendingTransfer||outstandingClassMiss(t)||historicalDrillOnly(key,t))
   // Do not burn the whole pool on a successful but untagged variant.
   // A later explicit change, however, can still supply missing evidence.
   const passedDrill=last?.queueMode==='repair'&&['practice_ok','assisted_ok'].includes(last.result)
   const nextRepair=passedDrill?fresh.find(v=>transferChange(v)!=='none'):fresh[0]
   const due=R.isTargetDue(t,day)
   const slot=key===mainKey&&t.phase==='active'?slots[t.round]:null
   let item,mode,uncovered=null
   if(retry){
    item=tasks.get(last.taskId)
    mode='correction'
   }else if(due){
    // A late or next-day check is one retention decision, not a batch
    // of overdue slots. Maintenance and missing slots use familiar material.
    mode='review'
    if(slot){
     if(tasks.get(slot).key===key)item=tasks.get(slot)
     else uncovered=slot
    }
    if(!item){
     const familiar=[...group.spaced,...group.base,...group.variants].filter(x=>seen.has(x.id)&&
      t.history.some(h=>h.taskId===x.id&&h.category!=='invalid'&&h.category!=='correction'))
     item=familiar.find(x=>x.id!==last?.taskId)||familiar[0]
    }
   }else if(pending&&nextRepair){
    mode='repair'
    item=nextRepair
   }else{
    if(pending)waiting.push({key,dueDate:t.dueDate,label:fresh.length?'变式已练，迁移待测':'旧题巩固，迁移待测'})
    continue
   }
   if(!item||item.key!==key){blocked.push({key,reason:'no-matching-task',uncovered});continue}
   const {id,ex}=item
   const token=JSON.stringify(['scheduled',key,day,mode,id,t.history.length,t.dueDate,t.round])
   const ticket={key,taskId:id,token,mode,dueDate:t.dueDate,uncovered,kind:ex.kind,prompt:ex.prompt}
   if(write)ticket.format=ex.format
   else ticket.options=ex.options.map(o=>o.label)
   tickets.push(ticket)
  }
  // Extra goals remain optional even after a perfect D0. Reserve unused
  // same-target items unless a productive word has no other writing task.
  const done=[...tasks.values()].filter(q=>q.role==='base'||
  (q.role==='choice'&&!isWorkedRecognition(lesson,q.ex))).every(q=>
   state.targets[q.key]?.history.some(h=>h.taskId===q.id&&['correct','practice_ok','assisted_ok'].includes(h.result)))
  if(done)for(const {id,key,role,ex} of tasks.values()){
   if(role!=='variant'||(ex.use!=='independent-challenge'&&!ex.needsExposure))continue
   const t=state.targets[key]
   if(t?.exposed.includes(id)||tickets.some(q=>q.key===key)||blocked.some(q=>q.key===key))continue
   const token=JSON.stringify(['extra',key,day,id,t?.history.length||0])
   extras.push({key,taskId:id,mode:'extra',token,kind:ex.kind,prompt:ex.prompt,format:ex.format,
    separate:ex.use==='independent-challenge'})
  }
  const priority={correction:0,repair:1,review:2}
  tickets.sort((a,b)=>priority[a.mode]-priority[b.mode]||Number(b.key===mainKey)-Number(a.key===mainKey)||
   a.dueDate.localeCompare(b.dueDate)||a.key.localeCompare(b.key))
  return {tickets,waiting,blocked,clockWarning,extras}
 }

 // Save help before displaying it. A reload cannot erase the request;
 // no attempt is scored until a complete answer is actually submitted.
 function ask(state,token,day){
  const q=plan(state,day).tickets.find(t=>t.token===token)
  if(!q||q.mode!=='review'||!tasks.get(q.taskId).ex.allowHintBeforeFirst)return null
  const next=R.importRetrieval(state)
  next.targets[q.key].help={day,taskId:q.taskId}
  return next
 }
 function submit(state,token,{day,zone,input,assisted=false,invalidReason=null,answerShown=false}){
  const snapshot=plan(state,day)
  const ticket=[...snapshot.tickets,...snapshot.extras].find(q=>q.token===token)
  if(!ticket||state.seenSubmissions.includes(token))return {state,status:snapshot.clockWarning?'clock':'stale'}
  const {key,taskId,mode}=ticket
  const {ex,role}=tasks.get(taskId)
  const previous=state.targets[key]||{history:[]}
  const isCorrection=mode==='correction'
  const choice=ex.kind==='choice'
  let correct=false,feedback=null
  if(!invalidReason){
   if(choice){
    if(!Number.isInteger(input)||!ex.options[input])return {state,status:'incomplete'}
    correct=input===ex.correctIndex
    if(!correct)feedback={backStep:ex.options[input].backStep,reason:ex.options[input].why}
   }else{
    const result=typeof input==='string'?normalizeIme(input):null
    if(!result?.text)return {state,status:'incomplete',note:result?.note}
    const raw=result.text
    correct=ex.accepted.some(a=>a.normalize('NFC')===raw)
    if(!correct){
     const loose=s=>s.normalize('NFC').replace(/[ .,?]/gu,'')
     const layout=ex.accepted.some(a=>loose(a)===loose(raw))
     feedback={backStep:ex.backStep,reason:layout?'核对词块之间的空格和标点。':'先回看这一步，再试一次。'}
    }
   }
  }
  // Re-showing a transcript/answer after a skipped task is never blind recall.
  const supported=Boolean(assisted||answerShown||(previous.help?.day===day&&previous.help.taskId===taskId)||
   previous.history.some(h=>h.day===day&&h.taskId===taskId&&h.revealed))
  // The tier name alone never proves that a new condition was tested.
  const changeType=(mode==='repair'||mode==='extra')&&role==='variant'?transferChange(tasks.get(taskId)):'none'
  const event=R.recordAttempt(state,{...groups.get(key).desc,taskId,day,zone,submissionId:token,
   correct,invalidReason,assisted:supported,answerShown,changeType,isCorrection})
  if(event.duplicate)return {state,status:'stale'}
  const t=event.target,row=t.history.at(-1)
  row.mode=choice?'recognition':'production'
  row.queueMode=mode
  if(ex.modality)row.modality=ex.modality
  if(ex.use)row.use=ex.use
  if(!invalidReason&&t.help?.taskId===taskId)delete t.help
  if(answerShown)row.revealed=true
  if(choice&&['retention','recall'].includes(row.category))row.category='recognition'
  if(!choice&&!invalidReason&&((!supported&&!correct)||outstandingClassMiss(t)))t.pendingTransfer=true
  if(choice)t.pendingTransfer=false // Recognition is never a transfer test.
  return {state:event.state,status:invalidReason?'invalid':correct?'correct':'retry',category:row.category,
   transfer:!isCorrection&&event.outcome.countsForTransfer===true,feedback}
 }
 return Object.freeze({plan,ask,submit,coverage})
}
