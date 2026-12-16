// 此模块没有课号放行权。旧进度兼容、合成语音、听力证据与上线门禁另测。
import assert from 'node:assert/strict'

const raw=v=>typeof v==='string'?[v]:Array.isArray(v)?v.flatMap(raw):v&&typeof v==='object'?Object.values(v).flatMap(raw):[]
const compact=t=>t.normalize('NFC').replace(/[^가-힣]/gu,'')
const oldKeys=t=>t.normalize('NFC').replace(/[.,?\s]/gu,'')
const tokenize=t=>'|'+(t.normalize('NFC').match(/[가-힣]+/gu)||[]).join('|')+'|'
const index=(owner,answer)=>({owner,answer,key:compact(answer),token:tokenize(answer)})
// Both renderings count. A pronunciation chip cannot shield the words to either
// side, and the chip itself may contain the whole answer.
const noCue=s=>s.replace(/\[[^\[\]\n]+\]|［[^［］\n]+］/gu,'')
const line=(n,values,label)=>{
 const text=values.join(''),tokens=values.join(' ')
 const panel={n,label,text:compact(text),tokens:tokenize(tokens)}
 if(/[\[［]/u.test(text)){
  panel.noCueText=compact(noCue(text))
  panel.noCueTokens=tokenize(noCue(tokens))
 }
 return panel
}
// Single-syllable drills (both lessons 1–35 and coda lessons 51–64 such as 입/납/웃)
// must match whole tokens so multisyllabic grammar forms like 입니다/끝납니다/웃어요
// are not falsely treated as exposing a standalone coda syllable.
const contains=(panel,h)=>h.owner<36||h.key.length===1?
 panel.tokens.includes(h.token)||!!panel.noCueTokens?.includes(h.token):
 panel.text.includes(h.key)||!!panel.noCueText?.includes(h.key)
// The three options may be shuffled independently of their source order.
const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]
const arrangements=c=>orders.map(order=>[c.prompt,...order.map(j=>c.choices[j].text)])
const tasks=l=>[l.production,...l.revisit,...l.repairVariants]
const fail=(n,why)=>'Lesson '+n+': '+why

// 复用既有例外：第 1–35 课辨认练习中出现过的公开材料不当作未曝光产出。
// 新增课绝无此例外。跨列、词表首词及拼接提示均纳入可见面扫描。
export function legacyIndex({course,guides,studyMaps,workshops,foundation=[]},reserved=[]){
 assert.equal(course.length,guides.length,'old guide count')
 const early=new Set(),panels=[],hidden=[],forms=new Set(),ids=new Map()
 const todo=[]
 for(const [i,l]of course.entries()){
  const g=guides[i],n=i+1
  assert(!ids.has(g.id),fail(n,'duplicate legacy id'))
  ids.set(g.id,n)
  const {write,revisit,...shown}=l, rows=[write,...revisit,...g.variants]
  const values=raw([shown,studyMaps[g.id],g.check,g.explain,g.listen,g.glossary,g.hints,rows.map(([p,,h])=>[p,h])])
  if(n<=35)for(const v of values)early.add(oldKeys(v))
  for(const text of values)panels.push(line(n,[text],'v1 field'))
  for(const [j,step]of l.steps.entries())panels.push(line(n,raw(step),'v1 step '+(j+1)))
  panels.push(line(n,[g.listen,...g.glossary.map(w=>w[0])],'v1 words'))
  for(const d of Object.values(studyMaps[g.id]??{})){
   const [,,...rows]=d
   for(const r of rows)panels.push(line(n,raw(r),'v1 row'))
   for(let k=0;k<3;k++)panels.push(line(n,rows.map(r=>r[k]),'v1 column'))
  }
  todo.push([n,rows.map(r=>r[1])])
 }
 for(const {n,id,keys}of reserved){
  assert(!ids.has(id)&&n===ids.size+1,'non-sequential key bank')
  ids.set(id,n)
  todo.push([n,keys])
 }
 if(workshops){
  const {earPractice,timedPractice,stageDictation,stageKeyboard,typingModels}=workshops
  const paper=earPractice[111][1].filter(item=>!item.tone)
  const lines=[
   [111,paper.flatMap(item=>item.rows.map(([answer])=>answer))],
   [115,timedPractice.map(([,answer])=>answer)],
   [116,[...stageDictation.map(([,answer])=>answer),stageKeyboard[1]]]
  ]
  assert.deepEqual(lines.map(([,answers])=>answers.length),[3,4,3],'paper, timed and capstone independent tasks')
  todo.push(...lines)
  // 跟打示范不是独立题。但它们也不能预先显示未来课要考的新答案。
  for(const [n,rows]of Object.entries(typingModels))for(const [text]of rows)panels.push(line(Number(n),[text],'typing model'))
  for(const [prompt,,,...hint]of [...timedPractice,...stageDictation,stageKeyboard])panels.push(line(116,[prompt,...hint],'workshop prompt'))
  for(const item of paper)panels.push(line(111,[item.scene,...item.rows.map(row=>row.at(-1))],'dictation scene'))
 }
 for(const [n,answers]of todo)for(const [q,answer]of answers.entries()){
  forms.add(compact(answer))
  if(n<36&&q<4&&early.has(oldKeys(answer)))continue
  const h=index(n,answer)
  if(h.key)hidden.push(h)
 }
 // S/R have their own stable keys, not lesson numbers or proof of completion.
 const foundationIds=new Set()
 for(const row of foundation){
  const id=row.lessonId
  assert(id&&!ids.has(id)&&!foundationIds.has(id),'duplicate foundation id '+id)
  foundationIds.add(id)
  // Even the text shown after a learner answers can spoil a later task.
  for(const v of raw(row))if(compact(v))panels.push(line(row.code,[v],'foundation field'))
 }
 return {ids,panels,hidden,forms,foundationIds}
}

export function lessonPanels(l){
 const panels=[],n=l.lessonNo
 const add=(v,label)=>{const texts=raw(v);panels.push(line(n,texts,label))}
 add([l.title,l.focus,l.goal,l.register,l.l1Trap,l.examMapping.itemTypes],'header')
 for(const s of l.steps){
  const text=[s.display,s.gloss,s.title,s.body]
  add(text,'step '+s.stepNo)
  if(s.diagram){
   const [,caption,...rows]=s.diagram
   add([...text,caption,rows],'step+map '+s.stepNo)
   for(const row of rows)add(row,'row')
   for(let col=0;col<3;col++)add(rows.map(row=>row[col]),'column')
  }
  add([s.display,...l.vocabNew.map(w=>w.ko)],'display+headwords')
 }
 add(l.vocabNew,'word cards')
 add(l.vocabNew.map(w=>w.ko),'word list')
 add(l.faq,'faq')
 add(l.compareJa,'comparison')
 // Scan drawers in display order, not JSON insertion order. Include both JA
 // settings: hiding the note may put two halves of an answer side by side.
 if(l.layers){
  const {deepDive=[],traps=[],reference=[],jaNote}=l.layers
  const pair=item=>[item.title,item.body]
  const before=[deepDive.map(pair),traps.map(t=>[...pair(t),t.counterExample])]
  const after=reference.map(pair)
  add([before,after],'drawers')
  if(jaNote)add([before,jaNote,after],'drawers + JA')
  for(const field of raw(l.layers))add(field,'drawer field')
  // The classroom keeps the native-language warning before the individual
  // traps, and projects comparison/FAQ from the canonical lesson fields.
  const [deep,items]=before
  const tips=[l.l1Trap,items]
  const refs=[l.faq.map(f=>[f.q,f.a]),l.examMapping.itemTypes]
  add([deep,tips,refs],'classroom drawers')
  add([deep,tips,l.compareJa.text,l.compareJa.examples,refs],'classroom drawers + JA')
  add([deep,refs],'classroom drawers without traps')
 }
 if(l.readingPractice){
  assert(((l.lessonNo===194&&l.lessonId==='l1-scene-phone-msg')||(l.lessonNo===200&&l.lessonId==='l1-reading-listening-bridge'))&&l.readingPractice.version===1&&
    l.readingPractice.kind==='notice-actions'&&l.readingPractice.officialEvidence===false&&
    l.readingPractice.items?.length===2,fail(n,'notice reader admission'))
  for(const t of l.readingPractice.items){
   const stem=[t.text,t.prompt]
   assert(Array.isArray(t.choices)&&t.choices.length===3&&Number.isInteger(t.correctIndex)&&
    t.choices[t.correctIndex],fail(n,'notice reader choice array'))
   const visit=(labels,left)=>{
    if(!left.length){add([stem,labels],t.id+' notice choices');return}
    for(const [i,o]of left.entries())visit([...labels,o.label],left.filter((_,j)=>j!==i))
   }
   visit([],t.choices)
   add(t.text,t.id+' independent notice')
   add(t.translation,t.id+' notice translation')
   for(const o of t.choices)add([stem,o.label,t.choices[t.correctIndex].label,o.feedback,
    t.choices[t.correctIndex].feedback,t.translation],t.id+' notice reveal')
  }
 }
 if(l.routePractice){
  const {grid,prompts}=l.routePractice
  const exits=[grid[1][0],grid[0][1],grid[1][2]]
  add(grid,'route map')
  add([grid,exits],'route choices')
  for(const p of prompts){
   const destination=exits.find(v=>v.split(' ')[0]===p.destination)
   add([grid,exits,destination,p.script,p.explanation],'route feedback')
   for(const field of [p.script,p.explanation])add(field,'route field')
  }
 }
 for(const t of l.audioPractice?.items??[]){
  add(t.prompt,t.id+' audio prompt')
  const visit=(labels,left)=>{
   if(!left.length){add([t.prompt,labels],t.id+' audio choices');return}
   for(const [i,o]of left.entries())visit([...labels,o.label],left.filter((_,j)=>j!==i))
  }
  assert(Array.isArray(t.choices)&&t.choices.length>=2&&t.choices.length<=4,fail(n,'dialogue choice count'))
  visit([],t.choices)
  for(const o of t.choices)add([t.prompt,t.choices[t.correctIndex]?.label,o.feedback,t.script,t.translation],t.id+' audio reveal')
 }
 if(l.longListeningPractice){
  const p=l.longListeningPractice
  assert([201,203].includes(n)&&p.schema===1&&p.items?.length===2,fail(n,'long listening admission'))
  for(const q of p.items){
   const script=q.audio.script.map(t=>t.text).join(' ')
   add([p.title,p.intro,q.prompt],q.id+' long listen opening')
   for(const order of orders)add([q.prompt,order.map(j=>q.choices[j].label)],q.id+' long listen choices')
   for(const o of q.choices)add([q.prompt,o.feedback,q.choices[q.correctIndex].label,
    q.choices.map(v=>[v.label,v.feedback]),script,q.translation,q.evidence.map(e=>[e.start,e.meaning])],q.id+' audio reveal')
  }
 }
 if(l.assessmentPractice){
  const b=l.assessmentPractice
  assert([201,202,203].includes(n)&&b.lessonNo===n&&b.officialEvidence===false,fail(n,'assessment admission'))
  const items=b.items??b.sections?.flatMap(x=>x.items)
  assert(Array.isArray(items)&&items.length===({201:10,202:12,203:35})[n],fail(n,'assessment counts'))
  for(const q of items){
   assert(q.options?.length===4,fail(n,'four authored assessment choices'))
   add([q.prompt,q.text??q.table,q.options.map(o=>o.label)],q.id+' assessment prompt')
   for(const feedback of q.distractors)add([q.afterSubmit?.chinesePrompt,q.why,feedback,q.audio?.script,q.audio?.translation],q.id+' assessment reveal')
  }
 }
 if(l.repairPractice){
  const r=l.repairPractice
  assert(n===197&&l.lessonId==='l1-clinic-negation-hon'&&r.version===1&&r.kind==='eight-repair-cues'&&
   r.evidence===false&&r.groups?.length===2&&r.groups.every(g=>g.lines?.length===4),fail(n,'eight repair prompts'))
  add(r.prompt,'repair workbook opening')
  for(const g of r.groups)for(const t of g.lines){
   assert(Number.isInteger(t.backStep)&&t.backStep>=1&&t.backStep<=l.steps.length,fail(n,'repair anchor'))
   add([r.prompt,g.title,t.tag,t.context,t.error],t.id+' repair before')
   add([g.title,t.tag,t.context,t.error,t.reason,t.answer],t.id+' repair after')
  }
 }
 if(l.extensivePractice){
  const e=l.extensivePractice
  assert(n===199&&l.lessonId==='l1-fluency-extensive-reading'&&e.version===1&&e.officialEvidence===false&&
   e.checks?.length===2&&e.checks.every(c=>c.items?.length===3)&&
   JSON.stringify(e.clips)===JSON.stringify(l.audioPractice?.items),fail(n,'paired retell worksheet'))
  add([e.title,e.flow],'retell directions')
  for(const set of e.checks){
   add(set.items.map(i=>i.question),set.clipId+' retell prompts')
   add(set.items.map(i=>[i.question,i.fact]),set.clipId+' retell self-check')
  }
 }
 if(l.morphologyPractice){
  const m=l.morphologyPractice
  assert(m.officialEvidence===false&&m.version===1&&m.kind==='morphology-grid'&&m.rows?.length===10&&m.columns?.length===4,
   fail(n,'optional morphology scope'))
  add([m.title,m.instructions,m.columns.map(c=>c.label),m.rows.map(r=>[r.lemma,r.meaning])],'morphology header and selector')
  for(const r of m.rows){
   const start=[r.lemma,r.meaning,r.context]
   add(start,'morphology row cue')
   assert(r.cells?.length===4,fail(n,'morphology row needs four cells'))
   for(const [i,c]of r.cells.entries()){
    assert(Number.isInteger(c.backStep)&&c.backStep>=1&&c.backStep<=l.steps.length,fail(n,'morphology backStep'))
    add([start,m.columns[i].label,c.why,c.answer],'morphology single-cell feedback')
   }
  }
 }
 // Even a non-scoring exercise can reveal the answer to a later test.
 // Try every option order, including standalone feedback on the chosen label.
 for(const t of l.practiceOnly??[]){
  const stem=[t.prompt,t.cue,t.hint,t.hints]
  for(const field of raw(t))add(field,t.id+' rehearsal field')
  add(stem,t.id+' rehearsal')
  for(const model of [t.modelAnswer,t.modelText,t.audioText,t.audio?.text]){
   if(model)add([stem,model,t.meaning,t.modelWhy],t.id+' rehearsal model')
  }
  const options=t.options??[]
  if(!options.length)continue
  assert(options.length<=4,fail(n,t.id+' rehearsal needs at most four choices'))
  const visit=(labels,left)=>{
   if(!left.length){
    add([stem,labels],t.id+' rehearsal choices')
    for(const o of options)add([stem,labels,o.why],t.id+' rehearsal after choice')
    return
   }
   for(const [i,o] of left.entries())visit([...labels,o.label],left.filter((_,j)=>j!==i))
  }
  visit([],options)
  for(const o of options)add([stem,o.label,o.why],t.id+' rehearsal feedback')
 }
 for(const c of l.checks){
  for(const optionOrder of arrangements(c))add(optionOrder,c.id+' choices')
  for(const v of c.choices)add([c.prompt,v.text,v.why],c.id+' feedback')
 }
 for(const t of tasks(l)){
  add([t.prompt,t.acceptableNotes,t.hint,t.rubric],t.id+' prompt')
  add([t.prompt,t.hint,t.missCue,t.modelWhy],t.id+' feedback')
 }
 return panels
}

export function checkSpoilers(lessons,prior){
 const assessmentMaterials=new Set()
 const current=[],panels=[],blindDialogues=[],seen=new Set(prior.forms)
 for(const l of lessons){
  panels.push(...lessonPanels(l))
  for(const q of l.assessmentPractice?.items??l.assessmentPractice?.sections?.flatMap(x=>x.items)??[]){
   const source=compact(raw(q.audio?.script??q.text??q.table).join(''))
   assert(source&&!assessmentMaterials.has(source),fail(l.lessonNo,'duplicate assessment material '+q.id))
   assessmentMaterials.add(source)
  }
  for(const q of l.longListeningPractice?.items??[]){
   const script=q.audio.script.map(t=>t.text).join(' '),source=compact(script)
   assert(source&&!assessmentMaterials.has(source),fail(l.lessonNo,'duplicate long listening '+q.id))
   assessmentMaterials.add(source)
   blindDialogues.push({...index(l.lessonNo,script),id:q.id})
  }
  for(const t of l.audioPractice?.items??[])blindDialogues.push({...index(l.lessonNo,t.script),id:t.id})
  for(const t of tasks(l)){
   // 与 v1 同口径：空格、标点和数字不能制造独立迁移。同题可录入经审校的分写容许式。
   const variants=new Set()
   for(const answer of t.accepted){
    const h=index(l.lessonNo,answer)
    assert(h.key&&!seen.has(h.key),fail(l.lessonNo,'repeated response '+answer))
    variants.add(h.key)
    current.push({...h,slot:t.id})
   }
   for(const v of variants)seen.add(v)
  }
 }
 const test=(target,items)=>{
  for(const panel of target){
   for(const h of items)if(contains(panel,h))assert.fail(fail(panel.n,panel.label+' exposes #'+h.owner+' '+h.answer))
  }
 }
 test(panels,[...prior.hidden,...current])
 test(prior.panels,current)
 for(const dialogue of blindDialogues)for(const panel of [...prior.panels,...panels]){
  // Only its own after-answer panel may show an exact dialogue.
  if(panel.n===dialogue.owner&&panel.label===dialogue.id+' audio reveal')continue
  assert(!contains(panel,dialogue),fail(panel.n,panel.label+' exposes blind dialogue #'+dialogue.owner+':'+dialogue.id))
 }
 // 批改后展示的完整正答同样不能提前送出其他题的答案。一个题槽的容许式不互相计数。
 for(const h of current){
  const shown=line(h.owner,[h.answer],h.slot)
  for(const other of prior.hidden)if(contains(shown,other)||other.key.includes(h.key)){
   assert.fail(fail(h.owner,h.slot+' overlaps a protected old response #'+other.owner+' '+other.answer))
  }
  for(const other of current)if((other.owner!==h.owner||other.slot!==h.slot)&&contains(shown,other)){
   assert.fail(fail(h.owner,h.slot+' overlaps another response #'+other.owner+' '+other.slot))
  }
 }
 return {forms:current.length,panels:panels.length,legacy:prior.hidden.length}
}

const demandText=(t,why)=>assert.equal(typeof t==='string'&&!!t.trim(),true,why)
const isKo=t=>typeof t==='string'&&/[가-힣]/u.test(t)&&!/[\[\]ːㄱ-ㆎ\u1100-\u11ff]/u.test(t)
const plainKo=t=>isKo(t)&&/^[가-힣0-9]+(?:[.?,]? [가-힣0-9]+)*[.?]?$/u.test(t)
const nonempty=(values,why)=>{assert(Array.isArray(values)&&values.length>0,why);for(const item of values)demandText(item,why)}
function checkAnchor(node,l){
 assert(Number.isInteger(node.backStep)&&node.backStep>=1&&node.backStep<=l.steps.length,fail(l.lessonNo,'backStep'))
}
function checkLesson(l,ids,foundationIds){
 const n=l.lessonNo
 assert(Number.isInteger(n)&&n===ids.size+1,'lesson sequence: '+n)
 const check=(ok,why)=>assert(ok,fail(n,why))
 const requireText=(v,label)=>demandText(v,fail(n,label))
 check(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/u.test(l.lessonId)&&!ids.has(l.lessonId)&&!foundationIds.has(l.lessonId),'lessonId')
 check(l.stage==='topik1-1'&&/^u1-\d\d$/u.test(l.unitId),'stage or unitId')
 check(Number.isInteger(l.edition)&&l.edition>0,'edition')
 for(const name of ['title','focus','goal','l1Trap'])requireText(l[name],name)
 for(const v of raw(l))check(v===v.normalize('NFC'),'NFC')
 nonempty(l.register,'register')
 nonempty(l.prerequisites,'prerequisites')
 check(new Set(l.prerequisites).size===l.prerequisites.length,'prerequisite repetition')
 for(const id of l.prerequisites)check(foundationIds.has(id)||(ids.has(id)&&ids.get(id)<n),'unknown or forward prerequisite '+id)
 check(l.examMapping?.topikLevel===1,'TOPIK mapping')
 nonempty(l.examMapping.itemTypes,'TOPIK item types')
 check(Array.isArray(l.faq)&&l.faq.length>0,'faq')
 for(const entry of l.faq){requireText(entry.q,'faq.q');requireText(entry.a,'faq.a')}
 requireText(l.compareJa?.text,'compareJa')
 check(Array.isArray(l.compareJa.examples)&&l.compareJa.examples.length>0,'compareJa examples')
 for(const pair of l.compareJa.examples){
  check(pair.length===2&&/[ぁ-ゟァ-ヿ一-龯]/u.test(pair[0])&&isKo(pair[1]),'ja and ko comparison')
 }
 check(Array.isArray(l.vocabNew)&&l.vocabNew.length>0,'vocabNew')
 for(const word of l.vocabNew){
  check(plainKo(word.ko),'word orthography')
  requireText(word.zh,'gloss')
  requireText(word.pos,'part of speech')
  if(word.reading!=null){
   check(/^\[[가-힣ː ]+\]$/u.test(word.reading),'dictionary reading')
   requireText(word.ruleRef,'reading source')
  }
  if(word.reviewOf)check(foundationIds.has(word.reviewOf)||ids.has(word.reviewOf),'unknown reviewOf '+word.reviewOf)
 }
 check(Array.isArray(l.steps)&&l.steps[0]?.kind==='scene_demo','scene demo')
 for(const [i,s] of l.steps.entries()){
  check(s.stepNo===i+1,'step order')
  check(['scene_demo','decompose','morphology','contrast','boundary','register_switch','text_analysis'].includes(s.kind),'step kind')
  for(const key of ['title','gloss','body'])requireText(s[key],'step '+key)
  check(plainKo(s.display),'display orthography '+s.display)
  check(s.audio?.text===s.display&&s.audio.blind===false&&s.audio.evidence===false&&s.audio.clipId===null,'demonstration audio')
  check(Array.isArray(s.audio.speed)&&['1.0','0.8'].every(v=>s.audio.speed.includes(v)),'demonstration speed')
  if(s.diagram!==null){
   const [kind,caption,...rows]=s.diagram
   check(['parts','flow','stack','matrix','tree','timeline','register'].includes(kind),'diagram kind')
   requireText(caption,'diagram caption')
   check(rows.length>=2&&rows.every(r=>Array.isArray(r)&&r.length===3),'diagram rows')
   for(const row of rows)nonempty(row,'diagram cells')
  }
 }
 check(Array.isArray(l.checks)&&l.checks.length>=2&&l.checks.length<=4,'diagnostic quantity')
 const prompts=new Set()
 for(const [j,c]of l.checks.entries()){
  check(c.id==='c'+(j+1),'check id')
  check(['read','listen','grammar','spacing','register'].includes(c.skill),'check skill')
  checkAnchor(c,l)
  requireText(c.prompt,'check prompt')
  check(c.choices?.length===3&&new Set(c.choices.map(v=>v.text.trim())).size===3,'diagnostic options')
  if(c.skill==='listen'){
   const a=c.audio
   check(a?.blind===true&&plainKo(a.text),'unseen audio')
   check(['0.8','1.0','1.15'].every(speed=>a.speed?.includes(speed)),'unseen audio speeds')
   check(Number.isInteger(a.playLimit)&&a.playLimit>0,'unseen audio play limit')
   if(a.kind==='tts')check(a.evidence===false&&a.clipId===null,'TTS is not evidence')
   else {
    check(a.kind==='native','audio provenance')
    for(const k of ['clipId','source','license','review'])requireText(a[k],'recording '+k)
   }
   for(const order of arrangements(c)){
    const p=line(n,order,'listening choices')
    check(!contains(p,index(n,a.text)),'transcript visible before submission')
   }
  }else check(c.audio===null,'unexpected check audio')
  check(!prompts.has(c.prompt),'repeated question')
  prompts.add(c.prompt)
  check(c.choices.filter(v=>v.correct).length===1,'one correct option')
  for(const v of c.choices){
   requireText(v.text,'option text');requireText(v.why,'option feedback')
   check(typeof v.correct==='boolean','answer flag')
   checkAnchor(v,l)
   if(!v.correct)check(new RegExp('回看第\\s*'+v.backStep+'\\s*步','u').test(v.why)&&v.why.split(/[。？！]/u).filter(Boolean).length>=3,'wrong option needs diagnosis, action and anchor')
  }
 }
 if(l.audioPractice!==undefined){
  const a=l.audioPractice
  check(a?.source==='tts'&&a.evidence===false&&Array.isArray(a.items)&&a.items.length===2,'optional synthetic audio only')
  check(new Set(a.items.map(t=>t.id)).size===2&&new Set(a.items.map(t=>compact(t.script))).size===2,'distinct audio ids and scripts')
  for(const t of a.items){
   check(plainKo(t.script),'dialogue orthography')
   requireText(t.prompt,'dialogue prompt')
   requireText(t.translation,'dialogue translation')
   checkAnchor(t,l)
   check(Number.isInteger(t.correctIndex)&&t.correctIndex>=0&&t.correctIndex<t.choices?.length,'dialogue choice index')
   for(const o of t.choices){
    requireText(o.label,'dialogue label')
    requireText(o.feedback,'dialogue feedback')
    if(o.backStep!==undefined)checkAnchor(o,l)
   }
  }
 }
 check(l.revisit?.length===3&&l.repairVariants?.length>=2,'recall and repair counts')
 for(const [j,t]of tasks(l).entries()){
  check(t.id===(['p1','d1','d4','d11'][j]??'v'+(j-3)),'task identity')
  check(t.skill==='write'&&t.inputMode==='ime','unsupported production contract')
  const shapes={
   sentence:/^[가-힣0-9]+(?:,? [가-힣0-9]+)*[.?]$/u,
   pair:/^[가-힣0-9]+(?:,? [가-힣0-9]+)*\. [가-힣0-9]+(?:,? [가-힣0-9]+)*\.$/u,
   sort:/^[가-힣]+ (?:동사|형용사), [가-힣]+ (?:동사|형용사)$/u,
   label:/^[가-힣0-9]+(?: [가-힣0-9]+)*$/u,
   dialogue:/^[가-힣0-9]+(?:,? [가-힣0-9]+)*\? [가-힣0-9]+(?:,? [가-힣0-9]+)*\.$/u
  }
  check(Object.hasOwn(shapes,t.format),'unknown task format')
  checkAnchor(t,l)
  for(const key of ['prompt','hint','modelWhy','acceptableNotes'])requireText(t[key],'task '+key)
  nonempty(t.rubric,'rubric')
  nonempty(t.accepted,'accepted')
  check(new Set(t.accepted).size===t.accepted.length,'duplicate spelling variant')
  for(const a of t.accepted)check(plainKo(a)&&shapes[t.format].test(a),'accepted orthography '+a)
  check(!prompts.has(t.prompt),'repeated question')
  prompts.add(t.prompt)
 }
 ids.set(l.lessonId,n)
}

export function validateStage1(lessons,prior){
 assert.equal(prior.ids.size,116,'Stage 1 needs the full stage 0 prerequisite index')
 assert.equal(prior.ids.get('stage0-capstone'),116,'Stage 0 capstone prerequisite')
 const ids=new Map(prior.ids)
 const foundationIds=prior.foundationIds??new Set()
 for(const l of lessons)checkLesson(l,ids,foundationIds)
 const info=checkSpoilers(lessons,prior)
 return {lessonCount:lessons.length,steps:lessons.flatMap(l=>l.steps).length,maps:lessons.flatMap(l=>l.steps).filter(s=>s.diagram).length,
  checks:lessons.flatMap(l=>l.checks).length,writes:lessons.flatMap(tasks).length,...info}
}
