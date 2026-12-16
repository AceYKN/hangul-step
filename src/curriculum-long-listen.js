// Optional long listening, distinct from both the assessment and its save.
function projectLongListeningPractice(value,lesson,requirePacket){
 const entry={
  201:['l1-topik-listen-intro','optional-after-lesson',[
   ['s1-long-time-01','final-time-correction'],['s1-long-route-02','reconfirmed-turn']]],
  203:['l1-topik-mini-mock','optional-after-submit',[
   ['s1-long-topic-03','discourse-topic'],['s1-long-order-04','final-color-and-size']]]
 }[lesson.lessonNo]
 const own=(x,keys)=>x&&typeof x==='object'&&!Array.isArray(x)&&
  Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k))
 const clean=(s,n)=>typeof s==='string'&&s.length>=1&&s.length<=n&&s===s.trim().normalize('NFC')&&
  !/[<>&\p{Cc}\p{Cf}]/u.test(s)
 const zh=(s,n)=>clean(s,n)&&/\p{Script=Han}/u.test(s)&&!/[가-힣ㄱ-ㆎ]/u.test(s)
 const key=s=>s.normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'')
 requirePacket(entry&&lesson.lessonId===entry[0]&&lesson.assessmentPractice&&
  own(value,['schema','slot','title','intro','items'])&&value.schema===1&&value.slot===entry[1]&&
  zh(value.title,65)&&zh(value.intro,240)&&Array.isArray(value.items)&&value.items.length===2)
 // Key intake by immutable item ID; authored file ordering is not authority.
 const sources=new Set(),items=entry[2].map(([id,target])=>{
  const q=value.items.find(item=>item?.id===id)
  requirePacket(own(q,['id','target','review','prompt','audio','choices','correctIndex','evidence','translation'])&&
   q.id===id&&q.target===target&&zh(q.prompt,150)&&zh(q.translation,900)&&
   Array.isArray(q.review)&&q.review.length>=1&&q.review.length<=32&&new Set(q.review).size===q.review.length&&
   q.review.every(n=>Number.isInteger(n)&&n>=117&&n<lesson.lessonNo)&&
   Array.isArray(q.choices)&&q.choices.length===3&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<3)
  const ids=new Set(),labels=new Set(),choices=q.choices.map(o=>{
   requirePacket(own(o,['id','label','feedback'])&&typeof o.id==='string'&&/^[a-z][a-z0-9-]{1,24}$/.test(o.id)&&!ids.has(o.id)&&
    zh(o.label,110)&&zh(o.feedback,280)&&key(o.label)&&!labels.has(key(o.label))&&
    !key(q.prompt).includes(key(o.label))&&!key(value.intro).includes(key(o.label)))
   ids.add(o.id);labels.add(key(o.label))
   return {label:o.label,feedback:o.feedback}
  })
  const a=q.audio
  requirePacket(own(a,['source','status','evidence','seconds','script'])&&a.source==='tts'&&a.status==='practice-ready'&&a.evidence===false&&
   Number.isFinite(a.seconds)&&a.seconds>=20&&a.seconds<=45&&Array.isArray(a.script)&&a.script.length>=5&&a.script.length<=8)
  const lines=a.script.map((r,j)=>{
   requirePacket(own(r,['speaker','text'])&&r.speaker===(j%2?'B':'A')&&clean(r.text,160)&&
    /[가-힣]/u.test(r.text)&&/^[가-힣0-9 ,.?!]+[.?!]$/u.test(r.text))
   return {speaker:r.speaker,text:r.text}
  })
  const script=lines.map(r=>r.text).join(' ')
  requirePacket(script.length<=750&&!sources.has(key(script)))
  sources.add(key(script))
  requirePacket(Array.isArray(q.evidence)&&q.evidence.length>=2&&q.evidence.length<=5)
  const tokens=new Set(),evidence=q.evidence.map(e=>{
   requirePacket(own(e,['turn','start','meaning'])&&Number.isInteger(e.turn)&&e.turn>=1&&e.turn<=lines.length&&
    clean(e.start,100)&&/[가-힣]/u.test(e.start)&&lines[e.turn-1].text.includes(e.start)&&
    zh(e.meaning,240)&&!tokens.has(e.turn+':'+e.start))
   tokens.add(e.turn+':'+e.start)
   return {turn:e.turn,start:e.start,meaning:e.meaning}
  })
  return {id,script,lines,prompt:q.prompt,translation:q.translation,choices,correctIndex:q.correctIndex,evidence,review:q.review.slice()}
 })
 return {slot:value.slot,title:value.title,intro:value.intro,items}
}

function mountLongListening(practice,active,{esc,playClip,stopSound,makeGate,shuffle}){
 let controllers=[]
 function mount(host){
  const isLive=()=>active()&&host.isConnected&&!host.hidden
  const cards=practice.items.map((item,i)=>{
   const options=shuffle(item.choices.map((o,index)=>({label:o.label,index})))
   const newGate=()=>makeGate({
    kind:'listen_pick_meaning',audioSource:'tts',audioText:item.script,prompt:item.prompt,options,
    correctIndex:options.findIndex(o=>o.index===item.correctIndex),
    rates:[1,0.85],initialRate:1,requireLastPlay:true,maxPlays:3
   },(text,rate,done)=>playClip(text,rate,done,{maxPlaybackMs:59000,clipSeconds:[20,45]}))
   let gate=newGate(),box,chosen=null,answer=null,skipped=false,message='',token=0
   const live=()=>box?.isConnected&&isLive()
   const cancel=()=>{
    ++token
    if(gate.getSnapshot().busy)stopSound()
   }
   const button=(action,label,disabled=false,primary=false)=>'<button type="button" class="'+(primary?'primary':'back')+
    '" data-long-'+action+(disabled?' disabled':'')+'>'+esc(label)+'</button>'
   const actions=html=>'<div class="line actions">'+html+'</div>'
   const reveal=()=>{
    const correct=answer===item.correctIndex
    return '<section tabindex="-1" data-long-feedback class="'+(correct?'good':'bad')+'"><p><strong>'+
     (correct?'选对了：':'正确选项：')+esc(item.choices[item.correctIndex].label)+'</strong></p><p>'+
     esc(item.choices[answer].feedback)+'</p><details data-long-option-feedback><summary>三个选项怎么区分</summary><ul>'+
     item.choices.map(o=>'<li><strong>'+esc(o.label)+'</strong>：'+esc(o.feedback)+'</li>').join('')+'</ul></details>'+
     '<h4>从哪句听出来</h4><ul>'+item.evidence.map(e=>
      '<li>第 '+e.turn+' 轮 <span lang="ko">'+esc(e.start)+'</span>：'+esc(e.meaning)+'</li>').join('')+'</ul>'+
     '<div data-long-transcript><h4>韩语原文</h4>'+item.lines.map((v,j)=>
      '<p><strong>'+String(j+1)+' · '+v.speaker+'</strong>：<span lang="ko">'+esc(v.text)+'</span></p>').join('')+
     '<h4>中文对照</h4>'+item.translation.split('｜').map(v=>'<p>'+esc(v)+'</p>').join('')+'</div>'+
     '<details><summary>回课复习</summary><ul>'+item.review.map(n=>'<li><a href="#lesson/'+n+'">第 '+n+' 课</a></li>').join('')+'</ul></details></section>'+
     actions(button('restart','隐藏原文，重新练习'))
   }
   const status=()=>'<p data-long-status role="status" tabindex="-1">'+esc(message)+'</p>'
   function render(focus){
    if(!live())return
    const s=gate.getSnapshot()
    box.innerHTML='<h3>第 '+(i+1)+' 段 · '+esc(item.prompt)+'</h3>'+
     (answer!==null?reveal():skipped?status()+actions(button('restart','重新听这段')):
      status()+actions(button('play',s.plays?'重听这段':'常速播放（1×）',s.busy||!s.remaining,true)+
       (s.plays?'<label>重听速度 <select data-long-rate'+(s.busy||!s.remaining?' disabled':'')+'>'+
        '<option value="1"'+(s.rate===1?' selected':'')+'>1×</option><option value="0.85"'+
        (s.rate===0.85?' selected':'')+'>0.85×</option></select></label>':'')+button('skip','跳过本段听音'))+
      (s.unlocked&&!s.busy?'<fieldset><legend>选择一项，再确认</legend>'+s.options.map(o=>
       '<label class="assess-option"><input type="radio" name="'+item.id+'" data-long-choice="'+o.idx+'"'+
       (chosen===o.idx?' checked':'')+'> <span>'+esc(o.label)+'</span></label>').join('')+'</fieldset>'+
       actions(button('commit','确认答案',chosen===null,true)):
       '<p>常速完整听完才会出现选项；现在可以先继续其他练习。</p>'))
    if(focus)box.querySelector(focus)?.focus({preventScroll:true})
   }
   function click(e){
    const b=e.target.closest('button')
    if(!live()||!b||b.disabled)return
    const d=b.dataset
    if(d.longRestart!==undefined&&(skipped||answer!==null)){
     cancel();gate=newGate();chosen=answer=null;skipped=false;message='复练只作练习。';render('[data-long-play]')
    }else if(d.longSkip!==undefined&&answer===null){
     cancel();skipped=true;chosen=null;message='本段听力未测。可跳过，不影响小测或课程进度。';render('[data-long-status]')
    }else if(d.longPlay!==undefined&&answer===null&&!skipped){
     chosen=null;const played=++token
     gate.play(s=>{
      if(!live()||played!==token||skipped)return
      const focused=box.contains(document.activeElement)
      message=s.busy?'正在播放，请听完…':s.lastPlayOk?'本段已播完，可以作答。':
       '未能完整播放合格的音频，本段听力未测。可以重试或跳过。'
      render(focused?(s.busy?'[data-long-status]':s.lastPlayOk?'[data-long-choice]':'[data-long-play]'):null)
     })
    }else if(d.longCommit!==undefined&&chosen!==null&&answer===null&&!skipped){
     if(!gate.choose(chosen).accepted)return
     answer=options[chosen].index;render('[data-long-feedback]')
    }
   }
   const bind=target=>{
    box=target;box.onclick=click
    box.onchange=e=>{
     if(!live())return
     if(e.target.matches('[data-long-rate]')&&gate.getSnapshot().plays>0){
      if(gate.setRate(Number(e.target.value)))render('[data-long-rate]')
     }else if(e.target.matches('[data-long-choice]')&&e.target.checked&&gate.getSnapshot().unlocked&&!gate.getSnapshot().busy){
      chosen=Number(e.target.dataset.longChoice)
      box.querySelector('[data-long-commit]').disabled=false
     }
    }
    render()
   }
   return {bind,cancel}
  })
  controllers.forEach(c=>c.cancel())
  controllers=cards
  host.innerHTML='<h2>'+esc(practice.title)+'</h2><p class="tip">预制合成音，只作自练，不计小测成绩、学习档案或真人听力证据。</p>'+
   '<p>'+esc(practice.intro)+'</p><p>每段先完整常速听一次，再作答或重听。跳过不影响原小测和读写。</p>'+
   cards.map((_,i)=>'<section class="card pad" aria-label="长段听力第 '+(i+1)+' 段" data-long-slot="'+i+'"></section>').join('')
  cards.forEach((c,i)=>c.bind(host.querySelector('[data-long-slot="'+i+'"]')))
 }
 function clear(host){
  controllers.forEach(c=>c.cancel());controllers=[]
  host.replaceChildren()
 }
 return {mount,clear}
}
