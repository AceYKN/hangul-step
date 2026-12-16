// Private stage 1 trial only. Do not build or supply unrecorded listening
// items to production. A future licensed-audio exam needs a separate review.
;(function(root){
 const exact=(x,ks)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k))
 const text=(s,n)=>typeof s==='string'&&s.length>0&&s===s.trim().normalize('NFC')&&s.length<=n&&!/[<>&\p{Cc}\p{Cf}]/u.test(s)
 const cn=(s,n)=>text(s,n)&&/\p{Script=Han}/u.test(s)
 const ko=(s,n)=>text(s,n)&&/[가-힣]/u.test(s)&&/^[가-힣0-9 ,.?!]+$/u.test(s)
 const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b
 const seq=(v,n,fn)=>Array.isArray(v)&&v.length===n&&v.every(fn)
 const unique=a=>new Set(a).size===a.length
 const routes=(x,m)=>Array.isArray(x)&&int(x.length,1,m)&&unique(x)&&x.every(n=>int(n,117,205))
 const normalize=s=>s.replace(/[^가-힣0-9]/gu,'')
 function project(p,l,need){
  need(l.lessonNo===206&&l.lessonId==='stage1-capstone'&&exact(p,['version','id','reading','listening','writing','speaking','policy'])&&
   p.version===1&&p.id==='stage1-trial'&&exact(p.policy,['draftOnly','officialEvidence','totalScore','stage2Unlocked','generateCertificate'])&&
   p.policy.draftOnly===true&&p.policy.officialEvidence===false&&p.policy.totalScore===false&&
   p.policy.stage2Unlocked===false&&p.policy.generateCertificate===false)
  need(exact(p.listening,['status','plannedItems'])&&p.listening.status==='unmeasured'&&p.listening.plannedItems===5)
  need(exact(p.speaking,['review'])&&p.speaking.review===205)
  need(exact(p.reading,['items'])&&seq(p.reading.items,5,(x,i)=>
   exact(x,['id','target','review','prompt','choices','correctIndex','afterAnswer','text'])&&
   x.id==='s1-exit-read-0'+(i+1)&&/^[a-z][a-z0-9-]{2,59}$/.test(x.target)&&routes(x.review,6)&&
   ko(x.prompt,180)&&ko(x.text,460)&&seq(x.choices,4,v=>exact(v,['label'])&&ko(v.label,130))&&
   unique(x.choices.map(o=>normalize(o.label)))&&int(x.correctIndex,0,3)&&
   exact(x.afterAnswer,['zhPrompt','zhChoices','feedback','translation'])&&cn(x.afterAnswer.zhPrompt,220)&&
   seq(x.afterAnswer.zhChoices,4,v=>cn(v,150))&&seq(x.afterAnswer.feedback,4,v=>cn(v,250))&&cn(x.afterAnswer.translation,780)))
  need(unique(p.reading.items.map(x=>normalize(x.text))))
  const w=p.writing
  need(exact(w,['targetLength','prompt','requirements','review','assessmentLabel'])&&
   exact(w.targetLength,['min','max','metric'])&&w.targetLength.min===80&&w.targetLength.max===120&&
   w.targetLength.metric==='NFC Hangul blocks'&&cn(w.prompt,650)&&seq(w.requirements,5,v=>cn(v,250))&&routes(w.review,10)&&cn(w.assessmentLabel,400))
  const items=p.reading.items.map(x=>({
   id:x.id,type:'detail',skill:'read',topic:x.target,prompt:x.prompt,reading:{text:x.text},
   options:x.choices.map(o=>({label:o.label})),correctIndex:x.correctIndex,
   why:x.afterAnswer.feedback[x.correctIndex],distractors:x.afterAnswer.feedback.slice(),review:x.review.slice(),
   backStep:1,feedbackPrompt:x.afterAnswer.zhPrompt,
   trialCoaching:{labels:x.afterAnswer.zhChoices.slice(),feedback:x.afterAnswer.feedback.slice(),translation:x.afterAnswer.translation}
  }))
  const requirements=w.requirements.slice()
  return {
   reading:{id:'stage1-trial-read',mock:false,officialEvidence:false,sections:[{skill:'read',seconds:null,items}]},
   listening:{status:'unmeasured',plannedItems:5},
   writing:{id:'stage1-trial-write',evidence:false,prompt:w.prompt,min:80,max:120,review:w.review.slice(),
    steps:['先用已学过的韩语写自己的首稿。','确认原稿后回看五项，再另外写第二稿。'],
    outline:requirements.slice(0,4),anchors:[],rubric:requirements.map((title,i)=>({
     id:'criterion-'+i,title,levels:['还没核对','我想改这一项','已自行核对']
    })),revisionLog:requirements,completion:w.assessmentLabel},
   speaking:{review:205},officialEvidence:false,totalScore:false,stage2Unlocked:false
  }
 }

 // This is the only path from a frozen author file to a packageable field.
 // Keep all five listening items, including prompts and options, off disk in
 // the published corpus until original recordings and rights are verified.
 function prepare(blueprint){
  const need=v=>{if(!v)throw Error('第 206 课原稿不具备试练投影条件。')}
  const b=blueprint
  need(b?.lessonNo===206&&b.id==='stage1-end-read-listen-write'&&b.kind==='stage1-readiness-blueprint'&&
   b.version===1&&b.officialEvidence===false&&b.stage2?.opens===false&&b.reporting?.draftOnly===true&&
   b.reporting.doNotAverage===true&&b.reporting.doNotUnlockFromDraft===true&&b.reporting.doNotIssueCertificates===true&&
   b.reporting.stage2Unlocked===false)
  const {reading,writing,listening,speaking}=b.lanes??{}
  need(writing&&Array.isArray(reading?.items)&&reading.questionLocale==='ko'&&reading?.coachingLocale==='zh-Hans'&&reading?.coachingGate==='after-committed-answer'&&
   listening?.state==='unrecorded'&&seq(listening.items,5,x=>x.audioEvidence===false&&
   x.source==='not-recorded-awaiting-licensed-native-speakers')&&cn(speaking?.status,350))
  const candidate={
   version:1,id:'stage1-trial',
   reading:{items:reading.items.map(r=>({
    id:r.id,target:r.target,review:r.review,prompt:r.prompt,choices:r.choices,correctIndex:r.correctIndex,afterAnswer:r.afterAnswer,text:r.text
   }))},
   listening:{status:'unmeasured',plannedItems:listening.items.length},
   writing:{targetLength:writing.targetLength,prompt:writing.prompt,requirements:writing.requirements,review:writing.review,assessmentLabel:writing.assessmentLabel},
   speaking:{review:205},
   policy:{draftOnly:true,officialEvidence:false,totalScore:false,stage2Unlocked:false,generateCertificate:false}
  }
  project(candidate,{lessonNo:206,lessonId:'stage1-capstone'},need)
  return candidate
 }

 function createMount(lesson,active,{esc,markKo,goBackStep}){
  const r=lesson.readinessTrial
  // Do not pass a playback implementation: a missing or injected audio
  // asset can never activate an unmeasured lane.
  const read=mountAssessmentPractice({...lesson,assessmentPractice:r.reading},active,
   {esc,markKo,goBackStep,practicePreview:true,playClip:()=>{},stopSound:()=>{}})
  const write=root.HangulCapstone.createWriting(r.writing,active,{ephemeral:true})
  return host=>{
   host.innerHTML='<h2>阶段 1 · 三项试练</h2><p class="tip">只看各项练习情况，不合计分数或判断是否合格。不提供官方等级或解锁下一阶段。</p>'+
    '<nav aria-label="三项试练">'+
    '<button type="button" class="text" data-readiness-jump="read">阅读试练</button> '+
    '<button type="button" class="text" data-readiness-jump="listen">听力状态</button> '+
    '<button type="button" class="text" data-readiness-jump="write">站内写作</button></nav>'+
    '<section class="card pad" data-readiness-track="listen" tabindex="-1" aria-label="听力未测"><h3>听力未测</h3>'+
    '<p>计划中的 '+r.listening.plannedItems+' 道练习没有经过授权和听审的真人录音。本站不会把脚本、合成音或跳过当成测试结果。你可以继续阅读和写作试练。</p>'+
    '<p>如想复习听辨规则，可以回看 <a href="#lesson/200">第 200 课</a>；它的练习不补算本站的未测项。</p></section>'+
    '<section class="card pad" data-readiness-track="read" tabindex="-1" aria-label="阅读试练"><p>先独立看韩语，确认本题后才看中文解析。</p>'+
    '<div data-readiness-read></div></section>'+
    '<section class="card pad cur-capstone" data-readiness-track="write" tabindex="-1" aria-label="站内写作试练">'+
    '<p>'+markKo(r.writing.completion)+'</p><p>回看：'+r.writing.review.map(n=>'<a href="#lesson/'+n+'">第 '+n+' 课</a>').join('、')+'</p>'+
    '<div data-readiness-write></div></section>'+
    '<p>如果想单独练说，可回到<a href="#lesson/'+r.speaking.review+'">第 205 课口语自查</a>。它不抵扣任何一项。</p>'
   host.querySelectorAll('[data-readiness-jump]').forEach(b=>b.onclick=()=>{
    if(active()&&host.isConnected)host.querySelector('[data-readiness-track="'+b.dataset.readinessJump+'"]').focus()
   })
   read(host.querySelector('[data-readiness-read]'))
   write(host.querySelector('[data-readiness-write]'))
  }
 }
 root.HangulReadiness=Object.freeze({prepare,project,createMount})
})(typeof globalThis!=='undefined'?globalThis:window)
