// The build pins the exact search projection. Only a matching schema-2
// packet can supply a classroom. A packet URL must come from a verified catalogue.
function createCurriculumPackets(manifestSha,request=fetchStage,mode='legacy'){
 function requirePacket(ok){
  if(!ok)throw Error('课程包与本页版本不符，请刷新后重试。')
 }
 const digest=s=>typeof s==='string'&&s.length===64&&/^[a-f0-9]{64}$/.test(s)
 const archived=mode==='content-addressed'
 requirePacket(archived||mode==='legacy')
 const archivePath=(name,sha)=>'./curriculum-assets/'+name+'.'+sha+'.json'
 const packetPath=(code,sha)=>archived?archivePath(code,sha):'./stages/'+code+'.json?v='+sha.slice(0,16)
 function archiveUrl(name,sha){
  requirePacket(digest(sha)&&(name==='manifest'||name==='stage-1'))
  const page=globalThis.location
  requirePacket(page&&(page.protocol==='https:'||page.protocol==='http:'))
  const base=new URL('./',page.href)
  const path=archivePath(name,sha)
  const asset=new URL(path,base)
  requirePacket(asset.origin===page.origin&&!asset.username&&!asset.password&&
   !asset.search&&!asset.hash&&asset.href===base.href+path.slice(2))
  return asset.href
 }
 const text=s=>typeof s==='string'&&s.trim().length>0
 const ko=s=>text(s)&&/^[가-힣0-9]+(?:[.?,]? [가-힣0-9]+)*[.?]?$/u.test(s)&&/[가-힣]/u.test(s)
 async function receive(url,sha,bytes){
  const data=await request(url)
  if(bytes!==undefined)requirePacket(data.byteLength===bytes)
  const digest=await crypto.subtle.digest('SHA-256',data)
  requirePacket(Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')===sha)
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data))
 }
 const verified=new WeakSet()
 function seal(data){
  for(const list of [data.stages,data.index]){
   list.forEach(Object.freeze)
   Object.freeze(list)
  }
  verified.add(data)
  return Object.freeze(data)
 }
 const STAGE1_UNITS=[
  {code:'u1-01',title:'韩语句子骨架与词典形解码',first:117,last:121},
  {code:'u1-02',title:'日常礼貌体 해요체 全推导',first:122,last:126},
  {code:'u1-03',title:'正式体 하십시오체、语体切换与场景 1',first:127,last:131},
  {code:'u1-04',title:'话题助词 은/는 与主格助词 이/가 深挖',first:132,last:136},
  {code:'u1-05',title:'地点方位、에 vs 에서、指示词与场景 2',first:137,last:142},
  {code:'u1-06',title:'否定表达全系统：안 / -지 않다 / 못 与否定呼应',first:143,last:147},
  {code:'u1-07',title:'两套数词深化、量词、时间、日期、金钱与场景 3',first:148,last:155},
  {code:'u1-08',title:'连接/对象/工具/比较助词、场景 4 与中程流利度桥',first:156,last:162},
  {code:'u1-09',title:'过去时、进行态、场景 5 与周末日记',first:163,last:167},
  {code:'u1-10',title:'将来计划、能力可能、愿望目的与场景 6',first:168,last:173},
  {code:'u1-11',title:'核心连接词尾与条件选择',first:174,last:179},
  {code:'u1-12',title:'礼貌请求、主语敬语与场景 7–9',first:180,last:187},
  {code:'u1-13',title:'高频不规则活用与购物、电话场景',first:188,last:194},
  {code:'u1-14',title:'语法诊所与读听流利度桥',first:195,last:200},
  {code:'u1-15',title:'TOPIK I · 1 级题型与结业试练',first:201,last:206}
 ]
 async function catalog(){
  const url=archived?archiveUrl('manifest',manifestSha):'./curriculum/manifest.json'
  const data=await receive(url,manifestSha)
  requirePacket(data.schema===1&&Array.isArray(data.stages)&&Array.isArray(data.index))
  if(!data.stages.length){
   requirePacket(!data.index.length)
   return seal(data)
  }
  const [entry]=data.stages
  const unitEnd=STAGE1_UNITS.findIndex(u=>u.last===entry.last)
  const activeUnits=unitEnd>=0?STAGE1_UNITS.slice(0,unitEnd+1):[]
  requirePacket(data.stages.length===1&&entry.stage===1&&entry.code==='stage-1'&&
   entry.first===117&&activeUnits.length>0&&entry.count===entry.last-entry.first+1&&
   entry.units===activeUnits.length&&text(entry.title))
  requirePacket(digest(entry.sha)&&Number.isSafeInteger(entry.bytes)&&entry.bytes>0&&
   entry.url===packetPath(entry.code,entry.sha))
  const ids=new Set()
  requirePacket(data.index.length===entry.count)
  for(const [i,row]of data.index.entries()){
   const no=entry.first+i
   const expectedUnit=activeUnits.find(u=>no>=u.first&&no<=u.last)
   requirePacket(row.no===no&&row.stage===entry.stage&&expectedUnit&&row.unit===expectedUnit.code&&
    row.kind==='core'&&text(row.title)&&text(row.lessonId)&&!ids.has(row.lessonId))
   ids.add(row.lessonId)
  }
  return seal(data)
 }

 // A crossroad is a practice aid, not another scored check. Only accept a
 // fixed geometry (start facing up) and three possible exits. Media paths
 // come from clipPath(script), never from authored URLs or inline HTML.
 function routeMap(r){
  requirePacket(r?.source==='tts'&&r.evidence===false&&Array.isArray(r.grid)&&r.grid.length===3&&
   r.grid.every(row=>Array.isArray(row)&&row.length===3)&&Array.isArray(r.prompts)&&r.prompts.length===3)
  const cells=r.grid.flat()
  requirePacket([0,2,6,8].every(i=>cells[i]==='—')&&cells[4]==='사거리 十字路口'&&cells[7]==='역 车站 ↑')
  const exits=[cells[3],cells[1],cells[5]]
  requirePacket(exits.every(v=>text(v)&&/^[가-힣]+ \p{Script=Han}+$/u.test(v)))
  const destinations=new Set(exits.map(label=>label.split(' ')[0]))
  requirePacket(destinations.size===3&&!destinations.has('역')&&!destinations.has('사거리'))
  const scripts=new Set()
  const prompts=r.prompts.map(p=>{
   requirePacket(ko(p?.script)&&text(p.explanation)&&destinations.delete(p.destination))
   const key=p.script.replace(/[^가-힣]/gu,'')
   requirePacket(!scripts.has(key))
   scripts.add(key)
   return {script:p.script,destination:p.destination,explanation:p.explanation}
  })
  return {grid:r.grid.map(row=>row.slice()),prompts,source:'tts',evidence:false}
 }

 // Original synthetic dialogues only. No external URLs, audio snippets,
 // HTML, raw keys or claims of evidence enter the projected classroom.
 function scenarioAudio(r,anchor){
  const only=(v,keys)=>v!==null&&typeof v==='object'&&
   Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k))
  const plain=(v,max)=>text(v)&&v===v.trim().normalize('NFC')&&v.length<=max&&!/[<>&\p{Cc}\p{Cf}]/u.test(v)
  const chinese=(v,max)=>plain(v,max)&&/\p{Script=Han}/u.test(v)&&!/[가-힣ㄱ-ㆎ]/u.test(v)
  const key=v=>v.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
  requirePacket(only(r,['source','evidence','items'])&&r.source==='tts'&&r.evidence===false&&
   Array.isArray(r.items)&&r.items.length===2)
  const ids=new Set(),scripts=new Set()
  const items=r.items.map(t=>{
   requirePacket(only(t,['id','prompt','script','translation','choices','correctIndex','backStep'])&&
    /^[a-z][a-z0-9-]{2,23}$/.test(t.id)&&!ids.has(t.id)&&anchor(t.backStep)&&
    chinese(t.prompt,160)&&ko(t.script)&&plain(t.script,650)&&
    !scripts.has(key(t.script))&&chinese(t.translation,850)&&
    Array.isArray(t.choices)&&t.choices.length>=2&&t.choices.length<=4&&
    Number.isInteger(t.correctIndex)&&t.correctIndex>=0&&t.correctIndex<t.choices.length)
   ids.add(t.id)
   scripts.add(key(t.script))
   const labels=new Set()
   const choices=t.choices.map(o=>{
    requirePacket((only(o,['label','feedback'])||(only(o,['label','feedback','backStep'])&&anchor(o.backStep)))&&
     chinese(o.label,70)&&plain(o.feedback,260)&&
     !labels.has(key(o.label))&&!key(t.prompt).includes(key(o.label)))
    labels.add(key(o.label))
    return {label:o.label,feedback:o.feedback,...(o.backStep?{backStep:o.backStep}:{})}
   })
   return {id:t.id,prompt:t.prompt,script:t.script,translation:t.translation,choices,correctIndex:t.correctIndex,backStep:t.backStep}
  })
  return {source:'tts',evidence:false,items}
 }


 // A paired reading/retelling scaffold can only reference the exact listening
 // scripts in this lesson; it cannot independently publish their answers.
 function retellPlan(r,l){
  const only=(v,names)=>v&&typeof v==='object'&&!Array.isArray(v)&&
   Object.keys(v).length===names.length&&names.every(k=>Object.hasOwn(v,k))
  const id=s=>typeof s==='string'&&/^[a-z][a-z0-9-]{2,31}$/.test(s)
  const plain=(v,max)=>text(v)&&v===v.trim().normalize('NFC')&&v.length<=max&&!/[<>&\p{Cc}\p{Cf}]/u.test(v)
  requirePacket(l.lessonNo===199&&l.lessonId==='l1-fluency-extensive-reading'&&
   only(r,['version','id','title','officialEvidence','clips','flow','checks'])&&r.version===1&&r.officialEvidence===false&&
   id(r.id)&&plain(r.title,90)&&Array.isArray(r.flow)&&r.flow.length===3&&r.flow.every(v=>plain(v,205))&&
   Array.isArray(r.clips)&&r.clips.length===2&&JSON.stringify(r.clips)===JSON.stringify(l.audioPractice?.items)&&
   Array.isArray(r.checks)&&r.checks.length===2)
  const seen=new Set()
  const checks=r.checks.map(set=>{
   requirePacket(only(set,['clipId','items'])&&r.clips.some(clip=>clip.id===set.clipId)&&!seen.has(set.clipId)&&
    Array.isArray(set.items)&&set.items.length===3)
   seen.add(set.clipId)
   const itemIds=new Set()
   return {clipId:set.clipId,items:set.items.map(item=>{
    requirePacket(only(item,['id','question','fact'])&&id(item.id)&&!itemIds.has(item.id)&&
     plain(item.question,105)&&plain(item.fact,145)&&item.question!==item.fact)
    itemIds.add(item.id)
    return {id:item.id,question:item.question,fact:item.fact}
   })}
  })
  return {title:r.title,flow:r.flow.slice(),checks}
 }

 // Optional personal writing has its own projection, distinct from marked
 // exercises. No authored grade, unlocking rule, HTML or URLs enter this path.
 function workbook(w){
  const only=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&
   Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k))
  const plain=(v,max)=>text(v)&&v===v.trim().normalize('NFC')&&v.length<=max&&!/[<>&\p{Cc}\p{Cf}]/u.test(v)
  const label=(v,max)=>plain(v,max)&&/\p{Script=Han}/u.test(v)
  const list=(a,min,max,limit)=>Array.isArray(a)&&a.length>=min&&a.length<=max&&
   new Set(a).size===a.length&&a.every(v=>label(v,limit))
  const sample=o=>only(o,['text','note'])&&text(o.text)&&o.text===o.text.trim().normalize('NFC')&&
   o.text.length<=480&&/^[가-힣0-9 .,?!\n]+$/u.test(o.text)&&/[가-힣]/u.test(o.text)&&label(o.note,600)
  requirePacket(only(w,['version','id','title','prompt','targetLength','plan','criteria','initialDraft','example','revisionNotes','officialEvidence'])&&
   /^[a-z][a-z0-9-]{2,63}$/u.test(w.id)&&w.version===1&&w.officialEvidence===false&&label(w.title,96)&&label(w.prompt,500)&&
   only(w.targetLength,['min','max','unit'])&&w.targetLength.unit==='hangul-syllables'&&
   Number.isSafeInteger(w.targetLength.min)&&Number.isSafeInteger(w.targetLength.max)&&
   w.targetLength.min>0&&w.targetLength.max>w.targetLength.min&&w.targetLength.max<=300&&
   list(w.plan,2,8,240)&&list(w.revisionNotes,1,8,400)&&
   Array.isArray(w.criteria)&&w.criteria.length>=3&&w.criteria.length<=8&&
   sample(w.initialDraft)&&sample(w.example)&&w.example.text!==w.initialDraft.text)
  const ids=new Set()
  const criteria=w.criteria.map(c=>{
   requirePacket(only(c,['id','question','howToFix'])&&/^[a-z][a-z0-9-]{1,63}$/u.test(c.id)&&
    !ids.has(c.id)&&label(c.question,180)&&label(c.howToFix,400))
   ids.add(c.id)
   return {id:c.id,question:c.question,howToFix:c.howToFix}
  })
  const count=(w.example.text.match(/[가-힣]/gu)||[]).length
  requirePacket(count>=w.targetLength.min&&count<=w.targetLength.max)
  return {version:1,id:w.id,title:w.title,prompt:w.prompt,targetLength:{...w.targetLength},
   plan:[...w.plan],criteria,initialDraft:{...w.initialDraft},example:{...w.example},
   revisionNotes:[...w.revisionNotes],officialEvidence:false}
 }

 // Explicit projection: neither raw HTML nor alternate exercises supplied by
 // the packet may override the reviewed steps and diagnostics. Keep review
 // and repair slots off the classroom screen until their own prompt.
 function morphologyGrid(w,anchor){
  const names=['present','past','condition','prediction']
  const only=(v,fields)=>v&&typeof v==='object'&&Object.keys(v).length===fields.length&&fields.every(k=>Object.hasOwn(v,k))
  const plain=(v,max)=>text(v)&&v===v.trim().normalize('NFC')&&v.length<=max&&!/[<>&\p{Cc}\p{Cf}]/u.test(v)
  const isolate=v=>v.replace(/[^가-힣]/gu,'')
  requirePacket(only(w,['version','kind','title','officialEvidence','instructions','columns','rows'])&&w.version===1&&
   w.kind==='morphology-grid'&&w.officialEvidence===false&&plain(w.title,65)&&plain(w.instructions,270)&&
   Array.isArray(w.columns)&&w.columns.length===names.length&&Array.isArray(w.rows)&&w.rows.length===10)
  const ids=new Set(),models=new Set(),visible=[w.title,w.instructions]
  const columns=w.columns.map((c,i)=>{
   requirePacket(only(c,['id','label'])&&names[i]===c.id&&plain(c.label,74))
   visible.push(c.label)
   return {id:c.id,label:c.label}
  })
  const rows=w.rows.map(r=>{
   requirePacket(only(r,['id','lemma','meaning','context','backStep','cells'])&&
    /^[a-z][a-z0-9-]{2,24}$/.test(r.id)&&!ids.has(r.id)&&/^[가-힣]+다$/u.test(r.lemma)&&
    plain(r.meaning,65)&&plain(r.context,170)&&anchor(r.backStep)&&Array.isArray(r.cells)&&r.cells.length===4)
   ids.add(r.id)
   visible.push(r.lemma,r.meaning,r.context)
   const cells=r.cells.map((c,i)=>{
    requirePacket(only(c,['columnId','answer','why','backStep'])&&names[i]===c.columnId&&
     (i===3?/^[가-힣]+ 거예요$/u:i===2?/^[가-힣]+면$/u:/^[가-힣]+요$/u).test(c.answer)&&
     c.answer.length<=35&&!models.has(c.answer)&&plain(c.why,190)&&anchor(c.backStep))
    models.add(c.answer)
    return {columnId:c.columnId,answer:c.answer,why:c.why,backStep:c.backStep}
   })
   return {id:r.id,lemma:r.lemma,meaning:r.meaning,context:r.context,backStep:r.backStep,cells}
  })
  for(const model of models)requirePacket(!visible.some(v=>isolate(v).includes(isolate(model))))
  for(const r of rows)for(const c of r.cells)for(const model of models){
   if(model!==c.answer)requirePacket(!isolate(c.why).includes(isolate(model)))
  }
  return {version:1,kind:'morphology-grid',title:w.title,officialEvidence:false,instructions:w.instructions,columns,rows}
 }

 function classroom(l,row,seen){
  requirePacket(l.lessonNo===row.no&&l.lessonId===row.lessonId&&l.unitId===row.unit&&
   l.stage==='topik1-1'&&l.title===row.title&&l.focus===row.pattern&&text(l.goal)&&
   Number.isInteger(l.edition)&&l.edition>0&&Array.isArray(l.steps)&&l.steps.length&&
   Array.isArray(l.checks)&&l.checks.length>=2&&l.checks.length<=4)
  const target=t=>{
   if(t.targetId!==undefined)requirePacket(text(t.targetId)&&!t.targetId.includes(':'))
   return t.targetId??t.id
  }
  const anchor=n=>Number.isInteger(n)&&n>=1&&n<=l.steps.length
  const examples=l.steps.map((s,i)=>{
   requirePacket(s.stepNo===i+1&&ko(s.display)&&text(s.gloss)&&text(s.body)&&text(s.title)&&
    s.audio?.text===s.display&&s.audio.evidence===false&&s.audio.blind===false&&s.audio.clipId===null&&
    ['1.0','0.8'].every(v=>s.audio.speed?.includes(v)))
   const d=s.diagram
   if(d!==null)requirePacket(Array.isArray(d)&&['parts','stack','flow','matrix','tree','timeline','register'].includes(d[0])&&
    text(d[1])&&d.length>=4&&d.slice(2).every(r=>Array.isArray(r)&&r.length===3&&r.every(text)))
   return {ko:s.display,zh:s.gloss,title:s.title,note:s.body,diagram:d}
  })
  // Whitelist the reviewed prose; raw HTML, answer keys and arbitrary
  // renderer properties from the packet must not enter disclosure drawers.
  const {deepDive=[],traps=[]}=l.layers??{}
  requirePacket(Array.isArray(deepDive)&&Array.isArray(traps))
  const entry=d=>{
   requirePacket(text(d?.title)&&text(d.body)&&(d.backStep===undefined||anchor(d.backStep)))
   return {title:d.title,body:d.body,...(d.backStep?{backStep:d.backStep}:{})}
  }
  const trapIds=new Set()
  const items=traps.map(t=>{
   const id=t.id??t.trapId
   requirePacket(text(id)&&/^[a-z][a-z0-9-]*$/.test(id)&&!trapIds.has(id)&&
    (t.trapId===undefined||t.trapId===id)&&(t.counterExample===undefined||text(t.counterExample)))
   trapIds.add(id)
   return {id,...entry(t),...(t.counterExample?{counterExample:t.counterExample}:{})}
  })
  const trapFor=t=>{
   if(!items.length&&t.trapId===undefined)return 'l1'
   requirePacket(trapIds.has(t.trapId))
   return t.trapId
  }
  const exercises=l.checks.map((c,i)=>{
   // Never downgrade a blind listening exercise into a text-only choice.
   requirePacket(c.id==='c'+(i+1)&&text(c.prompt)&&['read','grammar','spacing','register'].includes(c.skill)&&
    c.audio===null&&anchor(c.backStep)&&c.choices?.length===3&&c.choices.filter(v=>v.correct===true).length===1&&
    new Set(c.choices.map(v=>v.text.trim())).size===3)
   const options=c.choices.map(v=>{
    requirePacket(typeof v.correct==='boolean'&&text(v.text)&&text(v.why)&&anchor(v.backStep))
    return {label:v.text,why:v.why,backStep:v.backStep}
   })
   return {id:c.id,targetId:target(c),prompt:c.prompt,kind:'choice',tier:'recall',
    skill:'read',options,correctIndex:c.choices.findIndex(v=>v.correct),trapId:trapFor(c)}
  })
  requirePacket(l.revisit?.length===3&&l.repairVariants?.length>=2)
  for(const [i,t]of [l.production,...l.revisit,...l.repairVariants].entries()){
   requirePacket(t.id===(['p1','d1','d4','d11'][i]??'v'+(i-3))&&t.skill==='write'&&t.inputMode==='ime'&&
    anchor(t.backStep)&&['sentence','pair','sort','label','dialogue'].includes(t.format)&&
    text(t.acceptableNotes)&&Array.isArray(t.rubric)&&t.rubric.length&&t.rubric.every(text)&&
    text(t.prompt)&&text(t.hint)&&text(t.modelWhy)&&Array.isArray(t.accepted)&&t.accepted.length&&t.accepted.every(ko))
   const keys=t.accepted.map(a=>a.normalize('NFC').replace(/[^가-힣]/gu,''))
   requirePacket(keys.every(k=>!seen.has(k)))
   keys.forEach(k=>seen.add(k))
  }
  // Preserve distinct authored targets. In the original schema, unassigned
  // writing slots share p1's target but never its task ID or exposure record.
  const composeMissCue=p=>{
   if(p.missCue===undefined)return {}
   requirePacket(text(p.missCue)&&p.missCue===p.missCue.trim()&&p.missCue.length<=160&&
    /\p{Script=Han}/u.test(p.missCue)&&!/[<>&가-힣ㄱ-ㆎ\p{Cc}\p{Cf}]/u.test(p.missCue))
   return {missCue:p.missCue}
  }
  const compose=(p,tier)=>({id:p.id,targetId:p.targetId===undefined?target(l.production):target(p),kind:'compose',tier,allowHintBeforeFirst:false,
   skill:p.skill,prompt:p.prompt,accepted:p.accepted,hints:[p.hint],explanation:p.modelWhy,
   backStep:p.backStep,format:p.format,rubric:p.rubric,acceptableNotes:p.acceptableNotes,
   ...composeMissCue(p),checkSpacing:true,checkPunctuation:true,trapId:trapFor(p)})
  exercises.push(compose(l.production,'transfer'))
  // An explicitly authored classroom recall changes the card copy only.
  // Keep the original tier used by hint gating and the evidence engine.
  if(l.production.tier==='recall')exercises.at(-1).presentationTier='recall'
  // Scene labels and ledger links are metadata, not additional hints.
  const p1=target(l.production)
  const scene=t=>{
   if(t.modality===undefined)return {}
   requirePacket(text(t.modality)&&/^[a-z][a-z0-9-]{0,63}$/.test(t.modality))
   return {modality:t.modality}
  }
  Object.assign(exercises.at(-1),scene(l.production))
  const revisit=l.revisit.map(t=>({...compose(t,'spaced'),...scene(t),
   allowHintBeforeFirst:t.tier==='spaced'&&t.allowHintBeforeFirst===true}))
  const repairVariants=l.repairVariants.map(t=>{
   const row={...compose(t,'transfer'),...scene(t)}
   if(t.use!==undefined){
    requirePacket(text(l.production.targetId)&&text(t.targetId)&&
     t.use===(t.targetId===p1?'same-target-repair':'independent-challenge'))
    row.use=t.use
    if(t.changeType!==undefined){
     requirePacket(['condition','context','none','speaker_only','lexical','mechanical'].includes(t.changeType))
     row.changeType=t.changeType
    }
   }
   return row
  })
  if(l.vocabLedger!==undefined){
   requirePacket(Array.isArray(l.vocabLedger))
   for(const v of l.vocabLedger)if(v.needsExposure===true){
    const row=repairVariants.find(q=>q.id===v.firstRequired)
    requirePacket(v.role==='productive'&&row?.use)
    row.needsExposure=true
   }
  }
  requirePacket(Array.isArray(l.vocabNew)&&l.vocabNew.length&&l.faq?.length&&text(l.l1Trap)&&text(l.compareJa?.text))
  const vocabNew=l.vocabNew.map(v=>{
   requirePacket(ko(v.ko)&&text(v.zh))
   return {word:v.ko,meaning:[v.pos,v.zh,v.reading].filter(Boolean).join(' · '),role:v.role}
  })
  const reference=l.faq.map(f=>{
   requirePacket(text(f.q)&&text(f.a))
   return {kind:'faq',title:f.q,body:f.a}
  })
  reference.push({kind:'topik',body:l.examMapping.itemTypes.join('、')})
  return {...row,edition:l.edition,summary:l.goal,core:{examples},
   layers:{...(deepDive.length?{deepDive:deepDive.map(entry)}:{}),
    ...(items.length?{trapIntro:l.l1Trap,traps:items}:{traps:[{id:'l1',body:l.l1Trap}]}),reference,
    jaNote:[l.compareJa.text,...l.compareJa.examples.map(p=>p.join(' / '))].join(' ')},
   ...(l.readinessTrial===undefined?{}:{readinessTrial:HangulReadiness.project(l.readinessTrial,l,requirePacket)}),
   ...(l.capstoneWriting===undefined?{}:{capstoneWriting:HangulCapstone.projectWriting(l.capstoneWriting,l,requirePacket)}),
   ...(l.capstoneSpeaking===undefined?{}:{capstoneSpeaking:HangulCapstone.projectSpeaking(l.capstoneSpeaking,l,requirePacket)}),
   ...(l.writingPractice===undefined?{}:{writingPractice:workbook(l.writingPractice)}),
   ...(l.routePractice===undefined?{}:{routePractice:routeMap(l.routePractice)}),
   ...(l.readingPractice===undefined?{}:{readingPractice:projectNoticePractice(l.readingPractice,l,requirePacket)}),
   ...(l.audioPractice===undefined?{}:{audioPractice:scenarioAudio(l.audioPractice,anchor)}),
   ...(l.extensivePractice===undefined?{}:{extensivePractice:retellPlan(l.extensivePractice,l)}),
   ...(l.repairPractice===undefined?{}:{repairPractice:projectRepairPractice(l.repairPractice,l,requirePacket)}),
   ...(l.morphologyPractice===undefined?{}:{morphologyPractice:morphologyGrid(l.morphologyPractice,anchor)}),
   ...(l.assessmentPractice===undefined?{}:{assessmentPractice:projectAssessmentPractice(l.assessmentPractice,l,requirePacket)}),
   ...(l.longListeningPractice===undefined?{}:{longListeningPractice:projectLongListeningPractice(l.longListeningPractice,l,requirePacket)}),
   vocabNew,exercises,revisit,repairVariants}
 }
 async function stage(manifest,n){
  requirePacket(verified.has(manifest))
  const meta=manifest.stages.find(m=>m.stage===n)
  if(!meta)throw Error('这一阶段尚未开放。')
  const url=archived?archiveUrl(meta.code,meta.sha):meta.url
  const p=await receive(url,meta.sha,meta.bytes)
  requirePacket(p.schema===2&&p.stage===meta.code&&p.first===meta.first&&p.last===meta.last&&
   Array.isArray(p.lessons)&&p.lessons.length===meta.count)
  const seen=new Set()
  const lessons=p.lessons.map((l,i)=>classroom(l,manifest.index[i],seen))
  const units=STAGE1_UNITS.slice(0,meta.units).map(({code,title})=>({code,title}))
  return {...meta,units,lessons}
 }
 return Object.freeze({catalog,stage})
}
