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

// First rollout review profile: only lesson-step title and prose may vary.
// Keep every answer, media word, array slot and progress field identical.
// A later explicitly reviewed compatibility profile may allow other copy
// corrections; this conservative authoring gate is not a browser constraint.
const stableRows=packet=>packet.lessons.map(row=>({
 ...row,course:{...row.course,steps:row.course.steps.map(([model,,, ...tail])=>[model,...tail])}
}))
export function verifyFoundationCompatibility(snapshot,baseline,v1Manifest){
 for(const stage of foundationStages){
  const next=decodePacket(snapshot[stage],stage,v1Manifest)
  const prev=decodePacket(baseline[stage],stage,v1Manifest)
  assert.deepEqual(stableRows(next),stableRows(prev),'Stage 0 generations preserve grading and media: '+stage)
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
