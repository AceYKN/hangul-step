// Interactive Spiral Foundation Pilot UI (#spiral and #spiral/:idx)
// Powered by src/spiral-pilot.js, src/retrieval.js (soft-lapse SRS), and src/v2-ui.js.
// Persisted in its own key `hangul-step.spiral.v1` so v1/v2 saves are never touched.
;(function(root){
 const SPIRAL_KEY='hangul-step.spiral.v1'

 function loadSpiralSave(){
  const fallback=()=>({
   completed:[],
   previewAll:false,
   retrieval:typeof HangulRetrieval!=='undefined'?HangulRetrieval.createRetrievalState():null
  })
  try{
   const raw=localStorage.getItem(SPIRAL_KEY)
   if(!raw)return fallback()
   const parsed=JSON.parse(raw)
   if(!parsed||!Array.isArray(parsed.completed))return fallback()
   if(typeof HangulRetrieval!=='undefined'&&parsed.retrieval){
    parsed.retrieval=HangulRetrieval.importRetrieval(parsed.retrieval)
   }else if(typeof HangulRetrieval!=='undefined'){
    parsed.retrieval=HangulRetrieval.createRetrievalState()
   }
   return parsed
  }catch{return fallback()}
 }

 function saveSpiral(data){
  try{localStorage.setItem(SPIRAL_KEY,JSON.stringify(data))}catch{}
 }

 function spiralToday(){
  return typeof HangulRetrieval!=='undefined'
   ?HangulRetrieval.localDayFromNow(Date.now())
   :new Date().toISOString().slice(0,10)
 }

 function spiralHome(){
  const {SPIRAL_UNITS,SPIRAL_LESSONS}=HangulSpiralPilot
  const data=loadSpiralSave()
  const doneSet=new Set(data.completed)
  const today=spiralToday()
  const dueList=data.retrieval?HangulRetrieval.dueTargets(data.retrieval,today):[]
  const nextIdx=SPIRAL_LESSONS.findIndex(l=>!doneSet.has(l.lessonId))
  const resumeIdx=nextIdx<0?0:nextIdx

  const dueHtml=dueList.length
   ?`<section class="card pad"><h2>今日柔和复习 · ${dueList.length} 项到期</h2>
     <p class="tip">采用 v2.1 软退级机制：单次失误保留已有轮次并排次日复查，绝不一口气清零。</p>
     ${dueList.map(item=>{
      const idx=SPIRAL_LESSONS.findIndex(l=>l.lessonId===item.lessonId)
      const l=SPIRAL_LESSONS[idx]
      if(!l)return ''
      const target=data.retrieval.targets[item.key]
      const status=HangulRetrieval.formatTargetStatus(target)
      return link('spiral/'+idx,'<div><small>'+l.code+' · '+item.skill+'</small><h3>'+l.title+'</h3><small>'+status+'</small></div>'+icon('next'),'row')
     }).join('')}</section>`
   :''

  const unitHtml=SPIRAL_UNITS.map((u,ui)=>{
   const slice=SPIRAL_LESSONS.slice(u.range[0],u.range[1])
   const unitDone=slice.filter(l=>doneSet.has(l.lessonId)).length
   const openAttr=resumeIdx>=u.range[0]&&resumeIdx<u.range[1]?' open':''
   return `<details class="unit"${openAttr}><summary><span class="chip">${u.code}</span>${u.title}<small>${unitDone} / ${slice.length}</small>${icon('next')}</summary>
    ${slice.map((lesson,j)=>{
     const idx=u.range[0]+j
     const passed=doneSet.has(lesson.lessonId)
     const unlocked=data.previewAll||idx===0||passed||doneSet.has(SPIRAL_LESSONS[idx-1].lessonId)
     const badge=lesson.chunkOnly?'<span class="chip">听说整块</span>':''
     const content=`<span class="tile t${ui%4}">${ko(lesson.word[0])}</span><div><small>${lesson.code}${lesson.add?' · 新字母 '+lesson.add:''}</small><h3>${lesson.title} ${badge}</h3></div><span class="sample">${ko(lesson.word)}</span>${!unlocked?icon('lock'):passed?icon('check'):'<strong>学习'+icon('next')+'</strong>'}`
     return unlocked?link('spiral/'+idx,content,'row '+(passed?'passed':'now')):'<div class="row locked" aria-label="完成前课或开启自由预览后开放">'+content+'</div>'
    }).join('')}</details>`
  }).join('')

  display(`<section class="narrow spiral-shell">
   <div class="line">${link('home',icon('left')+' 返回旧版 116 课','text')}<small>v2.1 螺旋入门样板 · 独立存档，不影响原进度</small></div>
   <section class="card pad spiral-banner">
    <p class="eyebrow">Hangul Step v2.1 · 螺旋式零基础样板（S01–S20）</p>
    <h1>边识字，边开口说韩语</h1>
    <p>第 3 单元即可听懂并开口说「<span lang="ko">안녕하세요.</span> / <span lang="ko">감사합니다.</span> / <span lang="ko">죄송합니다.</span>」；每课主屏精炼易懂，深入原理与易错辨析分层折叠；内建遮字听辨门控、开口自查与柔性复习。</p>
    <div class="line actions">
     ${link('spiral/'+resumeIdx,(doneSet.size?'继续 '+SPIRAL_LESSONS[resumeIdx].code:'从 S01 开始体验')+icon('arrow'),'primary')}
     <button type="button" class="back" id="spiral-preview-toggle">${data.previewAll?'已开启自由预览（点此恢复逐课解锁）':'自由预览全部 S01–S20'}</button>
    </div>
   </section>
   ${dueHtml}
   <div class="line"><h2>螺旋样板目录（前 5 单元 · 20 课）</h2><small>已完成 ${doneSet.size} / ${SPIRAL_LESSONS.length} 课</small></div>
   ${unitHtml}
  </section>`)

  const previewBtn=$('#spiral-preview-toggle')
  if(previewBtn)previewBtn.onclick=()=>{
   data.previewAll=!data.previewAll
   saveSpiral(data)
   spiralHome()
  }
 }

 function spiralLesson(idx){
  const {SPIRAL_LESSONS}=HangulSpiralPilot
  const lesson=SPIRAL_LESSONS[idx]
  if(!lesson)return spiralHome()
  const data=loadSpiralSave()
  const totalSteps=lesson.coreSteps.length+lesson.exercises.length
  let pos=0

  function renderStep(){
   const isExplain=pos<lesson.coreSteps.length
   const meter=Array.from({length:totalSteps},(_,n)=>'<i class="'+(n<=pos?'filled':'')+'"></i>').join('')
   const topBar=`<div class="line">${link('spiral',icon('left')+' 螺旋目录','text')}<small>${lesson.code}　${lesson.title}</small><small>${pos+1} / ${totalSteps}</small></div>
    <div class="meter" aria-label="本课进度">${meter}</div>
    <div class="lesson-track"><span${isExplain?' aria-current="step"':''}>1. 听示范学核心</span><span${!isExplain?' aria-current="step"':''}>2. 分层互动练习</span></div>`

   if(isExplain){
    const st=lesson.coreSteps[pos]
    const drawers=HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese})
    const pic=typeof picture==='function'?picture(st.word):''
    const pieces=!lesson.chunkOnly&&pos>0
     ?'<div class="pieces">'+writingUnits(st.word).map(x=>ko(parts(x).split('').join(' + '))).join('　')+'</div>'
     :''
    display(`<section class="narrow classroom">${topBar}
     <article class="card pad lesson-page">
      <div class="model"><p class="eyebrow">${lesson.chunkOnly?'整块听说 · 暂不考默写':pos===0?'先听示范':'拆开来看'}</p>
       <div class="board">${pic}<div class="big">${ko(st.word)}</div><strong>${st.gloss||lesson.meaning}</strong>${pieces}
       <div class="listen">${audio(st.word)}${audio(st.word,true)}</div></div></div>
      <div class="explanation">
       <h2>${mark(st.title)}</h2>
       <p class="prose">${mark(st.body)}</p>
       ${pos===0?'<p class="tip">本课目标　'+mark(lesson.goal)+'</p>':''}
       ${drawers}
       <p style="margin-top:12px">${button('spiral-ja',japanese?'收起日韩对照':'展开日韩对照','text')}</p>
      </div>
     </article>
     ${pos===lesson.coreSteps.length-1?lessonSlot(lesson.code,'review'):''}
     <div class="line actions">
      ${pos>0?'<button type="button" class="back" id="sp-prev">'+icon('left')+' 上一步</button>':link('spiral','返回目录','text')}
      <button type="button" class="primary" id="sp-next">${pos===lesson.coreSteps.length-1?'进入练习':'下一步'}${icon('arrow')}</button>
     </div></section>`)
    const prevBtn=$('#sp-prev')
    if(prevBtn)prevBtn.onclick=()=>{pos--;renderStep()}
    const nextBtn=$('#sp-next')
    if(nextBtn)nextBtn.onclick=()=>{pos++;renderStep()}
    const jaBtn=main.querySelector('[data-act="spiral-ja"]')
    if(jaBtn)jaBtn.onclick=()=>{
     japanese=!japanese
     try{localStorage.setItem('hangul-step.ja',japanese?'on':'off')}catch{}
     renderStep()
    }
    return
   }

   const exIdx=pos-lesson.coreSteps.length
   const ex=lesson.exercises[exIdx]
   const badge=HangulV2UI.renderScaffoldBadge(ex.tier)
   const drawers=HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese})

   function finishExercise(nextLabel){
    const adv=$('#sp-next')
    if(adv){
     adv.hidden=false
     adv.textContent=nextLabel||(pos===totalSteps-1?'完成本课':'下一题')
     adv.onclick=()=>{
      if(pos===totalSteps-1)renderComplete()
      else{pos++;renderStep()}
     }
    }
   }

   function logRetrieval({skill,correct,assisted=false,invalidReason=null,changeType='none',audioSource=null}){
    if(!data.retrieval||ex.tier==='guided')return
    const res=HangulRetrieval.recordAttempt(data.retrieval,{
     lessonId:lesson.lessonId,pointId:'core',skill,edition:lesson.edition,
     taskId:ex.id,day:spiralToday(),correct,assisted,invalidReason,changeType,audioSource
    })
    data.retrieval=res.state
    saveSpiral(data)
   }

   // Exercise Type 1: Audio-Gated Listening
   if(ex.kind==='listen_pick_form'||ex.kind==='listen_pick_meaning'){
    const gate=HangulV2UI.createAudioGateController(ex,(text,rate,done)=>playClip(text,rate,done))
    function drawGate(fbHtml='',openTrap=null){
     const curDrawers=HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese,openTrapId:openTrap})
     display(`<section class="narrow">${topBar}
      <article class="card pad">${badge}${gate.renderHtml()}${fbHtml}${curDrawers}</article>
      <div class="line actions"><button type="button" class="back" id="sp-prev">${icon('left')} 上一步</button>
      <button type="button" class="primary" id="sp-next" hidden>下一题</button></div></section>`,false)
     $('#sp-prev').onclick=()=>{pos--;renderStep()}
     main.querySelectorAll('[data-gate-rate]').forEach(b=>{b.onclick=()=>{if(gate.setRate(Number(b.dataset.gateRate)))drawGate()}})
     const playBtn=main.querySelector('[data-gate-play]')
     if(playBtn)playBtn.onclick=()=>{
      gate.play(snap=>{
       if(snap.invalidReason==='audio_error'){
        logRetrieval({skill:'listen',correct:false,invalidReason:'audio_error',audioSource:ex.audioSource})
        drawGate('<div class="bad"><strong>播放未完成</strong><p>本次不扣次数、不记错，请检查网络后再点播放。</p></div>')
       }else drawGate()
      })
     }
     main.querySelectorAll('[data-gate-choice]').forEach(b=>{
      b.onclick=()=>{
       const res=gate.choose(Number(b.dataset.gateChoice))
       if(!res.accepted)return
       logRetrieval({skill:'listen',correct:res.correct,audioSource:res.audioSource})
       const fb='<div class="'+(res.correct?'good':'bad')+'"><strong>'+(res.correct?'听辨正确':'再对照一遍')+'</strong><p>刚才播的是 '+ko(res.reveal.word)+(res.reveal.meaning?'（'+res.reveal.meaning+'）':'')+'。'+mark(res.reveal.why)+'</p></div>'
       drawGate(fb,!res.correct?ex.trapId:null)
       finishExercise()
      }
     })
    }
    drawGate()
    return
   }

   // Exercise Type 2: Speak Self-Check
   if(ex.kind==='speak_selfcheck'){
    const ctrl=HangulV2UI.createSpeakSelfCheck(ex)
    function drawSpeak(statusHtml=''){
     display(`<section class="narrow">${topBar}
      <article class="card pad">${badge}${ctrl.renderHtml()}${statusHtml}</article>
      <div class="line actions"><button type="button" class="back" id="sp-prev">${icon('left')} 上一步</button>
      <button type="button" class="primary" id="sp-next" hidden>下一题</button></div></section>`,false)
     $('#sp-prev').onclick=()=>{pos--;renderStep()}
     const sBtn=main.querySelector('[data-speak-step="spoke"]')
     if(sBtn)sBtn.onclick=()=>{ctrl.markSpokeFirst();drawSpeak()}
     const mBtn=main.querySelector('[data-speak-step="model"]')
     if(mBtn)mBtn.onclick=()=>{ctrl.markListenedModel();speak(ex.modelText,false,mBtn);drawSpeak()}
     main.querySelectorAll('[data-speak-check]').forEach(box=>{box.onchange=()=>{ctrl.setCheck(Number(box.dataset.speakCheck),box.checked)}})
     const sub=main.querySelector('[data-speak-submit]')
     if(sub)sub.onclick=()=>{
      const res=ctrl.submit()
      if(!res.ok)return drawSpeak('<div class="bad"><strong>还差一步</strong><p>'+res.reason+'</p></div>')
      drawSpeak('<div class="good"><strong>已完成本次本地口语自查</strong><p>已勾选 '+res.passedCount+' / '+res.total+' 项。可点击继续。</p></div>')
      finishExercise()
     }
    }
    drawSpeak()
    return
   }

   // Exercise Type 3: Pragmatic / Knowledge Multiple Choice
   if(ex.kind==='choice'){
    let done=false
    function drawChoice(fbHtml='',openTrap=null){
     const curDrawers=HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese,openTrapId:openTrap})
     display(`<section class="narrow">${topBar}
      <article class="card pad">${badge}<h2>${mark(ex.prompt)}</h2>
      <div class="choices">${ex.options.map((o,k)=>'<button type="button" class="choice" data-sp-choice="'+k+'"'+(done?' disabled':'')+'>'+mark(o.label)+'</button>').join('')}</div>
      ${fbHtml}${curDrawers}</article>
      <div class="line actions"><button type="button" class="back" id="sp-prev">${icon('left')} 上一步</button>
      <button type="button" class="primary" id="sp-next" hidden>下一题</button></div></section>`,false)
     $('#sp-prev').onclick=()=>{pos--;renderStep()}
     main.querySelectorAll('[data-sp-choice]').forEach(b=>{
      b.onclick=()=>{
       const k=Number(b.dataset.spChoice),right=k===ex.correctIndex
       logRetrieval({skill:'read',correct:right})
       if(right)done=true
       const fb='<div class="'+(right?'good':'bad')+'"><strong>'+(right?'判断准确':'再想想')+'</strong><p>'+mark(ex.options[k].why)+'</p></div>'
       drawChoice(fb,!right?ex.trapId:null)
       if(right)finishExercise()
      }
     })
    }
    drawChoice()
    return
   }

   // Exercise Type 4: Scaffolded Soft-Keyboard Spelling (guided / recall / transfer)
   const scaf=HangulV2UI.createScaffoldController({tier:ex.tier,hints:ex.hints||[]})
   const padChars=[...(ex.padLetters||'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ')]
   let draft='',hintHtml='',solvedEx=false

   function drawSpell(fbHtml='',openTrap=null){
    const curDrawers=HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese,openTrapId:openTrap})
    const modelBox=ex.tier==='guided'&&ex.modelWord
     ?'<div class="board"><div class="big">'+ko(ex.modelWord)+'</div><div class="listen">'+audio(ex.modelWord)+audio(ex.modelWord,true)+'</div></div>'
     :''
    const canShowHintBtn=(ex.hints&&ex.hints.length>0)&&(!solvedEx)
    display(`<section class="narrow">${topBar}
     <article class="card pad">${badge}<h2>${mark(ex.prompt)}</h2>${modelBox}
     <div class="answer"><div id="sp-input" lang="ko" aria-live="polite">${draft.split('').join(' ')}</div>
      <button type="button" class="back" id="sp-undo"${!draft||solvedEx?' disabled':''}>退格</button></div>
     <div class="keys">${padChars.map(k=>'<button type="button" data-sp-key="'+k+'"'+(solvedEx?' disabled':'')+'>'+ko(k)+'</button>').join('')}</div>
     <div class="line">
      ${canShowHintBtn?'<button type="button" class="back" id="sp-hint">要一条提示</button>':'<span></span>'}
      <button type="button" class="primary" id="sp-check"${!draft||solvedEx?' disabled':''}>检查拼写</button>
     </div>
     ${hintHtml}${fbHtml}${curDrawers}</article>
     <div class="line actions"><button type="button" class="back" id="sp-prev">${icon('left')} 上一步</button>
     <button type="button" class="primary" id="sp-next" hidden>下一题</button></div></section>`,false)
    $('#sp-prev').onclick=()=>{pos--;renderStep()}
    const undoBtn=$('#sp-undo')
    if(undoBtn)undoBtn.onclick=()=>{draft=draft.slice(0,-1);drawSpell()}
    main.querySelectorAll('[data-sp-key]').forEach(b=>{
     b.onclick=()=>{draft=(draft+b.dataset.spKey).slice(0,28);drawSpell()}
    })
    const hintBtn=$('#sp-hint')
    if(hintBtn)hintBtn.onclick=()=>{
     const r=scaf.requestHint()
     hintHtml=r.allowed?'<p class="tip">提示：'+mark(r.hint)+'</p>':'<p class="bad">'+r.reason+'</p>'
     drawSpell(fbHtml,openTrap)
    }
    const checkBtn=$('#sp-check')
    if(checkBtn)checkBtn.onclick=()=>{
     const err=writingError({answer:ex.answer},draft)
     const right=!err
     const attemptMeta=scaf.recordFirstAttempt()
     logRetrieval({
      skill:'write',
      correct:right,
      assisted:attemptMeta.assisted,
      changeType:ex.tier==='transfer'?'condition':'none'
     })
     if(right){
      solvedEx=true
      const tag=ex.tier==='guided'?'跟练完成！':attemptMeta.independent?'独立拼写正确！':'借助提示拼对了（已记为跟练，明天无提示再试）。'
      drawSpell('<div class="good"><strong>'+tag+'</strong><p>'+ko(ex.answer)+' · '+writingUnits(ex.answer).map(ch=>parts(ch).split('').join(' + ')+' → '+ch).join('　')+'</p>'+audio(ex.answer)+'</div>')
      finishExercise()
     }else{
      drawSpell('<div class="bad"><strong>再检查一下</strong><p>'+err+'</p></div>',ex.trapId||null)
     }
    }
   }
   drawSpell()
  }

  function renderComplete(){
   if(!data.completed.includes(lesson.lessonId))data.completed.push(lesson.lessonId)
   saveSpiral(data)
   const target=data.retrieval?.targets[lesson.lessonId+':core:write:1']||data.retrieval?.targets[lesson.lessonId+':core:listen:1']
   const status=target?HangulRetrieval.formatTargetStatus(target):'本课已完成，可随时回看或跟读。'
   display(`<section class="narrow card pad">
    <p class="eyebrow">${lesson.code} · 已完成</p>
    <h1>${ko(lesson.word)} · ${lesson.meaning}</h1>
    <p>试着不看屏幕，把刚才学到的词或句子大声说一遍。</p>
    <p class="tip">${status}</p>
    ${lessonSlot(lesson.code,'complete')}
    <div class="line actions">
     ${link('spiral','返回螺旋目录','text')}
     ${idx+1<SPIRAL_LESSONS.length?link('spiral/'+(idx+1),'下一课 '+SPIRAL_LESSONS[idx+1].code+icon('arrow'),'primary'):link('spiral','完成前 20 课样板！','primary')}
    </div></section>`)
  }

  renderStep()
 }

 root.HangulSpiralApp=Object.freeze({spiralHome,spiralLesson,loadSpiralSave})
})(typeof globalThis!=='undefined'?globalThis:this);
