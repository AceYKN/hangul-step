import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {checkSpoilers} from './stage-contract.mjs'

const ids=['l1-clinic-particles','l1-clinic-numbers-time','l1-clinic-negation-hon',
 'l1-clinic-connectors-irreg','l1-fluency-extensive-reading','l1-reading-listening-bridge']
const writers=l=>[l.production,...l.revisit,...l.repairVariants]
const countKo=s=>s.match(/[가-힣]/gu)?.length??0
const compact=s=>s.normalize('NFC').replace(/[^가-힣]/gu,'')
const toSlots=['p1','d1','d4','d11','v1','v2']
const physical=(v,rx,label)=>assert(v.accepted.length&&v.accepted.every(a=>rx.test(a)),label)

function targetPlan(l){
 const all=writers(l)
 assert.deepEqual(all.slice(0,6).map(t=>t.id),toSlots,'scheduled writing slot order')
 assert(l.production.targetId&&all.slice(0,6).every(t=>t.targetId===l.production.targetId),
  'same precise target in production, delayed recall and repairs')
 const repair=l.repairVariants.slice(0,2)
 assert(repair.every(t=>t.use==='same-target-repair'), 'two primary repairs')
 assert(l.checks.every(c=>c.targetId&&c.targetId!==l.production.targetId),'read and write diagnostics use different targets')
 assert.equal(new Set(l.checks.map(c=>c.targetId)).size,l.checks.length,'different read diagnoses need separate targets')
 const extras=l.repairVariants.slice(2)
 assert(extras.every(t=>t.use==='independent-challenge'&&t.targetId!==l.production.targetId),
  'other skills must not become the main target')
 assert.equal(new Set(extras.map(t=>t.targetId)).size,extras.length,'separate targets for optional skills')
 if(l.lessonNo>=198){
  // The three bridges use contextualized drills. A new sentence alone
  // does not establish new-condition or new-context transfer.
  assert(repair.every(t=>t.changeType==='lexical'),'bridge drill is not transfer evidence')
  return
 }
 assert(repair.every(t=>t.changeType==='condition'||t.changeType==='context'),'same-skill fresh condition')
 switch(l.lessonNo){
  case 195:{
   for(const [i,t]of all.slice(0,6).entries())physical(t,i%2===0?/에서만 /u:/에서도 /u,'activity location with the specified focus')
   assert.deepEqual(extras.map(t=>t.targetId),
    ['particle-static-place','particle-comparison','particle-route-tool','particle-colloquial-join'],
    'other particle contexts remain available but separately scored')
   physical(extras[0],/앞에 .*이 있어요\.$/u,'existential location')
   physical(extras[1],/보다 더 /u,'comparison anchor')
   physical(extras[2],/에서 .*까지 .*로 /u,'route endpoints and transport')
   physical(extras[3],/랑 같이 /u,'familiar companionship')
   assert(l.checks.length+1+l.repairVariants.length>=10,'at least ten distinct particle contexts')
   break
  }
  case 196:{
   physical(all[0],/한 시 반에 /u,'half hour is a single point')
   physical(all[1],/여덟 시 십오 분에 /u,'specified hour and minutes')
   physical(all[2],/두 시간 삼십오 분 동안 /u,'hours plus minutes measure duration')
   physical(all[3],/사십오 분 걸렸어요\.$/u,'elapsed minutes')
   physical(all[4],/여섯 시 사십오 분에 /u,'new point of time')
   physical(all[5],/두 시간 동안 /u,'duration repair')
   assert.deepEqual(extras.map(t=>t.targetId),['time-calendar-month-six','time-calendar-month-ten','time-counter-twenty'],
    'calendar and counter drills are not evidence of time-point retention')
   physical(extras[0],/^유월 /u,'irregular June form')
   physical(extras[1],/^시월 /u,'irregular October form')
   physical(extras[2],/스무 장을 /u,'prenominal 20 form')
   break
  }
  case 197:{
   for(const t of all.slice(0,6))physical(t,/(?:공부를|산책을|요리를|일을|수영을|청소를) 안 (?:해요|했어요|할 거예요)\.$/u,
    'short voluntary negation with an activity noun')
   assert.deepEqual(extras.map(t=>t.targetId),
    ['explicit-impossibility','person-location-vs-availability','short-unable-past','polite-optional-invitation','whole-verb-short-negation'],
    'honorifics, ability and proposals cannot earn voluntary-negation credit')
   physical(extras[0],/볼 수 없어요\.$/u,'ability dependent noun separated')
   physical(extras[1],/계세요\. .*있으세요\.$/u,'respectful location and possession are distinct')
   physical(extras[2],/못 갔어요\.$/u,'constraint')
   physical(extras[3],/갈까요\?$/u,'invitation asks')
   physical(extras[4],/안 좋아해요\.$/u,'negation of whole verb')
  }
 }
}
function listening(l){
 const s=l.audioPractice
 assert(s?.source==='tts'&&s.evidence===false,'TTS must not be human listening evidence')
 assert.equal(s.items.length,2,'two independent listening clips')
 assert.equal(new Set(s.items.map(t=>t.id)).size,2,'separate listening item identity')
 assert.equal(new Set(s.items.map(t=>compact(t.script))).size,2,'two distinct scripts')
 for(const t of s.items){
  assert.equal(t.choices.some(o=>/[가-힣]/u.test(o.label)),false,'Chinese-only listening options, no Korean transcript before listening')
  const squeeze=x=>x.normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'')
  assert(t.choices[t.correctIndex]&&t.choices.every(o=>!squeeze(t.prompt).includes(squeeze(o.label))),
   'listening prompt must not disclose an option')
 }
}
function sidecars([,clock,editing,,stories,bridge]){
 for(const l of [clock,stories,bridge])listening(l)
 assert.equal(clock.checks.length+1+clock.revisit.length+clock.audioPractice.items.length,8,'time clinic contains eight mixed prompts')
 const [a,b]=clock.audioPractice.items
 assert.deepEqual(a.choices[a.correctIndex].label,'下午五点见；两个小时','infer final start and elapsed time')
 assert.deepEqual(b.choices[b.correctIndex].label,'六月十四日；下午三点四十分','do not confuse friend’s birthday or initial suggestion')
 assert.match(a.script,/다섯 시에 도서관에서 만나요.+두 시간 동안/u)
 assert.match(b.script,/유월 십사 일.+세 시 사십 분에/u)

 const e=editing.repairPractice
 assert(e?.evidence===false&&e.kind==='eight-repair-cues'&&e.version===1,'editing workspace is not course evidence')
 const repairs=e.groups.flatMap(g=>g.lines)
 assert.deepEqual(repairs.map(t=>t.id),Array.from({length:8},(_,i)=>'repair-'+(i+1)),'eight distinct exact corrections')
 const contrasts=[[/ 못 /u,/ 안 /u],[/ 안 /u,/ 못 /u],[/을수 /u,/을 수 /u],[/안해요/u,/안 해요/u],
  [/에 있으세요/u,/에 계세요/u],[/시간이 계세요/u,/시간이 있으세요/u],[/갑시다/u,/갈까요/u],
  [/좋아 안 해요/u,/안 좋아해요/u]]
 for(const [i,t]of repairs.entries()){
  const [before,after]=contrasts[i]
  assert(before.test(t.error)&&after.test(t.answer),'exact teaching contrast '+t.id)
  assert(!t.context.includes(t.answer)&&!t.reason.includes(t.answer),'standalone edited line is not an always-visible answer')
 }
 const s=stories.extensivePractice
 assert(s?.officialEvidence===false&&s.version===1,'retell is unscored self-check')
 assert.equal(s.checks.length,2,'two separated retells')
 assert.deepEqual(s.clips,stories.audioPractice.items,'retell and listening share the same story, not another hidden version')
 assert.deepEqual(new Set(s.checks.map(t=>t.clipId)),new Set(stories.audioPractice.items.map(t=>t.id)))
 for(const t of s.checks)assert.equal(t.items.length,3,'three unscored facts per story')
 for(const t of stories.audioPractice.items)assert(countKo(t.script)>=100&&countKo(t.script)<=120,'story length in Hangul syllable blocks')

 const r=bridge.readingPractice
 assert(r?.officialEvidence===false&&r.version===1,'reading workspace is not listening evidence')
 assert.equal(r.items.length,2,'two separate new texts')
 for(const t of r.items)assert(countKo(t.text)>=100&&countKo(t.text)<=120,'reading passage length in Hangul syllable blocks')
 const four=[...r.items.map(t=>t.text),...bridge.audioPractice.items.map(t=>t.script)]
 assert.equal(new Set(four.map(compact)).size,4,'reading cannot show either hidden listening script')
}

// Actual classroom projection and scheduling, not a parallel model invented
// by the test. A D0 error and eventual correct extra cannot credit another skill.
function engine(){
 const files=['retrieval','ime','curriculum-notices','curriculum-repair','curriculum-packet','curriculum-practice']
 const src=files.map(f=>readFileSync(new URL('../../src/'+f+'.js',import.meta.url),'utf8')).join('\n;')
 const marker='return Object.freeze({catalog,stage})'
 assert.equal(src.split(marker).length,2,'classroom projection test hook')
 return runInNewContext(src.replace(marker,'return Object.freeze({catalog,stage,classroom})')+
  '\n;({R:HangulRetrieval,project:createCurriculumPackets(null,()=>{}).classroom,make:l=>createCurriculumPractice(HangulRetrieval,l,imeText)})')
}
function schedules(l,{R,project,make}){
 const row={stage:1,kind:'core',no:l.lessonNo,unit:l.unitId,lessonId:l.lessonId,pattern:l.focus,title:l.title}
 const L=project(l,row,new Set()),P=make(L),base=L.exercises.at(-1)
 const begin='2026-12-16',zone='Asia/Taipei'
 const stamp=base=>({lessonId:L.lessonId,pointId:base.targetId,skill:base.skill,edition:L.edition,taskId:base.id,day:begin,zone})
 const isMain=t=>t.key===R.targetKey(stamp(base))
 let state=R.createRetrievalState()
 for(const ex of L.exercises)state=R.recordAttempt(state,{...stamp(ex),correct:true}).state
 assert.equal(P.coverage.length,0,'no unmatched writing slots')
 assert.deepEqual(Array.from(P.plan(state,begin).extras.map(t=>t.taskId)),
  l.repairVariants.filter(t=>t.use==='independent-challenge'||l.vocabLedger.some(v=>v.needsExposure&&v.firstRequired===t.id)).map(t=>t.id),
  'other skills and necessary old-word practice remain opt-in extras')
 for(const [i,day]of ['2026-12-17','2026-12-20','2026-12-27'].entries()){
  const q=P.plan(state,day).tickets.find(isMain),x=L.revisit[i]
  assert(q?.taskId===x.id&&q.mode==='review'&&!q.uncovered,'must receive the scheduled fresh same-skill task')
  const result=P.submit(state,q.token,{day,zone,input:x.accepted[0]})
  assert.equal(result.category,'retention','scheduled writing records retention, not a different skill')
  state=result.state
 }
 state=R.recordAttempt(R.createRetrievalState(),{...stamp(base),correct:false}).state
 const fix=P.plan(state,begin).tickets.find(isMain)
 assert(fix?.taskId==='p1'&&fix.mode==='correction','first correct the missed task')
 const correction=P.submit(state,fix.token,{day:begin,zone,input:base.accepted[0]})
 assert.equal(correction.transfer,false,'no credit for correcting the same task')
 const test=P.plan(correction.state,begin).tickets.find(isMain)
 assert(test?.taskId==='v1'&&test.mode==='repair','offer a separately authored repair, not an optional skill')
 const result=P.submit(correction.state,test.token,{day:begin,zone,input:L.repairVariants[0].accepted[0]})
 assert.equal(result.transfer,l.lessonNo<=197,'only genuine clinic condition/context repair earns writing transfer')
}
function noScaffoldedClinicRepair(l){
 const repair=l.repairVariants.filter(v=>v.use==='same-target-repair')
 if(l.lessonNo>197)return
 assert.equal(repair.length,2)
 const forbid={
  195:/[가-힣]|活动处|宾格|＋/u,
  196:/[가-힣]|时点单位|时间助词|活动处|＋/u,
  // Restrict required output (short negative, full location) without supplying
  // the Korean particle, negator, or exact ordered sentence skeleton.
  197:/[가-힣]|完整活动处助词|宾格|＋/u
 }[l.lessonNo]
 for(const item of repair)assert.doesNotMatch(item.prompt,forbid,'clinic repair prompt must not supply the grammatical route')
}
function content(stage){
 const unit=stage.filter(l=>l.lessonNo>=195&&l.lessonNo<=200)
 assert.deepEqual(unit.map(l=>l.lessonNo),[195,196,197,198,199,200],'U1.14 is a full contiguous unit')
 assert.deepEqual(unit.map(l=>l.lessonId),ids,'U1.14 stable IDs')
 for(const l of unit){
  assert.equal(l.unitId,'u1-14')
  assert((l.steps.map(s=>s.body).join('').match(/[\p{Script=Han}，。！？；：“”‘’（）]/gu)?.length??0)<=350,'layer 1 Chinese budget')
  assert.deepEqual(l.vocabNew.map(v=>[v.ko,v.role,v.reviewOf]),l.vocabLedger.map(v=>[v.ko,v.role,v.reviewOf]),'old-word cards and ledger agree')
  for(const v of l.vocabLedger){
   const old=stage.find(r=>r.lessonId===v.reviewOf&&r.lessonNo<l.lessonNo)
   assert(old?.vocabNew.some(word=>word.ko===v.ko),'zero-new-word unit needs an exact old headword '+v.ko)
   if(l.lessonNo<=197)assert(v.role==='receptive'&&!v.firstRequired&&!v.needsExposure,'clinic cards are refreshers')
   else if(v.firstRequired)assert([...l.checks,...writers(l)].some(t=>t.id===v.firstRequired),'old productive word has a concrete task')
  }
  targetPlan(l)
  noScaffoldedClinicRepair(l)
 }
 sidecars(unit)
 return unit
}
export function checkUnitFourteen(stage,prior){
 const unit=content(stage)
 const test=engine()
 for(const l of unit)schedules(l,test)
 checkSpoilers(stage,prior)
}
export function testUnitFourteenMutations(stage){
 const rejects=(no,change,reason)=>{
  const copy=stage.map(l=>l.lessonNo===no?structuredClone(l):l)
  change(copy.find(l=>l.lessonNo===no))
  assert.throws(()=>content(copy),reason,'reject U1.14 negative fixture '+no)
 }
 rejects(195,l=>l.repairVariants[0].prompt+='家活动处＋只、电影宾格。',/must not supply the grammatical route/)
 rejects(196,l=>l.repairVariants[0].prompt+='具体时刻后加时间助词。',/must not supply the grammatical route/)
 rejects(197,l=>l.repairVariants[0].prompt+='这里用 여기 和 에서。',/must not supply the grammatical route/)
 rejects(195,l=>l.repairVariants[0].accepted=['도서관에서 집까지 택시로 가요.'],/activity location/)
 rejects(196,l=>l.revisit[0].targetId='time-calendar-month-six',/same precise target/)
 rejects(196,l=>l.audioPractice.evidence=true,/not be human listening/)
 rejects(196,l=>l.audioPractice.items[0].correctIndex=0,/final start/)
 rejects(197,l=>l.repairVariants[0].accepted=[l.repairVariants[5].accepted[0]],/voluntary negation/)
 rejects(197,l=>l.repairPractice.groups[1].lines.pop(),/eight distinct/)
 rejects(198,l=>l.repairVariants[0].changeType='condition',/not transfer evidence/)
 rejects(198,l=>l.checks[1].targetId=l.checks[0].targetId,/separate targets/)
 rejects(199,l=>l.extensivePractice.checks[0].items.pop(),/three unscored/)
 rejects(200,l=>l.readingPractice.items[0].text=l.audioPractice.items[0].script,/length|hidden listening/)
}
