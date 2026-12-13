// Isolated persistence layer. Importing this script neither reads nor writes
// browser storage. Only the caller chooses a store and confirms an import.
function createProgressVault({catalogue,storage,ensure=async()=>{},legacyLength=Math.min(116,catalogue.length),
  exclusive=fn=>globalThis.navigator?.locks?.request
    ?navigator.locks.request('hangul-step.progress',fn):fn()}){
 const key='hangul-step.v2',oldKey='hangul-step.v1',app='hangul-step'
 const limit=1024*1024,encoder=new TextEncoder(),sessions=new WeakMap(),tickets=new WeakMap()
 const maxSnapshot=8*limit,chunk=480*1024
 const dimensions=['read','listen','write','speak']
 const json=JSON.stringify,copy=value=>JSON.parse(json(value))
 const requireValue=(ok,reason)=>{if(!ok)throw Error(reason)}
 const index=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<max
 const id=s=>typeof s==='string'&&/^[a-z][a-z0-9-]*$/.test(s)
 const version=n=>Number.isSafeInteger(n)&&n>0
 function shape(row,needed,optional=[]){
  requireValue(row!==null&&typeof row==='object'&&!Array.isArray(row)&&
   needed.every(k=>Object.hasOwn(row,k))&&Object.keys(row).every(k=>needed.includes(k)||optional.includes(k)),'备份字段不符')
 }
 function parse(raw,max=limit){
  requireValue(typeof raw==='string'&&raw.length<=max&&encoder.encode(raw).length<=max,'文件太大或无法读取')
  try{return JSON.parse(raw.replace(/^\uFEFF/,''))}catch{throw Error('无法读取 JSON')}
 }
 function date(s){
  const ms=typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)?Date.parse(s+'T00:00:00Z'):NaN
  return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===s&&Number.isFinite(Date.parse(s+'T00:00:00'))
 }
 async function hash(data){
  const bytes=await crypto.subtle.digest('SHA-256',encoder.encode(typeof data==='string'?data:json(data)))
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
 }
 // Registration comes only from the book, never from a file. A lesson can
 // later split into several points with independent editions and task IDs.
 catalogue=copy(catalogue)
 const book=new Map()
 requireValue(index(legacyLength,catalogue.length+1),'旧版目录不符')
 for(const [i,l] of catalogue.entries()){
  requireValue(id(l.lessonId)&&!book.has(l.lessonId)&&version(l.edition)&&version(l.stepCount)&&
    version(l.checkCount)&&l.revisitCount===3&&version(l.extraCount),'课程信息不符')
  const checks=Array.from({length:l.checkCount},(_,j)=>'c'+(j+1))
  const variants=Array.from({length:l.extraCount},(_,j)=>'v'+(j+1))
  const outputs=['p1','d1','d4','d11',...variants],slots=[...checks,...outputs]
  const points=new Map()
  for(const p of l.points??[{id:'core',edition:l.edition,read:checks,write:outputs}]){
   requireValue(id(p.id)&&!points.has(p.id)&&version(p.edition),'知识点不符')
   for(const skill of dimensions){
    const refs=p[skill]??[]
    requireValue(Array.isArray(refs)&&new Set(refs).size===refs.length&&refs.every(id),'题目标识不符')
    if(skill==='read')requireValue(refs.every(ref=>checks.includes(ref)),'阅读任务不符')
    if(skill==='write')requireValue(refs.every(ref=>outputs.includes(ref)),'写作任务不符')
   }
   points.set(p.id,p)
  }
  requireValue(points.size>0&&(i>=legacyLength||points.has('core')),'缺少知识点')
  book.set(l.lessonId,{...l,i,slots,variants,points})
 }
 const lesson=lessonId=>{const l=book.get(lessonId);requireValue(l,'没有这节课');return l}
 // A v1 record says nothing about points added by a new edition.
 const pointsFor=l=>[{id:'core',edition:1}]
 // Do not fetch a lesson packet for an untouched record. Only attempted
 // legacy variants need their answer forms translated into stable slot IDs.
 async function variantKeys(l){
  await ensure(l.i)
  return l.variants.map(ref=>attemptKey(question(l.i,l.slots.indexOf(ref)).answer))
 }
 async function migrate(input,{strict=false}={}){
  shape(input,['records'],['mistakes','step'])
  requireValue(Array.isArray(input.records)&&input.records.length<=legacyLength,'旧版课数不符')
  const original={mistakes:[],step:0,...input}
  requireValue(Array.isArray(original.mistakes)&&original.mistakes.length<=8192,'旧版错题格式不符')
  const keys=new Map(),warnings=[]
  for(const [i,r] of original.records.entries()){
   shape(r,['round','due'],['dueDate','repair','attempted'])
   if(r.dueDate!==undefined)requireValue(r.round<3&&date(r.dueDate),'旧版复习日期不符')
   if(r.repair===null&&!r.attempted?.length)await ensure(i)
   if(r.attempted!==undefined){
    requireValue(Array.isArray(r.attempted)&&r.attempted.length<=128&&
     r.attempted.every(k=>typeof k==='string'&&/^[ㄱ-ㅣ]{1,128}$/.test(k)),'旧版变式不符')
    if(r.attempted.length)keys.set(i,await variantKeys(lesson(catalogue[i].lessonId)))
   }
  }
  const s=restore(json(original))
  requireValue(s.records.length===original.records.length,'旧版记录损坏')
  if(original.step!==s.step)warnings.push('旧步骤已退出，回到本课开头')
  if(json(original.mistakes)!==json(s.mistakes))warnings.push('已按旧版规则整理重复或退出的错题')
  const records=s.records.map((r,i)=>{
   const l=lesson(catalogue[i].lessonId)
   const record={lessonId:l.lessonId,points:pointsFor(l),round:r.round,attempted:[]}
   if(r.dueDate!==undefined&&r.round<3)record.dueDate=r.dueDate
   if(r.repair!==undefined)record.repair=r.repair===null?null:l.slots[r.repair]
   for(const spelling of r.attempted??[]){
    const slot=l.variants[keys.get(i).indexOf(spelling)]
    if(!slot||record.attempted.includes(slot)){warnings.push('已保留原档，排除重复或已退役的变式');continue}
    record.attempted.push(slot)
   }
   return record
  })
  const mistakes=s.mistakes.map(k=>{
   const [i,q]=k.split(':').map(Number),l=lesson(catalogue[i].lessonId)
   return {lessonId:l.lessonId,task:l.slots[q]}
  })
  if(strict)requireValue(!warnings.length,'旧备份有失效内容，请先核对')
  const active=catalogue[records.length]?.lessonId??null
  const data={records,mistakes,active,step:s.step,evidence:[]}
  validate(data)
  return {data,warnings}
 }
 function verifyEvent(e,max){
  const {lessonId,pointId,edition,skill,task,day,result}=e??{}
  shape(e,['lessonId','pointId','edition','skill','task','day','result'],skill==='speak'?['rubric']:[])
  const l=lesson(lessonId),p=l.points.get(pointId)
  requireValue(l.i<=max&&p&&version(edition)&&edition<=p.edition&&date(day),'证据归属、版本或日期不符')
  requireValue(dimensions.includes(skill)&&p[skill]?.includes(task),'未登记该项练习')
  if(skill==='speak'){
   requireValue(result==='self'&&Array.isArray(e.rubric)&&e.rubric.length===6&&
     e.rubric.every(n=>index(n,3)),'需要独立口语六项自评')
  }else{
   requireValue(['correct','retry'].includes(result),'不能代签人工验收')
  }
  return [lessonId,pointId,edition,skill,task].join(':')
 }
 function validate(data){
  shape(data,['records','mistakes','active','step','evidence'],['meta'])
  if(data.meta!==undefined){
   shape(data.meta,['savedAt','origin'])
   requireValue(['new','v1','v2'].includes(data.meta.origin)&&Number.isSafeInteger(data.meta.savedAt)&&
    data.meta.savedAt>0&&data.meta.savedAt<253402300800000,'备份时间或来源不符')
  }
  const {records,mistakes,step,evidence}=data
  requireValue(Array.isArray(records)&&records.length<=book.size&&Array.isArray(mistakes)&&Array.isArray(evidence),'备份结构不符')
  requireValue(evidence.length<=98304,'本版证据条数已达上限，未截断，请先保留备份')
  const active=catalogue[records.length]
  // v1 has an extra completion screen after production. Native lessons
  // finish the transaction at p1: no extra cursor exists after that task.
  const end=active?active.stepCount+active.checkCount+(records.length<legacyLength?2:1):1
  requireValue(data.active===(active?.lessonId??null)&&index(step,end),'续学位置不符')
  const seen=new Set()
  for(const [i,r] of records.entries()){
   shape(r,['lessonId','points','round','attempted'],['dueDate','repair'])
   const l=lesson(r.lessonId)
   requireValue(l.i===i&&index(r.round,4)&&Array.isArray(r.points)&&r.points.length,'记录顺序或轮次不符')
   for(const p of r.points){
    shape(p,['id','edition'])
    requireValue(l.points.has(p.id)&&version(p.edition)&&p.edition<=l.points.get(p.id).edition&&!seen.has(l.lessonId+':'+p.id),'知识点不符或来自更新版本')
    seen.add(l.lessonId+':'+p.id)
   }
   requireValue(Array.isArray(r.attempted)&&new Set(r.attempted).size===r.attempted.length&&
     r.attempted.every(ref=>l.variants.includes(ref)),'变式题号不符')
   if(Object.hasOwn(r,'repair')){
    requireValue(r.round===0&&!Object.hasOwn(r,'dueDate')&&(r.repair===null||
     ['d1','d4','d11',...r.attempted].includes(r.repair)),'纠错状态不符')
   }else requireValue(r.round===3?!Object.hasOwn(r,'dueDate'):date(r.dueDate),'复习日期不符')
  }
  seen.clear()
  for(const m of mistakes){
   shape(m,['lessonId','task'])
   const l=lesson(m.lessonId),ref=l.lessonId+':'+m.task
   const openTask=l.i<legacyLength||l.i<records.length||l.slots.indexOf(m.task)<=step-l.stepCount
   requireValue(openTask&&l.i<=records.length&&l.slots.includes(m.task)&&!seen.has(ref)&&
    (!l.variants.includes(m.task)||records[l.i]?.attempted.includes(m.task)),'错题无效或尚未作答')
   seen.add(ref)
  }
  for(const r of records)if(r.repair!=null)requireValue(seen.has(r.lessonId+':'+r.repair),'纠错任务缺失')
  seen.clear()
  for(const e of evidence){
   const ref=verifyEvent(e,records.length)
   const l=lesson(e.lessonId)
   if(l.variants.includes(e.task))requireValue(records[l.i]?.attempted.includes(e.task),'变式尚未作答')
   if(l.i>=legacyLength&&l.i===records.length&&['read','write'].includes(e.skill))
    requireValue(l.slots.indexOf(e.task)<=step-l.stepCount,'该项尚未开放')
   requireValue(!seen.has(ref),'同一任务不能重复计证')
   seen.add(ref)
  }
 }
 // Keep the readable object form for small saves. At textbook scale avoid
 // repeating long lesson and point IDs thousands of times. Indexes in this
 // optional transport table are local to the file, never course positions.
 function pack(data){
  if(data.mistakes.length>=512){
   const rows=data.mistakes.map(m=>[lesson(m.lessonId).i,m.task])
   // Refer to the stable IDs stored in THIS file’s records or active,
   // never to a lesson position in a potentially newer catalogue.
   data={...data,mistakes:{format:'record-refs-1',rows}}
  }
  if(data.evidence.length<512)return data
  const targets=[],refs=new Map(),rows=[]
  for(const {lessonId,pointId,edition,skill,task,day,result,rubric} of data.evidence){
   const ref=lessonId+':'+pointId+':'+edition
   if(!refs.has(ref)){
    refs.set(ref,targets.length)
    targets.push([lessonId,pointId,edition])
   }
   const row=[refs.get(ref),skill,task,day,result]
   if(rubric!==undefined)row.push(rubric)
   rows.push(row)
  }
  return {...data,evidence:{format:'targets-1',targets,rows}}
 }
 function unpack(data){
  shape(data,['records','mistakes','active','step','evidence'],['meta'])
  if(!Array.isArray(data.mistakes)){
   shape(data.mistakes,['format','rows'])
   const {format,rows}=data.mistakes
   requireValue(format==='record-refs-1'&&Array.isArray(rows)&&Array.isArray(data.records),'不支持的错题表')
   const mistakes=rows.map(row=>{
    requireValue(Array.isArray(row)&&row.length===2&&index(row[0],data.records.length+1),'错题索引不符')
    const lessonId=row[0]===data.records.length?data.active:data.records[row[0]]?.lessonId
    return {lessonId,task:row[1]}
   })
   data={...data,mistakes}
  }
  if(Array.isArray(data.evidence))return data
  shape(data.evidence,['format','targets','rows'])
  const {format,targets,rows}=data.evidence
  requireValue(format==='targets-1'&&Array.isArray(targets)&&Array.isArray(rows)&&
   targets.length>0&&targets.length<=rows.length&&rows.length<=98304,'不支持的证据表')
  const used=new Set(),refs=new Set()
  for(const target of targets){
   requireValue(Array.isArray(target)&&target.length===3&&id(target[0])&&id(target[1])&&version(target[2]),'证据索引不符')
   const ref=target.join(':')
   requireValue(!refs.has(ref),'重复证据索引')
   refs.add(ref)
  }
  const evidence=rows.map(row=>{
   requireValue(Array.isArray(row)&&row.length===(row[1]==='speak'?6:5)&&index(row[0],targets.length),'证据行不符')
   const [lessonId,pointId,edition]=targets[row[0]]
   const [n,skill,task,day,result,rubric]=row
   used.add(n)
   const event={lessonId,pointId,edition,skill,task,day,result}
   if(rubric!==undefined)event.rubric=rubric
   return event
  })
  requireValue(used.size===targets.length,'多余证据索引')
  return {...data,evidence}
 }
 // A previously complete edition may now have a successor. Never claim a
 // pass for it; let the learner start at step zero.
 async function unseal(packet){
  shape(packet,['app','schema','data','checksum'])
  requireValue(packet.schema===2&&packet.app===app,'备份版本或应用不符')
  requireValue(typeof packet.checksum==='string'&&packet.checksum===await hash(packet.data),'校验失败，保留当前进度')
  const data=unpack(copy(packet.data))
  if(data.active===null&&data.step===0&&Array.isArray(data.records)&&data.records.length>0&&catalogue[data.records.length])
   data.active=catalogue[data.records.length].lessonId
  validate(data)
  return data
 }
 async function seal(data){
  validate(data)
  const packed=pack(data)
  return {app,schema:2,data:packed,checksum:await hash(packed)}
 }
 // Once v2 exists, another tab running the historical v1 page may
 // still be editing its v1 key. Those writes are not v2 state changes.
 const snapshot=()=>{
  const raw=storage.getItem(key)
  return {raw,legacy:raw===null?storage.getItem(oldKey):null}
 }
 function unchanged(baseline){
  const now=snapshot()
  requireValue(now.raw===baseline.raw&&now.legacy===baseline.legacy,'另一页已更新进度，请刷新后重试')
 }
 function session(source,baseline,data,revision,previous,warnings=[]){
  const view=Object.freeze({source,revision,warnings:Object.freeze([...warnings]),
    canUndo:previous!==null,data:copy(data)})
  sessions.set(view,{baseline,data,revision,previous})
  return view
 }
 function get(view){
  requireValue(sessions.has(view),'进度会话不可用')
  return sessions.get(view)
 }
 async function open(){
  const baseline=snapshot()
  if(baseline.raw!==null){
   const store=parse(baseline.raw,maxSnapshot*2+1024)
   shape(store,['revision','current','previous'])
   requireValue(version(store.revision),'本地版本不符')
   const data=await unseal(store.current)
   const previous=store.previous===null?null:await unseal(store.previous)
   unchanged(baseline)
   return session('v2',baseline,data,store.revision,previous)
  }
  const {data,warnings}=await migrate(baseline.legacy===null?emptyState():parse(baseline.legacy))
  unchanged(baseline)
  return session(baseline.legacy===null?'new':'v1',baseline,data,0,null,warnings)
 }
 function summary(data,source){
  return Object.freeze({completed:data.records.length,step:data.step,mistakes:data.mistakes.length,
   observations:data.evidence.length,savedAt:data.meta?.savedAt??null,origin:data.meta?.origin??source})
 }
 function preview(view,data,source){
  const now=get(view)
  unchanged(now.baseline)
  const ticket=Object.freeze({source,before:summary(now.data,view.source),after:summary(data,source)})
  tickets.set(ticket,{view,data})
  return ticket
 }
 async function inspect(view,raw){
  const file=parse(raw)
  if(file&&Object.hasOwn(file,'records')){
   const {data}=await migrate(file,{strict:true})
   return preview(view,data,'v1')
  }
  return preview(view,await unseal(file),'v2')
 }
 // One ordinary JSON file until the encoded snapshot crosses 1 MiB. Large
 // sets contain ASCII protocol fields only. Each part is a standalone JSON;
 // the payloads are joined and validated before any import can be confirmed.
 async function exportText(view,savedAt){
  const {data}=get(view)
  const material=savedAt===undefined?data:{...data,meta:{savedAt,origin:view.source}}
  const text=json(await seal(material))
  requireValue(encoder.encode(text).length<=maxSnapshot,'进度超过本版整套容量，未导出、未截断，请保留本机记录')
  return text
 }
 async function backup(view){
  const text=await exportText(view)
  requireValue(encoder.encode(text).length<=limit,'单文件超过 1 MiB，请选择分卷备份；没有省略任何记录')
  return text
 }
 async function backupParts(view,savedAt){
  const text=await exportText(view,savedAt)
  if(text.length<=limit)return [text]
  requireValue(/^[\x20-\x7e]+$/.test(text),'备份编码不符')
  const count=Math.ceil(text.length/chunk),set=await hash(text),parts=[]
  for(let i=0;i<count;i++){
   const payload=text.slice(i*chunk,(i+1)*chunk)
   const part=json({app,schema:2,format:'parts-1',set,count,part:i+1,payload})
   requireValue(encoder.encode(part).length<=limit,'分卷超限，未导出、未截断')
   parts.push(part)
  }
  return parts
 }
 async function inspectParts(view,files){
  requireValue(Array.isArray(files)&&files.length>0&&files.length<=Math.ceil(maxSnapshot/chunk),'备份卷数不符')
  if(files.length===1)return inspect(view,files[0])
  const chunks=new Map()
  let digest
  for(const raw of files){
   const packet=parse(raw)
   shape(packet,['app','schema','format','set','count','part','payload'])
   const {set,count,part,payload}=packet
   requireValue(packet.app===app&&packet.schema===2&&packet.format==='parts-1','分卷版本不符')
   requireValue(typeof set==='string'&&/^[a-f0-9]{64}$/.test(set)&&(!digest||set===digest),'分卷不属于同一份备份')
   digest=set
   requireValue(count===files.length&&version(part)&&part<=count&&!chunks.has(part),'缺卷或卷号重复')
   requireValue(typeof payload==='string'&&payload.length>0&&payload.length<=chunk&&
    (part===count||payload.length===chunk)&&/^[\x20-\x7e]+$/.test(payload),'分卷长度或编码不符')
   chunks.set(part,payload)
  }
  const text=Array.from({length:files.length},(_,i)=>chunks.get(i+1)).join('')
  requireValue(text.length<=maxSnapshot&&await hash(text)===digest,'分卷校验不符，未改动原记录')
  return preview(view,await unseal(parse(text,maxSnapshot)),'parts-1')
 }
 function rollback(view){
  const {previous}=get(view)
  requireValue(previous!==null,'没有待恢复的上一份进度')
  return preview(view,previous,'previous')
 }
 async function commit(view,data,keepPrevious=false){
  const old=get(view),revision=old.revision+1
  requireValue(version(revision),'本地版本已满')
  const previous=keepPrevious?old.data:null
  const current=await seal(data)
  requireValue(encoder.encode(json(current)).length<=maxSnapshot,'进度超过本版整套容量，原存档未改动')
  const raw=json({revision,current,previous:previous?await seal(previous):null})
  return exclusive(()=>{
   unchanged(old.baseline)
   // A single localStorage write is atomic on quota failure. Never overwrite
   // a different value observed between writes (e.g. from an older tab).
   try{storage.setItem(key,raw)}catch(error){
    if(error?.name==='QuotaExceededError')throw Error('本机存储空间不足，未写入进度，旧存档仍在')
    throw error
   }
   let valid=false
   try{valid=storage.getItem(key)===raw&&(old.baseline.raw!==null||storage.getItem(oldKey)===old.baseline.legacy)}catch{}
   if(!valid){
    try{
     if(storage.getItem(key)===raw){
      if(old.baseline.raw===null)storage.removeItem(key)
      else storage.setItem(key,old.baseline.raw)
     }
     requireValue(storage.getItem(key)===old.baseline.raw,'冲突')
    }catch{throw Error('无法确认写入结果，请先保留本页备份并重新读取')}
    throw Error('写入回读失败，已保留原进度')
   }
   return session('v2',{raw,legacy:null},copy(data),revision,previous)
  })
 }
 async function confirm(ticket){
  requireValue(tickets.has(ticket),'请重新检查备份')
  const {view,data}=tickets.get(ticket)
  tickets.delete(ticket)
  // A packet error must not leave a learner unable to project a newly
  // imported v2 record. Only the relevant local lesson packets are needed.
  await projectData(data)
  return commit(view,data,true)
 }
 // Convert to the legacy engine's in-memory indices, never write v1. If the
 // new section has already begun this function projects just the v1 prefix.
 async function project(view){
  return projectData(get(view).data)
 }
 async function projectData(data){
  const records=[]
  for(const r of data.records.slice(0,legacyLength)){
   const l=lesson(r.lessonId)
   const row={round:r.round,due:r.dueDate?Date.parse(r.dueDate+'T00:00:00'):0}
   if(r.dueDate)row.dueDate=r.dueDate
   if(r.repair!==undefined)row.repair=r.repair===null?null:l.slots.indexOf(r.repair)
   if(r.repair===null&&!r.attempted.length)await ensure(l.i)
   if(r.attempted.length){
    const keys=await variantKeys(l)
    row.attempted=r.attempted.map(ref=>keys[l.variants.indexOf(ref)])
   }
   records.push(row)
  }
  const mistakes=[]
  for(const m of data.mistakes){
   const l=lesson(m.lessonId)
   if(l.i<legacyLength)mistakes.push(l.i+':'+l.slots.indexOf(m.task))
  }
  return {records,mistakes,step:records.length===legacyLength?0:data.step}
 }
 async function saveLegacy(view,state){
  const before=get(view).data
  const {data}=await migrate(copy(state),{strict:true})
  requireValue(data.records.length>=Math.min(before.records.length,legacyLength),'旧版记录不能后退')
  for(const [i,r]of data.records.entries()){
   if(before.records[i])r.points=before.records[i].points
  }
  if(before.records.length>=legacyLength){
   data.records.push(...before.records.slice(legacyLength))
   data.mistakes.push(...before.mistakes.filter(m=>lesson(m.lessonId).i>=legacyLength))
   data.step=before.step
   data.active=before.active
  }
  data.evidence=before.evidence
  if(before.meta)data.meta=before.meta
  return commit(view,data)
 }
 // Stage 1+ only. One acknowledged UI action corresponds to one atomic
 // save. Neither raw answers nor a caller-supplied "pass" flag are accepted.
 function advanceReview(r,day){
  delete r.repair
  if(r.round===3){delete r.dueDate;return}
  const target=new Date(day+'T00:00:00Z')
  target.setUTCDate(target.getUTCDate()+[1,3,7][r.round])
  r.dueDate=target.toISOString().slice(0,10)
 }
 async function saveNative(view,action){
  const data=copy(get(view).data),l=lesson(action.lessonId)
  const {lessonId,task,kind,step,day,mode,result,independent}=action
  requireValue(l.i>=legacyLength&&l.i<=data.records.length,'目标课未开放或必须通过旧版桥接')
  const active=lessonId===data.active
  if(kind==='step'){
   shape(action,['lessonId','kind','step'])
   requireValue(active&&index(step,l.stepCount+1)&&step===data.step+1,'不能跳过课文或诊断')
   data.step=step
   return commit(view,data)
  }
  shape(action,['lessonId','kind','task','result','day','mode','independent'])
  requireValue(kind==='answer'&&date(day)&&typeof independent==='boolean'&&
    ['correct','retry'].includes(result)&&l.slots.includes(task),'作答信息不符')
  const missed=data.mistakes.findIndex(x=>x.lessonId===lessonId&&x.task===task)
  const r=data.records[l.i],right=result==='correct'
  const skill=l.slots.indexOf(task)<l.checkCount?'read':'write'
  const correction=r?.repair===task
  const firstTry=independent&&missed<0&&!correction&&mode!=='mistake'
  let fresh=firstTry
  for(const p of l.points.values()){
   if(!p[skill]?.includes(task))continue
   const event={lessonId,pointId:p.id,edition:p.edition,skill,task,day,result}
   const ref=verifyEvent(event,data.records.length)
   const known=data.evidence.some(e=>verifyEvent(e,data.records.length)===ref)
   if(known)fresh=false
   if(!known&&firstTry)data.evidence.push(event)
  }
  if(mode==='learn'){
   const cursor=data.step-l.stepCount
   requireValue(active&&index(cursor,l.checkCount+1)&&l.slots[cursor]===task,'请按当前步骤作答')
   if(right&&task!=='p1')data.step++
   if(right&&task==='p1'){
    const record={lessonId,points:[...l.points.values()].map(p=>({id:p.id,edition:p.edition})),round:0,attempted:[]}
    if(fresh)advanceReview(record,day)
    else record.repair=null
    data.records.push(record)
    data.active=catalogue[data.records.length]?.lessonId??null
    data.step=0
   }
  }else if(mode==='mistake'){
   requireValue(missed>=0,'没有这道错题')
   // The active lesson has no record.attempted yet. Its unresolved
   // mistake is the only durable marker for a hinted or unscored miss.
   if(right&&independent&&!active)data.mistakes.splice(missed,1)
   if(right&&correction)r.repair=null
  }else{
   const scheduled=mode==='due'&&['d1','d4','d11'].includes(task)
   const extra=mode==='extra'&&l.variants.includes(task)
   requireValue(r&&(scheduled||extra),'复习类别不符')
   if(correction){
    if(right)r.repair=null
   }else{
    if(scheduled){
     requireValue(r.repair===undefined&&r.round<3&&r.dueDate<=day&&task===['d1','d4','d11'][r.round],'尚未到期或轮次不符')
    }else{
     requireValue(r.repair===null&&l.variants.find(x=>!r.attempted.includes(x))===task,'没有这道未见变式')
     r.attempted.push(task)
    }
    // Scheduled questions recur in a repaired calendar, but a replay never
    // creates a second independent observation of the original task.
    if(right&&(scheduled?independent:fresh)){
     r.round=scheduled?r.round+1:0
     advanceReview(r,day)
    }else{
     r.round=0
     r.repair=right?null:task
     delete r.dueDate
    }
   }
  }
  if(!right&&missed<0)data.mistakes.push({lessonId,task})
  return commit(view,data)
 }
 async function observe(view,event){
  const data=copy(get(view).data)
  const {lessonId,pointId,skill,task,day,result}=event
  const point=lesson(lessonId).points.get(pointId)
  requireValue(point,'知识点不符')
  const e={lessonId,pointId,edition:point.edition,skill,task,day,result}
  if(skill==='listen'){
   requireValue(event.audio==='licensed-reviewed'&&event.hidden===true&&event.finished===true,'非独立真人盲听')
  }
  if(skill==='speak'){
   requireValue(event.consent===true&&event.recorded===true&&event.replayed===true,'未录音回听')
   e.rubric=copy(event.rubric??[])
  }
  requireValue(event.independent===true&&event.fresh===true,'非独立新题')
  const ref=verifyEvent(e,data.records.length)
  requireValue(data.evidence.every(x=>verifyEvent(x,data.records.length)!==ref),'同一任务不能重复计证')
  data.evidence.push(e)
  return commit(view,data)
 }
 function report(view,lessonId,pointId){
  const {data}=get(view),l=lesson(lessonId),point=l.points.get(pointId)
  requireValue(point,'知识点不符')
  const prior=data.records[l.i]?.points.find(p=>p.id===pointId)
  const history=data.evidence.filter(e=>e.lessonId===lessonId&&e.pointId===pointId)
  const result={reconfirm:false,dimensions:{}}
  for(const skill of dimensions){
   const series=history.filter(e=>e.skill===skill)
   const active=series.filter(e=>e.edition===point.edition)
   const recent=active.at(-1)
   const changed=series.some(e=>e.edition<point.edition)||
    (skill==='write'&&prior&&prior.edition<point.edition)
   const reconfirm=Boolean(changed&&!active.some(e=>e.result==='correct'||e.result==='self'))
   if(reconfirm)result.reconfirm=true
   result.dimensions[skill]=recent?
    {reconfirm,status:recent.result==='self'?'本地自评':recent.result==='correct'?'独立答对':'待纠正',count:active.length,last:copy(recent)}:
    {reconfirm,status:reconfirm?'待复认':skill==='write'&&prior&&l.i<legacyLength?
     '旧版书面轨迹':'未测',count:0}
  }
  return result
 }
 return Object.freeze({open,backup,backupParts,inspect,inspectParts,confirm,rollback,project,saveLegacy,saveNative,observe,report})
}
