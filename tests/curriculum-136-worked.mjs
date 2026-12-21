// Regression for two existing worked examples previously counted in #136.
// This module uses actual pinned packet+runtime, with disposable in-memory storage.
import assert from 'node:assert/strict'
import {webcrypto,createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'

const {manifest,packet,publication,entry}=publishedCurriculumFiles()
const source=n=>readFileSync('src/'+n+'.js','utf8')
const dependencies=['retrieval','ime','curriculum-morphology','curriculum-notices',
 'curriculum-repair','curriculum-assessment','curriculum-long-listen','curriculum-capstone',
 'curriculum-readiness','curriculum-negation-hold','curriculum-packet','curriculum-practice','track-backup']
const app=source('curriculum-app'),anchor=' const api=Object.freeze({'
assert.equal(app.split(anchor).length,2)
const tapped=app.replace(anchor,' globalThis.probe={loadStore,recordExercise,recordLessonSrs,dueLessons};\n'+anchor)
const key='hangul-step.curriculum.v1',D0='2026-12-31',D1='2027-01-01',D2='2027-01-02'
const location=new URL('https://fixture.invalid/hangul-step/index.html')
const disk=new Map()
const localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}
let today=D1
class FixedDate extends Date{
 static now(){return Date.parse(today+'T12:00:00Z')}
 getFullYear(){return this.getUTCFullYear()}
 getMonth(){return this.getUTCMonth()}
 getDate(){return this.getUTCDate()}
}
const {R,load,backup,practice,worked,A}=runInNewContext(
 [...dependencies.map(source),tapped,';({R:HangulRetrieval,load:createCurriculumPackets,backup:createTrackBackup,'+
 'practice:l=>createCurriculumPractice(HangulRetrieval,l,imeText),worked:isWorkedRecognition,A:probe})'].join('\n;'),
 {TextEncoder,TextDecoder,URL,crypto:webcrypto,localStorage,location,Date:FixedDate})
const sha=createHash('sha256').update(manifest).digest('hex')
const paths=new Map(publication.mode==='content-addressed'?[
 [new URL(publication.manifest,location).href,manifest],
 [new URL(publication.stage1,location).href,packet]
]:[['./curriculum/manifest.json',manifest],[entry.url,packet]])
const loader=load(sha,async u=>{assert(paths.has(u),u);return paths.get(u)},publication.mode)
const lessons=(await loader.stage(await loader.catalog(),1)).lessons
const l=lessons.find(x=>x.no===136)
const c=id=>l.exercises.find(x=>x.id===id)
const readKey=id=>'l1-topic-contrast-object:'+id+':read:1'
const writeKey='l1-topic-contrast-object:'+c('p1').targetId+':write:1'
const ids=['c1','c2']
for(const [j,id]of ids.entries()){
 const row=c(id),demo=l.core.examples[j*2]
 assert.equal(row.options[row.correctIndex].label,demo.ko)
 assert(demo.note.includes(demo.ko))
 assert.equal(worked(l,row),true)
 assert.equal(worked({...l,edition:2},row),false)
 assert.equal(worked(l,{...row,targetId:'other'}),false)
}
assert.equal(worked(l,c('c3')),false)
assert.equal(worked(l,c('p1')),false)
const srs=()=>JSON.parse(disk.get(key)).srs[136]
const tryCard=(row,correct=true)=>{
 const state={independent:true,hintsUsed:0}
 A.recordExercise(A.loadStore(),l,row,state,correct)
 return state.independent
}
for(const id of ids)for(const result of [true,false])assert.equal(tryCard(c(id),result),false)
assert.equal(disk.has(key),false,'no coached score, due or completion')
let old=R.createRetrievalState()
for(const id of ids){
 old=R.recordAttempt(old,{lessonId:l.lessonId,pointId:id,skill:'read',edition:1,day:D0,zone:'Asia/Taipei',
  taskId:id,correct:true,answerShown:true,submissionId:JSON.stringify([readKey(id),id,D0,0])}).state
 Object.assign(old.targets[readKey(id)].history[0],{mode:'recognition',category:'recognition'})
}
const oldRows=Object.fromEntries(ids.map(id=>[id,JSON.stringify(old.targets[readKey(id)])]))
const receipt={lessonId:l.lessonId,stage:1,doneAt:Date.parse(D0),independent:true}
const archived=JSON.stringify({version:1,completed:{136:receipt},
 srs:{136:{title:l.title,dueDate:D1,round:0,retrieval:old}},speakLogs:{},writingDrafts:{}})
disk.set(key,archived)
const p=practice(l)
for(const day of [D1,R.addDays(D1,3),R.addDays(D1,10)]){
 const plan=p.plan(old,day)
 assert.deepEqual(Array.from([...plan.tickets,...plan.blocked,...plan.extras]),[])
 for(const id of ids){
  const token=JSON.stringify(['scheduled',readKey(id),day,'review',id,1,D1,0])
  assert.equal(p.submit(old,token,{day,zone:'Asia/Taipei',input:c(id).correctIndex}).status,'stale')
  assert.equal(p.ask(old,token,day),null)
 }
}
assert.equal(A.dueLessons(A.loadStore()).length,0,'worked rows must not create ghost due tiles')
for(const id of ids)assert.equal(tryCard(c(id)),false)
A.recordLessonSrs(A.loadStore(),l,false)
assert.equal(disk.get(key),archived,'existing v1 bytes and completion preserved')
assert.equal(tryCard(c('c3')),true)
assert.equal(tryCard(c('p1')),true)
assert.equal(srs().retrieval.targets[readKey('c3')].history[0].category,'recognition')
assert.equal(srs().retrieval.targets[writeKey].dueDate,D2)
assert.equal(srs().dueDate,D1,'archival minimum is not the filtered live queue')
assert.equal(A.dueLessons(A.loadStore()).length,0)
today=D2
assert.equal(A.dueLessons(A.loadStore())[0].dueDate,D2)
const live=p.plan(srs().retrieval,D2)
assert.deepEqual(Array.from(live.tickets,x=>x.taskId),['d1','c3'])
for(const id of ids)assert.equal(JSON.stringify(srs().retrieval.targets[readKey(id)]),oldRows[id])
const view=await backup('curriculum',lessons,localStorage,R).open()
const saved=(await view.backupParts())[0]
const data=JSON.parse(saved).data
assert.deepEqual(data.completed[136],receipt)
assert.equal(data.srs[136].dueDate,D1)
for(const id of ids)assert.equal(JSON.stringify(data.srs[136].retrieval.targets[readKey(id)]),oldRows[id])
assert(await view.inspect([saved]),'strict backup accepts archived dates and old evidence')

disk.clear()
today=D1
assert.equal(tryCard(c('c3')),true)
assert.equal(tryCard(c('p1')),true)
const separate=disk.get(key)
for(const id of ids)assert.equal(tryCard(c(id)),false)
assert.equal(disk.get(key),separate)
A.recordLessonSrs(A.loadStore(),l,false)
assert.equal(JSON.parse(disk.get(key)).completed[136].independent,false)
assert.deepEqual(Object.keys(srs().retrieval.targets).sort(),[readKey('c3'),writeKey].sort())
console.log('OK · #136 C1/C2 coached only, C3/writing unchanged, archived receipts/date/backup exact')
