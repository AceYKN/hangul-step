import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {archiveDirectory} from './curriculum-archive.mjs'

export const foundationStages=Object.freeze(['stage-0a','stage-0b'])
export const foundationAliases=Object.freeze(foundationStages.map(stage=>'stages/'+stage+'.json'))
const lookupBounds=[[1,76],[77,116]]
const digest=body=>createHash('sha256').update(body).digest('hex')
export const foundationDigest=value=>typeof value==='string'&&value.length===64&&/^[0-9a-f]{64}$/.test(value)
const nameFor=(stage,sha)=>stage+'.'+sha+'.json'
function fields(value,names,message){
 assert(value&&typeof value==='object'&&!Array.isArray(value),message)
 assert.deepEqual(Object.keys(value).sort(),names.slice().sort(),message)
}
export function validateFoundationPins(pins){
 fields(pins,foundationStages,'Stage 0 pin fields')
 assert(foundationStages.every(stage=>foundationDigest(pins[stage])),'Stage 0 digest pins')
}
function decodePacket(raw,stage,v1Manifest){
 assert(Buffer.isBuffer(raw),'Stage 0 bytes')
 const utf8=new TextDecoder('utf-8',{fatal:true}).decode(raw)
 assert(raw.equals(Buffer.from(utf8)),'Stage 0 packet must be exact UTF-8')
 const packet=JSON.parse(utf8)
 fields(packet,['schema','stage','first','last','lessons'],'Stage 0 packet fields')
 const [first,last]=lookupBounds[foundationStages.indexOf(stage)]
 assert(packet.schema===2&&packet.stage===stage&&packet.first===first&&packet.last===last&&
  Array.isArray(packet.lessons)&&packet.lessons.length===last-first+1,'Stage 0 packet partition')
 for(const [n,row] of packet.lessons.entries()){
  const {course:c,guide:g}=row
  const expected=v1Manifest.lessons[first+n-1]
  assert(expected&&c?.lessonId===expected.lessonId&&g?.id===c.lessonId&&g?.word===c.word&&
   ['edition','word','meaning','title','add','ja','goal'].every(k=>c[k]===expected[k])&&
   [[c.steps,expected.stepCount],[c.checks,expected.checkCount],[c.revisit,expected.revisitCount],
    [g.variants,expected.extraCount]].every(([rows,count])=>Array.isArray(rows)&&rows.length===count),
   'Stage 0 stable lesson metadata, slot or ordering: '+stage+' #'+(first+n))
  assert(c.steps.every(step=>Array.isArray(step)&&[3,4].includes(step.length)&&
   step.every(value=>typeof value==='string')),'Stage 0 step shape: '+stage+' #'+(first+n))
 }
 return packet
}

// In general only lesson-step headings and prose may vary. Preserve step
// media, all answer/choice slots, stable IDs, guides, and progress semantics.
const stableRows=packet=>packet.lessons.map(row=>({
 ...row,course:{...row.course,steps:row.course.steps.map(([model,,, ...tail])=>[model,...tail])}
}))

// Exact reviewed classroom copy for the #49–52 revision. These fields belong
// to specific *wrong* distractors or to the step 3 pronunciation diagram.
// This is not a blanket exception for feedback, maps, or any answer text.
// Match all five old/new UTF-8 text digests as one delta against the original
// 0A baseline. Later teaching-step prose revisions can retain the same delta.
const original0a='abded9e10cc4b199ffed4c6628fb2704f22951ff4af9a7fb65ef37e3cb9b10db'
const reviewed49to52=[
 [49,'ch-cheese',['course','checks',0,6],
  '480d9614692c0de29e7b4e9d65bd48346d8d729c79decaa4f666bd82124640c0',
  '4fc4d97c75831913f1d371cdd372187a6a7b13db54ad77c359dc86659f1222a0'],
 [52,'p-end',['course','checks',1,4],
  'f7b8ac371345fa38e3fd47810463f8f4d505ec886065e9326addf45ab65b83a1',
  '3b1eefa1ca468a7a1557ed147eb9ea41454404f04159fbe7a1300cfab7a9bc19'],
 [52,'p-end',['studyMaps','3',1],
  '6f70fb03e9e2c10f58c791e5a2342e9bdf045276b8f88bea6e283cd146d446bc',
  '9e4d4bcfd47351019cb044c05057efe7cb4a7add63306e33ff9f1d67487fa3d7'],
 [52,'p-end',['studyMaps','3',2,0],
  'f48f3e4f648255430c73dac9b33e4759870419c0ffcf560b2e8826f0e701602b',
  'ea352a4535ca27702f319f02fd9e12772d96132106d62c7c40a4b8710431d26a'],
 [52,'p-end',['studyMaps','3',3,0],
  '7493e5115f25c66a57178d7fb8ad2acbd6e1a2b63b3821133f3ff2443bf9e35d',
  '93e53a9a0bbf4d31ed584a4651ebd2b58ae09fa16902546cad8a8cfe3e22ce47']
]
function textSlot(rows,lessonNo,id,path){
 let object=rows[lessonNo-1]
 if(object?.course.lessonId!==id)return null
 for(const field of path.slice(0,-1)){
  if(!object||typeof object!=='object'||!Object.hasOwn(object,field))return null
  object=object[field]
 }
 const key=path.at(-1)
 if(!object||typeof object!=='object'||!Object.hasOwn(object,key)||typeof object[key]!=='string')return null
 return {object,key,value:object[key]}
}
function normalizeReviewed49to52(next,prev){
 const replacements=[]
 for(const [lessonNo,id,path,before,after] of reviewed49to52){
  const old=textSlot(prev,lessonNo,id,path),fresh=textSlot(next,lessonNo,id,path)
  if(!old||!fresh||digest(old.value)!==before||digest(fresh.value)!==after)return
  replacements.push([fresh,old.value])
 }
 // Mutate only the temporary comparison rows, never the archived bytes.
 for(const [{object,key},value] of replacements)object[key]=value
}
export function verifyFoundationCompatibility(snapshot,baseline,v1Manifest){
 for(const stage of foundationStages){
  const next=stableRows(decodePacket(snapshot[stage],stage,v1Manifest))
  const prev=stableRows(decodePacket(baseline[stage],stage,v1Manifest))
  if(stage==='stage-0a'&&digest(baseline[stage])===original0a)normalizeReviewed49to52(next,prev)
  assert.deepEqual(next,prev,'Stage 0 generations preserve grading and media: '+stage)
 }
}
export function readFoundationSnapshot(pins,read,v1Manifest){
 validateFoundationPins(pins)
 const files=[],packets={}
 for(const stage of foundationStages){
  const name=nameFor(stage,pins[stage])
  const path=archiveDirectory+'/'+name
  const raw=read(path)
  assert(Buffer.isBuffer(raw)&&digest(raw)===pins[stage],'Stage 0 archive digest: '+path)
  decodePacket(raw,stage,v1Manifest)
  files.push(name)
  packets[stage]=raw
 }
 return {files,packets}
}
export function makeFoundationArchive({v1Manifest,packets}){
 const files={},pins={}
 const published=v1Manifest.published.map((entry,n)=>{
  const {stage,sha,bytes}=entry
  const [first,last]=lookupBounds[n]||[]
  assert(stage===foundationStages[n]&&entry.first===first&&entry.last===last&&foundationDigest(sha),
   'Stage 0 source descriptor')
  const body=packets[stage+'.json']
  assert(typeof body==='string'&&bytes===Buffer.byteLength(body)&&digest(body)===sha,'Stage 0 canonical source bytes')
  const name=nameFor(stage,sha)
  files[name]=body
  pins[stage]=sha
  return {...entry,url:'./'+archiveDirectory+'/'+name}
 })
 validateFoundationPins(pins)
 return {files,pins,listing:{...v1Manifest,published}}
}
