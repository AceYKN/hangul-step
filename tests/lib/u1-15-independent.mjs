// Independent origin/main #200 → frozen U1.15 release-candidate source audit.
// Recovered after cloud reconnect; R2 adaptations require a fresh run.
import assert from 'node:assert/strict'
import {checkSpoilers,lessonPanels} from './stage-contract.mjs'
import {stageOnePlan,checkStageOneDependencies} from './stage1-prerequisites.mjs'
const tasks=l=>[l.production,...l.revisit,...l.repairVariants]
const raw=v=>typeof v==='string'?[v]:Array.isArray(v)?v.flatMap(raw):v&&typeof v==='object'?Object.values(v).flatMap(raw):[]
const compact=s=>s.normalize('NFC').replace(/[^가-힣]/gu,'')
const token=s=>'|'+(s.normalize('NFC').match(/[가-힣]+/gu)??[]).join('|')+'|'
const key=v=>v.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const text=x=>typeof x==='string'&&!!x.trim()
const ids=['l1-topik-listen-intro','l1-topik-read-intro','l1-topik-mini-mock','l1-write-capstone','l1-speak-capstone','stage1-capstone']
const fields=(id,stem,options=[])=>({id,prompt:raw(stem).join('。'),options})
const trained={pbt:{listeningItems:30,readingItems:40,totalMinutes:100,maxScore:200},
 ibt:{listeningItems:26,readingItems:26,totalMinutes:70,maxScore:400}}
const bItems=b=>b.sections?.flatMap(x=>x.items)??b.items
const script=i=>i.audio?.script.map(t=>t.text).join(' ')
const tab=i=>i.table?[i.table.title,i.table.columns,i.table.rows]:[]
const histogram=items=>items.reduce((out,i)=>(out[i.type]=(out[i.type]??0)+1,out),{})
// Authoritative test oracle for the seven signed-off original picture prompts.
// Tuple roles are linguistic, not SVG draw order: [moving/located thing, reference thing].
const pictureCases = new Map([
 [201, new Map([
  ['l201-08',{kind:'position',subject:'book',reference:'bag',answer:'right',cue:'책이 가방 오른쪽에 있어요.'}],
  ['l201-09',{kind:'quantity',subject:'bottle',answer:2,cue:'물 두 병을 주세요.'}],
  ['l201-10',{kind:'position',subject:'cup',reference:'book',answer:'down',cue:'컵이 책 밑에 있어요.'}]
 ])],
 [203, new Map([
  ['l203-12',{kind:'position',subject:'pencil',reference:'book',answer:'up',cue:'연필이 책 위에 있어요.'}],
  ['l203-13',{kind:'quantity',subject:'apple',answer:3,cue:'사과 세 개 주세요.'}],
  ['l203-14',{kind:'position',subject:'bag',reference:'door',answer:'left',cue:'가방이 문 왼쪽에 있어요.'}],
  ['l203-15',{kind:'quantity',subject:'cup',answer:4,cue:'커피 네 잔 주세요.'}]
 ])]
])
const pictureWords={
 zh:{book:'书',bag:'包',bottle:'水瓶',cup:'杯子'},
 ko:{book:'책',bag:'가방',cup:'컵',pencil:'연필',apple:'사과',door:'문'}
}
const pictureDirection=new Map([
 ['left',{zh:'左边',ko:'왼쪽'}],['right',{zh:'右边',ko:'오른쪽'}],
 ['up',{zh:'上方',ko:'위'}],['down',{zh:'下方',ko:'밑'}]
])
const koreanCounters=['','한','두','세','네']
function checkPicture(lessonNo,i,n,s){
 const e=pictureCases.get(lessonNo)?.get(i.id)
 assert(e,n+' known picture task')
 assert.equal(i.visualDimension,e.kind,n+' picture dimension')
 assert.equal(s,e.cue,n+' picture transcript semantics')
 const locale=lessonNo===201?'zh':'ko', words=pictureWords[locale]
 const seen=new Set()
 for(const [j,p] of i.options.entries()){
  const v=p.visual, option=n+' option '+(j+1)
  assert.deepEqual(v.viewBox,[100,72],option+' picture viewBox')
  assert(Array.isArray(v.objects)&&v.objects.every(k=>['book','bag','bottle','cup','pencil','apple','door'].includes(k.token)&&
   Number.isFinite(k.x)&&Number.isFinite(k.y)&&k.x>=0&&k.x<=100&&k.y>=0&&k.y<=72),option+' valid picture tokens')
  assert.equal(new Set(v.objects.map(({x,y})=>x+','+y)).size,v.objects.length,option+' picture objects not stacked')
  let meaning,label
  if(e.kind==='quantity'){
   assert(v.objects.every(o=>o.token===e.subject),option+' picture counted object')
   meaning=v.objects.length
   assert(meaning>=1&&meaning<=4,option+' picture count 1 to 4')
   label=locale==='zh'?words[e.subject]+meaning+'个':words[e.subject]+' '+koreanCounters[meaning]+' 개'
   assert.equal(p.label,label,option+' accessible quantity')
  }else{
   const subject=v.objects.find(k=>k.token===e.subject),reference=v.objects.find(k=>k.token===e.reference)
   assert(v.objects.length===2&&subject&&reference,option+' picture subject/reference roles')
   const dx=subject.x-reference.x,dy=subject.y-reference.y
   assert((dx===0)!==(dy===0),option+' picture unambiguous axis')
   meaning=dx===0?(dy>0?'down':'up'):(dx>0?'right':'left')
   const direction=pictureDirection.get(meaning)[locale]
   label=locale==='zh'?words[e.subject]+'在'+words[e.reference]+direction:words[e.reference]+' '+direction+'에 '+words[e.subject]
   assert.equal(p.label,label,option+' accessible direction and roles')
  }
  assert(!seen.has(meaning),option+' picture counterexample duplicated')
  seen.add(meaning)
  if(j===i.correctIndex)assert.equal(meaning,e.answer,option+' picture key must match spoken meaning')
 }
 assert.deepEqual(seen,new Set(e.kind==='quantity'?[1,2,3,4]:pictureDirection.keys()),n+' four picture counterexamples')
}
export function checkUnitFifteen(stage,prior,{banks,writing,speaking,capstone,repairKeys}){
 const unit=stage.filter(l=>l.lessonNo>=201&&l.lessonNo<=206)
 assert.deepEqual(unit.map(l=>l.lessonNo),[201,202,203,204,205,206])
 assert.deepEqual(unit.map(l=>l.lessonId),ids)
 assert(unit.every(l=>l.unitId==='u1-15'))
 checkStageOneDependencies(unit,stageOnePlan(prior.foundationIds))
 for(const l of unit)for(const v of l.vocabNew){
  const old=stage.find(p=>p.lessonId===v.reviewOf&&p.lessonNo<l.lessonNo)
  assert(old&&(old.vocabNew.some(w=>w.ko===v.ko)||raw(old.steps).some(s=>token(s).includes(token(v.ko)))),v.ko+' did not appear in referenced review lesson')
 }
 const [listen,read,mock]=banks.lessons
 assert.equal(banks.origin,'original')
 assert.equal(banks.officialEvidence,false)
 assert.deepEqual(banks.lessons.map(l=>l.lessonNo),[201,202,203])
 assert.equal(listen.mode,'untimed');assert.equal(read.mode,'untimed')
 assert.deepEqual(histogram(listen.items),{reply:3,place:2,theme:2,picture:3})
 assert.deepEqual(histogram(read.items),{theme:3,blank:3,notice:3,detail:3})
 assert.deepEqual(mock.sections.map(s=>[s.skill,s.count,s.items.length]),[['listen',15,15],['read',20,20]])
 assert.deepEqual(mock.timer.defaultSeconds,{listen:720,read:1080})
 assert.deepEqual(new Set(mock.timer.choices),new Set(['untimed','extended','timed-practice']))
 assert.equal(mock.timer.extendedMultiplier,1.5)
 assert.equal(mock.timer.officialEquivalence,false)
 assert.equal(mock.completion,'after-track-submit-only')
 assert.deepEqual(mock.evidencePolicy,{unfinished:'unanswered',audioMissing:'unmeasured',replayedOrRevealed:'practice-only',combineUnavailable:false,allowStageUnlock:false})
 const seen=new Set(),hidden=[],extra=new Map(),byNo=new Map(stage.map(l=>[l.lessonNo,l]))
 function see(i){assert(!seen.has(i.id),i.id+' duplicate');seen.add(i.id)}
 for(const b of banks.lessons){
  assert.equal(b.officialEvidence,false)
  const out=[]
  assert.deepEqual(new Set(bItems(b).filter(i=>i.type==='picture').map(i=>i.id)),new Set(pictureCases.get(b.lessonNo)?.keys()??[]),b.lessonNo+' original picture task coverage')
  for(const i of bItems(b)){
   see(i); const n=b.lessonNo+':'+i.id,o=i.options
   assert(o.length===4&&Number.isInteger(i.correctIndex)&&o[i.correctIndex],n+' four options')
   assert(o.every(x=>text(x.label))&&new Set(o.map(x=>key(x.label))).size===4,n+' choices distinct')
   assert(i.distractors.length===4&&i.distractors.every(text)&&text(i.why),n+' per-option feedback')
   assert(i.review.every(x=>byNo.has(x)&&x<=b.lessonNo)&&i.review.some(x=>x<b.lessonNo),n+' known and earlier review')
   assert(!key(i.prompt).includes(key(o[i.correctIndex].label)),n+' prompt gives away choice')
   if(i.skill==='listen'){
    const s=script(i)
    assert(s&&compact(s)&&!i.text&&!i.table,n+' Korean not in read field')
    assert.equal(i.audio.source,'tts');assert.equal(i.audio.evidence,false)
    assert(i.audio.script.every(t=>['A','B'].includes(t.speaker)),n+' source roles')
    hidden.push({id:i.id,n:b.lessonNo,script:s})
    if(i.type==='picture')checkPicture(b.lessonNo,i,n,s)
   }else{
    assert.equal(i.skill,'read')
    assert(!i.audio&&(text(i.text)||i.table),n+' Korean reading exists')
    if(i.table)assert(i.table.columns.length>1&&i.table.rows.every(r=>r.length===i.table.columns.length),n+' regular table')
   }
   const opts=o.map((p,j)=>({label:p.label,why:i.distractors[j]}))
   out.push(fields(i.id+'-visible',[i.prompt,i.text,tab(i)],opts.map(({label})=>({label,why:''}))))
   out.push(fields(i.id+'-review',[i.prompt,i.text,tab(i),script(i),i.audio?.translation,i.why],opts))
  }
  extra.set(b.lessonNo,out)
 }

 assert.equal(writing.officialEvidence,false)
 assert.equal(writing.anchors.length,2)
 for(const a of writing.anchors){
  assert(a.hangulBlocks===compact(a.text).length&&a.hangulBlocks>=80&&a.hangulBlocks<=120)
  assert(!raw([writing.prompt,writing.outline,writing.steps]).some(s=>compact(s).includes(compact(a.text))),'essay anchor visible early')
 }
 assert.equal(writing.rubric.length,5)
 assert.equal(new Set(writing.anchors.map(a=>compact(a.text))).size,2)
 extra.set(204,[fields('essay-before',[writing.prompt,writing.outline,writing.steps]),...writing.anchors.map(a=>fields(a.id+'-after',[a.text,a.changes])),fields('essay-criteria',[writing.rubric,writing.revisionLog])])
 assert.equal(speaking.evidence,false)
 assert.deepEqual([speaking.cards.length,speaking.dimensions.length],[3,4])
 assert.equal(speaking.attempt.transcriptBeforeFirst,false)
 assert.equal(speaking.attempt.exampleAfterOwnAttempt,true)
 assert.equal(speaking.attempt.recording.defaultOff,true)
 assert.equal(speaking.attempt.recording.optIn,true)
 assert.equal(speaking.attempt.recording.upload,false)
 extra.set(205,speaking.cards.flatMap(c=>[fields(c.id+'-before',[c.prompt,c.needs,c.pre,c.labelMeaning,speaking.scope]),fields(c.id+'-after',[c.model,c.modelWhy,c.modelTranslation,speaking.dimensions])]))

 assert.equal(capstone.officialEvidence,false)
 assert.equal(capstone.stage2.opens,false,'unapproved #207 cannot be unlocked')
 assert.equal(capstone.reporting.stage2Unlocked,false)
 for(const flag of ['draftOnly','doNotAverage','doNotUnlockFromDraft','doNotIssueCertificates'])assert.equal(capstone.reporting[flag],true,'#206 report '+flag)
 assert.match(capstone.reporting.missingAudioLabel,/未测/u)
 for(const k of ['pbt','ibt'])assert.deepEqual(capstone.formatReference[k],trained[k])
 const {reading,listening,writing:draft}=capstone.lanes
 assert.equal(listening.state,'unrecorded')
 assert([reading,listening].every(t=>t.items.length===5&&t.questionLocale==='ko'&&t.coachingLocale==='zh-Hans'&&t.coachingGate==='after-committed-answer'))
 assert.match(draft.assessmentLabel,/站内.*不是 TOPIK I.*不.*解锁/u)
 assert.deepEqual(draft.targetLength,{min:80,max:120,metric:'NFC Hangul blocks'})
 const end=[fields('exit-writing-before',[draft.prompt,draft.requirements])]
 for(const i of [...reading.items,...listening.items]){
  see(i)
  assert(i.choices.length===4&&i.choices[i.correctIndex])
  assert.equal(new Set(i.choices.map(o=>key(o.label))).size,4)
  assert([i.prompt,...i.choices.map(o=>o.label)].every(t=>/[가-힣]/u.test(t)&&!/\p{Script=Han}/u.test(t)),i.id+' Korean-only before commitment')
  const listenItem=listening.items.includes(i)
  const keys=['id','target','review','prompt','choices','correctIndex','afterAnswer',...(listenItem?['source','audioEvidence']:['text'])]
  assert(i.choices.every(o=>Object.keys(o).length===1)&&Object.keys(i).length===keys.length&&keys.every(k=>Object.hasOwn(i,k)),i.id+' no coaching at the top level')
  assert(i.afterAnswer.feedback.length===4&&i.afterAnswer.feedback.every(text))
  assert(i.afterAnswer.zhChoices.length===4&&i.afterAnswer.zhChoices.every(text))
  const sp=i.afterAnswer.transcript?.map(o=>o.text).join(' ')
  if(listenItem){
   assert.equal(i.audioEvidence,false,i.id+' script does not confer listening evidence');assert.equal(i.source,'not-recorded-awaiting-licensed-native-speakers')
   assert(text(sp)&&compact(sp)&&i.afterAnswer.transcript.every(t=>text(t.speaker)&&text(t.text)&&compact(t.text))&&new Set(i.afterAnswer.transcript.map(t=>t.speaker)).size===2,i.id+' script reserved for after-answer coaching')
   hidden.push({id:i.id,n:206,script:sp})
  }else assert(!sp&&text(i.text),i.id+' reading has its own Korean text, no listening transcript')
  end.push(fields(i.id+'-exit-before',[i.prompt,i.text],i.choices.map(({label})=>({label,why:''}))))
  end.push(fields(i.id+'-exit-reveal',[i.prompt,i.text,i.afterAnswer],i.choices.map(({label},j)=>({label,why:i.afterAnswer.feedback[j]}))))
 }
 extra.set(206,end)
 assert.equal(hidden.length,30)
 assert.equal(new Set(hidden.map(i=>compact(i.script))).size,30,'listening scripts not recycled')
 const ready=stage.map(l=>Object.fromEntries(Object.entries(l).filter(([k])=>!['assessmentPractice','oralPractice','capstonePractice','capstoneWriting','capstoneSpeaking'].includes(k))))
 const all=ready.map(l=>extra.has(l.lessonNo)?{...l,practiceOnly:[...(l.practiceOnly??[]),...extra.get(l.lessonNo)]}:l)
 const panels=[...prior.panels,...ready.flatMap(lessonPanels)]
 for(const l of ready)for(const t of tasks(l))for(const a of t.accepted??[]){
  panels.push({n:l.lessonNo,label:t.id+' after commit',text:compact(a),tokens:token(a)})
 }
 for(const [n,exercises]of extra)for(const p of exercises){
  const s=raw(p).join(' ')
  panels.push({n,label:p.id,text:compact(s),tokens:token(s)})
 }
 for(const h of hidden){
  const target=compact(h.script)
  const hit=panels.find(p=>p.text.includes(target)&&!p.label.startsWith(h.id+'-review')&&!p.label.startsWith(h.id+'-exit-reveal'))
  assert(!hit,h.n+':'+h.id+' transcript is already visible in #'+hit?.n+' '+hit?.label)
 }
 const protectedCells=tasks(ready.find(l=>l.lessonNo===188)).flatMap(t=>{
  const [a,b,c,...f]=t.accepted[0].split(' ');return [a,b,c,f.join(' ')]
 })
 for(const p of [...panels.filter(p=>p.n>=201),...all.slice(-6).flatMap(lessonPanels)]){
  for(const a of protectedCells)assert(!p.tokens?.includes(token(a))&&!p.noCueTokens?.includes(token(a)),'#188 cell '+a+' visible at '+p.n+' '+p.label)
 }
 const repairs=ready.find(l=>l.lessonNo===197)?.repairPractice?.groups.flatMap(g=>g.lines.map(s=>s.answer))??repairKeys??[]
 for(const m of repairs)for(const p of panels.filter(p=>p.n>=201))assert(!p.text.includes(compact(m)),'#197 key leaked at '+p.n+' '+p.label)
 return {...checkSpoilers(all,prior),items:seen.size,listeningScripts:hidden.length}
}
export function testUnitFifteenMutations(stage,prior,m){
 const cases=[
  ['official score',d=>d.banks.lessons[2].officialEvidence=true,/true !== false/],
  ['timed review leakage',d=>d.banks.lessons[2].completion='after-each-choice',/after-track-submit-only/],
  ['silence counted as wrong',d=>d.banks.lessons[2].evidencePolicy.audioMissing='incorrect',/unmeasured/],
  ['official-equivalence claim',d=>d.banks.lessons[2].timer.officialEquivalence=true,/true !== false/],
  ['option in question',d=>{const q=d.banks.lessons[1].items[0];q.prompt+=' '+q.options[q.correctIndex].label},/prompt gives away/],
  ['same script twice',d=>d.banks.lessons[0].items[1].audio.script=d.banks.lessons[0].items[0].audio.script,/scripts not recycled/],
  ['other question rationale exposes audio',d=>d.banks.lessons[1].items[0].why+=script(d.banks.lessons[0].items[0]),/transcript is already visible/],
  ['essay sample in initial scaffold',d=>d.writing.prompt+=d.writing.anchors[0].text,/essay anchor visible early/],
  ['recording on by default',d=>d.speaking.attempt.recording.defaultOff=false,/false !== true/],
  ['upload learner recording',d=>d.speaking.attempt.recording.upload=true,/true !== false/],
  ['iBT includes essay',d=>d.capstone.formatReference.ibt.writingItems=1,/writingItems/],
  ['official listening marked from script',d=>d.capstone.lanes.listening.state='approved',/unrecorded/],
  ['Chinese coaching shown early',d=>d.capstone.lanes.reading.items[0].choices[0].label+='（下午）',/Korean-only before commitment/],
  ['translation in initial schema',d=>d.capstone.lanes.listening.items[0].translation=d.capstone.lanes.listening.items[0].afterAnswer.translation,/no coaching at the top level/],
  ['#207 opened without approval',d=>d.capstone.stage2.opens=true,/unapproved #207/],
  ['Chinese picture loses its learned orientation',d=>{d.banks.lessons[0].items.find(i=>i.id==='l201-08').options[0].label='书在包上边'},/accessible direction and roles/],
  ['Korean picture swaps subject and reference',d=>{const q=d.banks.lessons[2].sections[0].items.find(i=>i.id==='l203-12');const o=q.options[q.correctIndex];o.label='연필 위에 책'},/accessible direction and roles/],
  ['Korean picture draws opposite coordinates',d=>{const q=d.banks.lessons[2].sections[0].items.find(i=>i.id==='l203-14');const o=q.options[q.correctIndex];[o.visual.objects[0].x,o.visual.objects[1].x]=[o.visual.objects[1].x,o.visual.objects[0].x]},/accessible direction and roles/],
  ['Korean quantity label disagrees with drawn count',d=>{const q=d.banks.lessons[2].sections[0].items.find(i=>i.id==='l203-13');q.options[q.correctIndex].visual.objects.pop()},/accessible quantity/],
  ['Korean quantity counts the wrong role',d=>{const q=d.banks.lessons[2].sections[0].items.find(i=>i.id==='l203-15');q.options[0].visual.objects[0].token='bottle'},/picture counted object/],
  ['Korean picture key rewards a distractor',d=>{const q=d.banks.lessons[2].sections[0].items.find(i=>i.id==='l203-12');q.correctIndex=(q.correctIndex+1)%4},/picture key must match spoken meaning/],
  ['Korean picture counterexamples visually duplicate',d=>{const q=d.banks.lessons[2].sections[0].items.find(i=>i.id==='l203-14');q.options[1].visual=structuredClone(q.options[0].visual)},/accessible direction and roles/],
  ['capstone rehearsal falsely earns grade',d=>d.capstone.reporting.doNotAverage=false,/#206 report doNotAverage/],
  ['capstone has no transcript but gains score',d=>d.capstone.lanes.listening.items[0].audioEvidence=true,/does not confer listening evidence/]
 ]
 for(const [name,change,pattern] of cases){const d=structuredClone(m);change(d);assert.throws(()=>checkUnitFifteen(stage,prior,d),pattern,name)}
 return cases.map(c=>c[0])
}
