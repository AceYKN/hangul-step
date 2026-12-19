// Original TOPIK-style practice. These records never feed course progress,
// retrieval, official scores, or stage unlocking.
function projectAssessmentPractice(bank,l,requirePacket){
 const spec={
  201:['l1-topik-listen-intro','topik-intro-listen',{listen:10}],
  202:['l1-topik-read-intro','topik-intro-read',{read:12}],
  203:['l1-topik-mini-mock','topik-mini-mock',{listen:15,read:20}]
 }
 const no=l.lessonNo,rule=spec[no],mock=no===203
 const own=(x,keys)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k))
 const str=(x,n)=>typeof x==='string'&&x===x.trim().normalize('NFC')&&x.length>0&&x.length<=n&&!/[<>&\p{Cc}\p{Cf}]/u.test(x)
 const int=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b
 const k=x=>x.normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'')
 const types={listen:['reply','place','theme','picture'],read:['theme','blank','notice','detail']}
 const tokens=['book','bag','bottle','cup','pencil','apple','door']
 const modes=['untimed','extended','timed-practice']
 const base=['lessonNo','id','mode','media','officialEvidence','surfaceLanguage']
 requirePacket(rule&&l.lessonId===rule[0]&&own(bank,mock?[...base,'feedbackLanguage','timer','evidencePolicy','completion','sections']:[...base,'scaffold','items'])&&
  bank.lessonNo===no&&bank.id===rule[1]&&bank.mode===(mock?'local-practice':'untimed')&&bank.officialEvidence===false&&
  (mock?bank.surfaceLanguage==='ko'&&bank.feedbackLanguage==='zh':
   bank.surfaceLanguage==='zh-ko'&&bank.scaffold==='Chinese-supported topic training')&&
  (no===202?bank.media==='none':['pending','tts-practice'].includes(bank.media)))
 if(mock){
  const t=bank.timer,p=bank.evidencePolicy
  requirePacket(own(t,['defaultSeconds','choices','extendedMultiplier','officialEquivalence'])&&
   own(t.defaultSeconds,['listen','read'])&&t.defaultSeconds.listen===720&&t.defaultSeconds.read===1080&&
   JSON.stringify(t.choices)===JSON.stringify(modes)&&t.extendedMultiplier===1.5&&t.officialEquivalence===false&&
   own(p,['unfinished','audioMissing','replayedOrRevealed','combineUnavailable','allowStageUnlock'])&&
   p.unfinished==='unanswered'&&p.audioMissing==='unmeasured'&&p.replayedOrRevealed==='practice-only'&&
   p.combineUnavailable===false&&p.allowStageUnlock===false&&bank.completion==='after-track-submit-only'&&
   Array.isArray(bank.sections)&&bank.sections.length===2&&bank.sections[0]?.skill==='listen'&&bank.sections[1]?.skill==='read')
 }
 const ids=new Set(),sources=new Set()
 function visuals(v){
  requirePacket(own(v,['viewBox','objects'])&&JSON.stringify(v.viewBox)==='[100,72]'&&Array.isArray(v.objects)&&int(v.objects.length,1,6))
  const result=[]
  for(const o of v.objects){
   requirePacket(own(o,['token','x','y'])&&tokens.includes(o.token)&&int(o.x,10,90)&&int(o.y,13,59)&&
    result.every(p=>Math.abs(p.x-o.x)>=16||Math.abs(p.y-o.y)>=26))
   result.push({token:o.token,x:o.x,y:o.y})
  }
  return result
 }
 function project(t,skill){
  const listen=skill==='listen',picture=t.type==='picture',table=t.type==='notice'
  const f=['id','type','skill','topic','backStep','prompt','options','correctIndex','why','distractors','review',
   ...(mock?['afterSubmit','surfaceLanguage','reviewLabel']:[])]
  requirePacket(own(t,listen?[...f,'audio',...(picture?['visualDimension']:[])]:[...f,table?'table':'text'])&&
   t.skill===skill&&types[skill].includes(t.type)&&typeof t.id==='string'&&new RegExp('^'+(listen?'l':'r')+no+'-[0-9]{2}$').test(t.id)&&
   !ids.has(t.id)&&str(t.topic,100)&&str(t.prompt,170)&&str(t.why,255)&&int(t.backStep,1,l.steps.length)&&
   Array.isArray(t.distractors)&&t.distractors.length===4&&t.distractors.every(s=>str(s,180))&&
   Array.isArray(t.review)&&int(t.review.length,1,4)&&new Set(t.review).size===t.review.length&&t.review.every(x=>int(x,117,no))&&
   Array.isArray(t.options)&&t.options.length===4&&int(t.correctIndex,0,3))
  ids.add(t.id)
  let feedbackPrompt
  if(mock){
   const a=t.afterSubmit
   requirePacket(t.surfaceLanguage==='ko'&&t.reviewLabel==='阶段 1 自练'&&
    own(a,['chinesePrompt','topic','explanation','perOption','typeLabel'])&&str(a.chinesePrompt,170)&&str(a.typeLabel,50)&&
    a.topic===t.topic&&a.explanation===t.why&&JSON.stringify(a.perOption)===JSON.stringify(t.distractors)&&
    /[가-힣]/u.test(t.prompt)&&!/\p{Script=Han}/u.test(t.prompt))
   feedbackPrompt=a.chinesePrompt
  }
  if(picture)requirePacket(['position','quantity'].includes(t.visualDimension))
  const options=t.options.map(o=>{
   const names=picture?['label','visual']:['label']
   requirePacket(own(o,[...names,'id'])&&str(o.label,130)&&new RegExp('^'+t.id+'-opt-[1-4]$').test(o.id)&&
    (!mock||(/[가-힣]/u.test(o.label)&&!/\p{Script=Han}/u.test(o.label))))
   return {label:o.label,...(picture?{objects:visuals(o.visual)}:{})}
  })
  requirePacket(new Set(options.map(o=>k(o.label))).size===4&&options.every(o=>k(o.label))&&
   new Set(t.options.map(o=>o.id)).size===4)
  if(picture)requirePacket(new Set(options.map(o=>JSON.stringify(o.objects.slice().sort((a,b)=>a.x-b.x||a.y-b.y)))).size===4)
  let media,reading,identity
  if(listen){
   const a=t.audio
   requirePacket(own(a,['source','evidence','script','translation'])&&a.source==='tts'&&a.evidence===false&&
    str(a.translation,400)&&Array.isArray(a.script)&&int(a.script.length,1,4))
   const lines=a.script.map(o=>{
    requirePacket(own(o,['speaker','text'])&&['A','B'].includes(o.speaker)&&str(o.text,100)&&
     /[가-힣]/u.test(o.text)&&/^[가-힣0-9 ,.?!]+[.?!]$/u.test(o.text))
    return {speaker:o.speaker,text:o.text}
   })
   const script=lines.map(o=>o.text).join(' ')
   identity=k(script)
   requirePacket(identity!=='아이'&&!options.some(o=>k(o.label)===identity)&&!k(t.prompt).includes(identity))
   media={source:'tts',evidence:false,script,lines,translation:a.translation}
  }else if(table){
   const d=t.table
   requirePacket(own(d,['title','columns','rows'])&&str(d.title,72)&&/[가-힣]/u.test(d.title)&&Array.isArray(d.columns)&&
    int(d.columns.length,2,5)&&d.columns.every(x=>str(x,50))&&new Set(d.columns).size===d.columns.length&&
    Array.isArray(d.rows)&&int(d.rows.length,2,8)&&d.rows.every(r=>Array.isArray(r)&&r.length===d.columns.length&&r.every(x=>str(x,95))))
   identity=k([d.title,...d.columns,...d.rows.flat()].join(' '))
   reading={table:{title:d.title,columns:d.columns.slice(),rows:d.rows.map(r=>r.slice())}}
  }else{
   requirePacket(str(t.text,460)&&/[가-힣]/u.test(t.text))
   identity=k(t.text)
   reading={text:t.text}
  }
  if(mock&&reading)requirePacket(!/\p{Script=Han}/u.test(reading.text??[reading.table.title,...reading.table.columns,...reading.table.rows.flat()].join(' ')))
  requirePacket(identity&&!sources.has(identity))
  sources.add(identity)
  return {id:t.id,type:t.type,skill,topic:t.topic,prompt:t.prompt,options,correctIndex:t.correctIndex,why:t.why,
   distractors:t.distractors.slice(),review:t.review.slice(),backStep:t.backStep,...(feedbackPrompt?{feedbackPrompt}:{}),
   ...(media?{media}:{reading})}
 }
 const sections=(mock?bank.sections:[{skill:no===201?'listen':'read',items:bank.items}]).map(s=>{
  const count=rule[2][s.skill]
  requirePacket(count&&(!mock||(own(s,['skill','count','items'])&&s.count===count))&&Array.isArray(s.items)&&s.items.length===count)
  const items=s.items.map(t=>project(t,s.skill))
  const expected=no===201?[3,2,2,3]:no===202?[3,3,3,3]:s.skill==='listen'?[4,3,4,4]:[5,5,5,5]
  requirePacket(types[s.skill].every((type,i)=>items.filter(t=>t.type===type).length===expected[i]))
  return {skill:s.skill,items,seconds:mock?(s.skill==='listen'?720:1080):null}
 })
 return {id:bank.id,mock,sections,officialEvidence:false}
}

function createAssessmentSession(section,mock,storage,key){
 const modes=mock?['untimed','timed-practice','extended']:['untimed']
 const ids=new Set(section.items.map(i=>i.id)),listen=section.skill==='listen'
 const blank=()=>({mode:mock?'timed-practice':'untimed',phase:'ready',cursor:0,probe:false,startedAt:null,deadline:null,end:null,retake:false,answers:{}})
 const total=m=>m==='untimed'?null:section.seconds*(m==='extended'?1.5:1)*1000
 const ordinal=n=>[0,1,2,3,null].includes(n)
 let s=blank()
 try{
  const p=JSON.parse(storage.getItem(key))
  if(p&&modes.includes(p.mode)&&['ready','active','submitted'].includes(p.phase)&&Number.isInteger(p.cursor)&&
   p.cursor>=0&&p.cursor<section.items.length&&typeof p.probe==='boolean'&&typeof p.retake==='boolean'&&
   (p.phase==='ready'?p.startedAt===null:p.phase==='submitted'&&p.end==='unavailable'?p.startedAt===null:Number.isSafeInteger(p.startedAt)&&p.startedAt>0)&&
   p.deadline===(p.startedAt===null||total(p.mode)===null?null:p.startedAt+total(p.mode))&&
   (p.phase==='submitted'?['manual','timeout','unavailable'].includes(p.end):p.end===null)&&
   p.answers&&typeof p.answers==='object'&&!Array.isArray(p.answers)&&(p.phase!=='ready'||Object.keys(p.answers).length===0)){
   const answers={}
   for(const [id,e]of Object.entries(p.answers)){
    if(!ids.has(id)||!e||!Number.isInteger(e.heard)||e.heard<0||e.heard>(mock?1:2)||(!listen&&e.heard!==0)||
     !['open','answered','skipped','unmeasured'].includes(e.status)||!ordinal(e.selected)||!ordinal(e.choice)||
     (e.status==='answered'&&(e.choice===null||(listen&&e.heard===0)))||
     (e.status!=='answered'&&e.choice!==null)||(!listen&&e.status==='unmeasured'))throw Error('Invalid local practice')
    answers[id]={heard:e.heard,status:e.status,selected:e.selected,choice:e.choice}
   }
   s={mode:p.mode,phase:p.phase,cursor:p.cursor,probe:p.probe,startedAt:p.startedAt,deadline:p.deadline,end:p.end,retake:p.retake,answers}
  }
 }catch{}
 const entry=id=>s.answers[id]??{heard:0,status:'open',selected:null,choice:null}
 const save=()=>{try{storage.setItem(key,JSON.stringify(s))}catch{}}
 const update=(id,fields)=>{if(ids.has(id)){s.answers[id]={...entry(id),...fields};save()}}
 function recordAudio(id,ok){
  if(!listen||!ids.has(id)||s.phase!=='active')return null
  const e=entry(id)
  if(e.status==='answered'||e.heard>=(mock?1:2))return null
  // A failed replay does not invalidate a previous complete listen or its selection.
  if(ok||e.heard)update(id,{status:'open',heard:e.heard+Number(ok)})
  else update(id,{status:'unmeasured',selected:null,choice:null})
  return entry(id)
 }
 function finish(reason){
  if(s.phase==='submitted')return false
  s.phase='submitted';s.end=reason;save();return true
 }
 const expire=(now=Date.now())=>s.phase==='active'&&s.deadline!==null&&now>=s.deadline&&finish('timeout')
 function start(mode,now=Date.now()){
  if(s.phase!=='ready'||!modes.includes(mode)||(mock&&listen&&!s.probe))return false
  s.mode=mode;s.phase='active';s.startedAt=now;s.deadline=total(mode)===null?null:now+total(mode);save()
  return true
 }
 function commit(id,now=Date.now()){
  if(!ids.has(id)||s.phase!=='active'||expire(now))return false
  const r=entry(id)
  if(r.selected===null||!ordinal(r.selected)||(!mock&&r.status==='answered')||(listen&&(!r.heard||r.status==='unmeasured')))return false
  update(id,{status:'answered',choice:r.selected})
  return true
 }
 function restart(){
  const {probe,retake,phase}=s
  s={...blank(),probe,retake:retake||phase==='submitted'}
  save()
 }
 function metrics(items=section.items){
  const out={answered:0,right:0,skipped:0,unanswered:0,unmeasured:0}
  for(const t of items){
   const e=entry(t.id)
   if(e.status==='answered'){out.answered++;if(e.choice===t.correctIndex)out.right++}
   // Untouched questions and expired/unconfirmed selections are not
   // playback failures. Mark explicitly abandoned or unavailable audio only.
   else if(listen&&(s.end==='unavailable'||e.status==='unmeasured'))out.unmeasured++
   else if(e.status==='skipped')out.skipped++
   else out.unanswered++
  }
  return out
 }
 return {get:()=>s,entry,save,update,recordAudio,finish,expire,start,commit,restart,metrics}
}

function mountAssessmentPractice(lesson,active,{esc,markKo,playClip,stopSound,goBackStep,practicePreview=false,onTrackPhase}){
 const bank=lesson.assessmentPractice
 const labels={reply:'选下句',place:'辨场所',theme:'找主题',picture:'听音选图',blank:'选词填空',notice:'读图表/告示',detail:'核对细节'}
 const shapes={
  book:'<rect x="-8" y="-9" width="16" height="18" rx="2"/><path d="M-4-8v16m3-12h5m-5 4h5"/>',
  bag:'<rect x="-8" y="-6" width="16" height="16" rx="3"/><path d="M-4-6v-3h8v3m-12 6h16"/>',
  bottle:'<path d="M-3-11h6v5l3 4v12H-6V-2l3-4zM-6 2h12"/>',
  cup:'<path d="M-7-7H5v9q0 7-6 7t-6-7zM5-5h2q5 0 3 5-1 3-5 2"/>',
  pencil:'<path d="M-8 5 4-8l4 4L-4 9l-5 1zM1-5l4 4"/>',
  apple:'<path d="M0-5C-17-13-7 18 0 8c7 10 17-21 0-13zM0-5q1-7 5-7"/>',
  door:'<rect x="-7" y="-11" width="14" height="22" rx="1"/><circle cx="4" cy="2" r="0.8"/>'
 }
 const figure=objects=>'<svg viewBox="0 0 100 72" focusable="false" aria-hidden="true" class="assess-drawing">'+
  objects.map(o=>'<g transform="translate('+o.x+' '+o.y+')" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round">'+shapes[o.token]+'</g>').join('')+'</svg>'
 const readingTable=d=>'<table class="assess-table"><caption>'+markKo(d.title)+'</caption><thead><tr>'+
  d.columns.map(h=>'<th scope="col">'+markKo(h)+'</th>').join('')+'</tr></thead><tbody>'+
  d.rows.map(r=>'<tr>'+r.map((c,i)=>i===0?'<th scope="row">'+markKo(c)+'</th>':'<td>'+markKo(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 const storage=practicePreview?{getItem:()=>null,setItem:()=>{}}:{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)}
 const buttons=s=>'<div class="line actions assess-actions">'+s+'</div>'
 const button=(action,name,disabled=false,primary=false)=>'<button type="button" class="'+(primary?'primary':'back')+'" data-assess-'+action+
  (disabled?' disabled':'')+'>'+esc(name)+'</button>'
 function makeTrack(section){
  const {items,skill}=section,listen=skill==='listen',name=listen?'听力':'阅读'
  let hash=2166136261
  for(const ch of JSON.stringify(section))hash=Math.imul(hash^ch.charCodeAt(0),16777619)
  const key='hangul-step.assessment.v1:'+lesson.lessonId+':'+lesson.edition+':'+(hash>>>0).toString(16)+':'+skill
  const session=createAssessmentSession(section,bank.mock,storage,key)
  let host,tick,busy=false,epoch=0,message=''
  const item=()=>items[session.get().cursor]
  const live=()=>active()&&host?.isConnected
  function stop(){
   ++epoch
   if(busy){busy=false;stopSound()}
  }
  function remaining(){
   const end=session.get().deadline
   if(end===null)return '无时限'
   const left=Math.max(0,Math.ceil((end-Date.now())/1000))
   return Math.floor(left/60)+' 分 '+left%60+' 秒'
  }
  function feedback(q,e){
   if(e.status!=='answered')return ''
   const right=e.choice===q.correctIndex
   const c=practicePreview?q.trialCoaching:null
   const coach=c?'<div data-assess-trial-coaching><p><strong>文段中文：</strong>'+esc(c.translation)+'</p><ol>'+
    c.labels.map((label,i)=>'<li><strong>'+esc(label)+'</strong>：'+esc(c.feedback[i])+'</li>').join('')+'</ol></div>':''
   return '<section tabindex="-1" data-assess-item-feedback class="'+(right?'good':'bad')+'">'+
    (q.feedbackPrompt?'<p><strong>题意：</strong>'+esc(q.feedbackPrompt)+'</p>':'')+
    '<p><strong>'+(right?'选对了：':'应选：')+
    '</strong>'+markKo(q.options[q.correctIndex].label)+'</p><p>'+markKo(q.why)+'</p>'+
    (right?'':'<p>'+markKo(q.distractors[e.choice])+'</p>')+
    coach+(q.media?'<div data-assess-transcript><p><strong>韩语原文</strong></p>'+
     q.media.lines.map(v=>'<p><strong>'+v.speaker+'：</strong><span lang="ko">'+esc(v.text)+'</span></p>').join('')+
     '<p><strong>中文对照：</strong>'+esc(q.media.translation)+'</p></div>':'')+
    '<p>回练：'+q.review.filter(n=>n!==lesson.no).map(n=>'<a href="#lesson/'+n+'">第 '+n+' 课</a>').join('、')+
    ' <button type="button" class="back" data-assess-back="'+q.backStep+'">本课第 '+q.backStep+' 步</button></p></section>'
  }
  function reviewQueue(){
   const queue=new Map()
   for(const q of items){
    const e=session.entry(q.id)
    if(e.status!=='answered'||e.choice===q.correctIndex)continue
    for(const n of q.review){
     if(!queue.has(n))queue.set(n,{count:0,topics:new Set()})
     const row=queue.get(n)
     row.count++;row.topics.add(q.topic)
    }
   }
   const rows=[...queue.entries()].sort(([a,x],[b,y])=>y.count-x.count||a-b)
   return '<section data-assess-review-list aria-label="知识点回看清单"><h5>知识点回看清单</h5>'+
    (rows.length?'<p>仅据本轨已确认的错题推荐回练；跳过、未答、未测不计。'+
     (listen?'合成音仅供自练参考。':'')+'</p><ol>'+rows.map(([n,row])=>
      '<li data-review-lesson="'+n+'" data-review-count="'+row.count+'"><a href="#lesson/'+n+'">第 '+n+' 课</a>'+
      '（关联 '+row.count+' 道错题）：'+[...row.topics].map(esc).join('；')+'</li>').join('')+'</ol>':
     '<p>没有已确认的错题可供推荐回练。未答或未测不等于已掌握。</p>')+'</section>'
  }
  function result(){
   const s=session.get(),m=session.metrics(),scored=!practicePreview&&m.answered>0&&(!listen||!m.unmeasured)
   const banner=practicePreview?'逐题核对自己的本次作答。不统计正确率，也不记入正式结果。':scored?'本轨正确 '+m.right+' / '+m.answered+'（已提交的题）':
    listen&&m.unmeasured?'含听力未测项；不估分、不补成错题。':'无已提交答案，不给分。'
   const end=s.end==='timeout'?'时间到，只收已确认的答案。':s.end==='unavailable'?'这次没有测听力。':'本轨已提交。'
   const mode={untimed:'无时限',extended:'延长 1.5 倍','timed-practice':'计时自练'}[s.mode]
   const counters=v=>'已答 '+v.answered+'，跳过 '+v.skipped+'，未答 '+v.unanswered+'，未测 '+v.unmeasured
   const parts=[...new Set(items.map(i=>i.type))].map(type=>{
    const t=session.metrics(items.filter(q=>q.type===type))
    return '<li>'+labels[type]+'：'+counters(t)+(scored&&t.answered?'，本组 '+t.right+' / '+t.answered+' 正确':'')+'</li>'
   }).join('')
   return '<div tabindex="-1" data-assess-result><h4>本轨结果 · '+name+'</h4><p>'+end+'</p>'+
    '<div data-assess-summary data-ended="'+s.end+'" data-answered="'+m.answered+'" data-unanswered="'+m.unanswered+
    '" data-skipped="'+m.skipped+'" data-unmeasured="'+m.unmeasured+'"'+(scored?' data-right="'+m.right+'"':'')+'>'+
    '<p>'+banner+'</p><p>'+mode+'；'+counters(m)+'。</p>'+
    (s.retake?'<p>复练：之前已接触解析，不作为独立首测。</p>':'')+'<ul>'+parts+'</ul></div>'+
    (bank.mock&&!bank.readiness&&!practicePreview?reviewQueue():'')+items.map((q,i)=>{
     const e=session.entry(q.id)
     const verdict=e.status==='answered'?(practicePreview?'已确认':e.choice===q.correctIndex?'答对':'答错'):
      listen&&(s.end==='unavailable'||e.status==='unmeasured')?'未测':e.status==='skipped'?'已跳过':'未答'
     return '<details data-assess-item-result="'+q.id+'"><summary>第 '+(i+1)+' 题 · '+labels[q.type]+' · '+verdict+'</summary>'+feedback(q,e)+'</details>'
    }).join('')+'<p>只有本站自练结果，不是 TOPIK 官方分数或等级。</p>'+
    (practicePreview?'':buttons(button('restart','重练本轨（不是首测）')) )+'</div>'
  }
  function render(focus){
   if(!live())return
   const s=session.get(),q=item(),e=session.entry(q.id),done=!bank.mock&&e.status==='answered'
   host.dataset.phase=s.phase
   const heading='<h3 tabindex="-1" data-assess-heading>'+name+' · '+items.length+' 题</h3>'
   const status='<p data-assess-status tabindex="-1" role="status" aria-atomic="true">'+esc(message)+'</p>'
   if(s.phase==='submitted')host.innerHTML=heading+result()
   else if(s.phase==='ready'){
    host.innerHTML=heading+'<p>'+(listen?'随站预制合成音；先听完，才能看选项。':'独立阅读，不需要音频。')+
     (bank.mock?' 本轨提交前不揭答案和解析。':'')+'</p>'+
     (bank.mock?'<label>学习时间 <select data-assess-mode><option value="untimed">无时限</option>'+
      '<option value="timed-practice">计时自练（'+section.seconds/60+' 分钟）</option>'+
      '<option value="extended">延长 1.5 倍（'+section.seconds/40+' 分钟）</option></select></label>':'')+
     status+buttons((listen&&bank.mock?button('probe',s.probe?'再试听一次':'先试听一个无关词',busy):'')+
      button('start','开始'+name,busy||(listen&&bank.mock&&!s.probe),true)+
      (listen&&bank.mock?button('abandon-listen','不测听力，继续读写'):''))
    const picker=host.querySelector('[data-assess-mode]')
    if(picker){picker.value=s.mode;picker.onchange=()=>{s.mode=picker.value;session.save()}}
   }else{
    const allowed=!listen||(!busy&&e.heard>0&&e.status!=='unmeasured')
    host.innerHTML='<h3 tabindex="-1" data-assess-heading>'+name+' · 第 '+(s.cursor+1)+' / '+items.length+' 题'+(bank.mock?'':' · '+labels[q.type])+'</h3>'+
     (s.deadline===null?'<p>无时限</p>':'<p>剩余 <span aria-hidden="true" data-assess-countdown>'+remaining()+'</span> '+button('time','查询剩余时间')+'</p>')+
     '<p>'+markKo(q.prompt)+'</p>'+
     (q.reading?.text?'<p lang="ko" data-assess-passage>'+esc(q.reading.text)+'</p>':q.reading?.table?readingTable(q.reading.table):'')+
     (listen?buttons(button('play',e.heard?'再听一遍（常速）':'播放本题（常速）',busy||done||e.heard>=(bank.mock?1:2),true)):'')+status+
     (allowed?'<fieldset><legend>选择一项，再确认</legend>'+q.options.map((o,i)=>
      '<label class="assess-option"><input type="radio" name="assess-'+q.id+'" data-assess-choice="'+i+'"'+
      (e.selected===i?' checked':'')+(done?' disabled':'')+'><span>'+markKo(o.label)+'</span>'+
      (o.objects?figure(o.objects):'')+'</label>').join('')+'</fieldset>'+
      buttons(button('commit',bank.mock?'确认本题':'检查本题',done||e.selected===null,true)):
      '<p>完整听完后才开放本题选项。</p>')+
     (done?feedback(q,e)+(practicePreview?'':buttons(button('review-item','重做本题（复练）'))):
      bank.mock&&e.status==='answered'?'<p>本题已确认，提交本轨后再核对。</p>':'')+
     buttons(button('prev','上一题',s.cursor===0)+button('skip','跳过本题',e.status==='answered')+
      button('next','下一题',s.cursor===items.length-1)+button('submit-track','提交本轨并查看解析'))
    for(const r of host.querySelectorAll('[data-assess-choice]'))r.onchange=()=>{
     if(!live()||!r.checked||expire())return
     session.update(q.id,{selected:Number(r.dataset.assessChoice)})
     host.querySelector('[data-assess-commit]').disabled=false
    }
   }
   onTrackPhase?.(skill,s.phase)
   host.querySelector(focus||'[data-assess-focus-placeholder]')?.focus({preventScroll:true})
  }
  function expire(){
   if(!session.expire())return false
   stop();message=''
   render('[data-assess-result]')
   return true
  }
  function move(i){
   if(i<0||i>=items.length)return
   stop();message=''
   session.get().cursor=i;session.save();render('[data-assess-heading]')
  }
  function play(probe){
   const q=item(),before=session.entry(q.id)
   if(busy||(!probe&&(!listen||before.status==='answered'||before.heard>=(bank.mock?1:2))))return
   busy=true;message=probe?'试听中…':'正在播放，请听完…'
   const id=++epoch
   render('[data-assess-status]')
   playClip(probe?'아이':q.media.script,1,ok=>{
    if(id!==epoch||!live()||expire())return
    const keep=host.contains(document.activeElement)
    busy=false
    const r=probe?null:session.recordAudio(q.id,Boolean(ok))
    message=ok?(probe?'试听完整播放。':'本题已完整播放，可以作答。'):
     r?.heard?'此次重听没有完整播放；先前已完整听过，可以继续作答。':
     '音频没有完整播放，听力未测。可重试、跳过或独立阅读。'
    if(probe){session.get().probe=ok;session.save()}
    const focus=probe?(ok?'[data-assess-start]':'[data-assess-probe]'):
     r?.heard?(r.selected===null?'[data-assess-choice]':'[data-assess-commit]'):'[data-assess-play]'
    render(keep?focus:null)
   },{maxPlaybackMs:39000,clipSeconds:[0.25,35]})
  }
  function activate(event){
   const b=event.target.closest('button')
   if(!b||b.disabled||!live()||expire())return
   const d=b.dataset,s=session.get(),q=item(),e=session.entry(q.id)
   if(d.assessProbe!==undefined&&listen&&s.phase==='ready'){play(true);return}
   if(d.assessStart!==undefined&&session.start(s.mode)){message='';render('[data-assess-heading]');return}
   if(d.assessAbandonListen!==undefined&&listen&&s.phase==='ready'){
    stop();session.finish('unavailable');render('[data-assess-result]');return
   }
   if(!practicePreview&&d.assessRestart!==undefined&&s.phase==='submitted'){session.restart();message='';render('[data-assess-heading]');return}
   if(d.assessBack!==undefined){goBackStep(Number(d.assessBack));return}
   if(s.phase!=='active')return
   if(d.assessPlay!==undefined&&listen){play(false);return}
   if(d.assessTime!==undefined)host.querySelector('[data-assess-status]').textContent='本轨剩余 '+remaining()
   else if(d.assessPrev!==undefined)move(s.cursor-1)
   else if(d.assessNext!==undefined)move(s.cursor+1)
   else if(d.assessSkip!==undefined&&e.status!=='answered'){
    stop();session.update(q.id,{status:listen&&!e.heard?'unmeasured':'skipped',selected:null,choice:null})
    if(s.cursor+1<items.length)move(s.cursor+1)
    else{message='本题已跳过。';render('[data-assess-heading]')}
   }else if(d.assessCommit!==undefined&&!busy){
    if(!session.commit(q.id)){
     if(session.get().phase==='submitted')render('[data-assess-result]')
     return
    }
    message=bank.mock?'本题已确认。':'本题解析已展开。'
    render(bank.mock?(s.cursor===items.length-1?'[data-assess-submit-track]':'[data-assess-next]'):'[data-assess-item-feedback]')
   }else if(!practicePreview&&d.assessReviewItem!==undefined&&!bank.mock&&e.status==='answered'){
    s.retake=true
    session.update(q.id,{heard:0,status:'open',selected:null,choice:null})
    message='复练，不算独立首测。';render('[data-assess-heading]')
   }else if(d.assessSubmitTrack!==undefined){
    stop();session.finish('manual');message='';render('[data-assess-result]')
   }
  }
  return target=>{
   host=target;host.onclick=activate
   clearInterval(tick)
   if(!expire())render()
   tick=setInterval(()=>{
    if(!target.isConnected||!active()){clearInterval(tick);return}
    if(!expire()){
     const t=host.querySelector('[data-assess-countdown]')
     if(t)t.textContent=remaining()
    }
   },500)
  }
 }
 const mounts=bank.sections.map(makeTrack)
 return host=>{
  host.innerHTML='<h2>'+(bank.mock?'独立模拟 · 听读分开':'原创题型自练')+'</h2>'+
   '<p class="tip">'+(practicePreview?'本次阅读只练已学内容；不保存作答记录，刷新后不保留。':
    '合成音与选择题只是本站自练，不是官方考试；不计本课完成，不自动开放下一阶段。')+'</p>'+
   (bank.sections.some(s=>s.skill==='listen')?'<p>本站不提前显示备选，先完整听音；这里的页面呈现不是官方试卷界面的复制。</p>':'')+
   bank.sections.map(s=>'<section class="card pad assess-track" data-assessment-track="'+s.skill+'" aria-label="'+
    (s.skill==='listen'?'听力轨':'阅读轨')+'"></section>').join('')
  mounts.forEach((mount,i)=>mount(host.querySelector('[data-assessment-track="'+bank.sections[i].skill+'"]')))
 }
}
