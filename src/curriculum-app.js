// Interactive Stage 1-6 (Lessons 117-666) Classroom & Progress Hub
// Loads only approved, integrity-checked schema-2 stage packets.
// Keeps index.html lightweight and preserves 100% of v1 116-lesson & Stage 0 Spiral data.
;(function(root){
 const STORAGE_KEY='hangul-step.curriculum.v1'
 const STAGE_META=[
  {stage:1,code:'stage-1',badge:'TOPIK I · 1 级',title:'阶段 1 · 基础生活交际',first:117,last:206,desc:'寒暄、自我介绍、地点方位、点餐购物、两套数词、时间日程与高频动词骨架'},
  {stage:2,code:'stage-2',badge:'TOPIK I · 2 级',title:'阶段 2 · 独立安排生活',first:207,last:302,desc:'7 大不规则活用全通关、连接词尾、间接引语入门、请求建议与 TOPIK I 模考'},
  {stage:3,code:'stage-3',badge:'TOPIK II · 3 级',title:'阶段 3 · 复述、转述与中级连接',first:303,last:402,desc:'完整间接引语与缩略、被动使动、推测定语、实用说明文与 TOPIK 51–52 写作起步'},
  {stage:4,code:'stage-4',badge:'TOPIK II · 4 级',title:'阶段 4 · 读图说明与社会议题',first:403,last:498,desc:'正式书面语、高频近义辨析诊所、新闻广播精听、53 题图表作文与 54 题起承转合'},
  {stage:5,code:'stage-5',badge:'TOPIK II · 5 级',title:'阶段 5 · 新闻评述与深度议论',first:499,last:590,desc:'高级书面连接与语气、社评立论与反驳、汉字词构词矩阵、600–700 字大作文与口语 6 维'},
  {stage:6,code:'stage-6',badge:'TOPIK II · 6 级',title:'阶段 6 · 学术综合与母语级语感',first:591,last:666,desc:'高阶文体转换、典故惯用语、学术论文与演讲、全真 PBT/iBT 模考与综合结业'}
 ]
 const KIND_LABELS={
  core:'核心主线',
  clinic:'易混诊所',
  writing:'写作工坊',
  speaking:'口语自查',
  mock:'真题模考',
  capstone:'阶段结业'
 }

 const stageCache=new Map()
 let manifestCache=null

 function esc(s){
  return String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch])
 }
 function markKo(text){
  return esc(text).replace(/[가-힣ㄱ-ㅣ]+/g,s=>'<span lang="ko">'+s+'</span>')
 }
 function normKo(s){
  return String(s??'').normalize('NFC').replace(/[.?!,~。？！，、\s]+/g,'').trim()
 }
 // A missing rule never silently waives a spelling requirement. Equally
 // valid orthographies are authored in accepted[], not inferred by stripping.
 function composeKey(raw,ex){
  let key=raw.normalize('NFC')
  if(ex.checkSpacing===false)key=key.replaceAll(' ','')
  if(ex.checkPunctuation===false)key=key.replace(/[.,?!。？！，、]/gu,'')
  return key
 }

 // Only name a format difference if ignoring that feature is enough to
 // match an accepted spelling. A text mismatch alone is not a diagnosis.
 function layoutFeedback(raw,ex,accepted){
  const matches=rules=>accepted.some(a=>composeKey(a,rules)===composeKey(raw,rules))
  if(!matches({checkSpacing:false,checkPunctuation:false}))return ''
  const spacing=ex.checkSpacing!==false&&matches({...ex,checkSpacing:false})
  const punctuation=ex.checkPunctuation!==false&&matches({...ex,checkPunctuation:false})
  if(spacing&&!punctuation)return '请核对空格的位置和个数，开头、末尾也算。'
  if(punctuation&&!spacing)return '请核对标点的种类和位置，全角和半角也要分清。'
  return '请对照题目核对空格和标点的位置。'
 }

 // The release checker also tests hints across lessons. Defend the current
 // prompt here, even for an older or incomplete classroom view model.
 function composeHints(ex){
  if(!Array.isArray(ex.hints))return []
  const letters=s=>String(s??'').normalize('NFC').replace(/[^가-힣]/gu,'')
  const keys=(ex.accepted?.length?ex.accepted:[ex.modelAnswer]).map(letters).filter(Boolean)
  return ex.hints.filter(h=>{
   if(typeof h!=='string'||!h.trim())return false
   const full=letters(h),plain=letters(h.replace(/\[[^\[\]\n]+\]|［[^［］\n]+］/gu,''))
   return !keys.some(k=>full.includes(k)||plain.includes(k))
  })
 }

 // The picture repeats the Chinese scene already in #117 p1. It adds no
 // spelling/role-order hint, lookup action, or independently graded step.
 function reverseScene117(lesson,ex){
  if(lesson.no!==117||lesson.lessonId!=='l1-sov-word-order'||lesson.edition!==1||
     ex.kind!=='compose'||ex.id!=='p1')return ''
  return `<svg class="cur-prompt-scene" width="270" height="112" viewBox="0 0 270 112" role="img" aria-label="左边是狮子，右边的鸭子正朝左看着狮子。">
  <rect width="270" height="112" rx="14" fill="#f3f6ef"/>
  <path d="M23 96h69m84 0h67" stroke="#6f827b" stroke-width="1.4" stroke-linecap="round"/>
  <g fill="#e9b56b" stroke="#473415" stroke-width="2.1" stroke-linejoin="round">
   <path d="M43 85c5-13 27-13 33 0l6 11H36Z"/>
   <path d="M59 23c8-3 13 1 16 5 7-1 12 4 12 11 5 4 6 10 2 16 4 6 3 12-3 16-1 7-7 10-14 9-5 5-10 5-15 2-6 4-13 3-17-3-7 0-12-5-12-11-6-5-6-12-2-17-3-6-1-13 5-16 0-6 6-10 12-9 5-5 10-6 16-3Z" fill="#a86131"/>
   <circle cx="43" cy="40" r="7"/><circle cx="71" cy="40" r="7"/>
   <ellipse cx="57" cy="58" rx="20" ry="19"/>
   <ellipse cx="57" cy="66" rx="12" ry="8" fill="#fff4dd" stroke="none"/>
   <path d="m53 62 4 3 4-3Z" fill="#473415"/><path d="M57 65v2m0 0q-4 5-8 1m8-1q4 5 8 1" fill="none"/>
   <circle cx="49" cy="55" r="1.1" fill="#473415"/><circle cx="65" cy="55" r="1.1" fill="#473415"/>
  </g>
  <g stroke="#473415" stroke-width="2.1" stroke-linejoin="round">
   <path d="M199 82v11m18-11v11m-18 0h-9m27 0h-9" fill="none" stroke-linecap="round"/>
   <path d="M192 65c-9-2-15-12-15-21 0-10 7-17 17-17s17 8 17 17c0 11-1 18 9 21 10 3 18-1 22-6-1 16-12 25-30 25-15 0-24-6-20-19Z" fill="#ffe79d"/>
   <path d="M179 45c-6 1-12 3-13 7 4 5 13 4 18 1" fill="#ea9c49"/>
   <path d="M207 70q9 10 22 1" fill="none" stroke-linecap="round"/>
   <circle cx="188" cy="42" r="1.4" fill="#473415"/>
  </g>
  <path d="M162 45Q134 38 101 48" fill="none" stroke="#295c50" stroke-width="2.5" stroke-dasharray="3 6" stroke-linecap="round"/>
  <path d="m109 40-9 8 11 2" fill="none" stroke="#295c50" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
 }

 function composeNote(ex){
  const space=ex.checkSpacing===false?'空格不计':'空格也检查'
  const punct=ex.checkPunctuation===false?'标点不计':'标点按题意书写'
  return space+'，'+punct+'。回车只用于确认输入，拼好后点「检查答案」。'
 }

 // Private scratchpad: a separate key keeps text and example exposure out
 // of scores, reviews and the existing curriculum history.
 function learnerWriting(ex,lessonId,active){
  const key='hangul-step.writing-note.v1.'+lessonId+'.'+ex.id
  const limit=3000
  let raw=null,readable=false,draft='',exampleSeen=false
  try{
   raw=localStorage.getItem(key)
   if(raw!==null){
    const v=JSON.parse(raw)
    if(v?.v!==1||typeof v.draft!=='string'||v.draft.length>limit||typeof v.exampleSeen!=='boolean')throw Error('draft')
    draft=v.draft
    exampleSeen=v.exampleSeen
   }
   readable=true
  }catch{}
  let savedDraft=draft,selfCheck=Boolean(draft.trim()),openExample=false,composing=false
  let notice=readable?'':'本机草稿无法读取。本页仍可写，旧记录不会被覆盖。'
  const checked=new Set()
  const {min,max}=ex.targetLength
  const canUse=host=>host.isConnected&&active()
  function persist(nextDraft){
   if(!readable)return false
   try{
    if(localStorage.getItem(key)!==raw)return false
    const next=nextDraft||exampleSeen?JSON.stringify({v:1,draft:nextDraft,exampleSeen}):null
    if(next===null)localStorage.removeItem(key)
    else localStorage.setItem(key,next)
    if(localStorage.getItem(key)!==next)return false
    raw=next
    savedDraft=nextDraft
    return true
   }catch{return false}
  }
  return host=>{
   composing=false
   host.innerHTML='<h2>'+markKo(ex.title)+' · 选练</h2><p class="prose">'+markKo(ex.prompt)+'</p>'+
    '<p class="tip" id="cur-workbook-local">自己检查，不判分、不解锁。草稿只在点击保存后留在这个浏览器，不上传、不随课程进度备份。离开前请先保存，不要填写私人信息。</p>'+
    '<div class="cur-workbook-plan"><h3>先想一想</h3><ol>'+ex.plan.map(s=>'<li>'+markKo(s)+'</li>').join('')+'</ol></div>'+
    '<div class="cur-writing"><label for="cur-workbook-text">我的韩语草稿</label>'+
    '<p id="cur-workbook-length">建议 '+min+'–'+max+' 个韩文字块；只计完整韩文字块，不计空格、数字和标点。<br>当前：<span data-workbook-count>0</span> 个。</p>'+
    '<textarea id="cur-workbook-text" class="cur-textarea" rows="6" lang="ko" maxlength="'+limit+'" aria-describedby="cur-workbook-local cur-workbook-length" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"></textarea>'+
    '<div class="line"><button type="button" class="primary" data-workbook-save>保存草稿并开始自查</button>'+
    '<button type="button" class="text" data-workbook-delete>删除草稿</button></div>'+
    '<p data-workbook-notice role="status"></p></div><div data-workbook-review></div>'
   const field=host.querySelector('textarea')
   const status=host.querySelector('[data-workbook-notice]')
   const review=host.querySelector('[data-workbook-review]')
   const save=host.querySelector('[data-workbook-save]')
   const remove=host.querySelector('[data-workbook-delete]')
   field.value=draft
   function count(){
    host.querySelector('[data-workbook-count]').textContent=(draft.normalize('NFC').match(/[가-힣]/gu)||[]).length
   }
   function showNotice(s){notice=s;status.textContent=s}
   function drawCheck(focus){
    review.replaceChildren()
    if(!selfCheck)return
    review.innerHTML='<h3 tabindex="-1" data-workbook-selfcheck>逐项自查</h3><p>自己判断；勾选只用于这次修改，不计成绩。</p>'+
     '<fieldset class="cur-workbook-criteria"><legend>我的草稿做到了吗？</legend>'+
     ex.criteria.map(c=>'<div><label><input type="checkbox" data-workbook-criterion="'+esc(c.id)+'"'+
      (checked.has(c.id)?' checked':'')+'> '+markKo(c.question)+'</label>'+
      '<p>'+markKo(c.howToFix)+'</p></div>').join('')+'</fieldset>'+
     '<button type="button" class="back" data-workbook-example aria-expanded="'+openExample+'" aria-controls="cur-workbook-example">'+
     (openExample?'收起讲评范例':'查看讲评范例'+(exampleSeen?'（已看过）':'（会记为已看）'))+'</button>'+
     '<section id="cur-workbook-example"'+(openExample?'':' hidden')+'></section>'
    review.querySelectorAll('[data-workbook-criterion]').forEach(input=>input.onchange=()=>{
     if(input.checked)checked.add(input.dataset.workbookCriterion)
     else checked.delete(input.dataset.workbookCriterion)
    })
    const toggle=review.querySelector('[data-workbook-example]')
    const sample=review.querySelector('#cur-workbook-example')
    if(openExample){
     const show=(heading,o)=>'<h4>'+heading+'</h4><p lang="ko" class="cur-workbook-sample">'+esc(o.text)+'</p><p>'+markKo(o.note)+'</p>'
     sample.innerHTML='<h3 tabindex="-1" data-workbook-opened>讲评范例 · 已看过</h3>'+
      '<p>这是修改示范，不是标准答案。看过就不再把后面的改写当成无范例帮助的第一次尝试。</p>'+
      show('第一稿',ex.initialDraft)+'<h4>怎样修改</h4><ol>'+
      ex.revisionNotes.map(s=>'<li>'+markKo(s)+'</li>').join('')+'</ol>'+show('改写示范',ex.example)
    }
    toggle.onclick=()=>{
     if(!canUse(host)||composing)return
     openExample=!openExample
     if(openExample&&!exampleSeen){
      exampleSeen=true
      // Do not save edits here: only the prior explicitly saved text.
      showNotice(persist(savedDraft)?'已在本机记为看过范例，不影响进度。':'已在本页标为看过，本机记录未更新。')
     }
     drawCheck(openExample?'[data-workbook-opened]':'[data-workbook-example]')
    }
    if(focus)review.querySelector(focus)?.focus()
   }
   const update=()=>{draft=field.value;count();remove.disabled=!draft&&!savedDraft}
   field.oninput=update
   field.addEventListener('compositionstart',()=>{composing=true})
   field.addEventListener('compositionend',()=>{composing=false;update()})
   save.onclick=()=>{
    if(!canUse(host)||composing)return
    update()
    if(!draft.trim()){
     showNotice('草稿还是空的。先写一点，再开始自查。')
     field.focus()
     return
    }
    const hadCheck=selfCheck
    selfCheck=true
    if(draft!==savedDraft)checked.clear()
    showNotice(persist(draft)?'已保存草稿，只留在这个浏览器。':'本机存储不可写或已被另一页更新。本页可以自查，原记录未覆盖。')
    drawCheck(hadCheck?null:'[data-workbook-selfcheck]')
   }
   remove.onclick=()=>{
    if(!canUse(host)||composing||(!draft&&!savedDraft))return
    if(!root.confirm('删除这项练习的草稿并重置自查？不会改变课程记录。'))return
    draft=''
    field.value=''
    selfCheck=false
    openExample=false
    checked.clear()
    showNotice(persist('')?'已删除草稿并重置自查。'+(exampleSeen?'保留已看范例标记。':''):'已清空本页，但无法更改本机存档。重新打开可能还会看到之前保存的草稿。')
    update()
    drawCheck()
    field.focus()
   }
   status.textContent=notice
   update()
   drawCheck()
  }
 }

 function emptyStore(){
  return {version:1,completed:{},srs:{},speakLogs:{},writingDrafts:{}}
 }
 const storageSnapshot=new WeakMap()
 function loadStore(){
  const st=emptyStore()
  try{
   const raw=localStorage.getItem(STORAGE_KEY)
   if(raw!==null){
    const parsed=JSON.parse(raw)
    const object=x=>x&&typeof x==='object'&&!Array.isArray(x)
    if(!object(parsed)||parsed.version!==1)return st
    for(const key of ['completed','srs','speakLogs','writingDrafts']){
     if(key in parsed&&!object(parsed[key]))return st
    }
    Object.assign(st,parsed)
   }
   storageSnapshot.set(st,raw)
  }catch{} // Unreadable data must not be replaced with an empty history.
  return st
 }
 function saveStore(st){
  try{
   if(storageSnapshot.has(st)&&localStorage.getItem(STORAGE_KEY)===storageSnapshot.get(st)){
    const raw=JSON.stringify(st)
    localStorage.setItem(STORAGE_KEY,raw)
    if(localStorage.getItem(STORAGE_KEY)===raw){
     storageSnapshot.set(st,raw)
     return
    }
   }
  }catch{}
  storageSnapshot.delete(st)
 }
 function stageForLesson(no){
  return STAGE_META.find(s=>no>=s.first&&no<=s.last)||null
 }

 // Use the router’s navigation token, not just the hash: A → B → A
 // must not let the first request repaint the page or replace newer data.
 async function fetchManifest(active){
  if(manifestCache)return manifestCache
  const data=await curriculumPackets.catalog()
  if(active())manifestCache=data
  return data
 }

 async function fetchStage(stageNo,active,lessonNo=null){
  const n=Number(stageNo)
  const manifest=await fetchManifest(active)
  if(!active())return
  if(!manifest.stages.some(m=>m.stage===n)||
   (lessonNo!==null&&!manifest.index.some(l=>l.stage===n&&l.no===lessonNo)))return null
  if(stageCache.has(n))return stageCache.get(n)
  const data=await curriculumPackets.stage(manifest,n)
  if(active())stageCache.set(n,data)
  return data
 }

 function copyKo(text,btn){
  try{
   if(typeof navigator!=='undefined'&&navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text)
    if(btn){const old=btn.textContent;btn.textContent='已复制';setTimeout(()=>{btn.textContent=old},1200)}
   }
  }catch{}
 }
 function playIfBundled(text,btn){
  try{
   if(typeof speak==='function'){
    speak(text,false,btn)
    return true
   }
  }catch{}
  return false
 }

 function clinicIndexByCode(code){
  if(typeof HangulRefClinics==='undefined')return -1
  return HangulRefClinics.REF_CLINICS.findIndex(c=>c.code===code)
 }

 function dueLessons(store,negationStage){
  const R=root.HangulRetrieval
  if(!R)return []
  const today=R.localDayFromNow(Date.now())
  const out=[]
  for(const [noStr,rec] of Object.entries(store.srs||{})){
   const no=Number(noStr)
   if(isNegationHoldRange(no)){
    try{
     const lesson=negationStage?.lessons.find(l=>l.no===no)
     if(!lesson||!rec?.retrieval)continue
     const practice=scopedNegationReview(R,lesson,createCurriculumPractice(R,lesson,imeText))
     const due=practice.displayDue(rec.retrieval,today)
     if(due)out.push({no,dueDate:due.date,title:lesson.title})
    }catch{} // Unverified or incompatible archived rows do not make a live tile.
    continue
   }
   const due=no===117
    ? earliestCurriculumDue(no,rec?.retrieval)
    : (no===136||no===173)&&rec?.retrieval?earliestCurriculumDue(no,rec.retrieval):rec
   if(due?.dueDate&&due.dueDate<=today){
    out.push({no,dueDate:due.dueDate,round:due.round||0,title:rec.title||('第 '+noStr+' 课')})
   }
  }
  return out.sort((a,b)=>a.no-b.no)
 }

 // A choice checks recognition, never production. Playback, speech and
 // workshop self-reports need their own evidence paths, not a synthetic pass.
 function writtenSkill(ex){
  if(ex.selfCheck||ex.audio||ex.audioGate||ex.skill==='listen'||ex.skill==='speak')return null
  if(ex.kind==='choice')return 'read'
  if(ex.kind==='compose'&&(!ex.skill||['write','spell','ime'].includes(ex.skill)))return ex.skill||'write'
  return null
 }

 function recordExercise(store,lesson,ex,st,correct){
  if(isWorkedRecognition(lesson,ex)){
   // Keep feedback in the classroom, without changing a new or stored row.
   st.independent=false
   return
  }
  const skill=writtenSkill(ex)
  if(!skill)return
  const R=root.HangulRetrieval
  const k=String(lesson.no)
  const old=store.srs[k]
  const state=old?.retrieval??R.createRetrievalState()
  const desc={lessonId:lesson.lessonId,pointId:ex.targetId||ex.id,skill,edition:ex.edition??lesson.edition??1}
  if(!state||state.schema!==R.RETRIEVAL_SCHEMA||!state.targets||Array.isArray(state.targets)||!Array.isArray(state.seenSubmissions))throw Error('无法读取复习记录')
  if(isNegationHoldRange(lesson.no)){
   const permitted=createFiveRowHold({lesson,R,practice:null}).classroom(state,{...ex,skill})
   if(permitted.mode!=='existing-score'){
    st.independent=false
    st.archivePractice=true
    return
   }
  }
  const key=R.targetKey(desc)
  const day=R.localDayFromNow(Date.now())
  const target=state.targets[key]
  // Replaying the lesson must not replace a scheduled production slot.
  if(lesson.revisit&&target&&R.isTargetDue(target,day)){
   st.independent=false
   return
  }
  const previous=target?.history||[]
  // A reload or a second click must not turn today's correction into a
  // first success. A different task on this target still gets its own audit.
  const first=previous.find(h=>h.day===day&&h.taskId===ex.id)
  const isCorrection=Boolean(first&&(first.assisted||first.category==='miss'))
  const assisted=ex.tier==='guided'||st.hintsUsed>0
  const changeType=ex.kind==='compose'&&ex.tier==='transfer'&&['context','condition'].includes(ex.changeType)?ex.changeType:'none'
  const event=R.recordAttempt(state,{
   ...desc,day,zone:Intl.DateTimeFormat().resolvedOptions().timeZone,taskId:ex.id,
   submissionId:JSON.stringify([key,ex.id,day,previous.length]),
   correct,assisted,isCorrection,answerShown:correct,changeType
  })
  const row=event.target.history.at(-1)
  row.mode=ex.kind==='choice'?'recognition':'production'
  if(ex.modality)row.modality=ex.modality
  if(row.mode==='recognition'&&['recall','retention'].includes(row.category))row.category='recognition'
  if(isCorrection||assisted||event.target.recheckPending)st.independent=false
  // Keep the single due date consumed by the existing hub, but never use
  // it to advance the other skills. No answer text is stored here.
  saveRetrieval(store,lesson,event.state)
 }

 function earliestCurriculumDue(no,retrieval){
  return curriculumActionableTargets(no,retrieval).map(([,t])=>t).filter(t=>t?.dueDate)
   .sort((a,b)=>a.dueDate.localeCompare(b.dueDate))[0]
 }

 function saveRetrieval(store,lesson,retrieval){
  // A worked recognition row still belongs to the stored archive/date
  // summary. Compute the live queue separately; do not rewrite old rows.
  const due=curriculumArchiveSummaryTargets(lesson.no,retrieval).map(([,t])=>t).filter(t=>t?.dueDate)
   .sort((a,b)=>a.dueDate.localeCompare(b.dueDate))[0]
  store.srs[lesson.no]={...store.srs[lesson.no],title:lesson.title,dueDate:due?.dueDate??null,round:due?.round??0,retrieval}
  saveStore(store)
  return storageSnapshot.has(store)
 }

 function recordLessonSrs(store,lesson,allIndependent){
  if(lesson.revisit&&store.completed[lesson.no]?.lessonId===lesson.lessonId)return
  store.completed[String(lesson.no)]={
   lessonId:lesson.lessonId,
   stage:lesson.stage,
   doneAt:Date.now(),
   independent:Boolean(allIndependent)
  }
  saveStore(store)
 }
 // ---------------------------------------------------------------------------
 // Route 1: #curriculum (Full Stage 1-6 Overview & Search Hub)
 // ---------------------------------------------------------------------------
 // Focus the persistent <main> once, before waiting. Replacing its children
 // after a packet loads must not steal focus from the header or a retry.
 function showResourceError(active){
  if(!active())return
  display(`<section class="narrow card pad cur-resource-error">
   <p class="eyebrow">课程资源</p><h1>课程暂时打不开</h1>
   <p class="bad" role="alert">未能载入本页对应的课程文件。请检查网络，然后刷新当前页面。已保存的进度不会因此被清除。</p>
   <div class="line actions"><button type="button" class="primary" id="cur-reload">刷新当前页面</button><a class="text" href="#home">返回首页</a></div>
  </section>`,false)
  document.getElementById('cur-reload').onclick=()=>{if(active())root.location.reload()}
 }
 async function curriculumHome(active=()=>true){
  const store=loadStore()
  display(`<section class="narrow"><p class="eyebrow">加载中…</p><h1>正在打开阶段 1–6 全程课程总览</h1></section>`,true)
  let manifest
  try{manifest=await fetchManifest(active)}catch{return showResourceError(active)}
  if(!active())return
  const publishedSet=new Set((manifest&&manifest.stages||[]).map(s=>s.stage))
  const index=Array.isArray(manifest?.index)?manifest.index:[]
  const openIndex=index.filter(item=>publishedSet.has(item.stage))
  const openNos=new Set(openIndex.map(item=>item.no))
  const totalDone=[...openNos].filter(no=>store.completed[String(no)]).length
  const hasNegationArchive=[145,146].some(no=>openNos.has(no)&&store.srs[no]?.retrieval)
  const dueList=dueLessons(store,null).filter(d=>openNos.has(d.no))

  const cardsHtml=STAGE_META.map(m=>{
   const avail=openIndex.some(item=>item.stage===m.stage)
   const count=m.last-m.first+1
   const open=openIndex.filter(item=>item.stage===m.stage)
   const doneInStage=open.filter(item=>store.completed[String(item.no)]).length
   const pct=open.length?Math.round(doneInStage/open.length*100):0
   return `<article class="card cur-stage-card">
    <div class="line"><span class="chip">${esc(m.badge)}</span><small>第 ${m.first}–${m.last} 课 · 计划 ${count} 课</small></div>
    <h3>${esc(m.title)}</h3>
    <p class="prose">${esc(m.desc)}</p>
    <div class="cur-bar"><i style="width:${pct}%"></i></div>
    <div class="line">
     <small>${avail?('已完成 '+doneInStage+' / '+open.length+' 节已开放课'):'未开放'}</small>
     ${avail?`<a class="primary" href="#stage/${m.stage}">进入阶段 ${m.stage} →</a>`:'<span class="chip">未开放</span>'}
    </div>
   </article>`
  }).join('')

  const dueHtml=(dueList.length||hasNegationArchive)?`<article class="card pad cur-due" data-cur-due-shell${dueList.length?'':' hidden'}>
   <div class="line"><h3 data-cur-due-title>今日到期柔性复习（${dueList.length} 课）</h3><small>1/3/7 → 30/60 天保持</small></div>
   <div class="cur-due-list">${dueList.slice(0,8).map(d=>`<a class="chip" data-cur-due-no="${d.no}" href="#lesson/${d.no}${openIndex.some(l=>l.no===d.no&&l.kind==='core')?'/review':''}">第 ${d.no} 课 · ${esc(d.title)}</a>`).join('')}</div>
  </article>`:''

  display(`<section class="narrow cur-hub">
   <div class="line"><a class="text" href="#home">← 返回首页</a><a class="text" href="#spiral">入门主线 S01–S48</a><a class="text" href="#clinics">专题库 R01–R18</a></div>
   <p class="eyebrow">从 1 级到 TOPIK 6 级 · 规划 550 节进阶课</p>
   <h1>阶段 1–6 进阶课程路线</h1>
   <p class="prose">第 117–666 课按阶段开放。当前开放 <strong>${openNos.size} / 550</strong> 课，你已完成其中 ${totalDone} 课。</p>
   ${openNos.size?'':'<p class="tip">进阶课尚未开放试读，请先从入门主线学习。</p>'}
   ${dueHtml}
   ${openNos.size?`<div class="cur-search card pad">
    <label for="cur-q"><strong>查找已开放课程：</strong></label>
    <input id="cur-q" type="search" placeholder="输入课号或语法、场景关键词" autocomplete="off">
    <div id="cur-results" class="cur-results"></div>
   </div>`:''}
   <div class="cur-grid">${cardsHtml}</div>
  </section>`,false)

  // The rest of the hub is already mounted and usable. Only keyed scoped
  // rows wait for a verified classroom, and existing focus nodes stay in place.
  if(hasNegationArchive){
   const box=main.querySelector('[data-cur-due-shell]')
   const links=box?.querySelector('.cur-due-list')
   const title=box?.querySelector('[data-cur-due-title]')
   if(links&&title)fetchStage(1,active).then(verified=>{
    if(!active()||!links.isConnected||!title.isConnected||!verified)return
    const extra=dueLessons(loadStore(),verified).filter(d=>isNegationHoldRange(d.no)&&openNos.has(d.no))
    if(!extra.length)return
    for(const d of extra){
     if(links.querySelector('[data-cur-due-no="'+d.no+'"]'))continue
     const anchor=document.createElement('a')
     anchor.className='chip'
     anchor.dataset.curDueNo=String(d.no)
     anchor.href='#lesson/'+d.no+'/review'
     anchor.textContent='第 '+d.no+' 课 · '+d.title
     const after=[...links.children].find(x=>Number(x.dataset.curDueNo)>d.no)
     links.insertBefore(anchor,after||null)
    }
    title.textContent='今日到期柔性复习（'+(dueList.length+extra.length)+' 课）'
    box.hidden=false
   }).catch(()=>{})
  }
  const input=document.getElementById('cur-q')
  const resBox=document.getElementById('cur-results')
  if(input&&resBox&&manifest&&Array.isArray(manifest.index)){
   input.oninput=()=>{
    const q=input.value.trim().toLowerCase()
    if(!q){resBox.innerHTML='';return}
    const hits=openIndex.filter(item=>
     String(item.no)===q||
     item.title.toLowerCase().includes(q)||
     (item.pattern&&item.pattern.toLowerCase().includes(q))||
     (item.unit&&item.unit.toLowerCase().includes(q))
    ).slice(0,18)
    if(!hits.length){
     resBox.innerHTML='<p class="tip">没有找到匹配课程，试试输入更短的关键词（如“助词”“敬语”“图表”“207”）。</p>'
     return
    }
    resBox.innerHTML=hits.map(h=>`<a class="row" href="#lesson/${h.no}"><span class="chip">第 ${h.no} 课</span><div><h3>${esc(h.title)}</h3><small>阶段 ${h.stage} · 单元 ${esc(h.unit)}${h.pattern?' · '+esc(h.pattern):''}</small></div><strong>进入 →</strong></a>`).join('')
   }
  }
 }

 // ---------------------------------------------------------------------------
 // Route 2: #stage/:n (Stage Roadmap & Collapsible Units)
 // ---------------------------------------------------------------------------
 function showPlan(meta,no=null){
  const title=no===null?meta.title:'第 '+no+' 课'
  display(`<section class="narrow cur-planned">
   <p class="eyebrow">${esc(meta.badge)} · 第 ${meta.first}–${meta.last} 课</p>
   <h1>${esc(title)} · 尚未开放</h1><p class="prose">本阶段计划学习：${esc(meta.desc)}。</p>
   <div class="line actions"><a class="primary" href="#curriculum">查看课程路线</a><a class="back" href="#home">返回已开放课程</a></div>
  </section>`,false)
 }


 // The stage list is rebuilt after Back/Forward. Keep the opened row only
 // for its history entry and this document, not in a learner record.
 const stageBackKey="hangulStageUnitBack"
 const stageBack=new Map()
 let stageBackSerial=0,stageBackPrefix=""
 function bindStageReturn(container,n){
  const here="#stage/"+n
  if(!container||root.location?.hash!==here)return
  let record
  try{record=stageBack.get(root.history.state?.[stageBackKey])}catch{}
  if(record?.stage===here){
   const link=Array.from(container.querySelectorAll("details.cur-unit a.row"))
    .find(el=>el.getAttribute("href")===record.href)
   if(link){
    link.closest("details.cur-unit").open=true
    // Never reclaim focus from navigation/retry controls used during load.
    if(record.keyboard&&document.activeElement===main)link.focus()
   }
  }
  container.addEventListener("click",event=>{
   if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
   const link=event.target.closest?.("details.cur-unit a.row")
   if(!link||!container.contains(link)||link.hasAttribute("download")||link.target&&link.target!=="_self")return
   const href=link.getAttribute("href")
   if(!/^#lesson\/[1-9][0-9]*$/.test(href)||root.location?.hash!==here)return
   try{
    const old=root.history.state
    if(old!==null&&(typeof old!=="object"||Array.isArray(old)))return
    stageBackPrefix||=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)
    const token=stageBackPrefix+":"+(++stageBackSerial)
    root.history.replaceState({...old,[stageBackKey]:token},"")
    stageBack.set(token,{stage:here,href,keyboard:event.detail===0})
    if(stageBack.size>12)stageBack.delete(stageBack.keys().next().value)
   }catch{}
  })
 }

 async function stagePage(stageNo,active=()=>true){
  const n=Number(stageNo)
  const meta=STAGE_META.find(s=>s.stage===n)
  if(!meta)return curriculumHome(active)
  display(`<section class="narrow"><p class="eyebrow">${esc(meta.badge)}</p><h1>正在加载阶段 ${n} 课程…</h1></section>`,true)
  let data
  try{data=await fetchStage(n,active)}catch{return showResourceError(active)}
  if(!active())return
  if(!data)return showPlan(meta)
  const store=loadStore()
  const total=data.lessons.length
  const doneCount=data.lessons.filter(l=>store.completed[String(l.no)]).length
  const nextUndone=data.lessons.find(l=>!store.completed[String(l.no)])||data.lessons[0]

  const unitsHtml=data.units.map((u,idx)=>{
   const unitLessons=data.lessons.filter(l=>l.unit===u.code)
   const uDone=unitLessons.filter(l=>store.completed[String(l.no)]).length
   const openAttr=(nextUndone&&nextUndone.unit===u.code)||idx===0?' open':''
   const rows=unitLessons.map(l=>{
    const done=Boolean(store.completed[String(l.no)])
    const kindLabel=KIND_LABELS[l.kind]||'课程'
    const isNext=nextUndone&&nextUndone.no===l.no
    return `<a class="row ${done?'passed':isNext?'now':''}" href="#lesson/${l.no}">
     <span class="tile cur-tile">${l.no}</span>
     <div>
      <small>第 ${l.no} 课 · ${esc(kindLabel)}${l.pattern?' · '+markKo(l.pattern):''}</small>
      <h3>${esc(l.title)}</h3>
     </div>
     ${done?'<span class="chip cur-done">已学</span>':'<strong>进入 →</strong>'}
    </a>`
   }).join('')
   return `<details class="unit cur-unit"${openAttr}>
    <summary><span class="chip">单元 ${esc(u.code)}</span>${esc(u.title)}<small>${uDone} / ${unitLessons.length}</small></summary>
    ${u.goal?'<p class="tip cur-unit-goal">'+esc(u.goal)+'</p>':''}
    ${rows}
   </details>`
  }).join('')

  display(`<section class="narrow cur-stage-page">
   <div class="line"><a class="text" href="#curriculum">← 全部 6 个阶段</a><a class="text" href="#home">返回首页</a></div>
   <p class="eyebrow">${esc(meta.badge)} · 第 ${data.first}–${data.last} 课</p>
   <h1>${esc(data.title)}</h1>
   <p class="prose">${esc(data.subtitle||meta.desc)}</p>
   <div class="line cur-stage-cta">
    <a class="primary" href="#lesson/${nextUndone.no}">${doneCount?'继续第 '+nextUndone.no+' 课':'开始第 '+data.first+' 课'} →</a>
    <small>本阶段进度：${doneCount} / ${total} 课</small>
   </div>
   <div class="cur-units">${unitsHtml}</div>
   <div class="line actions">
    ${n>1?`<a class="back" href="#stage/${n-1}">← 上一阶段（阶段 ${n-1}）</a>`:'<a class="back" href="#spiral">← 回看入门主线 S01–S48</a>'}
    ${manifestCache?.stages.some(m=>m.stage===n+1)?`<a class="primary" href="#stage/${n+1}">下一阶段（阶段 ${n+1}）→</a>`:'<a class="primary" href="#curriculum">查看全程总览 →</a>'}
   </div>
  </section>`,false)
  bindStageReturn(main.querySelector(".cur-stage-page"),n)
 }

 // ---------------------------------------------------------------------------
 // Route 3: #lesson/:no (Interactive Lesson Classroom for Lessons 117-666)
 // ---------------------------------------------------------------------------
 // General study maps put each trio in a vertical card. Street directions
 // depend on the physical arrangement: keep these rows horizontal in the
 // worked example AND in the optional practice, also at small widths.
 function crossroad(grid,caption){
  return '<table class="route-map"><caption>'+markKo(caption)+'</caption><tbody>'+
   grid.map(row=>'<tr>'+row.map(label=>'<td>'+markKo(label)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 }
 // This controller has no references to the student's record or lesson
 // completion. Repaint only its own controls; never replace a writing draft.
 function routePractice(route,active){
  const {grid,prompts}=route
  const exits=[grid[1][0],grid[0][1],grid[1][2]]
  const map=crossroad(grid,'从车站 ↑ 出发，面朝图的上方。走到十字路口后，沿指示走一格。')
  let box,gate,feedback='',skipped=false
  function select(){
   // Draw with replacement: even after seeing two routes the third answer
   // must still depend on the sound. All three share the same map and UI.
   const picked=prompts[Math.floor(Math.random()*prompts.length)]
   const correctIndex=exits.findIndex(s=>s.split(' ')[0]===picked.destination)
   gate=root.HangulV2UI.createAudioGateController({
    kind:'listen_pick_form',audioSource:route.source,audioText:picked.script,
    prompt:'听完后会到哪里？点选地点即提交。',maxPlays:3,
    options:exits.map(label=>({label})),
    correctIndex,meaning:exits[correctIndex],modelWhy:picked.explanation
   },playClip)
   skipped=false
   feedback=''
  }
  select()
  function redraw(focus){
   if(!box.isConnected||!active())return
   const state=gate.getSnapshot()
   const another='<button type="button" class="back" data-route-new>再抽一条路线（可能重复）</button>'
   const skip='<button type="button" class="back" data-route-skip>跳过听音，改看图练习</button>'
   box.innerHTML=(skipped?'':gate.renderHtml())+feedback+(skipped||state.answered?another:skip)
   const status=box.querySelector('.gate-status')
   if(state.busy&&status){
    status.tabIndex=-1
    status.textContent='正在播放，请听完…'
   }
   if(focus)box.querySelector(focus)?.focus({preventScroll:true})
  }
  function handle(event){
   const btn=event.target.closest('button')
   if(!btn||btn.disabled||!active())return
   const d=btn.dataset
   if(d.routeNew!==undefined){
    select()
    redraw('[data-gate-play]')
   }else if(d.routeSkip!==undefined){
    skipped=true
    if(gate.getSnapshot().busy)stopSound()
    feedback='<div class="tip" tabindex="-1" data-route-feedback>听力未测。看图任选一个地点，从车站用手指走一遍，再用韩语告诉朋友到路口后怎么走。想练听音时可以重新抽题。</div>'
    redraw('[data-route-feedback]')
   }else if(d.gateRate!==undefined){
    if(gate.setRate(Number(d.gateRate)))redraw('[data-gate-rate][aria-pressed="true"]')
   }else if(d.gatePlay!==undefined){
    gate.play(s=>{
     if(skipped)return
     feedback=s.invalidReason?'<p class="bad" role="alert">音频未完整播放，听力未测。请检查声音或网络后再试，也可以跳过听音。</p>':''
     // Keep keyboard focus in the widget only if the learner has not
     // moved elsewhere during playback. Never steal focus from an input.
     const keep=box.contains(document.activeElement)
     redraw(keep?(s.busy?'.gate-status':s.lastPlayOk?'[data-gate-choice]':'[data-gate-play]'):null)
    })
   }else if(d.gateChoice!==undefined){
    const answer=gate.choose(Number(d.gateChoice))
    if(!answer.accepted)return
    const {word,meaning,why}=answer.reveal
    feedback='<div class="'+(answer.correct?'good':'bad')+'" tabindex="-1" data-route-feedback>'+
     '<strong>'+(answer.correct?'找对了！':'再沿着箭头走一遍。')+'目的地：'+markKo(meaning)+'</strong>'+
     '<p lang="ko">'+esc(word)+'</p><p>'+markKo(why)+'</p></div>'
    redraw('[data-route-feedback]')
   }
  }
  return host=>{
   host.innerHTML='<h2>看地图听指路 · 选练</h2><small>听力未测。本练习不计分，不影响下方读写。</small>'+map+'<div data-route-controls></div>'
   box=host.querySelector('[data-route-controls]')
   box.onclick=handle
   redraw()
  }
 }

 // This optional audio drill never touches lesson completion or retrieval.
 // Save only a choice ordinal or a skip, per item and lesson edition. A
 // partly heard or failed attempt must replay after loading.
 function scenarioListening(lesson,active,renderBackStep){
  const scene=lesson.audioPractice
  const normalFirst=lesson.no===200
  const retell=lesson.extensivePractice
  const cards=scene.items.map((record,i)=>{
   const revision=clipPath(JSON.stringify(record)).split('/').at(-1)
   const key='hangul-step.dialogue.v1:'+lesson.lessonId+':'+lesson.edition+':'+record.id+':'+revision
   // Use a local display view; the authored packet still defines the saved revision.
   const item=lesson.no===190&&lesson.stage===1&&lesson.lessonId==='l1-scene-shopping'&&lesson.edition===1&&
    i===0&&record.id==='shop-1'&&revision==='d449b80d.mp3'&&scene.source==='tts'&&scene.evidence===false&&
    record.prompt==='听完对话，根据店员最后确认的颜色、尺码和价格，选商品牌。只看选项还不能决定。'?
    {...record,prompt:'听完对话，先判断顾客最后决定买哪一款，再核对店员报给这一款的尺码和价格。选三项都对的商品标签。'}:record
   const study=retell?.checks.find(panel=>panel.clipId===item.id)
   let choice=null,skipped=false,readOnly=false,usedSlow=false,retellPhase=0,box,gate,error=false,token=0
   try{
    const saved=localStorage.getItem(key)
    if(saved==='skip')skipped=true
    else if(saved==='read'&&study)readOnly=true
    else if(/^\d(?::slow)?$/.test(saved??'')&&Number(saved[0])<item.choices.length){
     choice=Number(saved[0])
     usedSlow=saved.endsWith(':slow')
    }
   }catch{} // Private/busy storage does not prevent the practice.
   const remember=value=>{
    try{
     if(value===null)localStorage.removeItem(key)
     else localStorage.setItem(key,String(value))
    }catch{}
   }
   const reset=()=>{
    // Shuffle display order, not the authored index recorded on device.
    const options=shuffleZero(item.choices.map((o,index)=>({label:o.label,index})))
    gate=root.HangulV2UI.createAudioGateController({
     kind:'listen_pick_meaning',audioSource:scene.source,audioText:item.script,
     prompt:item.prompt,options,
     correctIndex:options.findIndex(o=>o.index===item.correctIndex),
     rates:[0.85,1],initialRate:normalFirst?1:0.85,requireLastPlay:true,maxPlays:3
    },(text,rate,done)=>playClip(text,rate,done,{maxPlaybackMs:65000,clipSeconds:[20,45]}))
    return options
   }
   let shown=reset()
   function render(focus){
    if(!box?.isConnected||!active())return
    const state=gate.getSnapshot()
    const replay='<button type="button" class="back" data-dialogue-restart>重新听这段</button>'
    const again='<button type="button" class="back" data-dialogue-restart>隐藏原文，重新听</button>'
    const skip='<button type="button" class="back" data-dialogue-skip>跳过本段听音</button>'
    const readingButton=study?'<button type="button" class="back" data-dialogue-onlyread>只读原文，听力未测</button>':''
    const say=study?'<button type="button" class="back" data-dialogue-retell>合上原文，试说三句</button>':''
    const transcript=()=>'<p><strong>韩语原文</strong></p><p lang="ko" data-dialogue-script>'+esc(item.script)+'</p>'+
     '<p><strong>中文对照</strong></p><p>'+esc(item.translation)+'</p>'
    if(retellPhase>0&&study&&(choice!==null||readOnly)){
     box.innerHTML='<h3 tabindex="-1" data-dialogue-retell-heading>先自己复述，再核对要点</h3>'+
      '<p class="tip">'+(readOnly?'只读复述 · 听力未测。':'跟着故事复述 · 不计口语成绩。')+'不录音、不评分。</p>'+
      '<ul>'+study.items.map(t=>retellPhase===1?'<li>'+esc(t.question)+'</li>':
       '<li><label><input type="checkbox"> '+esc(t.question)+' '+esc(t.fact)+'</label></li>').join('')+'</ul>'+
      '<div class="line actions">'+(retellPhase===1?'<button type="button" class="primary" data-dialogue-facts>我已试着说，核对要点</button>':'')+
      '<button type="button" class="back" data-dialogue-return-text>再看原文</button></div>'
    }else if(readOnly&&study){
     box.innerHTML='<p class="tip" tabindex="-1" data-dialogue-result>只读模式。本段听力未测；读后复述也不计听力或口语验收。</p>'+
      transcript()+'<div class="line actions">'+say+again+'</div>'
    }else if(choice!==null){
     const right=choice===item.correctIndex
     // Update only the after-choice copy for this exact edition and item.
     // Editing the item itself would change its existing dialogue save key.
     const originalFeedback=item.choices[choice].feedback
     const feedback=lesson.no===196&&lesson.stage===1&&lesson.lessonId==='l1-clinic-numbers-time'&&lesson.edition===1&&
      i===1&&item.id==='numbers-time-2'&&revision==='31591fd0.mp3'&&choice===1&&!right&&
      originalFeedback==='生日对了；乙最后加了四十分钟。'?
      '生日对了。三点只是先提议的时间；最后定的是下午三点四十分见。“四十分”是钟点的一部分，不是待了多久。':originalFeedback
     box.innerHTML='<h3>'+esc(item.prompt)+'</h3><div class="'+(right?'good':'bad')+
      '" tabindex="-1" data-dialogue-result><strong>'+(right?'选对了：':'先核对答案：')+
      esc(item.choices[item.correctIndex].label)+'</strong><p>'+markKo(feedback)+'</p>'+
      (normalFirst&&usedSlow?'<p class="tip">本次用了慢速跟练，不作常速自测记录。</p>':'')+
      transcript()+'</div>'+renderBackStep(item.choices[choice].backStep??item.backStep)+'<div class="line actions">'+say+again+'</div>'
    }else if(skipped){
     box.innerHTML='<h3>'+esc(item.prompt)+'</h3><p class="tip" tabindex="-1" data-dialogue-result>本段听力未测。你可以继续本课读写，或稍后回来补练。</p>'+
      '<div class="line actions">'+replay+readingButton+'</div>'
    }else{
     box.innerHTML=gate.renderHtml()+
      (error?'<p class="bad" role="alert">音频没能完整播放，本段听力未测。请检查音量或网络后再试。</p>':'')+
      '<div class="line actions">'+skip+'</div>'
     const status=box.querySelector('.gate-status')
     if(state.busy&&status){
      status.tabIndex=-1
      status.textContent='正在播放，请听完…'
     }
    }
    if(focus)box.querySelector(focus)?.focus({preventScroll:true})
   }
   function handle(event){
    const b=event.target.closest('button')
    if(!b||b.disabled||!active())return
    const d=b.dataset
    if(d.dialogueRestart!==undefined){
     token++
     choice=null
     skipped=error=readOnly=usedSlow=false
     retellPhase=0
     remember(null)
     shown=reset()
     render('[data-gate-play]')
    }else if(d.dialogueOnlyread!==undefined&&study&&skipped){
     readOnly=true
     skipped=false
     remember('read')
     render('[data-dialogue-result]')
    }else if(d.dialogueRetell!==undefined&&study&&(readOnly||choice!==null)){
     retellPhase=1
     render('[data-dialogue-retell-heading]')
    }else if(d.dialogueFacts!==undefined&&study&&retellPhase===1){
     retellPhase=2
     render('[data-dialogue-retell-heading]')
    }else if(d.dialogueReturnText!==undefined&&retellPhase>0){
     retellPhase=0
     render('[data-dialogue-result]')
    }else if(d.dialogueSkip!==undefined){
     token++
     skipped=true
     if(gate.getSnapshot().busy)stopSound()
     remember('skip')
     render('[data-dialogue-result]')
    }else if(d.gateRate!==undefined){
     if(gate.setRate(Number(d.gateRate)))render('[data-gate-rate][aria-pressed="true"]')
    }else if(d.gatePlay!==undefined){
     const epoch=++token
     error=false
     gate.play(snapshot=>{
      if(epoch!==token||skipped||!active()||!box?.isConnected)return
      error=Boolean(snapshot.invalidReason)
      if(normalFirst&&snapshot.lastPlayOk&&snapshot.rate<1)usedSlow=true
      const keep=box.contains(document.activeElement)
      render(keep?(snapshot.busy?'.gate-status':snapshot.lastPlayOk?'[data-gate-choice]':'[data-gate-play]'):null)
     })
    }else if(d.gateChoice!==undefined){
     const index=Number(d.gateChoice)
     const outcome=gate.choose(index)
     if(!outcome.accepted)return
     choice=shown[index].index
     remember(usedSlow?choice+':slow':choice)
     render('[data-dialogue-result]')
    }
   }
   return host=>{
    host.innerHTML='<p class="eyebrow">第 '+(i+1)+' 段</p><div data-dialogue-controls></div>'
    box=host.querySelector('[data-dialogue-controls]')
    box.onclick=handle
    render()
   }
  })
  return host=>{
   const headline=retell?'听、读、再试着说 · 两则故事':normalFirst?'独立听音 · 默认常速 · 选练':'听对话抓信息 · 选练'
   host.innerHTML='<h2>'+headline+'</h2><p class="tip">预制合成音，仅作练习。两段可分开练；成绩不计真人听力，也不影响读写进度。</p>'+
    (retell?'<details><summary>'+esc(retell.title)+'</summary><ol>'+retell.flow.map(text=>'<li>'+esc(text)+'</li>').join('')+'</ol></details>':'')+
    cards.map((_,i)=>'<section class="card pad" aria-label="第 '+(i+1)+' 段听音" data-dialogue-slot="'+i+'"></section>').join('')
   cards.forEach((mount,i)=>mount(host.querySelector('[data-dialogue-slot="'+i+'"]')))
  }
 }

 async function lessonPage(lessonNo,active=()=>true,mode=''){
  const no=Number(lessonNo)
  const meta=stageForLesson(no)
  if(!meta)return curriculumHome(active)
  display(`<section class="narrow"><p class="eyebrow">第 ${no} 课</p><h1>正在打开课堂…</h1></section>`,true)
  let stageData
  try{stageData=await fetchStage(meta.stage,active,no)}catch{return showResourceError(active)}
  if(!active())return
  if(!stageData)return showPlan(meta,no)
  const lesson=stageData.lessons.find(l=>l.no===no)
  if(!lesson)return stagePage(meta.stage,active)

  const store=loadStore()
  const R=root.HangulRetrieval
  const today=()=>R.localDayFromNow(Date.now())
  const archive=()=>store.srs[no]?.retrieval
  const complete=()=>store.completed[no]?.lessonId===lesson.lessonId
  const mechanics=lesson.revisit?createCurriculumPractice(R,lesson,imeText):null
  const practice=mechanics?scopedNegationReview(R,lesson,mechanics):null
  const plan=()=>practice.plan(archive(),today())
  if(mode==='review'||/^v[1-9][0-9]*$/.test(mode))return runScheduled(mode)
  const mountMorphology=lesson.morphologyPractice?createMorphologyWorkbook(lesson,active,{esc,markKo,goBackStep:n=>{
   const h=main.querySelectorAll('.cur-core .cur-ex-row h4')[n-1]
   if(h){h.tabIndex=-1;h.focus()}
  }}):null
  const followup=lesson.longListeningPractice?mountLongListening(lesson.longListeningPractice,active,{
   esc,playClip,stopSound,makeGate:root.HangulV2UI.createAudioGateController,shuffle:shuffleZero
  }):null
  const syncFollowup=(skill,phase)=>{
   if(!followup||lesson.no!==203||skill!=='listen')return
   const host=main.querySelector('[data-cur-long-listening]')
   if(!host)return
   if(phase==='submitted'&&host.hidden){
    host.hidden=false
    followup.mount(host)
   }else if(phase!=='submitted'&&!host.hidden){
    host.hidden=true
    followup.clear(host)
   }
  }
  const mountAssessment=lesson.assessmentPractice?mountAssessmentPractice(lesson,active,{
   esc,markKo,playClip,stopSound,onTrackPhase:syncFollowup,goBackStep:n=>{
   const h=main.querySelectorAll('.cur-core .cur-ex-row h4')[n-1]
   if(h){h.tabIndex=-1;h.focus()}
  }}):null
  const mountRoute=lesson.routePractice?routePractice(lesson.routePractice,active):null
  const mountRepair=lesson.repairPractice?createRepairPractice(lesson,active,{esc,markKo,goBackStep:n=>{
   const h=main.querySelectorAll('.cur-core .cur-ex-row h4')[n-1]
   if(h){h.tabIndex=-1;h.focus()}
  }}):null
  const mountNotices=lesson.readingPractice?createNoticePractice(lesson.readingPractice,active):null
  const mountDialogues=lesson.audioPractice?scenarioListening(lesson,active,revisitStep):null
  const mountWriting=lesson.writingPractice?learnerWriting(lesson.writingPractice,lesson.lessonId,active):null
  const mountCapWriting=lesson.capstoneWriting?root.HangulCapstone.createWriting(lesson.capstoneWriting,active):null
  const mountCapSpeaking=lesson.capstoneSpeaking?root.HangulCapstone.createSpeaking(lesson.capstoneSpeaking,active):null
  const mountReadiness=lesson.readinessTrial?root.HangulReadiness.createMount(lesson,active,{esc,markKo,goBackStep:n=>{
   const h=main.querySelectorAll('.cur-core .cur-ex-row h4')[n-1]
   if(h){h.tabIndex=-1;h.focus()}
  }}):null
  const unitInfo=stageData.units.find(u=>u.code===lesson.unit)
  // Shuffle once per visit, never on redraw. Keep the verified packet intact;
  // feedback, back-step and grading travel with the same authored option.
  const exercises=(lesson.exercises||[]).map(ex=>{
   if(ex.kind!=='choice')return ex
   const options=shuffleZero(ex.options)
   return {...ex,options,correctIndex:options.indexOf(ex.options[ex.correctIndex])}
  })
  const exState=exercises.map(ex=>({
   done:false,
   missed:false,
   hintsUsed:0,
   independent:Boolean(writtenSkill(ex))&&!isWorkedRecognition(lesson,ex),
   feedbackHtml:'',
   value:ex.kind==='writing_workshop'?(store.writingDrafts[lesson.lessonId]||''):'',
   speakCtrl:ex.kind==='speak_selfcheck'&&root.HangulV2UI?root.HangulV2UI.createSpeakSelfCheck({
    prompt:ex.prompt,
    cue:ex.cue||'',
    modelText:ex.modelText||'',
    meaning:ex.meaning||'',
    rubricMode:ex.rubricMode||(lesson.stage>=3?'rubric6':'starter')
   }):null
  }))
  let savedDone=Boolean(store.completed[String(no)])
  let justFinished=false
  let activeTrapId=null

  function renderStepMap(diagram){
   if(!diagram)return ''
   const [kind,caption,...rows]=diagram
   if(kind==='matrix'&&lesson.routePractice&&JSON.stringify(rows)===JSON.stringify(lesson.routePractice.grid)){
    return '<figure class="study-map map-matrix">'+crossroad(rows,caption)+'</figure>'
   }
   const items=rows.map(([a,b,c])=>'<div class="map-tag"><b>'+markKo(a)+'</b><span>'+markKo(b)+'</span><em>'+markKo(c)+'</em></div>').join('')
   return '<figure class="study-map map-'+esc(kind)+'"><figcaption>'+markKo(caption)+'</figcaption><div>'+items+'</div></figure>'
  }
  function renderExamples(){
   return (lesson.core.examples||[]).map((ex,idx)=>{
    const canSpeak=typeof speak==='function'
    return `<div class="cur-ex-row">
    <div class="cur-ex-main">
     <h4>第 ${idx+1} 步 · ${markKo(ex.title)}</h4>
     <div class="cur-ex-ko">${markKo(ex.ko)}</div>
     <div class="cur-ex-zh">${esc(ex.zh)}</div>
     ${renderStepMap(ex.diagram)}
     ${ex.note?'<small class="cur-ex-note">'+markKo(ex.note)+'</small>':''}
    </div>
    <div class="cur-ex-btns">${canSpeak?`<button type="button" class="sound cur-tts" data-cur-say="${idx}" title="播放随课示范音频" aria-label="播放例句">🔊</button>`:''}<button type="button" class="text cur-copy" data-cur-copy="${idx}" title="复制韩语例句">复制</button></div>
   </div>`
   }).join('')
  }

  function renderVocab(){
   const list=lesson.vocabNew||[]
   if(!list.length)return ''
   const prod=list.filter(v=>v.role==='productive')
   const rec=list.filter(v=>v.role!=='productive')
   return `<article class="card pad cur-vocab">
    <h3>本课词卡</h3>
    ${prod.length?'<div class="cur-vgroup"><span class="chip tier-recall">核心必会 · '+prod.length+' 词</span><div class="cur-vchips">'+prod.map(v=>'<span class="cur-vchip"><strong>'+markKo(v.word)+'</strong> '+esc(v.meaning)+'</span>').join('')+'</div></div>':''}
    ${rec.length?'<div class="cur-vgroup"><span class="chip">词义与读法 · '+rec.length+' 词</span><div class="cur-vchips">'+rec.map(v=>'<span class="cur-vchip rec"><strong>'+markKo(v.word)+'</strong> '+esc(v.meaning)+'</span>').join('')+'</div></div>':''}
   </article>`
  }

  function renderClinicLinks(){
   const refs=lesson.layers&&lesson.layers.clinicRefs
   if(!Array.isArray(refs)||!refs.length)return ''
   const links=refs.map(code=>{
    const idx=clinicIndexByCode(code)
    if(idx<0)return ''
    const c=HangulRefClinics.REF_CLINICS[idx]
    return `<a class="chip cur-clinic-pill" href="#clinic/${idx}">🔗 专题 ${esc(c.code)}：${esc(c.title)}</a>`
   }).filter(Boolean).join('')
   return links?`<div class="cur-clinic-bar"><small>相关语音 / 正字法专题（按需查阅）：</small><div>${links}</div></div>`:''
  }

  function revisitStep(n){
   const step=lesson.core.examples?.[n-1]
   if(!step)return ''
   return '<details class="cur-backstep"><summary>回看第 '+n+' 步 · '+markKo(step.title)+'</summary>'+
    '<p>'+markKo(step.ko)+' · '+esc(step.zh)+'</p><p>'+markKo(step.note)+'</p>'+renderStepMap(step.diagram)+'</details>'
  }

  function practiceLinks(){
   if(!practice||!archive()||!storageSnapshot.has(store))return ''
   try{
    const {tickets,extras,waiting,clockWarning}=plan()
    if(clockWarning)return '<p class="bad">请核对设备日期，再打开复习。</p>'
    const due=tickets.length?'<a class="primary" href="#lesson/'+no+'/review">继续复习与订正</a>':''
    const more=complete()?extras.map((q,i)=>'<a class="back" data-cur-extra="'+q.taskId+'" href="#lesson/'+no+'/'+q.taskId+'">'+
     (q.separate?'独立挑战':'换词试写')+' '+(i+1)+'</a>').join(''):''
    return (waiting.length?'<p class="tip">'+esc(waiting[0].label)+'</p>':'')+
     (due||more?'<div class="line actions">'+due+more+'</div>':'')
   }catch{return '<p class="bad">复习记录不完整，原记录未更改。</p>'}
  }

  // A separate screen: no lesson cards, examples, model or other prompts
  // before an attempt. The route is never authority to issue a task.
  function runScheduled(request,keyboardEntry=false){
   const frame=(html,focusHeading=false)=>{
    display('<section class="narrow cur-classroom cur-scheduled">'+
     '<div class="line"><a href="#curriculum" class="text">← 复习列表</a><a class="text" href="#lesson/'+no+'">返回第 '+no+' 课</a></div>'+
     html+'</section>',false)
    // Keep keyboard continuation in this view; ordinary route loads and
    // pointer actions still use their existing focus behavior.
    if(focusHeading){
     const h=main.querySelector('.cur-scheduled h1')
     if(h){h.tabIndex=-1;h.focus()}
    }
   }
   const stop=reason=>frame('<h1>暂时不能继续</h1><p class="bad" role="alert">'+reason+'</p>')
   const stale=()=>stop('记录或日期已变，本次操作没有保存。请返回列表重新打开。')
   if(!practice||!archive()||!storageSnapshot.has(store))return stop('没有可用的复习记录，请先回课堂练习。')
   let schedule
   try{schedule=plan()}catch{return stop('复习记录不完整，原记录未更改。')}
   if(schedule.clockWarning)return stop('当前日期早于已有记录。请核对设备日期。')
   const q=request==='review'?schedule.tickets[0]:complete()&&schedule.extras.find(e=>e.taskId===request)
   if(!q){
    const held=(schedule.held||[]).filter(r=>isNegationHeldPlaceholder(lesson,r.taskId)&&(request==='review'||request===r.taskId))
    if(held.length)return frame('<h1>这项旧复习暂停计分</h1>'+held.map(r=>'<p class="tip" data-review-held="'+r.taskId+'">原练习记录保留，修订项未测。</p>').join('')+practiceLinks())
    return frame('<h1>这项练习暂时不需要重做</h1>'+practiceLinks())
   }
   const ex=[...lesson.exercises,...lesson.revisit,...lesson.repairVariants].find(t=>t.id===q.taskId)
   const labels={correction:'当场订正',review:'到期复习',repair:'换个情境再试',extra:q.separate?'独立挑战':'换词试写'}
   const choice=ex.kind==='choice',hint=composeHints(ex)[0]
   const help=archive().targets[q.key]?.help
   const aided=help?.day===today()&&help.taskId===q.taskId
   const correcting=q.mode==='correction'
   const canAsk=q.mode==='review'&&ex.allowHintBeforeFirst&&hint&&!aided
   const buttons=choice?shuffleZero(ex.options.map((_,i)=>i)).map(i=>'<button class="choice" data-review-choice="'+i+'">'+markKo(ex.options[i].label)+'</button>').join(''):''
   const body=choice?'<div class="choices">'+buttons+'</div>':
    '<label for="cur-review-answer">用韩语作答</label><p><small>'+composeNote(ex)+'</small></p>'+
    '<input class="cur-input" id="cur-review-answer" lang="ko" spellcheck="false" autocomplete="off" autocapitalize="none" autocorrect="off">'+
    '<div class="line actions"><button class="primary" data-review-check>检查答案</button>'+
    (canAsk?'<button class="back" data-review-help>看提示，改为跟练</button>':'')+'</div>'+
    '<p data-review-status role="status"></p><div data-review-hint>'+
    ((aided||correcting)&&hint?'<p class="tip">'+markKo(hint)+'</p>':'')+'</div>'
   frame('<h1>第 '+no+' 课 · '+labels[q.mode]+'</h1><article class="card pad cur-ex-card" data-review-id="'+q.taskId+'">'+
    '<h3>'+markKo(ex.prompt)+'</h3>'+body+'<div data-review-response role="status"></div></article>',keyboardEntry)
   const response=main.querySelector('[data-review-response]')
   let token=q.token
   function answer(input,event){
    if(!active()||!response.isConnected)return
    let result
    try{
     result=practice.submit(archive(),token,{day:today(),zone:Intl.DateTimeFormat().resolvedOptions().timeZone,input})
    }catch{return stale()}
    if(result.status==='stale'||result.status==='not-actionable')return stale()
    if(result.status==='clock')return stop('请核对设备日期。')
    if(result.status==='incomplete')return
    if(!saveRetrieval(store,lesson,result.state))return stale()
    const next=plan()
    if(result.status==='retry'){
     const retry=next.tickets.find(t=>t.key===q.key&&t.mode==='correction'&&t.taskId===ex.id)
     if(!retry)return stale()
     token=retry.token
     main.querySelector('[data-review-help]')?.remove()
     const feedback=result.feedback
     const layout=choice?'':layoutFeedback(input,ex,ex.accepted)
     const tip=main.querySelector('[data-review-hint]')
     if(!choice&&!layout&&hint)tip.innerHTML='<p class="tip">'+markKo(hint)+'</p>'
     response.innerHTML='<div class="bad">'+markKo(layout||feedback.reason)+'</div>'+revisitStep(feedback.backStep)
     return
    }
    const label=result.category==='correction'?'已订正，保留首次结果':result.category==='guided'?'跟练完成，明天再独立试一次':
     choice?'辨认正确':result.transfer?'首次独立完成新情境':'独立写对了'
    const nextDue=isNegationHoldRange(no)
     ?practice.nextEligibleDate(result.state,today(),q.key)
     :result.state.targets[q.key].dueDate
    const nextDueText=isNegationHoldRange(no)&&!nextDue
     ?'<p data-review-next-held>历史复习日期保留；这个目标目前没有可继续评分的下一题。</p>'
     :'<p>下次复习：'+esc(nextDue)+'</p>'
    const explain=choice?ex.options[input].why:ex.explanation
    const more=next.tickets.length?'<button class="primary" data-review-next>继续下一题</button>':''
    frame('<h1>'+label+'</h1><article class="card pad"><p>'+markKo(explain)+'</p>'+nextDueText+
     more+(next.tickets.length?'':practiceLinks())+'</article>',event?.detail===0)
    const button=main.querySelector('[data-review-next]')
    if(button)button.onclick=event=>{
     if(!active()||!button.isConnected)return
     if(location.hash==='#lesson/'+no+'/review')runScheduled('review',event.detail===0)
     else location.hash='lesson/'+no+'/review'
    }
   }
   if(choice)main.querySelectorAll('[data-review-choice]').forEach(b=>{b.onclick=event=>answer(Number(b.dataset.reviewChoice),event)})
   else{
    const field=main.querySelector('#cur-review-answer')
    const ime=bindIme(field,main.querySelector('[data-review-status]'))
    ime.check(main.querySelector('[data-review-check]'),answer)
    if(canAsk){
     const btn=main.querySelector('[data-review-help]')
     ime.guard(btn,()=>{
      const state=practice.ask(archive(),token,today())
      if(!state||!saveRetrieval(store,lesson,state))return stale()
      main.querySelector('[data-review-hint]').innerHTML='<p class="tip">本次按跟练记录。'+markKo(hint)+'</p>'
      btn.remove()
     })
    }
   }
  }

  function renderExerciseCard(ex,idx){
   if(isNegationHeldPlaceholder(lesson,ex.id))return '<article class="card pad cur-ex-card" data-ex-idx="'+idx+'" data-cur-held="'+ex.id+'"><h3>这道旧题暂停计分</h3><p class="tip">原练习记录保留，修订项暂未验证。</p></article>'
   const st=exState[idx]
   const scene=reverseScene117(lesson,ex)
   const classroomRecall=ex.kind==='compose'&&ex.presentationTier==='recall'
   const workedStep=lesson.no===136?(ex.id==='c1'?1:3):4
   const badge=isWorkedRecognition(lesson,ex)
    ?'<div class="scaffold-head" data-cur-worked-recognition="'+ex.id+'"><span class="chip">跟着示范辨认</span><small>可以对照第 '+workedStep+' 步；本题只练习，不计独立成绩，也不新增复习安排。</small></div>'
    :classroomRecall
    ?'<div class="scaffold-head" data-tier="recall"><span class="chip tier-recall">Tier 2 · 当堂句式回忆</span><small>用本课学过的句式写一遍，不算新情境迁移。</small></div>'
    :root.HangulV2UI?root.HangulV2UI.renderScaffoldBadge(ex.tier||'recall'):''
   let body=''

   if(ex.kind==='choice'){
    body=`<div class="choices">${ex.options.map((opt,oi)=>`<button type="button" class="choice" data-cur-choice="${idx}:${oi}"${st.done?' disabled':''}>${markKo(opt.label)}</button>`).join('')}</div>`
   }else if(ex.kind==='compose'){
    const canHint=((ex.tier!=='transfer'&&ex.allowHintBeforeFirst!==false)||st.missed)&&Array.isArray(ex.hints)&&st.hintsUsed<ex.hints.length&&!st.done
    const shownHints=Array.isArray(ex.hints)?ex.hints.slice(0,st.hintsUsed):[]
    const beforeFirst=st.missed||st.done?'':classroomRecall?'先自己试写一次；答错后可以看提示。'
     :ex.tier==='transfer'?'迁移题首次作答前不提供提示，先独立试写一次。':''
    body=`<div class="cur-compose">
     <label for="cur-answer-${idx}">用韩语作答（练习 ${idx+1}）</label>
     <small id="cur-rules-${idx}">${composeNote(ex)}</small>
     <input type="text" lang="ko" class="cur-input" id="cur-answer-${idx}" aria-describedby="${scene?'cur-prompt-'+idx+' ':''}cur-rules-${idx} cur-ime-${idx}" autocapitalize="none" autocorrect="off" data-cur-input="${idx}" value="${esc(st.value)}" placeholder="请用韩语键盘输入答案…" autocomplete="off" spellcheck="false"${st.done?' disabled':''}>
     <div class="line">
      ${canHint?`<button type="button" class="text" data-cur-hint="${idx}">看一条提示（${st.hintsUsed}/${ex.hints.length}）</button>`:'<small>'+beforeFirst+'</small>'}
      <button type="button" class="primary" data-cur-submit="${idx}"${st.done?' disabled':''}>检查答案</button>
     </div>
     <div id="cur-ime-${idx}" data-cur-ime="${idx}" role="status" aria-atomic="true"></div>
     ${shownHints.length?'<div class="tip">'+shownHints.map(h=>'💡 '+markKo(h)).join('<br>')+'</div>':''}
    </div>`
   }else if(ex.kind==='writing_workshop'){
    const charCount=st.value.replace(/\s+/g,'').length
    const checklist=(ex.checklist||['准确回应题目要求','句子连接自然、无明显语法硬伤','敬语/书面语语域前后一致'])
    body=`<div class="cur-writing">
     ${ex.targetChars?'<p class="tip">建议字数：'+esc(ex.targetChars)+'（当前非空字数：<strong>'+charCount+'</strong> 字）</p>':''}
     <textarea class="cur-textarea" lang="ko" rows="6" data-cur-writing="${idx}" placeholder="请在此用韩语起草你的段落或短文（草稿自动保存在本机）…">${esc(st.value)}</textarea>
     <div class="cur-checklist">${checklist.map(c=>'<label class="speak-check"><input type="checkbox"> '+esc(c)+'</label>').join('')}</div>
     <div class="line">
      <button type="button" class="primary" data-cur-writing-done="${idx}">${st.done?'已保存并展开范文对照':'提交自检并查看高分范文'}</button>
     </div>
     ${st.done?`<div class="good">
      <strong>参考范文与修改对照</strong>
      ${ex.modelAnswer?'<p class="prose"><strong>范文：</strong>'+markKo(ex.modelAnswer)+'</p>':''}
      ${ex.revisionNote?'<p class="prose"><strong>升格要点：</strong>'+markKo(ex.revisionNote)+'</p>':''}
      ${ex.explanation?'<p class="prose">'+markKo(ex.explanation)+'</p>':''}
     </div>`:''}
    </div>`
   }else if(ex.kind==='speak_selfcheck'&&st.speakCtrl){
    body=st.speakCtrl.renderHtml()
   }

   return `<article class="card pad cur-ex-card ${st.done?'cur-ex-passed':''}" data-ex-idx="${idx}">
    <div class="line"><small>练习 ${idx+1} / ${exercises.length}</small>${st.done?'<span class="chip cur-done">已完成</span>':''}</div>
    ${badge}
    <h3${scene?' id="cur-prompt-'+idx+'"':''}>${markKo(ex.prompt)}</h3>
    ${scene}
    ${body}
    ${st.feedbackHtml}
    ${st.archivePractice?'<p class="tip">本次只练习，未写入旧题复习成绩。</p>':''}
    ${st.missed&&!st.done?revisitStep(st.backStep||ex.backStep):''}
    ${st.done&&ex.acceptableNotes?'<p>'+markKo(ex.acceptableNotes)+'</p>':''}
    ${st.done&&ex.rubric?.length?'<ul>'+ex.rubric.map(text=>'<li>'+markKo(text)+'</li>').join('')+'</ul>':''}
   </article>`
  }

  function logAnswer(ex,st,correct){
   try{recordExercise(store,lesson,ex,st,correct)}
   catch{
    st.independent=false
    storageSnapshot.delete(store)
   }
  }
  function checkAllDone(){
   if(exercises.length>0&&exState.every(s=>s.done)&&!justFinished){
    justFinished=true
    savedDone=true
    const allIndependent=exState.every(s=>s.independent&&!s.missed)
    recordLessonSrs(store,lesson,allIndependent)
   }
  }

  const optionalDrawer=layer=>main.querySelector('.cur-classroom > .layer-stack > details[data-layer="'+layer+'"]')
  const visualRange=()=>{
   const viewport=root.visualViewport,top=viewport?.offsetTop??0
   return [top,top+(viewport?.height??root.innerHeight)]
  }
  function draw(openOptional=[]){
   const doneEx=exState.filter(s=>s.done).length
   const heldCount=exercises.filter(ex=>isNegationHeldPlaceholder(lesson,ex.id)).length
   const persisted=storageSnapshot.has(store)
   const review=store.srs[String(no)]
   let nextDue
   if(isNegationHoldRange(no)){
    try{nextDue=review?.retrieval?practice.nextEligibleDate(review.retrieval,today()):null}catch{}
   }else nextDue=no===117
    ?earliestCurriculumDue(no,review?.retrieval)?.dueDate
    :(no===136||no===173)&&review?.retrieval?earliestCurriculumDue(no,review.retrieval)?.dueDate:review?.dueDate
   const reviewMessage=!persisted?'本页练习没有保存，重新打开后不会保留本次进度。'
    :nextDue?'下次复习：'+esc(nextDue)+'。各项分开安排，订正不会覆盖首次结果。'
    :isNegationHoldRange(no)&&review?.retrieval?'旧练习与所存复习日期已保留。目前没有可继续评分的到期练习。'
    :'自查只记录练过，不计独立成绩，也不另排复习。'
   const nextNo=manifestCache?.index.some(m=>m.no===no+1)?no+1:null
   const prevNo=manifestCache?.index.some(m=>m.no===no-1)?no-1:null
   const drawersHtml=root.HangulV2UI?root.HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese:typeof japanese==='undefined'?true:japanese,openTrapId:activeTrapId}):''
   const nextMeta=nextNo?stageForLesson(nextNo):null
   const capsPracticeOnly=no===206&&lesson.lessonId==='stage1-capstone'&&Boolean(lesson.readinessTrial)

   display(`<section class="narrow cur-classroom">
    <div class="line">
     <a class="text" href="#stage/${lesson.stage}">← 阶段 ${lesson.stage} 课表</a>
     <small>单元 ${esc(lesson.unit)}${unitInfo?' · '+esc(unitInfo.title):''}</small>
     <small>第 ${no} / 666 课</small>
    </div>
    <p class="eyebrow">${esc(meta.badge)} · ${esc(KIND_LABELS[lesson.kind]||'核心课程')}${savedDone?(capsPracticeOnly?' · ✓ 当堂练习已完成':' · ✓ 已完成'):''}</p>
    <h1>${esc(lesson.title)}</h1>
    ${persisted?'':'<p class="bad" role="alert">本机存档不可写或已在其他页面发生变化。原存档未覆盖，本次练习仅在当前页面有效。</p>'}
    ${review?.retrieval?.clockWarning?'<p class="tip">当前日期早于已有练习日期，请核对设备时钟。</p>':''}
    <p class="prose cur-summary">${markKo(lesson.summary)}</p>

    ${lesson.pattern?`<div class="card pad cur-pattern-card"><small>本课核心句型 / 焦点</small><div class="cur-pattern">${markKo(lesson.pattern)}</div></div>`:''}

    <article class="card pad cur-core">
     <p class="eyebrow">第一层 · 核心精讲</p>
     ${lesson.core.lead?'<p class="prose cur-lead">'+markKo(lesson.core.lead)+'</p>':''}
     ${(lesson.core.points||[]).map(pt=>`<div class="cur-point"><h4>${markKo(pt.heading)}</h4><p class="prose">${markKo(pt.body)}</p></div>`).join('')}
     <div class="cur-examples">
      <div class="line"><h4>地道例句与情景示范</h4><small>点击「复制」可粘到笔记或输入法跟打</small></div>
      ${renderExamples()}
     </div>
     ${lesson.core.takeaway?`<div class="cur-takeaway"><strong>一句话记住：</strong>${markKo(lesson.core.takeaway)}</div>`:''}
    </article>

    ${renderVocab()}
    ${renderClinicLinks()}
    ${drawersHtml}

    ${mountRoute?'<article class="card pad cur-route" data-cur-route></article>':''}
    ${mountNotices?'<article class="card pad cur-notices" data-cur-notices></article>':''}
    ${mountDialogues?'<article class="card pad cur-dialogues" data-cur-dialogues></article>':''}
    ${mountMorphology?'<article class="card pad cur-morph" data-cur-morph></article>':''}
    ${mountRepair?'<article class="card pad cur-repair" data-cur-repair></article>':''}
    ${mountAssessment?'<article class="card pad cur-assessment" data-cur-assessment></article>':''}
    <section class="cur-practice">
     <div class="line"><h2>当堂练习（${doneEx} / ${exercises.length-heldCount}）</h2><small>答错自动展开避雷抽屉 · 柔性间隔复习</small></div>
     ${exercises.map(renderExerciseCard).join('')}
     ${heldCount?'<p class="tip">旧题正在修订，本课暂不记录新的完成状态；以前的完成和练习记录保留。你可以继续学下一课。</p>':''}
     ${heldCount&&nextNo?'<a class="text" href="#lesson/'+nextNo+'">继续下一课（第 '+nextNo+' 课）</a>':''}
    </section>

    ${followup?'<article class="card pad" data-cur-long-listening'+(no===203?' hidden':'')+'></article>':''}
    ${mountWriting?'<article class="card pad cur-workbook" aria-label="写作自查" data-cur-workbook></article>':''}

    ${mountCapWriting?'<article class="card pad cur-capstone" aria-label="写作改稿" data-cap-writing></article>':''}
    ${mountCapSpeaking?'<article class="card pad cur-capstone" aria-label="口语自查" data-cap-speaking></article>':''}

    ${mountReadiness?'<article class="card pad" aria-label="阶段1三项试练" data-cur-readiness></article>':''}

    ${justFinished||savedDone?`<article class="card pad cur-complete">
     <h3>第 ${no} 课练习已完成</h3>
     <p class="prose">${reviewMessage}</p>
     ${capsPracticeOnly?'<p class="prose">此处只记录当堂练习。阅读和写作另作试练，正式听力仍未测；不代表阶段结业，也不解锁第 207 课。</p>':''}
     ${practiceLinks()}
     <div class="line actions">
      ${prevNo?`<a class="back" href="#lesson/${prevNo}">← 上一课（第 ${prevNo} 课）</a>`:'<a class="back" href="#spiral">← 螺旋入门</a>'}
      ${nextNo?`<a class="primary" href="#lesson/${nextNo}">下一课：第 ${nextNo} 课${nextMeta&&nextMeta.stage!==lesson.stage?'（进入阶段 '+nextMeta.stage+'）':''} →</a>`:'<a class="primary" href="#curriculum">返回课程总览</a>'}
     </div>
    </article>`:`<div class="line actions">
     ${prevNo?`<a class="back" href="#lesson/${prevNo}">← 第 ${prevNo} 课</a>`:`<a class="back" href="#stage/${lesson.stage}">← 返回课表</a>`}
     ${nextNo?`<a class="text" href="#lesson/${nextNo}">跳过看第 ${nextNo} 课 →</a>`:`<a class="text" href="#curriculum">课程总览</a>`}
    </div>`}
   </section>`,false)

   // Restore only the optional drawers opened by the learner in this
   // classroom. Other routes and fresh lesson renders use the defaults.
   for(const layer of openOptional){
    const drawer=optionalDrawer(layer)
    if(drawer)drawer.open=true
   }

   if(mountRoute)mountRoute(main.querySelector('[data-cur-route]'))
   if(mountNotices)mountNotices(main.querySelector('[data-cur-notices]'))
   if(mountDialogues)mountDialogues(main.querySelector('[data-cur-dialogues]'))
   if(mountWriting)mountWriting(main.querySelector('[data-cur-workbook]'))
   if(mountCapWriting)mountCapWriting(main.querySelector('[data-cap-writing]'))
   if(mountCapSpeaking)mountCapSpeaking(main.querySelector('[data-cap-speaking]'))
   if(mountReadiness)mountReadiness(main.querySelector('[data-cur-readiness]'))
   // Bind example audio / copy buttons
   main.querySelectorAll('[data-cur-say]').forEach(btn=>{
    btn.onclick=()=>{
     const ex=lesson.core.examples[Number(btn.dataset.curSay)]
     if(ex)playIfBundled(ex.ko,btn)
    }
   })
   main.querySelectorAll('[data-cur-copy]').forEach(btn=>{
    btn.onclick=()=>{
     const ex=lesson.core.examples[Number(btn.dataset.curCopy)]
     if(ex)copyKo(ex.ko,btn)
    }
   })

   if(mountMorphology)mountMorphology(main.querySelector('[data-cur-morph]'))
   if(mountRepair)mountRepair(main.querySelector('[data-cur-repair]'))
   if(followup&&no===201)followup.mount(main.querySelector('[data-cur-long-listening]'))
   if(mountAssessment)mountAssessment(main.querySelector('[data-cur-assessment]'))
   // Bind choice exercises
   main.querySelectorAll('[data-cur-choice]').forEach(btn=>{
    btn.onclick=event=>{
     const [ei,oi]=btn.dataset.curChoice.split(':').map(Number)
     const ex=exercises[ei],st=exState[ei]
     if(st.done||isNegationHeldPlaceholder(lesson,ex.id))return
     const openOptional=[2,4].filter(layer=>optionalDrawer(layer)?.open)
     const touch=event.isTrusted&&event.detail>0&&(event.pointerType==='touch'||
      (!event.pointerType&&event.sourceCapabilities?.firesTouchEvents===true))
     let touchTop=null
     if(openOptional.length&&touch&&oi!==ex.correctIndex){
      const rect=btn.getBoundingClientRect(),[top,bottom]=visualRange()
      if(rect.top>=top&&rect.bottom<=bottom+1)touchTop=rect.top-top
     }
     const opt=ex.options[oi]
     st.backStep=opt.backStep
     logAnswer(ex,st,oi===ex.correctIndex)
     if(oi===ex.correctIndex){
      st.done=true
      st.feedbackHtml=`<div class="good"><strong>回答正确！</strong><p>${markKo(opt.why||ex.explanation||'很棒，继续下一题！')}</p></div>`
      checkAllDone()
     }else{
      st.missed=true
      st.independent=false
      activeTrapId=ex.trapId||activeTrapId
      st.feedbackHtml=`<div class="bad"><strong>先别急，再看一眼：</strong><p>${markKo(opt.why||'这个选项有细微陷阱，参考上方避雷抽屉再选一次！')}</p></div>`
     }
     draw(openOptional)
     if(!st.done&&ex.trapId&&root.HangulV2UI)root.HangulV2UI.revealTrapDrawer(main,ex.trapId)
     const retrySelector='[data-cur-choice="'+ei+':'+oi+'"]'
     // The required trap expands above the choices. Keep a touched retry
     // in view if displaced, without moving focus or changing browser zoom.
     if(touchTop!==null&&active()){
      const retry=main.querySelector(retrySelector)
      if(retry){
       const rect=retry.getBoundingClientRect(),[top,bottom]=visualRange()
       if(rect.top<top||rect.bottom>bottom+1)root.scrollBy(0,rect.top-top-touchTop)
      }
     }
     // Keyboard activation replaces the focused node on redraw. Keep a
     // retry in place; after success, Tab should continue to the next task.
     if(event.detail===0){
      const card=main.querySelector('[data-ex-idx="'+ei+'"]')
      const feedback=card.querySelector(st.done?'.good':'.bad')
      if(st.done){
       feedback.tabIndex=-1
       feedback.focus()
      }else{
       const retry=card.querySelector(retrySelector)
       feedback.id='cur-diagnosis-'+ei
       retry.setAttribute('aria-describedby',feedback.id)
       retry.focus()
      }
     }
    }
   })

   // Bind compose exercises
   main.querySelectorAll('[data-cur-input]').forEach(inp=>{
    const ei=Number(inp.dataset.curInput)
    const ex=exercises[ei],st=exState[ei]
    const status=main.querySelector('[data-cur-ime="'+ei+'"]')
    if(isNegationHeldPlaceholder(lesson,ex.id))return
    const check=main.querySelector('[data-cur-submit="'+ei+'"]')
    const hint=main.querySelector('[data-cur-hint="'+ei+'"]')
    const {guard}=bindIme(inp,status)
    inp.oninput=()=>{st.value=inp.value}
    // No implicit submit on Enter. A pointer press can finish composition
    // before click, so guard both Check and Hint and read the committed field.
    if(hint)guard(hint,()=>{
     if(st.done)return
     st.value=inp.value
     st.hintsUsed++
     st.independent=false
     draw()
    })
    guard(check,event=>{
     if(st.done)return
     st.value=inp.value
     const raw=st.value.normalize('NFC')
     const accepted=(ex.accepted&&ex.accepted.length?ex.accepted:[ex.modelAnswer]).filter(Boolean)
     // These are input/keyboard issues, not a failed recall. Skip the v1
     // punctuation filter: later dictations can explicitly allow ! and ？.
     if(!raw.trim()||/[ː\[\]［］]/u.test(raw)||/[\u1100-\u11ff\u3130-\u318f\ua960-\ua97f\ud7b0-\ud7ff\uffa0-\uffdc]/u.test(raw)||!/[가-힣]/u.test(raw)){
      status.textContent=imeText(raw).note||'请先用韩语键盘输入完整的字。'
      return
     }
     const key=composeKey(raw,ex)
     const matched=accepted.some(a=>composeKey(a,ex)===key)
     const resultId='cur-compose-result-'+ei
     const result=(ok,title,body)=>'<div class="'+(ok?'good':'bad')+'" id="'+resultId+
      '" role="group" aria-labelledby="'+resultId+'-title" aria-describedby="'+resultId+'-note" tabindex="-1">'+
      '<strong id="'+resultId+'-title">'+title+'</strong><p id="'+resultId+'-note">'+body+'</p></div>'
     logAnswer(ex,st,matched)
     if(matched){
      st.done=true
      st.feedbackHtml=result(true,'拼写正确！','参考写法：'+markKo(ex.modelAnswer||accepted[0])+
       (ex.explanation?'<br>'+markKo(ex.explanation):''))
      checkAllDone()
     }else{
      st.missed=true
      st.independent=false
      activeTrapId=ex.trapId||activeTrapId
      const loose={checkSpacing:false,checkPunctuation:false}
      const layoutOnly=accepted.some(a=>composeKey(a,loose)===composeKey(raw,loose))
      const reason=layoutOnly?'先数词块之间的空格，再核对题目要求的标点位置。':ex.missCue??'先检查名词后面的助词，再检查句尾和收音。'
      st.feedbackHtml=result(false,'再核对一下','你写了「'+esc(raw)+'」。'+esc(reason))
     }
     draw()
     if(!st.done&&ex.trapId&&root.HangulV2UI)root.HangulV2UI.revealTrapDrawer(main,ex.trapId)
     // The original button is gone. From inline feedback, Tab reaches the
     // existing recap (if any) without sending keyboard users to the header.
     if(event?.detail===0)main.querySelector('#'+resultId)?.focus()
    })
   })

   // Bind writing workshop
   main.querySelectorAll('[data-cur-writing]').forEach(ta=>{
    const ei=Number(ta.dataset.curWriting)
    ta.oninput=()=>{
     exState[ei].value=ta.value
     store.writingDrafts[lesson.lessonId]=ta.value
     saveStore(store)
     const card=ta.closest('.cur-ex-card')
     const strong=card&&card.querySelector('.tip strong')
     if(strong)strong.textContent=String(ta.value.replace(/\s+/g,'').length)
    }
   })
   main.querySelectorAll('[data-cur-writing-done]').forEach(btn=>{
    btn.onclick=()=>{
     const ei=Number(btn.dataset.curWritingDone)
     const st=exState[ei]
     if(st.value.trim().length<5){
      st.feedbackHtml='<div class="bad"><strong>先写几句韩语草稿，再对照范文收获更大！</strong></div>'
      draw()
      return
     }
     st.done=true
     st.feedbackHtml=''
     checkAllDone()
     draw()
    }
   })

   // Bind speak self-check
   exercises.forEach((ex,ei)=>{
    if(ex.kind!=='speak_selfcheck'||!exState[ei].speakCtrl)return
    const card=main.querySelector('[data-ex-idx="'+ei+'"]')
    if(!card)return
    const ctrl=exState[ei].speakCtrl
    const spokeBtn=card.querySelector('[data-speak-step="spoke"]')
    if(spokeBtn)spokeBtn.onclick=()=>{ctrl.markSpokeFirst();draw()}
    ctrl.bindModel(card,playClip,draw)
    card.querySelectorAll('[data-speak-check]').forEach(box=>{
     box.onchange=()=>{ctrl.setCheck(Number(box.dataset.speakCheck),box.checked)}
    })
    card.querySelectorAll('[data-rubric-dim]').forEach(rb=>{
     rb.onclick=()=>{
      ctrl.setCheck(Number(rb.dataset.rubricDim),Number(rb.dataset.rubricVal))
      draw()
     }
    })
    const subBtn=card.querySelector('[data-speak-submit]')
    if(subBtn)subBtn.onclick=()=>{
     const r=ctrl.submit()
     if(!r.ok){
      exState[ei].feedbackHtml='<div class="bad"><strong>'+esc(r.reason)+'</strong></div>'
     }else{
      exState[ei].done=true
      exState[ei].feedbackHtml='<div class="good"><strong>已完成本地口语自查</strong><p>本自查仅作跟读与表达自省，不替代真人考官评分。</p></div>'
      store.speakLogs[lesson.lessonId]={at:Date.now(),mode:r.mode,rubric:r.rubric||null}
      saveStore(store)
      checkAllDone()
     }
     draw()
    }
   })
  }

  draw()
 }

 const api=Object.freeze({
  STAGE_META,
  curriculumHome,
  stagePage,
  lessonPage,
  stageForLesson,
  normKo
 })
 if(typeof module!=='undefined'&&module.exports)module.exports=api
 root.HangulCurriculumApp=api
})(typeof globalThis!=='undefined'?globalThis:this);
