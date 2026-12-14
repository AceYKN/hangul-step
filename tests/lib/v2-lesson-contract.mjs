// Automated contract validator for v2.1 Spiral (S01-S48), Reference Clinics (R01-R18),
// and Stage 1-6 lessons per spec/ai-authoring-guide.md v2.0.
import assert from 'node:assert/strict'

const LAYER1_CAPS={0:350,1:350,2:400,3:400,4:500,5:500,6:500}
const PRODUCTIVE_CAPS={0:6,1:10,2:12,3:12,4:12,5:12,6:12}
const VALID_TIERS=new Set(['guided','recall','spaced','transfer'])
const VALID_STRANDS=new Set(['meaning_input','language_focused','meaning_output','fluency'])

function normKo(s){
 return String(s??'').normalize('NFC').replace(/[^\uac00-\ud7a3\u3131-\u3163]/g,'')
}

function countZhChars(text){
 return (String(text??'').match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/g)||[]).length
}

function collectLessonExposureBlocks(lesson){
 const chunks=[lesson.title,lesson.goal,lesson.word,lesson.meaning]
 for(const step of lesson.coreSteps||[]){
  chunks.push(step.word,step.title,step.body,step.gloss)
  for(const pair of step.contrastPairs||[])chunks.push(...pair)
 }
 const layers=lesson.layers||{}
 for(const d of layers.deepDive||[])chunks.push(d.title,d.body)
 for(const t of layers.traps||[])chunks.push(t.title,t.body,t.counterExample)
 for(const r of layers.reference||[])chunks.push(r.title,r.body)
 if(layers.jaNote)chunks.push(layers.jaNote)
 for(const v of lesson.vocabNew||[])chunks.push(v.word,v.meaning)
 for(const ex of lesson.exercises||[]){
  if(ex.tier==='transfer')continue
  chunks.push(ex.prompt,ex.modelWhy)
  for(const h of ex.hints||[])chunks.push(h)
  for(const o of ex.options||[])chunks.push(o.label,o.why)
 }
 return chunks.filter(Boolean).map(normKo).filter(Boolean)
}

export function validateV2Lesson(lesson){
 assert(lesson&&typeof lesson==='object','lesson must be an object')
 assert.match(String(lesson.lessonId||''),/^[a-z][a-z0-9-]+$/,'invalid lessonId')
 assert(Number.isInteger(lesson.stage)&&lesson.stage>=0&&lesson.stage<=6,'invalid stage 0..6')
 assert(Array.isArray(lesson.coreSteps)&&lesson.coreSteps.length>0,'coreSteps required')
 assert(Array.isArray(lesson.exercises)&&lesson.exercises.length>0,'exercises required')

 // 1. Layer 1 core prose character cap (prevents 1,181-char technical manual bloat)
 const layer1Cap=LAYER1_CAPS[lesson.stage]
 const layer1Zh=lesson.coreSteps.reduce((sum,s)=>sum+countZhChars(s.body),0)
 assert(layer1Zh<=layer1Cap,`${lesson.lessonId}: Layer 1 prose (${layer1Zh} chars) exceeds stage ${lesson.stage} cap (${layer1Cap})`)

 // 2. Double-track Lexicon Ledger cap (productive vs receptive; mocks/clinics/capstones = 0)
 const vocab=lesson.vocabNew||[]
 let productiveCount=0,receptiveCount=0
 for(const v of vocab){
  assert(v.word&&v.meaning,`${lesson.lessonId}: vocab entry missing word/meaning`)
  assert(['productive','receptive'].includes(v.role),`${lesson.lessonId}: vocab role must be productive or receptive`)
  if(v.role==='productive')productiveCount++
  else receptiveCount++
 }
 const isZeroNew=Boolean(lesson.isClinic||lesson.isMock||lesson.isCapstone||lesson.isFluencyOnly)
 const maxProductive=isZeroNew?0:PRODUCTIVE_CAPS[lesson.stage]
 assert(productiveCount<=maxProductive,
  `${lesson.lessonId}: productive vocab (${productiveCount}) exceeds cap (${maxProductive})`)

 // 3. Exercise scaffolding, audio-gate mute safety, and 4-tier anti-leak checks
 const exposureBlocks=collectLessonExposureBlocks(lesson)
 const tiersSeen=new Set()
 const strandsSeen=new Set()

 for(const ex of lesson.exercises){
  assert(VALID_TIERS.has(ex.tier),`${lesson.lessonId}: invalid tier ${ex.tier}`)
  tiersSeen.add(ex.tier)
  if(ex.strand){
   assert(VALID_STRANDS.has(ex.strand),`${lesson.lessonId}: invalid strand ${ex.strand}`)
   strandsSeen.add(ex.strand)
  }

  // The learner gets a scene, not the complete answer, before speaking.
  if(ex.kind==='speak_selfcheck'){
   const target=normKo(ex.modelText)
   assert(target&&!/[\[\]ː]/u.test(ex.modelText),'invalid speaking model')
   assert(!normKo([ex.prompt,ex.cue].join(' ')).includes(target),
    lesson.lessonId+': speaking prompt or cue leaks modelText')
  }

  // Listening mute-safety check
  if(ex.kind==='listen_pick_form'||ex.kind==='listen_pick_meaning'){
   assert.equal(ex.audioGate,true,`${lesson.lessonId}: listening task must enable audioGate`)
   assert(typeof ex.audioText==='string'&&normKo(ex.audioText).length>0,`${lesson.lessonId}: listening task requires audioText`)
   assert(Array.isArray(ex.options)&&ex.options.length>=2,`${lesson.lessonId}: listening task needs >=2 options`)
   const targetKo=normKo(ex.audioText)
   assert(!normKo(ex.prompt).includes(targetKo),`${lesson.lessonId}: listening prompt leaks audioText (mute-passable)`)
   if(ex.kind==='listen_pick_meaning'){
    for(const o of ex.options){
     assert(!normKo(o.label).includes(targetKo),`${lesson.lessonId}: listen_pick_meaning option leaks Korean target`)
    }
   }
  }

  // Recall/spaced: allowed to reuse taught words, but must not print answer in its own visible stem
  if((ex.tier==='recall'||ex.tier==='spaced')&&ex.answer&&!ex.kind?.startsWith('listen_')){
   const ansKo=normKo(ex.answer)
   if(ansKo.length>0){
    assert(!normKo(ex.prompt).includes(ansKo),`${lesson.lessonId}: ${ex.tier} prompt must not display its own answer`)
   }
  }

  // Transfer: STRICT anti-leak across steps, drawers, vocab, and other exercises; no pre-attempt hints!
  if(ex.tier==='transfer'){
   assert.notEqual(ex.allowHintBeforeFirst,true,`${lesson.lessonId}: transfer task must not allow hints before first attempt`)
   const ansKo=normKo(ex.answer||ex.audioText||'')
   assert(ansKo.length>0,`${lesson.lessonId}: transfer task must declare answer/audioText`)
   assert(!exposureBlocks.some(b=>b.includes(ansKo)),`${lesson.lessonId}: transfer answer "${ex.answer||ex.audioText}" leaked in lesson body/drawers/FAQ`)
   assert(!normKo(ex.prompt).includes(ansKo),`${lesson.lessonId}: transfer prompt leaks answer`)
  }
 }

 return {
  lessonId:lesson.lessonId,
  layer1Zh,
  layer1Cap,
  productiveCount,
  receptiveCount,
  tiers:[...tiersSeen],
  strands:[...strandsSeen]
 }
}

// Verify unit-level Nation Four Strands balance across a unit's lessons.
export function validateV2Unit(lessons){
 assert(Array.isArray(lessons)&&lessons.length>0,'unit must have lessons')
 const stats=lessons.map(validateV2Lesson)
 const unitStrands=new Set(stats.flatMap(s=>s.strands))
 for(const required of VALID_STRANDS){
  assert(unitStrands.has(required),`unit missing Nation strand: ${required}`)
 }
 return {count:lessons.length,strands:[...unitStrands],stats}
}
