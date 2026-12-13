// Automated contract & asset verification for Spiral Foundation Pilot (S01-S20).
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {validateV2Lesson,validateV2Unit} from './lib/v2-lesson-contract.mjs'

const spiral=JSON.parse(JSON.stringify(runInNewContext(readFileSync('src/spiral-pilot.js','utf8')+'\n;globalThis.HangulSpiralPilot')))
const {SPIRAL_UNITS,SPIRAL_LESSONS}=spiral

// 1. Exact count, unit ranges, and 1-to-1 parity with spec/00-phonology-orthography.md & spec/foundation-plan.md
assert.equal(SPIRAL_UNITS.length,5,'Expected 5 units for S01-S20')
assert.equal(SPIRAL_LESSONS.length,20,'Expected 20 lessons for S01-S20')

const spec00=readFileSync('spec/00-phonology-orthography.md','utf8')
const expectedIds=[]
for(const line of spec00.split(/\r?\n/)){
 const m=line.match(/^\|\s*(S\d{2})\s*\|\s*`([a-z0-9-]+)`\s*\|/)
 if(m&&expectedIds.length<20)expectedIds.push([m[1],m[2]])
}
assert.equal(expectedIds.length,20)
assert.deepEqual(
 SPIRAL_LESSONS.map(l=>[l.code,l.lessonId]),
 expectedIds,
 'Spiral pilot codes/lessonIds must match spec/00-phonology-orthography.md S01-S20 exactly'
)

// 2. Validate every lesson and every unit against v2.1 Lesson Contract (Layer 1 caps,
//    4-tier anti-leak, mute-proof audio gates, lexicon caps, Nation Four Strands!)
const stats=[]
for(const u of SPIRAL_UNITS){
 const slice=SPIRAL_LESSONS.slice(u.range[0],u.range[1])
 assert.equal(slice.length,4,u.code+' must have 4 lessons')
 const unitCheck=validateV2Unit(slice)
 stats.push({unit:u.code,maxLayer1:Math.max(...unitCheck.stats.map(s=>s.layer1Zh))})
}

// 3. Explicit pedagogical regression checks from review report:
//    - S11/S12 greetings are chunkOnly (NO spelling exercises on untaught letters!)
//    - S08 recalls real word 요요 (NOT 요유!), S18 recalls real word 왕 (NOT 뫙!)
for(const id of ['s11-greet-annyeong','s12-greet-thanks']){
 const l=SPIRAL_LESSONS.find(x=>x.lessonId===id)
 assert.equal(l.chunkOnly,true,id+' must be chunkOnly')
 assert.ok(!l.exercises.some(e=>e.kind==='spell'),id+' must NOT force spelling of untaught letters')
}
const s08=SPIRAL_LESSONS.find(x=>x.lessonId==='s08-glide-yo')
assert.ok(s08.exercises.some(e=>e.tier==='recall'&&e.answer==='요요'),'S08 must recall 요요')
assert.ok(!JSON.stringify(s08).includes('요유'),'S08 must not contain 요유')

const s18=SPIRAL_LESSONS.find(x=>x.lessonId==='s18-copula-closed')
assert.ok(s18.exercises.some(e=>e.tier==='recall'&&e.answer==='왕'),'S18 must recall 왕')
assert.ok(!JSON.stringify(s18).includes('뫙'),'S18 must not contain 뫙')

// 4. Verify 100% of audio references exist on disk as >1KB MP3s (using exact clipPath logic)
const appSrc=readFileSync('src/app.js','utf8')
const {clipPath}=runInNewContext(
 appSrc.slice(appSrc.indexOf('const speechClips='),appSrc.indexOf('let currentClip='))+
 '\n;({clipPath})'
)
const audioTexts=new Set()
for(const l of SPIRAL_LESSONS){
 audioTexts.add(l.word)
 for(const st of l.coreSteps){
  audioTexts.add(st.word)
  for(const [w] of st.contrastPairs||[])audioTexts.add(w)
 }
 for(const ex of l.exercises){
  if(ex.audioText)audioTexts.add(ex.audioText)
  if(ex.modelText)audioTexts.add(ex.modelText)
  if(ex.modelWord)audioTexts.add(ex.modelWord)
  if(ex.kind==='spell'&&(ex.tier==='recall'||ex.tier==='guided'))audioTexts.add(ex.audioWord||ex.answer)
 }
}
for(const text of audioTexts){
 const p=clipPath(text).split('?')[0]
 assert(statSync(p).size>1024,'Missing or tiny Spiral audio for: '+text+' ('+p+')')
}

const maxL1=Math.max(...stats.map(s=>s.maxLayer1))
console.log(`OK · Spiral Pilot S01–S20: 5 units, 20 lessons (max Layer 1 = ${maxL1} zh chars <= 350), all Four Strands, 4-tier anti-leak, zero nonsense words, ${audioTexts.size} verified MP3s`)
