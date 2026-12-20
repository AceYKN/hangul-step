// Stage 1: hold five invalid edition-1 tasks in lessons 145–146.
// Runtime and storage stay separate from the scoped read/action projection.
// Pass the digest-verified lesson and freshest available retrieval state.
const HOLD=Object.freeze({
 145:{lessonId:'l1-neg-mot',read:['c1','c3'],write:['p1','d11']},
 146:{lessonId:'l1-neg-an-vs-mot',read:[],write:['d4']}
});
const NOTES={held:'这道旧题暂停计分；原记录保留，修订项未测。',unknown:'旧复习日期保留为历史，不能作为本次有效到期依据。'};
const KNOWN_WRITES=new Set(['p1','d1','d4','d11','v1','v2']);
const AFFECTED_FIELDS=['dueDate','round','phase','maintenanceStep','lastIndependentDay','lastDecidedDay','consecutiveMisses','recheckPending'];
const copy=v=>JSON.parse(JSON.stringify(v));
const isInert=(h)=>h.category==='invalid'||h.category==='correction'||(h.assisted===false&&['practice_ok','practice_miss'].includes(h.result));
const isSafeDateShape=h=>h&&typeof h.day==='string'&&(h.zone===null||typeof h.zone==='string')&&KNOWN_WRITES.has(h.taskId);
function createFiveRowHold({lesson,R,practice}){
 const box=HOLD[lesson.no]??null;
 if(box&&(box.lessonId!==lesson.lessonId||lesson.edition!==1))throw Error('Negation hold requires the exact edition-1 lesson identity');
 const scope=Boolean(box);
 const key=(id,skill)=>R.targetKey({lessonId:lesson.lessonId,pointId:id,skill,edition:1});
 const readKeys=scope?new Set(box.read.map(x=>key(x,'read'))):new Set();
 const oldWrite=scope?key('p1','write'):null;
 const heldWrite=new Set(box?.write??[]);
 const isHeldTask=(id)=>scope&&(box.read.includes(id)||heldWrite.has(id));
 function dateCheck(t){
  if(!t||typeof t!=='object'||!Array.isArray(t.history)||t.legacyWrittenOnly){
   return {certain:false,independent:false,heldHistory:false,reason:'missing-proof'};
  }
  let state=R.createRetrievalState(), last=null, heldHistory=false, independent=false;
  const desc={lessonId:lesson.lessonId,pointId:'p1',skill:'write',edition:1};
  for(const h of t.history){
   if(!isSafeDateShape(h)||!R.isValidDay(h.day)||(last&&h.day<last)){
    return {certain:false,independent:false,heldHistory,reason:'unknown-history'};
   }
   last=h.day;
   if(heldWrite.has(h.taskId)){
    heldHistory=true;
    if(!isInert(h))return {certain:false,independent:false,heldHistory,reason:'held-schedule-decision'};
    continue;
   }
   if(h.category==='invalid'||h.category==='correction')continue;
   const guided=h.category==='guided'&&h.assisted===true&&['assisted_ok','assisted_retry'].includes(h.result);
   const unassisted=h.assisted===false&&['correct','miss','practice_ok','practice_miss'].includes(h.result)&&
    ['recall','retention','miss','condition_transfer','context_transfer'].includes(h.category);
   if(!guided&&!unassisted)return {certain:false,independent:false,heldHistory,reason:'unknown-outcome'};
   const correct=['correct','practice_ok','assisted_ok'].includes(h.result);
   const event=R.recordAttempt(state,{...desc,taskId:h.taskId,day:h.day,zone:h.zone,correct,assisted:guided});
   // Confidence in date requires identical compatibility replay result class:
   // never silently convert early practice into a due-day success.
   if(event.target.history.at(-1).result!==h.result){
    return {certain:false,independent:false,heldHistory,reason:'replay-outcome-mismatch'};
   }
   state=event.state;
   independent||=unassisted;
  }
  const replay=state.targets[oldWrite];
  if(!independent||!replay||AFFECTED_FIELDS.some(k=>replay[k]!==t[k])){
   return {certain:false,independent,heldHistory,reason:'calendar-mismatch'};
  }
  return {certain:true,independent,heldHistory,reason:null};
 }
 function particular(state, id, storageKey, queueMode){
  if(!scope)return '';
  if(isHeldTask(id)||readKeys.has(storageKey))return 'held-item';
  if(storageKey!==oldWrite)return '';
  if(!KNOWN_WRITES.has(id))return 'unknown-write-slot';
  const t=state?.targets?.[storageKey];
  if(t==null&&queueMode==='classroom')return '';
  const decision=dateCheck(t);
  if(!decision.certain)return decision.reason;
  if(decision.heldHistory&&queueMode!=='review'&&queueMode!=='classroom')return 'compatibility-only';
  return '';
 }
 function plan(state,day){
  const raw=practice.plan(state,day);
  if(!scope)return raw;
  const rejected=[];
  const filter=a=>a.filter(t=>{
   const reason=particular(state,t.taskId,t.key,t.mode);
   if(reason)rejected.push({taskId:t.taskId,key:t.key,reason});
   return !reason;
  });
  const tickets=filter(raw.tickets), extras=filter(raw.extras);
  const blocked=raw.blocked.filter(e=>!readKeys.has(e.key)).concat(rejected);
  const waiting=raw.waiting.filter(w=>!readKeys.has(w.key)&&
   (w.key!==oldWrite||dateCheck(state.targets[w.key]).certain));
  return {...raw,tickets,extras,blocked,waiting,held:rejected};
 }
 // Build due cards from real guarded review/correction opportunities, not
 // the cached lesson-wide date. Accept only a loaded, verified packet.
 function displayDue(state,day){
  const viewed=plan(state,day);
  const list=viewed.tickets.filter(t=>t.dueDate&&t.dueDate<=day).sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
  return list[0]?{date:list[0].dueDate,taskId:list[0].taskId,key:list[0].key}:null;
 }
 function classroom(state,item){
  const storageKey=key(item.targetId??item.id,item.skill);
  const reason=particular(state,item.id,storageKey,'classroom');
  return reason?{mode:'practice-only',reason,label:reason==='held-item'?NOTES.held:NOTES.unknown}:{mode:'existing-score'};
 }
 function submit(state,token,action){
  const projected=plan(state,action.day);
  if(![...projected.tickets,...projected.extras].some(t=>t.token===token)){
   return {status:projected.clockWarning?'clock':'not-actionable',state,scored:false};
  }
  // Never submit the projection as storage. The existing engine receives the
  // original complete state, revalidates its token, then appends normally.
  return practice.submit(state,token,action);
 }
 function ask(state,token,day){
  const projected=plan(state,day);
  if(!projected.tickets.some(t=>t.mode==='review'&&t.token===token))return null;
  return practice.ask(state,token,day);
 }
 function nextEligibleDate(state,day,onlyKey=null){
  if(!state?.targets)return null;
  const periods=[...new Set(Object.entries(state.targets).filter(([key])=>onlyKey===null||onlyKey===key)
   .map(([,t])=>t?.dueDate).filter(R.isValidDay))].sort();
  for(const date of periods){
   const considered=date<day?day:date;
   const ticket=plan(state,considered).tickets.find(t=>(onlyKey===null||onlyKey===t.key)&&t.dueDate===date);
   if(ticket)return date;
  }
  return null;
 }
 return Object.freeze({plan,displayDue,classroom,submit,ask,nextEligibleDate,dateCheck});
}

const isNegationHoldRange=n=>n===145||n===146;
const isNegationHeldPlaceholder=(lesson,id)=>{
 const policy=HOLD[lesson.no];
 return Boolean(policy&&policy.lessonId===lesson.lessonId&&lesson.edition===1&&
  (policy.read.includes(id)||policy.write.includes(id)));
};
const scopedNegationReview=(R,lesson,practice)=>isNegationHoldRange(lesson.no)
 ?createFiveRowHold({lesson,R,practice}):practice;
