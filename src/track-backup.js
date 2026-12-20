// Each learning track owns a separate localStorage key. Never export raw
// localStorage or infer skill results from completion. Legacy v1/v2 use progress.js.
function createTrackBackup(track,lessons,storage,R=HangulRetrieval){
 const spiral=track==='spiral',key='hangul-step.'+track+'.v1'
 const guard=(ok,why='记录格式不符，未替换进度。')=>{if(!ok)throw Error(why)}
 guard((spiral||track==='curriculum')&&lessons.length,'没有可核对的已发布课程。')
 const json=JSON.stringify,enc=new TextEncoder(),size=s=>enc.encode(s).length,MiB=1024*1024,chunk=480*1024
 const rows=new Map(lessons.map(l=>[spiral?l.lessonId:String(l.no),l]))
 const plain=x=>x&&typeof x==='object'&&!Array.isArray(x)
 const bool=x=>typeof x==='boolean'
 const uint=x=>Number.isSafeInteger(x)&&x>=0
 const day=R.isValidDay
 const zones=new Set([null])
 function zone(s){
  if(zones.has(s))return true
  guard(typeof s==='string'&&s.length<=64&&/^[A-Za-z0-9_+:/-]+$/.test(s))
  new Intl.DateTimeFormat('en',{timeZone:s})
  zones.add(s)
  return true
 }
 function shape(x,need,more=''){
  const required=need.split(' '),all=required.concat(more?more.split(' '):[])
  guard(plain(x)&&required.every(k=>Object.hasOwn(x,k))&&Object.keys(x).every(k=>all.includes(k)))
 }
 function parse(text,limit=MiB){
  guard(typeof text==='string'&&text.length<=limit&&size(text)<=limit,'文件过大，未替换进度。')
  try{return JSON.parse(text)}catch{throw Error('无法读取 JSON，未替换进度。')}
 }
 async function hash(text){
  const bytes=await crypto.subtle.digest('SHA-256',enc.encode(text))
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
 }
 // Neither task IDs, point IDs nor activity kinds can be registered by a file.
 const aids=new Set()
 if(spiral)for(const l of lessons)
  for(const e of l.exercises)if(e.kind==='spell'&&e.tier!=='guided')aids.add([l.lessonId,HangulSpiralPilot.skillEdition(l,'write'),e.id].join(':'))
 const flags='pendingTransfer transferPassed recheckPending clockWarning legacyWrittenOnly'.split(' ')
 function retrieval(state,lesson){
  shape(state,'schema targets seenSubmissions clockWarning latestDay legacyMigrated')
  guard(state.schema===R.RETRIEVAL_SCHEMA&&plain(state.targets)&&bool(state.clockWarning)&&state.legacyMigrated===false)
  guard(state.latestDay===null||day(state.latestDay))
  for(const [id,t]of Object.entries(state.targets)){
   shape(t,'lessonId pointId skill edition phase round maintenanceStep lastIndependentDay dueDate consecutiveMisses exposed lastDecidedDay lastZone history '+flags.join(' '),'helpDay helpTask help')
   const l=spiral?rows.get(t.lessonId):lesson
   guard(l&&t.lessonId===l.lessonId&&t.edition<=(spiral?HangulSpiralPilot.skillEdition(l,t.skill):l.edition)&&R.targetKey(t)===id)
   guard(uint(t.round)&&t.round<=3&&t.phase===(t.round===3?'maintenance':'active')&&[0,1].includes(t.maintenanceStep))
   guard(uint(t.consecutiveMisses)&&flags.every(k=>bool(t[k]))&&!t.legacyWrittenOnly&&zone(t.lastZone))
   guard([t.dueDate,t.lastIndependentDay,t.lastDecidedDay].every(d=>d===null||day(d)))
   const tasks=new Map()
   for(const e of [...l.exercises,...l.revisit||[],...l.repairVariants||[]]){
    const skill=e.kind==='choice'?'read':e.kind==='spell'?'write':e.kind==='compose'?(e.skill||'write'):
     ['listen_pick_form','listen_pick_meaning'].includes(e.kind)?'listen':null
    if(skill&&skill===t.skill&&(spiral?'core':e.targetId||e.id)===t.pointId&&
     !(spiral&&e.tier==='guided')&&(spiral||skill!=='listen'))tasks.set(e.id,e)
   }
   guard(tasks.size&&Array.isArray(t.exposed)&&new Set(t.exposed).size===t.exposed.length&&
    t.exposed.every(k=>tasks.has(k))&&Array.isArray(t.history)&&t.history.length>0)
   if('helpDay'in t||'helpTask'in t)guard(spiral&&day(t.helpDay)&&tasks.has(t.helpTask))
   if('help'in t){shape(t.help,'day taskId');guard(!spiral&&day(t.help.day)&&tasks.has(t.help.taskId))}
   for(const h of t.history){
    shape(h,'day zone taskId category assisted','reason result dailyReview mode inputMode rates plays listeningEvidence audioSource queueMode modality revealed use')
    const ex=tasks.get(h.taskId)
    guard(ex&&day(h.day)&&h.day<=state.latestDay&&zone(h.zone)&&bool(h.assisted))
    if('inputMode'in h)guard(t.skill==='write'&&['screen','ime'].includes(h.inputMode))
    if('mode'in h)guard(h.mode===(['listen','read'].includes(t.skill)?'recognition':'production'))
    if('dailyReview'in h)guard(spiral&&h.dailyReview===true)
    if('queueMode'in h)guard(!spiral&&['review','correction','extra','repair'].includes(h.queueMode))
    if('revealed'in h)guard(h.revealed===true)
    for(const k of ['modality','use'])if(k in h)guard(h[k]===ex[k])
    if(['plays','rates','listeningEvidence','audioSource'].some(k=>k in h)){
     guard(t.skill==='listen'&&h.dailyReview&&h.listeningEvidence===false&&['tts','licensed-demo'].includes(h.audioSource))
     guard(Array.isArray(h.rates)&&h.rates.length===h.plays&&h.rates.every(r=>[.8,1,1.15].includes(r)))
    }
    if(h.category==='invalid'){
     guard(!h.assisted&&!('result'in h)&&['audio_error','playback_incomplete','skipped','unlicensed','unreviewed','corrupt'].includes(h.reason))
     continue
    }
    guard(!('reason'in h)&&t.exposed.includes(h.taskId))
    if(h.category==='correction')guard(['correct','retry'].includes(h.result))
    else if(h.assisted)guard(h.category==='guided'&&['assisted_ok','assisted_retry'].includes(h.result))
    else if(['miss','practice_miss'].includes(h.result))guard(h.category==='miss'||(t.skill==='listen'&&['recognition','recall','retention'].includes(h.category)))
    else{
     guard(['correct','practice_ok'].includes(h.result))
     guard(['retention','recall'].includes(h.category)||
      (h.category==='recognition'&&['listen','read'].includes(t.skill))||
      (['condition','context'].includes(ex.changeType)&&h.category===ex.changeType+'_transfer'&&!h.dailyReview))
    }
   }
   // Replay only scheduling inputs on an isolated target. Drop each checked
   // event immediately, so a long history doesn't get cloned quadratically.
   // This rejects e.g. a forged maintenance round after one guided answer.
   let replay=R.createRetrievalState()
   const correctionDays=new Set()
   for(const h of t.history){
    const tag=h.day+':'+h.taskId
    if(h.category==='correction')guard(correctionDays.has(tag))
    if(h.assisted||['miss','practice_miss'].includes(h.result))correctionDays.add(tag)
    const event=R.recordAttempt(replay,{lessonId:t.lessonId,pointId:t.pointId,skill:t.skill,edition:t.edition,
     taskId:h.taskId,day:h.day,zone:h.zone,invalidReason:h.reason,assisted:h.assisted,
     correct:['correct','practice_ok','assisted_ok'].includes(h.result),answerShown:h.revealed===true,
     changeType:['condition_transfer','context_transfer'].includes(h.category)?tasks.get(h.taskId).changeType:'none',
     isCorrection:h.category==='correction'})
    guard(event.target.history.pop().result===h.result)
    replay=event.state
   }
   const derived=replay.targets[id]
   for(const k of ['round','phase','maintenanceStep','dueDate','lastDecidedDay','lastIndependentDay',
     'consecutiveMisses','recheckPending','transferPassed','lastZone','exposed'])guard(json(t[k])===json(derived[k]))
  }
  // Reject arbitrary strings masquerading as idempotency tokens.
  guard(Array.isArray(state.seenSubmissions)&&state.seenSubmissions.length<=2048)
  for(const token of state.seenSubmissions){
   const a=parse(token,512)
   guard(Array.isArray(a)&&json(a)===token)
   const daily=a[0]==='spiral-review',scheduled=a[0]==='scheduled',extra=a[0]==='extra'
   const k=a[daily||scheduled||extra?1:0]
   guard(typeof k==='string'&&Object.hasOwn(state.targets,k)&&day(a[2]))
   const t=state.targets[k],i=a[scheduled?5:daily||extra?4:3]
   guard(uint(i))
   const h=t.history[i]
   guard(h&&h.day===a[2])
   if(daily)guard(spiral&&a.length===5&&day(a[3])&&h.dailyReview)
   else if(scheduled)guard(!spiral&&a.length===8&&a[3]===h.queueMode&&a[4]===h.taskId&&day(a[6])&&uint(a[7])&&a[7]<=3)
   else if(extra)guard(!spiral&&a.length===5&&a[3]===h.taskId)
   else guard(!spiral&&a.length===4&&a[1]===h.taskId)
  }
 }
 function validate(data){
  shape(data,spiral?'completed aid':'completed srs',spiral?'retrieval':'')
  if(spiral){
   guard(Array.isArray(data.completed)&&data.completed.every(id=>rows.has(id))&&new Set(data.completed).size===data.completed.length)
   guard(plain(data.aid)&&Object.entries(data.aid).every(([id,d])=>aids.has(id)&&day(d)))
   if(data.retrieval!==undefined&&data.retrieval!==null)retrieval(data.retrieval)
  }else{
   guard(plain(data.completed)&&plain(data.srs))
   for(const [n,r]of Object.entries(data.completed)){
    shape(r,'lessonId stage doneAt independent','edition')
    const l=rows.get(n)
    guard(l&&r.lessonId===l.lessonId&&r.stage===l.stage&&uint(r.doneAt)&&r.doneAt>0&&bool(r.independent))
    // A receipt without an edition stays unversioned. Never manufacture one.
    if('edition'in r)guard(uint(r.edition)&&r.edition>0&&r.edition<=l.edition)
   }
   for(const [n,s]of Object.entries(data.srs)){
    shape(s,'round dueDate retrieval')
    guard(rows.has(n))
    retrieval(s.retrieval,rows.get(n))
    const due=Object.values(s.retrieval.targets).filter(t=>t.dueDate).sort((a,b)=>a.dueDate.localeCompare(b.dueDate))[0]
    guard(s.dueDate===(due?.dueDate??null)&&s.round===(due?.round??0))
   }
  }
  return data
 }
 function project(local){
  guard(plain(local)&&!['__proto__','constructor','prototype'].some(k=>Object.hasOwn(local,k)))
  if(spiral){
   const data={completed:local.completed,aid:local.restoredAid===undefined?{}:local.restoredAid}
   if('retrieval'in local)data.retrieval=local.retrieval
   validate(data)
   // Read just the registered keys, never enumerate the learner's storage.
   for(const id of aids){
    const d=storage.getItem(key+'.aid.'+id)
    if(day(d)&&(!data.aid[id]||d>=data.aid[id]))data.aid[id]=d
   }
   return data
  }
  guard(local.version===1&&plain(local.completed)&&plain(local.srs))
  const srs={}
  for(const [n,s]of Object.entries(local.srs)){
   guard(rows.has(n)&&plain(s))
   const {title,...entry}=s
   srs[n]=entry // titles are reattached from the verified catalogue only
  }
  return validate({completed:local.completed,srs})
 }
 function summary(data){
  const states=spiral?[data.retrieval]:Object.values(data.srs).map(r=>r.retrieval)
  const targets=states.flatMap(s=>Object.values(s?.targets||{}))
  // History moves with the learner. Retired skills are not in the current
  // study plan, even when a historical target still has a due date.
  const active=spiral?targets.filter(t=>t.edition===HangulSpiralPilot.skillEdition(rows.get(t.lessonId),t.skill)):targets
  return {completed:Object.keys(data.completed).length,targets:active.length,
   attempts:targets.reduce((n,t)=>n+t.history.length,0),due:active.filter(t=>t.dueDate).length}
 }
 const app='hangul-step',schema=2,format='practice-1',tickets=new WeakMap()
 async function backupParts(data,savedAt){
  const body={app,schema,format,track,savedAt,data}
  const text=json({...body,checksum:await hash(json(body))})
  guard(size(text)<=8*MiB,'备份超过 8 MiB，未截短，勿清除本机记录。')
  if(size(text)<=MiB)return [text]
  guard(/^[\x20-\x7e]+$/.test(text))
  const count=Math.ceil(text.length/chunk),set=await hash(text)
  return Array.from({length:count},(_,i)=>{
   const part=json({app,schema,format:'practice-parts-1',track,set,count,part:i+1,payload:text.slice(i*chunk,(i+1)*chunk)})
   guard(size(part)<=MiB)
   return part
  })
 }
 async function readParts(files){
  guard(Array.isArray(files)&&files.length>0&&files.length<=18)
  const failure='分卷不齐全或格式不符，请一次选齐同一套备份。'
  const pieces=[]
  let set
  for(const file of files){
   const p=parse(file)
   guard(plain(p)&&p.app===app&&p.schema===schema&&p.track===track,'请选用这个分区的 JSON 备份。')
   if(files.length===1){pieces.push(file);break}
   shape(p,'app schema format track set count part payload')
   guard(p.format==='practice-parts-1'&&p.count===files.length&&uint(p.part)&&p.part>0&&p.part<=p.count&&
    !pieces[p.part-1]&&typeof p.payload==='string'&&p.payload.length&&p.payload.length<=chunk&&
    (p.part===p.count||p.payload.length===chunk)&&typeof p.set==='string'&&(!set||p.set===set),failure)
   set=p.set
   pieces[p.part-1]=p.payload
  }
  const text=pieces.join('')
  if(files.length>1)guard(set===await hash(text),failure)
  const p=parse(text,8*MiB)
  shape(p,'app schema format track savedAt data checksum')
  const {checksum,...body}=p
  guard(p.app===app&&p.schema===schema&&p.track===track&&p.format===format&&uint(p.savedAt)&&p.savedAt<8640000000000000&&
   checksum===await hash(json(body)),'校验失败，未替换进度。')
  return {data:validate(p.data),savedAt:p.savedAt}
 }
 async function open(){
  const raw=storage.getItem(key)
  const old=raw===null?(spiral?{completed:[],previewAll:false}:{version:1,completed:{},srs:{}}):parse(raw,8*MiB)
  guard(plain(old))
  const {backupUndo,...local}=old
  const currentHash=await hash(json(local))
  const source=project(local)
  const before=summary(source)
  const undo=backupUndo?.after===currentHash&&backupUndo.checksum===await hash(json(backupUndo.previous))
   ?validate(backupUndo.previous):null
  function preview(data,savedAt,rollback=false){
   const ticket=Object.freeze({before,after:summary(data),savedAt,rollback})
   tickets.set(ticket,{raw,data})
   return ticket
  }
  async function confirm(ticket){
   const state=tickets.get(ticket)
   guard(state&&state.raw===raw,'预览已失效，请重新选择备份。')
   tickets.delete(ticket)
   const restored={...local,completed:state.data.completed}
   if(spiral){
    if('retrieval'in state.data)restored.retrieval=state.data.retrieval
    else delete restored.retrieval
    const aid={...state.data.aid}
    const today=R.localDayFromNow(Date.now())
    for(const [id,d] of Object.entries(source.aid))if(d===today)aid[id]=d
    restored.restoredAid=aid
   }else{
    restored.srs=Object.fromEntries(Object.entries(state.data.srs).map(([n,s])=>[n,{...s,title:rows.get(n).title}]))
   }
   if(!ticket.rollback)restored.backupUndo={after:await hash(json(restored)),previous:source,checksum:await hash(json(source))}
   const value=json(restored)
   guard(size(value)<=8*MiB,'本机进度与撤销快照过大，未替换。')
   const write=()=>{
    guard(storage.getItem(key)===raw,'另一页已更新进度，请刷新后重试。')
    try{storage.setItem(key,value)}catch{throw Error('无法写入，请检查本机空间。原记录未替换。')}
    guard(storage.getItem(key)===value,'无法确认保存结果，请保留文件并刷新核对。')
   }
   const locks=globalThis.navigator?.locks
   if(locks?.request)await locks.request('hangul-step.progress',write)
   else write()
  }
  return {before,backupParts:()=>backupParts(source,Date.now()),confirm,
   inspect:async files=>{const p=await readParts(files);return preview(p.data,p.savedAt)},
   rollback:undo?()=>preview(undo,null,true):null}
 }
 return {open}
}

// Queue the two independent learning stores beside, not inside, the legacy
// import controls: a failed or cancelled import must never affect another key.
function showLearningBackup(root,track,alive,urls){
 const panel=root.querySelector('#transfer-'+track),advanced=track==='curriculum'
 const label=advanced?'进阶课程':'入门主线'
 panel.innerHTML=`<h2>${label}</h2>
 ${advanced?'':'<p data-completed></p>'}
 <p data-stat>正在核对本机记录…</p>
 <div data-actions hidden>
  <div data-download class="actions"></div>
  <label>选择${label}备份<input type="file" accept=".json,application/json" multiple></label>
  <button data-undo class="text" hidden>预览上次替换前的进度</button>
  <section data-preview hidden>
   <h3 tabindex="-1"></h3>
   <table><thead><tr><th>比较</th><th>当前</th><th>待恢复</th></tr></thead><tbody></tbody></table>
   <p data-note></p>
   <div class="actions"><button data-yes class="primary"></button><button data-no class="back">取消</button></div>
  </section>
 </div><p data-message role="status" tabindex="-1"></p>`
 const get=q=>panel.querySelector(q),status=get('[data-message]'),input=get('input')
 const say=text=>{status.textContent=text;status.focus()}
 const busy=on=>panel.querySelectorAll('button,input').forEach(n=>n.disabled=on)
 const fail=e=>say(/^[\u3400-\u9fff]/u.test(e?.message)?e.message:'无法核对进度。请保留本机数据和备份，刷新后重试。')
 let view,ticket,started=false
 async function init(){
  try{
   let lessons
   if(advanced){
    const manifest=await curriculumPackets.catalog()
    if(!alive())return
    if(!manifest.stages.length){
     get('[data-stat]').textContent='目前没有可核对的已发布进阶课，本机记录未改动。'
     return
    }
    lessons=[]
    for(const {stage}of manifest.stages){
     lessons.push(...(await curriculumPackets.stage(manifest,stage)).lessons)
     if(!alive())return
    }
   }else lessons=HangulSpiralPilot.SPIRAL_LESSONS
   view=await createTrackBackup(track,lessons,localStorage).open()
   if(!alive())return
   const {completed,attempts,due}=view.before
   if(!advanced)get('[data-completed]').textContent='入门主线：已完成 '+completed+' / '+lessons.length+' 课，进度保存在当前浏览器。'
   get('[data-stat]').textContent=(advanced?'完成 '+completed+' / '+lessons.length+' 课 · ':'')+'练习记录 '+attempts+' 条 · '+(advanced?'已存复习日期（含暂停题）':'已排复习')+' '+due+' 项'
   const files=await view.backupParts()
   if(!alive())return
   const links=get('[data-download]'),now=Date.now()
   links.replaceChildren()
   files.forEach((raw,i)=>{
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}))
    urls.push(a.href)
    a.download='hangul-step-'+track+'-'+now+(files.length===1?'':'-'+(i+1)+'-of-'+files.length)+'.json'
    a.textContent=files.length===1?'下载'+label+'备份':'下载第 '+(i+1)+' / '+files.length+' 卷'
    a.className='primary'
    links.append(a)
   })
   get('[data-undo]').hidden=!view.rollback
   get('[data-actions]').hidden=false
  }catch(e){if(alive()){get('[data-stat]').textContent='';fail(e)}}
 }
 function clear(){ticket=null;get('[data-preview]').hidden=true;input.value=''}
 function render(next){
  ticket=next
  const undo=next.rollback
  get('h3').textContent=undo?'撤销上次替换？':'恢复'+label+'进度？'
  const table=get('tbody')
  table.replaceChildren()
  for(const [title,k]of [['完成课数','completed'],['练习记录','attempts'],[advanced?'已存复习目标':'复习目标','targets'],[advanced?'已存复习日期（含暂停题）':'已排复习','due']]){
   const row=table.insertRow()
   for(const value of [title,next.before[k],next.after[k]])row.insertCell().textContent=value
  }
  const loss=next.before.completed-next.after.completed
  get('[data-note]').textContent=(undo?'':('备份时间：'+new Date(next.savedAt).toLocaleString('zh-CN')+'。'))+
   (loss>0?'将少 '+loss+' 课。':'')+'只替换'+label+'，不合并。'+(undo?'':'下次学习保存前可撤销。')
  get('[data-yes]').textContent=undo?'确认撤销':'确认替换'+label
  get('[data-preview]').hidden=false
  status.textContent=''
  get('h3').focus()
 }
 input.onchange=async()=>{
  const files=[...input.files]
  clear()
  if(!files.length)return
  busy(true)
  try{
   if(files.length>18||files.some(f=>f.size>1024*1024))throw Error('单卷超过 1 MiB 或卷数过多。')
   const texts=await Promise.all(files.map(f=>f.text()))
   const next=await view.inspect(texts)
   if(alive())render(next)
  }catch(e){if(alive())fail(e)}
  finally{if(alive())busy(false)}
 }
 get('[data-no]').onclick=()=>{clear();say('已取消，未替换进度。')}
 get('[data-undo]').onclick=()=>{clear();render(view.rollback())}
 get('[data-yes]').onclick=async()=>{
  if(!ticket)return
  const pending=ticket
  clear()
  busy(true)
  try{
   await view.confirm(pending)
   if(!alive())return
   if(!advanced)header('review')
   get('[data-actions]').hidden=true
   say(pending.rollback?'已撤销本次替换。':'已替换'+label+'进度。')
   await init()
  }catch(e){if(alive())fail(e)}
  finally{if(alive())busy(false)}
 }
 // Do not fetch an advanced package merely to open the local backup page.
 if(advanced)panel.parentNode.ontoggle=()=>{
  if(!started&&panel.parentNode.open){started=true;init()}
 }
 else init()
}
