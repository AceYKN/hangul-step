// Unit 31 workshops: no writes to a learner's v1 history. A successful
// system-field comparison is not proof of physical-keyboard use.
const typingModels={
 112:[['배','梨','qo'],['차','茶','ck'],['치즈','奶酪','clwm'],['커피','咖啡','zjvl'],['홍차','红茶','ghdck']],
 113:[['토끼','兔子','xhRl'],['돼지','猪','ehowl'],['의자','椅子','dmlwk'],['얘기','故事','dOrl'],['웨이퍼','威化饼','dnpdlvj']],
 114:[['문이','门作主语','ansdl'],['옷이','衣服作主语','dhtdl'],['닭이','鸡作主语','ekfrdl'],['없어요','没有','djqtdjdy'],['좋아요','好','whgdkdy']],
 115:[['나무가 바지를 봐요.','树在看裤子。','skanrk qkwlfmf qhkdy.'],['나무가 바지를 봐요?','树在看裤子吗？','skanrk qkwlfmf qhkdy?']]
}
const timedPractice=[
 ['孩子看奶酪。用两格的“看”。','아이가 치즈를 봐요.',71],
 ['猪看月亮吗？用两格的“看”和半角问号。','돼지가 달을 봐요?',72],
 ['孩子的衣服很多。保留所属标记，“多”用三格。','아이의 옷이 많아요.',87],
 ['衣服在椅子下面。用方位词加两格判断结尾。','옷이 의자 아래예요.',75]
]
// Each pair tests a different boundary. The second choice encodes the
// specific false analogy explained after a response, not a fabricated word.
const readingEdges=[
 [69,'读“光”接主语标记的 빛이。第二拍怎样开始？','舌面前部先挡后擦，送气','前一拍舌尖收住，后一拍直接读元音','这是普通名词加助词，底下的送气字母连到下一格。把单独停住的读法套进来，会丢掉送气。'],
 [84,'价格作主语，값이 的后一拍怎样起音？','擦音读紧','普通擦音，不读紧','双收音左边留住，右边移去接元音；右边的擦音在这里读紧。'],
 [78,'外衣 겉옷 一口气读，第二拍开头送气吗？','不送气','按原来格底字母送气','衣服是有词义的另一部分。先取舌尖挡住的代表音，再把它移到后一拍，不是普通助词连读。'],
 [77,'字母名 키읔 加主语标记，最后一拍的开头呢？','舌后挡气再轻轻放开','仍然用强气流冲开','字母名有专门读法。直接照普通名词连读，会多送出一口气。'],
 [74,'把菜地写作主语，밭이 是哪条路？','舌头往硬腭靠，先挡后擦再送气','保留原来舌尖直放的动作','后面这个音既是标记，又有让舌面抬高的元音，所以发生腭化。'],
 [80,'读“放下，然后……”的 놓고，两个音如何衔接？','合成一次送气','前格闭住，后格读紧','格底的呼气和下一格松音合在一起；不能拿普通闭塞音后的读紧规则来替代。'],
 [81,'“好”的礼貌形式 좋아요，开头两个元音之间呢？','不额外吹气','写了呼气字母，就要停一下再吹气','后面接元音词尾，呼气不再单独响。写的时候仍把它留在词干里。'],
 [89,'读“食堂” 식당，后一拍舌尖怎样起音？','绷紧起音','保持松音，格底只影响前一拍','第一拍用舌后挡住气，接上的松音要读紧。不要跟着听感把写法也改紧。'],
 [93,'读汤汁 국물，第一拍末是什么动作？','舌后挡住口腔，鼻腔还通气','舌后挡住气就停，不通鼻','下一格是闭唇鼻音。受它影响，前面也走鼻腔；舌后的位置不变。'],
 [96,'读过年那天 설날，接缝处走哪条路？','两边都让气从舌头两侧过','保留后一拍的鼻音','前面的舌侧音带动后面的舌尖鼻音。这不是表示产量的那个例外。'],
 [98,'读盛夏 한여름，在原来开头不出声的第二格呢？','多了一个舌尖鼻音开头','直接从带滑音的元音开始','这个派生词要添音，写字时开头仍画圆圈。不要误认为所有滑音都添音。'],
 [99,'读鼻梁 콧날，格底的间音字母最后怎么响？','下一格是鼻音，它也变成舌尖鼻音','保留擦音，跳到下一拍开头','后面本来就有开头，不是贴一个元音助词。这里写出的间音字母在鼻音前也通鼻。']
]
const stageListening=[
 ['달이 좋아요.','月亮',108,'月亮用松音起头。比较同一说话人的起调，常比同组另外两个低。'],
 ['탈이 좋아요.','面具',108,'面具用送气音起头。听较高的起调，也比较放气到元音之间的时间。'],
 ['딸이 좋아요.','女儿',108,'女儿用紧音起头。绷紧再放，元音通常跟得很快，别光凭音高判断。']
]
const stageDictation=[
 ['饭桌上，客人评价一份主食。听日常礼貌陈述，末尾写半角句号。','국밥이 좋아요.',89,'先找出汤饭的两个字，再看主语标记。听到的紧音和没响的呼气都要还原。'],
 ['农场里，一只家禽正靠近说话人。听日常礼貌陈述，末尾写半角句号。','닭이 와요.',86,'先把鸡的两个底部字母都找回来，再核对主语标记和动作的空格。']
]
const stageKeyboard=['在检查大米样品。请写：医生看米。只用职业，不加称呼；保留两个标记，用两格礼貌的“看”加半角句号。','의사가 쌀을 봐요.',115]
const stageNames={read:'读音推导',listen:'盲听辨音',dictate:'正字听写',type:'键盘输入'}
const stageButton=(id,label,kind='primary')=>'<button class="'+kind+'" type="button" id="'+id+'">'+label+'</button>'
function stageBack(n){
 return link('learn/'+(n-1),'回第 '+n+' 课','text')
}
function stageShell(title,body,back){
 display('<section class="narrow"><p class="eyebrow">起步 · 自查练习</p><h1>'+title+'</h1><article class="card pad">'+body+'</article>'+back+'</section>')
 if(location.hash==='#zero'){
   for(const a of main.querySelectorAll('a[href="#zero"]'))a.onclick=e=>{e.preventDefault();zeroWorkshop()}
 }
}

// Isolated draft. No document-level grade action or v1 mistake is emitted.
function workshopEntry(n,format,assess,soft=false){
 const field=$('#ime-field'),note=$('#ime-status'),toggle=$('#ime-switch')
 const pad=$('#ime-pad'),box=$('#ime-system'),{guard,check}=bindIme(field,note)
 let draft=''
 const swap=()=>{
   box.hidden=soft;pad.hidden=!soft
   toggle.textContent=soft?'切回系统输入法':'没装韩语输入法？用屏幕键盘'
   note.textContent=''
 }
 swap()
 if(!format)$('#ime-help').textContent='练一个词，不加空格和标点。等拼好后再检查。两种键盘各留一份草稿，换题后清空。'
 guard(toggle,()=>{soft=!soft;swap()})
 check($('#ime-check'),text=>{if(!soft)assess(text,false,note)})
 pad.addEventListener('click',e=>{
   const b=e.target.closest('button[data-act]')
   if(!b||!soft)return
   e.stopPropagation()
   const {act,key}=b.dataset
   if(act==='submit'){
     if(!draft){note.textContent='先点字母。';return}
     assess(draft,true,note)
     return
   }
   if(act==='key'&&draft.length<keyLimit(format))draft+=key
   if(act==='undo')draft=draft.slice(0,-1)
   note.textContent=''
   pad.querySelector('#input').textContent=draft.replaceAll(' ','␣').split('').join(' ')
 })
 return {guard}
}
const stagePad=(n,format='punctuation')=>imeEntry(format,spellingPad(n-1,format))
function workshopError(answer,text,soft){
 const task={answer,format:'punctuation'}
 return soft?writingError(task,text):imeWritingError(task,text)
}
function copyWorkshop(n,i=0,soft=false){
 const list=typingModels[n],[word,gloss,keys]=list[i],format=n===115?'punctuation':undefined
 const caps=[...keys].map(k=>'<span><kbd>'+(k===' '?'空格':/[A-Z]/.test(k)?'Shift + '+k:k.toUpperCase())+'</kbd></span>').join(' → ')
 stageShell('第 '+n+' 课 · 跟打 '+(i+1)+' / '+list.length,
  '<h2>'+ko(word)+' · '+gloss+'</h2><p>点输入框，切到韩语双式。沿箭头依次敲；只在标着 Shift 时换挡。问号可用符号键盘。屏幕键盘则直接点下面的字母。</p>'+
  '<div class="ime-sequence">'+caps+'</div><p>'+mark([...word].map(c=>c===' '?'空格':parts(c)).join(' · '))+'</p>'+
  stagePad(n,format||null)+'<p>'+stageButton('copy-next',i+1===list.length?'从头再练':'换一个','back')+'</p>',
  stageBack(n))
 const {guard}=workshopEntry(n,format,(text,pad,note)=>{
   note.textContent=workshopError(word,text,pad)||'跟示范一样了。不计独立成绩。'
   soft=pad
 },soft)
 guard($('#copy-next'),()=>copyWorkshop(n,(i+1)%list.length,!$('#ime-pad').hidden))
}


const timedLimit=360
function timedWorkshop(){
 stageShell('不赶速度的四句话','<p>请先切换到韩语键盘。六分钟写四句，只看第一次交卷是否完全一致。使用日常礼貌形式，保留主语标记，动作有宾语时也写出宾语标记。超过时间也能继续练。系统输入框与屏幕键盘分别记录，结果不写入课程进度。</p>'+stageButton('start-four','开始计时'),stageBack(115))
 $('#start-four').onclick=()=>{
   const start=performance.now(),results=[]
   const elapsed=()=>Math.floor((performance.now()-start)/1000)
   const stamp=()=>{const s=elapsed();return Math.floor(s/60)+' 分 '+s%60+' 秒'}
   function run(i,soft){
     if(i===timedPractice.length){
       const clean=results.filter(r=>r.first).length,native=results.filter(r=>!r.pad).length
       stageShell('四句写完了','<p>用时 '+stamp()+'，'+(performance.now()-start<=timedLimit*1000?'在六分钟内。':'已超出六分钟。')+
        '首次有效交卷完全一致 '+clean+' / 4 句；系统输入框 '+native+' 句，屏幕键盘 '+(4-native)+' 句。</p>'+
        results.map(({first,pad},j)=>'<p>第 '+(j+1)+' 句 · '+(pad?'屏幕键盘':'系统输入框')+' · '+(first?'第一次一致':'已改正。'+stageBack(timedPractice[j][2]))+'</p>').join('')+
        '<p>这是本次书面练习，不认证实机速度。再练同一组，先前看过的内容不算新题。</p>'+stageButton('time-again','重新练习'),stageBack(115))
       $('#time-again').onclick=timedWorkshop
       return
     }
     const [prompt,answer,n]=timedPractice[i]
     stageShell('第 '+(i+1)+' / 4 句','<small>六分钟写四句 · 已用 <span id="typing-clock"></span></small><p>'+prompt+' 保留题目中的人和物，标出主语，有宾语才标宾语，使用日常礼貌形式和半角标点。</p>'+stagePad(115),stageBack(115))
     const clock=$('#typing-clock')
     const tick=()=>{if(clock.isConnected){clock.textContent=stamp();setTimeout(tick,1000)}}
     tick()
     let first=true
     workshopEntry(115,'punctuation',(text,pad,note)=>{
       const error=workshopError(answer,text,pad)
       if(error){first=false;note.textContent=error+' 可先复习第 '+n+' 课，改好这句再继续。';return}
       results.push({first,pad})
       run(i+1,pad)
     },soft)
   }
   run(0,false)
 }
}

// Additional drill, not phonetic evidence: 19 initial, 21 vowel, 27 coda
// writing positions. Foreign key labels represent positions, not sounds.
const layoutTable={
 'ㅂ':'q','ㅈ':'w','ㄷ':'e','ㄱ':'r','ㅅ':'t','ㅛ':'y','ㅕ':'u','ㅑ':'i','ㅐ':'o','ㅔ':'p',
 'ㅁ':'a','ㄴ':'s','ㅇ':'d','ㄹ':'f','ㅎ':'g','ㅗ':'h','ㅓ':'j','ㅏ':'k','ㅣ':'l',
 'ㅋ':'z','ㅌ':'x','ㅊ':'c','ㅍ':'v','ㅠ':'b','ㅜ':'n','ㅡ':'m',
 'ㅃ':'Q','ㅉ':'W','ㄸ':'E','ㄲ':'R','ㅆ':'T','ㅒ':'O','ㅖ':'P',
 'ㅘ':'hk','ㅙ':'ho','ㅚ':'hl','ㅝ':'nj','ㅞ':'np','ㅟ':'nl','ㅢ':'ml',
 'ㄳ':'rt','ㄵ':'sw','ㄶ':'sg','ㄺ':'fr','ㄻ':'fa','ㄼ':'fq','ㄽ':'ft','ㄾ':'fx','ㄿ':'fv','ㅀ':'fg','ㅄ':'qt'
}
const orderKeys=s=>[...s].map(c=>/[A-Z]/.test(c)?'Shift + '+c:c.toUpperCase()).join(' → ')
const shuffleZero=values=>{
 const out=values.slice()
 for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out
}
function letterWorkshop(){
 const queue=[...shuffleZero([...initials]),...shuffleZero([...vowels]),...shuffleZero([...finals.slice(1)])]
 let mistakes=[]
 function row(i){
   if(i===queue.length){
     stageShell('键位核对','<p>本轮 '+(i-mistakes.length)+' / '+i+' 处一致。这只是键位，不是发音或生词测验。</p>'+
      mistakes.map(([label,ch,n])=>'<p>'+label+' '+ko(ch)+'：'+orderKeys(layoutTable[ch])+' · '+stageBack(n)+'</p>').join('')+
      stageButton('again-letters','换顺序再试'),link('zero','四项自查','text'))
     $('#again-letters').onclick=letterWorkshop
     return
   }
   const ch=queue[i],keys=layoutTable[ch],label=i<19?'开头':i<40?'元音':'格底'
   const n=i>=40&&keys.length>1?114:/[A-Z]/.test(keys)||keys.length>1?113:112
   const options=shuffleZero([keys,...shuffleZero(Object.values(layoutTable).filter(k=>k!==keys&&k.length===keys.length)).slice(0,2)])
   stageShell('键位 '+(i+1)+' / '+queue.length,'<h2>哪组键能打出'+label+'的 '+ko(ch)+'？</h2><p>按双式的键位选。这里不把单独的字母当成词来念。</p>'+
    '<div class="choices">'+options.map((s,k)=>stageButton('letter-'+k,orderKeys(s),'choice')).join('')+'</div>',link('zero','四项自查','text'))
   options.forEach((value,k)=>$('#letter-'+k).onclick=()=>{if(value!==keys)mistakes.push([label,ch,n]);row(i+1)})
 }
 row(0)
}

// Four independent, per-page practice reports. Repeating a set never
// promotes it to mastery, and a failed playback never submits an answer.
const zeroResults={}
function zeroWorkshop(){
 const line=(axis,title)=>{
   const r=zeroResults[axis]
   return '<article class="card pad"><h2>'+title+'</h2><p>'+(r?r.summary:'本次还没练。')+'</p>'+
    (r?.review||[]).map(n=>stageBack(n)).join('　')+
    '<div>'+stageButton('go-'+axis,r?'再练这一项':'开始'+title,'back')+'</div></article>'
 }
 stageShell('四项自查','<p>先不翻讲解。每栏只显示本页最近一次练习，刷新清空。听辨和听写使用设备合成音，不计真人听力成绩。没有声音，可以先做其他两项。</p>'+
  Object.entries(stageNames).map(([k,v])=>line(k,v)).join('')+
  '<p>重新练同一题不能证明已经会迁移。真人听力、发音和真实键盘操作仍需另外核验。这里不授予 TOPIK 等级。</p>'+
  link('letters','加练：19 种开头、21 种元音、27 种格底的键位','text'),link('review','返回复习','text'))
 $('#go-read').onclick=()=>zeroRead(shuffleZero(readingEdges))
 $('#go-listen').onclick=()=>zeroEar(false)
 $('#go-dictate').onclick=()=>zeroEar(true)
 $('#go-type').onclick=zeroWrite
}
function zeroReport(axis,summary,review=[]){
 zeroResults[axis]={summary,review:[...new Set(review)]}
 zeroWorkshop()
}
function zeroRead(list,i=0,missed=[]){
 if(i===list.length)return zeroReport('read','十二个接缝，对上 '+(i-missed.length)+' / '+i+'。这是规则判断，不是朗读录音。',missed)
 const [n,prompt,correct,other,reason]=list[i]
 const options=shuffleZero([correct,other])
 stageShell('读音推导 '+(i+1)+' / '+list.length,'<p>'+mark(prompt)+'</p><div class="choices">'+options.map((s,k)=>stageButton('read-'+k,s,'choice')).join('')+'</div>',link('zero','回四项自查','text'))
 options.forEach((value,k)=>$('#read-'+k).onclick=()=>{
   const right=value===correct
   if(!right)missed.push(n)
   stageShell(right?'判断一致':'再看看接缝','<h2>'+correct+'</h2><p>'+reason+' 可回看第 '+n+' 课。</p>'+stageButton('read-next',i+1===list.length?'看本轮结果':'下一题'),link('zero','回四项自查','text'))
   $('#read-next').onclick=()=>zeroRead(list,i+1,missed)
 })
}
function zeroWrite(){
 const [prompt,answer,n]=stageKeyboard
 stageShell('键盘输入','<p>'+prompt+'</p>'+stagePad(116),link('zero','回四项自查','text'))
 workshopEntry(116,'punctuation',(text,pad)=>{
   const error=workshopError(answer,text,pad)
   zeroReport('type',(pad?'屏幕键盘':'系统输入框')+' · '+(error||'整句和标点一致。')+' 实机操作未核验。',error?[n]:[])
 })
}


function zeroEar(dictate){
 const axis=dictate?'dictate':'listen'
 const chosen=shuffleZero(dictate?stageDictation:stageListening)[0]
 const [text,n,reason]=dictate?[chosen[1],chosen[2],chosen[3]]:[chosen[0],chosen[2],chosen[3]]
 const rates=[.8,1,1.15],backs=link('zero','回四项自查','text')
 let busy=false,plays=0,rate=1,answered=false
 stageShell(stageNames[axis]+' · 合成音练习',
  '<p>'+(dictate?chosen[0]:'想象图画书里有月亮、面具和女儿。听完只选开头提到的那一个，不用判断喜恶。')+'每题最多听三遍。听不到时可以先返回，不记错。</p>'+
  '<div class="keys" aria-label="播放速度" role="group">'+rates.map(r=>'<button type="button" data-zero-rate="'+r+'" aria-pressed="'+(r===1)+'">'+r+'×</button>').join('')+'</div>'+
  stageButton('zero-hear','播放')+'<p id="zero-status" role="status">还可听 3 遍。</p><div id="zero-input"></div>'+
  stageButton('zero-skip','听不到，先跳过','back'),backs)
 const play=$('#zero-hear'),status=$('#zero-status'),input=$('#zero-input')
 const selectors=main.querySelectorAll('[data-zero-rate]')
 function controls(){
   play.disabled=busy||plays===3
   for(const b of selectors)b.disabled=play.disabled
   input.inert=busy
 }
 for(const b of selectors)b.onclick=()=>{
   rate=Number(b.dataset.zeroRate)
   for(const other of selectors)other.setAttribute('aria-pressed',String(other===b))
 }
 function result(error,pad){
   if(!plays||busy||answered||!input.isConnected)return
   answered=true
   const summary=(error?'本题还需练习。':'本题对上了。')+'合成音练习，真人听力未测。'
   zeroResults[axis]={summary,review:error?[n]:[]}
   stageShell('听后核对','<h2>'+ko(text)+'</h2><p>'+summary+'</p>'+
    (error?'<p>'+error+'</p>':'')+'<p>'+reason+(dictate?'':' 三句的舌侧收音都连到主语标记上。后面的声音不能单独决定词义，要靠语境和开头来分。')+' 回看第 '+n+' 课。</p>'+
    (dictate?'<small>'+(pad?'本次用屏幕键盘。':'本次用系统输入框。')+'</small>':'')+
    '<p>'+stageButton('zero-finish','查看四项')+'</p>',stageBack(n))
   $('#zero-finish').onclick=zeroWorkshop
 }
 function ready(){
   if(dictate){
     input.innerHTML=stagePad(116)
     workshopEntry(116,'punctuation',(value,pad)=>result(workshopError(text,value,pad),pad))
   }else{
     const choices=shuffleZero(stageListening)
     input.className='choices'
     input.innerHTML=choices.map((r,j)=>stageButton('listen-'+j,r[1],'choice')).join('')
     choices.forEach((row,j)=>$('#listen-'+j).onclick=()=>result(row===chosen?'':'你选了“'+row[1]+'”，实际是“'+chosen[1]+'”。'+row[3]))
   }
 }
 play.onclick=()=>{
   if(plays>=3||busy||answered)return
   busy=true;controls();status.textContent='正在播放…'
   blindSpeech(text,rate,ok=>{
     if(!input.isConnected||answered)return
     busy=false
     if(ok&&++plays===1)ready()
     controls()
     play.textContent=plays===3?'已播放三遍':plays?'重听':'播放'
     status.textContent=(ok?'':'未能完整播放，不扣次数。检查设备音量和韩语语音。')+'还可听 '+(3-plays)+' 遍。'
   })
 }
 $('#zero-skip').onclick=()=>{
   answered=true
   zeroReport(axis,'本次跳过，未测。没有声音请检查韩语语音和音量。',[dictate?110:108])
 }
}
