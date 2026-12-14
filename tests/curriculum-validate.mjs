import './curriculum-release.mjs'
// Comprehensive quality, spec-parity, fluency, anti-leak, and lexicon validator
// for published Stage 1-6 curriculum JSON packets (curriculum/level-1.json .. level-6.json).
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'

const STAGE_SPEC_FILES=[
 [1,117,206,'spec/01-topik1-level1.md',350,8],
 [2,207,302,'spec/02-topik1-level2.md',400,10],
 [3,303,402,'spec/03-topik2-level3.md',400,12],
 [4,403,498,'spec/04-topik2-level4.md',500,14],
 [5,499,590,'spec/05-topik2-level5.md',500,16],
 [6,591,666,'spec/06-topik2-level6.md',500,16]
]

const VALID_KINDS=new Set(['core','clinic','writing','speaking','mock','capstone'])
const VALID_EX_KINDS=new Set(['choice','compose','writing_workshop','speak_selfcheck'])
const VALID_TIERS=new Set(['guided','recall','spaced','transfer'])
const VALID_STRANDS=new Set(['meaning_input','meaning_output','language_focused','fluency'])
const VALID_CLINICS=new Set(Array.from({length:18},(_,i)=>'R'+String(i+1).padStart(2,'0')))

function countZh(text){
 return (String(text||'').match(/[\u4e00-\u9fff]/g)||[]).length
}
function hasHangul(text){
 return /[가-힣]/.test(String(text||''))
}
function normKo(text){
 return String(text||'').normalize('NFC').replace(/[.?!,~。？！，、\s]+/g,'')
}

function parseSpecLessons(filePath){
 const md=readFileSync(filePath,'utf8')
 const rows=[]
 for(const line of md.split(/\r?\n/)){
  const m=line.match(/^\|\s*(\d{3})\s*\|\s*`([a-z0-9-]+)`\s*\|/)
  if(m)rows.push([Number(m[1]),m[2]])
 }
 return rows
}

let totalLessons=0
let totalExercises=0
let publishedStages=0
const seenLeads=new Set()
const seenTakeaways=new Set()

const manifestPath='curriculum/manifest.json'
const manifest=existsSync(manifestPath)?JSON.parse(readFileSync(manifestPath,'utf8')):null

for(const [stage,first,last,specFile,maxLayer1Zh,maxProdVocab] of STAGE_SPEC_FILES){
 const packetPath=`curriculum/level-${stage}.json`
 if(!existsSync(packetPath))continue
 publishedStages++
 const expected=parseSpecLessons(specFile)
 assert.equal(expected.length,last-first+1,`${specFile}: expected ${last-first+1} spec rows`)

 const data=JSON.parse(readFileSync(packetPath,'utf8'))
 assert.equal(data.schema,1,`stage-${stage}: schema must be 1`)
 assert.equal(data.stage,stage,`stage-${stage}: stage mismatch`)
 assert.equal(data.first,first,`stage-${stage}: first mismatch`)
 assert.equal(data.last,last,`stage-${stage}: last mismatch`)
 assert(Array.isArray(data.units)&&data.units.length>=4,`stage-${stage}: needs units`)
 assert(Array.isArray(data.lessons)&&data.lessons.length===expected.length,`stage-${stage}: lesson count mismatch (${data.lessons?.length} vs ${expected.length})`)

 const unitCodes=new Set(data.units.map(u=>u.code))
 const actualPairs=data.lessons.map(l=>[l.no,l.lessonId])
 assert.deepEqual(actualPairs,expected,`stage-${stage}: exact 1-to-1 (no, lessonId) parity with ${specFile}`)

 let stageMaxL1=0
 for(const l of data.lessons){
  totalLessons++
  const tag=`L${l.no} (${l.lessonId})`
  assert.equal(l.stage,stage,`${tag}: stage mismatch`)
  assert(unitCodes.has(l.unit),`${tag}: unknown unit ${l.unit}`)
  assert(VALID_KINDS.has(l.kind),`${tag}: invalid kind ${l.kind}`)
  assert(countZh(l.title)>=4,`${tag}: title too short`)
  assert(countZh(l.summary)>=12&&countZh(l.summary)<=90,`${tag}: summary zh length out of bounds`)

  // Layer 1 prose budget: thorough, natural, non-boilerplate, yet within v2.1 cap
  assert(l.core&&typeof l.core.lead==='string',`${tag}: missing core.lead`)
  assert(Array.isArray(l.core.points)&&l.core.points.length>=1,`${tag}: needs >=1 core.points`)
  const layer1Text=[l.core.lead,...l.core.points.map(p=>(p.heading||'')+(p.body||''))].join('')
  const l1Zh=countZh(layer1Text)
  if(l1Zh>stageMaxL1)stageMaxL1=l1Zh
  assert(l1Zh>=80,`${tag}: Layer 1 prose too thin (${l1Zh} zh chars < 80) — must explain clearly!`)
  assert(l1Zh<=maxLayer1Zh,`${tag}: Layer 1 prose too long (${l1Zh} > ${maxLayer1Zh}) — move detail to Layers 2-4`)

  // Anti-boilerplate uniqueness check
  const leadKey=l.core.lead.trim()
  assert(!seenLeads.has(leadKey),`${tag}: duplicate core.lead detected (anti-boilerplate gate)`)
  seenLeads.add(leadKey)
  assert(typeof l.core.takeaway==='string'&&countZh(l.core.takeaway)>=8,`${tag}: needs concise takeaway`)
  const tkKey=l.core.takeaway.trim()
  assert(!seenTakeaways.has(tkKey),`${tag}: duplicate takeaway detected`)
  seenTakeaways.add(tkKey)

  // Examples quality gate
  assert(Array.isArray(l.core.examples)&&l.core.examples.length>=2,`${tag}: needs >=2 Korean examples`)
  for(const ex of l.core.examples){
   assert(hasHangul(ex.ko),`${tag}: example.ko must contain Hangul`)
   assert(countZh(ex.zh)>=3,`${tag}: example.zh must have Chinese translation`)
  }

  // Layers 2-4 disclosure drawers
  assert(l.layers&&Array.isArray(l.layers.deepDive)&&l.layers.deepDive.length>=1,`${tag}: needs Layer 2 deepDive`)
  assert(Array.isArray(l.layers.traps)&&l.layers.traps.length>=1,`${tag}: needs Layer 3 traps`)
  assert(Array.isArray(l.layers.reference)&&l.layers.reference.length>=1,`${tag}: needs Layer 4 reference`)
  if(l.layers.clinicRefs){
   for(const ref of l.layers.clinicRefs)assert(VALID_CLINICS.has(ref),`${tag}: invalid clinicRef ${ref}`)
  }

  // Double-track vocabulary cap
  assert(Array.isArray(l.vocabNew),`${tag}: vocabNew must be array`)
  const prodCount=l.vocabNew.filter(v=>v.role==='productive').length
  if(['mock','capstone'].includes(l.kind)){
   assert.equal(prodCount,0,`${tag}: ${l.kind} lesson must have 0 productive new vocab`)
  }else{
   assert(prodCount<=maxProdVocab,`${tag}: productive vocab ${prodCount} > cap ${maxProdVocab}`)
  }
  for(const v of l.vocabNew){
   assert(hasHangul(v.word)&&countZh(v.meaning)>=1,`${tag}: invalid vocab entry`)
   assert(['productive','receptive'].includes(v.role),`${tag}: invalid vocab role ${v.role}`)
  }

  // Exercises validation + anti-leak on transfer
  assert(Array.isArray(l.exercises)&&l.exercises.length>=3,`${tag}: needs >=3 interactive exercises`)
  for(const ex of l.exercises){
   totalExercises++
   assert(ex.id&&VALID_TIERS.has(ex.tier)&&VALID_STRANDS.has(ex.strand)&&VALID_EX_KINDS.has(ex.kind),`${tag} ${ex.id}: invalid exercise metadata`)
   assert(countZh(ex.prompt)>=6,`${tag} ${ex.id}: prompt too short`)
   if(ex.kind==='choice'){
    assert(Array.isArray(ex.options)&&ex.options.length>=2,`${tag} ${ex.id}: choice needs >=2 options`)
    assert(Number.isInteger(ex.correctIndex)&&ex.correctIndex>=0&&ex.correctIndex<ex.options.length,`${tag} ${ex.id}: bad correctIndex`)
    for(const o of ex.options)assert(o.label&&o.why,`${tag} ${ex.id}: every option needs label and why`)
   }else if(ex.kind==='compose'){
    assert(Array.isArray(ex.accepted)&&ex.accepted.length>=1&&hasHangul(ex.accepted[0]),`${tag} ${ex.id}: compose needs Korean accepted[]`)
    if(ex.tier==='transfer'){
     assert.equal(ex.allowHintBeforeFirst,false,`${tag} ${ex.id}: transfer compose must set allowHintBeforeFirst:false`)
     const ans=normKo(ex.accepted[0])
     if(ans.length>=3){
      assert(!normKo(ex.prompt).includes(ans),`${tag} ${ex.id}: transfer prompt leaks answer`)
     }
    }
   }else if(ex.kind==='writing_workshop'){
    assert(hasHangul(ex.modelAnswer),`${tag} ${ex.id}: writing_workshop needs Korean modelAnswer`)
   }else if(ex.kind==='speak_selfcheck'){
    assert(hasHangul(ex.modelText),`${tag} ${ex.id}: speak_selfcheck needs Korean modelText`)
   }
  }
 }
 console.log(`  ✓ Stage ${stage} (L${first}–L${last}, ${data.lessons.length} lessons, max Layer 1 = ${stageMaxL1}/${maxLayer1Zh} zh chars)`)
}

if(publishedStages>0){
 assert(manifest&&Array.isArray(manifest.stages)&&Array.isArray(manifest.index),'curriculum/manifest.json must exist and match published stages')
 assert.equal(manifest.stages.length,publishedStages,'manifest stage count mismatch')
 assert.equal(manifest.index.length,totalLessons,'manifest index length mismatch')
}

console.log(`OK · Curriculum validator: ${publishedStages} published Stage(s), ${totalLessons} lessons, ${totalExercises} interactive exercises verified`)
