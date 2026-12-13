'use strict'
// Machine-graded course history stays separate from this optional practice area.
const starters=[
 ['first',1,'第一课的两个音',[['아','a','아','短横朝右。'],['이','i','이','圆圈右边只有一条竖线。']]],
 ['people',3,'图卡上的人',[['아이','ai','孩子','两格连起来读。'],['나','na','我','熟人之间可以这样称呼自己。']]],
 ['family',15,'家人和身体',[['어머니','eomeoni','母亲','先听开头的 어。'],['마음','maeum','心意','末尾是闭唇的 ㅁ。'],['몸','mom','身体','只有一格，开头和结尾都是 ㅁ。']]],
 ['where',25,'问路和指物',[['이거','igeo','这个东西','指着一个物品说。'],['여기','yeogi','这里','指着一个地方说。'],['어디','eodi','哪里','想问地点时用。']]],
 ['table',42,'生活里的名词',[['물','mul','水','听最后的 ㄹ。'],['의자','uija','椅子','先听开头的 의。'],['이야기','iyagi','故事','注意连在一起的三个音节。']]]
].map(([id,after,title,pool])=>({id,after,title,pool,level:0}))

const readingStory=stories.find(b=>b.id==='0087')
starters.splice(2,0,{
 ...readingStory,id:'listen-na',sample:true,after:4,level:0,title:'在故事里听出 나',
 q:'哪一段的第一个音是 나？',goal:'只听开头。나 是“我”，누 是另一个音。后面的话先不用管。',
 words:null,lines:[
  {clip:'0087-02',ko:'나는 책 읽기를 좋아해요.',zh:'我喜欢看书。',note:'나는 的第一个字就是“我”。跟着录音，只念开头的 나 就好。'},
  readingStory.lines[0]
 ]
})
const notices=[
 {id:'ice',title:'去滑冰',label:'이용요금',after:83,where:'首尔广场滑冰场 · 2025–26 雪季',
 source:'https://www.seoul.go.kr/story/skate/html/2025/sub_seoulsquare.html',
 q:'一场的票价是多少？',choices:['1,000 韩元','10,000 韩元','免费'],goal:'找找数字后面的 원。它表示韩元。',
 lines:[['이용요금　1,000원','费用为 1,000 韩元。'],['1회 1시간','每场一小时。'],['헬멧 · 스케이트 대여료 포함','含头盔和冰鞋租金。']],
 why:'价格写在 이용요금 后面。1회 里的 1 指场次，1시간 指时长。'},
 {id:'books',title:'周末去图书馆',label:'이용시간',after:98,where:'首尔图书馆 · 普通资料室',
 source:'https://culture.seoul.go.kr/culture/cmmn/file/fileDown.do?atchFileId=ffdd136f8309408f8eab5f5d95982d8c&bbsId=B0000009&fileSn=1#page=4',
 q:'周六去资料室，几点关门？',choices:['18:00','21:00','全天闭馆'],goal:'토 指周六，일 指周日。先找到周末那一行。',
 lines:[['화~금　09:00~21:00','周二至周五，9 点到 21 点。'],['토·일　09:00~18:00','周六、周日，9 点到 18 点。'],['월요일　휴관','周一闭馆。']],
 why:'周六看 토·일 这一行，右侧的 18:00 是闭馆时间。'},
 {id:'museum',title:'赶上最后入场',label:'관람시간',after:104,where:'韩国国立中央博物馆 · 参观时间',
 source:'https://vcm.museum.go.kr/MUSEUM/contents/M0101000000.do?menuId=tour-guidance',
 q:'按这张告示，周三最晚几点入场？',choices:['20:30','21:00','17:00'],goal:'수 是周三。입장 마감 表示停止入场。',
 lines:[['월·화·목·금·일　09:30–17:30','周一、二、四、五、日，9 点半到 17 点半。'],['입장 마감　17:00','上述五天 17 点停止入场。'],['수·토　09:30–21:00','周三、周六，9 点半到 21 点。'],['입장 마감　20:30','周三、周六 20 点半停止入场。']],
 why:'先找 수·토，再看它下面的 입장 마감。21:00 是闭馆时间。'}
].map(item=>({...item,level:4,lines:item.lines.map(([ko,zh])=>({ko,zh}))}))
const groups=[
 ['先听熟词','先听单个词，再试着从一句话里听出熟悉的音。',starters],
 ['读懂一张告示','首尔的真实场馆信息。只找一项，不用翻译整张告示。',notices],
 ['在故事里听关键词','听一小段，留意反复出现的词。',stories.filter(x=>x.level===1)],
 ['听懂几句话','留意谁做了什么。听不清时可以逐句重播。',stories.filter(x=>x.level===2)],
 ['跟上故事情节','有些句子比较长，先抓人物和动作就够了。',stories.filter(x=>x.level===3)]
]
const entries=groups.flatMap(g=>g[2])
const storeKey='hangul-step.library.seen.1'
function practiced(){
const seen=new Set()
try{
 const data=JSON.parse(localStorage.getItem(storeKey))
 if(Array.isArray(data)) for(const id of data)seen.add(id)
}catch{}
return seen
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ko=s=>`<span lang="ko">${esc(s)}</span>`
const tag=b=>b.sample?'故事试听':b.pool?'听词':b.where?'看告示':'故事 · '+b.lines.length+' 段'
const button=(a,t,cls='control')=>`<button type="button" class="${cls}" data-action="${a}">${t}</button>`
function openReading(main,inline=null){
 const after=inline?inline.item.after:Math.max(0,Math.min(116,Number(new URLSearchParams(location.search).get('after'))||0))
 const seen=practiced()
 const $=id=>main.querySelector('#'+id)
 const media=inline?'./library/media/':'media/'
 const audioRoot=inline?'./audio/':'../audio/'
 function shelf(){
  const available=entries.filter(b=>after>=b.after)
  available.sort((a,b)=>b.after-a.after)
  const pick=available.find(b=>!seen.has(b.id))||available[0]||entries[0]
  document.title='听读小馆 · 初见韩语'
  main.innerHTML=`<div class="hero"><div>
  <div class="kicker">听读小馆　/　真人朗读与生活阅读</div><h1>今天，听懂一点就好</h1>
  <p>${after?'已学完 '+after+' 课。':'刚开始认字，可以先学完第 1 课。'}挑一小段，带着问题听。没听清可以慢放，也能直接看原文。</p>
  <a href="#${pick.id}" class="button">试试「${pick.title}」 →</a></div>
  <img alt="" src="media/0087-09.jpg"></div>`+
  groups.map(([title,hint,items])=>`<section><h2>${title}</h2><p>${hint}</p><div class="grid">`+
  items.map(b=>`<a class="book" href="#${b.id}" id="card-${b.id}">
  ${b.sample?`<div class="code"><span lang="ko">나 · 누</span></div>`:b.pool?`<div class="code">${ko(b.pool.map(w=>w[0]).join(' · '))}</div>`:b.where?`<div class="code notice">${ko(b.label)}</div>`:
  `<div class="cover"><img loading="lazy" alt="" src="media/${b.lines[0].clip}.jpg"></div>`}
  <div class="copy"><small>${tag(b)}${seen.has(b.id)?' · 练过':''}</small><h3>${b.title}</h3>
  <div class="row"><small>建议第 ${b.after} 课后</small><span class="jump" aria-hidden="true">→</span></div></div></a>`).join('')+'</div></section>').join('')+
  `<section class="paper"><h3>关于这些材料</h3><p>课号只提示从哪里开始。故事里会有生词，每段都配有中文说明。原书级别与 TOPIK 等级无关。答完只标记“练过”，不影响课程进度。</p>
  <p>韩语选段由 Scarlet Kim 朗读，来自 <a href="https://global-asp.github.io/storybooks-korea/">Storybooks Korea</a>。插图署名见下方，完整署名和许可见篇末。词语录音由 <a href="../audio/credits.html">HappyMidnight 录制</a>。</p>
  <details class="sources"><summary>封面与插图署名</summary>${stories.map(b=>`<p>《${b.title}》 · ${esc(b.by[1])} · <a href="${b.source}">原作</a> · ${lic(b)}</p>`).join('')}<p>页首插图取自《读给谁听呢？》，画家 Wiehan de Jager。</p></details></section>`
 }
 function lic(b){return `<a href="${b.license}">CC BY ${b.license.split('/').at(-2)}</a>`}
 function credits(b){
  if(b.where)return `<p>根据<a href="${b.source}">${b.where} ↗</a>的公开信息重排，供读图练习。实际出行请查当期公告。</p>`
  if(b.pool)return '<p>录音由 HappyMidnight 提供，按 CC BY-SA 4.0 使用。<a href="../audio/credits.html">原件、署名与处理说明 ↗</a></p>'
  const [author,artist,translator,reader]=b.by.map(esc)
  return `<p>节选自 <a href="${b.source}">${ko(b.koTitle)} ↗</a> · <a href="${b.original}">African Storybook</a> · ${lic(b)}</p>
  <p>作者　${author}<br>插图　${artist}<br>韩译　${translator}<br>朗读　${reader}</p>
  <p>录制于 UBC Studios，混音与后期由 Craig Carpenter 完成。选用原插图与 <a href="https://github.com/global-asp/gsn-audio/releases/tag/1.0">Global Storybooks 分页录音</a>。部分韩文调整分写。音频已修整首尾、转码并统一响度。中文释义、提示及问题由本站编写。<a href="sources.tsv">素材记录</a></p>`
 }
 let state,player=null,slow=false,lastCard
 const playLabel=b=>b.id==='first'?'▶ 听一个音':b.pool?'▶ 听一个词':'▶ 播放全部'
 function stop(){
  if(player){player.onended=player.onerror=null;player.pause();player.removeAttribute('src');player.load();player=null}
  if($('all'))$('all').textContent=playLabel(state.b)
  if($('status')){$('status').textContent='';$('status').className='status'}
 }
 function play(pos,all){
  if(inline)inline.beforePlay()
  else stop()
  const audio=player=new Audio()
  const report=(t,error=false)=>{
   if(player!==audio)return
   $('status').textContent=t
   $('status').className=error?'status error':'status'
  }
  function fail(){
   if(player!==audio)return
   stop()
   $('status').textContent='这段音频没能播完。可以重试，或先看原文。'
   $('status').className='status error'
  }
  audio.onerror=fail
  audio.onended=()=>{
   if(player!==audio)return
   state.heard.add(pos)
   showChoices()
   if(all && pos+1<state.lines.length){pos++;start();return}
   player=null
   $('status').textContent=state.answered?'播放完毕。':state.heard.size===state.lines.length?'听完了。可以再听，也可以选答案。':'这段听完了。'
   $('all').textContent=state.b.pool?'▶ 再听一遍':'▶ 再听全部'
  }
  function start(){
   const l=state.lines[pos]
   report('正在播放第 '+(pos+1)+' 段，共 '+state.lines.length+' 段')
   $('all').textContent='■ 停止播放'
   audio.src=l.word?audioRoot+l.word+'.mp3?v=2':media+l.clip+'.mp3'
   audio.playbackRate=slow ? 0.8 : 1
   audio.play().catch(fail)
  }
  start()
 }
 function startCard(b){
  stop()
  lastCard=b.id
  let lines=b.lines,choices=b.choices,q=b.q,goal=b.goal,why=b.why
  if(b.sample){
   const reverse=Math.random()<0.5
   lines=reverse?[...lines].reverse():lines
   choices=reverse?['第 2 段','第 1 段']:['第 1 段','第 2 段']
   why='나는 以 나 开头。另一句开头是 누구，听起来是 누。'
  }
  if(b.pool){
   const options=b.pool.filter(w=>state?.lines?.[0]?.word!==w[1])
   const [text,word,label,note]=options[Math.floor(Math.random()*options.length)]
   lines=[{ko:text,word,zh:word==='a'||word==='i'?'练习音':label,note}]
   choices=[label,...b.pool.map(w=>w[2]).filter(x=>x!==label)]
   q=b.id==='first'?'你听到的是哪个音？':'刚才的词是什么意思？'
   goal=b.id==='first'?'听听是张口的 아，还是嘴角向两边拉的 이。':'听完只选一个意思。不确定可以再听。'
   why=note
  }
  const order=choices.map((_,i)=>i)
  if(b.sample)order.sort((a,b)=>choices[a].localeCompare(choices[b]))
  else for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  state={b,lines,choices,q,goal,why,order,heard:new Set(),reading:!!b.where,answered:false}
  if(!inline)document.title=b.title+' · 听读小馆'
  main.innerHTML=`<article class="reader">
  ${inline?`<div class="row intro"><strong>${b.sample?'故事里找 나':(b.where?'读告示':b.pool?'听一听':'听故事')+' · '+b.title}</strong>${button('fold','先跳过','fold')}</div>
  <p class="lead">${inline.intro}</p>${b.where?`<small>${b.where}</small>`:''}`:`
  <div class="row"><a href="#shelf">← 全部材料</a><small>${tag(b)}　·　建议第 ${b.after} 课后</small></div>
  <h1>${b.title}</h1><p>${b.where|| (b.pool?'先听一遍，认出一个词。':'只要听出问题里的信息就好。想先读，可以随时打开原文。')}</p>
  `}
  <div class="paper"><h2>${q}</h2>
  ${b.where?'':`<div class="bar">${button('all',playLabel(b),'button').replace('<button','<button id="all"')}
  ${button('read','看原文').replace('<button','<button id="read" aria-pressed="false"')}
  <button class="control speed" aria-pressed="${slow}" data-action="slow">0.8× 慢放</button></div>
  <div role="status" class="status" id="status"></div>`}
  <div id="text" class="textlist"></div>
  <details class="hint"><summary>给我一点提示</summary><p>${goal}</p></details>
  ${b.words?`<details class="hint"><summary>先认三个词</summary><ul>${b.words.map(([w,m])=>`<li>${ko(w)}　${esc(m)}</li>`).join('')}</ul></details>`:''}
  <div id="answers"></div><div id="feedback" tabindex="-1" role="status"></div></div>
  <div id="review"></div><div class="row next" id="next"></div>
  ${inline?`<details class="sources"><summary>材料来源与署名</summary>${credits(b)}</details>`:`<div class="sources">${credits(b)}</div>`}</article>`
  if(inline)for(const link of main.querySelectorAll('a')){
   if(link.getAttribute('href')==='sources.tsv')link.href='./library/sources.tsv'
   if(link.getAttribute('href')==='../audio/credits.html')link.href='./audio/credits.html'
   link.target='_blank'
   link.rel='noopener'
  }
  showText()
  showChoices()
 }
 function showText(){
  const {reading,lines,b}=state
  if($('read')){
   $('read').textContent=reading?'收起原文':'看原文'
   $('read').setAttribute('aria-pressed',reading)
  }
  $('text').classList.toggle('listening',!reading)
  $('text').innerHTML=lines.map((l,i)=>`<div class="line"><div>
  ${reading?`<p class="ko" lang="ko">${esc(l.ko)}</p>`:''}
  ${!b.where&&lines.length>1?button('part-'+i,'▶ 第 '+(i+1)+' 段'):''}</div></div>`).join('')
  $('text').hidden=!reading&&lines.length===1
 }
 function showChoices(){
  if(state.answered)return
  const ready=state.reading||state.heard.size===state.lines.length
  $('answers').innerHTML=ready?`<div class="choices">${state.order.map(i=>button('pick-'+i,state.b.id==='first'?ko(state.choices[i]):state.choices[i],'choice')).join('')}</div>`:'<small>'+(state.b.pool?'听完就能选答案。':'听完所有片段，或打开原文后，就能选答案。')+'</small>'
  $('answers').innerHTML+=button('reveal','直接看讲解','source-btn')
 }
 function answer(index){
  if(state.answered)return
  stop()
  state.answered=true
  const {b,lines,choices,why}=state
  if(index!==null){
   for(const id of practiced())seen.add(id)
   seen.add(b.id)
   try{localStorage.setItem(storeKey,JSON.stringify([...seen]))}catch{}
  }
  for(const el of $('answers').querySelectorAll('button')){
   el.disabled=true
   if(el.dataset.action==='reveal')el.hidden=true
   else if(el.dataset.action==='pick-0')el.classList.add('correct')
   else if(el.dataset.action==='pick-'+index)el.classList.add('wrong')
  }
  const msg=index===null?'一起看原文':index===0?'答对了':'再对照一下'
  $('feedback').innerHTML=`<div class="feedback"><strong>${msg} · ${b.id==='first'?ko(choices[0]):choices[0]}</strong><p>${why}</p></div>`
  $('text').hidden=true
  if($('read'))$('read').hidden=true
  $('review').innerHTML=`<div class="paper"><h2>${b.where?'对照告示':'对照原文'}</h2>${lines.map((l,i)=>`<div class="line">
  ${l.clip?`<img src="${media}${l.clip}.jpg" alt="" loading="lazy">`:''}
  <div><p class="ko" lang="ko">${esc(l.ko)}</p>${b.where?'':button('part-'+i,'▶ 听第 '+(i+1)+' 段')}
  <strong>${esc(l.zh)}</strong>${l.note?`<p class="note">${esc(l.note)}</p>`:''}</div></div>`).join('')}</div>`
  if(inline){
   for(const el of main.querySelectorAll('.hint'))el.hidden=true
   if(!b.pool){
    const details=document.createElement('details')
    details.className='translation'
    details.open=index===null
    details.innerHTML='<summary>'+(b.where?'逐行看中文解释':'逐段重听，看看每句的意思')+'</summary>'
    $('review').before(details)
    details.append($('review'))
   }
   main.querySelector('[data-action="fold"]').textContent='收起'
   $('next').innerHTML=button('again',b.pool?'换一个词':'再练一次')+button('fold','收起选练','control')
   $('feedback').focus()
   return
  }
  const rest=entries.slice(entries.indexOf(b)+1)
  const next=rest.find(item=>item.after<=Math.max(after,b.after)&&!seen.has(item.id))
  $('next').innerHTML=button('again',b.pool?'换一个词':'再练一次')+(next?`<a class="button" href="#${next.id}">接着练 · ${next.title} →</a>`:'<a class="button" href="#shelf">返回书架</a>')
  $('feedback').focus()
 }
 main.addEventListener('click',e=>{
  const a=e.target.closest('button')?.dataset.action
  if(!a)return
  if(a==='fold'&&inline){
   stop()
   inline.fold()
   return
  }
  if(a==='all')return player?stop():play(0,true)
  if(a.startsWith('part-'))return play(Number(a.slice(5)),false)
  if(a==='slow'){
   slow=!slow
   e.target.setAttribute('aria-pressed',slow)
   if(player)player.playbackRate=slow ? 0.8 : 1
  }
  if(a==='read'){state.reading=!state.reading;showText();showChoices()}
  if(a.startsWith('pick-'))answer(Number(a.slice(5)))
  if(a==='reveal')answer(null)
  if(a==='again'){
   startCard(state.b)
   main.focus({preventScroll:true})
   if(inline)main.scrollIntoView({block:'nearest'})
   else window.scrollTo(0,0)
  }
 })
 function route(){
  stop()
  const b=entries.find(x=>x.id===location.hash.slice(1))
  if(b)startCard(b)
  else shelf()
  main.focus({preventScroll:true})
  if(!b&&lastCard){const card=$('card-'+lastCard);card.focus();card.scrollIntoView({block:'center'})}
  else window.scrollTo(0,0)
 }
 if(inline){
  startCard(inline.item)
  return stop
 }
 addEventListener('pagehide',stop)
 addEventListener('hashchange',route)
 route()
 return {get current(){return state?.b.id},get playing(){return !!player}}
}
