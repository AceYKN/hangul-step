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

// A group samples one contrast at a time. The paper lines are deliberately
// not written to v1; neither revealing a key nor a TTS event proves listening.
// Rows: orthography, meaning, source step, cue to check after an attempt.
const earPractice={
 108:['六组起音',[
  [['불','火',1,'双唇松起，别改动收尾。'],['풀','草',2,'双唇放开后有较明显的气流。'],['뿔','角',5,'注意双唇放开后迅速进入的元音。']],
  [['달','月亮',3,'先对照同一说话人元音开头的相对低起。'],['탈','面具',4,'听较高的开头，再听送气的时间。'],['딸','女儿',5,'起音较紧，元音通常很快出现。']],
  [['기','旗',6,'舌后松起，末尾没有收音。'],['키','身高',6,'在舌后放开，注意送气。'],['끼','一餐',6,'舌后紧起，只有一拍。']],
  [['자다','睡觉',7,'先挡再擦，松起。'],['차다','踢球',7,'先挡再擦，送气。'],['짜다','拧出水',7,'先挡再擦，紧起。']],
  [['지다','比赛输掉',8,'先听第一拍的松起，不用词尾猜。'],['치다','击球',8,'第一拍送气，嘴角略展开。'],['찌다','蒸熟',8,'第一拍紧起，后面还有词典结尾。']],
  [['배다','沾上气味',9,'双唇松起。这里不是在辨别近音元音。'],['패다','劈柴',9,'双唇送气，留意放开到元音的间隔。'],['빼다','取出',9,'双唇紧起，写的时候起音也只占一拍。']]
 ]],
 109:['六组元音',[
  [['벌','蜜蜂',1,'中间比较松，最后舌尖收住。'],['볼','脸颊',2,'在舌尖收住以前先收圆双唇。']],
  [['검','剑',3,'中间开口比较大，最后合唇。'],['곰','熊',3,'在合唇收尾前已收圆。']],
  [['글','文字',4,'舌位高，嘴唇不必收圆。'],['굴','牡蛎',4,'舌位高，嘴唇收圆。']],
  [['들','田野',5,'舌头抬高，双唇放松。'],['둘','数到二',5,'元音收圆，舌尖收尾。']],
  [['왕','国王',7,'短暂圆唇，向张口元音滑，鼻音收在舌后。'],['원','圆形',8,'开口不那么大，收在舌尖。']],
  [['와요','来',9,'第一格从短暂圆唇开始，不用先挡再擦。'],['줘요','给',9,'第一格先挡再擦，再滑向开口较小的元音。']]
 ]],
 110:['六个场景',[
  {scene:'走廊里有人指着门。只写听见的主语片段。',rows:[['문이','门作主语',1,'把连出去的鼻音放回第一格，标签从圆圈起。']]},
  {scene:'店里报出一道有汤也有饭的菜名。',rows:[['국밥','汤饭',2,'第二拍听起来紧，饭仍用松音起。']]},
  {scene:'同伴用汤匙舀起碗里的汤汁。',rows:[['국물','汤汁',3,'第一拍听起来像鼻音，写回汤原来的格底。']]},
  {scene:'朋友提议两个人一块儿行动。听写表示“一块儿”的词。',rows:[['같이','一起',4,'第一格的底部不能留空，第二格用占位圆圈。']]},
  {scene:'货架空了。店员礼貌地说明没有货。',rows:[['없어요','没有',6,'双收音的两部分写在原处，不把后半写成紧音。']]},
  {scene:'顾客尝过以后礼貌地说好。',rows:[['좋아요','好',7,'那个没发出来的收音，还得留在原来的格底。']]}
 ]],
 111:['辨意与短句',[
  ...['물','차','우유'].map((noun,i)=>{
    const base=noun+(i?'예요':'이에요'),zh=['水','茶','牛奶'][i],step=i?3:2
    return {tone:true,rows:[
      [base+'.','告诉对方',step,'这次是递杯的人在介绍'+zh+'。通常收低，句末写句号。'],
      [base+'?','请对方确认',step,'这次是接杯的人在问是不是'+zh+'。通常抬起，句末写问号。']
    ]}
  }),
  {scene:'家人在门口等人。说话人告诉你谁来了。',rows:[['딸이 와요.','女儿来了。',6,'先写人物和主语标签，再空一格写礼貌动作，末尾加句号。']]},
  {scene:'两个人看报纸，其中一位问字大不大。',rows:[['글이 커요?','字大吗？',8,'文字的边音接到下一格，写时放回格底。状态前留空，末尾加问号。']]},
  {scene:'观察植物时告诉同伴自己正在看什么。',rows:[['풀을 봐요.','看草。',7,'草和宾语标签紧贴，两格下方都有边音。动作前留空，句号紧贴最后一格。']]}
 ]]
}
function earLinks(){
 return Object.keys(earPractice).filter(n=>n<=known()).map(n=>
  link('ear/'+n,icon('sound')+' 第 '+n+' 课 · '+earPractice[n][0]+'（遮字）','text')).join(' ')
}

function blindPractice(track=0,round=0){
 const pick=items=>items[Math.floor(Math.random()*items.length)]
 const set=earPractice[track],item=set?.[1][round]
 const group=item?.rows||item||pick(blindPool(known()))
 const target=pick(group)
 const spoken=row=>set?row[0]:course[row[0]-1].word
 const label=row=>set?row[1]:course[row[0]-1].meaning
 const cueOf=row=>set?row[3]:row[2]
 const stepOf=row=>set?row[2]:row[1]
 const lessonOf=row=>track||row[0]
 const paper=Boolean(item?.scene)
 const last=set&&round+1===set[1].length
 const heading=set?set[0]+' · '+(round+1)+' / '+set[1].length:'熟词听辨'
 const instruction=paper?item.scene+(track===111?' 写下整句、空格和标点。':' 只写词或片段，不加句号。'):
   item?.tone?'想象在饮品柜台。听句尾，猜是在告知还是确认，写下句子和标点。合成音有时读不出语调差异，可直接看讲解。':
   set?'听完整个词，在纸上先写字，再按这里的场景选意思。':'先听完整个词，再从三个中文意思里选一个。'
 // No transcript, hidden solution, target-specific link, lesson number, title,
 // image or accessible name in the question. Choices have no correctness flag.
 display(`<section class="narrow"><p class="eyebrow">${heading} · 设备合成音 · 不计分</p>
 <h1>${paper?'先听，写在纸上':item?.tone?'听听句尾':'先听，再选意思'}</h1>
 <article class="card pad">
 <p>${instruction}每次最多听三遍，换速度也算一遍。合成音只供练习，不算真人听力测验。</p>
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
   const n=lessonOf(target),step=stepOf(target),cue=cueOf(target)
   // Don't join two Korean labels here: even after this task is over, that
   // pair might spell an unanswered review or repair elsewhere in the book.
   const compare=choice&&choice!==target?'<p>你选的是“'+label(choice)+'”。'+(item?.tone?'设备未必读出这层区别。':cueOf(choice))+
     ' 可对照第 '+lessonOf(choice)+' 课第 '+stepOf(choice)+' 步。</p>':''
   display(`<section class="narrow"><p class="eyebrow">${heading} · 设备合成音 · 不计分</p>
   <h1>${paper?'和纸上的字对一对':item?.tone?'对照这次的用意':choice===target?'听到的意思对上了':choice?'对照两个词':'再认一遍'}</h1>
   <article class="card pad"><h2>刚才播的是 ${ko(spoken(target))} · ${mark(label(target))}</h2>
   <p>${cue} 可回看第 ${n} 课第 ${step} 步。</p>${compare}
   <div class="line actions">${link('learn/'+(n-1),'回到第 '+n+' 课','text')}<button type="button" class="primary" id="hear-next">${last?"再练这组":set?"下一段":"再抽一个词"}</button></div></article>
   ${link('review','返回复习','text')}</section>`)
   $('#hear-next').onclick=()=>blindPractice(track,set&&!last?round+1:0)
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
   blindSpeech(spoken(target),rate,ok=>{
     busy=false
     if(ok){
       remaining--
       if(!options.children.length){
         for(const item of [...group,null]){
           const b=document.createElement('button')
           b.type='button';b.className=item?'choice':'back'
           b.textContent=item?(paper?'我写好了，对照原文':label(item)):'没听清，直接看讲解'
           b.onclick=()=>reveal(item)
           options.append(b)
         }
       }
     }
     controls()
     play.textContent=remaining?'再听一遍':'已播放 3 遍'
     status.textContent=(ok?(paper?'在纸上写好再对照。':item?.tone?'请选择用意。':'请选择意思。'):'没能完整播放，不扣次数。请检查韩语语音和设备音量，或返回复习。')+
       '还可听 '+remaining+' 遍。'
   })
 }
}
