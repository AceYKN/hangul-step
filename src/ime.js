// Reading order: never split a raw IME value into screen keys first.
// For example, ㄱㅏㅄ and 값 yield the same keys, not the same spelling.
function imeText(raw){
 const text=raw.normalize('NFC')
 if(!text.trim())return {note:'先切到韩语键盘，打出完整的词，再点检查。'}
 if(/[\u1100-\u11ff\u3130-\u318f\ua960-\ua97f\ud7b0-\ud7ff\uffa0-\uffdc]/u.test(text))
   return {note:'还有字母没拼成整格。请用韩语输入法把它们组合好，或换用屏幕键盘。'}
 if(/[a-z]/i.test(text))return {note:'打出来的是英文字母吗？请切到韩语输入模式，删掉英文再试。'}
 if(!/[가-힣]/u.test(text)||/[^가-힣0-9 .,?]/u.test(text))
   return {note:'请检查有无换行、全角符号或多余的字符。这里只认现代韩文整格、数字、普通空格和半角标点。'}
 return {text}
}

// One binding per mounted field, outside any form. Neither Enter, blur,
// compositionend nor a delayed input event requests a check. Read the field,
// not event.data (which may contain just the last part of the word).
function bindIme(field,status){
 let composing=false
 const clear=()=>{status.textContent=''}
 field.addEventListener('compositionstart',()=>{composing=true;clear()})
 field.addEventListener('compositionend',()=>{composing=false;clear()})
 field.addEventListener('input',clear)
 field.addEventListener('beforeinput',e=>{
   if(!composing&&!e.isComposing&&['insertLineBreak','insertParagraph'].includes(e.inputType))e.preventDefault()
 })
 function guard(button,action){
   // In some browsers pointerdown blurs the field and ends composition
   // *before* click. Consume that press. A new gesture gets its own latch.
   let startedDuringComposition=false
   button.addEventListener('pointerdown',()=>{startedDuringComposition=composing})
   button.addEventListener('pointercancel',()=>{startedDuringComposition=false})
   button.addEventListener('keydown',e=>{
     if(e.key==='Enter'||e.key===' ')startedDuringComposition=composing||e.isComposing||e.keyCode===229
   })
   button.addEventListener('click',event=>{
     if(!field.isConnected||!button.isConnected)return
     const block=composing||startedDuringComposition
     startedDuringComposition=false
     if(block){
       status.textContent='刚才还在拼字，这次没执行。确认文字后请再点一次。若一直卡住，可刷新清空本题输入后重试。'
       return
     }
     action(event)
   })
 }
 return {guard,check:(button,accept)=>guard(button,event=>{
   const {text,note}=imeText(field.value)
   if(note){status.textContent=note;return}
   accept(text,event)
 })}
}

// Only completed, explicitly demonstrated headwords. These are copy
// demonstrations, separate from every lesson, quiz, review and score.
const imeExamples=[
 [36,'qo','先按开头，再按元音，两个字母就合成一格。'],
 [49,'clwm','前两键拼第一格，后两键拼第二格。中间不按空格。'],
 [52,'qkq','首尾按同一键。第二次按时，字母会排到这一格的底下。'],
 [83,'rkqt','最后两键先按 ㅂ 再按 ㅅ，一起写在格底。本站屏幕键盘把这两个字母合为一个 ㅄ 键。']
]
const imeExamplesFor=count=>imeExamples.filter(([n])=>n<=count)

function imePractice(index=0,soft=false){
 const options=imeExamplesFor(known())
 const [n,keys,cue]=options[index],l=course[n-1]
 const keycaps={q:'ㅂ',o:'ㅐ',c:'ㅊ',l:'ㅣ',w:'ㅈ',m:'ㅡ',k:'ㅏ',r:'ㄱ',t:'ㅅ'}
 const steps=[...keys].map(key=>'<span>'+ko(keycaps[key])+' <kbd>'+key.toUpperCase()+'</kbd></span>').join(' → ')
 display(`<section class="narrow"><p class="eyebrow">拼读台 · 跟打示范 · 不计分</p>
 <h1>用键盘打出一个熟词</h1>
 <article class="card pad">
 <h2>${ko(l.word)} <small>第 ${n} 课 · ${mark(l.meaning)}</small></h2>
 <button type="button" class="back" id="ime-switch" aria-controls="ime-system ime-pad"></button>
 <div id="ime-system">
 <p id="ime-instructions">点输入框，切到韩语双式键盘（辅音键在左，元音键在右）。按箭头顺序打，不加空格和标点。英文是电脑键位，不是读音，不用按 Shift。</p>
 <div class="ime-sequence">${steps}</div>
 <p>${mark(cue)}</p>
 <label for="ime-field">照上面打一次</label>
 <textarea id="ime-field" rows="1" lang="ko" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" aria-describedby="ime-help"></textarea>
 <button type="button" class="primary" id="ime-check">检查输入</button>
 </div>
 <div id="ime-pad" class="choices" hidden>
 <p>按这个顺序点，每个方框是一键：</p>
 <div class="ime-sequence">${[...spell(l.word)].map(key=>'<span>'+ko(key)+'</span>').join(' → ')}</div>
 ${spellingPad(n-1)}</div>
 <p id="ime-status" role="status" aria-atomic="true"></p>
 <p id="ime-help">最后一格有时会带下划线，表示还在组合。此时退格可能只撤回一个字母；确认后，退格可能删掉一整格。以设备显示为准。回车不检查，等字拼好再点检查。</p>
 <p><small>两种键盘各留一份草稿。换词或离开这里时清空。</small></p>
 </article>
 <div class="line actions">${link('lab','返回拼读台','text')}${options.length>1?'<button type="button" id="ime-next" class="back">换个词练习 '+icon('next')+'</button>':''}</div></section>`)
 const field=$('#ime-field'),status=$('#ime-status'),swap=$('#ime-switch'),pad=$('#ime-pad')
 const {guard,check}=bindIme(field,status)
 const select=()=>{
   $('#ime-system').hidden=soft
   $('#ime-help').hidden=soft
   pad.hidden=!soft
   swap.textContent=soft?'切回系统输入法':'没装韩语输入法？用屏幕键盘'
   status.textContent=''
 }
 select()
 guard(swap,()=>{soft=!soft;select()})
 if(options.length>1)guard($('#ime-next'),()=>imePractice((index+1)%options.length,soft))
 check($('#ime-check'),text=>{
   if(text===l.word){status.textContent='输入的词与示范一致。';return}
   if(/[^가-힣]/u.test(text)){status.textContent='这里只跟打一个词，请去掉空格、数字或标点。';return}
   let pos=0
   while(pos<text.length&&text[pos]===l.word[pos])pos++
   const slot='第 '+(pos+1)+' 格'
   if(pos===text.length)status.textContent='还缺'+slot+'，接着输入，不用按空格。'
   else if(pos===l.word.length)status.textContent='从'+slot+'开始多打了，请删掉多出的部分。'
   else{
     const a=parts(text[pos]),b=parts(l.word[pos])
     status.textContent='再对照一下'+slot+'的'+(a[0]!==b[0]?'开头':a[1]!==b[1]?'元音':'收音')+'，看键位和顺序是否一样。'
   }
 })
 // Use the existing screen pad and key contract, not the IME draft or grade().
 let draft=''
 pad.addEventListener('click',e=>{
   const b=e.target.closest('button[data-act]')
   if(!b||!soft)return
   e.stopPropagation()
   const {act,key}=b.dataset
   if(act==='submit'){
     status.textContent=!draft?'先选字母。':writingError({answer:l.word},draft)||'选的字母与示范一致。'
     return
   }
   if(act==='key'&&draft.length<keyLimit())draft+=key
   if(act==='undo')draft=draft.slice(0,-1)
   status.textContent=''
   pad.querySelector('#input').textContent=[...draft].join(' ')
 })
}

// Native mode is opt-in per stable id; old writing tasks and v1 records are
// unchanged. Its result is spelling only: the site cannot verify how text
// entered a field (physical keyboard, voice input, paste, etc.).
const imeLessons=new Set(['ime-layout-basics','ime-shift-and-diphthongs','ime-double-codas-backspace','ime-sentence-speed','stage0-capstone'])
const imeEntry=(format,pad)=>`
 <button type="button" class="back" id="ime-switch" aria-controls="ime-system ime-pad">没装韩语输入法？用屏幕键盘</button>
 <div id="ime-system">
 <label for="ime-field">用韩语输入法写答案</label>
 <p id="ime-help">${format==='spacing'?'检查字母和空格，不用标点。':'空格和标点也算。请用半角标点。'}输入框里的回车不交卷。等整格拼好再点检查，若正在组字，请确认后再点一次。切换键盘会分开保留两份草稿，离开本题时清空。</p>
 <textarea id="ime-field" lang="ko" rows="2" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" aria-describedby="ime-help"></textarea>
 <button type="button" class="primary" id="ime-check">检查输入</button>
 </div>
 <div id="ime-pad" class="choices" hidden>${pad}</div>
 <div id="ime-status" role="status" aria-atomic="true"></div>`

function bindImeEntry(){
 const field=$('#ime-field'),status=$('#ime-status'),swap=$('#ime-switch')
 const pad=$('#ime-pad'),system=$('#ime-system'),submit=$('#ime-check')
 const {guard,check}=bindIme(field,status)
 const clear=()=>$('#feedback [data-position]')?.remove()
 field.addEventListener('input',clear)
 guard(swap,()=>{
   if(solved)return
   system.hidden=!system.hidden
   pad.hidden=!system.hidden
   swap.textContent=pad.hidden?'没装韩语输入法？用屏幕键盘':'切回系统输入法'
   status.textContent=''
   clear()
 })
 check(submit,text=>{
   if(solved||system.hidden)return
   status.textContent=''
   grade(submit,text)
   if(solved)field.readOnly=true
 })
}

// Syllables are assembled before this point. Count visible characters, not
// keystrokes: a single complex vowel may need two physical keys.
function imeWritingError(item,text){
 const keys=[...text].map(parts).join('')
 if(!writingError(item,keys))return ''
 const target=item.format==='spacing'?item.answer.replace(/[.,?]/g,''):item.answer
 let n=0
 while(n<text.length&&text[n]===target[n])n++
 const at='从第 '+(n+1)+' 个字符看（空格也算）：'
 if(text[n]===' ')return at+'这里多了空格。'
 if(target[n]===' ')return at+'检查这里是否漏了空格。'
 if(/[.,?]/.test(text.charAt(n)+target.charAt(n)))return at+'检查标点的种类或位置。'
 if(n===text.length)return at+'还没写完。'
 if(n===target.length)return at+'末尾多了内容。'
 const a=parts(text[n]),b=parts(target[n])
 return at+(/\d/.test(text[n])?'这里不应输入数字。':'再检查这一格的'+(a[0]!==b[0]?'开头':a[1]!==b[1]?'元音':'收音')+'。')
}
