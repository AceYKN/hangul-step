// v2.1 Interactive Pedagogical UI Components:
// 1. Four-Layer Progressive Disclosure (Layer 1 core + Layers 2-4 collapsible drawers)
// 2. Audio-Gated Listening (listen_pick_form / listen_pick_meaning, mute-proof, zero leak)
// 3. Speak Self-Check (speak-first -> listen model -> local checklist/rubric + optional local recording)
// 4. Four-Tier Exercise Scaffolding (guided / recall / spaced / transfer)
;(function(root){
 function esc(text){
  return String(text??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch])
 }
 function markKo(text){
  return esc(text).replace(/[가-힣ㄱ-ㅣ]+/g,s=>'<span lang="ko">'+s+'</span>')
 }

 // ---------------------------------------------------------------------------
 // 1. Four-Layer Progressive Disclosure
 // ---------------------------------------------------------------------------
 function renderDisclosureDrawers(layers={},opts={}){
  const {japanese=true,openTrapId=null}=opts
  const {deepDive=[],traps=[],trapIntro='',reference=[],jaNote=''}=layers||{}
  const step=item=>Number.isInteger(item.backStep)&&item.backStep>0?'<small>第 '+item.backStep+' 步</small>':''
  const blocks=[]

  if(Array.isArray(deepDive)&&deepDive.length){
   const items=deepDive.map(item=>{
    const heading=item.title?'<h4>'+markKo(item.title)+'</h4>':''
    const body=item.body?'<p class="prose">'+markKo(item.body)+'</p>':''
    const map=item.mapHtml||''
    return '<div class="layer-item">'+step(item)+heading+body+map+'</div>'
   }).join('')
   blocks.push('<details class="layer-drawer layer-deep" data-layer="2"><summary>为什么会这样<small>深入理解</small></summary><div class="layer-body">'+items+'</div></details>')
  }

  const hasTraps=(Array.isArray(traps)&&traps.length)||(japanese&&jaNote)
  if(hasTraps){
   const trapOpen=Boolean(openTrapId)
   const items=(traps||[]).map(t=>{
    const id=t.id?esc(t.id):''
    const active=openTrapId&&t.id===openTrapId?' trap-focus':''
    return '<div class="layer-item'+active+'"'+(id?' data-trap-id="'+id+'"':'')+'>'+
     step(t)+(t.title?'<h4>'+markKo(t.title)+'</h4>':'')+
     '<p class="prose">'+markKo(t.body||'')+'</p>'+
     (t.counterExample?'<p class="tip">反例：'+markKo(t.counterExample)+'</p>':'')+
     '</div>'
   }).join('')
   const intro=trapIntro?'<p class="prose trap-intro">'+markKo(trapIntro)+'</p>':''
   const jaBlock=japanese&&jaNote?'<div class="layer-item layer-ja" data-ja-note="1"><h4>日韩对照（可选）</h4><p class="prose">'+markKo(jaNote)+'</p></div>':''
   blocks.push('<details class="layer-drawer layer-traps" data-layer="3"'+(trapOpen?' open':'')+'><summary>易错辨析与反例<small>避雷指南</small></summary><div class="layer-body">'+intro+items+jaBlock+'</div></details>')
  }

  if(Array.isArray(reference)&&reference.length){
   const items=reference.map(r=>{
    const tag=r.kind==='faq'?'常见疑问':r.kind==='nikl'?'规范依据':r.kind==='topik'?'考法提示':'拓展'
    return '<div class="layer-item"><span class="chip">'+esc(tag)+'</span>'+
     (r.title?'<h4>'+markKo(r.title)+'</h4>':'')+
     '<p class="prose">'+markKo(r.body||'')+'</p></div>'
   }).join('')
   blocks.push('<details class="layer-drawer layer-ref" data-layer="4"><summary>拓展、FAQ 与规范<small>按需查阅</small></summary><div class="layer-body">'+items+'</div></details>')
  }

  return blocks.length?'<section class="layer-stack" aria-label="分层拓展讲解">'+blocks.join('')+'</section>':''
 }

 function revealTrapDrawer(container,trapId){
  if(!container)return false
  const drawer=container.querySelector('.layer-traps')
  if(!drawer)return false
  drawer.open=true
  container.querySelectorAll('.trap-focus').forEach(el=>el.classList.remove('trap-focus'))
  if(trapId){
   const node=drawer.querySelector('[data-trap-id="'+CSS.escape(trapId)+'"]')
   if(node){node.classList.add('trap-focus');return true}
  }
  return true
 }

 // ---------------------------------------------------------------------------
 // 2. Four-Tier Exercise Scaffolding
 // ---------------------------------------------------------------------------
 const TIER_META={
  guided:{badge:'Tier 1 · 示范跟练',desc:'看着示范听音跟拼，不计独立成绩。',allowHintBeforeFirst:true,allowRepeatTarget:true},
  recall:{badge:'Tier 2 · 当堂回忆',desc:'先不看示范自己回想；需要时可点提示，系统分开记录独立与借助提示。',allowHintBeforeFirst:true,allowRepeatTarget:true},
  spaced:{badge:'Tier 3 · 延时回忆',desc:'隔日换提示方式提取熟词；无提示答对推进保持轮次。',allowHintBeforeFirst:true,allowRepeatTarget:true},
  transfer:{badge:'Tier 4 · 情境迁移',desc:'全新情境或未见组合，首次作答前不提供提示。',allowHintBeforeFirst:false,allowRepeatTarget:false}
 }

 function renderScaffoldBadge(tier,{allowHintBeforeFirst}={}){
  const meta=TIER_META[tier]
  if(!meta)throw Error('未知的练习层级: '+tier)
  const desc=tier==='recall'&&allowHintBeforeFirst===false
   ?'先不听答案，也不看提示，自己拼一次。答错后可听示范或看提示再订正。':meta.desc
  return '<div class="scaffold-head" data-tier="'+esc(tier)+'"><span class="chip tier-'+esc(tier)+'">'+esc(meta.badge)+'</span><small>'+esc(desc)+'</small></div>'
 }

 function createScaffoldController({tier,hints=[],allowHintBeforeFirst}){
  const meta=TIER_META[tier]
  if(!meta)throw Error('未知的练习层级: '+tier)
  // An individual exercise may narrow its tier's default, never widen it.
  const allowEarly=meta.allowHintBeforeFirst&&allowHintBeforeFirst!==false
  let firstAttempted=false,hintsUsed=0
  return {
   get tier(){return tier},
   get hintsUsed(){return hintsUsed},
   get firstAttempted(){return firstAttempted},
   get canRequestHint(){return (allowEarly||firstAttempted)&&hintsUsed<hints.length},
   get independent(){return tier!=='guided'&&hintsUsed===0},
   requestHint(){
    if(!allowEarly&&!firstAttempted){
     return {allowed:false,hint:null,reason:tier==='transfer'?'迁移题首次作答前不提供提示，先独立试一次。':'这题首次作答前不提供提示，先独立试一次。'}
    }
    if(hintsUsed>=hints.length){
     return {allowed:false,hint:null,reason:'本课提示已全部展示。'}
    }
    const hint=hints[hintsUsed++]
    return {allowed:true,hint,hintsUsed,remaining:hints.length-hintsUsed}
   },
   recordFirstAttempt(){
    firstAttempted=true
    return {independent:tier!=='guided'&&hintsUsed===0,assisted:tier==='guided'||hintsUsed>0}
   }
  }
 }

 // ---------------------------------------------------------------------------
 // 3. Audio-Gated Listening Component (listen_pick_form / listen_pick_meaning)
 // ---------------------------------------------------------------------------
 // Zero-leak guarantee: before submission, DOM never contains `data-answer`,
 // `data-correct`, or the target Korean string (for meaning tasks).
 function createAudioGateController(task,playFn){
  if(!task||!['listen_pick_form','listen_pick_meaning'].includes(task.kind)){
   throw Error('不支持的听辨题型')
  }
  const maxPlays=Number.isInteger(task.maxPlays)&&task.maxPlays>0?task.maxPlays:3
  const audioSource=task.audioSource||'unknown'
  const options=task.options.map((opt,idx)=>({idx,label:opt.label,why:opt.why||''}))
  // Preserve the original defaults. Long dialogue practice opts into the
  // slower entry speed and clears its gate if the latest playback fails.
  const rates=task.rates??[0.8,1,1.15]
  if(!Array.isArray(rates)||!rates.includes(1)||new Set(rates).size!==rates.length||
   !rates.every(value=>[0.8,0.85,1,1.15].includes(value)))throw Error('不支持的播放速度')
  let rate=rates.includes(task.initialRate)?task.initialRate:1,plays=0,busy=false,answered=false,selectedIdx=null,lastOk=false
  const unlocked=()=>plays>0&&(!task.requireLastPlay||lastOk)

  function getSnapshot(){
   const sourceTag=audioSource==='licensed-reviewed'
    ?'授权母语录音（可计入听力证据）'
    :(audioSource==='licensed-demo'?'授权真人示范':audioSource==='tts'?'预制合成音':'音频来源待核对')+
      ' · 仅作练习，不计真人听力证据'
   return {
    kind:task.kind,
    prompt:task.prompt,
    audioSource,
    sourceTag,
    rate,
    plays,
    remaining:Math.max(0,maxPlays-plays),
    unlocked:unlocked(),
    busy,
    answered,
    selectedIdx,
    // Expose only opaque option labels once unlocked; never leak targetKorean or correctIndex before answered!
    options:unlocked()?options.map(({idx,label})=>({idx,label})):[]
   }
  }

  function renderHtml(){
   const s=getSnapshot()
   const speeds=rates.map(r=>
    '<button type="button" data-gate-rate="'+r+'" aria-pressed="'+(r===s.rate)+'"'+(s.busy||s.answered||!s.remaining?' disabled':'')+'>'+r.toFixed(r===1.15||r===0.85?2:1)+'×</button>'
   ).join('')
   const optsHtml=s.unlocked
    ?s.options.map(o=>'<button type="button" class="choice" data-gate-choice="'+o.idx+'"'+(s.busy||s.answered?' disabled':'')+'>'+(task.kind==='listen_pick_form'?markKo(o.label):esc(o.label))+'</button>').join('')
    :'<p class="gate-lock">请先点击「播放音频」听完至少一遍，选项随后解锁。</p>'
   return '<div class="audio-gate" data-gate-kind="'+esc(s.kind)+'">'+
    '<p class="eyebrow">'+esc(s.sourceTag)+'</p>'+
    '<h3>'+esc(s.prompt)+'</h3>'+
    '<div class="keys" role="group" aria-label="播放速度">'+speeds+'</div>'+
    '<div class="listen"><button type="button" class="primary" data-gate-play="1"'+(s.busy||s.answered||!s.remaining?' disabled':'')+'>'+(s.plays?'再听一遍':'播放音频')+'</button>'+
    '<small role="status" class="gate-status">已播 '+s.plays+' / '+maxPlays+' 遍</small></div>'+
    '<div class="choices" data-gate-options="1">'+optsHtml+'</div>'+
    '</div>'
  }

  function setRate(nextRate){
   if(busy||answered||!rates.includes(nextRate))return false
   rate=nextRate
   return true
  }

  function play(onUpdate){
   if(busy||answered||plays>=maxPlays)return false
   busy=true
   onUpdate?.(getSnapshot())
   playFn(task.audioText,rate,ok=>{
    busy=false
    lastOk=Boolean(ok)
    if(ok)plays++
    onUpdate?.({...getSnapshot(),lastPlayOk:Boolean(ok),invalidReason:ok?null:'audio_error'})
   })
   return true
  }

  function choose(idx){
   if(busy||answered||!unlocked())return {accepted:false,reason:'请先听完至少一遍音频再作答。'}
   if(!Number.isInteger(idx)||idx<0||idx>=task.options.length)return {accepted:false,reason:'无效选项'}
   answered=true
   selectedIdx=idx
   const correct=idx===task.correctIndex
   return {
    accepted:true,
    correct,
    audioSource,
    countsAsBlindListeningEvidence:audioSource==='licensed-reviewed'&&plays<=maxPlays,
    plays,
    reveal:{
     word:task.audioText,
     meaning:task.meaning||'',
     why:task.options[idx].why||task.modelWhy||''
    }
   }
  }

  return {getSnapshot,renderHtml,setRate,play,choose}
 }

 // ---------------------------------------------------------------------------
 // 4. Speak Self-Check Component (Starter 3-item checklist & 6-dim Rubric)
 // ---------------------------------------------------------------------------
 const STARTER_CHECKS=[
  '不看提示先自己开口说出了目标词或句子',
  '听完示范后核对了起音/收音或连读',
  '语调或礼貌句尾与场景相符'
 ]
 const RUBRIC_6_DIMS=[
  '任务达成（回应了问题或场景要求）',
  '流利度（停顿自然，不明显卡壳）',
  '发音与语调（元辅音/音变/升降调清晰）',
  '语法准确与多样',
  '词汇精准得体',
  '语域恰当（敬语/对象关系正确）'
 ]

 function createSpeakSelfCheck(task){
  const mode=task.rubricMode==='rubric6'?'rubric6':'starter'
  // Match the playback resolver, not a caller-supplied claim of review.
  const source=task.modelText&&typeof practiceAudioSource==='function'?practiceAudioSource(task.modelText):null
  const sourceLabel=source==='licensed-demo'?'授权真人示范':source==='tts'?'预制合成音':'音频来源待核对'
  const items=mode==='rubric6'?RUBRIC_6_DIMS:(task.checklist||STARTER_CHECKS)
  let spokeFirst=false,listenedModel=false,recordedLocally=false,replayedLocally=false
  const scores=mode==='rubric6'?items.map(()=>null):items.map(()=>false)

  function renderHtml(){
   const rows=mode==='rubric6'
    ?items.map((label,i)=>'<div class="rubric-row"><span>'+esc(label)+'</span><div class="rubric-pts" role="group" aria-label="'+esc(label)+'">'+
      [0,1,2].map(v=>'<button type="button" data-rubric-dim="'+i+'" data-rubric-val="'+v+'" aria-pressed="'+(scores[i]===v)+'">'+v+'</button>').join('')+
      '</div></div>').join('')
    :items.map((label,i)=>'<label class="speak-check"><input type="checkbox" data-speak-check="'+i+'"'+(scores[i]?' checked':'')+'> '+esc(label)+'</label>').join('')

   return '<div class="speak-card" data-speak-mode="'+esc(mode)+'">'+
    '<p class="eyebrow">开口自查 · 不开启麦克风</p>'+
    '<h3>'+esc(task.prompt)+'</h3>'+
    (task.cue?'<p class="tip">'+markKo(task.cue)+'</p>':'')+
    '<div class="speak-steps">'+
    '<button type="button" class="back" data-speak-step="spoke" aria-pressed="'+spokeFirst+'"'+(spokeFirst?' disabled':'')+'>1. 我已先开口说了一遍</button>'+
    '<button type="button" class="slow" data-speak-step="model"'+(spokeFirst?'':' disabled')+'>2. 听示范音频对照</button>'+
    '</div>'+
    '<small data-speak-source>'+sourceLabel+' · 仅供跟读自查</small>'+
    '<small role="status" data-speak-status></small>'+
    (listenedModel?'<div class="speak-checklist">'+
      '<p class="tip">示范原文：'+markKo(task.modelText)+(task.meaning?' · '+esc(task.meaning):'')+'</p>'+
      rows+
      '<button type="button" class="primary" data-speak-submit="1">完成本次自查</button>'+
     '</div>':'')+
    '</div>'
  }

  return {
   markSpokeFirst(){spokeFirst=true;return spokeFirst},
   // display() cancels active audio. Keep the current DOM in place until
   // playClip reports playing -> ended; a click alone isn't listening.
   bindModel(container,play,redraw){
    const btn=container.querySelector('[data-speak-step="model"]')
    const status=container.querySelector('[data-speak-status]')
    if(!btn||!status||!spokeFirst)return
    btn.onclick=()=>{
     if(btn.disabled)return
     btn.disabled=true
     status.textContent='正在播放示范…'
     play(task.modelText,1,ok=>{
      if(!btn.isConnected)return
      btn.disabled=false
      status.textContent=ok?'已播完示范。':'示范没播完，请重新播放。'
      if(ok&&!listenedModel){
       listenedModel=true
       redraw()
      }
     })
    }
   },
   markLocalRecording({recorded=false,replayed=false}={}){
    recordedLocally=Boolean(recorded)
    replayedLocally=Boolean(replayed)
   },
   setCheck(i,val){
    if(i<0||i>=scores.length)return false
    if(mode==='rubric6'){
     if(![0,1,2].includes(val))return false
     scores[i]=val
     return true
    }
    scores[i]=Boolean(val)
    return true
   },
   submit(){
    if(!spokeFirst||!listenedModel)return {ok:false,reason:'先自己说，再听完示范音频对照自查。'}
    if(mode==='rubric6'){
     if(scores.some(v=>v===null))return {ok:false,reason:'请为 6 个维度都选择 0–2 自评分。'}
     return {
      ok:true,
      mode,
      spokeFirst,
      recordedLocally,
      replayedLocally,
      rubric:scores.slice(),
      // Only local self-check; meets docs/progress-v2.md observe() contract only when recorded+replayed!
      eligibleForRubricEvidence:recordedLocally&&replayedLocally
     }
    }
    const passedCount=scores.filter(Boolean).length
    return {
     ok:true,
     mode,
     spokeFirst,
     passedCount,
     total:scores.length,
     allChecked:passedCount===scores.length,
     eligibleForRubricEvidence:false
    }
   },
   renderHtml
  }
 }

 const api=Object.freeze({
  TIER_META,
  STARTER_CHECKS,
  RUBRIC_6_DIMS,
  renderDisclosureDrawers,
  revealTrapDrawer,
  renderScaffoldBadge,
  createScaffoldController,
  createAudioGateController,
  createSpeakSelfCheck
 })

 if(typeof module!=='undefined'&&module.exports)module.exports=api
 root.HangulV2UI=api
})(typeof globalThis!=='undefined'?globalThis:this);
