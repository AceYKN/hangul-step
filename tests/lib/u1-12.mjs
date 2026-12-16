// Unit 1.12: independent regressions for the teaching sequence in spec/01,
// matrix B07/B08 and matrix F. Scope each judgement to the assigned situation;
// a valid Korean form is not necessarily an answer to the requested task.
import assert from 'node:assert/strict'

const ids=[
 'l1-imperative-euseyo','l1-prohibit-ji-maseyo','l1-suggest-eulkkayo',
 'l1-scene-restaurant','l1-scene-directions','l1-honorific-si',
 'l1-honorific-vocab','l1-scene-family-home'
]
// 국립국어원 한국어기초사전, entries 49073, 70810, 73246, respectively.
// /kor/dicSearch/SearchView?ParaWordNo=… . Long marks belong ONLY in readings.
const dictionary=new Map([
 ['성함',['[성ː함]']],['똑바로',['[똑빠로]']],['횡단보도',['[횡단보도]','[휑단보도]']]
])
const tasks=l=>[l.production,...l.revisit,...l.repairVariants]
const answers=l=>tasks(l).flatMap(t=>t.accepted)
const core=l=>l.steps.flatMap(s=>[s.title,s.display,s.gloss,s.body,...(s.diagram??[]).flat()]).join(' ')
const demos=l=>l.steps.map(s=>s.display).join(' ')
function covers(l,patterns){
 const visible=core(l)
 for(const re of patterns)assert.match(visible,re,'L'+l.lessonNo+': teach before testing: '+re)
}
function checkBasics(l){
 const label='L'+l.lessonNo+': '
 assert.equal(l.stage,'topik1-1',label+'stage')
 assert.equal(l.unitId,'u1-12',label+'unit')
 const prod=l.vocabNew.filter(w=>w.role==='productive')
 assert(prod.length>=1&&prod.length<=8,label+'productive vocabulary')
 for(const w of l.vocabNew){
  assert(['productive','receptive'].includes(w.role),label+w.ko+' role')
  if(dictionary.has(w.ko))assert(dictionary.get(w.ko).includes(w.reading),label+'reading: '+w.ko)
 }
 const count=l.steps.map(s=>s.body).join('').match(/[\p{Script=Han}，。！？；：、“”‘’（）《》]/gu)?.length??0
 assert(count>0&&count<=350,label+'main Chinese explanation exceeds 350: '+count)
 assert(l.steps.some(s=>s.diagram),label+'missing teaching diagram')
 const traps=new Set(l.layers.traps.map(t=>t.id))
 assert(traps.size>=2,label+'explain at least two different misconceptions')
 for(const t of [...l.checks,...tasks(l)])assert(traps.has(t.trapId),label+'unmapped trap '+t.id)
 // Do not count a different learning objective as an interval on the same skill.
 const point=l.production.targetId
 assert(point,label+'missing production objective')
 for(const t of l.revisit)assert.equal(t.targetId,point,label+'review target mismatch '+t.id)
 const repairs=l.repairVariants.filter(t=>t.targetId===point)
 assert(repairs.length>=2,label+'two repairs for the production skill')
 for(const t of l.repairVariants)
  assert.equal(t.use,t.targetId===point?'same-target-repair':'independent-challenge',label+'variant credit '+t.id)
}

function checkRequests(l){
 covers(l,[/주세요/,/주다/,/앉으세요|읽으세요/,/ㄹ/,/만드세요|여세요|도세요/,/십시오/,/예쁘세요/])
 assert.match(demos(l),/으세요\./u,'L180: show consonant request')
 assert.match(demos(l),/(만드|여|도)세요\./u,'L180: show dropped ㄹ')
 const output=answers(l)
 assert(output.some(a=>a.endsWith('주세요.'))&&output.some(a=>a.includes('도세요.'))&&
  output.some(a=>/(앉으|들어오|기다리)세요\./u.test(a)),'L180: order, directions and receiving guests')
 for(const a of output){
  assert.doesNotMatch(a,/(?:열|돌|만들)으?세요|앉세요|읽세요|마시으세요|만들으십시오/u,'L180: request spelling')
  assert.match(a,/(?:세요|십시오)\.$/u,'L180: request ending')
 }
}
function checkProhibition(l){
 covers(l,[/말다/,/안 가세요/,/가지 마세요/,/지 마십시오/])
 assert.match(demos(l),/지 마세요\./u,'L181: demonstrate prohibition')
 for(const a of answers(l))assert.match(a,/[가-힣]지 마(?:세요|십시오)\.$/u,'L181: spaced prohibition, not a negative statement')
}
function checkSuggestion(l){
 covers(l,[/갈까요/,/먹을까요|앉을까요/,/열까요|만들까요/,/갑시다|봅시다/,/教授|长辈|上司/])
 for(const a of answers(l)){
  assert.doesNotMatch(a,/열을까요|만들을까요|먹까요|할가요|갈을까요|앉까요|놀을까요/u,'L182: suggestion spelling')
  assert.match(a,/까요\?$/u,'L182: elicit a question, not a group exhortation')
 }
 const opinions=l.checks.filter(c=>/教授|长辈|上司/.test(c.prompt))
 assert(opinions.some(c=>c.choices.some(o=>o.correct&&/까요\?/u.test(o.text))),'L182: assess addressing a senior')
}

// The lesson map places the station south of the junction. Approach from each
// point towards the centre. A left turn from the school leads EAST, not west.
const compass=['학교','공원','역','은행']
const zh=['学校','公园','车站','银行']
function checkDirections(l){
 covers(l,[/사거리/,/왼쪽/,/오른쪽/,/똑바로/,/돌다/,/도세요/,/얼마나 걸려요/])
 const r=l.routePractice
 assert(r&&r.evidence===false&&r.source==='tts','L184: listening drill, not hearing evidence')
 assert.deepEqual(r.grid,[['—','학교 学校','—'],['은행 银行','사거리 十字路口','공원 公园'],['—','역 车站 ↑','—']],'L184: junction orientation')
 const map=l.steps.find(s=>s.diagram?.[0]==='matrix'&&s.diagram.slice(2).flat().some(c=>c.includes('사거리')))
 assert.deepEqual(map?.diagram.slice(2),r.grid,'L184: visible map must match the listening map')
 const destinations=[]
 assert.equal(r.prompts.length,3,'L184: three possible destinations')
 for(const {script,destination,explanation} of r.prompts){
  assert.match(script,/^사거리까지 똑바로 가세요\. (?:왼쪽으로 도세요|오른쪽으로 도세요|사거리에서도 똑바로 가세요)\.$/u,'L184: approved direction script')
  const index=script.includes('왼쪽')?3:script.includes('오른쪽')?1:0
  assert.equal(destination,compass[index],'L184: heard direction and destination')
  assert(explanation.includes(zh[index]),'L184: feedback destination')
  destinations.push(destination)
 }
 assert.equal(new Set(destinations).size,3,'L184: missing left/right/straight contrast')
 const directions=new Set()
 for(const t of tasks(l)){
  const path=t.prompt.match(/学校|公园|车站|银行/gu)
  assert(path?.length>=2,'L184: name both endpoints '+t.id)
  const from=zh.indexOf(path[0]),to=zh.indexOf(path[1])
  assert(from!==2&&[1,3].includes((to-from+4)%4),'L184: route must turn from a new approach '+t.id)
  const turn=to===(from+1)%4?'왼쪽':'오른쪽'
  for(const a of t.accepted)assert.equal(a,compass[from]+'에서 사거리까지 똑바로 가세요. '+turn+'으로 도세요.','L184: reverse route '+t.id)
  directions.add(from+':'+to)
 }
 assert.equal(directions.size,6,'L184: use all six paths, not renamed repeats')
}

function checkRestaurant(l){
 covers(l,[/여기요|저기요/,/인분/,/덜 맵게/,/계산해/,/결제할 수 있어요/])
 const menu=l.steps.find(s=>s.diagram?.[0]==='matrix'&&s.diagram.some(row=>Array.isArray(row)&&row[0].includes('비빔밥')))?.diagram.slice(2)
 assert(menu,'L183: missing menu')
 const options=menu.map(([name,price,diet])=>{
  const amount=price.replaceAll(',','')
  assert.match(amount,/^[0-9]+원$/u,'L183: unit price')
  assert.match(diet,/^(?:无肉|含肉)/u,'L183: dietary flags')
  return {ko:name.split(' ')[0],price:parseInt(amount,10),noMeat:diet.startsWith('无肉')}
 })
 const prompt=l.production.prompt.replaceAll(',','')
 assert.match(prompt,/两人|两位|2\s*人|2\s*位|两个人/u,'L183: party size')
 assert.match(prompt,/16000/u,'L183: budget')
 assert.match(prompt,/不吃肉|忌肉|不要肉|无肉|不含肉|不能吃肉/u,'L183: restriction')
 // Each constraint must independently remove at least one tempting option.
 const within=d=>2*d.price<=16000
 assert(options.some(d=>d.noMeat&&!within(d)),'L183: price must eliminate a meatless choice')
 assert(options.some(d=>!d.noMeat&&within(d)),'L183: dietary restriction must eliminate an affordable choice')
 assert.deepEqual(options.filter(d=>d.noMeat&&within(d)).map(d=>d.ko),['비빔밥'],'L183: unique menu solution')
 for(const a of l.production.accepted)assert.equal(a,'비빔밥 이 인분 주세요.','L183: order fits both constraints')
 const dialogue=l.faq.map(f=>f.a).find(a=>/여기요|저기요/.test(a)&&a.includes('덜 맵게 해 주세요')&&a.includes('카드 결제할 수 있어요?')&&a.includes('카드로 계산해 주세요'))
 assert(dialogue&&/自查|不计分|自练/.test(dialogue),'L183: full dialogue for self-check')
 for(const a of answers(l))assert.doesNotMatch(a,/서비스원|(?:두|세) 인분/u,'L183: assigned order vocabulary')
}

function checkHonorific(l){
 covers(l,[/主语|动作的人|做事的人|来的人/,/听者|听话人|对谁说|听的人|对同学客气/,/自己/,/物品|东西|咖啡/,/셨어요/,/실 거예요/,/십니다/])
 const news=l.steps.find(s=>s.display==='어머니가 오세요.')
 const request=l.steps.find(s=>s.display==='어머니, 오세요.')
 assert(news&&request&&news.gloss!==request.gloss,'L185: distinguish subject and direct address')
 assert(!news.gloss.includes('请')&&request.gloss.includes('请'),'L185: not two imperatives')
 for(const a of answers(l)){
  // Only target explicit one-subject errors in this drill. A first-person
  // TOPIC does not by itself preclude an honored subject elsewhere.
  assert.doesNotMatch(a,/(?:^|\. )(?:저는|제가) (?:한국어를 |아침에 |어제 )?(?:가르치|가|오|출근하)(?:세요|셨어요|십니다|셨습니다)\.|살으세요|살세요|커피가 나오셨/u,'L185: avoid misplaced honorific')
  assert.match(a,/^(?:선생님이|아버지가|어머니가) [가-힣 ]+(?:세요|십니다)\. 어제 [가-힣 ]+(?:셨어요|셨습니다)\.$/u,'L185: present then past report')
 }
}
function checkSpecialWords(l){
 covers(l,[/계세요/,/시간이 있으세요/,/드세요|드시다/,/주무시다|주무세요/,/말씀하/,/께서/])
 const words=[...l.vocabNew.map(w=>w.ko),core(l),...l.layers.deepDive.map(d=>d.body),...l.faq.map(f=>f.a)].join(' ')
 for(const w of ['진지','댁','성함','연세','편찮','돌아가시'])assert(words.includes(w),'L186: special word '+w)
 assert(l.vocabNew.some(w=>w.ko==='성함'),'L186: distinguish honorific name reading')
 for(const t of tasks(l))for(const a of t.accepted){
  assert.doesNotMatch(a,/시간(?:이|은|도)? 계세요|(?:이|가)께서/u,'L186: possession or stacked subject marker')
  assert.match(a,/에 계세요[?.]/u,'L186: honor location')
  assert.match(a,/시간이 있으세요[?.]/u,'L186: honor possession')
  // The prompt supplies an ordinary two-turn dialogue. Keep both turns in
  // order; changing the person, time, or place is not an honorific upgrade.
  const ordinary=t.prompt.match(/[가-힣]+(?:이|가) [가-힣 ]+있어요\? 네, [가-힣 ]+있어요\./u)
  assert(ordinary,'L186: supply both ordinary turns')
  const upgraded=ordinary[0].replace(/(?:이|가) /u,'께서 ').replace('에 있어요','에 계세요').replace('시간이 있어요','시간이 있으세요')
  assert.equal(a,upgraded,'L186: keep ordinary dialogue content')
 }
}
function checkHome(l){
 covers(l,[/오빠/,/형/,/언니/,/누나/,/여동생/,/남동생/,/男/,/女/])
 const changes=l.checks.map(c=>[c.prompt,c.choices.find(o=>o.correct).text])
 const at=(cue,correction)=>changes.findIndex(([p,a])=>cue.test(p)&&correction.test(a))
 const self=at(/自己|저는|제가|本人/,/어요|아요|습니다|해요|예요|이에요|가요|봐요|와요|입니다/u)
 const thing=at(/家具|沙发|桌|椅|床|소파|탁자|침대|책상|의자/,/있어요|있습니다/u)
 const time=at(/时间|시간/,/있으세요|있으십니다/u)
 assert(![self,thing,time].includes(-1)&&new Set([self,thing,time]).size===3,'L187: three separate self, object and possession repairs')
 // Speaker gender selects older sibling terms, not younger sibling terms.
 const older={女生:{哥哥:'오빠가',姐姐:'언니가'},男生:{哥哥:'형이',姐姐:'누나가'}}
 const younger={弟弟:'남동생이',妹妹:'여동생이'}
 const family=new Set()
 for(const t of tasks(l)){
  const sex=t.prompt.match(/女生|男生/u)?.[0]
  const kin=t.prompt.match(/哥哥|姐姐|弟弟|妹妹/u)?.[0]
  const person=younger[kin]??older[sex]?.[kin]
  assert(person,'L187: clear family relationship and viewpoint')
  family.add(person)
  for(const a of t.accepted){
   assert(a.startsWith(person+' '),'L187: match sibling to speaker '+t.id)
   assert.match(a,/ (?:방|거실)에 있어요\. (?:아버지|어머니|할머니|할아버지)께서 (?:침대|탁자|소파) (?:옆|앞|뒤)에 계세요\.$/u,'L187: ordinary sibling position and respectful elder position')
  }
 }
 assert.equal(family.size,6,'L187: cover all six sibling forms')
}

const objectives=[checkRequests,checkProhibition,checkSuggestion,checkRestaurant,checkDirections,checkHonorific,checkSpecialWords,checkHome]
export function checkUnitTwelve(lessons){
 assert.deepEqual(lessons.map(l=>l.lessonNo),[180,181,182,183,184,185,186,187],'U1.12: exact lesson sequence')
 assert.deepEqual(lessons.map(l=>l.lessonId),ids,'U1.12: stable lesson IDs')
 for(const [i,l] of lessons.entries()){
  checkBasics(l)
  objectives[i](l)
  for(const v of l.vocabLedger??[]){
   if(v.role==='productive'&&/^v[1-9]/.test(v.firstRequired??'')){
    assert(v.needsExposure===true&&l.repairVariants.some(t=>t.id===v.firstRequired&&t.use),
     'L'+l.lessonNo+': productive variant must remain reachable after a perfect first attempt: '+v.ko)
   }
  }
 }
}

export function testUnitTwelveMutations(stage){
 const lessons=stage.filter(l=>l.lessonNo>=180&&l.lessonNo<=187)
 checkUnitTwelve(lessons)
 function reject(no,change,reason){
  const unit=structuredClone(lessons)
  change(unit[no-180])
  assert.throws(()=>checkUnitTwelve(unit),reason,'U1.12 mutation not caught: '+no+' '+reason)
 }
 reject(180,l=>l.revisit[0].accepted.push('창문을 열으세요.'),/request spelling/)
 reject(180,l=>delete l.vocabLedger.find(v=>v.ko==='열다').needsExposure,/productive variant must remain reachable/)
 reject(181,l=>l.production.accepted.push('여기에서 먹지마세요.'),/spaced prohibition/)
 reject(181,l=>l.revisit[2].accepted.push('안 가세요.'),/spaced prohibition/)
 reject(182,l=>l.repairVariants[0].accepted.push('창문을 열을까요?'),/suggestion spelling/)
 reject(182,l=>l.production.accepted.push('같이 갑시다.'),/elicit a question/)
 reject(183,l=>l.production.accepted.push('불고기 이 인분 주세요.'),/both constraints/)
 reject(183,l=>{
  const menu=l.steps.find(s=>s.diagram?.some(row=>Array.isArray(row)&&row[0].includes('두부')))
  menu.diagram=menu.diagram.filter(row=>!Array.isArray(row)||!row[0].includes('두부'))
 },/price must eliminate/)
 reject(183,l=>l.production.prompt=l.production.prompt.replace(/16,?000/g,'13000'),/budget/)
 reject(184,l=>{
  const map=l.steps.find(s=>s.diagram?.[0]==='matrix'&&s.diagram.slice(2).flat().some(c=>c.includes('사거리')))
  map.diagram=structuredClone(map.diagram)
  map.diagram[3].reverse()
 },/visible map must match/)
 reject(184,l=>l.routePractice.evidence=true,/not hearing evidence/)
 reject(184,l=>l.routePractice.prompts.find(p=>p.destination==='학교').destination='공원',/heard direction/)
 reject(184,l=>l.production.accepted[0]=l.production.accepted[0].replace(/왼쪽|오른쪽/,d=>d==='왼쪽'?'오른쪽':'왼쪽'),/reverse route/)
 reject(185,l=>l.production.accepted.push('저는 한국어를 가르치세요.'),/misplaced honorific/)
 reject(185,l=>l.steps.find(s=>s.display==='어머니, 오세요.').display='어머니가 오세요.',/subject and direct address/)
 reject(186,l=>l.vocabNew.find(w=>w.ko==='성함').reading='[성함]',/reading: 성함/)
 reject(186,l=>l.production.accepted[0]=l.production.accepted[0].replace('할아버지','할머니'),/keep ordinary dialogue/)
 reject(186,l=>l.revisit[2].accepted.push('교수님께서 오늘 시간이 계세요?'),/possession or stacked/)
 reject(187,l=>l.production.accepted[0]=l.production.accepted[0].replace('오빠가','형이'),/match sibling/)
 reject(187,l=>l.revisit[0].accepted[0]=l.revisit[0].accepted[0].replace('계세요','있어요'),/respectful elder/)
 reject(187,l=>l.checks=l.checks.filter(c=>!/时间|시간/.test(c.prompt)),/three separate/)
 reject(187,l=>l.repairVariants[1].use='independent-challenge',/variant credit/)
}
