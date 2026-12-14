// 仅测试解析边界；绝不加入路由、课程清单或学习进度。不是第 117 课的替代课文。
const display='모래가 있어요.'
const choice=(text,correct,why)=>({text,correct,why,backStep:1})
const sampleTask=(id,what,noun)=>({
 id,skill:'write',inputMode:'ime',format:'sentence',backStep:1,
 prompt:'只作接口测试：有'+what+'。写出完整日常礼貌句，标记不省。',
 accepted:[noun+'가 있어요.'],acceptableNotes:'标记不分写，句末加半角句号。',
 hint:'看名词的末格底下。',modelWhy:'这一格没有收音，选择无收音标记。',rubric:['确认是否带标记。','核对空格、句号。']
})
const rows=[
 ['p1','风车','바람개비'],['d1','热气球','열기구'],['d4','水车','물레방아'],
 ['d11','鸵鸟','타조'],['v1','鲸鱼','고래'],['v2','袋鼠','캥거루']
].map(row=>sampleTask(...row))
export const validExample={
 lessonId:'contract-fixture',lessonNo:117,stage:'topik1-1',unitId:'u1-01',edition:1,
 title:'演练：看名词的结尾',focus:'无收音名词加主语标记',goal:'核对结构和输入行为。',prerequisites:['stage0-capstone'],register:['해요체'],
 vocabNew:[{ko:'모래',pos:'名词',zh:'沙子',hanja:null,reading:null,ruleRef:null}],
 steps:[{stepNo:1,kind:'scene_demo',title:'先看最后一格',display,gloss:'有沙子。',body:'指一指第二格，下面没有收音；后面紧跟主语标记，再空格说有。',diagram:null,
  audio:{text:display,clipId:null,blind:false,speed:['1.0','0.8'],evidence:false}}],
 faq:[{q:'看第一格还是最后一格？',a:'只看名词的最后一格。'}],
 l1Trap:'别把表示存在的东西写成宾语。',compareJa:{text:'同样能标明存在物，但韩语还要看收音。',examples:[['砂があります。',display]]},
 checks:[
  {id:'c1',skill:'grammar',backStep:1,prompt:'沙子后贴什么？',audio:null,choices:[
   choice('가',true,'末格没有收音。'),choice('이',false,'你套了有收音的情况。看名词最后一格。回看第 1 步。'),choice('를',false,'你套了宾语。先判断是不是存在物。回看第 1 步。')]},
  {id:'c2',skill:'spacing',backStep:1,prompt:'哪里留空？',audio:null,choices:[
   choice('在标签后',true,'标签跟着名词。'),choice('在标签前',false,'你拆开了名词和标志。先把两者圈成一块。回看第 1 步。'),choice('不空格',false,'你把独立的词也粘上了。数一数词块。回看第 1 步。')]}
 ],
 production:rows[0],revisit:rows.slice(1,4),repairVariants:rows.slice(4),examMapping:{topikLevel:1,itemTypes:['测试：阅读识别']}
}
export const invalidExample=structuredClone(validExample)
invalidExample.faq[0].a=validExample.repairVariants[1].accepted[0]

export function checkFixture(verify,prior){
 verify([validExample],prior)
 const reject=mutate=>{
  const bad=structuredClone(validExample)
  mutate(bad)
  try{verify([bad],prior)}
  catch(error){if(/exposes #117/u.test(error.message))return;throw error}
  throw Error('validator accepted a split or hidden response')
 }
 // Optional drawers and rehearsal prompts must not circumvent the main gate.
 // Reverse key order to catch scanners that use JSON field order only.
 reject(l=>l.layers={deepDive:[{body:'있어요.',title:'고래가 [읽기]'}]})
 reject(l=>l.layers={traps:[{counterExample:'있어요.',body:'열기구가'}]})
 reject(l=>l.layers={reference:[{body:'있어요.',title:'바람개비가'}]})
 reject(l=>l.layers={reference:[{title:'있어요.'}],traps:[{body:'캥거루가'}]})
 reject(l=>l.practiceOnly=[{id:'guided',modelAnswer:'고래가 있어요.'}])
 reject(l=>l.practiceOnly=[{id:'scene',options:[
  {label:'있어요.',why:'区分两种形式。'},{label:'다음',why:'换个场景。'},{label:'물레방아가',why:'再听。'}]}])
 reject(l=>l.practiceOnly=[{id:'sound',options:[
  {label:'두',why:'있어요.'},{label:'타조가',why:'再听。'}]}])
 reject(l=>l.layers={reference:[{title:'있어요.'}],traps:[{body:'캥거루가'}],jaNote:'토끼'})
 reject(l=>l.layers={jaNote:'있어요.',traps:[{body:'캥거루가'}]})
 reject(l=>l.practiceOnly=[{id:'spoken',modelText:'바람개비가 ［읽기］ 있어요.'}])
 reject(l=>l.practiceOnly=[{id:'listen',audio:{text:'열기구가 있어요.'}}])
 reject(l=>l.practiceOnly=[{id:'demo',prompt:'고래가',modelText:'있어요.'}])
 reject(l=>l.practiceOnly=[{id:'test4',options:[
  {label:'있어요.'},{label:'다음'},{label:'토끼'},{label:'물레방아가'}]}])
 reject(l=>{l.layers={deepDive:[{title:'示范',body:'고래가'}]};l.l1Trap='있어요.'})
 reject(l=>{l.layers={traps:[{body:'타조가'}]};l.compareJa.text='있어요.'})
 reject(l=>{l.layers={traps:[{body:'열기구가'}]};l.faq[0].q='있어요.'})
 reject(l=>{l.layers={deepDive:[{body:'물레방아가'}],traps:[{body:'집'}]};l.faq[0].q='있어요.'})
 const extra=structuredClone(validExample)
 extra.layers={deepDive:[{title:'补充',body:'모래'}],traps:[{body:'词尾是什么？'}],reference:[{body:'看第一步。'}]}
 extra.practiceOnly=[{id:'seen',prompt:'看图跟读。',modelText:display}]
 verify([extra],prior)
 reject(l=>l.faq[0].a+='바람개비가 [읽기] 있어요.')
 reject(l=>l.steps[0].body+='열기구가 ［읽기］ 있어요.')
 reject(l=>l.production.rubric[0]+='고래가 [읽기] 있어요.')
 reject(l=>l.l1Trap+='[타조가 있어요]')
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)reject(l=>{
  const options=l.checks[0].choices
  options[i].text+='물레방아가'
  options[j].text='있어요. '+options[j].text
 })
 try{verify([invalidExample],prior)}
 catch(error){if(/faq exposes/u.test(error.message))return;throw error}
 throw Error('validator accepted a hidden repair answer in FAQ')
}

export function checkBlindBoundary(verify,prior){
 const sample=structuredClone(validExample)
 const c=sample.checks[0]
 c.skill='listen'
 c.prompt='只作声音边界检查，听完再选。'
 c.audio={kind:'tts',text:'지하철역이에요.',blind:true,evidence:false,clipId:null,speed:['0.8','1.0','1.15'],playLimit:3}
 verify([sample],prior)
 const reject=(mutate,reason)=>{
  const bad=structuredClone(sample)
  mutate(bad.checks[0])
  try{verify([bad],prior)}
  catch(error){if(reason.test(error.message))return;throw error}
  throw Error('invalid listening exercise accepted: '+reason)
 }
 reject(q=>q.audio.blind=false,/unseen audio/)
 reject(q=>q.audio.evidence=true,/TTS is not evidence/)
 reject(q=>q.audio.speed.pop(),/audio speeds/)
 reject(q=>q.audio.playLimit=0,/play limit/)
 reject(q=>q.audio.kind='native',/recording/)
 reject(q=>q.prompt+='지하철역 이에요.',/transcript visible/)
 reject(q=>q.choices[1].text=q.audio.text,/transcript visible/)
 reject(q=>q.prompt+='지하철 [읽기] 역이에요.',/transcript visible/)
 reject(q=>{q.choices[2].text+='지하철';q.choices[0].text='역이에요. '+q.choices[0].text},/transcript visible/)
}
