// Interactive Spiral Foundation Pilot UI (#spiral and #spiral/:idx)
// Powered by src/spiral-pilot.js, src/retrieval.js (soft-lapse SRS), and src/v2-ui.js.
// Persisted in its own key `hangul-step.spiral.v1` so v1/v2 saves are never touched.
;(function(root){
 const SPIRAL_KEY='hangul-step.spiral.v1'

 // Only authored visual cues. Never derive a picture from a correct answer
 // or expose the lookup key in the learner's markup or accessible name.
 const scenes={
  child:'아이',cucumber:'오이',tree:'나무',
  self:['说话的人用手指着自己，表示“我”',
   '<path fill="#8bc5e0" d="M21 69q3-23 33-23t33 23Z"/><path fill="#f9c796" d="M48 38v10q7 10 14 0V38"/>'+
   '<path fill="#ffd3a6" d="M39 19Q38 3 55 3t16 16q10-1 4 10l-4 1q-2 13-16 13T39 30l-4-1q-6-11 4-10Z"/>'+
   '<path fill="#65493e" d="M38 20C33 6 44 2 55 2s21 4 17 19l-9-9q-6 8-25 8Z"/><path d="M48 24v2m14-2v2m-13 5q6 6 12 0"/>'+
   '<path fill="#ffd3a6" d="M93 64l-19-9-13 2q-4 3 0 5l7 1 6 5h17Z"/><path stroke="#b77028" d="M52 56l-4-3m4 11-5 1"/>'],
  milk:['一盒牛奶和一杯倒好的牛奶',
   '<path fill="#fbfdfc" d="M18 21 28 9h29l11 12v44H18Z"/><path fill="#8fcde8" d="M18 21h36l7-12H28Zm10-12V4h33v5ZM18 54q9-8 18 0t18 0v11H18Z"/>'+
   '<path fill="#d9e9ee" d="M54 21l7-12 7 12v44H54Z"/><path fill="#8fcde8" d="M36 27q-14 17 0 18 14-1 0-18Z"/>'+
   '<path fill="#f2faff" d="M69 32h32l-4 33H73Z"/><path fill="#fffcef" d="M70 41q5-4 15 0t15 0l-3 24H73Z"/><path stroke="#91c5d0" d="m78 47 1 12"/>']
 }
 function sceneCards(ex){
  if(!ex.scenes||!(ex.kind==='speak_selfcheck'||(ex.kind==='spell'&&ex.tier==='recall')))return ''
  const images=ex.scenes.map(key=>{
   const scene=scenes[key]
   return typeof scene==='string'?picture(scene):pictureCard(scene)
  })
  if(images.length===1)return '<div class="sp-picture">'+images[0]+'</div>'
  return '<ol class="sp-pictures" aria-label="按序号说出图中的词">'+images.map((img,i)=>
   '<li><b aria-hidden="true">'+(i+1)+'</b>'+img+'</li>').join('')+'</ol>'
 }

 // Draw once per question visit, outside the feedback/replay render loops.
 // Keep each diagnosis attached to its option and leave authored data untouched.
 function presentChoices(task){
  if(!task.options)return task
  const options=shuffleZero(task.options)
  return {...task,options,correctIndex:options.indexOf(task.options[task.correctIndex])}
 }

 // Only a successful read can authorize a write. An unreadable save may be
 // displayed as an empty practice session, never replaced by that fallback.
 const snapshots=new WeakMap()
 function loadSpiralSave(){
  const fallback=()=>({
   completed:[],
   previewAll:false,
   retrieval:typeof HangulRetrieval!=='undefined'?HangulRetrieval.createRetrievalState():null
  })
  try{
   const raw=localStorage.getItem(SPIRAL_KEY)
   if(raw===null){
    const fresh=fallback()
    snapshots.set(fresh,null)
    return fresh
   }
   const parsed=JSON.parse(raw)
   if(!parsed||!Array.isArray(parsed.completed))return fallback()
   if(typeof HangulRetrieval!=='undefined'&&parsed.retrieval){
    parsed.retrieval=HangulRetrieval.importRetrieval(parsed.retrieval)
   }else if(typeof HangulRetrieval!=='undefined'){
    parsed.retrieval=HangulRetrieval.createRetrievalState()
   }
   if(parsed.retrieval&&!parsed.retrieval.targets)return fallback()
   snapshots.set(parsed,raw)
   return parsed
  }catch{return fallback()}
 }

 function saveSpiral(data){
  if(!snapshots.has(data))return false
  try{
   const value=JSON.stringify(data)
   if(localStorage.getItem(SPIRAL_KEY)!==snapshots.get(data))return false
   localStorage.setItem(SPIRAL_KEY,value)
   return localStorage.getItem(SPIRAL_KEY)===value
  }catch{return false}
 }

 function spiralToday(){
  return typeof HangulRetrieval!=='undefined'
   ?HangulRetrieval.localDayFromNow(Date.now())
   :new Date().toISOString().slice(0,10)
 }

 // Derive untested items from the existing per-task history, without migrating
 // anyone's progress or treating an older write/read result as a listening pass.
 function pendingListening(data,lesson){
  const key=[lesson.lessonId,'core','listen',HangulSpiralPilot.skillEdition(lesson,'listen')].join(':')
  const history=data.retrieval?.targets?.[key]?.history
  if(!Array.isArray(history))return []
  const last=new Map(history.filter(item=>!item?.dailyReview).map(item=>[item?.taskId,item]))
  return lesson.exercises.filter(ex=>ex.kind.startsWith('listen_pick_')&&last.get(ex.id)?.category==='invalid')
 }
 function retryLinks(data,lesson,idx){
  return pendingListening(data,lesson).map(ex=>
   link('spiral/'+idx+'/'+ex.id,lesson.code+' · 第 '+(lesson.exercises.indexOf(ex)+1)+' 题听力未测，点此补练'+icon('next'),'row')
  ).join('')
 }

 // A due item is one skill in one edition. Only an exercise actually
 // encountered on that target is eligible, never an unseen transfer.
 const skillNames={read:'辨认',write:'拼写',listen:'听辨'}
 const observed=new Set(['guided','recall','retention','recognition','miss','condition_transfer','context_transfer','speaker_recognition'])
 function reviewRows(data,day){
  const R=root.HangulRetrieval,lessons=HangulSpiralPilot.SPIRAL_LESSONS
  if(!R||!data.retrieval?.targets)return []
  const rows=[]
  for(const [key,t]of Object.entries(data.retrieval.targets)){
   const idx=lessons.findIndex(l=>l.lessonId===t?.lessonId),l=lessons[idx]
   if(!l||t.legacyWrittenOnly||t.edition!==HangulSpiralPilot.skillEdition(l,t.skill)||t.pointId!=='core'||!Object.hasOwn(skillNames,t.skill)||
    key!==R.targetKey(t)||!R.isValidDay(t.dueDate)||!R.isTargetDue(t,day)||
    !Array.isArray(t.history)||!Array.isArray(t.exposed)||!Number.isInteger(t.round)||t.round<0||t.round>3)continue
   const pool=l.exercises.filter(e=>e.tier!=='guided'&&t.exposed.includes(e.id)&&
    (t.skill==='write'?e.kind==='spell':t.skill==='read'?e.kind==='choice':
      e.kind==='listen_pick_form'||e.kind==='listen_pick_meaning'))
   // A correction without its original attempt, an imported marker or a
   // bare exposure is not a prior-day attempt.
   const valid=t.history.filter(h=>h&&observed.has(h.category)&&R.isValidDay(h.day)&&h.day<day&&
    ['correct','miss','assisted_ok','assisted_retry','practice_ok','practice_miss'].includes(h.result)&&pool.some(e=>e.id===h.taskId))
   if(!valid.length||t.lastDecidedDay===day)continue
   // Recheck the actual failed item; otherwise rotate the least recent familiar task.
   const retry=t.recheckPending&&valid.findLast(h=>h.assisted||h.result==='miss')
   const last=e=>valid.findLastIndex(h=>h.taskId===e.id)
   const familiar=pool.filter(e=>last(e)>=0).sort((a,b)=>last(a)-last(b))
   const exercise=pool.find(e=>e.id===retry?.taskId)||familiar[0]
   if(exercise)rows.push({idx,key,target:t,exercise,route:'spiral-review/'+idx+'/'+t.skill})
  }
  return rows.sort((a,b)=>a.target.dueDate.localeCompare(b.target.dueDate)||a.idx-b.idx)
 }

 function reviewLinks(rows){
  return rows.map(({idx,target,route})=>link(route,
   '<div><small>'+HangulSpiralPilot.SPIRAL_LESSONS[idx].code+' · '+skillNames[target.skill]+'</small>'+
   '<h3>'+(target.recheckPending?'次日复查':target.phase==='maintenance'?'长期抽查':'熟题巩固')+'</h3>'+
   '<small>'+target.dueDate+' 到期</small></div>'+icon('next'),'row')).join('')
 }

 // Some classroom directions point back to a demonstration or reveal a
 // specific letter. Give these familiar tasks a self-contained recall cue.
 const recallCues={
  's01-r1':'写出“孩子”。','s02-r1':'写出“黄瓜”。','s04-r1':'写出“树”。',
  's05-r1':'写出“母亲”。','s08-r1':'写出“悠悠球”。',
  's17-t1':'用礼貌的语气告诉对方“是树”。','s18-t1':'用礼貌的语气告诉对方“是水”。',
  's28-t1':'用宾语标记和“看”，写出“看帽子”。',
  's29-r2':'写出“衣服”。','s30-r1':'写出“一起”。','s31-r1':'写出“汤饭”。',
  's37-t1':'写出“三杯”。','s41-t1':'写出“一点半”。',
  's46-r1':'写出“门”，再接上主语助词。','s46-t1':'写出“米饭”，再接上主语助词。',
  's48-r1':'写出“汤汁”。'
 }
 function recallTask(ex){
  const prompt=recallCues[ex.id]||ex.prompt.replace('听音独立','独立').replace(/^[^：]*迁移：/u,'')
  return {...ex,tier:'spaced',prompt}
 }

 function spiralReview(idx,skill,active=()=>true){
  const R=root.HangulRetrieval,day=spiralToday(),data=loadSpiralSave()
  const rows=reviewRows(data,day)
  const row=rows.find(r=>r.idx===idx&&r.target.skill===skill)
  const rollback=data.retrieval?.latestDay>day
  if(!row||rollback){
   display(`<section class="narrow card pad"><h1>今日复习</h1>
    ${rollback?'<p class="bad">当前日期早于已有练习日期，请先核对设备时钟。</p>':
     rows.length?'<p>还有 '+rows.length+' 项。直接试做，再看解释。</p>'+reviewLinks(rows):
     '<p>目前没有到期的练习。</p>'}
    ${link('spiral','返回课程目录','back')}</section>`)
   return
  }
  const {exercise,key,target}=row
  let expected=JSON.stringify(target),correction=false
  const review={active,exercise:recallTask(exercise),skill,notice:'',failed:false,record}
  // Looking at a hint and reloading must not turn an assisted answer into
  // an independent success. This marker makes no decision and consumes no item.
  review.hinted=target.helpDay===day&&target.helpTask===exercise.id
  review.rememberHint=()=>record({hintOnly:true})
  function record({correct,assisted=false,invalidReason=null,audioSource=null,inputMode=null,hintOnly=false,rates=[]}){
   if(!active()||review.failed)return
   const current=loadSpiralSave()
   const reject=message=>{review.failed=true;review.notice=message+'。本次仅练习，不更新复习时间。'}
   if(day!==spiralToday()||current.retrieval?.latestDay>day)return reject('日期已变化，请重新打开今日复习')
   if(JSON.stringify(current.retrieval?.targets?.[key])!==expected)return reject('本项记录已变化，请重新打开今日复习')
   const save=t=>{
    if(!saveSpiral(current))return reject('记录已变化或本机未能保存')
    expected=JSON.stringify(t)
    return true
   }
   if(hintOnly){
    if(!correction&&!review.hinted){
     const t=current.retrieval.targets[key]
     t.helpDay=day;t.helpTask=exercise.id
     if(save(t))review.hinted=true
    }
    return
   }
   assisted=assisted||review.hinted
   const event=R.recordAttempt(current.retrieval,{
    lessonId:target.lessonId,pointId:target.pointId,skill,edition:target.edition,day,
    zone:Intl.DateTimeFormat().resolvedOptions().timeZone,taskId:exercise.id,
    submissionId:JSON.stringify(['spiral-review',key,day,target.dueDate,current.retrieval.targets[key].history.length]),
    correct,assisted,invalidReason,audioSource,isCorrection:correction,changeType:'none'
   })
   if(event.duplicate)return reject('这次复习已经记录过了')
   const trace=event.target.history.at(-1)
   trace.dailyReview=true
   trace.mode=skill==='write'?'production':'recognition'
   if(inputMode)trace.inputMode=inputMode
   if(skill==='listen'){trace.audioSource=audioSource;trace.listeningEvidence=false;trace.rates=[...rates];trace.plays=rates.length}
   if(trace.mode==='recognition'&&['recall','retention'].includes(trace.category))trace.category='recognition'
   current.retrieval=event.state
   if(!save(event.target))return
   if(!invalidReason){
    review.notice=(correction?'已记为订正，保留首次结果。':assisted?'已记为跟练，明天再独立试一次。':
     correct?'已记录本次复习。':'今天可以继续订正。')+'下次：'+event.target.dueDate+'。'
    correction=!correct||assisted
   }
   return event
  }
  return spiralLesson(idx,undefined,review)
 }

 function spiralHome(){
  const {SPIRAL_UNITS,SPIRAL_LESSONS}=HangulSpiralPilot
  const data=loadSpiralSave()
  const doneSet=new Set(SPIRAL_LESSONS.filter(l=>data.completed.includes(l.lessonId)).map(l=>l.lessonId))
  const today=spiralToday()
  // reviewRows verifies the edition as well as a matching attempt.
  const dueList=reviewRows(data,today)
  const nextIdx=SPIRAL_LESSONS.findIndex(l=>!doneSet.has(l.lessonId))
  const resumeIdx=nextIdx<0?0:nextIdx

  const dueHtml=dueList.length
   ?`<section class="card pad"><div class="line"><h2>今日复习 · ${dueList.length} 项到期</h2>
     ${link('spiral-review','查看全部','text')}</div>
     <p>先自己做，再对照。用过提示的题，明天可以再试。</p>
     ${reviewLinks(dueList)}</section>`:''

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
   <div class="line">${link('home',icon('left')+' 返回首页','text')}<small>入门主线</small></div>
   <section class="card pad spiral-banner">
    <p class="eyebrow">零基础入门主线（S01–S48 · 12 单元）</p>
    <h1>边识字，边开口说韩语</h1>
    <p>第 3 单元即开口说「<span lang="ko">안녕하세요. / 감사합니다.</span>」，第 6 单元自我介绍，第 9–11 单元点单询价与约时间，第 12 单元上手韩语键盘；复杂双收音与音变例外按需查阅 18 节专题库。</p>
    <div class="line actions">
     ${nextIdx<0?link('curriculum','查看进阶课程'+icon('arrow'),'primary'):link('spiral/'+resumeIdx,(doneSet.size?'继续 '+SPIRAL_LESSONS[resumeIdx].code:'从 S01 开始学习')+icon('arrow'),'primary')}
     ${typeof HangulRefClinics!=='undefined'?link('clinics','按需语音与正字专题库（R01–R18）','back'):''}
     <button type="button" class="back" id="spiral-preview-toggle">${data.previewAll?'已开启自由预览（点此恢复逐课解锁）':'自由预览全部 48 课'}</button>
    </div>
   </section>
   ${pending?'<section class="card pad"><h2>待补听辨</h2>'+pending+'</section>':''}
   ${dueHtml}
   <div class="line"><h2>入门目录（12 单元 · 48 课）</h2><small>已完成 ${doneSet.size} / ${SPIRAL_LESSONS.length} 课</small></div>
   ${unitHtml}
  </section>`)

  const previewBtn=$('#spiral-preview-toggle')
  if(previewBtn)previewBtn.onclick=()=>{
   const fresh=loadSpiralSave()
   fresh.previewAll=!data.previewAll
   if(!saveSpiral(fresh)){
    previewBtn.textContent='预览设置未保存，请刷新后重试。'
    return
   }
   spiralHome()
  }
 }

 function spiralLesson(idx,retryId,review=null){
  const {SPIRAL_LESSONS}=HangulSpiralPilot
  const source=SPIRAL_LESSONS[idx]
  if(!source)return spiralHome()
  const lesson=review?{...source,coreSteps:[],exercises:[review.exercise]}:source
  const data=loadSpiralSave()
  const totalSteps=lesson.coreSteps.length+lesson.exercises.length
  // A retry may revisit exactly one pending item, never complete or unlock a lesson.
  const retry=retryId&&pendingListening(data,lesson).find(ex=>ex.id===retryId)
  if(retryId&&!retry)return spiralHome()
  let unsaved=false
  const warning='记录已变化或本机未能保存。请返回目录重新打开本课。'
  let pos=retry?lesson.coreSteps.length+lesson.exercises.indexOf(retry):0

  // Native buttons deliver detail=0 on keyboard or assistive-technology
  // activation. Never move a pointer user's focus to a different control.
  const fromKeyboard=event=>event?.detail===0
  function exerciseFocus(...selectors){
   for(const selector of selectors){
    const el=main.querySelector(selector)
    if(el&&!el.matches(':disabled,[hidden]')){
     el.focus()
     return true
    }
   }
   return false
  }
  function guardRepeat(button){
   button.addEventListener('keydown',event=>{
    if(event.repeat&&(event.key==='Enter'||event.key===' '))event.preventDefault()
   })
  }

  function renderStep(keyboardEntry=false){
   if(review&&pos<0){location.hash='spiral-review';return}
   const isExplain=pos<lesson.coreSteps.length
   const meter=Array.from({length:totalSteps},(_,n)=>'<i class="'+(n<=pos?'filled':'')+'"></i>').join('')
   const topBar=review?`<div class="line">${link('spiral-review','← 今日复习','text')}
    <small>${source.code} · ${skillNames[review.skill]}</small></div>
    <p class="tip">这是做过的题。答对可以延长复习间隔。</p><p data-review-notice role="status"></p>`:`<div class="line">${link('spiral',icon('left')+' 螺旋目录','text')}<small>${lesson.code}　${isExplain?lesson.title:'本课练习'}</small><small>${pos+1} / ${totalSteps}</small></div>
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
       <div data-spiral-core-drawers>${drawers}</div>
       <p style="margin-top:12px">${button('spiral-ja','日韩对照','text','aria-pressed="'+japanese+'"')}
        <small data-spiral-ja-state aria-hidden="true">（${japanese?'已开启':'已关闭'}）</small></p>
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
    if(nextBtn)nextBtn.onclick=event=>{pos++;renderStep(fromKeyboard(event))}
    const jaBtn=main.querySelector('[data-act="spiral-ja"]')
    if(jaBtn){
     guardRepeat(jaBtn)
     jaBtn.onclick=()=>{
      japanese=!japanese
      try{localStorage.setItem('hangul-step.ja',japanese?'on':'off')}catch{}
      // Change only the optional drawers; leave the native toggle and its
      // keyboard focus in place, with one stable accessible name and state.
      stopSound()
      jaBtn.setAttribute('aria-pressed',String(japanese))
      main.querySelector('[data-spiral-ja-state]').textContent=japanese?'（已开启）':'（已关闭）'
      const drawerHost=main.querySelector('[data-spiral-core-drawers]')
      const opened=new Set([...drawerHost.querySelectorAll('details[open][data-layer]')].map(d=>d.dataset.layer))
      drawerHost.innerHTML=HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese})
      drawerHost.querySelectorAll('details[data-layer]').forEach(d=>{d.open=opened.has(d.dataset.layer)})
     }
    }
    return
   }

   const exIdx=pos-lesson.coreSteps.length
   const ex=presentChoices(lesson.exercises[exIdx])
   const badge=review&&review.skill!=='write'
    ?'<div class="scaffold-head" data-tier="spaced"><span class="chip tier-spaced">延时辨认</span><small>选对表示能认出来，不代表已经能独立说写。</small></div>'
    :ex.scenes&&ex.kind==='speak_selfcheck'&&ex.tier==='guided'
    ?'<div class="scaffold-head" data-tier="guided"><span class="chip tier-guided">看图开口</span><small>先自己说，再听示范。这里只做自查，不计独立成绩。</small></div>'
    :HangulV2UI.renderScaffoldBadge(ex.tier,{allowHintBeforeFirst:ex.allowHintBeforeFirst})
   function showExercise(html,move=false){
    if(review&&!review.active())return
    display(html,move)
    if(!review){
     if(unsaved)main.querySelector('article').insertAdjacentHTML('beforeend','<p class="bad" role="alert">'+warning+'</p>')
     return
    }
    const notice=main.querySelector('[data-review-notice]')
    notice.textContent=review.notice
    if(review.failed)notice.className='bad'
    $('#sp-prev').textContent='返回复习列表'
   }

   function finishExercise(nextLabel,{keyboard=false,feedback=null}={}){
    const adv=$('#sp-next')
    if(!adv)return
    adv.hidden=false
    if(retry){
     adv.textContent='返回螺旋目录'
     adv.onclick=()=>{location.hash='#spiral'}
    }else if(review){
     const next=reviewRows(loadSpiralSave(),spiralToday()).find(r=>r.idx!==idx||r.target.skill!==review.skill)
     adv.textContent=next?'下一项复习':'返回今日复习'
     adv.onclick=()=>{location.hash=next?next.route:'spiral-review'}
    }else{
     adv.textContent=nextLabel||(pos===totalSteps-1?'完成本课':'下一题')
     adv.onclick=event=>{
      if(pos===totalSteps-1)renderComplete()
      else{pos++;renderStep(fromKeyboard(event))}
     }
    }
    if(feedback)adv.setAttribute('aria-describedby',feedback)
    guardRepeat(adv)
    if(keyboard)exerciseFocus('#sp-next')
   }

   function logRetrieval(attempt){
    if(review)return review.record(attempt)
    const {skill,correct,assisted=false,invalidReason=null,changeType='none',audioSource=null,inputMode=null}=attempt
    if(!data.retrieval||ex.tier==='guided'||unsaved)return
    const desc={lessonId:lesson.lessonId,pointId:'core',skill,edition:HangulSpiralPilot.skillEdition(lesson,skill)}
    const day=spiralToday(),zone=Intl.DateTimeFormat().resolvedOptions().timeZone
    // Keep unrelated changes (other review, completion, preview) but never
    // regrade an item another tab has changed since we opened this class.
    const fresh=loadSpiralSave(),key=HangulRetrieval.targetKey(desc)
    const target=fresh.retrieval.targets[key]
    if(JSON.stringify(target)!==JSON.stringify(data.retrieval.targets[key])){
     unsaved=true
     return
    }
    const history=target?.history||[]
    const hinted=target?.helpDay===day&&target.helpTask===ex.id
    const isCorrection=history.some(h=>h.day===day&&h.taskId===ex.id&&
     (h.assisted||h.category==='miss'||h.result==='miss'||h.result==='practice_miss'))
    const res=HangulRetrieval.recordAttempt(fresh.retrieval,{
     ...desc,taskId:ex.id,day,zone,correct,assisted:assisted||hinted,invalidReason,changeType,audioSource,isCorrection
    })
    if(inputMode)res.target.history.at(-1).inputMode=inputMode
    fresh.retrieval=res.state
    if(!saveSpiral(fresh))unsaved=true
    else data.retrieval.targets[key]=res.target
    return res
   }

   // Exercise Type 1: Audio-Gated Listening
   if(ex.kind==='listen_pick_form'||ex.kind==='listen_pick_meaning'){
    const gate=HangulV2UI.createAudioGateController(ex,(text,rate,done)=>playClip(text,rate,done))
    const originalHash=location.hash,rates=[]
    let left=false,skipped=false
    function drawGate(fbHtml='',openTrap=null,keepFocus=null){
     const {answered,unlocked}=gate.getSnapshot()
     // Even a closed drawer exposes the transcript to readers and page search.
     const curDrawers=answered?HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese,openTrapId:openTrap}):''
     const skip=answered||skipped?'':'<button type="button" class="text" id="sp-skip-listen">暂时不方便听，跳过这题</button>'
     const player=review?gate.renderHtml().replace('授权母语录音（可计入听力证据）','熟题听辨 · 不计陌生素材验收'):gate.renderHtml()
     showExercise(`<section class="narrow">${topBar}
      <article class="card pad">${badge}${skipped?'':player}${fbHtml}${curDrawers}${skip}</article>
      <div class="line actions">${retry?'':'<button type="button" class="back" id="sp-prev">'+icon('left')+' 上一步</button>'}
      <button type="button" class="primary" id="sp-next" hidden>下一题</button></div></section>`,false)
     const prompt=main.querySelector('.audio-gate h3')
     if(prompt)prompt.tabIndex=-1
     if(!skipped&&unlocked&&!answered){
      const choices=main.querySelector('[data-gate-options]')
      choices.tabIndex=-1
      choices.setAttribute('role','group')
      choices.setAttribute('aria-label','听辨选项')
     }
     if(!retry)$('#sp-prev').onclick=event=>{
      const unfinished=!review&&!skipped&&gate.getSnapshot().busy
      left=true
      // An unfinished in-lesson play is unmeasured, even when this Back
      // action detaches its callback before the audio can report failure.
      if(unfinished)logRetrieval({skill:'listen',correct:false,invalidReason:'playback_incomplete',audioSource:ex.audioSource,rates})
      pos--;renderStep(fromKeyboard(event))
     }
     if(skip){
      const skipBtn=$('#sp-skip-listen')
      guardRepeat(skipBtn)
      skipBtn.onclick=event=>{
       skipped=true
       logRetrieval({skill:'listen',correct:false,invalidReason:'skipped',audioSource:ex.audioSource,rates})
       const text=review?'本次未听，不记错，仍可从今日复习再试。':'这题听力未测，不记错。可从螺旋目录的「待补听辨」再试。'
       drawGate('<p id="sp-gate-feedback" class="tip" role="status">'+text+'</p>')
       finishExercise(undefined,{keyboard:fromKeyboard(event),feedback:'sp-gate-feedback'})
      }
     }
     main.querySelectorAll('[data-gate-rate]').forEach(b=>{
      guardRepeat(b)
      b.onclick=event=>{
       const rate=Number(b.dataset.gateRate)
       if(gate.setRate(rate))drawGate('',null,fromKeyboard(event)?'[data-gate-rate="'+rate+'"]':null)
      }
     })
     const playBtn=main.querySelector('[data-gate-play]')
     if(playBtn){
      guardRepeat(playBtn)
      playBtn.onclick=event=>{
       const keyboard=fromKeyboard(event)
       gate.play(snap=>{
        if(left||skipped||location.hash!==originalHash||!playBtn.isConnected)return
        if(review&&!review.active())return
        if(snap.busy){
         // Keep the same focusable button mounted. Controller guards both
         // re-activation and choices while busy; the other buttons are native-disabled.
         playBtn.setAttribute('aria-disabled','true')
         playBtn.classList.add('playing')
         main.querySelector('.gate-status').textContent='正在播放…'
         main.querySelectorAll('[data-gate-rate],[data-gate-choice]').forEach(b=>{b.disabled=true})
         return
        }
        const active=document.activeElement
        // Async audio must not steal focus from a header or a later action.
        // If its redraw will replace a focused Skip/Back, restore only that same control.
        const next=keyboard&&active===playBtn?'[data-gate-play]':
         active===$('#sp-skip-listen')?'#sp-skip-listen':active===$('#sp-prev')?'#sp-prev':null
        if(snap.lastPlayOk)rates.push(snap.rate)
        if(snap.invalidReason==='audio_error'){
         logRetrieval({skill:'listen',correct:false,invalidReason:'audio_error',audioSource:ex.audioSource,rates})
         drawGate('<div class="bad" role="status"><strong>播放未完成</strong><p>本次不扣次数、不记错，请检查网络后再点播放。</p></div>',null,next)
        }else drawGate('',null,next)
       })
      }
     }
     main.querySelectorAll('[data-gate-choice]').forEach(b=>{
      guardRepeat(b)
      b.onclick=event=>{
       const res=gate.choose(Number(b.dataset.gateChoice))
       if(!res.accepted)return
       const keyboard=fromKeyboard(event),canCorrect=review&&!res.correct
       logRetrieval({skill:'listen',correct:res.correct,audioSource:res.audioSource,rates})
       const fb='<div id="sp-gate-feedback" class="'+(res.correct?'good':'bad')+'" role="status"><strong>'+(res.correct?'听辨正确':'再对照一遍')+'</strong><p>刚才播的是 '+ko(res.reveal.word)+(res.reveal.meaning?'（'+res.reveal.meaning+'）':'')+'。'+mark(res.reveal.why)+'</p></div>'
       drawGate(fb+(canCorrect?'<button type="button" id="sp-replay" class="back" aria-describedby="sp-gate-feedback">再听一次并订正</button>':''),!res.correct?ex.trapId:null)
       if(canCorrect){
        const replay=$('#sp-replay')
        guardRepeat(replay)
        replay.onclick=event=>renderStep(fromKeyboard(event))
        if(keyboard)exerciseFocus('#sp-replay')
       }
       finishExercise(undefined,{keyboard:keyboard&&!canCorrect,feedback:'sp-gate-feedback'})
      }
     })
     if(keepFocus==='[data-gate-play]')exerciseFocus(keepFocus,'[data-gate-options]')
     else if(keepFocus)exerciseFocus(keepFocus)
    }
    drawGate('',null,keyboardEntry?'.audio-gate h3':null)
    return
   }

   // Exercise Type 2: Speak Self-Check
   if(ex.kind==='speak_selfcheck'){
    const ctrl=HangulV2UI.createSpeakSelfCheck(ex)
    function drawSpeak(statusHtml=''){
     display(`<section class="narrow">${topBar}
      <article class="card pad">${badge}${sceneCards(ex)}${ctrl.renderHtml()}${statusHtml}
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
     showExercise(`<section class="narrow">${topBar}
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
    'ㅇ':'开头写圆圈 ㅇ，让元音自己发声。',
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
   const scaf=HangulV2UI.createScaffoldController({tier:ex.tier,hints:ex.hints||[],allowHintBeforeFirst:ex.allowHintBeforeFirst})
   // Ordinary recall may use audio as its cue. A closed written recall uses
   // a meaning cue; playing the full answer would change the task to dictation.
   const closedRecall=ex.tier==='recall'&&ex.allowHintBeforeFirst===false
   // A word or sentence supplied by choice is a model, not the quiz input.
   const modelRecall=ex.tier==='recall'&&ex.spellingCue==='meaning'
   const padChars=[...(ex.padLetters||'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ')]
   const units=writingUnits(written)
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
   // Reuse each exercise's taught alphabet, keeping near-neighbours rather
   // than duplicating every consonant in a separate final row. Key order
   // stays fixed while the cursor moves; it never encodes answer order.
   const contrastSets=['ㄱㅋㄲ','ㄴㄷㄹㅌㄸ','ㄴㅁㅇ','ㅂㅍㅃㅁ','ㅅㅆㅈㅊㅉㅎ','ㅏㅓㅑㅕ','ㅗㅜㅛㅠ','ㅡㅣ','ㅐㅔㅒㅖ','ㅘㅙㅚㅝㅞㅟㅢ']
   function compactKeys(alphabet){
    const available=[...new Set(padChars)].filter(x=>alphabet.includes(x))
    const needed=new Set(slotMeta.map(m=>m.expected).filter(x=>alphabet.includes(x)))
    const peers=contrastSets.filter(group=>[...group].some(x=>needed.has(x))).join('')
    const ranked=new Set([...needed,...available.filter(x=>peers.includes(x)),...available])
    const keep=new Set([...ranked].slice(0,Math.max(needed.size,Math.min(8,needed.size+3))))
    return available.filter(x=>keep.has(x))
   }
   const consonants=compactKeys(initials)
   const vowelKeys=compactKeys(vowels)
   const values=slotMeta.map(()=>'')
   const nativeFirst=Number(lesson.code.slice(1))>=45
   let usingIme=nativeFirst,imeDraft=''
   let cursor=0,hintHtml='',solvedEx=false,lastError='',repeat=0,helped=false
   // The fallback board supplies the coda slots and the word boundaries.
   // Seeing it, requesting a hint, or choosing a closed-recall model is
   // help even after a swap or reload.
   // Keep a day, never the text or an artificial attempt. Separate markers
   // cannot overwrite another tab's newer lesson record.
   const aidKey=ex.tier!=='guided'
    ?SPIRAL_KEY+'.aid.'+[lesson.lessonId,HangulSpiralPilot.skillEdition(lesson,'write'),ex.id].join(':'):null
   function hasAid(){
    if(!aidKey)return false
    // A restored help marker may only make an attempt assisted. Never clear
    // a locally seen hint (including one stored by a different tab).
    const id=aidKey.slice((SPIRAL_KEY+'.aid.').length)
    try{return localStorage.getItem(aidKey)===spiralToday()||loadSpiralSave().restoredAid?.[id]===spiralToday()}
    catch{return true}
   }
   function rememberAid(){
    if(!aidKey)return
    helped=true
    try{localStorage.setItem(aidKey,spiralToday())}catch{}
   }
   helped=hasAid()

   function firstEmpty(){return values.findIndex(v=>!v)}
   function composeBlockGlyph(bi){
    const idxs=slotMeta.map((m,idx)=>m.bi===bi?idx:-1).filter(idx=>idx>=0)
    const a=values[idxs[0]],b=values[idxs[1]],c=idxs[2]!==undefined?values[idxs[2]]:''
    if(a&&b)return joinBlock(a,b,c||' ')
    return a||'□'
   }

   function spellPad(activeSlot){
    let bi=0
    const phrase=written.split(' ').map(word=>{
     const letters=[...word].map(ch=>{
      if(!/[가-힣]/u.test(ch))return ch
      const i=bi++,first=slotMeta.findIndex(m=>m.bi===i)
      const unlocked=values[first]||first===firstEmpty()
      return '<button type="button" data-sp-block="'+i+'" aria-label="第 '+(i+1)+' 格，'+(values[first]?composeBlockGlyph(i):'未填')+'" aria-pressed="'+(activeSlot.bi===i)+'"'+(!unlocked||solvedEx?' disabled':'')+'>'+composeBlockGlyph(i)+'</button>'
     }).join('')
     return '<span class="sp-chunk">'+letters+'</span>'
    }).join(' ')
    const cells=slotMeta.map((m,i)=>{
     if(m.bi!==activeSlot.bi)return ''
     const val=values[i]
     return '<button type="button" data-sp-slot="'+i+'" aria-label="第 '+(m.bi+1)+' 格的'+m.label+' '+(val||'未填')+'" aria-pressed="'+(i===cursor)+'"'+(solvedEx||(!val&&i!==firstEmpty())?' disabled':'')+'>'+ko(val||'＿')+'</button>'
    }).join('')
    const row=(label,keys,isVowel)=>'<div class="keys"><small>'+label+'</small>'+keys.map(key=>{
     const enabled=(activeSlot.role===1)===isVowel&&(activeSlot.role!==2||finals.includes(key))
     return '<button type="button" data-sp-key="'+key+'"'+(enabled?'':' disabled')+'>'+ko(key)+'</button>'
    }).join('')+'</div>'
    return '<div id="sp-phrase" lang="ko" aria-live="polite">'+phrase+'</div>'+
     (solvedEx?'':('<div id="blocks"><div class="block active"><b>'+ko(composeBlockGlyph(activeSlot.bi))+'</b><div>'+cells+'</div></div></div>'+
      '<small>点上面的格子可改字。'+(/[ .,?]/u.test(written)?'词间空格和标点已排好，只需填字母。':'')+'</small>'))+
     row(activeSlot.role===2?'收音':'开头',consonants,false)+row('元音',vowelKeys,true)
   }

   function errorOnIme(text){
    const applyFormat=value=>{
     if(ex.checkSpacing===false)value=value.replaceAll(' ','')
     if(ex.checkPunctuation===false)value=value.replace(/[.,?]/gu,'')
     return value
    }
    if(applyFormat(text)===applyFormat(written))return null
    if(/[0-9]/u.test(text))return {id:'digit',note:'这题不用数字。请检查是否按错了键。'}
    if(text.replace(/[ .,?]/gu,'')===units.join('')){
     const i=[...written].findIndex((ch,j)=>ch!==text[j])
     const pos=i<0?written.length:i
     const context=[...written.slice(0,pos)].filter(ch=>/[가-힣]/u.test(ch)).length
     const note=written[pos]===' '?'这里少了一个空格。':text[pos]===' '?'这里多了一个空格。':'请检查半角标点。'
     return {id:'format:'+pos,note:'字都对了。'+(context?'第 '+context+' 格后，':'开头，')+note}
    }
    const typed=writingUnits(text)
    if(typed.length!==units.length)return {id:'length',note:'这次有 '+typed.length+' 格。要写 '+units.length+' 格，先核对有没有漏掉或多打的字。'}
    const bi=units.findIndex((ch,i)=>ch!==typed[i])
    const got=parts(typed[bi]),want=parts(units[bi])
    const role=got[0]!==want[0]?0:got[1]!==want[1]?1:2
    return {bi,role,label:['开头','元音','收音'][role],actual:got[role],expected:want[role]}
   }

   function judge(problem,keyboard=false){
    if(solvedEx)return
    const right=!problem
    helped=helped||hasAid()
    const attempt=scaf.recordFirstAttempt()
    const result=logRetrieval({skill:'write',correct:right,assisted:attempt.assisted||helped,
     inputMode:usingIme?'ime':'screen',changeType:ex.changeType||'none'})
    if(right){
     solvedEx=true
     const tag=(unsaved||review?.failed?'这次拼写正确，未保存。':ex.tier==='guided'?'跟练完成。':result?.outcome?.isCorrection?'已订正，保留首次作答记录。'
      :attempt.assisted||helped||review?.hinted||result?.outcome?.category==='guided'?'借助提示拼对了。':'独立拼写正确。')+
      (nativeFirst&&!usingIme?'这次练的是点选字母，不计输入法实打。':'')
     drawSpell('<div class="good" id="sp-writing-feedback" role="status"><strong>'+tag+'</strong><p>'+ko(written)+' · '+units.map(ch=>parts(ch).split('').join(' + ')+' → '+ch).join('　')+'</p>'+audio(ex.audioWord||written)+'</div>')
     finishExercise(undefined,{keyboard,feedback:'sp-writing-feedback'})
     return
    }
    const where=problem.id||problem.bi+':'+problem.role
    repeat=lastError===where?repeat+1:1
    lastError=where
    let detail=problem.note
    if(!detail){
     const picked=problem.actual?'你选了 '+problem.actual+'。':'这里少了一个字母。'
     const compare=['起音时，嘴唇和舌尖各在哪儿？','再比较长线方向和短线的位置、数量。','看这个字的底部，收音还留在本格吗？'][problem.role]
     detail='第 '+(problem.bi+1)+' 格的'+problem.label+'需要再看。'+picked+compare
     if(repeat>=2){
      helped=true
      if(!problem.expected)detail+='这里不用收音。'
      else if(problem.role===2)detail+='把 '+problem.expected+' 写在这一格底下。'
      else detail+=LETTER_CUES[problem.expected]||'再听一次，按原字形写。'
     }
    }
    drawSpell('<div class="bad" id="sp-writing-feedback" role="status"><strong>再试一次</strong><p>'+mark(detail)+'</p></div>',keyboard?'correct':null)
   }

   function drawSpell(fbHtml='',keepFocus=null){
    // A regular beginner keypad is the input method, not a requested clue.
    // Daily reviews already persist requested hints on their own target.
    const keyedHelp=nativeFirst?(!usingIme||scaf.hintsUsed>0):(!review&&scaf.hintsUsed>0)
    if(!solvedEx&&!helped&&keyedHelp)rememberAid()
    const activeSlot=slotMeta[cursor]
    const full=values.every(Boolean)
    const modelBox=ex.tier==='guided'&&ex.modelWord
     ?'<div class="board"><div class="big">'+ko(ex.modelWord)+'</div><div class="listen">'+audio(ex.modelWord)+audio(ex.modelWord,true)+'</div></div>'
     :''
    const recallAudio=ex.tier==='recall'&&!solvedEx&&(!closedRecall||scaf.firstAttempted)
     ?'<div class="listen"><button type="button" class="sound-pill" data-sp-listen="normal">'+icon('sound')+(closedRecall?' 听答案（跟练）':modelRecall?' 听示范（跟练）':' 听一遍')+'</button><button type="button" class="slow" data-sp-listen="slow">'+(modelRecall?'慢速示范（跟练）':'慢速')+'</button><small>'+(speechClips.has(ex.audioWord||written)?'真人录音':'预制合成音')+'</small></div>'
     :''
    const switchBtn=nativeFirst&&!solvedEx?'<button type="button" class="text" id="sp-swap">'+(usingIme?'没装韩语输入法？用屏幕键盘':'切回韩语输入法')+'</button>':''
    const checks=[ex.checkSpacing!==false?'空格':'',ex.checkPunctuation!==false?'半角标点':''].filter(Boolean)
    const formatTip=checks.length?'本题也检查'+checks.join('和')+'。':'本题只检查拼字。'
    const imeBox='<label for="ime-field">用韩语输入法作答</label>'+
     '<textarea id="ime-field" lang="ko" rows="2" autocorrect="off" autocapitalize="none" autocomplete="off" spellcheck="false" aria-describedby="ime-help ime-status"'+(solvedEx?' readonly':'')+'></textarea>'+
     '<small id="ime-help">'+(aidKey&&helped?'今天看过这题的提示，按跟练记录。':'')+formatTip+'拼好再点检查，回车不提交。切换键盘各自保留草稿。</small><div role="status" aria-atomic="true" id="ime-status"></div>'
    const cueText=solvedEx?'拼出了 '+written:usingIme?''
     :full?'点格子修改，或检查拼写。':'第 '+(activeSlot.bi+1)+' 格 · 选'+activeSlot.label+'（共 '+blocks.length+' 格）'
    const canHint=!solvedEx&&scaf.canRequestHint
    // Even collapsed drawers may contain the answer. First error: position
    // and a contrast only. A second miss at that position earns a clue.
    const drawers=solvedEx?HangulV2UI.renderDisclosureDrawers(lesson.layers,{japanese}):''
    showExercise(`<section class="narrow">${topBar}
     <article class="card pad">${badge}<h2 id="sp-writing-prompt" tabindex="-1">${mark(ex.prompt)}</h2>${modelBox}${sceneCards(ex)}
     <div class="builder spiral-builder${solvedEx?' complete':''}">
      ${recallAudio}${switchBtn}
      ${usingIme?imeBox:spellPad(activeSlot)}
      <div class="line"><strong id="cue">${cueText}</strong>${canHint?'<button type="button" class="back" id="sp-hint">给点提示</button>':''}</div>
      ${hintHtml}
      <div class="line">
       ${usingIme?'':'<button type="button" class="back" id="sp-undo"'+(values.every(v=>!v)||solvedEx?' disabled':'')+'>退格</button>'}
       <button type="button" class="primary" id="sp-check"${(!usingIme&&!full)||solvedEx?' disabled':''}>检查拼写</button>
      </div>
     </div>
     ${fbHtml}${drawers}</article>
     <div class="line actions"><button type="button" class="back" id="sp-prev">${icon('left')} 上一步</button>
     <button type="button" class="primary" id="sp-next" hidden>下一题</button></div></section>`,false)
    const field=$('#ime-field')
    if(field)field.value=imeDraft
    if(keepFocus){
     // A fallback chooses a visible control, never the expected letter.
     const keyboardStart='[data-sp-key]:enabled'
     const input=usingIme?'#ime-field':full&&keepFocus!=='correct'?'#sp-check':keyboardStart
     const preferred=keepFocus==='input'||keepFocus==='correct'?input:keepFocus
     const target=main.querySelector(preferred)
     if(fbHtml&&keepFocus==='correct'&&target){
      const existing=target.getAttribute('aria-describedby')
      target.setAttribute('aria-describedby',(existing?existing+' ':'')+'sp-writing-feedback')
     }
     exerciseFocus(preferred,input,keyboardStart)
    }
    main.querySelectorAll('[data-sp-listen]').forEach(b=>{
     b.onclick=()=>{
      if(closedRecall||modelRecall){
       if((closedRecall&&!scaf.firstAttempted)||solvedEx||!b.isConnected)return
       rememberAid()
      }
      speak(ex.audioWord||written,b.dataset.spListen==='slow',b)
     }
    })
    if(solvedEx){
     $('#sp-prev').onclick=event=>{pos--;renderStep(fromKeyboard(event))}
     return
    }
    const binder=field?bindIme(field,$('#ime-status')):null
    function captureActivation(button){
     let keyboard=false
     guardRepeat(button)
     button.addEventListener('click',event=>{keyboard=fromKeyboard(event)},true)
     return ()=>keyboard
    }
    const bind=(selector,callback)=>{
     const btn=$(selector)
     if(!btn)return
     const keyboard=captureActivation(btn)
     if(binder)binder.guard(btn,()=>{imeDraft=field.value;callback(keyboard())})
     else btn.onclick=()=>callback(keyboard())
    }
    bind('#sp-prev',keyboard=>{pos--;renderStep(keyboard)})
    bind('#sp-swap',keyboard=>{usingIme=!usingIme;drawSpell('',keyboard?'input':null)})
    bind('#sp-hint',keyboard=>{
     const r=scaf.requestHint()
     if(r.allowed&&review)review.rememberHint()
     hintHtml=r.allowed?'<p id="clue" role="status">提示：'+mark(r.hint)+'</p>':'<p class="bad">'+r.reason+'</p>'
     drawSpell(fbHtml,keyboard?'#sp-hint':null)
    })
    if(binder){
     const check=$('#sp-check'),keyboard=captureActivation(check)
     binder.check(check,text=>{imeDraft=field.value;judge(errorOnIme(text),keyboard())})
     return
    }
    main.querySelectorAll('[data-sp-block]').forEach(btn=>{
     guardRepeat(btn)
     btn.onclick=event=>{
      const bi=Number(btn.dataset.spBlock)
      const empty=firstEmpty()
      cursor=slotMeta[empty]?.bi===bi?empty:slotMeta.findIndex(m=>m.bi===bi)
      drawSpell('',fromKeyboard(event)?'[data-sp-block="'+bi+'"]':null)
     }
    })
    main.querySelectorAll('[data-sp-slot]').forEach(btn=>{
     guardRepeat(btn)
     btn.onclick=event=>{
      cursor=Number(btn.dataset.spSlot)
      drawSpell('',fromKeyboard(event)?'[data-sp-slot="'+cursor+'"]':null)
     }
    })
    bind('#sp-undo',keyboard=>{
     const last=values.findLastIndex(Boolean)
     if(last>=0){values[last]='';cursor=last}
     drawSpell('',keyboard?'#sp-undo':null)
    })
    main.querySelectorAll('[data-sp-key]').forEach(b=>{
     guardRepeat(b)
     b.onclick=event=>{
      const key=b.dataset.spKey
      values[cursor]=key
      const next=firstEmpty()
      if(next>=0)cursor=next
      drawSpell('',fromKeyboard(event)?(next<0?'input':'[data-sp-key="'+key+'"]'):null)
     }
    })
    bind('#sp-check',keyboard=>{
     const badIdx=slotMeta.findIndex((m,idx)=>values[idx]!==m.expected)
     if(badIdx>=0)cursor=badIdx
     judge(badIdx<0?null:{...slotMeta[badIdx],actual:values[badIdx]},keyboard)
    })
   }
   drawSpell('',keyboardEntry?'#sp-writing-prompt':null)
  }

  function renderComplete(){
   const data=loadSpiralSave()
   if(!data.completed.includes(lesson.lessonId))data.completed.push(lesson.lessonId)
   if(unsaved||!saveSpiral(data)){
    display('<section class="narrow card pad"><h1>练习未保存</h1><p role="alert">'+warning+'</p>'+link('spiral','返回课程目录','primary')+'</section>')
    return
   }
   if(typeof header==='function')header('home')
   const current=skill=>data.retrieval?.targets[[lesson.lessonId,'core',skill,HangulSpiralPilot.skillEdition(lesson,skill)].join(':')]
   const target=current('write')||current('listen')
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
     ${idx+1<SPIRAL_LESSONS.length?link('spiral/'+(idx+1),'下一课 '+SPIRAL_LESSONS[idx+1].code+icon('arrow'),'primary'):link('curriculum','查看进阶课程'+icon('arrow'),'primary')}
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
  const source=REF_CLINICS[idx]
  if(!source)return clinicsHome()
  const c={...source,check:presentChoices(source.check)}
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

 root.HangulSpiralApp=Object.freeze({spiralHome,spiralReview,spiralLesson,clinicsHome,clinicDetail,loadSpiralSave})
})(typeof globalThis!=='undefined'?globalThis:this);
