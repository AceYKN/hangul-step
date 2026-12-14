// The normal course uses each item's recommended lesson. The pilot has its own order.
function makeLessonReading(css){
 const pilot={
  S01:'first',S03:'people',S04:'listen-na',S14:'family',S19:'where',
  S26:'0111',S29:'0337',S31:'0089',S35:'0027',S39:'0004',
  S41:'0141',S43:'0066',S47:'0110',S48:'0315'
 }
 const prompts={
  first:'刚才读了 아이。现在把两个音拆开，听听录音里是哪一个。',
  people:'아이 和 나 你都读过了。换个人来念，你还能听懂吗？',
  'listen-na':'나무 开头的 나，你在一句话里也能听出来吗？只听第一声就好。',
  family:'마음 和 몸 都要闭着嘴收尾。听的时候也留意开头，可能还有一个熟悉的称呼。',
  '0008':'你会用 뭐 问“什么”了。这次有人问“你在做什么？”听回答时，留意说话的人在做什么。',
  where:'刚才学了怎么指东西、问地方。听听这次说的是东西还是地点。',
  '0327':'刚学的 물，在故事里变成了 물을。两种动物都来喝水，听听句首的数量。한 是一，두 是二。',
  '0087':'你刚学过 이야기 和 얘기。现在听个小故事，留意最后一句里的 나。',
  table:'把今天的 의자 和以前学过的 물、이야기 放在一起。听听是哪一样。',
  '0111':'刚练过紧音 토끼（兔子）。听听兔子在河边遇见河马时，河马正在吃什么。',
  '0337':'三段小童话里藏着刚学的收音词 가족、밤 和 불。听听孩子们为什么晚上才能干活。',
  '0302':'刚才用 빛 表示光。故事里说火能让周围变亮，听听用了哪个词。',
  '0089':'去学校的路上，小女孩卡莱喜欢和路边的植物说话。听听她跟谁打招呼。',
  '0001':'你会说 커요（大）了。故事里有些东西刚好相反，听听哪两句的结尾一样。',
  '0210':'刚才找出了谁在看。这次听听廷吉和谁一起养牛。两句话都提到了这个人。',
  '0296':'刚练过 을 和 를。听到 바나나를 时，留意后面的动作。팔다 是卖，사다 是买。',
  '0027':'熟悉词 우리、물 和 학교 都出现在这篇短文里。听听村民排队在做什么。',
  '0004':'山羊、狗和牛一起搭出租车！听听到达付车费时，哪一只偷偷逃跑了。',
  ice:'刚学的 값 表示价格。滑冰场的告示上写的是 이용요금（使用费）。试着找出票价。',
  '0141':'双收音 닭[닥]（鸡）要和蜈蚣踢足球啦！听听蜈蚣一共进了几个球。',
  '0156':'刚读过 먹을 것（吃的东西）。鳄鱼也在找吃的，听听它是怎么找的。',
  '0066':'三个女孩去河边玩水，突然急忙往村里跑。听清是什么让她们赶着回家。',
  books:'刚读过 금요일 和 목요일。图书馆的时间表只写第一个字，试着找到周末那一行。',
  '0110':'真实讲述里常把正式体 -습니다 和日常体 -어요 混着用。听听旺加里在菜园种了什么。',
  museum:'刚写过日期，接着安排一次参观。告示上有两个时间，看清哪一个是停止入场的时间。',
  '0158':'从前鸟儿们还不会飞。听听其他小鸟为了做翅膀，向小鸡借了哪样东西。',
  '0095':'刚才听到的是 문이。故事里有 문을 열어서（打开门），先听第一段，看看谁起得早。',
  '0342':'刚打过 배 这个字。它在水果摊上能指梨，放到一句话里还得听听后面说了什么。',
  '0315':'留意固有词年龄 세 살、네 살 和最后一句，听听萨基马最热爱做什么。',
  '0324':'站台吆喝用到了正式体 갑니다! 听清这辆大巴要开往哪个方向。',
  '0243':'这一篇全程用正式体 -습니다 讲述，正好衔接阶段 1！听听孩子们出门后玩了什么。'
 }
 const byId=id=>entries.find(b=>b.id===id)
 const homeKey='hangul-step.library.welcome.1'
 let dismissed=false
 function slot(lesson,phase){
  let item
  if(phase==='welcome'){
   if(lesson<4||lesson>8||dismissed||practiced().has('listen-na'))return ''
   try{if(localStorage.getItem(homeKey))return ''}catch{}
   item=byId('listen-na')
  }else{
   item=typeof lesson==='string'?byId(pilot[lesson]):entries.find(b=>b.after===lesson)
   if(!item||phase!==(item.pool?'review':'complete'))return ''
  }
  return `<div data-reading="${item.id}" data-phase="${phase}"></div>`
 }
 function mount(host,beforePlay){
  const item=byId(host.dataset.reading)
  const welcome=host.dataset.phase==='welcome'
  const root=host.attachShadow({mode:'open'})
  const style=document.createElement('style')
  style.textContent=css
  root.append(style)
  let stop
  function fold(){
   if(welcome){
    dismissed=true
    try{localStorage.setItem(homeKey,'1')}catch{}
   }
   const reopen=document.createElement('button')
   reopen.className='reopen'
   reopen.textContent='再打开 · '+item.title
   reopen.onclick=()=>{show();root.querySelector('.activity').focus()}
   root.replaceChildren(style,reopen)
   reopen.focus({preventScroll:true})
   reopen.scrollIntoView({block:'nearest'})
  }
  function show(){
   const panel=document.createElement('div')
   panel.className='activity'
   panel.tabIndex=-1
   panel.setAttribute('role','region')
   panel.setAttribute('aria-label','选练 · '+item.title)
   root.replaceChildren(style,panel)
   const intro=welcome?'第一单元学完了。听两句故事，找一找你认识的 나。整句听不懂也没关系。':prompts[item.id]
   stop=openReading(panel,{item,beforePlay,fold,intro})
  }
  if(item.sample&&!welcome){
   dismissed=true
   try{localStorage.setItem(homeKey,'1')}catch{}
  }
  show()
  return ()=>stop?.()
 }
 return {slot,mount}
}
