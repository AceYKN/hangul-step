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

 // Derive untested items from the existing per-task history, without migrating
 // anyone's progress or treating an older write/read result as a listening pass.
 function pendingListening(data,lesson){
  const key=[lesson.lessonId,'core','listen',lesson.edition].join(':')
  const history=data.retrieval?.targets?.[key]?.history
  if(!Array.isArray(history))return []
  const last=new Map(history.map(item=>[item?.taskId,item]))
  return lesson.exercises.filter(ex=>ex.kind.startsWith('listen_pick_')&&last.get(ex.id)?.category==='invalid')
 }
 function retryLinks(data,lesson,idx){
  return pendingListening(data,lesson).map(ex=>
   link('spiral/'+idx+'/'+ex.id,lesson.code+' · 第 '+(lesson.exercises.indexOf(ex)+1)+' 题听力未测，点此补练'+icon('next'),'row')
  ).join('')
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

  const pending=SPIRAL_LESSONS.map((lesson,idx)=>retryLinks(data,lesson,idx)).join('')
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
   <div class="line">${link('home',icon('left')+' 返回旧版 116 课','text')}<small>v2.1 螺旋入门全主线 · 独立存档，不影响原进度</small></div>
   <section class="card pad spiral-banner">
    <p class="eyebrow">Hangul Step v2.1 · 螺旋式零基础入门主线（S01–S48 · 12 单元）</p>
    <h1>边识字，边开口说韩语</h1>
    <p>第 3 单元即开口说「<span lang="ko">안녕하세요. / 감사합니다.</span>」，第 6 单元自我介绍，第 9–11 单元点单询价与约时间，第 12 单元上手韩语键盘；复杂双收音与音变例外按需查阅 18 节专题库。</p>
    <div class="line actions">
     ${link('spiral/'+resumeIdx,(doneSet.size?'继续 '+SPIRAL_LESSONS[resumeIdx].code:'从 S01 开始学习')+icon('arrow'),'primary')}
     ${typeof HangulRefClinics!=='undefined'?link('clinics','按需语音与正字专题库（R01–R18）','back'):''}
     <button type="button" class="back" id="spiral-preview-toggle">${data.previewAll?'已开启自由预览（点此恢复逐课解锁）':'自由预览全部 48 课'}</button>
    </div>
   </section>
   ${pending?'<section class="card pad"><h2>待补听辨</h2>'+pending+'</section>':''}
   ${dueHtml}
   <div class="line"><h2>螺旋主线目录（12 单元 · 48 课）</h2><small>已完成 ${doneSet.size} / ${SPIRAL_LESSONS.length} 课</small></div>
   ${unitHtml}
  </section>`)

  const previewBtn=$('#spiral-preview-toggle')
  if(previewBtn)previewBtn.onclick=()=>{
   data.previewAll=!data.previewAll
   saveSpiral(data)
   spiralHome()
  }
 }

 function spiralLesson(idx,retryId){
  const {SPIRAL_LESSONS}=HangulSpiralPilot
  const lesson=SPIRAL_LESSONS[idx]
  if(!lesson)return spiralHome()
  const data=loadSpiralSave()
  const totalSteps=lesson.coreSteps.length+lesson.exercises.length
  // A retry may revisit exactly one pending item, never complete or unlock a lesson.
  const retry=retryId&&pendingListening(data,lesson).find(ex=>ex.id===retryId)
  if(retryId&&!retry)return spiralHome()
  let pos=retry?lesson.coreSteps.length+lesson.exercises.indexOf(retry):0

  function renderStep(){
   const isExplain=pos<lesson.coreSteps.length
   const meter=Array.from({length:totalSteps},(_,n)=>'<i class="'+(n<=pos?'filled':'')+'"></i>').join('')
   const topBar=`<div class="line">${link('spiral',icon('left')+' 螺旋目录','text')}<small>${lesson.code}　${isExplain?lesson.title:'本课练习'}</small><small>${pos+1} / ${totalSteps}</small></div>
    <div class="meter" aria-label="本课进度">${meter}</div>
    <div class="lesson-track"><span${isExplain?' aria-current="step"':''}>1. 听示范学核心</span><span${!isExplain?' aria-current="step"':''}>2. 分层互动练习</span></div>`

   if(isExplain){
    const st=lesson.coreSteps[pos]
    const drawers=HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese})
    const pic=typeof picture==='function'?picture(st.word):''
    const pieces=!lesson.chunkOnly&&pos>0
     ?'<div class="pieces">'+writingUnits(st.word).map(x=>ko(parts(x).split('').join(' + '))).join('　')+'</div>'
     :''
    const contrastHtml=Array.isArray(st.contrastPairs)&&st.contrastPairs.length
     ?'<div class="contrast" role="group" aria-label="逐个对比听">'+st.contrastPairs.map(([w,cue])=>
       button('play',icon('sound')+ko(w)+'<small>'+cue+'</small>','','data-word="'+w+'"')).join('')+'</div>'
     :''
    display(`<section class="narrow classroom">${topBar}
     <article class="card pad lesson-page">
      <div class="model"><p class="eyebrow">${lesson.chunkOnly?'整块听说 · 暂不考默写':pos===0?'先听示范':'拆开来看'}</p>
       <div class="board">${pic}<div class="big">${ko(st.word)}</div><strong>${st.gloss||lesson.meaning}</strong>${pieces}
       <div class="listen">${audio(st.word)}${audio(st.word,true)}</div></div></div>
      <div class="explanation">
       <h2>${mark(st.title)}</h2>
       <p class="prose">${mark(st.body)}</p>
       ${contrastHtml}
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
     if(retry){
      adv.textContent='返回螺旋目录'
      adv.onclick=()=>{location.hash='#spiral'}
      return
     }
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
    const originalHash=location.hash
    let left=false,skipped=false
    function drawGate(fbHtml='',openTrap=null){
     const answered=gate.getSnapshot().answered
     // Even a closed drawer exposes the transcript to readers and page search.
     const curDrawers=answered?HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese,openTrapId:openTrap}):''
     const skip=answered||skipped?'':'<button type="button" class="text" id="sp-skip-listen">暂时不方便听，跳过这题</button>'
     display(`<section class="narrow">${topBar}
      <article class="card pad">${badge}${skipped?'':gate.renderHtml()}${fbHtml}${curDrawers}${skip}</article>
      <div class="line actions">${retry?'':'<button type="button" class="back" id="sp-prev">'+icon('left')+' 上一步</button>'}
      <button type="button" class="primary" id="sp-next" hidden>下一题</button></div></section>`,false)
     if(!retry)$('#sp-prev').onclick=()=>{left=true;pos--;renderStep()}
     if(skip)$('#sp-skip-listen').onclick=()=>{
      skipped=true
      logRetrieval({skill:'listen',correct:false,invalidReason:'skipped',audioSource:ex.audioSource})
      drawGate('<p class="tip" role="status">这题听力未测，不记错。可从螺旋目录的「待补听辨」再试。</p>')
      finishExercise()
     }
     main.querySelectorAll('[data-gate-rate]').forEach(b=>{b.onclick=()=>{if(gate.setRate(Number(b.dataset.gateRate)))drawGate()}})
     const playBtn=main.querySelector('[data-gate-play]')
     if(playBtn)playBtn.onclick=()=>{
      gate.play(snap=>{
       if(left||skipped||location.hash!==originalHash)return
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
      <article class="card pad">${badge}${ctrl.renderHtml()}${statusHtml}
      ${!statusHtml?'<button type="button" class="text" id="sp-skip-model">暂时不方便听说，跳过这题</button>':''}</article>
      <div class="line actions"><button type="button" class="back" id="sp-prev">${icon('left')} 上一步</button>
      <button type="button" class="primary" id="sp-next" hidden>下一题</button></div></section>`,false)
     $('#sp-prev').onclick=()=>{pos--;renderStep()}
     const sBtn=main.querySelector('[data-speak-step="spoke"]')
     if(sBtn)sBtn.onclick=()=>{ctrl.markSpokeFirst();drawSpeak()}
     ctrl.bindModel(main,playClip,drawSpeak)
     const skip=$('#sp-skip-model')
     if(skip)skip.onclick=()=>{
      drawSpeak('<p class="tip" role="status">口语未测。回到这课能重新练习。</p>')
      finishExercise()
     }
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
     const curDrawers=fbHtml?HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese,openTrapId:openTrap}):''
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

   // Exercise Type 4: Real-Time Composing Syllable Block-Builder (CV & CVC blocks)
   const written=ex.orthography||ex.answer
   const LETTER_CUES={
    'ㅇ':'占位圆圈 ㅇ（在开头不发音，在格底发 ng 鼻音）。',
    'ㄴ':'直角 ㄴ，舌尖轻碰上牙龈发 n。',
    'ㅁ':'小方框 ㅁ，合拢双唇发 m。',
    'ㄱ':'朝左下折的拐角 ㄱ，舌根起音 g/k。',
    'ㅂ':'半满水杯 ㅂ，双唇轻爆不哼鼻。',
    'ㄷ':'带盖子 ㄷ，舌尖挡气轻爆。',
    'ㄹ':'像波浪的 ㄹ，舌尖轻弹/贴上牙龈。',
    'ㅈ':'像小帐篷顶加横的 ㅈ。','ㅅ':'像人字撇捺的 ㅅ。','ㅊ':'ㅈ 上多一笔送气 ㅊ。','ㅎ':'小圆顶上两笔的 ㅎ。',
    'ㅋ':'ㄱ 中间加一横送气 ㅋ。','ㅍ':'双唇送气 ㅍ。','ㅌ':'ㄷ 中间加一横送气 ㅌ。',
    'ㄲ':'双写紧音 ㄲ。','ㄸ':'双写紧音 ㄸ。','ㅃ':'双写紧音 ㅃ。','ㅆ':'双写紧音 ㅆ。','ㅉ':'双写紧音 ㅉ。',
    'ㅏ':'竖线右侧带一短横 ㅏ（张嘴 a）。',
    'ㅓ':'竖线左侧带一短横 ㅓ（嘴唇放松 eo）。',
    'ㅣ':'一条干净竖线 ㅣ（嘴角展开 i）。',
    'ㅗ':'长横上短竖朝上 ㅗ（双唇拢圆 o）。',
    'ㅜ':'长横下短竖朝下 ㅜ（双唇拢小 u）。',
    'ㅡ':'一条平横线 ㅡ（嘴角平拉不拢圆 eu）。',
    'ㅠ':'长横下两根短竖 ㅠ（y 滑音 yu）。',
    'ㅛ':'长横上两根短竖 ㅛ（y 滑音 yo）。',
    'ㅔ':'ㅓ 加一竖 ㅔ（e）。','ㅖ':'两短横朝左加竖 ㅖ（ye）。',
    'ㅘ':'ㅗ + ㅏ 合体 ㅘ（wa）。','ㅝ':'ㅜ + ㅓ 合体 ㅝ（wo）。',
    'ㅑ':'两短横朝右 ㅑ（ya）。','ㅕ':'两短横朝左 ㅕ（yeo）。',
    'ㅐ':'ㅏ 加一竖 ㅐ（ae）。','ㅟ':'ㅜ + ㅣ 合体 ㅟ。','ㅞ':'ㅜ + ㅔ 合体 ㅞ。','ㅚ':'ㅗ + ㅣ 合体 ㅚ。',
    'ㅒ':'ㅑ 加一竖 ㅒ。','ㅙ':'ㅗ + ㅐ 合体 ㅙ。','ㅢ':'ㅡ + ㅣ 合体 ㅢ。'
   }
   const scaf=HangulV2UI.createScaffoldController({tier:ex.tier,hints:ex.hints||[]})
   const padChars=[...(ex.padLetters||'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ')]
   const units=writingUnits(ex.answer)
   const blocks=units.map(ch=>{
    const p=[...parts(ch)]
    return {expected:p,hasCoda:p.length===3}
   })
   const slotMeta=[]
   blocks.forEach((b,bi)=>{
    slotMeta.push({bi,role:0,label:'开头',expected:b.expected[0]})
    slotMeta.push({bi,role:1,label:'元音',expected:b.expected[1]})
    if(b.hasCoda)slotMeta.push({bi,role:2,label:'收音',expected:b.expected[2]})
   })
   const needsCodaRow=blocks.some(b=>b.hasCoda)
   const onsetKeys=padChars.filter(c=>initials.includes(c))
   const vowelKeys=padChars.filter(c=>vowels.includes(c))
   const codaKeys=padChars.filter(c=>finals.includes(c))
   const values=slotMeta.map(()=>'')
   let cursor=0,hintHtml='',solvedEx=false,showTrapOnErr=null

   function firstEmpty(){return values.findIndex(v=>!v)}
   function composeBlockGlyph(bi){
    const idxs=slotMeta.map((m,idx)=>m.bi===bi?idx:-1).filter(idx=>idx>=0)
    const a=values[idxs[0]],b=values[idxs[1]],c=idxs[2]!==undefined?values[idxs[2]]:''
    if(a&&b){
     try{return joinBlock(a,b,c||' ')}catch{return a}
    }
    return a||'·'
   }

   function drawSpell(fbHtml=''){
    const activeSlot=slotMeta[cursor]
    const full=values.every(Boolean)
    const modelBox=ex.tier==='guided'&&ex.modelWord
     ?'<div class="board"><div class="big">'+ko(ex.modelWord)+'</div><div class="listen">'+audio(ex.modelWord)+audio(ex.modelWord,true)+'</div></div>'
     :''
    const recallAudio=ex.tier==='recall'
     ?'<div class="listen">'+button('play',icon('sound')+' 听一遍','sound-pill','data-word="'+(ex.audioWord||ex.answer)+'"')+button('play','慢速','slow','data-word="'+(ex.audioWord||ex.answer)+'"')+'</div>'
     :''
    const blocksHtml='<div id="blocks" aria-live="polite">'+blocks.map((b,bi)=>{
     const idxs=slotMeta.map((m,idx)=>m.bi===bi?idx:-1).filter(idx=>idx>=0)
     const isActiveBlock=!solvedEx&&activeSlot&&activeSlot.bi===bi
     const cells=idxs.map(idx=>{
      const m=slotMeta[idx],val=values[idx]
      const canClick=idx<=cursor||Boolean(val)||idx===firstEmpty()
      return '<button type="button" data-sp-slot="'+idx+'" aria-label="第 '+(bi+1)+' 格的'+m.label+' '+(val||'未填')+'" aria-pressed="'+(idx===cursor&&!solvedEx)+'"'+(solvedEx||!canClick?' disabled':'')+'>'+ko(val||'＿')+'</button>'
     }).join('')
     return '<div class="block'+(isActiveBlock?' active':'')+'"><b>'+ko(composeBlockGlyph(bi))+'</b><div>'+cells+'</div></div>'
    }).join('')+'</div>'

    const cueText=solvedEx
     ?'拼出了 '+ex.answer
     :full
      ?'全部格位已填好，可点任意字母修改或点「检查拼写」'
      :'第 '+(activeSlot.bi+1)+' 格 · 选'+activeSlot.label+'（共 '+blocks.length+' 格）'

    const rowHtml=(title,keys,roleNum)=>{
     const enabled=!solvedEx&&activeSlot&&activeSlot.role===roleNum
     return '<div class="keys"><small>'+title+'</small>'+keys.map(k=>
      '<button type="button" data-sp-key="'+k+'"'+(enabled?'':' disabled')+'>'+ko(k)+'</button>').join('')+'</div>'
    }

    const canShowHintBtn=Boolean(ex.hints&&ex.hints.length>0)&&!solvedEx&&ex.tier!=='transfer'
    // Keep Layers 2-4 hidden while recall/transfer is unanswered so drawers never spoil or clutter!
    const drawerHtml=(solvedEx||showTrapOnErr)
     ?HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese,openTrapId:showTrapOnErr})
     :''

    display(`<section class="narrow">${topBar}
     <article class="card pad">${badge}<h2>${mark(ex.prompt)}</h2>${modelBox}
     <div class="builder spiral-builder${solvedEx?' complete':''}">
      ${recallAudio}
      ${blocksHtml}
      <div class="line"><strong id="cue">${cueText}</strong>${canShowHintBtn?'<button type="button" class="back" id="sp-hint">给点提示</button>':''}</div>
      ${hintHtml}
      ${rowHtml('开头',onsetKeys,0)}
      ${rowHtml('元音',vowelKeys,1)}
      ${needsCodaRow?rowHtml('收音',codaKeys,2):''}
      <div class="line">
       <button type="button" class="back" id="sp-undo"${values.every(v=>!v)||solvedEx?' disabled':''}>退格</button>
       <button type="button" class="primary" id="sp-check"${!full||solvedEx?' disabled':''}>检查拼写</button>
      </div>
     </div>
     ${fbHtml}${drawerHtml}</article>
     <div class="line actions"><button type="button" class="back" id="sp-prev">${icon('left')} 上一步</button>
     <button type="button" class="primary" id="sp-next" hidden>下一题</button></div></section>`,false)

    $('#sp-prev').onclick=()=>{pos--;renderStep()}
    main.querySelectorAll('[data-sp-slot]').forEach(btn=>{
     btn.onclick=()=>{cursor=Number(btn.dataset.spSlot);drawSpell()}
    })
    const undoBtn=$('#sp-undo')
    if(undoBtn)undoBtn.onclick=()=>{
     const lastFilled=values.map((v,i)=>v?i:-1).filter(i=>i>=0).at(-1)
     if(lastFilled!==undefined){values[lastFilled]='';cursor=lastFilled}
     drawSpell()
    }
    main.querySelectorAll('[data-sp-key]').forEach(b=>{
     b.onclick=()=>{
      if(solvedEx||!slotMeta[cursor])return
      values[cursor]=b.dataset.spKey
      const next=firstEmpty()
      cursor=next>=0?next:slotMeta.length-1
      drawSpell()
     }
    })
    const hintBtn=$('#sp-hint')
    if(hintBtn)hintBtn.onclick=()=>{
     const r=scaf.requestHint()
     hintHtml=r.allowed?'<p id="clue" role="status">提示：'+mark(r.hint)+'</p>':'<p class="bad">'+r.reason+'</p>'
     drawSpell(fbHtml)
    }
    const checkBtn=$('#sp-check')
    if(checkBtn)checkBtn.onclick=()=>{
     const badIdx=slotMeta.findIndex((m,idx)=>values[idx]!==m.expected)
     const right=badIdx<0
     const attemptMeta=scaf.recordFirstAttempt()
     logRetrieval({
      skill:'write',
      correct:right,
      assisted:attemptMeta.assisted,
      changeType:ex.tier==='transfer'?'condition':'none'
     })
     if(right){
      solvedEx=true
      showTrapOnErr=null
      const tag=ex.tier==='guided'?'跟练完成！':attemptMeta.independent?'独立拼写正确！':'借助提示拼对了（已记为跟练，明天无提示再试）。'
      drawSpell('<div class="good"><strong>'+tag+'</strong><p>'+ko(written)+' · '+units.map(ch=>parts(ch).split('').join(' + ')+' → '+ch).join('　')+'</p>'+audio(ex.audioWord||written)+'</div>')
      finishExercise()
     }else{
      const m=slotMeta[badIdx]
      cursor=badIdx
      showTrapOnErr=ex.trapId||null
      const detail='第 '+(m.bi+1)+' 格的'+m.label+'还不对。'+(ex.tier==='transfer'?'再想一想本课规则后改这一格。':(LETTER_CUES[m.expected]||'再听一遍对照这一格。'))
      drawSpell('<div class="bad"><strong>再检查第 '+(m.bi+1)+' 格</strong><p>'+mark(detail)+'</p></div>')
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
    ${retryLinks(data,lesson,idx)}
    ${lessonSlot(lesson.code,'complete')}
    <div class="line actions">
     ${link('spiral','返回螺旋目录','text')}
     ${idx+1<SPIRAL_LESSONS.length?link('spiral/'+(idx+1),'下一课 '+SPIRAL_LESSONS[idx+1].code+icon('arrow'),'primary'):link('clinics','探索按需专题库 R01–R18'+icon('arrow'),'primary')}
    </div></section>`)
  }

  renderStep()
 }

 function clinicsHome(){
  if(typeof HangulRefClinics==='undefined')return spiralHome()
  const {REF_GROUPS,REF_CLINICS}=HangulRefClinics
  const groupsHtml=REF_GROUPS.map((g,gi)=>{
   const items=REF_CLINICS.slice(g.range[0],g.range[1])
   return `<details class="unit" open><summary><span class="chip">${g.code}</span>${g.title}<small>${items.length} 节</small>${icon('next')}</summary>
    ${items.map((c,j)=>{
     const idx=g.range[0]+j
     return link('clinic/'+idx,`<span class="tile t${gi%4}">${ko(c.word[0])}</span><div><small>${c.code} · ${c.ruleRef}</small><h3>${c.title}</h3></div><span class="sample">${ko(c.word)}</span><strong>查阅${icon('next')}</strong>`,'row')
    }).join('')}</details>`
  }).join('')
  display(`<section class="narrow spiral-shell">
   <div class="line">${link('spiral',icon('left')+' 返回螺旋主线','text')}<small>随用随查 · 绝不设为开口门槛</small></div>
   <section class="card pad spiral-banner">
    <p class="eyebrow">语音与正字法按需专题库（R01–R18）</p>
    <h1>遇到复杂双收音与音变例外，点开即查</h1>
    <p>完整承接韩国国立国语院《标准发音法》与《韩文正字法》全部高阶边界（隔音、腭化反例、字母名连读、ㅎ 四路、11 复合双收音、紧/鼻/流/添音、间音 ㅅ 6 特例与头音法则），在 1–4 级遇到真实词汇时随时查阅。</p>
   </section>
   ${groupsHtml}
  </section>`)
 }

 function clinicDetail(idx){
  if(typeof HangulRefClinics==='undefined')return spiralHome()
  const {REF_CLINICS}=HangulRefClinics
  const c=REF_CLINICS[idx]
  if(!c)return clinicsHome()
  let fbHtml=''
  function draw(){
   const exRows=c.examples.map(e=>`<div class="row"><div><strong>${ko(e.word)}</strong> <small>${mark(e.pron)}</small><p>${mark(e.note)}</p></div>${audio(e.word)}</div>`).join('')
   display(`<section class="narrow">
    <div class="line">${link('clinics',icon('left')+' 专题库目录','text')}<small>${c.code} · ${c.ruleRef}</small></div>
    <article class="card pad">
     <p class="eyebrow">${c.code} · 触发挂钩：${c.triggerHook}</p>
     <h1>${mark(c.title)}</h1>
     <p class="prose">${mark(c.summary)}</p>
     <p class="tip"><strong>易错红线：</strong>${mark(c.trap)}</p>
     <h2 style="margin-top:20px">代表例词与示范音频</h2>
     <div class="card" style="margin-top:10px">${exRows}</div>
     <h2 style="margin-top:22px">一题自检</h2>
     <p class="prose">${mark(c.check.prompt)}</p>
     <div class="choices">${c.check.options.map((o,k)=>'<button type="button" class="choice" data-cl-opt="'+k+'">'+mark(o.label)+'</button>').join('')}</div>
     ${fbHtml}
    </article>
    <div class="line actions">
     ${idx>0?link('clinic/'+(idx-1),icon('left')+' 上一专题 '+REF_CLINICS[idx-1].code,'back'):link('clinics','返回目录','text')}
     ${idx+1<REF_CLINICS.length?link('clinic/'+(idx+1),'下一专题 '+REF_CLINICS[idx+1].code+icon('arrow'),'primary'):link('spiral','回到螺旋主线','primary')}
    </div></section>`,false)
   main.querySelectorAll('[data-cl-opt]').forEach(b=>{
    b.onclick=()=>{
     const k=Number(b.dataset.clOpt),right=k===c.check.correctIndex
     fbHtml='<div class="'+(right?'good':'bad')+'"><strong>'+(right?'判断准确':'再核对规则')+'</strong><p>'+mark(c.check.options[k].why)+'</p></div>'
     draw()
    }
   })
  }
  draw()
 }

 root.HangulSpiralApp=Object.freeze({spiralHome,spiralLesson,clinicsHome,clinicDetail,loadSpiralSave})
})(typeof globalThis!=='undefined'?globalThis:this);
