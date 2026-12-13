// Familiar-word practice, not an assessment. The two numbers are the 1-based
// lesson and a step that explains the cue. Only *completed* lessons qualify.
const blindGroups=[
 [[37,4,'第二拍的元音要把嘴唇收圆。'],[39,7,'第一格底下的闭唇音会接到第二拍。'],[45,4,'第一拍起音稍紧，第二拍不送气。']],
 [[48,4,'开头先挡再擦，起音稍紧。再听末尾的元音。'],[49,2,'第一拍送气，第二拍的元音要把嘴唇放松。'],[89,2,'舌后挡住第一拍，下一拍的双唇再收紧。']],
 [[94,2,'第一拍在舌后收成鼻音，第二拍起头也走鼻腔。'],[95,3,'中间两处都变成鼻音，听到最后，双唇会合上。'],[96,2,'中间舌尖贴住上牙龈，让气从舌头两边流过。']]
]
const blindPool=count=>blindGroups.filter(group=>group.every(([n])=>n<=count))

// Do not call the demonstration player: its labels name the word and it may
// silently switch sources. This practice explicitly requests device speech.
// A late event from an earlier play cannot advance this one.
let cancelBlind=null
function blindSpeech(text,rate,done){
 const syn=window.speechSynthesis
 let pending=true,started=false,utterance,timer
 function finish(ok){
   if(!pending)return
   pending=false
   cancelBlind=null
   clearTimeout(timer)
   syn?.removeEventListener?.('voiceschanged',start)
   if(!ok&&utterance)syn.cancel?.()
   done(ok)
 }
 function start(){
   if(!pending||utterance)return
   try{
     const voices=syn.getVoices(),voice=koreanVoice(voices)
     if(!voices.length&&syn.addEventListener){
       syn.addEventListener('voiceschanged',start)
       return
     }
     if(!voice)return finish(false)
     const u=utterance=new SpeechSynthesisUtterance(text)
     u.lang='ko-KR';u.voice=voice;u.rate=rate
     u.onerror=()=>finish(false)
     u.onstart=()=>{
       if(!pending)return
       started=true
       clearTimeout(timer)
       timer=setTimeout(()=>finish(false),10000)
     }
     u.onend=()=>finish(started)
     syn.speak(u)
   }catch{finish(false)}
 }
 cancelBlind=()=>finish(false)
 timer=setTimeout(()=>finish(false),4000)
 start()
}

function blindPractice(){
 const pick=items=>items[Math.floor(Math.random()*items.length)]
 const group=pick(blindPool(known())),target=pick(group)
 // No transcript, hidden solution, target-specific link, lesson number, title,
 // image or accessible name in the question. Choices have no correctness flag.
 display(`<section class="narrow"><p class="eyebrow">熟词听辨 · 设备合成音 · 不计分</p>
 <h1>先听，再选意思</h1>
 <article class="card pad">
 <p>先听完整个词，再从三个中文意思里选一个。每次最多听三遍，换速度也算一遍。合成音只供练习，不算真人听力测验。</p>
 <div class="keys" aria-label="播放速度" role="group">
 ${[.8,1,1.15].map(r=>'<button type="button" data-rate="'+r+'" aria-pressed="'+(r===1)+'">'+r.toFixed(r===1.15?2:1)+'×</button>').join('')}</div>
 <button type="button" class="primary" id="hear">播放</button>
 <p role="status" id="hear-status">还可听 3 遍。</p><div class="choices" id="hear-options"></div>
 </article>${link('review','返回复习','text')}</section>`)
 const play=$('#hear'),status=$('#hear-status'),options=$('#hear-options')
 const speeds=main.querySelectorAll('[data-rate]')
 let rate=1,remaining=3,busy=false,answered=false
 for(const b of speeds)b.onclick=()=>{
   if(busy||answered||!remaining)return
   rate=Number(b.dataset.rate)
   for(const other of speeds)other.setAttribute('aria-pressed',String(other===b))
 }
 function reveal(choice){
   if(busy||answered||remaining===3)return
   answered=true
   const [n,step,cue]=target,l=course[n-1]
   // Don't join two Korean labels here: even after this task is over, that
   // pair might spell an unanswered review or repair elsewhere in the book.
   const compare=choice&&choice!==target?'<p>你选的是“'+course[choice[0]-1].meaning+'”。'+choice[2]+
     ' 可对照第 '+choice[0]+' 课第 '+choice[1]+' 步。</p>':''
   display(`<section class="narrow"><p class="eyebrow">熟词听辨 · 设备合成音 · 不计分</p>
   <h1>${choice===target?'听到的意思对上了':choice?'对照两个词':'再认一遍'}</h1>
   <article class="card pad"><h2>刚才播的是 ${ko(l.word)} · ${mark(l.meaning)}</h2>
   <p>${cue} 可回看第 ${n} 课第 ${step} 步。</p>${compare}
   <div class="line actions">${link('learn/'+(n-1),'回到第 '+n+' 课','text')}<button type="button" class="primary" id="hear-next">再抽一个词</button></div></article>
   ${link('review','返回复习','text')}</section>`)
   $('#hear-next').onclick=blindPractice
 }
 function controls(){
   play.setAttribute('aria-disabled',String(busy||!remaining))
   for(const b of speeds)b.disabled=busy||!remaining
   for(const b of options.children)b.disabled=busy
 }
 play.onclick=()=>{
   if(busy||answered||!remaining)return
   busy=true
   controls()
   status.textContent='正在准备播放…'
   blindSpeech(course[target[0]-1].word,rate,ok=>{
     busy=false
     if(ok){
       remaining--
       if(!options.children.length){
         for(const item of [...group,null]){
           const b=document.createElement('button')
           b.type='button';b.className=item?'choice':'back'
           b.textContent=item?course[item[0]-1].meaning:'没听清，直接看讲解'
           b.onclick=()=>reveal(item)
           options.append(b)
         }
       }
     }
     controls()
     play.textContent=remaining?'再听一遍':'已播放 3 遍'
     status.textContent=(ok?'请选择意思。':'没能完整播放，不扣次数。请检查韩语语音和设备音量，或返回复习。')+
       '还可听 '+remaining+' 遍。'
   })
 }
}
