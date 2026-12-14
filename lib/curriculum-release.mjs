// This is a read-only search projection of the canonical release, never a
// second content source. Only compileSite() decides what may be published.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {existsSync, mkdirSync, readdirSync, writeFileSync} from 'node:fs'

export const curriculumPath='curriculum/manifest.json'

export function projectCurriculum({manifest,packets}){
 assert.equal(manifest.schema,2,'stage manifest version')
 const stages=[],index=[]
 const names=new Set(manifest.published.map(p=>p.stage+'.json'))
 assert.equal(names.size,manifest.published.length,'duplicate stage')
 assert.deepEqual(Object.keys(packets).sort(),[...names].sort(),'unregistered or missing stage packet')
 for(const {stage:code,first,last,sha,bytes,url} of manifest.published){
  if(code==='stage-0a'||code==='stage-0b')continue
  // Unit 1.1 is the only projection shape tested here. The release allowlist
  // in compileSite still excludes it until classroom and semantic checks pass.
  assert.deepEqual([code,first,last],['stage-1',117,121],'unregistered advanced unit')
  const body=packets[code+'.json']
  assert.equal(createHash('sha256').update(body).digest('hex'),sha,'stage digest')
  assert.equal(Buffer.byteLength(body),bytes,'stage bytes')
  assert.equal(url,'./stages/'+code+'.json?v='+sha.slice(0,16),'stage URL')
  const {lessons,...header}=JSON.parse(body)
  assert.deepEqual(header,{schema:2,stage:code,first,last},'stage header')
  assert(Array.isArray(lessons)&&lessons.length===last-first+1,'incomplete unit')
  const ids=new Set()
  for(const [i,l] of lessons.entries()){
   assert.equal(l.lessonNo,first+i,'lesson order')
   assert.equal(l.stage,'topik1-1','stage id')
   assert.equal(l.unitId,'u1-01','unit id')
   assert(typeof l.lessonId==='string'&&l.lessonId&&!ids.has(l.lessonId),'invalid or duplicate id')
   assert(typeof l.title==='string'&&l.title.trim(),'lesson title')
   ids.add(l.lessonId)
   // Do not spread source objects: exercises, answers and feedback are private
   // to the loaded lesson and must never be discoverable in the search index.
   index.push({no:l.lessonNo,lessonId:l.lessonId,stage:1,unit:l.unitId,kind:'core',title:l.title,pattern:l.focus||''})
  }
  stages.push({stage:1,code,title:'阶段 1 · 基础生活交际',first,last,count:lessons.length,units:1,url,sha,bytes})
 }
 return {schema:1,stages,index}
}

export function curriculumText(site){
 if(existsSync('curriculum'))assert(readdirSync('curriculum').every(f=>f==='manifest.json'),
  'Independent curriculum packets are forbidden; use only approved stages/stage-*.json')
 return JSON.stringify(projectCurriculum(site),null,1)+'\n'
}

export function writeCurriculum(site){
 const text=curriculumText(site)
 mkdirSync('curriculum',{recursive:true})
 writeFileSync(curriculumPath,text)
}
