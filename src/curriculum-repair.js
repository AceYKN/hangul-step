// Supplementary copy editing only. No classroom completion/retention store.
function projectRepairPractice(data,lesson,requirePacket){
 const only=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&
  Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k))
 const plain=(s,max)=>typeof s==='string'&&s===s.trim().normalize('NFC')&&
  s.length>0&&s.length<=max&&!/[<>&\p{Cc}\p{Cf}]/u.test(s)
 const id=s=>typeof s==='string'&&/^[a-z][a-z0-9-]{2,31}$/.test(s)
 const sentence=s=>plain(s,140)&&/^[가-힣0-9]+(?:,? [가-힣0-9]+)*[.?]$/u.test(s)
 const keys=new Set()
 requirePacket(lesson.lessonNo===197&&lesson.lessonId==='l1-clinic-negation-hon'&&
  only(data,['version','kind','evidence','prompt','groups'])&&data.version===1&&data.kind==='eight-repair-cues'&&
  data.evidence===false&&plain(data.prompt,300)&&Array.isArray(data.groups)&&data.groups.length===2)
 const groups=data.groups.map(g=>{
  requirePacket(only(g,['id','title','lines'])&&id(g.id)&&!keys.has(g.id)&&plain(g.title,110)&&
   Array.isArray(g.lines)&&g.lines.length===4)
  keys.add(g.id)
  const lines=g.lines.map(t=>{
   requirePacket(only(t,['id','tag','context','error','answer','reason','backStep'])&&id(t.id)&&!keys.has(t.id)&&
    plain(t.tag,55)&&plain(t.context,180)&&sentence(t.error)&&sentence(t.answer)&&t.error!==t.answer&&
    plain(t.reason,220)&&Number.isInteger(t.backStep)&&t.backStep>=1&&t.backStep<=lesson.steps.length)
   keys.add(t.id)
   return {id:t.id,tag:t.tag,context:t.context,error:t.error,answer:t.answer,reason:t.reason,backStep:t.backStep}
  })
  return {id:g.id,title:g.title,lines}
 })
 const lines=groups.flatMap(g=>g.lines)
 const compact=s=>s.replace(/[^가-힣]/gu,'')
 requirePacket(new Set(lines.map(t=>compact(t.answer))).size===8)
 for(const t of lines){
  const hidden=compact(t.answer)
  const publicText=[data.prompt,...groups.map(g=>g.title),...lines.flatMap(q=>[q.tag,q.context])]
  requirePacket(!publicText.some(s=>compact(s).includes(hidden)))
  // An erroneous line intentionally differs only in whitespace in some
  // items. Never use that exception for another item's answer.
  for(const q of lines)if(q.id!==t.id)
   requirePacket(![q.error,q.reason].some(s=>compact(s).includes(hidden)))
 }
 return {prompt:data.prompt,groups}
}

function createRepairPractice(lesson,active,{esc,markKo,goBackStep}){
 const data=lesson.repairPractice
 const key='hangul-step.repair-notes.v1:'+lesson.lessonId+':'+lesson.edition+':'+clipPath(JSON.stringify(data)).split('/').at(-1)
 const state=new Map(),sent=s=>typeof s==='string'&&s.length<=140&&/^[가-힣0-9 .,?]*$/u.test(s)
 for(const t of data.groups.flatMap(g=>g.lines)){
  let saved
  try{saved=JSON.parse(localStorage.getItem(key+':'+t.id))}catch{}
  const draft=sent(saved?.draft)?saved.draft:''
  const result=saved?.result==='right'&&draft===t.answer?'right':saved?.result==='model'&&draft.trim()&&draft!==t.answer?'model':
   saved?.result==='wrong'&&draft.trim()&&draft!==t.answer?'wrong':'draft'
  state.set(t.id,{draft,result})
 }
 return host=>{
  if(!host?.isConnected||!active())return
  host.innerHTML='<h2>改一份便笺 · 八处订正 · 选练</h2><p>'+markKo(data.prompt)+'</p>'+
   '<p class="tip">每处独立检查，仅本地续练，不计正式成绩。</p>'+data.groups.map(g=>
    '<section aria-label="'+esc(g.title)+'"><h3>'+esc(g.title)+'</h3>'+g.lines.map(t=>
     '<div class="card pad cur-repair-line" data-repair-id="'+t.id+'"><p><strong>'+esc(t.tag)+'</strong> · '+markKo(t.context)+'</p>'+
     '<p>待改：<span lang="ko">'+esc(t.error)+'</span></p>'+
     '<label for="'+t.id+'">写整句，只改这一处</label>'+
     '<input class="cur-input" lang="ko" id="'+t.id+'" maxlength="140" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">'+
     '<div class="line actions"><button type="button" class="back" data-repair-copy>把待改句放进输入框</button>'+
     '<button type="button" class="primary" data-repair-check>检查这一处</button></div>'+
     '<p role="status" aria-atomic="true"></p><div data-repair-feedback></div></div>').join('')+'</section>').join('')
  for(const t of data.groups.flatMap(g=>g.lines)){
   const card=host.querySelector('[data-repair-id="'+t.id+'"]'),s=state.get(t.id)
   const input=card.querySelector('input'),notice=card.querySelector('[role=status]'),body=card.querySelector('[data-repair-feedback]')
   let composing=false
   input.value=s.draft
   const save=()=>{try{localStorage.setItem(key+':'+t.id,JSON.stringify(s))}catch{}}
   const {guard,check}=bindIme(input,notice)
   function render(){
    if(s.result==='draft'){body.replaceChildren();return}
    const right=s.result==='right',model=s.result==='model'
    body.innerHTML='<div class="'+(right?'good':model?'tip':'bad')+'">'+
     '<p tabindex="-1" data-repair-result><strong>'+(right?'这一处改对了。':model?'本处参考改法：':'这一处还不符合要求。')+
     '</strong> '+markKo(t.reason)+'</p>'+
     (model?'<p lang="ko" data-repair-model>'+esc(t.answer)+'</p>':'')+'</div>'+
     '<div class="line actions"><button type="button" class="back" data-repair-back>回看第 '+t.backStep+' 步</button>'+
     (s.result==='wrong'?'<button type="button" class="back" data-repair-show>看这一处的改法</button>':'')+'</div>'
    guard(body.querySelector('[data-repair-back]'),()=>goBackStep(t.backStep))
    const reveal=body.querySelector('[data-repair-show]')
    if(reveal)guard(reveal,()=>{
     if(!active()||s.result!=='wrong')return
     s.result='model';save();render()
     body.querySelector('[data-repair-result]').focus({preventScroll:true})
    })
   }
   function changed(){
    if(!active())return
    const v=input.value.normalize('NFC')
    s.draft=sent(v)?v:''
    s.result='draft';save();render()
   }
   input.addEventListener('compositionstart',()=>{composing=true})
   input.addEventListener('compositionend',()=>{composing=false;changed()})
   input.addEventListener('input',e=>{if(!e.isComposing&&!composing)changed()})
   input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229&&!composing)e.preventDefault()})
   guard(card.querySelector('[data-repair-copy]'),()=>{
    if(!active())return
    input.value=t.error;changed();input.focus()
   })
   check(card.querySelector('[data-repair-check]'),text=>{
    if(!active())return
    s.draft=text
    s.result=text===t.answer?'right':'wrong'
    notice.textContent=s.result==='right'?'这一处正确。':text.replace(/ /gu,'')===t.answer.replace(/ /gu,'')?
     '韩文字块相同，请核对分写。':'先保留没有错的成分，再核对指定的一处。'
    save();render()
   })
   render()
  }
 }
}
