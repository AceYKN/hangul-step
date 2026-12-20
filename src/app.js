const $=s=>document.querySelector(s),main=$('main'),key='hangul-step.v1'
// The full-source VM tests have every lesson available synchronously.
const book=typeof stageStore==='undefined'?null:stageStore
let persistent=true,state=emptyState(),savedProgress=null,restored=false,pendingSave=false,navigation=0
let progressBridge=null,closeBackup=null,backupFlash=''
try{
 savedProgress=localStorage.getItem(key)
 if(book)progressBridge=createProgressBridge(book,localStorage,savedProgress,message=>$('#notice').textContent=message)
}catch{persistent=false}
function save(){
  try{
   if(persistent&&progressBridge)return progressBridge.save(state)
   if(persistent)localStorage.setItem(key,JSON.stringify(state))
  }catch{persistent=false}
  if(!persistent)$('#notice').textContent='当前浏览器无法保存进度，关闭页面后记录可能丢失。'
}
const glyphs={
 arrow:'M5 12h14m-6-6 6 6-6 6',left:'M19 12H5m6-6-6 6 6 6',next:'m9 6 6 6-6 6',
 lock:'M6 10h12v10H6zm2 0V7a4 4 0 0 1 8 0v3m-4 4v2',
 check:'m4 13 5 5L20 6',sound:'M3 9h4l5-4v14l-5-4H3zm13-1q4 4 0 8m3-11q7 7 0 14',
 book:'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zm9 1v14',
 lab:'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm13 0v6m-3-3h6',
 review:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2',
 star:'M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2Z',
 route:'M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 5h7a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 0 0 7h7'
}
const icon=name=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyphs[name]+'"/></svg>'
const ko=x=>'<span lang="ko">'+x+'</span>'
const mark=t=>t.replace(/[가-힣ㄱ-ㅣ]+/g,ko)
const num=n=>String(n).padStart(2,'0')
const link=(url,label,cls='')=>'<a class="'+cls+'" href="#'+url+'">'+label+'</a>'
const button=(act,label,cls='',opt='')=>'<button class="'+cls+'" data-act="'+act+'" '+opt+'>'+label+'</button>'
const audio=(s,slow=false)=>{
 const hasClip=speechClips.has(s),label=hasClip?'真人录音':'预制合成音'
 return button('play',icon('sound')+(slow?'慢速':''),slow?'slow':'sound','data-word="'+s+'" title="'+label+'" aria-label="'+(slow?'慢速':'朗读')+s+' · '+label+'"')+
  (slow?'':'<a class="audio-source audio-credit" href="./audio/credits.html" target="_blank" rel="noopener noreferrer">'+(hasClip?'录音来源':label)+'</a>')
}
let japanese=true
try{japanese=localStorage.getItem('hangul-step.ja')!=='off'}catch{}
const toggle=()=>button('ja',japanese?'收起日语对照':'展开日语对照','text','aria-expanded="'+japanese+'"')
const known=()=>state.records.length
const target=()=>Math.min(known(),course.length-1)
const dates=r=>r.repair===null?'待独立练习':Number.isInteger(r.repair)?'待纠正':r.round===3?'三轮复习已通过':new Date(r.dueDate+'T00:00:00').toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'})+' 复习'
const extraCount=()=>state.records.filter((_,i)=>nextExtra(state,i)>=0).length
const stages=[
 ['起步','认字与拼读','第 1–76 课 · 从拼读到简短问答，分清读音和写法'],
 ['入门','发音与听写','第 77–116 课 · 练音变、分写、听写与打字'],
 ['1 级','打招呼与购物','敬语、两套数词、助词与提问'],
 ['2 级','独立安排生活','听懂改约，读公告，说明原因'],
 ['3 级','复述与转述','听访谈，转述观点，补写短文'],
 ['4 级','读图与说明','比较趋势，把事实与推断分开'],
 ['5 级','新闻与议论','听讲座，识别立场，写反驳段落'],
 ['6 级','学术与综合表达','评价陌生材料的证据，限时论述与改稿']]
const groups=[[0,4,'拼出第一批词'],[4,8,'口型与滑音'],[8,12,'收音与礼貌回应'],[12,16,'句尾、连读与滑音'],[16,20,'从猜测到问答'],[20,23,'图卡里的新字母'],[23,27,'看图找店，开口问物'],[27,31,'先问清，再点单'],[31,35,'读菜单，认对餐点'],[35,39,'野餐前读标签'],[39,43,'读懂图画书的标题'],[43,47,'兔子的食品店'],[47,50,'帮店主分标签'],[50,53,'饭桌上的收音'],[53,56,'七种收尾，怎么写？'],[56,59,'三张卡，同一个读音'],[59,62,'从开头到收音'],[62,64,'写成双份，怎么收尾？'],[64,65,'一张特别的字母名片'],[65,67,'说说什么东西大'],[67,69,'接上助词再读读'],[69,72,'谁在看，看什么？'],[72,76,'菜地和菜地下面'],[76,82,'字母名、词尾和四种读法'],[82,88,'格底的两个字母怎么读？'],[88,92,'什么时候读紧，怎样写回去？'],[92,97,'鼻音和舌侧音怎样相接？'],[97,102,'听到的音，哪些要写？'],[102,107,'从词的接缝到整句书写'],[107,111,'从声音到短句听写'],[111,course.length,'从打字到四项自查']]
function foundationProgress(){
 const lessons=typeof HangulSpiralPilot==='undefined'?[]:HangulSpiralPilot.SPIRAL_LESSONS
 const ended=new Set(typeof HangulSpiralApp==='undefined'?[]:HangulSpiralApp.loadSpiralSave().completed)
 return {lessons,done:lessons.filter(l=>ended.has(l.lessonId)).length,next:lessons.findIndex(l=>!ended.has(l.lessonId))}
}
function header(page){
  const {lessons,done}=foundationProgress()
  const menu=lessons.length?[['home','book','课程'],['lab','lab','拼读台'],['spiral-review','review','复习'],['path','route','路线']]:
   [['home','book','课程'],['lab','lab','拼读台'],['review','review','复习'],['path','route','路线']]
  $('nav').innerHTML=menu.map(([a,b,c])=>link(a,icon(b)+c,page===a?'active':'')).join('')
  $('#progress').innerHTML=lessons.length?'<i style="--p:'+done/lessons.length*100+'%"></i>'+done+' / '+lessons.length+' 入门课':
   '<i style="--p:'+known()/course.length*100+'%"></i>'+known()+' / '+course.length+' 课'
}
const volumes=[[0,76,'认字与拼读'],[76,course.length,'发音与听写']]
function lessonSlot(number,phase){
 return typeof lessonReading==='undefined'?'':lessonReading.slot(number,phase)
}
function home(){
  const {lessons,done,next}=foundationProgress()
  if(!lessons.length)return archiveHome()
  const finished=next<0,l=lessons[next]
  return `<section class="hero"><div><div class="eyebrow"><b></b> ${finished?'入门已完成':(l.code+' · 入门主线')}</div>
  <h1>${finished?'准备进入下一阶段':done?mark(l.title):'边认字，边学会开口'}</h1>
  <p>${finished?'可以继续复习，也可以查看进阶课的开放情况。':done?mark(l.goal):'从第一格韩文开始，把学过的声音用进问候、自我介绍和日常对话。不需要会日语。'}</p>
  <div class="today">${link(finished?'curriculum':'spiral/'+next,(finished?'查看进阶路线':done?'继续 '+l.code:'开始第 1 课 · S01')+icon('arrow'),'primary')}${link('spiral','课程目录','back')}</div></div>${$('#art').innerHTML}</section>
  <article class="card pad"><h2>随课补充</h2><p>遇到难读的字再查专题，想多练时再打开听读小馆。</p>
  <div class="line actions">${link('clinics','语音与拼写专题','text')} <a class="text reading-link" href="./library/">听读小馆</a>
  ${finished?'':link('curriculum','查看进阶路线','text')} ${link('backup','进度与备份','text')}</div></article>`
}
function archiveHome(){
  const i=target(),l=course[i],done=known()===course.length
  return `<section class="hero"><div><div class="eyebrow"><b></b> 历史学习记录 · ${known()} / ${course.length} 课</div>
  <h1>${done?'历史记录已学完':!i?'历史学习记录':l.title}</h1>
  <p>这里保留你此前学习过的课件和进度，不影响主线学习。</p>
  <div class="today">${link(done?'review':'learn/'+i,(done?'查看历史复习':'从原记录续读')+icon('arrow'),'primary')}${link('home','回到主线','back')}</div></div>${$('#art').innerHTML}</section>
  ${lessonSlot(known(),'welcome')}
  ${known()>=4&&known()<=groups[1][1]?'<article class="card warmup"><h3>第一单元 · 听词拼写</h3><p>选一个词再练练，不影响下一课的进度。</p><div>'+['孩子','黄瓜','我','树'].map((name,j)=>link('learn/'+j+'/spell',name,'chip')).join('')+'</div></article>':''}
  <div class="dashboard"><section><div class="line"><h2>历史 116 课记录</h2><small>共 ${groups.length} 个单元 · ${course.length} 课</small></div>
  ${volumes.map(([from,to,title])=>`<details class="book-stage" ${i>=from&&i<to?'open':''}><summary>${title}<small>第 ${from+1}–${to} 课</small>${icon('next')}</summary>
  ${groups.map(([start,end,name],g)=>start<from||end>to?'':`<details class="unit" ${i>=start&&i<end?'open':''}><summary><span class="chip">单元 ${num(g+1)}</span>${name}<small>${Math.max(0,Math.min(known(),end)-start)} / ${end-start}</small>${icon('next')}</summary>
  ${course.slice(start,end).map((lesson,j)=>{
    const n=start+j,locked=n>known(),passed=n<known()
    const content=`<span class="tile t${g}">${ko(lesson.word[0])}</span><div><small>第 ${num(n+1)} 课</small><h3>${lesson.title}</h3></div><span class="sample">${ko(lesson.word)}</span>${locked?icon('lock'):passed?icon('check'):'<strong>学习'+icon('next')+'</strong>'}`
    return locked?'<div class="row locked" aria-label="完成前课后开放">'+content+'</div>':link('learn/'+n,content,'row '+(passed?'passed':'now'))
  }).join('')}</details>`).join('')}</details>`).join('')}
  <small>逐课开放，完成本课练习后即可学习下一课。</small></section>
  <aside><div class="line"><h2>随课词卡</h2>${link('lab','试试拼读 '+icon('next'),'text')}</div>
  <article class="card word"><div class="line"><small>第 ${num(i+1)} 课</small>${audio(l.word)}</div>
  <div class="big">${ko(l.word)}</div><strong>${l.meaning}</strong>${japanese?'<div lang="ja">'+l.ja+'</div>':''}${toggle()}
  <div class="split">${writingUnits(l.word).map(s=>'<div>'+ko(s)+'<small>'+ko(parts(s).split('').join(' + '))+'</small></div>').join('')}</div></article>
  ${link('review',icon('review')+'<div><h3>我的复习</h3><small>'+due(state,Date.now()).length+' 项到期 · '+state.mistakes.length+' 道错题'+(extraCount()?' · '+extraCount()+' 道新题':'')+'</small></div>'+icon('next'),'card shortcut')}</aside></div>`
}
function pathPage(){
 return `<section class="narrow"><p class="eyebrow">学习路线</p><h1>从第一格到进阶韩语</h1><p>按同一条主线学：先完成入门，再进入开放的进阶课程。专题和听读小馆按需查练。</p>
 <div class="card"><div class="stage"><strong>入门</strong><div><h3>S01–S48 入门课</h3><p>认字、开口、听辨到韩语输入。</p></div><small>${link('spiral','看入门目录 →','text')}</small></div>
 ${stages.slice(2).map(([level,name,detail])=>`<div class="stage"><strong>${level}</strong><div><h3>${name}</h3><p>${detail}</p></div><small>${link('curriculum','查看开放情况 →','text')}</small></div>`).join('')}</div>
 <article class="card pad"><h2>需要复查时</h2><p>需要巩固发音、拼写或遇到例外，打开专题即可。不用先把专题读完才能继续学。</p>
 ${link('clinics','语音与拼写专题 →','text')}　${link('backup','进度与备份 →','text')}　<a class="text" href="https://github.com/AceYKN/hangul-step/blob/main/SPEC.md">课程规格 ↗</a></article></section>`
}
let current,typed='',solved=false,missed=false,lab
function enter(i,step){
  if(i===known()){state.step=step;save()}
  renderLesson(i,step)
}
function frame(i,step,body){
  const l=course[i],len=l.steps.length+4
  return `<section class="narrow classroom"><div class="line">${link('home',icon('left')+' 课表','text')}<small>第 ${num(i+1)} 课　${l.title}</small><small>${step+1} / ${len}</small></div>
  <div class="meter" aria-label="本课进度">${Array.from({length:len},(_,n)=>'<i class="'+(n<=step?'filled':'')+'"></i>').join('')}</div>
  <div class="lesson-track">${['学发音','回顾','做练习'].map((x,j)=>'<span'+(j===(step<len-4?0:step===len-4?1:2)?' aria-current="step"':'')+'>'+x+'</span>').join('')}
  ${i<known()&&step<=len-4?button('jump','直接练拼写 '+icon('next'),'text'):''}</div>${body}</section>`
}
// 图卡只在讲解里出现。替代文字描述画面，不写待拼的韩文答案。
const catFace='<path fill="#ffca80" d="M26 30 25 6l21 12q9-2 19 0L86 6l-1 24q16 36-29 36T26 30Z"/><path d="M38 38q4-5 8 0m20 0q4-5 8 0M52 43h8l-4 3zM31 47l-13-2m14 7-12 3m60-8 13-2m-14 7 12 3" fill="#244d44"/>'
const floorPlan='<path fill="#fffefa" d="M8 13 39 5l31 9 33-8v53l-33 8-31-9-31 8Z"/><path d="M39 6v51m31-42v50M9 33l30-8 31 9 32-7M21 45l10-3m52 6 9-2" stroke="#82aa99"/>'
const teaCup='<path fill="#fff5d9" d="M20 27h62v12q0 20-21 21H41Q20 59 20 39Z"/><path d="M82 31q23-5 16 12-5 9-18 6M11 61q42 11 82 0"/><ellipse fill="#d39b46" cx="51" cy="27" rx="31" ry="5"/><path stroke="#879b8a" d="M38 17Q30 12 39 5M55 17Q46 11 55 5"/><path d="M64 27h8v12"/><path fill="#ef9e79" d="M67 40h10v10H67Z"/>'
const grain='<path d="M54 67V19M47 36 35 8m10 44L30 26M61 36 73 8M63 52l15-26M54 13V4"/><g fill="#f5c662"><path d="M54 26q-12-8 0-19 12 11 0 19ZM54 39q-16 0-15-19 15 5 15 19ZM54 39q16 0 15-19-15 5-15 19ZM54 55q-16 0-15-18 15 5 15 18ZM54 55q16 0 15-18-15 5-15 18Z"/></g>'
const glass=(liquid,level)=>'<path fill="#fff" d="M31 10h50L75 62H37Z"/><path fill="'+liquid+'" d="M33 '+level+'q10-4 23 0t23 0L75 62H37Z"/><path d="M42 21l3 29" stroke="#fff" stroke-width="4"/>'
const pigArt='<path d="M88 29q7-12 14-6 5 5-1 8-6 2-5-4 2-9 12-10"/><path fill="#f9a69c" d="M26 20Q42 8 69 13Q99 17 92 44L87 62H77L75 53H54L51 63H41L38 52Q28 49 26 36Z"/><path fill="#ffbeb4" d="M14 26 15 6Q26 8 33 16Q40 15 45 17Q51 8 61 8L60 29Q68 58 33 57Q8 57 14 26Z"/><ellipse fill="#ff918c" cx="32" cy="43" rx="15" ry="9"/><path stroke-width="4" d="M21 31h.2M45 31h.2M26 42v2M38 42v2"/><path d="M42 56h10M76 56h12"/>'
const chairArt='<path fill="#ca8a5c" d="M41 36 38 5H30L34 63H40V43H74V63H80L84 5H76L73 36Z"/><path fill="#ffca84" d="M30 7Q56-1 84 7L83 21Q56 17 31 21Z"/><path fill="#f5ba73" d="M27 44H35L32 68H25ZM77 44H85L88 68H80Z"/><path fill="#88c6e8" d="M34 31H79L89 41Q93 48 86 48H26Q18 48 24 41Z"/><path d="M24 42Q56 39 89 42"/>'
const cards={
 '아이':['一个笑着的孩子','<path fill="#ffcb69" d="M28 68q3-19 28-19t28 19"/><path fill="#ffe0bf" d="M32 28q-10 0-6 10 2 5 7 5 5 13 23 13t23-13q6 0 7-6 2-9-6-9C82-2 30-2 32 28Z"/><path fill="#674637" d="M31 28q-1-22 24-22t26 22Q67 25 61 15q-3 11-19 11l4-7Z"/><path d="M44 33v3m24-3v3m-18 6q6 8 12 0"/><path stroke="#ef9772" stroke-width="4" d="M38 40h4m28 0h4"/>'],
 '오이':['一根黄瓜和两片切好的黄瓜','<path fill="#68ad72" d="M10 44C22 23 56 11 85 10q17 4 9 17C68 34 53 42 32 57Q12 68 10 44Z"/><path d="M24 40Q43 24 77 18M31 48Q48 35 62 31" stroke="#b1e190"/><g fill="#d4eea8" stroke="#48845c" stroke-width="4"><ellipse cx="69" cy="49" rx="18" ry="14"/><ellipse cx="87" cy="55" rx="17" ry="13"/></g><path d="M62 47h2m4-5v2m12 8 3 1m7-4-1 3m-1 7 3 1" stroke="#83b674"/>'],
 '나무':['一棵枝叶茂盛的树','<path fill="#8bcc89" d="M35 49C13 48 14 24 32 21 39 0 68 0 77 19 102 22 99 51 77 50 68 56 45 57 35 49Z"/><path fill="#ce9862" d="m52 68 2-24-10-11 12 7 11-12-8 16 2 24Z"/><path d="M37 68h40M33 30l4-2m15-10 4-2m19 13 3 2" />'],
 '히읗':['字母名片上画着一个圆圈，上面有一横和更短的一笔','<rect x="32" y="12" width="53" height="53" rx="6" fill="#89b4a7"/><rect x="26" y="6" width="53" height="53" rx="6" fill="#fffdf4"/><path d="M47 15H58M38 23H67" stroke-width="4.5" stroke-linecap="square"/><circle cx="52.5" cy="39" r="10.5" stroke-width="4.5"/>'],
 '빘':['拼写练习卡的下方涂成浅黄色，两顶小帐篷并排放在同一格','<rect x="28" y="7" width="61" height="61" rx="5" fill="#99beb3"/><rect x="23" y="3" width="61" height="61" rx="5" fill="#fffdf5"/><path d="M23 37h61v22q0 5-5 5H28q-5 0-5-5Z" fill="#ffe5a1" stroke="#ad6f26"/><path d="M35 13v16h16V13M35 20h16M67 11v20" stroke-linecap="square" stroke-width="3.2"/><path d="M42 43q0 10-10 15M42 48q3 6 9 10M66 43q0 10-10 15M66 48q3 6 9 10" stroke="#914d22" stroke-width="3.5"/>'],
 '밖':['蓝圈里有一个黄球，小猪站在圈外，鼻子朝着黄球','<circle cx="28" cy="36" r="24" fill="#e5f5ff" stroke="#438ac2" stroke-width="4"/><circle cx="29" cy="37" r="11" fill="#ffcc4b" stroke="#b78723"/><path d="M23 36q1-5 6-5" stroke="#fffbe4" stroke-width="3"/><g transform="translate(54 17) scale(.5)" stroke-width="4.8">'+pigArt+'</g>'],
 '키읔':['字母卡上是个向下折的拐角，中间还有一横','<rect x="32" y="12" width="53" height="53" rx="6" fill="#89b4a7"/><rect x="26" y="6" width="53" height="53" rx="6" fill="#fffdf4"/><path d="M40 20H65V46M40 33H65" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="miter"/>'],
 '앞':['小猪排在白兔后面，箭头指向它们面朝的前方，右边是柜台','<path stroke="#b87833" stroke-width="4" d="M14 14H90M82 6l8 8-8 8"/><path d="M6 62H106" stroke="#689579"/><g transform="translate(52 32) scale(-.45 .45)" stroke-width="4.8">'+pigArt+'</g><path fill="#fffdf8" d="M58 49Q55 38 61 37Q53 20 59 21Q64 21 67 35Q66 18 72 19Q77 20 73 36Q85 38 83 49Q82 59 72 58L77 62H58Q51 58 58 49Z"/><path d="M77 44v1m5 4h1m-18 9h5" stroke-width="3.2"/><path fill="#f1c684" d="M91 40h16v22H91Z"/><rect x="88" y="35" width="21" height="6" rx="1" fill="#e19a62"/>'],
 '밭':['一块翻好土的菜地，田垄上长着一排排绿菜苗','<circle cx="91" cy="15" r="9" fill="#ffdc83" stroke="#bc7931"/><path d="M6 32 23 22 40 30 60 17 86 32" fill="#9dceac"/><path d="M6 32H106M20 32 4 65H108L92 32Z" fill="#edc493"/><path stroke="#b2794f" d="m42 33-9 31m37-31 9 31"/><g fill="#89c67f"><path d="M29 38q-9 0-9-8 7 0 9 8 2-9 9-9 0 9-9 9zm27 0q-9 0-9-8 7 0 9 8 2-9 9-9 0 9-9 9zm27 0q-9 0-9-8 7 0 9 8 2-9 9-9 0 9-9 9Z"/><path d="M22 56Q11 56 11 45q10 0 11 11 2-12 12-12 0 12-12 12Zm34 0q-11 0-11-11 10 0 11 11 2-12 12-12 0 12-12 12zm34 0q-11 0-11-11 10 0 11 11 2-12 12-12 0 12-12 12Z"/></g><path d="M22 56v4m34-4v4m34-4v4M29 38v2m27-2v2m27-2v2"/>'],
 '빗':['一把带长柄的橙色梳子，底下排着细密的梳齿','<g transform="rotate(-13 56 36)"><path stroke="#244d44" stroke-width="6" d="M14 32v14m6-14v17m6-17v17m6-17v17m6-17v17m6-17v17m6-17v17m6-17v17m6-17v17m6-17v14"/><path stroke="#f3aa68" stroke-width="2" d="M14 32v14m6-14v17m6-17v17m6-17v17m6-17v17m6-17v17m6-17v17m6-17v17m6-17v17m6-17v14"/><path fill="#ffc684" d="M10 34Q7 21 20 21H60Q72 21 78 24L98 23Q108 23 106 31Q105 38 96 36L78 33H10Z"/><circle cx="98" cy="29" r="2.6" fill="#fff3d5"/></g>'],
 '빚':['记着待还款项的账本，旁边是硬币和一支回转箭头','<rect x="16" y="9" width="52" height="56" rx="5" fill="#85b6b0"/><rect x="13" y="6" width="52" height="55" rx="5" fill="#fff8e7"/><path d="M22 6v55M9 16h8M9 28h8M9 40h8M9 52h8M31 17h24M31 26h18M31 35h22M31 44h13"/><circle cx="69" cy="47" r="15" fill="#f7ae4f"/><circle cx="84" cy="50" r="15" fill="#ffdd83"/><circle cx="84" cy="50" r="9" stroke="#bc8439"/><path stroke="#b45139" stroke-width="4" d="M99 29Q98 13 74 17m7-8-8 8 9 7"/>'],
 '빛':['一束金色的光从窗帘的缝隙照到地上','<rect x="26" y="8" width="60" height="42" rx="2" fill="#c4e3f2"/><circle cx="55" cy="26" r="10" fill="#ffda7e" stroke="#c38a37"/><path d="M55 10v3m-15 5 3 2m12 20v3m14-25-3 2m3 13-3-2m-26 2 3-2" stroke="#bd7931"/><path d="M50 38 10 64H84L62 38Z" fill="#ffe6a0" stroke="none"/><path d="M20 8h27l-6 44H20ZM66 8h26v44H72Z" fill="#aa91d1"/><path d="M32 11 30 49M80 11 82 49M16 7H96M4 65h104"/><path d="M57 46 48 58m14-10 1 9m-14-8-11 8" stroke="#bd7931"/>'],
 '곧':['时钟旁的路上，白兔离小屋只差几步','<path stroke="#62917e" d="M6 63H106"/><path fill="#fff9dc" d="M75 35h27v27H75Z"/><path fill="#ffb492" d="M68 36 88 18l21 18Z"/><path d="M84 62V45h10v17" fill="#cea87a"/><circle cx="22" cy="22" r="16" fill="#fff"/><path d="M22 11v11l8 4M11 22h1m20 0h1"/><path stroke="#719d93" d="M24 47h7M18 54h10"/><path fill="#fffdf8" d="M40 39Q29 21 37 21Q42 20 49 36Q51 35 54 36Q51 17 58 19Q62 20 63 39Q72 43 67 54Q60 62 47 61Q32 60 34 49Q33 44 40 39Z"/><path d="M48 46v1m13-1v1m-7 4h2" stroke-width="3.3"/>'],
 '디귿':['纸卡上写着一个朝右开口的韩文字母','<rect x="32" y="12" width="53" height="53" rx="6" fill="#89b4a7"/><rect x="26" y="6" width="53" height="53" rx="6" fill="#fffdf4"/><path d="M64 20H41V45H64" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="miter"/>'],
 '옷':['衣架上挂着一件黄色短袖上衣','<path d="M49 10Q49 2 57 3Q66 5 60 12L56 16V20L18 34H94L56 20" stroke="#507670"/><path d="M43 19Q56 33 69 19L84 23L101 42L86 53L78 44V67H34V44L26 53L11 42L28 23Z" fill="#ffdb8d"/><path d="M40 21Q56 42 72 21M36 61H76M15 38L30 49M82 49L97 38" stroke="#bd802a"/><path fill="#fff8da" d="M58 37h13v10l-6 4-7-4Z"/>'],
 '국':['浅蓝碗里是清汤，汤面漂着几片绿叶','<path d="M34 17q-5-5 1-10M54 14q5-5 1-10" stroke="#639187"/><path d="M78 29 101 7q5-4 7 3L86 38" fill="#d5dbdc"/><rect x="36" y="57" width="39" height="10" rx="4" fill="#92b8d0"/><path fill="#bddfee" d="M9 31Q13 62 56 62T103 31Z"/><path d="M17 47Q56 60 95 47" stroke="#42809b"/><ellipse cx="56" cy="31" rx="47" ry="13" fill="#fff"/><ellipse cx="56" cy="32" rx="40" ry="9" fill="#f8d599" stroke="#b7824a"/><path fill="#87b774" d="M25 31Q30 20 43 32Q35 40 25 31ZM60 32Q68 22 83 29Q73 38 60 32Z"/><path stroke="#d16c3c" stroke-width="3" d="m45 36 5-2m0-7 5 2m22 8 6-2"/>'],
 '밥':['蓝边小碗里盛着冒热气的白米饭','<path stroke="#639187" d="M43 13q-5-4 0-9M57 10q5-4 0-7M72 14q5-4 0-9"/><rect x="38" y="56" width="36" height="11" rx="3" fill="#e4f0f6"/><ellipse cx="56" cy="34" rx="41" ry="11" fill="#b6d8e7"/><path fill="#fffefa" d="M17 33q3-10 12-10 4-7 12-5 6-7 15-4 8-4 16 4 9-2 13 6 9 0 10 10-39 20-78-1Z"/><path stroke="#ccb88b" d="m32 30 4-2m5-5 4 2m2 8 4-3m8-10 4 2m1 9 4-3m9 0 3 2"/><path fill="#fbfcf8" d="M15 34Q20 62 56 62T97 34Q56 48 15 34Z"/><path stroke="#5b88a9" stroke-width="4" d="M21 42Q56 54 91 42"/>'],
 '떡':['椭圆小碟上排着粉白两色的米糕','<ellipse cx="56" cy="44" rx="50" ry="21" fill="#9db8b5"/><ellipse cx="56" cy="40" rx="50" ry="21" fill="#fffbe7"/><ellipse cx="56" cy="41" rx="43" ry="15" fill="#ebe2bf" stroke="#c5ab81"/><path fill="#ffceca" d="M32 30Q34 10 53 9Q72 7 77 30Q73 45 54 44Q34 45 32 30Z"/><path fill="#fffdfa" d="M16 42Q19 22 37 22Q56 22 58 43Q53 54 36 54Q19 54 16 42Z"/><path fill="#ffe6e2" d="M54 43Q56 23 77 22Q94 22 96 42Q91 54 74 54Q58 55 54 43Z"/><path stroke="#a87347" stroke-width="3" d="m49 16 4 2m5-1 3-2m-31 19 3-2m6 4 2-3m30 0 3-2m6 4 3-2"/>'],
 '찌개':['双耳小锅里有豆腐和蔬菜，上面冒着热气','<path d="M37 16c-7-6 5-6 0-12M55 14c-7-5 4-6 0-11M73 16c-7-6 5-6 0-12" stroke="#639187"/><path fill="#bc7350" d="M17 32H6q-4 10 12 12M93 32h13q4 10-13 12"/><path fill="#985b49" d="M16 33q2 23 16 31 24 7 48 0 13-9 16-31Z"/><path d="M26 47q30 13 60 0" stroke="#f1bc74"/><ellipse cx="56" cy="33" rx="41" ry="14" fill="#f6b879"/><ellipse cx="56" cy="34" rx="35" ry="10" fill="#e46c43"/><path fill="#fff4ce" d="m32 32 6-9 16 4-6 10Zm29 6 5-10 14 4-5 9Z"/><path stroke="#537f4a" stroke-width="4" d="m54 38 3-4m2-7 5-5m-31 15 6 2"/>'],
 '치즈':['一块三角形的黄奶酪，侧面有圆孔','<path fill="#f1ae46" d="M13 31 80 7Q101 16 100 34L99 53 80 66 13 54Z"/><path fill="#ffdf72" d="M13 31 80 7Q101 16 100 34L79 42Z"/><path d="M79 42V66"/><g fill="#efad42" stroke="#ac6b28" stroke-width="2"><ellipse cx="72" cy="23" rx="7" ry="4"/><ellipse cx="43" cy="28" rx="4" ry="2.5"/></g><g fill="#d38438" stroke="#ac6b28" stroke-width="2"><circle cx="27" cy="45" r="4"/><circle cx="50" cy="50" r="6"/><circle cx="67" cy="51" r="3"/><ellipse cx="90" cy="49" rx="4" ry="6"/></g>'],
 '지우개':['一块套着蓝色纸套的白橡皮擦，旁边有铅笔','<path fill="#e5e8ec" d="M12 39 56 8Q59 6 63 7L91 15 92 27 46 59 14 51Z"/><path fill="#fffcf2" d="M12 39 56 8Q59 6 63 7L91 15 45 46Z"/><path d="M45 46 46 59"/><path fill="#73b6dc" d="M29 26 49 13 82 21 83 34 62 49 61 34Z"/><path d="M61 34 82 21M44 22l15 4" stroke="#244d44"/><path fill="#ffd072" d="M60 67 68 56 99 37 105 45 74 65Z"/><path fill="#fff8df" d="M60 67 68 56 74 65Z"/><path d="m60 67 5-3M93 41l6 8"/>'],
 '토끼':['一只白兔，竖着两只长耳朵，鼻子两边有胡须','<path fill="#fffdf8" d="M38 30C12-4 42-9 49 26Q56 24 63 26C71-9 101-4 74 30Q91 36 87 51Q82 67 56 67Q30 67 25 51Q21 36 38 30Z"/><path stroke="#f7afaa" stroke-width="5" d="M41 24 35 11M71 24 77 11"/><path stroke-width="4" d="M42 42v2M70 42v2"/><path fill="#f4a39c" d="M52 46H60L56 50Z"/><path d="M56 50Q52 56 48 52M56 50Q60 56 64 52M34 49l-17-3M33 54l-15 4M78 49l17-3M79 54l15 4"/>'],
 '딸기':['一颗红草莓，绿色叶片下是带小点的果肉','<path fill="#ec675f" d="M26 35Q22 14 44 16L56 18 68 16Q90 14 86 35C81 51 64 67 56 67S31 51 26 35Z"/><path fill="#8ec678" d="M36 8Q47 5 54 15L53 4H59L58 15Q65 5 76 8L68 17Q77 17 80 25Q65 26 61 22L56 30 51 22Q43 27 32 25Q36 18 44 17Z"/><path stroke="#ffdf9b" stroke-width="3.5" d="M36 33v1M48 32v1M64 32v1M76 33v1M42 42v1M56 40v1M70 42v1M50 51v1M62 51v1M56 59v1"/>'],
 '빵':['金黄色的圆面包，顶部有三道切口','<path fill="#e6a14d" d="M10 43Q11 9 56 9Q101 9 102 43Q104 63 56 63Q8 63 10 43Z"/><path fill="#ffcb7a" d="M10 42Q13 9 56 9Q99 9 102 42Q87 54 56 54Q25 54 10 42Z"/><path fill="#fff2bd" d="M44 10Q27 20 29 36Q39 20 51 9ZM63 9Q46 19 48 35Q58 18 70 10ZM81 14Q67 21 68 37Q77 23 88 19Z"/><path stroke="#b27736" stroke-width="3" d="M24 40h1M38 37h1M64 45h1M83 32h1M88 40h1M51 43h1"/>'],
 '쌀':['一袋未煮的白米，袋子旁边散着几粒米','<path fill="#e6c598" d="M19 23Q40 32 76 23Q91 45 82 61Q48 71 11 61Q4 47 19 23Z"/><path fill="#fffef7" d="M17 22Q23 12 32 12Q44-2 62 10Q76 11 79 24Q50 38 17 22Z"/><path stroke="#ad9977" stroke-width="2" d="M28 18l3 3M38 14l4-2M45 21l3-3M55 12l3 3M60 20l5-1"/><path fill="#f3d6a4" d="M17 20Q50 32 78 20L81 30Q47 43 14 30Z"/><g fill="#fffef7" stroke-width="2"><ellipse cx="96" cy="50" rx="6" ry="2.7" transform="rotate(-22 96 50)"/><ellipse cx="101" cy="61" rx="6" ry="2.7" transform="rotate(17 101 61)"/><ellipse cx="90" cy="65" rx="5.5" ry="2.5" transform="rotate(-15 90 65)"/></g>'],
 '얘기':['摊开的图画书，左页画着一棵树，右页有太阳和山坡','<path fill="#d68c52" d="M5 15Q32 8 56 18Q77 8 107 15V64Q80 59 56 67Q28 59 5 64Z"/><path fill="#fff9e7" d="M9 7Q31 2 56 12Q79 2 103 7V57Q80 52 56 62Q31 52 9 57Z"/><path d="M56 12V62M31 28V47M24 47H38"/><path fill="#96c586" d="M28 14Q17 20 20 28Q13 40 31 36Q48 40 43 28Q42 13 28 14Z"/><circle fill="#ffcf65" cx="75" cy="22" r="7"/><path fill="#addbb1" d="M63 45 73 36 80 40 91 30 97 35 97 49Q79 46 63 51Z"/>'],
 '돼지':['一只粉红色的小猪，长着圆鼻子和卷尾巴',pigArt],
 '의자':['有木靠背、四条腿和蓝色坐垫的椅子',chairArt],
 '돼지의 의자':['小猪站在自己的椅子旁，椅背系着一张名牌','<g transform="translate(40 8) scale(.76)">'+chairArt+'</g><g transform="translate(-4 23) scale(.59)">'+pigArt+'</g><path d="M93 13q8 0 7 12"/><path fill="#fff4d4" d="M92 24 100 21 106 26 104 41 90 39Z"/><circle fill="#ee886b" cx="99" cy="31" r="2.8"/>'],
 '배':['黄皮圆梨，旁边露出一瓣白色的梨肉','<path fill="#f4cc64" d="M39 18C8 9 3 48 23 61Q33 68 41 64C70 73 85 12 48 16L43 19Z"/><path d="M41 21Q39 14 44 5" stroke-width="4"/><path fill="#84bb81" d="M42 14Q52-1 66 7Q58 20 42 14Z"/><path stroke="#b4813f" stroke-width="3.4" d="M28 30h.1M20 42h.1M35 48h.1M47 32h.1M50 53h.1M31 58h.1"/><path fill="#ffe494" d="M52 55Q66 31 99 27Q101 79 52 55Z"/><path fill="#fffdf3" d="M52 55Q67 30 99 27Q88 65 52 55Z"/><path fill="#924822" d="M76 43q8-9 7 0-3 5-7 0Z"/>'],
 '키위':['一只带棕色绒皮的猕猴桃和一半露出绿果肉、黑籽的切面','<ellipse transform="rotate(-31 38 35)" fill="#b57b4d" cx="38" cy="35" rx="24" ry="31"/><path stroke="#80522c" d="M21 19l5 3M33 12l3 4M19 33l4 1M30 26l2 2M28 44l3 1M37 53l1 3M40 35l3 2M45 21l1 2"/><circle fill="#ac7444" cx="71" cy="39" r="29"/><circle fill="#b0d859" cx="71" cy="39" r="25"/><ellipse cx="71" cy="39" rx="9" ry="12" fill="#fff8c5" stroke="none"/><g stroke-width="3"><path d="M71 21v3M81 24l-2 3M86 30l-3 2M89 39h-3M86 48l-3-2M81 54l-2-3M71 57v-3M61 54l2-3M56 48l3-2M53 39h3M56 30l3 2M61 24l2 3"/></g>'],
 '웨이퍼':['两条浅棕色威化饼，侧面能看到薄脆饼和奶油夹层','<g fill="#f2bf78"><path d="M7 26 57 6 79 15 79 34 29 55 7 45Z"/><path d="M7 26 29 35 79 15M29 35V55"/><path fill="#fff9dc" d="M7 32 29 41 79 21V28L29 48 7 39Z"/><path d="M33 39 82 18 105 29V50L56 69 33 60Z"/><path fill="#fff9dc" d="M33 46 56 56 105 36V43L56 62 33 53Z"/><path fill="#ffda92" d="M33 39 82 18 105 29 56 49Z"/><path d="M56 49V69"/><path stroke="#b4773c" stroke-width="1.6" d="M18 25l12 5M28 21l12 5M38 17l12 5M48 13l12 5M22 27l36-15M45 38l12 6M55 34l12 6M65 30l12 6M75 26l12 6M48 41l36-16M54 43l36-15"/></g>'],
 '참외':['椭圆形的黄皮韩国甜瓜，瓜皮上有几道白色条纹','<g transform="rotate(-17 54 37)"><ellipse fill="#ffd041" cx="55" cy="37" rx="41" ry="28"/><path stroke="#fffadc" stroke-width="4" d="M20 32Q52 2 90 29M20 38Q54 30 91 37M20 45Q52 64 89 44"/><path d="M14 37H7L5 32" stroke-width="5"/><path d="M94 33q-6 4 0 8"/></g>'],
 '코코아':['一杯棕色可可，上面漂着白色棉花糖','<path d="M76 31q24-6 20 10-2 12-21 12" stroke-width="5"/><path fill="#f49778" d="M22 24H80V50Q80 64 66 64H36Q22 64 22 50Z"/><ellipse fill="#875033" cx="51" cy="24" rx="29" ry="9"/><g fill="#fff7ed"><rect x="30" y="13" width="15" height="13" rx="4" transform="rotate(12 37 20)"/><rect x="45" y="8" width="15" height="13" rx="4" transform="rotate(-12 53 15)"/><rect x="57" y="15" width="14" height="13" rx="4" transform="rotate(15 64 21)"/></g><path d="M33 39v11q0 4 5 4" stroke="#ffeada" stroke-width="4"/>'],
 '커피':['俯看一杯深色咖啡，旁边有两颗咖啡豆','<ellipse fill="#f6e3bd" cx="43" cy="35" rx="33" ry="31"/><path stroke-width="6" d="M63 35h13"/><circle cx="43" cy="35" r="23" fill="#fffdfa"/><circle cx="43" cy="35" r="17" fill="#653824"/><path d="M31 36a12 12 0 0 1 13-13" stroke="#d99558"/><g fill="#a96e43"><ellipse cx="91" cy="23" rx="7" ry="11" transform="rotate(21 91 23)"/><ellipse cx="94" cy="50" rx="7" ry="11" transform="rotate(-36 94 50)"/></g><path d="M95 13q-8 3-5 9t-3 11M88 42q8 0 6 7t6 10"/>'],
 '토스트':['两片烤吐司，上面放着一小块黄油','<path fill="#cf8744" d="M17 34C6 12 25 1 48 5Q77 7 72 27L76 56 21 63Z"/><path fill="#dda460" d="M36 35C24 10 58 6 76 12Q106 17 94 42L90 66 33 59Z"/><path fill="#ffda8e" d="M42 33Q38 13 70 18T88 40L85 59 39 54Z"/><path stroke="#b97831" d="M50 30l27 4M49 39l28 4M48 48l28 4"/><path fill="#fff9ae" d="M60 28l15 5-6 14-15-5Z"/>'],
 '홍차':['透明杯里的红茶，杯边放着两片茶叶','<path d="M69 25q28-4 15 15l-10 3M10 56q33 18 75 0Z" fill="#fff4d3"/><path d="M13 20h60q-1 35-22 36H35Q16 55 13 20Z" fill="#f6eee2"/><path d="M14 29q14-5 28 0t30 0Q68 54 51 56H35Q20 55 14 29Z" fill="#b9582d"/><path d="M25 32q0 11 7 14" stroke="#ffecbe" stroke-width="4"/><path d="M92 60Q68 56 82 36 98 43 92 60Q92 41 108 45 110 62 92 60Z" fill="#8fbd7c"/><path d="M92 60l-6-12M92 60l10-9M32 14q-5-5 0-10M49 14q-5-5 0-10"/>'],
 '차':['茶杯冒着热气，杯沿挂着茶包标签',teaCup],
 '보리':['一穗金色大麦',grain],
 '보리차':['一杯琥珀色的大麦茶，旁边画着麦穗','<g transform="translate(-12 0)">'+glass('#ebb564',26)+'</g><g transform="translate(48 13) scale(.75) rotate(15 54 64)">'+grain+'</g>'],
 '물':['一杯清水，旁边有一滴水',glass('#99d9ee',31)+'<path fill="#99d9ee" d="M96 15Q82 32 96 33 110 32 96 15Z"/>'],
 '주세요':['一只手正把茶杯递过来','<g transform="translate(32 0) scale(.68)">'+teaCup+'</g><path fill="#ffd8af" d="M18 42q10-11 22-10l21 10-20 3h51q6 2 1 7l-37 12H19Z"/><path fill="#8fcdbb" d="M7 37h17v30H7Z"/>'],
 '여기':['商场平面图上标出当前位置的红点',floorPlan+'<circle cx="55" cy="36" r="10" fill="#fa805d"/><circle cx="55" cy="36" r="3" fill="#fffefa" stroke="none"/>'],
 '어디':['平面图上画着一个问号',floorPlan+'<path stroke-width="5" d="M47 28q1-8 9-8c11 0 11 12 4 15-4 2-5 4-5 7m0 8v1"/>'],
 '구두':['一双棕色皮鞋','<path fill="#935a41" d="M25 15q13 5 23-6 8 12 31 15 21 3 21 16H24Z"/><path fill="#c98756" d="M10 32q13 6 24-6 8 12 31 16 21 3 21 16H11Z"/><path fill="#513c35" d="M11 57h75v6H38l-7-3v4H11Z"/><path stroke="#fff5ce" d="m52 19 5-4m2 8 5-5M37 35l5-5m2 9 5-5m2 8 5-5"/>'],
 '모자':['带帽檐的圆顶帽子','<ellipse cx="56" cy="49" rx="49" ry="14" fill="#ffc76b"/><path fill="#ffdb8a" d="M24 48q1-40 32-40t32 40q-32 10-64 0Z"/><path fill="#dd7257" d="M25 37q30 9 62 0l1 10q-33 11-64 0Z"/>'],
 '바지':['一条蓝色长裤','<path fill="#95c4de" d="M36 6h40l8 56-20 4-8-35-8 35-20-4Z"/><path d="M36 14h40M56 14v12m-22 1q11-3 11-13m33 13q-11-3-11-13M30 56l19 4m14 0 19-4"/><circle cx="56" cy="10" r="1"/>'],
 '우산':['撑开的雨伞和弯钩伞柄','<path d="M56 4v52q0 10-8 10t-8-8" stroke-width="4"/><path fill="#f99c78" d="M10 41Q15 9 56 9t46 32q-12-10-24 0-22-11-44 0-12-10-24 0Z"/><path d="M34 41Q37 16 56 9q19 7 22 32"/><path stroke="#749fd0" d="m18 10-4 8m81-8-4 8m-6 34-4 8M26 51l-4 8"/>'],
 '야옹':['小猫张口叫了一声',catFace+'<ellipse cx="56" cy="53" rx="5" ry="7" fill="#ed9583"/><path d="M93 26l9-4m-7 11h11M18 26l-8-4m6 11H6"/>'],
 '고양이':['一只橘色小猫',catFace+'<path d="M56 46q-2 9-10 4m10-4q2 9 10 4"/>'],
 '양':['一只卷毛绵羊','<path fill="#fffdf7" d="M18 42q-12-17 4-23 4-14 17-8 13-14 25 0 15-6 20 9 21 6 9 25-2 15-18 12-9 13-22 4-12 9-22-2-14 3-13-17Z"/><path fill="#665544" d="M31 37q-6-15 14-6 10-7 21 0 20-9 15 6l-10 4q0 20-15 20T41 41Z"/><path stroke="#fffdf7" d="M50 39v2m12-2v2m-9 8 3 2 3-2"/>'],
 '고기':['盘里的一块肉','<ellipse fill="#fffdf7" cx="56" cy="42" rx="49" ry="22"/><path fill="#f39e83" d="M19 36C19 2 66 7 80 25S85 57 70 53 19 62 19 36Z"/><ellipse cx="44" cy="29" rx="12" ry="9" fill="#ffe9c6"/><path d="m65 30 9 9m-6-2-5 6"/>'],
 '바구니':['一只带弧形提手的篮子','<path stroke-width="6" d="M27 37C27-4 85-4 85 37"/><path fill="#ffc77c" d="M15 32h82L86 64H26Z"/><path d="M24 44h64M28 54h56M41 36l3 25m12-25v25m15-25-3 25"/><rect fill="#ffe8b9" x="12" y="28" width="88" height="8" rx="4"/>'],
 '바나나':['一根弯弯的黄香蕉','<path fill="#ffe078" d="M15 42Q71 61 81 10l9-2C99 47 54 83 14 50Z"/><path d="M24 48q43 15 61-28m-6-9 12-4M11 45l6 6"/>']
}
cards['이거']=['箭头指着手边的篮子',cards['바구니'][1]+'<path d="M99 4 82 21m0-10v10h10" stroke="#c95034" stroke-width="5"/>']
cards['빵이 커요.']=['金黄的圆面包比盘子还宽','<ellipse cx="56" cy="54" rx="38" ry="14" fill="#b3d5ed"/>'+cards['빵'][1]]
cards['나무가 커요.']=['树冠比旁边的小屋还宽','<path d="M5 66H107" stroke="#829768"/><path d="M71 46H100V66H71Z" fill="#fff2be"/><path d="M67 46L86 30L105 46Z" fill="#e38a67"/><path d="M81 66V54H90V66" fill="#ac7953"/><path d="M34 66L36 30H46L49 66Z" fill="#bb8156"/><path d="M23 45C3 47 1 24 14 19Q14 5 29 9C36-1 57 2 58 13C78 9 83 37 64 39Q59 52 42 43Q32 52 23 45Z" fill="#aad48c"/><path d="M27 24Q33 12 43 14M52 32Q60 24 64 27" stroke="#6c9a51"/>']
cards['시']=['左边的窄缝中有三股气流连续通过','<path d="M9 6H40Q55 6 55 19V23H35Q27 23 22 19L9 13Z" fill="#fbc19f"/><path d="M9 66H40Q55 66 55 53V49H35Q27 49 22 53L9 59Z" fill="#fbc19f"/><path d="M25 30H65Q85 30 92 15M25 36H104M25 42H65Q85 42 92 57M84 18L92 15L93 23M97 31L104 36L97 41M84 54L92 57L93 49" stroke="#33739e"/>']
cards['빛이']=['窗边照进来的亮光，句子还没有说完',cards['빛'][1]]
cards['나비']=['一只展开橘黄翅膀的蝴蝶','<path fill="#f8bd58" d="M56 36C14-19 4 24 28 38C10 61 43 72 56 44C69 72 102 61 84 38C108 24 98-19 56 36Z"/><path d="M56 28V51M56 28L46 15M56 28L66 15M29 38L46 40M83 38L66 40" stroke-width="4"/>']
cards['토끼가 봐요.']=['一只白兔望着窗外的蝴蝶','<g transform="translate(-10 11) scale(.8)">'+cards['토끼'][1]+'</g><g transform="translate(64 1) scale(.42)">'+cards['나비'][1]+'</g>']
const gaze='<path d="M7 37Q23 13 38 37Q23 61 7 37Z" fill="#fff"/><circle fill="#285762" cx="27" cy="37" r="6"/><path stroke="#9b4b26" d="M42 37H61L56 32M61 37L56 42"/>'
for(const [sentence,noun] of [['나무를 봐요.','나무가 커요.'],['토끼를 봐요.','토끼'],['빵을 봐요.','빵'],['밭을 봐요.','밭']]){
 cards[sentence]=['视线指向'+cards[noun][0],gaze+'<g transform="translate(64 20) scale(.43)">'+cards[noun][1]+'</g>']
}
cards['밭이 커요.']=['一片菜地从坡上一直延伸到眼前，箭头标出田的宽度',cards['밭'][1]+'<path d="M6 15H76M14 8L6 15L14 22M68 8L76 15L68 22" stroke-width="4" stroke="#9b4b26"/>']
const belowKey='<g stroke="#8d5318" fill="#ffce66"><path d="M0 0H29V8H23V5H18V8H12V4H0Z"/><circle r="8"/><circle r="3" fill="#fff"/></g>'
cards['아래']=['一把黄色钥匙位于横杆下方，箭头从横杆指向钥匙','<path fill="#b7deec" d="M13 8H99V17H13Z"/><path d="M56 21V38L50 32M56 38L62 32" stroke="#9b4b26" stroke-width="4"/><g transform="translate(42 54)">'+belowKey+'</g>']
cards['밭 아래']=['坡上是菜地，顺着箭头往坡下走，能在圈里找到钥匙','<path d="M4 31H53L91 58H109V70H4Z" fill="#cde3a6"/><g transform="translate(5 1) scale(.45)">'+cards['밭'][1]+'</g><path d="M53 20L72 36L64 36M72 36V28" stroke="#9b4b26" stroke-width="3"/><ellipse cx="87" cy="53" rx="21" ry="13" stroke="#9b4b26" stroke-dasharray="4 4" fill="#fff"/><g transform="translate(80 52) scale(.58)">'+belowKey+'</g>']
// Unit 24: contrast the written units, where the air flows and what is held.
cards['디귿이']=['黑板上是一个向右开口的框，旁边有一张写名字的卡','<rect x="6" y="10" width="68" height="52" rx="6" fill="#396b62"/><path d="M57 22H23V49H57" stroke="#fff" stroke-width="5"/><rect x="60" y="30" width="46" height="36" rx="4" fill="#fff0c7"/><path d="M68 42h28m-28 9h14m7 0h7"/>']
cards['같이']=['两个小伙伴并肩看着同一本书','<circle cx="33" cy="24" r="15" fill="#f4b68e"/><circle cx="78" cy="24" r="15" fill="#f7d294"/><path d="M30 25v2m8-2v2m34-2v2m8-2v2M10 56q10-25 38-9m18 0q26-16 36 9"/><path fill="#fff7df" d="M56 44q-18-10-36-5v21q19-4 36 6 17-10 36-6V39q-18-5-36 5Zm0 0v22"/>']
const placementCard='<rect x="3" y="54" width="106" height="11" rx="4" fill="#dfa475"/><rect x="23" y="31" width="61" height="21" rx="4" fill="#ffe6b2"/><path d="M30 42h30m7 0h8"/>'
cards['놓다']=['把一张卡片放在桌面上',placementCard+'<path d="M53 4v19m-8-8 8 8 8-8" stroke-width="4"/>']
cards['놓고']=['卡片已经放下，箭头指向下一步',placementCard+'<path d="M35 18h48m-9-9 9 9-9 9" stroke-width="4"/>']
cards['좋아요']=['一把椅子旁，举起拇指表示满意','<path fill="#e9bf89" d="M13 59V15q0-6 6-6h10v30h23v20h-8V47H21v12Z"/><path fill="#ffd4a1" d="M63 36q13-5 17-20 9 0 6 15h11q8 0 5 7l-5 15H63Z"/><path fill="#b2dcd7" d="M55 33h10v23H55Z"/>']
cards['놓는']=['相框里的动作：一张卡片正向桌面落下','<rect x="4" y="3" width="104" height="66" rx="6" fill="#fff2d3"/><path d="M11 57h90M25 21l7 7m-8-1 8 1-1-8m51 2-7 7m1-8-1 8 8-1"/><path fill="#a8d9d2" d="M31 35l44-10 5 17-44 10Z"/>']
const priceTag='<path d="M6 22Q2 1 33 9L73 7Q94 7 99 18" stroke="#88724f"/><path fill="#ffdf9c" d="M8 16H71L101 36Q105 39 101 43L71 62H8Z"/><circle cx="86" cy="39" r="4" fill="#fffefa"/><path d="M18 29h44m-42 9h30" stroke="#b07445"/><path d="M36 54V43m5 11V43m8 11V43m4 11V43m9 11V43"/>'
cards['값']=['一张有条码的橙色价签，绳子从小孔穿过',priceTag]
cards['값이']=['放大镜圈出价签上的价钱，把它当作要谈的主角','<g transform="translate(24 12) scale(.84)">'+priceTag+'</g><circle cx="45" cy="30" r="20" fill="#d4f1fb" fill-opacity=".48"/><path d="M31 46 13 64" stroke-width="7"/><path d="M33 28h22" stroke="#b07445" stroke-width="4"/>']
cards['넓다']=['门的两侧相距很远，横向的双箭头表示宽度','<path d="M7 63V6H105V63M2 63h108" stroke-width="4"/><path fill="#f6cc93" d="M9 8 23 16V59L9 62ZM103 8 89 16V59L103 62Z"/><path d="M33 36h46m-8-8 8 8-8 8M41 28l-8 8 8 8" stroke="#ae5d44" stroke-width="4"/>']
const chicken='<path d="M58 50v13h-8m22-13v13h-8" stroke="#aa713e" stroke-width="3"/><path fill="#e98365" d="M34 21C21 4 40 5 39 11Q49-5 51 12C62 7 63 22 50 23Z"/><path fill="#ffcf75" d="M35 23 17 30 34 35"/><path fill="#fffef7" d="M30 30C30 11 54 10 56 30Q74 40 89 20Q94 31 85 40Q81 58 56 58Q28 58 30 30Z"/><path d="M40 25v1" stroke-width="4"/><path d="M50 41Q61 59 74 39Q58 44 50 41Z" fill="#fed097"/>'
cards['닭']=['一只有红鸡冠、尖嘴朝左的鸡',chicken]
cards['많다']=['七个橙子堆满篮子，几乎要滚出来','<g fill="#f5ad49">'+[[56,15],[43,26],[69,26],[27,37],[47,37],[67,37],[87,37]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="10"/>').join('')+'</g><path d="M46 12Q31-3 55 8Z" fill="#7fa768"/><path d="M11 40H101L88 65H24Z" fill="#ffdc9a"/><path d="M20 49h72M26 57h60M37 40l5 25m33-25-5 25M56 40v25"/>']
cards['닭 앞에']=['鸡面朝左，白兔坐在它前面。箭头从鸡指向白兔','<g transform="translate(49 21) scale(.68)">'+chicken+'</g><g transform="translate(0 25) scale(.57)">'+cards['토끼'][1]+'</g><path stroke="#ae5d44" stroke-width="4" d="M80 15H31m8-8-8 8 8 8"/>']

// Unit 26: the object or decision behind each reading, not its transcription.
cards['국밥']=['陶碗里盛着汤和一勺米饭，热气向上飘起','<path d="M13 32Q15 57 38 60h26Q87 55 89 32Z" fill="#cf6e48"/><ellipse cx="51" cy="32" rx="38" ry="12" fill="#ffd589"/><path d="M34 35q-1-10 7-10 3-7 9-3 6-7 12 1 9-2 10 10-16 9-38 2Z" fill="#fffdf2"/><path d="M28 28l-6 3m53 2 5-2M42 14q-6-4-1-10M57 13q5-3 0-9M77 26l25-20"/>']
cards['신다']=['脚正往一只鞋里伸，箭头指向鞋口','<path d="M16 33q2 8 24 7l10-9 16 11 26 7q8 1 7 10H13Z" fill="#98bedc"/><path d="M13 58h86v6H13Z" fill="#fffcf2"/><path d="M18 6h17v10l15 4q6 2 4 9H19Z" fill="#f8ce96"/><path d="M69 9v22m-6-7 6 7 6-7M58 37l-6 6m14-2-6 6"/>']
cards['결심']=['摊开的读书计划旁边，第一天空格打上勾','<rect x="16" y="10" width="80" height="53" rx="5" fill="#fff4df"/><path d="M16 23h80M34 5v11M77 5v11"/><rect x="25" y="32" width="15" height="15" rx="2" fill="#ffcd7f"/><path d="m29 38 5 5 12-15M55 33h29M55 41h21M25 55h59"/>']
cards['갈 곳']=['地图上从起点弯向尚未抵达的地点标记','<path d="M9 19 38 9l32 10L103 8v45L70 63 38 53 9 64Z" fill="#f3e6c5"/><path d="M38 9v44M70 19v44" opacity=".45"/><path d="M22 48q7-25 25-14t33 3" stroke-dasharray="4 6"/><circle cx="22" cy="48" r="5" fill="#94c8e3"/><path d="M82 39Q57 12 82 7q25 5 0 32Z" fill="#f29070"/><circle cx="82" cy="19" r="4" fill="#fff"/>']
// Each scene is a cue to meaning, not a transcription of a spelling answer.
cards['국물']=['舀起一勺金黄的汤汁，正滴回盛汤的碗里','<path d="M11 42Q14 65 49 66T90 42" fill="#9ecdea"/><ellipse cx="50" cy="42" rx="39" ry="11" fill="#fdd484"/><path d="M18 39q12 9 19 1M61 46q6-6 17-3M47 31q-6 6 0 9a5 5 0 0 0 4-7l-3-5Z" fill="#eba144"/><path d="m66 16 35-12q7-2 5 4L68 23Q47 34 27 21" fill="#b0c9d4"/><ellipse cx="47" cy="18" rx="21" ry="7" fill="#fdd484"/>']
cards['종로']=['一座悬钟下方有指向右边的路牌','<path d="M48 64V30h14v34" fill="#b5cacf"/><path d="M10 37h75V32l18 14-18 14v-5H10Z" fill="#90c9ec"/><path d="M36 12Q55 2 74 12l3 14 5 5H28l5-5Z" fill="#f4c977"/><path d="M39 21h32M51 7V4h8v3M26 46h45m-5-5 6 5-6 5M38 64h34"/>']
cards['독립']=['独立主题的展览牌上，一只小鸟离开巢穴向天空飞去','<rect x="9" y="7" width="94" height="57" rx="6" fill="#ecf6fd"/><path d="M15 44q18 6 36 0-3 15-18 13-14 0-18-13Z" fill="#d7a472"/><path d="M20 40l18 6m-12-7 15 6m6-6-13 6" stroke="#8c552b"/><path d="M46 29q10 5 20-1-9-11-14-11 13-5 24 8 9-8 13 0l6 3-7 2Q66 49 46 29Z" fill="#f2b88d"/><path d="M83 25h1M34 34l5-6m0 5v-5h-6"/>']
cards['신라']=['玻璃展柜里陈列着一顶树枝形的新罗金冠','<path d="M13 61h86v5H13Z" fill="#a5c9df"/><path d="M17 60V13q0-8 8-8h62q8 0 8 8v47" stroke="#7dabc8"/><path d="M31 46h50v10H31Z" fill="#fac961"/><path d="M36 44V22m-7 6 7 7 7-7m13 15V12M45 19l11 10 11-10M45 30l11 10 11-10m9 14V22m-7 6 7 7 7-7" stroke="#9a6217" stroke-width="4"/><path d="M39 51h2m13 0h4m13 0h2"/>']
cards['생산량']=['工厂旁有一张柱状图，记下三组产品的产量','<path d="M6 60V12h9v21l15-9v9l15-9v36Z" fill="#c5ddea"/><path d="M16 44h6v8h-6zm14 0h6v8h-6Z" fill="#fff5dd"/><rect x="50" y="8" width="56" height="52" rx="4" fill="#fff2dd"/><path d="M58 51V40h9v11zm16 0V19h9v32zm16 0V30h9v21Z" fill="#f3ad70"/><path d="M55 51h47M6 61h100"/>']
// Unit 28: the drawing identifies the meaning without disclosing letters.
cards['꽃잎']=['花瓣落在了树枝下，花心旁留下一个小缺口','<path d="M7 63Q47 59 41 26M42 46Q23 30 11 42Q21 55 42 46" fill="#98d3bf"/><path d="M42 22C17-2 68-2 51 23C76 5 81 40 51 30C37 55 17 45 37 30C6 33 18 4 42 22Z" fill="#f6b2bd"/><circle cx="45" cy="26" r="7" fill="#ffd67f"/><path d="M69 41Q78 40 81 48" stroke-dasharray="2 4"/><path d="M71 59C84 43 107 47 100 58S81 65 71 59Z" fill="#f6b2bd"/>']
cards['나뭇가지']=['一根棕色的树枝在中间分岔，枝头长着三片叶子','<path d="M8 58L47 38L54 12L59 11L55 33L91 24L93 28L67 38L83 49L81 53L58 42L13 66Z" fill="#d09b68"/><path d="M56 13Q35 18 29 4Q43 2 56 13ZM91 26Q89 10 107 7Q107 20 91 26ZM82 51Q101 43 104 63Q86 63 82 51Z" fill="#9ad4ac"/><path d="M17 58L29 52M47 42L51 40"/>']
cards['숫자']=['一张写有数字 7 的号码牌，旁边小盒里放了三个球','<rect x="8" y="8" width="41" height="55" rx="7" fill="#fff2cc"/><path d="M19 24H38L25 49" stroke="#b56739" stroke-width="5"/><path d="M55 26H101L107 43L99 59H61L54 43Z" fill="#acd5eb"/><circle cx="79" cy="25" r="10" fill="#f7c561"/><circle cx="67" cy="35" r="10" fill="#e79e95"/><circle cx="91" cy="35" r="10" fill="#d9b7ec"/><path d="M54 43H107L99 59H61Z" fill="#acd5eb"/>']
cards['의사']=['诊室里一位穿白大褂的医生，肩上搭着听诊器','<path d="M20 67L23 50Q30 37 55 37Q83 38 89 49L94 67Z" fill="#fff"/><path d="M42 40L55 63L69 40Z" fill="#91c8e7"/><circle cx="55" cy="23" r="18" fill="#ffdabe"/><path d="M36 21Q34-1 57 4Q79 3 73 23L63 15Q53 22 36 21" fill="#9c7457"/><path d="M48 25H49M62 25H63M52 32Q55 35 58 32M34 42Q22 66 47 55L45 45M76 43V55"/><circle cx="76" cy="58" r="5" fill="#76b4d7"/>']
cards['게']=['水箱里一只螃蟹举起两只钳子，旁边冒出气泡','<path d="M4 6V63H108V6" fill="#ddf6fa"/><path d="M22 39Q48 57 88 39M36 47L19 50L15 57M36 51L27 56L25 61M76 47L93 50L97 57M76 51L85 56L87 61M37 34L25 30M75 34L87 30"/><path d="M26 33Q8 35 14 13L23 24L28 12Q41 24 26 33ZM86 33Q103 35 98 13L89 24L84 12Q71 24 86 33Z" fill="#fa9877"/><ellipse cx="56" cy="41" rx="24" ry="15" fill="#ffa58a"/><path d="M46 38H48M64 38H66M51 45Q56 50 61 45"/><circle cx="50" cy="14" r="4" fill="#fff"/><circle cx="64" cy="8" r="2" fill="#fff"/>']
// Unit 29 uses spaces, name tags, a word pair, and a gaze. The last
// lesson deliberately revisits the original illustration for 같이.
cards['띄어쓰기']=['横线上有三组字块，两处空格各用一个凹形记号指出','<path d="M6 50H106"/><g fill="#9dd6e0"><rect x="6" y="18" width="13" height="21" rx="3"/><rect x="21" y="18" width="13" height="21" rx="3"/></g><g fill="#ffd087"><rect x="46" y="18" width="13" height="21" rx="3"/><rect x="61" y="18" width="13" height="21" rx="3"/></g><rect x="87" y="18" width="19" height="21" rx="3" fill="#ecadba"/><path d="M36 55V60H44V55M76 55V60H85V55"/>']
cards['김민수 씨']=['挂绳下的姓名牌，姓名和称呼之间留着空白','<path d="M37 4L52 20H61L76 4" stroke="#5289ab" stroke-width="6"/><rect x="9" y="18" width="94" height="48" rx="6" fill="#fef7dc"/><path d="M49 24H63"/><circle cx="27" cy="37" r="7" fill="#ffc590"/><path d="M16 56Q17 46 27 46T38 56Z" fill="#a2cdde"/><path d="M48 39H74M84 39H91M48 49H70" stroke-width="4"/>']
cards['여자']=['同一位女性独自站在左边，右边是她与另一人并肩的照片','<rect x="5" y="9" width="35" height="52" rx="3" fill="#fff1c8"/><rect x="47" y="9" width="60" height="52" rx="3" fill="#deefff"/><circle cx="23" cy="28" r="9" fill="#ffca98"/><circle cx="91" cy="28" r="9" fill="#ffca98"/><circle cx="64" cy="28" r="9" fill="#efbe95"/><path d="M11 54Q11 39 23 39Q35 39 35 54ZM79 54Q79 39 91 39Q103 39 103 54Z" fill="#ab95d6"/><path d="M52 54Q52 39 64 39Q76 39 76 54Z" fill="#8ecab8"/>']
cards['봐요']=['一只眼睛正看向右边的星星','<path d="M5 36Q32-1 60 36Q33 73 5 36Z" fill="#fff"/><circle cx="39" cy="36" r="13" fill="#81bddb"/><circle cx="44" cy="36" r="5" fill="#3b536f"/><path d="M67 36H73" stroke-dasharray="2 2"/><path d="M91 16L96 29L109 30L99 39L102 52L91 45L80 52L83 39L73 30L86 29Z" fill="#ffd66a"/>']
// Unit 30. No card is mounted on the blind practice screen.
cards['불']=['蜡烛的烛芯上有一簇橙黄的火焰','<path d="M43 43h26v24H43Z" fill="#fff1c6"/><path d="M56 49V37"/><path d="M55 4q0 9-10 17C30 39 58 49 68 34Q76 21 55 4Z" fill="#f7964c"/><path d="M55 23q-16 17 1 17Q68 37 55 23Z" fill="#fff092"/>']
cards['벌']=['花边飞着一只蜜蜂，身上有两条深色花纹','<ellipse cx="44" cy="20" rx="18" ry="11" fill="#d5eff5" transform="rotate(32 44 20)"/><ellipse cx="66" cy="18" rx="15" ry="9" fill="#d5eff5" transform="rotate(-33 66 18)"/><ellipse cx="56" cy="40" rx="27" ry="16" fill="#fcca55"/><path d="M44 26q-7 13 0 28m13-29q-7 15 0 30" stroke-width="6"/><circle cx="71" cy="38" r="2"/><path d="M26 41H11m15-7h-9"/><g fill="#f39e9e"><circle cx="97" cy="54" r="6"/><circle cx="91" cy="61" r="6"/><circle cx="103" cy="61" r="6"/></g><circle cx="97" cy="60" r="4" fill="#ffdc77"/>']
cards['문이']=['门上方的小箭头指明说话人正在谈哪件物品','<path d="M32 68V20h48v48M28 68h56" stroke-width="4"/><path d="M38 67V25h37v42Z" fill="#f7bd6e"/><circle cx="67" cy="48" r="3" fill="#fffdf7"/><path d="M56 3v11l-6-6m6 6 6-6" stroke="#9b4b26" stroke-width="3"/>']
cards['물이에요?']=['水杯旁边的箭头往上抬，表示在向对方确认','<path d="M14 12h45l-5 50H19Z" fill="#e7f4fb"/><path d="M17 34q8-4 20 0t19 0l-3 26H21Z" fill="#80cae8"/><path d="M67 52Q87 49 97 16m-13 8 13-8 4 15" stroke="#b45232" stroke-width="4"/>']
cards['물이에요.']=['水杯旁边的箭头落下，表示在告诉对方这是什么','<path d="M14 12h45l-5 50H19Z" fill="#e7f4fb"/><path d="M17 34q8-4 20 0t19 0l-3 26H21Z" fill="#80cae8"/><path d="M67 16Q87 19 97 52m-13-8 13 8 4-15" stroke="#b45232" stroke-width="4"/>']
cards['나무가 바지를 봐요.']=['童话里的大树睁着眼睛，望向晾在绳子上的裤子','<path d="M5 64H107M64 11H106M68 9V62M104 9V62"/><path fill="#b08a63" d="M23 38H37V64H23Z"/><path fill="#b7ddba" d="M12 42C0 40 4 20 14 19C11 1 44 1 45 17C63 14 63 44 44 42Z"/><ellipse cx="29" cy="26" rx="6" ry="8" fill="white"/><ellipse cx="43" cy="26" rx="6" ry="8" fill="white"/><path stroke-width="4" d="M32 27h.2M46 27h.2"/><path d="M51 26H75" stroke-dasharray="3 5"/><path fill="#9ec7e6" d="M76 11H96L99 49H89L86 29L83 49H73Z"/><path d="M76 17H96"/>']
cards['나무가 바지를 봐요?']=cards['나무가 바지를 봐요.']
cards['꽃이 커요.']=['一朵比旁边花盆还宽的大花，旁边有一朵小花作比较','<path fill="#eeb485" d="M23 53H52L48 68H27ZM72 53H96L92 68H76Z"/><path d="M38 39V53M84 40V53"/><path fill="#f7bdc7" d="M21 24C-3 6 39 0 38 16C50 -5 77 13 55 24C82 27 57 56 44 36C40 61 10 43 26 34C3 45 3 18 21 24Z"/><circle fill="#ffc551" cx="38" cy="26" r="9"/><path fill="#f7bdc7" d="M80 34C74 22 92 22 88 34C102 33 92 48 84 39C75 48 67 33 80 34Z"/><circle fill="#ffc551" cx="84" cy="35" r="3"/>']
function studyMap(l,n){
 const diagram=studyMaps[l.lessonId]?.[n]
 if(!diagram)return ''
 const [kind,caption,...rows]=diagram
 const chain=(l.lessonId==='nasalize-double'&&(n===3||n===4))||
   (l.lessonId==='n-insertion'&&(n===4||n===6))?' data-chain':''
 const body=rows.map(([a,b,c])=>kind==='flow'?
   '<div class="map-line"><span>'+a+'</span><b>'+mark(b)+'</b>'+icon('arrow')+'<b>'+mark(c)+'</b></div>':
   '<div class="map-tag"><b>'+mark(a)+'</b><span>'+mark(b)+'</span><em>'+mark(c)+'</em></div>').join('')
 return '<figure class="study-map map-'+kind+'"><figcaption>'+caption+'</figcaption><div'+chain+'>'+body+'</div></figure>'
}
function picture(word){return pictureCard(cards[word])}
function pictureCard(card){
 if(!card)return ''
 const [alt,art]=card
 return '<svg role="img" aria-label="'+alt+'" viewBox="0 0 112 72" width="112" height="72" fill="none" stroke="#244d44" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><title>'+alt+'</title>'+art+'</svg>'
}
function renderLesson(i,step){
  const l=course[i],n=l.steps.length
  current={i,step}
  if(step>n){quiz(i,step-n-1,'learn',step);return}
  const compare=step===n,[word,title,body,gloss]=compare?[l.word,'和日语对照',l.compare]:l.steps[step]
  const meaning=word===l.word?l.meaning:gloss
  const caption=meaning||'练习音 · 不用记词义'
  display(frame(i,step,`<article class="card pad lesson-page">
  <div class="model"><p class="eyebrow">${compare?(japanese?'日韩对照':'中文回顾'):step===0?(word===l.word?'先听示范':'先听一遍'):'拆开来看'}</p>
  <div class="board">${compare?'':picture(word)}<div class="big">${ko(word)}</div>
  ${compare&&japanese?'<span lang="ja">'+l.ja+'</span>':'<strong>'+caption+'</strong>'}
  ${!compare&&step?'<div class="pieces">'+writingUnits(word).map(x=>ko(parts(x).split('').join(' + '))).join('　')+'</div>':''}
  <div class="listen">${audio(word)}${audio(word,true)}</div></div></div>
  <div class="explanation"><h2>${compare&&!japanese?'自己读一遍':title}</h2><p class="prose">${compare&&!japanese?'还记得这节课学了什么吗？'+mark(l.goal):mark(body)}</p>${compare?toggle():starterContrast(i,step)+(i===1&&step===2?'':studyMap(l,step+1))}
  ${!compare&&typingModels[i+1]?'<p>'+link('typing/'+(i+1),'跟打 · 第 '+(i+1)+' 课','text')+'</p>':''}
  ${compare?recapGuide(i):''}
  ${!step?'<p class="tip">本课目标　'+mark(l.goal)+'</p>':''}
  </div></article>${compare?lessonSlot(i+1,'review'):''}<div class="line actions">${step?button('prev',icon('left')+' 上一步','back'):link('home','返回课表','text')}
  ${button('next',(compare?'开始练习':step===n-1?(japanese?'回顾与对照':'回顾一下'):'下一步')+icon('arrow'),'primary')}</div>`))
}
function spellingPad(i,format){
  const symbols={' ':'空格 ␣',',':'逗号 ,','.':'句号 .','?':'问号 ?'}
  const formatHelp={
    spacing:'这题检查字母和空格，不用输入标点。',
    punctuation:'这题检查字母、空格和标点。',
    date:'这题检查字母、空格、标点和数字。'
  }
  const help=format?formatHelp[format]+' ␣ 表示空格。点错了可以退格。'
   :'字母可以重复用，不用输入空格和标点。'
  const pads=keys=>'<div class="keys">'+[...keys].map(k=>button('key',symbols[k]||ko(k),'','data-key="'+k+'"')).join('')+'</div>'
  return `<p>每格先选开头，再选元音。${i>=8?'有收音时，最后再选收音。':''}开头不发音时也要写 ㅇ。${help}</p>
   <div class="answer"><div id="input" lang="ko" aria-live="polite"></div>${button('undo','退格','back')}</div>
   ${format?pads(layoutKeys[format]):''}${pads(letters(i))}${button('submit','检查拼写','primary')}`
}
// Unit 1 only uses two-letter blocks. Keep the same flat spelling for grading
// and backups, with an editable cursor for replacing one letter in place.
const starterCues={
 'ㅇ':'这一格直接读元音。用圆圈占住开头。','ㄴ':'用舌尖发 n 的音，找像直角的字母。',
 'ㅁ':'先合上双唇，发 m 的音。选小方框。','ㅏ':'张嘴读，找带一小横的竖线。',
 'ㅣ':'嘴角向两边展开，选一条竖线。','ㅗ':'双唇拢圆。选短竖朝上的元音。',
 'ㅜ':'嘴再收小一点。选短竖朝下的元音。'
}
function starterPad(i,answer){
 current.size=answer.length*2
 current.guided=current.q===2
 current.cursor=0
 const row=(name,chars)=>'<div class="keys"><small>'+name+'</small>'+[...letters(i)].filter(x=>chars.includes(x)).map(k=>
   button('key',ko(k),'','data-key="'+k+'"')).join('')+'</div>'
 return `<div class="builder">
  ${current.guided?'<div class="listen">'+button('listen-task',icon('sound')+' 听一遍','slow')+button('listen-task','慢速','slow','data-slow="1"')+'</div>':''}
  <div id="blocks" aria-live="polite"></div>
  <div class="line"><strong id="cue"></strong>${button('hint','给点提示','back')}</div>
  <div id="clue" role="status"></div>
  ${row('开头',initials)}${row('元音',vowels)}
  <div class="line">${button('undo','退格','back')}${button('submit','检查拼写','primary')}</div></div>`
}
function refreshBlocks(){
 const {cursor,size}=current
 const full=typed.length===size
 $('#blocks').innerHTML=Array.from({length:size/2},(_,j)=>{
  const offset=j*2,a=typed[offset],b=typed[offset+1]
  const glyph=b?joinBlock(a,b):a||'·'
  const cells=[0,1].map(k=>{
   const n=offset+k
   return button('edit',ko(typed[n]||'＿'),'','data-pos="'+n+'" aria-label="第 '+(j+1)+' 格的'+(k?'元音':'开头')+' '+(typed[n]||'未填')+'" aria-pressed="'+(n===cursor)+'"'+(n>typed.length?' disabled':''))
  }).join('')
  return '<div class="block'+(Math.floor(cursor/2)===j?' active':'')+'"><b>'+ko(glyph)+'</b><div>'+cells+'</div></div>'
 }).join('')
 $('#cue').textContent=cursor===size?'拼好了，点字母可以改':'第 '+(Math.floor(cursor/2)+1)+' 格 · 选'+(cursor%2?'元音':'开头')
 $('#clue').textContent=''
 $('[data-act=hint]').hidden=!current.guided||cursor===size
 $('[data-act=undo]').disabled=!typed
 $('[data-act=submit]').disabled=!full
 for(const key of document.querySelectorAll('.builder [data-key]')){
   key.disabled=cursor===size||vowels.includes(key.dataset.key)!==Boolean(cursor%2)
 }
}
function editBlock(act,k,pos){
 const {cursor,size}=current
 if(act==='edit')current.cursor=pos
 else if(act==='undo'){
   current.cursor=Math.max(0,typed.length-1)
   typed=typed.slice(0,-1)
 }else{
   if(cursor>=size||vowels.includes(k)!==Boolean(cursor%2))return
   const replacing=cursor<typed.length
   typed=typed.slice(0,cursor)+k+typed.slice(cursor+1)
   current.cursor=replacing?typed.length:cursor+1
 }
 $('#feedback').className=''
 $('#feedback').innerHTML=''
 refreshBlocks()
}
function starterContrast(i,step){
 const pairs=[
  [['아','张嘴'],['이','嘴角展开']],
  [['오','短竖朝上'],['우','短竖朝下']],
  [['아','开头无声'],['나','舌尖轻碰']],
  [['누','舌尖轻碰'],['무','双唇合上']]
 ][i]
 if(!pairs)return ''
 const split=i!==2&&step===course[i].steps.length-1
 if(!split&&(step<1||(i<2&&step<2)))return ''
 const examples=split?[...course[i].word].map((w,j)=>[w,'第 '+(j+1)+' 格']):pairs
 return '<div class="contrast" role="group" aria-label="逐个听">'+examples.map(([word,cue])=>
  button('play',icon('sound')+ko(word)+'<small>'+cue+'</small>','','data-word="'+word+'"')).join('')+'</div>'
}

function quiz(i,q,mode,step=0){
  current={i,q,mode,step}
  typed='';solved=false;missed=false
  const recapAttrs='aria-controls="lesson-recap" aria-expanded="false"'+(mode==='learn'?'':' hidden')
  const item=question(i,q),opts=item.choices?.slice()
  current.format=item.format
  if(opts)for(let k=opts.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[opts[k],opts[j]]=[opts[j],opts[k]]}
  const native=!opts&&imeLessons.has(course[i].lessonId)
  const pad=opts?'':i<4?starterPad(i,item.answer):spellingPad(i,item.format)
  const choices=opts?opts.map(([a])=>button('choose',mark(a),'choice','data-index="'+item.choices.findIndex(x=>x[0]===a)+'"')).join(''):
   native?imeEntry(item.format,pad):pad
  const body=`<article class="card pad"><p class="eyebrow">${mode==='learn'?'随课练习 '+(q+1)+' / 3':mode==='due'?'间隔复习 · 第 '+(q-2)+' 轮':mode==='extra'?'独立练习 · 新题':'错题重练'}</p>
   <h2 id="quiz-prompt" tabindex="-1">${mark(item.prompt)}</h2><div class="choices">${choices}</div><div role="status" id="feedback"></div></article>
   <div class="line actions">${mode==='learn'?button('prev',icon('left')+' 上一步','back'):link('review','返回复习','text')}
   ${button('recap','重看讲解','back',recapAttrs)}${button('advance',(mode!=='learn'?'返回复习':q===2?'完成本课':'下一题')+icon('arrow'),'primary','hidden')}</div>
   <section id="lesson-recap" class="card pad" aria-labelledby="recap-title" hidden></section>`
  display(mode==='learn'?frame(i,step,body):'<section class="narrow">'+body+'</section>')
  if(current.size)refreshBlocks()
  if(native)bindImeEntry()
}
// Only the three in-lesson prompts have authored, one-based review anchors.
// Keep the original controls mounted: replacing them shuffles choices and loses work.
function recapStep(l,n){
  const [word,,body,gloss]=l.steps[n-1]
  const meaning=word===l.word?l.meaning:gloss||'练习音 · 不用记词义'
  return `<div class="board">${picture(word)}<div class="pieces">${ko(word)} · ${mark(meaning)}</div>
    ${writingUnits(word).map(x=>ko(parts(x).split('').join(' + '))).join('　')}
    <div class="listen">${audio(word)}${audio(word,true)}</div></div>
    <p class="prose">${mark(body)}</p>${studyMap(l,n)}`
}
function wrongStep(i,q,index){
  // data-index follows question().choices, where 0 is correct and 1/2 are distractors.
  return wrongStepByChoice[course[i].lessonId]?.[q]?.[index-1]??guides[i].back[q]
}
function showRecap(i,q,focus=true){
  const l=course[i],base=guides[i].back[q],n=current.wrongStep??base
  const label=k=>'第 '+k+' 步 · '+mark(l.steps[k-1][1])
  const panel=$('#lesson-recap'),control=$('[data-act="recap"]')
  stopSound()
  // Reviews can combine several skills. Let the reader choose a step
  // instead of guessing an anchor or navigating away from their attempt.
  const general=n!==base?'<details class="unit"><summary>本题通用讲解：'+label(base)+icon('next')+'</summary>'+recapStep(l,base)+'</details>':''
  const body=n?recapStep(l,n)+general:l.steps.map((_,j)=>
    '<details class="unit" name="recap-step"><summary>'+label(j+1)+icon('next')+'</summary>'+recapStep(l,j+1)+'</details>').join('')
  panel.innerHTML=`<h3 id="recap-title" tabindex="-1">${n?label(n):'第 '+num(i+1)+' 课 · 选一步回看'}</h3>
    ${body}${button('resume','返回本题','back')}`
  panel.hidden=false
  control.ariaExpanded='true'
  control.textContent='收起讲解'
  if(focus)$('#recap-title').focus()
}
function closeRecap(resume){
  const control=$('[data-act="recap"]')
  stopSound()
  $('#lesson-recap').hidden=true
  control.ariaExpanded='false'
  control.textContent='重看讲解'
  if(resume)$('#quiz-prompt').focus()
}
// Keep each spelling equation together when a long answer wraps on a phone.
function markFeedback(text){
 return text.split(/([ㄱ-ㅣ](?: \+ [ㄱ-ㅣ]){1,2} → [가-힣])/g)
   .map((part,i)=>i%2?'<span class="assembly" lang="ko">'+part+'</span>':mark(part)).join('')
}
function grade(b,ime){
  const {i,q,mode}=current,item=question(i,q),id=i+':'+q
  if(!item.choices&&!typed&&!ime){$('#feedback').className='bad';$('#feedback').textContent='先选字母，拼好后再检查。';return}
  const choice=item.choices?.[+b.dataset.index]
  const note=choice?'':ime?imeWritingError(item,ime):writingError(item,typed)
  const right=choice?choice[0]===item.answer:!note
  let feedback=choice?.[1]||item.hint||'记不清时，可以点下方的“重看讲解”。'
  let position=''
  if(!right){
    if(!choice){
      if(current.size){
        const expected=spell(item.answer)
        const at=[...expected].findIndex((k,n)=>k!==typed[n])
        current.cursor=at
        refreshBlocks()
        feedback='再看看第 '+(Math.floor(at/2)+1)+' 格的'+(at%2?'元音':'开头')+'。'+starterCues[expected[at]]
      }else position='<span data-position>'+note+'</span>'
    }else{
      if(i<4)feedback=feedback.replace(/可以再看第 \d+ 步。$/,'')
      b.classList.add('wrong')
      current.wrongStep=wrongStep(i,q,+b.dataset.index)
      if($('[data-act="recap"]').ariaExpanded==='true')showRecap(i,q,false)
    }
    missed=true
    if(!state.mistakes.includes(id))state.mistakes.push(id)
    if(mode==='due')recordReview(state,i,false,Date.now())
    if(mode==='extra')recordExtra(state,i,q,false,Date.now())
    $('[data-act="recap"]').hidden=false
  }else{
    solved=true
    if($('[data-act="recap"]').ariaExpanded==='true')closeRecap(false)
    if(mode==='due'&&!missed)recordReview(state,i,true,Date.now())
    if(mode==='extra'&&!missed)recordExtra(state,i,q,true,Date.now())
    if(mode==='mistake'&&!missed)state.mistakes=state.mistakes.filter(v=>v!==id)
    if(choice)b.classList.add('right')
    if(current.size){
      current.cursor=current.size
      refreshBlocks()
      $('.builder').classList.add('complete')
      $('#cue').textContent='你拼出了 '+item.answer
      $('#clue').textContent=''
    }
    document.querySelectorAll('.choices button:not([data-act="listen-task"])').forEach(x=>x.disabled=true)
    $('[data-act="advance"]').hidden=false
    $('[data-act="recap"]').hidden=true
    feedback=item.why+(missed?' 这题已留在错题本，稍后再独立完成一次。':'')
    if(state.records[i]?.repair===q){
      correctReview(state,i,q)
      const next=nextExtra(state,i)
      if(next>=0){
        current.extra=next
        $('[data-act="advance"]').textContent='独立做一道新题'
        feedback+=' 原题改对了。独立答对一道新题后，明天再从第一轮开始。'
      }else feedback+=' 原题改对了，暂时没有新题。你可以继续上课，这次不计独立通过。'
    }else if(mode==='extra'&&!missed)feedback+=' 独立练习通过，明天开始第一轮复习。'
  }
  save();header(mode==='learn'?'home':'review')
  const box=$('#feedback')
  box.className=right?'good':'bad'
  box.innerHTML='<strong>'+(right?'答对了':'再试一次')+'</strong><p>'+position+markFeedback(feedback)+'</p>'+(!choice&&right?audio(item.answer):'')
}
function completed(i){
 finish(state,i,Date.now());save();header('home')
 display(`<section class="narrow card pad"><p class="eyebrow">第 ${num(i+1)} 课 · 已完成</p><h1>${ko(course[i].word)} · ${course[i].meaning}</h1>
 <p>试着不看屏幕，把刚学的内容说一遍。</p><p class="tip">${dates(state.records[i])}　·　复习进度 ${state.records[i].round} / 3</p>
 ${lessonSlot(i+1,'complete')}
 ${i===114?link('four','四句计时练习','text'):i===115?link('zero','四项自查','text'):''}
 ${typeof HangulV2UI!=='undefined'?link('speak/'+i,icon('sound')+' 开口跟读自查','text'):''}
 <div class="line actions">${link('home','返回课表','text')}${i+1<course.length?link('learn/'+(i+1),'下一课'+icon('arrow'),'primary'):link('review','查看复习','primary')}</div></section>`)
}
function mistakeLabel(i,q){
 // Show a useful label without fetching an entire stage merely to list it.
 if(!book||book.ready(i))return mark(question(i,q).prompt)
 const kind=q<2?'判断 '+(q+1):q===2?'拼写':q<firstExtra(i)?'复习 '+(q-2):'变式 '+(q-firstExtra(i)+1)
 return mark(course[i].title)+' · '+kind
}
function review(){
 const ready=due(state,Date.now())
 const retry=state.records.flatMap((r,i)=>r.repair===null?[i]:[])
 const row=(url,i,desc)=>link(url,'<div><small>第 '+num(i+1)+' 课</small><h3>'+desc+'</h3></div>'+icon('next'),'row')
 return `<section class="narrow"><p class="eyebrow">复习计划</p><h1>我的复习</h1><p>学完一课，隔 1 天、3 天、7 天再练。错题在这里一次答对，就会从错题本里移除。</p>
 ${link('backup','进度与备份 →','text')}
 <a class="text" href="./library/?after=${known()}">听读小馆 · 真人朗读与生活阅读 →</a>
 ${earLinks()}
 ${known()>=115?link('four','四句计时练习','text'):''}
 ${known()>=116?link('zero','四项自查','text'):''}
 ${blindPool(known()).length?link('blind',icon('sound')+' 熟词听辨 · 遮住韩文再听','text'):''}
 ${typeof HangulV2UI!=='undefined'&&known()>=2?link('gate',icon('sound')+' 入门听音选义 · 遮字即练','text'):''}
 ${typeof HangulV2UI!=='undefined'&&known()>=1?link('speak/'+(known()-1),icon('sound')+' 开口跟读自查','text'):''}
 <h2>今天到期 · ${ready.length}</h2><div class="card">${ready.map(i=>row('due/'+i,i,'第 '+(state.records[i].round+1)+' 轮回忆')).join('')||'<p class="empty">暂时没有到期的任务。'+link('home','去学习 →','text')+'</p>'}</div>
 ${retry.length?'<h2>改对之后 · 独立练习</h2><div class="card">'+retry.map(i=>{
   const q=nextExtra(state,i)
   return q<0?row('learn/'+i,i,'暂无新题 · 可回看本课，不计通过'):row('extra/'+i+'/'+q,i,'不看提示，试一道新题')
 }).join('')+'</div>':''}
 <h2>错题本 · ${state.mistakes.length}</h2><div class="card">${state.mistakes.map(k=>{const [i,q]=k.split(':').map(Number);return row('mistake/'+i+'/'+q,i,mistakeLabel(i,q))}).join('')||'<p class="empty">做错的题会收在这里，方便再练一次。</p>'}</div>
 ${known()?'<h2>复习记录</h2><div class="card">'+state.records.map((r,i)=>'<div class="row"><strong>第 '+num(i+1)+' 课</strong><small>'+dates(r)+'</small><span>'+r.round+' / 3</span></div>').join('')+'</div>':''}</section>`
}
const onsetTips={
 'ㅉ':'舌头前部先挡气，起音稍紧，放开时让气擦过窄缝，不特意送气。',
 'ㄲ':'舌头后部挡气，起音稍紧，放开一次就接元音。','ㄸ':'舌尖在上牙龈处挡气，起音稍紧，放开就接元音。',
 'ㅃ':'合上双唇，起音稍紧，放开一次就接元音。','ㅆ':'舌尖留缝让气擦过，起音稍紧，不堵住气。',
 'ㅇ':'开头的圆圈不发音。','ㄴ':'舌尖抵住上牙龈起音。','ㅁ':'轻合双唇，先哼鼻音再放开。',
 'ㄱ':'舌头后部短暂挡气，放开就接元音。','ㅂ':'双唇短暂挡气，不哼鼻音，放开就接元音。',
 'ㄷ':'舌尖在上牙龈处短暂挡气，再放开。','ㅈ':'舌头前部先挡气，再让气从窄缝擦过。',
 'ㅅ':'留一条窄缝让气擦过，不用先挡气。','ㅊ':'先挡气，放开时明显送气。',
 'ㄹ':'像“大麦”第二格那样练，舌尖轻碰上牙龈就离开。',
 'ㅋ':'舌头后部挡气，放开时送气。','ㅍ':'双唇合拢，放开时送气。',
 'ㅌ':'舌尖挡气，放开时送气。','ㅎ':'像“红茶”的开头一样，从喉部呼气接元音。'
}
function stopTip(letter,ending,sound='ㄷ',action='舌尖挡住'){
 return '底下写 '+ko(letter)+'，单独念这一格时按 ['+ko(sound)+'] 收住。'+action+'就停，'+ending+'。'
}
// A bare verb stem is not a listening model. Offer the final only in taught
// stems, then play an entire inflected form rather than an isolated block.
const hLab={
 '놓':['놓고','[노코]','放下，然后……','送气'],
 '좋':['좋아요','[조아요]','好、不错','元音前脱落'],
 '넣':['넣어요','[너어요]','放进','元音前脱落'],
 '닿':['닿소','[다쏘]','够得着（旧式）','紧音']
}
function recapGuide(i){
 const g=guides[i]
 // The earlier audio and glossary order can spell a later exercise verbatim.
 // Only the question and its explanation are cleared for that screen.
 const withCards=i>=76
 const cards=withCards?'<div class="listen">'+ko(g.listen)+audio(g.listen)+'</div><dl>'+g.glossary.map(([word,meaning])=>'<dt>'+ko(word)+'</dt><dd>'+mark(meaning)+'</dd>').join('')+'</dl>':''
 return '<details class="unit"><summary>想一想，再看答案'+icon('next')+'</summary><p class="prose">'+mark(g.check)+'</p><details class="pad"><summary>'+(withCards?'看答案和词卡':'看答案')+'</summary><p class="prose">'+mark(g.explain)+'</p>'+cards+'</details></details>'
}
// Only offer attested blocks. Play the whole example, not a bare stem
// or an invented block: 읽다 and 닭고기 do not license the same inference.
const clusterLab={
 '값':['값','[갑]','价钱','左边闭唇'],
 '앉':['앉다','[안따]','坐下','鼻音后收紧'],
 '넋':['넋','[넉]','魂','舌后挡气'],
 '없':['없다','[업따]','没有','闭唇后收紧'],
 '넓':['넓다','[널따]','宽','左边舌侧音'],
 '밟':['밟다','[밥따]','踩','例外，右边闭唇'],
 '짧':['짧다','[짤따]','短','左边舌侧音'],
 '덟':['여덟','[여덜]','八','末格只读左边'],
 '곬':['외곬','[외골]','单一方向','末格只读左边'],
 '핥':['핥다','[할따]','舔','左边舌侧音'],
 '닭':['닭','[닥]','鸡','右边舌后挡气'],
 '읽':['읽다','[익따]','读','此处右边舌后挡气'],
 '맑':['맑다','[막따]','晴朗','此处右边舌后挡气'],
 '삶':['삶','[삼]','生活','右边鼻音'],
 '젊':['젊다','[점따]','年轻','鼻音后收紧'],
 '굶':['굶다','[굼따]','挨饿','鼻音后收紧'],
 '읊':['읊다','[읍따]','吟诵','右边闭唇不放气'],
 '많':['많다','[만타]','多','鼻音后送气'],
 '않':['않다','[안타]','不……','鼻音后送气'],
 '싫':['싫다','[실타]','不喜欢','舌侧音后送气'],
 '잃':['잃다','[일타]','丢失','舌侧音后送气'],
 '뚫':['뚫는','[뚤른]','打孔的……','两拍相接都用舌侧音']
}
const clusterKeys=['double-coda-left-1','double-coda-left-2','double-coda-right','double-coda-h']
 .flatMap(id=>[...course.find(l=>l.lessonId===id).add].map(letter=>[letter,id]))
function labPage(){
 const i=Math.max(0,known()-1),available=[...letters(i)]
 // A new onset need not be taught as a final on the same day.
 const completed=new Set(course.slice(0,known()).map(l=>l.lessonId))
 const codas=[['ㄴ','n-end'],['ㅁ','m-end'],['ㅇ','ng-end'],['ㄹ','l-end'],['ㄱ','k-end'],['ㅂ','p-end'],['ㄷ','t-end'],['ㅅ','s-as-t'],['ㅈ','debt'],['ㅊ','light'],['ㅌ','field'],['ㅋ','kh-name'],['ㅍ','front'],['ㄲ','outside'],['ㅆ','ss-drill']]
 const hOpen=completed.has('h-before-s-n')
 const example=hOpen&&hLab[joinBlock(lab[0],lab[1],'ㅎ')]
 if(example)codas.push(['ㅎ','h-before-s-n'])
 else if(lab[2]==='ㅎ')lab[2]=' '
 const samples=[]
 for(const [key,id] of clusterKeys){
  const match=completed.has(id)&&clusterLab[joinBlock(lab[0],lab[1],key)]
  if(match)codas.push([key,id])
  else if(lab[2]===key)lab[2]=' '
  if(completed.has(id)){
   const block=Object.keys(clusterLab).find(c=>parts(c)[2]===key)
   samples.push(ko([...parts(block)].join(' + ')))
  }
 }
 const s=joinBlock(...lab),model=lab[2]==='ㅎ'?example:clusterLab[s]
 // In isolation the lab has seven final sounds. Keep ㅎ and clusters
 // attached to their authored words, where the next syllable matters.
 const finalSound=({'ㄲ':'ㄱ','ㅋ':'ㄱ','ㅅ':'ㄷ','ㅆ':'ㄷ','ㅈ':'ㄷ','ㅊ':'ㄷ','ㅌ':'ㄷ','ㅍ':'ㅂ'})[lab[2]]
 const readAs=model?model[0]:finalSound?joinBlock(lab[0],lab[1],finalSound):s
 const sets=[available.filter(x=>initials.includes(x)),available.filter(x=>vowels.includes(x)),[' ',...codas.filter(([,id])=>completed.has(id)).map(([letter])=>letter)]]
 return `<section class="narrow"><p class="eyebrow">拼读台</p><h1>把字母拼成一格</h1><p>${known()?'已开放前 '+known()+' 课学过的字母。':'先用第一课的三个字母试试。'} 选一个开头，再选元音。这里只练单个音节，不是每种组合都有独立词义。</p>
 ${imeExamplesFor(known()).length?link('ime','试试系统韩语输入法 · 跟打熟词','text'):''}
 <div class="card pad"><div class="board"><div class="big">${ko(s)}</div><div class="pieces">${ko(parts(s).split('').join(' + '))}</div>${model?'<p>'+ko(model[0])+' '+mark(model[1])+' · '+model[2]+' · '+model[3]+'</p>':''}<div class="listen">${audio(readAs)}${audio(readAs,true)}</div></div>
 ${hOpen?'<p class="tip">'+mark('试试 ㄴ + ㅗ、ㅈ + ㅗ、ㄴ + ㅓ 或 ㄷ + ㅏ。选中这些组合后可以加 ㅎ，听完整的词。')+'</p>':''}
 ${samples.length?'<details class="unit"><summary>拼双收音，试试这些组合</summary><p class="prose">先点开头和元音，学过的组合才会出现相应的收音键。最后一对只点一次。朗读播放整个示范词。</p><p>'+samples.join('、')+'</p></details>':''}
 ${sets.map((set,k)=>`<h3>${['开头','元音','收音'][k]}${k===2&&set.length===1?' · 学完第 9 课后开放':''}</h3><div class="keys">${set.map(x=>button('part',x===' '?'无':ko(x),'','data-slot="'+k+'" data-key="'+x+'" aria-pressed="'+(x===lab[k])+'"')).join('')}</div>`).join('')}
 <p class="tip">${onsetTips[lab[0]]||''}${'ㅘㅝㅟㅞㅚㅙㅢ'.includes(lab[1])?'一个元音同时占下方和右边，键盘上只点一次。':'ㅗㅜㅡㅛㅠ'.includes(lab[1])?'元音在开头字母下方。':'元音在开头字母右侧。'}${lab[1]==='ㅢ'&&lab[0]!=='ㅇ'?'这一格以发音的辅音开头，写 <span lang="ko">ㅢ</span>，读作 [<span lang="ko">ㅣ</span>]。':''}${({'ㄴ':'最后舌尖抵住上牙龈，鼻子里仍能哼出声。','ㅁ':'最后闭唇，鼻子里仍能哼出声。','ㅇ':'最后用舌头后部挡住口腔通道，鼻子里仍能哼出声。','ㄱ':'最后用舌头后部挡住气就停，不哼，不补元音。','ㅂ':'最后双唇合上就停，不哼，不补元音。','ㄹ':'最后舌尖贴上牙龈，让气从舌头两侧过。','ㄷ':'最后舌尖抵住上牙龈，挡住就停，不哼，不补元音。','ㅅ':stopTip('ㅅ','不再摩擦'),'ㅈ':stopTip('ㅈ','不放开摩擦'),'ㅊ':stopTip('ㅊ','不再送气'),'ㅌ':stopTip('ㅌ','不再送气，也不补元音'),'ㅋ':stopTip('ㅋ','不再送气，也不补元音','ㄱ','舌头后部挡住'),'ㅍ':stopTip('ㅍ','不再送气，也不补元音','ㅂ','双唇合上'),'ㄲ':stopTip('ㄲ','两个拐角不分开读，也不补元音','ㄱ','舌头后部挡住一次'),'ㅆ':stopTip('ㅆ','不再摩擦，也不补元音','ㄷ','舌尖挡住一次')})[lab[2]]||''}</p></div>${link('home','返回课表','text')}</section>`
}
// A recording matches the entire spelling. Never splice clips into a phrase:
// pronunciation can change between adjacent syllables.
const speechClips=new Map([['아','./audio/a.mp3'],['이','./audio/i.mp3'],['아이','./audio/ai.mp3'],['나','./audio/na.mp3'],['너','./audio/neo.mp3'],['물','./audio/mul.mp3'],['입','./audio/ip.mp3'],['시','./audio/si.mp3'],
 ['어머니','./audio/eomeoni.mp3'],['안','./audio/an.mp3'],['마음','./audio/maeum.mp3'],['몸','./audio/mom.mp3'],['여기','./audio/yeogi.mp3'],['이거','./audio/igeo.mp3'],['어디','./audio/eodi.mp3'],['이야기','./audio/iyagi.mp3'],['의자','./audio/uija.mp3']])
// The licensed word clips are familiar demonstrations, not fresh listening exams.
function practiceAudioSource(text){return speechClips.has(text)?'licensed-demo':'tts'}
// Stable filenames keep answer text out of the shell and network URLs.
// tests/audio-assets.mjs checks the full vocabulary and hash collisions.
function clipPath(text){
 if(speechClips.has(text))return speechClips.get(text)+'?v=2'
 let hash=2166136261
 for(const ch of text)hash=Math.imul(hash^ch.charCodeAt(0),16777619)
 const id=(hash>>>0).toString(16).padStart(8,'0')
 return './audio/ko/'+id[0]+'/'+id+'.mp3'
}
let currentClip=null,cancelClip=null,stopReading=null
function stopSound(){
 stopReading?.()
 cancelClip?.()
 $('#notice').textContent=persistent?'':'当前浏览器无法保存进度。'
}
function playClip(text,rate,done,{maxPlaybackMs=20000,clipSeconds=null}={}){
 stopSound()
 let timer,clip,started=false,pending=true
 function finish(ok){
  if(!pending)return
  pending=false
  clearTimeout(timer)
  cancelClip=currentClip=null
  if(!ok)clip?.pause()
  done(ok)
 }
 cancelClip=()=>finish(false)
 try{
  clip=currentClip=new Audio(clipPath(text))
  // Reject explicitly silent media; a browser cannot verify device output or hearing.
  const silent=()=>clip.muted||clip.volume===0
  if(silent())return finish(false)
  clip.onvolumechange=()=>{if(silent())finish(false)}
  clip.defaultPlaybackRate=clip.playbackRate=rate
  clip.preservesPitch=clip.webkitPreservesPitch=true
  clip.onerror=()=>finish(false)
  clip.onended=()=>finish(started&&!silent())
  clip.onplaying=()=>{
   if(!pending)return
   if(silent()||(clipSeconds&&(!Number.isFinite(clip.duration)||clip.duration<clipSeconds[0]||clip.duration>clipSeconds[1])))return finish(false)
   started=true
   clearTimeout(timer)
   timer=setTimeout(()=>finish(false),maxPlaybackMs)
  }
  timer=setTimeout(()=>finish(false),8000)
  clip.play()?.catch(()=>finish(false))
 }catch{finish(false)}
}
function speak(word,slow,control){
 playClip(word,slow?.8:1,ok=>{
  control?.classList.remove('playing')
  if(!ok)$('#notice').textContent='没能播放这段音频。请检查网络，再点一次播放。'
 })
 if(currentClip)control?.classList.add('playing')
}
function display(html,move=true){
 stopSound()
 stopReading=null
 main.innerHTML=html
 if(typeof lessonReading!=='undefined'){
  const host=main.querySelector('[data-reading]')
  if(host)stopReading=lessonReading.mount(host,stopSound)
 }
 if(move){main.focus({preventScroll:true});window.scrollTo(0,0)}
}
function route(){
 closeBackup?.()
 closeBackup=null
 const hash=location.hash,turn=++navigation
 current=null
 const active=()=>turn===navigation&&location.hash===hash
 const immutableBook=book?.addressMode==='content-addressed'
 const reloadBook=immutableBook?button('reload-stage','刷新到新版教材','text'):''
 if(book&&location.protocol==='file:'){
  const files=immutableBook?'index.html、stages 和 curriculum-assets':'index.html 和 stages'
  display('<section class="narrow card pad"><h1>请用本地服务器打开</h1>'+
   '<p>双击网页无法载入分卷的课文。请在有 '+files+' 的文件夹打开终端。装好 Python 3 后，复制下面一行并按回车：</p>'+
   '<p><code>python3 -m http.server 8000 --bind 127.0.0.1</code></p>'+
   '<p>Windows 也可以用：</p><p><code>py -3 -m http.server 8000 --bind 127.0.0.1</code></p>'+
   '<p>保持终端打开，访问 <a class="text" href="http://127.0.0.1:8000/">http://127.0.0.1:8000/</a>。不同网址的本地记录彼此独立，原记录没有改动。</p></section>')
  return
 }
 function waitFor(indices){
  const missing=indices.filter(i=>!book.ready(i))
  if(!missing.length)return false
  display('<section class="narrow card pad"><p role="status">正在打开课文…</p></section>')
  Promise.all(missing.map(book.load)).then(()=>{
   // Re-read the route and its eligibility, not a captured copy of user state.
   if(active())route()
  },()=>{
   if(!active())return
   display('<section class="narrow card pad"><h1>暂时打不开课文</h1>'+
    '<p role="alert">请检查网络后重试。若站点刚刚更新，请刷新页面。本次未改动学习进度。</p>'+
    '<div class="line actions">'+button('retry-stage',immutableBook?'重试当前版本':'重新加载','primary')+reloadBook+
    (restored?link('home','返回课表','text'):'')+'</div></section>')
  })
  return true
 }
 if(progressBridge?.committing){
  display('<section class="narrow card pad"><p role="status">正在恢复进度…</p></section>')
  progressBridge.committing.catch(()=>{if(active())route()})
  return
 }
 if(!restored&&progressBridge?.needsLoad){
  display('<section class="narrow card pad"><p role="status">正在读取本机记录…</p></section>')
  progressBridge.load().then(value=>{
   if(!active())return
   state=value;restored=true;savedProgress=null;pendingSave=false;route()
  },()=>{
   if(active())display('<section class="narrow card pad"><h1>暂时打不开本机记录</h1>'+
    '<p role="alert">请检查网络或刷新到新版教材。没有覆盖当前存档，也没有改用旧进度。</p>'+
    button('retry-stage','重新读取','primary')+reloadBook+'</section>')
  })
  return
 }
 if(!restored){
  let previous
  if(book){
   try{previous=JSON.parse(savedProgress)?.records}catch{}
   if(Array.isArray(previous)&&previous.length>course.length){
    display('<section class="narrow card pad"><h1>请刷新到新版教材</h1>'+
     '<p role="alert">你的进度已超过本页课数。请刷新后再继续，原记录没有改动。</p></section>')
    return
   }
   if(waitFor(book.restoreNeeds(savedProgress)))return
  }
  state=restore(savedProgress)
  restored=true
  // Legacy timestamps must acquire their local day once, before travel.
  // Do not write a migration or initial record until this route can open.
  pendingSave=!book||savedProgress==null||!persistent||
   state.records.some((r,i)=>r.dueDate&&!previous[i].dueDate)
 }
 const [p,a,b]=hash.slice(1).split('/'),i=Number(a),q=Number(b)
 const okay=Number.isInteger(i)&&i>=0&&i<=target()
 header(p==='backup'?'review':p==='ime'?'lab':p==='lab'||p==='path'||p==='spiral-review'?p:['blind','ear','gate','speak','review','mistake','due','extra'].includes(p)?'review':'home')
 if(book&&okay&&(p==='learn'||
    p==='mistake'&&state.mistakes.includes(i+':'+q)||
    p==='due'&&due(state,Date.now()).includes(i)||
    p==='extra'&&state.records[i]?.repair===null)&&waitFor([i]))return
 if(p==='backup'&&book){
  const flash=backupFlash
  backupFlash=''
  closeBackup=showBackup(progressBridge,(projection,message)=>{
   state=projection;restored=true;savedProgress=null;pendingSave=false
   if(location.hash==='#backup')backupFlash=message
   route()
  },flash)
  return
 }
 if(pendingSave){
  pendingSave=false
  try{
   if(!book||!persistent||localStorage.getItem(key)===savedProgress)save()
  }catch{persistent=false;save()}
 }
 savedProgress=null
 if(p==='learn'&&okay)return renderLesson(i,i===known()?state.step:b==='spell'?course[i].steps.length+3:0)
 if(p==='typing'&&Number.isInteger(i)&&typingModels[i]&&i<=known()+1)return copyWorkshop(i)
 if(p==='four'&&known()>=115)return timedWorkshop()
 if(p==='zero'&&known()>=116)return zeroWorkshop()
 if(p==='letters'&&known()>=116)return letterWorkshop()
 if(p==='ime'&&imeExamplesFor(known()).length)return imePractice()
 if(p==='lab'||p==='ime'){lab=['ㅇ','ㅏ',' '];return display(labPage())}
 if(p==='path')return display(pathPage())
 if(p==='archive')return display(archiveHome())
 if(p==='spiral-review'&&typeof HangulSpiralApp!=='undefined')return HangulSpiralApp.spiralReview(i,b,active)
 if(p==='spiral'&&typeof HangulSpiralApp!=='undefined')return Number.isInteger(i)&&a!==undefined?HangulSpiralApp.spiralLesson(i,b):HangulSpiralApp.spiralHome()
 if(p==='clinics'&&typeof HangulSpiralApp!=='undefined')return HangulSpiralApp.clinicsHome()
 if(p==='clinic'&&typeof HangulSpiralApp!=='undefined')return Number.isInteger(i)&&a!==undefined?HangulSpiralApp.clinicDetail(i):HangulSpiralApp.clinicsHome()
 if(p==='curriculum'&&typeof HangulCurriculumApp!=='undefined')return HangulCurriculumApp.curriculumHome(active)
 if(p==='stage'&&typeof HangulCurriculumApp!=='undefined')return Number.isInteger(i)&&a!==undefined?HangulCurriculumApp.stagePage(i,active):HangulCurriculumApp.curriculumHome(active)
 if(p==='lesson'&&typeof HangulCurriculumApp!=='undefined')return Number.isInteger(i)&&a!==undefined?HangulCurriculumApp.lessonPage(i,active,b):HangulCurriculumApp.curriculumHome(active)
 if(p==='ear')return Number.isInteger(i)&&earPractice[i]&&known()>=i?blindPractice(i):display(review())
 if(p==='blind')return blindPool(known()).length?blindPractice():display(review())
 if(p==='gate'&&typeof HangulV2UI!=='undefined'&&known()>=2)return gatePractice()
 if(p==='speak'&&typeof HangulV2UI!=='undefined'&&Number.isInteger(i)&&i>=0&&i<known())return speakCheckPage(i)
 if(p==='extra'&&okay&&q>=0&&q===nextExtra(state,i))return quiz(i,q,'extra')
 if(p==='mistake'&&okay&&state.mistakes.includes(i+':'+q))return quiz(i,q,'mistake')
 if(p==='due'&&okay&&due(state,Date.now()).includes(i))return quiz(i,state.records[i].round+3,'due')
 if(['review','mistake','due','extra'].includes(p))return display(review())
 display(home())
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]')
 if(!b||b.disabled)return
 const {act,word,slot,key:k}=b.dataset
 if(act==='retry-stage')return route()
 if(act==='reload-stage')return location.reload()
 if(act==='ja'){
   japanese=!japanese
   try{localStorage.setItem('hangul-step.ja',japanese?'on':'off')}catch{}
   if(current)renderLesson(current.i,current.step)
   else display(location.hash==='#archive'?archiveHome():home(),false)
   return
 }
 if(act==='play')return speak(word,b.classList.contains('slow'),b)
 if(act==='part'){lab[+slot]=k;display(labPage(),false);main.querySelector('[data-slot="'+slot+'"][aria-pressed="true"]').focus({preventScroll:true});return}
 if(!current)return
 const {i,q,step,mode}=current
 if(act==='listen-task'&&current.guided)return speak(question(i,q).answer,Boolean(b.dataset.slow),b)
 if(act==='jump'&&i<known())return enter(i,course[i].steps.length+3)
 if(act==='prev')return enter(i,step-1)
 if(act==='next')return enter(i,step+1)
 if(act==='resume')return closeRecap(true)
 if(act==='recap'){
   if(solved||(mode!=='learn'&&!missed))return
   return b.ariaExpanded==='true'?closeRecap(true):showRecap(i,q)
 }
 if(act==='advance'&&solved){
   if(mode!=='learn'){location.hash=current.extra===undefined?'review':'extra/'+i+'/'+current.extra;return}
   return q===2?completed(i):enter(i,step+1)
 }
 if(solved)return
 if(act==='choose'||act==='submit')return grade(b)
 if(current.size){
   if(act==='hint'&&current.guided)$('#clue').textContent=starterCues[spell(question(i,q).answer)[current.cursor]]
   if(['edit','key','undo'].includes(act))editBlock(act,k,Number(b.dataset.pos))
   return
 }
 if(act==='key'||act==='undo'){
   const next=act==='undo'?typed.slice(0,-1):(typed+k).slice(0,keyLimit(current.format))
   if(next===typed)return
   typed=next
   // Only the positional note belongs to the previous spelling, not the lesson hint.
   $('#feedback [data-position]')?.remove()
   $('#input').textContent=typed.replaceAll(' ','␣').split('').join(' ')
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#lesson-recap:not([hidden])'))closeRecap(true)
})
// v2.1 Early Audio-Gated Listening (available from Lesson 2+) & Speak Self-Check (Lesson 1+)
function gatePractice(){
 // These standalone clips cannot establish a unique Chinese meaning for
 // this exercise. #57–59 share the same standard coda sound; #64 is a drill.
 // The two milk utterances differ by intonation, not a unique lexical cue.
 const contextRequired=new Set(['빗','빚','빛','빘','우유예요','우유예요?'])
 const pool=[],words=new Set(),labels=new Set()
 for(const l of course.slice(0,known())){
  if(!l.word||!l.meaning||l.word.length>8||l.meaning.startsWith('练习音')||contextRequired.has(l.word)||words.has(l.word)||labels.has(l.meaning))continue
  words.add(l.word);labels.add(l.meaning);pool.push(l)
 }
 if(pool.length<2)return display(review())
 const picks=[]
 while(picks.length<3&&pool.length)picks.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 const correctIndex=Math.floor(Math.random()*picks.length)
 const target=picks[correctIndex]
 const audioSource=practiceAudioSource(target.word)
 const gate=HangulV2UI.createAudioGateController({
  kind:'listen_pick_meaning',
  prompt:'先听完音频，再从下方选出对应的中文意思。',
  audioText:target.word,
  meaning:target.meaning,
  audioSource,
  maxPlays:3,
  correctIndex,
  options:picks.map(p=>({label:p.meaning,why:p.word===target.word?target.word+' 的意思是「'+target.meaning+'」。':p.word+' 才是「'+p.meaning+'」，这次播的是 '+target.word+'（'+target.meaning+'）。'}))
 },(text,rate,done)=>playClip(text,rate,done))
 function draw(feedbackHtml=''){
  display(`<section class="narrow"><p class="eyebrow">入门听音选义 · 遮字门控</p><h1>先听声音，再选意思</h1>
   <article class="card pad">${gate.renderHtml()}${feedbackHtml}</article>
   <div class="line actions">${link('review','返回复习','text')}<button type="button" class="back" id="gate-next">换一题</button></div></section>`,false)
  main.querySelectorAll('[data-gate-rate]').forEach(btn=>{
   btn.onclick=()=>{if(gate.setRate(Number(btn.dataset.gateRate)))draw()}
  })
  const playBtn=main.querySelector('[data-gate-play]')
  if(playBtn)playBtn.onclick=()=>{
   gate.play(snap=>{
    const note=snap.invalidReason==='audio_error'?'<p class="bad">没能完整播放，不扣次数。请检查网络再试。</p>':''
    draw(note)
   })
  }
  main.querySelectorAll('[data-gate-choice]').forEach(btn=>{
   btn.onclick=()=>{
    const res=gate.choose(Number(btn.dataset.gateChoice))
    if(!res.accepted)return
    const fb='<div class="'+(res.correct?'good':'bad')+'"><strong>'+(res.correct?'听辨正确':'再对照一遍')+'</strong><p>刚才播的是 '+ko(res.reveal.word)+'（'+res.reveal.meaning+'）。'+mark(res.reveal.why)+'</p></div>'
    draw(fb)
   }
  })
  const nextBtn=$('#gate-next')
  if(nextBtn)nextBtn.onclick=()=>gatePractice()
 }
 draw()
}
function speakCheckPage(i){
 const l=course[i]
 const ctrl=HangulV2UI.createSpeakSelfCheck({
  prompt:'不看提示，先自己开口说出第 '+num(i+1)+' 课的核心表达。',
  cue:'中文意思：'+l.meaning,
  modelText:l.word,
  meaning:l.meaning
 })
 function draw(statusHtml=''){
  display(`<section class="narrow"><p class="eyebrow">第 ${num(i+1)} 课 · 开口跟读与自查</p><h1>先开口说，再对照示范</h1>
   <article class="card pad">${ctrl.renderHtml()}${statusHtml}</article>
   <div class="line actions">${link('learn/'+i,'回到第 '+num(i+1)+' 课','text')}${link('review','返回复习','text')}</div></section>`,false)
  const spokeBtn=main.querySelector('[data-speak-step="spoke"]')
  if(spokeBtn)spokeBtn.onclick=()=>{ctrl.markSpokeFirst();draw()}
  ctrl.bindModel(main,playClip,draw)
  main.querySelectorAll('[data-speak-check]').forEach(box=>{
   box.onchange=()=>{ctrl.setCheck(Number(box.dataset.speakCheck),box.checked)}
  })
  const submitBtn=main.querySelector('[data-speak-submit]')
  if(submitBtn)submitBtn.onclick=()=>{
   const res=ctrl.submit()
   const html=res.ok
    ?'<div class="good"><strong>已完成本次本地口语自查</strong><p>已勾选 '+res.passedCount+' / '+res.total+' 项。本记录仅作自我跟读对照，不计入考试认证成绩。</p></div>'
    :'<div class="bad"><strong>还差一步</strong><p>'+res.reason+'</p></div>'
   draw(html)
  }
 }
 draw()
}
if(book)window.addEventListener('beforeunload',event=>{
 if(progressBridge?.pending){event.preventDefault();event.returnValue=true}
})
window.addEventListener('pagehide',stopSound)
window.addEventListener('hashchange',route)
route()
