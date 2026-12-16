// Optional known-word drills. No references to course completion, transfer,
// review scheduling, or the listening/reading/writing evidence stores.
function createMorphologyWorkbook(lesson,active,{goBackStep,esc,markKo}){
 const {rows,columns,title,instructions}=lesson.morphologyPractice
 const revision=clipPath(JSON.stringify(lesson.morphologyPractice)).split('/').at(-1)
 const key='hangul-step.morphology.v1:'+lesson.lessonId+':'+lesson.edition+':'+revision
 let current=0,host
 const entries={}
 try{
  const saved=Number(localStorage.getItem(key+':row'))
  if(Number.isInteger(saved)&&saved>=0&&saved<rows.length)current=saved
 }catch{}
 function store(k,value){
  try{localStorage.setItem(key+':'+k,JSON.stringify(value))}catch{}
 }
 function entry(row,cell){
  const id=row.id+':'+cell.columnId
  if(!Object.hasOwn(entries,id)){
   const item={value:'',state:'draft',seen:false}
   try{
    const saved=JSON.parse(localStorage.getItem(key+':'+id))
    if(typeof saved?.value==='string'&&saved.value.length<=40&&/^[가-힣 ]*$/u.test(saved.value)){
     item.value=saved.value
     item.seen=saved.seen===true
     if(saved.state==='wrong'&&saved.value.trim()&&saved.value!==cell.answer)item.state='wrong'
     if(saved.state==='right'&&saved.value===cell.answer)item.state='right'
     if(saved.state==='model'&&item.seen)item.state='model'
    }
   }catch{}
   entries[id]=item
  }
  return entries[id]
 }
 function count(){
  return rows.reduce((sum,r)=>sum+r.cells.filter(c=>entry(r,c).state==='right').length,0)
 }
 function paint(move=false){
  if(!host?.isConnected||!active())return
  const row=rows[current],total=columns.length*rows.length
  host.innerHTML='<h2>'+esc(title)+' · 选练</h2><p>'+markKo(instructions)+'</p>'+
   '<p class="tip">这些是熟词变形自练，不是独立迁移或正式成绩，不影响本课完成。</p>'+
   '<div class="line cur-morph-nav"><label for="morph-row">选择练习行</label> '+
   '<select id="morph-row">'+rows.map((r,i)=>'<option value="'+i+'"'+(i===current?' selected':'')+'>'+
    (i+1)+' · '+esc(r.lemma)+'（'+esc(r.meaning)+'）</option>').join('')+'</select>'+
   '<button type="button" class="back" data-morph-prev'+(current===0?' disabled':'')+'>上一行</button>'+
   '<button type="button" class="back" data-morph-next'+(current===rows.length-1?' disabled':'')+'>下一行</button></div>'+
   '<h3 tabindex="-1" data-morph-row-title>第 '+(current+1)+' / '+rows.length+' 行 · '+markKo(row.lemma)+'（'+esc(row.meaning)+'）</h3>'+
   '<p>'+markKo(row.context)+'</p><p role="status" data-morph-total></p>'+
   '<div class="cur-morph-cells">'+columns.map((col,i)=>'<div class="card pad" data-morph-cell="'+i+'">'+
    '<label for="morph-cell-'+i+'"><strong>'+esc(col.label)+'</strong></label>'+
    '<input class="cur-input" id="morph-cell-'+i+'" lang="ko" maxlength="40" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" aria-describedby="morph-status-'+i+'">'+
    '<button type="button" class="primary" data-morph-check>检查这一格</button>'+
    '<p id="morph-status-'+i+'" role="status" aria-atomic="true"></p><div data-morph-feedback></div></div>').join('')+'</div>'
  const rowPicker=host.querySelector('#morph-row')
  const summary=host.querySelector('[data-morph-total]')
  const heading=host.querySelector('[data-morph-row-title]')
  let composing=null
  const updateCount=()=>{summary.textContent='已写对或订正 '+count()+' / '+total+' 格'}
  function select(i){
   if(!active()||!Number.isInteger(i)||i<0||i>=rows.length||i===current)return
   if(composing){
    rowPicker.value=String(current)
    composing.focus()
    return
   }
   current=i
   store('row',i)
   paint(true)
  }
  rowPicker.onchange=()=>select(Number(rowPicker.value))
  host.querySelector('[data-morph-prev]').onclick=()=>select(current-1)
  host.querySelector('[data-morph-next]').onclick=()=>select(current+1)
  for(const [i,c]of row.cells.entries()){
   const area=host.querySelector('[data-morph-cell="'+i+'"]')
   const input=area.querySelector('input'),button=area.querySelector('[data-morph-check]')
   const status=area.querySelector('[role="status"]'),feedback=area.querySelector('[data-morph-feedback]')
   const state=entry(row,c),id=row.id+':'+c.columnId
   const saved=()=>store(id,state)
   const {check,guard}=bindIme(input,status)
   input.value=state.value
   function render(){
    const outcome=state.state
    if(outcome==='draft'){
     feedback.replaceChildren()
     return
    }
    const note=outcome==='model'?'本格示例（继续输入是跟练）':outcome==='right'?
     (state.seen?'跟练写对了。':'这一格写对了。'):'还不对，先核对这一格。'
    feedback.innerHTML='<div class="'+(outcome==='right'?'good':outcome==='model'?'tip':'bad')+'">'+
     '<p tabindex="-1" data-morph-result><strong>'+note+'</strong> '+markKo(c.why)+'</p>'+
     (outcome==='model'?'<p lang="ko" data-morph-answer>'+esc(c.answer)+'</p>':'')+'</div>'+
     '<div class="line actions"><button type="button" class="back" data-morph-back>回看第 '+c.backStep+' 步</button>'+
     (outcome==='wrong'?'<button type="button" class="back" data-morph-show>看本格示例</button>':'')+'</div>'
    guard(feedback.querySelector('[data-morph-back]'),()=>goBackStep(c.backStep))
    const reveal=feedback.querySelector('[data-morph-show]')
    if(reveal)guard(reveal,()=>{
     if(state.state!=='wrong'||!active())return
     state.seen=true
     state.state='model'
     saved()
     render()
     feedback.querySelector('[data-morph-result]').focus({preventScroll:true})
    })
   }
   function changed(){
    if(!active())return
    const v=input.value.normalize('NFC')
    state.value=v.length<=40&&/^[가-힣 ]*$/u.test(v)?v:''
    state.state='draft'
    saved()
    render()
    updateCount()
   }
   input.addEventListener('compositionstart',()=>{composing=input})
   input.addEventListener('compositionend',()=>{if(composing===input)composing=null;changed()})
   input.addEventListener('input',e=>{if(!e.isComposing&&composing!==input)changed()})
   input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229&&composing!==input)e.preventDefault()})
   check(button,text=>{
    if(!active())return
    if(!/^[가-힣]+(?: +[가-힣]+)*$/u.test(text)){
     status.textContent='这格只写韩文变形，不加标点。写好后再检查。'
     return
    }
    state.value=text
    state.state=text===c.answer?'right':'wrong'
    status.textContent=state.state==='right'?'本格写法正确。':text.replace(/ /gu,'')===c.answer.replace(/ /gu,'')?
     '字块对了，核对中间是否只留一个空格。':'本格的词干或词尾不同，请核对提示。'
    saved()
    render()
    updateCount()
   })
   render()
  }
  updateCount()
  if(move)heading.focus()
 }
 return target=>{host=target;paint()}
}
