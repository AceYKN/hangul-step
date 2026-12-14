// v2.1 Retrieval, Evidence Classification, and Soft-Lapse Scheduling Engine.
// Implements spec/retrieval.md independently of legacy v1 engine.js so existing
// v1 saves/tests remain intact while providing per-target soft-lapse SRS,
// 30/60-day maintenance, never-dead-end pool exhaustion, and v1 migration.
;(function(root){
 const RETRIEVAL_SCHEMA=1
 const ACTIVE_GAPS=[1,3,7]
 const MAINTENANCE_GAPS=[30,60]
 const MECHANICAL_CHANGES=new Set(['number_swap','color_swap','option_shuffle','punctuation_only','mechanical_onset_swap'])
 const INVALID_REASONS=new Set(['audio_error','playback_incomplete','skipped','unlicensed','unreviewed','corrupt'])
 const SKILLS=new Set(['read','listen','write','speak','spell','ime'])

 function clone(value){return JSON.parse(JSON.stringify(value))}

 function isValidDay(s){
  if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false
  const ms=Date.parse(s+'T00:00:00Z')
  return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===s
 }

 // Pure calendar date arithmetic in local YYYY-MM-DD (immune to DST drift).
 function addDays(day,delta){
  if(!isValidDay(day)||!Number.isInteger(delta))throw Error('无效的本地日期或间隔')
  const d=new Date(day+'T00:00:00Z')
  d.setUTCDate(d.getUTCDate()+delta)
  return d.toISOString().slice(0,10)
 }

 function localDayFromNow(now,delta=0){
  const d=new Date(now)
  if(!Number.isFinite(d.getTime()))throw Error('无效的时间戳')
  const utc=new Date(0)
  utc.setUTCFullYear(d.getFullYear(),d.getMonth(),d.getDate()+delta)
  return utc.toISOString().slice(0,10)
 }

 function targetKey({lessonId,pointId='core',skill='write',edition=1}){
  if(typeof lessonId!=='string'||!lessonId)throw Error('缺少 lessonId')
  if(typeof pointId!=='string'||!pointId)throw Error('缺少 pointId')
  if(!SKILLS.has(skill))throw Error('不支持的技能类型: '+skill)
  if(!Number.isInteger(edition)||edition<1)throw Error('无效的版次')
  return [lessonId,pointId,skill,edition].join(':')
 }

 // Classify an attempt into an honest evidence category per spec/retrieval.md.
 // Never equates assisted practice, mechanical swaps, or TTS with transfer/listening.
 function classifyAttempt(attempt){
  const {
   correct,
   assisted=false,
   invalidReason=null,
   exposedBefore=false,
   sameDay=true,
   changeType='none',
   audioSource=null,
   skill='write'
  }=attempt||{}

  if(invalidReason){
   if(!INVALID_REASONS.has(invalidReason))throw Error('未知的无效原因: '+invalidReason)
   return {
    valid:false,
    category:'invalid',
    reason:invalidReason,
    countsForRetention:false,
    countsForTransfer:false,
    consumesFresh:false,
    label:'未取得有效作答'
   }
  }

  if(skill==='listen'&&audioSource!=='licensed-reviewed'){
   const sourceLabel=audioSource==='licensed-demo'?'授权真人示范':audioSource==='tts'?'合成音':'音频来源待核对'
   // TTS / unreviewed audio can support practice but never counts as licensed blind listening evidence.
   if(assisted){
    return {
     valid:true,
     category:'guided',
     countsForRetention:false,
     countsForTransfer:false,
     consumesFresh:false,
     listeningEvidence:false,
     label:'跟练（'+sourceLabel+'）'
    }
   }
   return {
    valid:true,
    category:sameDay?'recall':'retention',
    countsForRetention:Boolean(correct),
    countsForTransfer:false,
    consumesFresh:false,
    listeningEvidence:false,
    label:sourceLabel+'练习（不计真人听力证据）'
   }
  }

  if(assisted){
   return {
    valid:true,
    category:'guided',
    countsForRetention:false,
    countsForTransfer:false,
    consumesFresh:false,
    label:'借助提示（跟练）'
   }
  }

  if(!correct){
   return {
    valid:true,
    category:'miss',
    countsForRetention:false,
    countsForTransfer:false,
    consumesFresh:Boolean(!exposedBefore),
    label:'独立作答有误'
   }
  }

  if(changeType==='speaker_only'){
   return {
    valid:true,
    category:'speaker_recognition',
    countsForRetention:!sameDay,
    countsForTransfer:false,
    consumesFresh:false,
    label:'换说话人辨认'
   }
  }

  if(!exposedBefore&&(changeType==='condition'||changeType==='context')){
   return {
    valid:true,
    category:changeType==='context'?'context_transfer':'condition_transfer',
    countsForRetention:true,
    countsForTransfer:true,
    consumesFresh:true,
    label:changeType==='context'?'情境迁移':'条件迁移'
   }
  }

  // Mechanical swaps (number/color/option shuffle/punctuation/onset swap) or exposed items
  // can still demonstrate recall or delayed retention, never context transfer.
  if(MECHANICAL_CHANGES.has(changeType)||exposedBefore||changeType==='none'){
   return {
    valid:true,
    category:sameDay?'recall':'retention',
    countsForRetention:true,
    countsForTransfer:false,
    consumesFresh:false,
    label:sameDay?'独立回忆':'延时保持'
   }
  }

  return {
   valid:true,
   category:sameDay?'recall':'retention',
   countsForRetention:true,
   countsForTransfer:false,
   consumesFresh:false,
   label:sameDay?'独立回忆':'延时保持'
  }
 }

 function createRetrievalState(){
  return {
   schema:RETRIEVAL_SCHEMA,
   targets:{},
   seenSubmissions:[],
   clockWarning:false,
   latestDay:null,
   legacyMigrated:false
  }
 }

 function emptyTarget(desc){
  return {
   lessonId:desc.lessonId,
   pointId:desc.pointId||'core',
   skill:desc.skill||'write',
   edition:desc.edition||1,
   phase:'active',           // 'active' (rounds 0..3) | 'maintenance' (30d -> 60d)
   round:0,                  // active: 0,1,2,3 (3 = entered maintenance); maintenanceStep tracks 30/60
   maintenanceStep:0,        // 0 = next check is +30d, 1 = next check is +60d
   lastIndependentDay:null,
   dueDate:null,
   consecutiveMisses:0,
   pendingTransfer:false,
   transferPassed:false,
   recheckPending:false,     // true after 1st miss or assisted completion -> next-day check
   exposed:[],               // array of exposed task/item IDs
   lastDecidedDay:null,      // first valid due-day decision locks that calendar day
   lastZone:null,
   clockWarning:false,
   legacyWrittenOnly:false,
   history:[]                // compact audit entries {day,zone,taskId,category,result,assisted}
  }
 }

 function ensureTarget(state,desc){
  const key=targetKey(desc)
  if(!state.targets[key])state.targets[key]=emptyTarget(desc)
  return state.targets[key]
 }

 function markExposed(target,itemId){
  if(typeof itemId==='string'&&itemId&&!target.exposed.includes(itemId)){
   target.exposed.push(itemId)
  }
 }

 // Check whether a target is currently due on `day` (local YYYY-MM-DD).
 function isTargetDue(target,day){
  if(!isValidDay(day))throw Error('无效的日期')
  return Boolean(target.dueDate&&target.dueDate<=day)
 }

 function dueTargets(state,day){
  if(!isValidDay(day))throw Error('无效的日期')
  return Object.entries(state.targets)
   .filter(([,t])=>isTargetDue(t,day))
   .map(([key,t])=>({
    key,
    lessonId:t.lessonId,
    pointId:t.pointId,
    skill:t.skill,
    edition:t.edition,
    phase:t.phase,
    round:t.round,
    dueDate:t.dueDate,
    recheckPending:t.recheckPending,
    pendingTransfer:t.pendingTransfer
   }))
 }

 // Pick next task for a target without EVER dead-ending when fresh transfer items run out.
 function selectNextTask(state,desc,{familiarPool=[],transferPool=[]}={}){
  const target=ensureTarget(state,desc)
  const exposedSet=new Set(target.exposed)
  const unseenTransfer=transferPool.filter(id=>!exposedSet.has(id))

  if(target.pendingTransfer&&unseenTransfer.length>0){
   return {
    taskId:unseenTransfer[0],
    mode:'transfer',
    exhausted:false,
    statusLabel:'新情境迁移检验'
   }
  }

  if(unseenTransfer.length===0&&transferPool.length>0&&(target.pendingTransfer||!target.transferPassed)){
   const fallback=familiarPool[0]||transferPool[0]||null
   return {
    taskId:fallback,
    mode:'familiar_consolidation',
    exhausted:true,
    statusLabel:'旧题巩固，迁移待测'
   }
  }

  const familiar=familiarPool[0]||transferPool[0]||null
  return {
   taskId:familiar,
   mode:target.recheckPending?'recheck':'retention',
   exhausted:false,
   statusLabel:target.recheckPending?'次日复查原目标':target.phase==='maintenance'?'长期抽查':'间隔回忆'
  }
 }

 // Core state transition implementing every row of spec/retrieval.md.
 // Returns {state, target, outcome, duplicate, clockWarning}.
 function recordAttempt(prevState,action){
  const state=clone(prevState)
  const {
   lessonId,
   pointId='core',
   skill='write',
   edition=1,
   taskId=null,
   day,
   zone=null,
   correct=false,
   assisted=false,
   invalidReason=null,
   answerShown=false,
   changeType='none',
   audioSource=null,
   transferPoolSize=null,
   submissionId=null,
   isCorrection=false
  }=action||{}

  if(!isValidDay(day))throw Error('必须提供有效的本地日期 YYYY-MM-DD')

  // Cross-tab / refresh / export-import idempotency guard.
  if(submissionId){
   if(state.seenSubmissions.includes(submissionId)){
    const t=ensureTarget(state,{lessonId,pointId,skill,edition})
    return {state,target:t,outcome:{duplicate:true,category:'duplicate'},duplicate:true,clockWarning:state.clockWarning}
   }
   state.seenSubmissions.push(submissionId)
   if(state.seenSubmissions.length>2048)state.seenSubmissions.splice(0,state.seenSubmissions.length-2048)
  }

  const target=ensureTarget(state,{lessonId,pointId,skill,edition})

  // Device clock rollback detection: never wipe history, raise warning flag.
  let clockWarning=false
  if(state.latestDay&&day<state.latestDay){
   state.clockWarning=true
   target.clockWarning=true
   clockWarning=true
  }else if(!state.latestDay||day>state.latestDay){
   state.latestDay=day
  }
  if(zone)target.lastZone=zone

  const exposedBefore=Boolean(taskId&&target.exposed.includes(taskId))
  const sameDay=!target.lastIndependentDay||target.lastIndependentDay===day
  const outcome=classifyAttempt({
   correct,assisted,invalidReason,exposedBefore,sameDay,changeType,audioSource,skill
  })

  // Any revealed answer always marks the item exposed, even on invalid/failed playback!
  if(taskId&&(answerShown||(!invalidReason&&(correct||!correct)))){
   if(!invalidReason||answerShown)markExposed(target,taskId)
  }

  if(!outcome.valid){
   // Invalid attempt (audio_error, skipped, etc.): keep pending dueDate, no score, no penalty.
   target.history.push({day,zone,taskId,category:'invalid',reason:invalidReason,assisted:false})
   return {state,target,outcome,duplicate:false,clockWarning}
  }

  // Same-day correction after a miss: record correction audit, never overwrite first miss or advance round.
  if(isCorrection){
   target.history.push({day,zone,taskId,category:'correction',result:correct?'correct':'retry',assisted})
   return {state,target,outcome:{...outcome,isCorrection:true},duplicate:false,clockWarning}
  }

  // Track transfer completion or pending status independently of review schedule.
  if(outcome.countsForTransfer&&correct){
   target.transferPassed=true
   target.pendingTransfer=false
  }

  const firstCompletion=target.dueDate===null
  const isDue=!firstCompletion&&target.dueDate<=day
  const alreadyDecidedToday=target.lastDecidedDay===day

  // Case 1: Assisted completion (with hint / transcript / model) -> guided practice.
  // Does not advance round; does not add miss if no independent error; next-day retry if due/first.
  if(assisted){
   if((firstCompletion||isDue)&&!alreadyDecidedToday){
    target.recheckPending=true
    target.dueDate=addDays(day,1)
    // Do NOT set lastDecidedDay if learner didn't fail independently; wait, spec says:
    // "只靠提示完成：记为跟练，不升轮。次日无提示再试，未发生独立错答时不累计失误"
    target.lastDecidedDay=day
   }
   target.history.push({day,zone,taskId,category:outcome.category,result:correct?'assisted_ok':'assisted_retry',assisted:true})
   return {state,target,outcome,duplicate:false,clockWarning}
  }

  // Case 2: First-ever completion of this target.
  if(firstCompletion){
   if(correct){
    target.round=0
    target.phase='active'
    target.consecutiveMisses=0
    target.recheckPending=false
    target.lastIndependentDay=day
    target.dueDate=addDays(day,ACTIVE_GAPS[0]) // +1 day
    target.lastDecidedDay=day
   }else{
    target.round=0
    target.phase='active'
    target.consecutiveMisses=1
    target.recheckPending=true
    target.dueDate=addDays(day,1)
    target.lastDecidedDay=day
   }
   target.history.push({day,zone,taskId,category:outcome.category,result:correct?'correct':'miss',assisted:false})
   return {state,target,outcome,duplicate:false,clockWarning}
  }

  // Case 3: Early practice (before dueDate) OR second+ attempt on same already-decided day.
  // Never shifts dueDate, never double-promotes or double-demotes!
  if(!isDue||alreadyDecidedToday){
   target.history.push({day,zone,taskId,category:outcome.category,result:correct?'practice_ok':'practice_miss',assisted:false})
   return {state,target,outcome:{...outcome,earlyOrSameDay:true},duplicate:false,clockWarning}
  }

  // Case 4: Due-day first independent decision!
  target.lastDecidedDay=day

  if(correct){
   target.consecutiveMisses=0
   target.lastIndependentDay=day
   const wasMaintenanceMiss=target.phase==='maintenance'&&target.recheckPending
   target.recheckPending=false

   if(target.phase==='maintenance'){
    if(wasMaintenanceMiss){
     // Spec: "长期抽查第一次失误且次日通过时，恢复到 30 天抽查。"
     target.maintenanceStep=0
     target.dueDate=addDays(day,MAINTENANCE_GAPS[0])
    }else{
     // Successful 30d -> 60d; subsequent maintenance stays at 60d.
     const gap=MAINTENANCE_GAPS[Math.min(target.maintenanceStep+1,MAINTENANCE_GAPS.length-1)]
     target.maintenanceStep=Math.min(target.maintenanceStep+1,MAINTENANCE_GAPS.length-1)
     target.dueDate=addDays(day,gap)
    }
   }else{
    // Active rounds: 0 -> 1 (+3d), 1 -> 2 (+7d), 2 -> 3 (enter maintenance +30d).
    target.round=Math.min(target.round+1,ACTIVE_GAPS.length)
    if(target.round>=ACTIVE_GAPS.length){
     target.phase='maintenance'
     target.maintenanceStep=0
     target.dueDate=addDays(day,MAINTENANCE_GAPS[0]) // +30d
    }else{
     target.dueDate=addDays(day,ACTIVE_GAPS[target.round])
    }
   }

   // If transfer pool was exhausted during this review, retention still advances while transfer stays pending.
   if(transferPoolSize!==null&&target.exposed.length>=transferPoolSize&&!target.transferPassed){
    target.pendingTransfer=true
   }

   target.history.push({day,zone,taskId,category:outcome.category,result:'correct',assisted:false})
   return {state,target,outcome,duplicate:false,clockWarning}
  }

  // Due-day independent MISS -> Soft-Lapse Rule!
  target.consecutiveMisses+=1
  target.recheckPending=true
  target.pendingTransfer=true

  if(target.consecutiveMisses>=2){
   // Two consecutive due-day misses -> step back 1 round (floor 0), never reset blindly from round 2->0.
   if(target.phase==='maintenance'){
    target.phase='active'
    target.round=ACTIVE_GAPS.length-1 // 3 -> 2
    target.maintenanceStep=0
   }else{
    target.round=Math.max(0,target.round-1)
   }
   // After demotion, schedule next-day check of the stepped-back round.
   target.dueDate=addDays(day,1)
  }else{
   // First miss on due day: KEEP current round/phase, schedule next-day recheck!
   target.dueDate=addDays(day,1)
  }

  target.history.push({day,zone,taskId,category:'miss',result:'miss',assisted:false})
  return {state,target,outcome,duplicate:false,clockWarning}
 }

 // Migrate legacy v1 records (0..116) cleanly without fabricating unseen skills
 // and RESCUE exhausted legacy records that had no dueDate!
 function migrateLegacyState(legacyState,catalogue,today){
  if(!isValidDay(today))throw Error('迁移需要有效的本地日期')
  const state=createRetrievalState()
  state.legacyMigrated=true
  state.latestDay=today
  const records=Array.isArray(legacyState?.records)?legacyState.records:[]

  for(let i=0;i<records.length;i++){
   const r=records[i],meta=catalogue[i]
   if(!r||!meta?.lessonId)continue
   const desc={lessonId:meta.lessonId,pointId:'core',skill:'write',edition:meta.edition||1}
   const t=ensureTarget(state,desc)
   t.legacyWrittenOnly=true

   if(Array.isArray(r.attempted)){
    for(const key of r.attempted)markExposed(t,'legacy:'+key)
   }

   const exhaustedLegacy=r.repair===null&&typeof meta.extraCount==='number'&&
    Array.isArray(r.attempted)&&r.attempted.length>=meta.extraCount

   if(r.repair!==undefined){
    // Old v1 repair state (including exhausted pool with no dueDate!) -> rescue into active due review!
    t.round=Math.max(0,Math.min(ACTIVE_GAPS.length-1,Number.isInteger(r.round)?r.round:0))
    t.phase='active'
    t.recheckPending=true
    t.pendingTransfer=true
    t.dueDate=today
    if(exhaustedLegacy){
     t.history.push({day:today,zone:null,taskId:null,category:'migrated_rescued',result:'pending_transfer',assisted:false})
    }
   }else if(r.round>=ACTIVE_GAPS.length){
    t.round=ACTIVE_GAPS.length
    t.phase='maintenance'
    t.maintenanceStep=0
    t.dueDate=addDays(today,MAINTENANCE_GAPS[0])
   }else{
    t.round=Math.max(0,Number.isInteger(r.round)?r.round:0)
    t.phase='active'
    t.dueDate=isValidDay(r.dueDate)?r.dueDate:today
   }
  }
  return state
 }

 // Deterministic status label for UI rendering (honest & transparent).
 function formatTargetStatus(target,{transferExhausted=false}={}){
  if(!target)return '尚未开始'
  const parts=[]
  if(target.clockWarning)parts.push('请核对设备时钟')
  if(transferExhausted||(target.pendingTransfer&&target.recheckPending&&transferExhausted)){
   parts.push('旧题巩固，迁移待测')
  }else if(target.recheckPending){
   parts.push('保留第 '+target.round+' 轮 · '+target.dueDate+' 复查')
  }else if(target.phase==='maintenance'){
   const days=MAINTENANCE_GAPS[Math.min(target.maintenanceStep,MAINTENANCE_GAPS.length-1)]
   parts.push('长期维持（'+days+' 天抽查） · 下次 '+target.dueDate)
  }else if(target.dueDate){
   parts.push('第 '+target.round+' / 3 轮 · 下次 '+target.dueDate)
  }
  if(target.pendingTransfer&&!transferExhausted){
   parts.push('迁移待测')
  }
  return parts.join('　·　')
 }

 // Safe export/import roundtrip helper preserving full history across year/timezone boundaries.
 function exportRetrieval(state){
  return JSON.stringify(state)
 }

 function importRetrieval(raw){
  const parsed=typeof raw==='string'?JSON.parse(raw):clone(raw)
  if(!parsed||parsed.schema!==RETRIEVAL_SCHEMA||typeof parsed.targets!=='object'||Array.isArray(parsed.targets)){
   throw Error('复习记录格式不符')
  }
  if(!Array.isArray(parsed.seenSubmissions))parsed.seenSubmissions=[]
  return parsed
 }

 const api=Object.freeze({
  RETRIEVAL_SCHEMA,
  ACTIVE_GAPS,
  MAINTENANCE_GAPS,
  isValidDay,
  addDays,
  localDayFromNow,
  targetKey,
  classifyAttempt,
  createRetrievalState,
  ensureTarget,
  isTargetDue,
  dueTargets,
  selectNextTask,
  recordAttempt,
  migrateLegacyState,
  formatTargetStatus,
  exportRetrieval,
  importRetrieval
 })

 if(typeof module!=='undefined'&&module.exports)module.exports=api
 root.HangulRetrieval=api
})(typeof globalThis!=='undefined'?globalThis:this);
