// Unit 1.13 release checks, independent of rendering. Do not use a Korean
// lemma's final letter alone to derive whether its sense inflects regularly.
// See NIKL Hangul orthography Art. 18(5)/(6), and KRDict 69471/15722/58173/24959.
import assert from 'node:assert/strict'
import {checkSpoilers,lessonPanels} from './stage-contract.mjs'

const ids=[
 'l1-irreg-b-basics','l1-irreg-b-counter','l1-scene-shopping','l1-irreg-d-basics',
 'l1-irreg-review-stage1','l1-weather-food-describe','l1-scene-phone-msg'
]
const tasks=l=>[l.production,...l.revisit,...l.repairVariants]
const forms=l=>tasks(l).flatMap(t=>t.accepted)
const raw=v=>typeof v==='string'?[v]:Array.isArray(v)?v.flatMap(raw):v&&typeof v==='object'?Object.values(v).flatMap(raw):[]
const joined=(...s)=>raw(s).join(' ')
const wordKey=s=>'|'+(s.normalize('NFC').match(/[가-힣]+/gu)??[]).join('|')+'|'
const flat=s=>s.normalize('NFC').replace(/[^가-힣]/gu,'')
const isKo=s=>typeof s==='string'&&/^[가-힣]+(?: [가-힣]+)*$/u.test(s)
const has=(p,s)=>p.tokens.includes(wordKey(s))||!!p.noCueTokens?.includes(wordKey(s))
const contains=(s,form)=>wordKey(s).includes(wordKey(form))
function cover(l,res){
 const text=joined(l.steps)
 for(const re of res)assert.match(text,re,'L'+l.lessonNo+': missing teaching step '+re)
}
function pre(l){
 const mark='L'+l.lessonNo+': '
 const prod=l.vocabNew.filter(v=>v.role==='productive'&&!v.reviewOf)
 assert(prod.length<=8,mark+'maximum eight productive words')
 const zh=l.steps.map(v=>v.body).join('').match(/[\p{Script=Han}，。！？；：、“”‘’（）《》]/gu)
 assert(zh?.length<=350,mark+'maximum 350 characters in core teaching')
 assert(l.steps.some(s=>s.diagram),mark+'missing visual model')
 for(const t of l.revisit)assert.equal(t.targetId,l.production.targetId,mark+'continue same retrieval target')
 const same=l.repairVariants.filter(t=>t.use==='same-target-repair')
 assert(same.length>=2&&same.every(t=>t.targetId===l.production.targetId),mark+'two aligned corrections')
 for(const t of same)if(t.changeType==='lexical')assert.notEqual(t.tier,'transfer',mark+'lexical repetition is not transfer')
}
const four=Object.freeze({
 '무겁다':['무거워요','무거웠어요','무거우면','무거울 거예요'],
 '춥다':['추워요','추웠어요','추우면','추울 거예요'],
 '뜨겁다':['뜨거워요','뜨거웠어요','뜨거우면','뜨거울 거예요'],
 '맵다':['매워요','매웠어요','매우면','매울 거예요'],
 '쉽다':['쉬워요','쉬웠어요','쉬우면','쉬울 거예요'],
 '덥다':['더워요','더웠어요','더우면','더울 거예요']
})
function bForms(l,panels,otherForms){
 cover(l,[/우/,/덥습니다/,/어렵지만/,/곱다/,/도와요/,/条件/,/将来/])
 const lemmas=new Set()
 const unseen=[]
 for(const t of tasks(l)){
  const m=t.prompt.match(/词典形[：:]\s*([가-힣]+다)/u)
  const expected=four[m?.[1]]
  assert(expected,'L188: known four-column stem')
  lemmas.add(m[1])
  assert.match(t.prompt,/现在.*过去.*条件.*将来/u,'L188: clear four-form order')
  assert(t.accepted.length>0&&t.accepted.every(a=>a===expected.join(' ')),'L188: four exact cells '+t.id)
  for(const form of expected){
   const hit=panels.find(p=>has(p,form))
   assert(!hit,'L188: leaked cell '+form+' in #'+hit?.n+' '+hit?.label)
   assert(!otherForms.some(a=>contains(a,form)),'L188: other answer reveals cell '+form)
   unseen.push(form)
  }
 }
 assert.equal(lemmas.size,6,'L188: six stems')
 assert.equal(new Set(unseen).size,24,'L188: independent cells')
}
function bContrast(l){
 cover(l,[/입어요/,/좁아요/,/잡다/,/씹다/,/뽑다/,/접다/,/保留|留着|不换/,/돕다|帮助|“帮”|도와요/])
 const output=forms(l).join(' ')
 for(const f of [/입어요/,/좁았어요|좁아요/,/잡아요|잡았어요/,/씹어요|씹었어요/,/뽑아요|뽑았어요/,/접어요|접었어요/,/어려워요|어려웠어요/,/무겁지만/])assert.match(output,f,'L189: expected eight mixed stems')
 for(const a of forms(l))assert.doesNotMatch(a,/이워요|조워요|이웠어요|조웠어요|어렵어요|어렵었어요/,'L189: regular vs irregular')
}
function dContrast(l){
 cover(l,[/듣고/,/들어요/,/걸어요/,/들으면/,/들을 거예요/,/길을 물어요/,/땅에 묻어요/,/옷에 묻었어요/,/닫아요/,/받다/,/믿다/,/얻다/,/싣다/,/깨닫다/])
 const output=forms(l).join(' ')
 for(const re of [/걸어요/,/들었어요/,/길을 물었어요/,/닫아요/,/받을 거예요/])assert.match(output,re,'L191: five separate scenes')
 for(const a of forms(l))assert.doesNotMatch(a,/들면|걷어요|길을 묻었어요|다라요|발을 거예요|듣었어요|들을거예요/,'L191: same shape does not imply same stem')
}
function audioScene(l){
 const label='L'+l.lessonNo+': '
 assert.equal(l.audioPractice?.source,'tts',label+'synthetic scene only')
 assert.equal(l.audioPractice.evidence,false,label+'never listening evidence')
 assert.equal(l.audioPractice.items.length,2,label+'two scenes')
 assert.equal(new Set(l.audioPractice.items.map(i=>i.id)).size,2,label+'distinct listening IDs')
 assert.equal(new Set(l.audioPractice.items.map(i=>flat(i.script))).size,2,label+'distinct listening scripts')
 assert(!l.practiceOnly?.length,label+'avoid stale second copy of dialogue')
 for(const i of l.audioPractice.items){
  const correct=i.choices[i.correctIndex]
  assert(correct,label+'one selectable answer')
  const normalize=s=>s.normalize('NFC').replace(/[\s,.，。]/gu,'')
  assert(!normalize(i.prompt).includes(normalize(correct.label)),label+'prompt gives away option')
  for(const key of ['script','translation','prompt'])assert(typeof i[key]==='string'&&i[key].length>0,label+key)
  assert.match(i.script,/^[가-힣0-9]+(?:[.?,]? [가-힣0-9]+)*[.?]?$/u,label+'audio is orthography')
 }
 // Interpretation of authored content; media duration/decoding and real listener
 // evidence have separate gates, not inferred from counts here.
 if(l.lessonNo===190){
  cover(l,[/입어 봐도 돼요/,/다른 사이즈/,/깎아 주세요/,/万/,/市场/,/百货商店|便利店/])
  assert(l.audioPractice.items.some(i=>/颜色|色/.test(i.prompt)&&/尺码/.test(i.prompt)&&/价格|价钱/.test(i.prompt)),label+'color/size/price')
  assert(l.audioPractice.items.some(i=>/最后/.test(i.prompt)&&/议价|降价|折扣/.test(i.prompt)),label+'sale vs list price')
 }else{
  cover(l,[/여보세요/,/씨/,/계세요/,/잘 안 들려요/,/전화 잘못 거셨습니다/,/营业|商店/,/包裹|快递/])
  const reading=l.readingPractice
  assert(reading?.officialEvidence===false&&reading.items.length===2,label+'two readable written notices')
  const scenes=reading.items
  assert.equal(new Set(scenes.map(n=>n.id)).size,2,label+'distinct notices')
  assert(scenes.some(n=>/가게 안내|점심시간/.test(n.text))&&scenes.some(n=>/택배|소포/.test(n.text)),label+'shop and parcel notices')
  for(const n of scenes){
   assert.match(n.text,/[가-힣]+[.?!] .+[가-힣]+[.?!]$/u,label+'Korean notice, not a translated clue')
   assert(n.choices?.[n.correctIndex],label+'one correct action')
   assert(!n.prompt.includes(n.choices[n.correctIndex].label),label+'question reveals action')
   assert(n.choices.every(o=>o.feedback?.trim()),label+'explain each action')
  }
  for(const i of l.audioPractice.items)assert.match(i.prompt,/做什么|行动|怎么|带|安排|去|联系/u,label+'extract an action, not a vague gist')
 }
}
const tenRows=Object.freeze({
 'regular-verb':['읽다','읽어요','읽었어요','읽으면','읽을 거예요'],
 'eu-large':['크다','커요','컸어요','크면','클 거예요'],
 'eu-expensive':['비싸다','비싸요','비쌌어요','비싸면','비쌀 거예요'],
 'l-long':['길다','길어요','길었어요','길면','길 거예요'],
 'b-pleasant':['반갑다','반가워요','반가웠어요','반가우면','반가울 거예요'],
 'b-pick':['뽑다','뽑아요','뽑았어요','뽑으면','뽑을 거예요'],
 'd-walk':['걷다','걸어요','걸었어요','걸으면','걸을 거예요'],
 'd-ask':['묻다','물어요','물었어요','물으면','물을 거예요'],
 'd-bury':['묻다','묻어요','묻었어요','묻으면','묻을 거예요'],
 'd-close':['닫다','닫아요','닫았어요','닫으면','닫을 거예요']
})
function morphology(l){
 const p=l.morphologyPractice
 assert(p?.version===1,'L192: ten-row morphology workspace')
 assert.equal(p.rows.length,10,'L192: ten rows')
 const ids=p.columns.map(x=>x.id)
 assert.equal(new Set(ids).size,4,'L192: four productive columns')
 const specialties=[/现在|礼貌/,/过去/,/条件/,/将来|预测/]
 for(const [i,c]of p.columns.entries())assert.match(c.label,specialties[i],'L192: visible four-column labels')
 const used=new Set()
 const cues=[p.title,p.instructions,p.columns.map(c=>c.label),...p.rows.map(r=>[r.lemma,r.meaning,r.context])]
 const solutions=[]
 for(const r of p.rows){
  assert(!used.has(r.id),'L192: duplicate row')
  used.add(r.id)
  assert(typeof r.context==='string'&&r.context.trim()&&typeof r.meaning==='string'&&r.meaning.trim(),'L192: cue includes context and meaning')
  assert(Number.isInteger(r.backStep)&&r.backStep>=1&&r.backStep<=l.steps.length,'L192: useful correction anchor')
  assert.deepEqual(r.cells.map(c=>c.columnId),ids,'L192: four cells in column order')
  assert.deepEqual([r.lemma,...r.cells.map(c=>c.answer)],tenRows[r.id],'L192: correct form for intended sense '+r.id)
  if(r.id==='d-ask')assert.match(r.meaning+r.context,/问/u,'L192: disambiguate ask')
  if(r.id==='d-bury')assert.match(r.meaning+r.context,/埋/u,'L192: disambiguate bury')
  if(r.id==='d-walk')assert.match(r.meaning+r.context,/步|走/u,'L192: disambiguate walk')
  for(const [i,c]of r.cells.entries()){
   const a=c.answer
   assert(isKo(a),'L192: orthographic cell without instructions')
   const isPast=a.endsWith('어요')&&(a.charCodeAt(a.length-3)-0xac00)%28===20  // ㅆ coda
   assert([(a.endsWith('요')&&!isPast&&!a.endsWith(' 거예요')),isPast,a.endsWith('면'),a.endsWith(' 거예요')][i],'L192: distinct column ending')
   assert(typeof c.why==='string'&&c.why.trim(),'L192: cell feedback')
   assert(!cues.some(cue=>raw(cue).some(s=>contains(s,a))),'L192: worksheet cue shows cell '+a)
   solutions.push({r,c})
  }
 }
 assert.equal(new Set(solutions.map(x=>wordKey(x.c.answer))).size,40,'L192: duplicated worksheet answer')
 for(const {r,c} of solutions){
  assert(!solutions.some(other=>other.r!==r&&contains(other.c.why,c.answer)),'L192: feedback reveals another row cell '+c.answer)
 }
 // A previously demonstrated conjugation can be valid rehearsal in a new
 // context, but this worksheet is not a new official mastery measure.
 assert(!p.evidence&&!p.officialEvidence,'L192: workspace not official evidence')
}
function writing(l,visible){
 const p=l.writingPractice
 cover(l,[/입다/,/신다/,/쓰다/,/끼다/,/매다/,/메다/,/甜/,/咸/,/淡/,/苦/,/酸/,/辣/])
 assert(p?.id==='weather-diary'&&p.officialEvidence===false,'L193: self-assessed diary only')
 assert.deepEqual(p.targetLength,{min:70,max:90,unit:'hangul-syllables'},'L193: length reminder, not character-score')
 assert(Array.isArray(p.plan)&&p.plan.length>=3,'L193: practical outline before writing')
 const checks=p.criteria.map(c=>[c.question,c.howToFix].join(' '))
 for(const re of [/季节|天气/,/衣服|穿戴|活动/,/食物|口味/,/空格|分写/,/接续|词尾|变形/]){
  assert(checks.some(c=>re.test(c)),'L193: diagnostic criterion '+re)
 }
 assert(p.criteria.every(c=>typeof c.question==='string'&&c.question.trim()&&typeof c.howToFix==='string'&&c.howToFix.trim()),'L193: actionable criteria')
 assert(Array.isArray(p.revisionNotes)&&p.revisionNotes.length>=2,'L193: explain why revisions work')
 const example=flat(p.example.text),draft=flat(p.initialDraft.text)
 assert(example.length>=70&&example.length<=90,'L193: actual model length')
 assert(draft.length>0&&example!==draft,'L193: distinguish first draft from revision')
 // Neither a whole paragraph nor a complete reasoning sentence should appear
 // on the blank-draft screen (individual vocabulary and chunks may be taught).
 const fullPrompts=[p.title,p.prompt,p.plan,p.criteria.map(c=>c.question)]
 for(const passage of [p.initialDraft.text,p.example.text]){
  assert(flat(passage).length>0,'L193: actual Korean sample')
  for(const s of passage.split(/[.?!]/u).map(v=>v.trim()).filter(v=>flat(v).length>=7)){
   assert(!fullPrompts.some(v=>raw(v).some(t=>contains(t,s))),'L193: open writing cue leaks sentence '+s)
  }
  assert(!visible.some(panel=>has(panel,passage)),'L193: paragraph visible before studio')
 }
}

// Extras are practice only, but their hidden and revealed text must not answer
// a canonical write slot from this or another lesson. Mirror in memory so no
// host needs a duplicate curriculum source just to get the standard scan.
export function indexUnitThirteenSidecars(lessons){
 return lessons.map(l=>{
  const extra=[]
  if(l.morphologyPractice)extra.push({id:'morphology-workspace',workspace:l.morphologyPractice})
  if(l.readingPractice)extra.push({id:'notice-practice',workspace:l.readingPractice})
  if(l.writingPractice)extra.push({id:'writing-workspace',workspace:l.writingPractice})
  return extra.length?{...l,practiceOnly:[...(l.practiceOnly??[]),...extra]}:l
 })
}
export function checkUnitThirteen(stage,prior){
 const unit=stage.filter(l=>l.lessonNo>=188&&l.lessonNo<=194)
 assert.deepEqual(unit.map(l=>l.lessonNo),[188,189,190,191,192,193,194],'U1.13 complete sequence')
 assert.deepEqual(unit.map(l=>l.lessonId),ids,'U1.13 stable IDs')
 for(const l of unit){
  assert.equal(l.unitId,'u1-13')
  pre(l)
  assert.equal(new Set(l.checks.map(c=>c.targetId??c.id)).size,l.checks.length,
   'L'+l.lessonNo+': different diagnosis checks require distinct recognition targets')
 }
 bContrast(unit[1])
 audioScene(unit[2])
 dContrast(unit[3])
 audioScene(unit[6])
 const visible=[...prior.panels,...stage.flatMap(l=>lessonPanels(l))]
 const supplementals=indexUnitThirteenSidecars(stage)
 const allVisible=[...prior.panels,...supplementals.flatMap(l=>lessonPanels(l))]
 bForms(unit[0],allVisible,stage.filter(l=>l.lessonNo!==188).flatMap(forms))
 morphology(unit[4])
 writing(unit[5],visible)
 checkSpoilers(supplementals,prior)
}

export function testUnitThirteenMutations(stage,prior){
 const l=no=>stage.find(x=>x.lessonNo===no)
 const u188=l(188)
 assert(u188&&l(194),'U1.13 missing release content')
 function rejects(no,change,why){
  const current=stage.map(l=>l.lessonNo===no?structuredClone(l):l)
  change(current.find(l=>l.lessonNo===no))
  assert.throws(()=>checkUnitThirteen(current,prior),why,'U1.13 negative check #'+no)
 }
 const cell=u188.production.accepted[0].split(' ')[0]
 const future=u188.production.accepted[0].split(' ').slice(-2).join(' ')
 rejects(188,l=>{l.steps[2].body+=' '+cell+'。'},/leaked cell/)
 rejects(188,l=>l.production.accepted[0]=l.production.accepted[0].replace(' 거예요','거예요'),/four exact cells/)
 rejects(189,l=>l.revisit[1].targetId='elsewhere',/continue same retrieval target/)
 rejects(190,l=>l.audioPractice.evidence=true,/never listening evidence/)
 rejects(190,l=>l.audioPractice.items[0].prompt+=' '+l.audioPractice.items[0].choices[l.audioPractice.items[0].correctIndex].label,/prompt gives away option/)
 rejects(191,l=>l.checks[1].targetId=l.checks[0].targetId,/distinct recognition targets/)
 rejects(191,l=>l.production.accepted.push('일요일에 공원에서 걷어요.'),/same shape/)
 rejects(192,l=>l.morphologyPractice.rows[1].cells[3].answer=future,/leaked cell/)
 rejects(192,l=>{
  const d=l.morphologyPractice.rows.find(r=>r.id==='d-walk')
  d.cells[2].answer='걸면'
 },/correct form for intended sense/)
 rejects(192,l=>l.morphologyPractice.rows[0].context+=' '+l.morphologyPractice.rows[0].cells[0].answer,/worksheet cue shows cell/)
 rejects(192,l=>l.morphologyPractice.rows[0].cells[0].why+=' '+l.morphologyPractice.rows[1].cells[0].answer,/feedback reveals another row/)
 rejects(193,l=>l.writingPractice.officialEvidence=true,/self-assessed diary only/)
 rejects(193,l=>l.writingPractice.example.text='오늘 날씨가 좋아요.',/actual model length/)
 rejects(193,l=>l.writingPractice.prompt+=' '+l.writingPractice.example.text,/open writing cue leaks sentence/)
 rejects(194,l=>l.audioPractice.items[1].script=l.audioPractice.items[0].script,/distinct listening scripts/)
 rejects(194,l=>l.readingPractice.items.pop(),/two readable written notices/)
}
