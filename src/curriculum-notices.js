// Optional authored notices. The reader does not receive an assessment
// store, audio player, or lesson-completion callback.
function projectNoticePractice(source,lesson,requirePacket){
 const plain=(s,max)=>typeof s==='string'&&s===s.trim()&&s===s.normalize('NFC')&&
  s.length>0&&s.length<=max&&!/[<>\u0000-\u001f\u007f-\u009f]/u.test(s)
 const ko=s=>plain(s,320)&&/^[가-힣]+(?:[.,?]? [가-힣]+)*[.?]$/u.test(s)
 const bridge=lesson.lessonNo===200&&lesson.lessonId==='l1-reading-listening-bridge'
 requirePacket((bridge||(lesson.lessonNo===194&&lesson.lessonId==='l1-scene-phone-msg'))&&
  source?.version===1&&source.kind==='notice-actions'&&source.officialEvidence===false&&
  Array.isArray(source.items)&&source.items.length===2)
 const ids=bridge?['read-lib-hours','read-change']:['notice-shop','notice-parcel']
 const items=source.items.map((item,i)=>{
  requirePacket(item?.id===ids[i]&&plain(item.prompt,140)&&ko(item.text)&&plain(item.translation,360)&&
   Number.isInteger(item.backStep)&&item.backStep>=1&&item.backStep<=lesson.steps.length&&
   Array.isArray(item.choices)&&item.choices.length===3&&Number.isInteger(item.correctIndex)&&
   item.correctIndex>=0&&item.correctIndex<item.choices.length)
  const choices=item.choices.map(o=>{
   requirePacket(plain(o?.label,72)&&plain(o.feedback,160))
   return {label:o.label,feedback:o.feedback}
  })
  requirePacket(new Set(choices.map(o=>o.label)).size===choices.length)
  return {id:item.id,prompt:item.prompt,text:item.text,translation:item.translation,
   backStep:item.backStep,choices,correctIndex:item.correctIndex}
 })
 return {items,...(bridge?{bridge:true}:{})}
}
function createNoticePractice(practice,active){
 const state=new Map(practice.items.map(t=>[t.id,{selection:null,mode:'open'}]))
 return host=>{
  if(!host?.isConnected||!active())return
  const doc=host.ownerDocument
  function el(parent,tag,attributes={},text){
   const node=doc.createElement(tag)
   for(const [key,value] of Object.entries(attributes))node.setAttribute(key,value)
   if(text!==undefined)node.textContent=text
   parent.append(node)
   return node
  }
  function button(parent,name,action,title){
   const t=el(parent,'button',{class:action==='submit'?'primary':'back',type:action==='submit'?'submit':'button',
    ['data-notice-'+action]:''},name)
   if(title)t.setAttribute('aria-label',name+' · '+title)
   return t
  }
  function card(item,idx){
   const card=el(host,'section',{'data-notice-id':item.id,'aria-labelledby':item.id+'-heading',class:'cur-notice-item'})
   const s=state.get(item.id)
   const redraw=(focus)=>{
    if(!card.isConnected||!active())return
    card.replaceChildren()
    const title=practice.bridge?'短文 '+(idx===0?'A':'B'):(idx===0?'商店营业公告':'包裹领取通知')
    const h=el(card,'h3',{id:item.id+'-heading',tabindex:'-1'},'第 '+(idx+1)+' 条 · '+title)
    if(s.mode!=='skipped'){
     el(card,'p',{lang:'ko',class:'cur-notice-text','data-notice-text':''},item.text)
    }
    if(s.mode==='answered'){
     el(card,'p',{},item.prompt)
     const hit=s.selection===item.correctIndex
     const pane=el(card,'div',{class:hit?'good':'bad','data-notice-reveal':'',tabindex:'-1'})
     el(pane,'p',{},'你的选择：'+item.choices[s.selection].label)
     el(pane,'p',{},'应选：'+item.choices[item.correctIndex].label)
     el(pane,'p',{},item.choices[s.selection].feedback)
     if(!hit)el(pane,'p',{},item.choices[item.correctIndex].feedback)
     el(pane,'p',{'data-notice-translation':''},(practice.bridge?'短文译文：':'公告译文：')+item.translation)
     el(pane,'p',{},'想回看重点？本课第 '+item.backStep+' 步。')
     button(card,'重做这条','reset',title).onclick=reset
    }else if(s.mode==='skipped'){
     el(card,'p',{tabindex:'-1','data-notice-skipped':'',class:'tip'},(practice.bridge?'已跳过这篇短文。不计入本课进度。':'已跳过这条公告。不计入本课进度。'))
     button(card,'打开这条','reset',title).onclick=reset
    }else{
     const form=el(card,'form',{'aria-label':'作答 · '+title})
     const group=el(form,'fieldset')
     el(group,'legend',{},item.prompt)
     const buttons=el(form,'div',{class:'cur-notice-actions'})
     const commit=button(buttons,'提交选择','submit',title)
     commit.disabled=s.selection===null
     const skip=button(buttons,'跳过这条','skip',title)
     for(const [i,o] of item.choices.entries()){
      const row=el(group,'label',{class:'cur-notice-choice'})
      const input=el(row,'input',{type:'radio',name:item.id,value:String(i)})
      input.checked=s.selection===i
      el(row,'span',{},o.label)
      input.onchange=()=>{
       if(!card.isConnected||!active()||s.mode!=='open'||!input.checked)return
       s.selection=i
       commit.disabled=false
      }
     }
     form.onsubmit=event=>{
      event.preventDefault()
      if(!card.isConnected||!active()||s.mode!=='open'||s.selection===null)return
      s.mode='answered'
      redraw('[data-notice-reveal]')
     }
     skip.onclick=()=>{
      if(!card.isConnected||!active()||s.mode!=='open')return
      s.selection=null
      s.mode='skipped'
      redraw('[data-notice-skipped]')
     }
    }
    if(focus)(card.querySelector(focus)||h).focus({preventScroll:true})
   }
   function reset(){
    if(!card.isConnected||!active()||s.mode==='open')return
    s.selection=null
    s.mode='open'
    redraw('h3')
   }
   redraw()
  }
  host.replaceChildren()
  el(host,'h2',{},'公告阅读 · 选练')
  el(host,'p',{},'先读韩语公告，提交选项后再看译文与错因。两则可以分开做；不计分，也不影响当堂练习。')
  practice.items.forEach(card)
 }
}
