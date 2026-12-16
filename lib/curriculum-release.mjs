// This is a read-only search projection of the canonical release, never a
// second content source. Only compileSite() decides what may be published.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {existsSync, mkdirSync, readdirSync, writeFileSync} from 'node:fs'

export const curriculumPath='curriculum/manifest.json'

const STAGE1_UNITS=[
 {code:'u1-01',title:'韩语句子骨架与词典形解码',first:117,last:121},
 {code:'u1-02',title:'日常礼貌体 해요체 全推导',first:122,last:126},
 {code:'u1-03',title:'正式体 하십시오체、语体切换与场景 1',first:127,last:131},
 {code:'u1-04',title:'话题助词 은/는 与主格助词 이/가 深挖',first:132,last:136},
 {code:'u1-05',title:'地点方位、에 vs 에서、指示词与场景 2',first:137,last:142},
 {code:'u1-06',title:'否定表达全系统：안 / -지 않다 / 못 与否定呼应',first:143,last:147},
 {code:'u1-07',title:'两套数词深化、量词、时间、日期、金钱与场景 3',first:148,last:155},
 {code:'u1-08',title:'连接/对象/工具/比较助词、场景 4 与中程流利度桥',first:156,last:162},
 {code:'u1-09',title:'过去时、进行态、场景 5 与周末日记',first:163,last:167},
 {code:'u1-10',title:'将来计划、能力可能、愿望目的与场景 6',first:168,last:173},
  {code:'u1-11',title:'核心连接词尾与条件选择',first:174,last:179},
  {code:'u1-12',title:'礼貌请求、主语敬语与场景 7–9',first:180,last:187},
  {code:'u1-13',title:'高频不规则活用与购物、电话场景',first:188,last:194},
  {code:'u1-14',title:'语法诊所与读听流利度桥',first:195,last:200},
  {code:'u1-15',title:'TOPIK I · 1 级题型与结业试练',first:201,last:206}
]

export function projectCurriculum({manifest,packets}){
 assert.equal(manifest.schema,2,'stage manifest version')
 const stages=[],index=[]
 const names=new Set(manifest.published.map(p=>p.stage+'.json'))
 assert.equal(names.size,manifest.published.length,'duplicate stage')
 assert.deepEqual(Object.keys(packets).sort(),[...names].sort(),'unregistered or missing stage packet')
 for(const {stage:code,first,last,sha,bytes,url} of manifest.published){
  if(code==='stage-0a'||code==='stage-0b')continue
  assert.equal(code,'stage-1','unregistered advanced stage')
  assert.equal(first,117,'stage-1 start')
  const unitEnd=STAGE1_UNITS.findIndex(u=>u.last===last)
  assert(unitEnd>=0,'unregistered or partial advanced unit')
  const activeUnits=STAGE1_UNITS.slice(0,unitEnd+1)
  const body=packets[code+'.json']
  assert.equal(createHash('sha256').update(body).digest('hex'),sha,'stage digest')
  assert.equal(Buffer.byteLength(body),bytes,'stage bytes')
  assert.equal(url,'./stages/'+code+'.json?v='+sha.slice(0,16),'stage URL')
  const {lessons,...header}=JSON.parse(body)
  assert.deepEqual(header,{schema:2,stage:code,first,last},'stage header')
  assert(Array.isArray(lessons)&&lessons.length===last-first+1,'incomplete unit')
  const ids=new Set()
  for(const [i,l] of lessons.entries()){
   const no=first+i
   const expectedUnit=activeUnits.find(u=>no>=u.first&&no<=u.last)
   assert.equal(l.lessonNo,no,'lesson order')
   assert.equal(l.stage,'topik1-1','stage id')
   assert(expectedUnit&&l.unitId===expectedUnit.code,'unit id')
   assert(typeof l.lessonId==='string'&&l.lessonId&&!ids.has(l.lessonId),'invalid or duplicate id')
   assert(typeof l.title==='string'&&l.title.trim(),'lesson title')
   ids.add(l.lessonId)
   // Do not spread source objects: exercises, answers and feedback are private
   // to the loaded lesson and must never be discoverable in the search index.
   index.push({no:l.lessonNo,lessonId:l.lessonId,stage:1,unit:l.unitId,kind:'core',title:l.title,pattern:l.focus||''})
  }
  stages.push({stage:1,code,title:'阶段 1 · 基础生活交际',first,last,count:lessons.length,units:activeUnits.length,url,sha,bytes})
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
