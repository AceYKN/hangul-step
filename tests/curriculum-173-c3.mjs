// #173 was originally scored as recognition even though c3 labels its own
// error. This fixture models the historic v1 row, never actual learner data.
import assert from 'node:assert/strict'
import {webcrypto} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'

const {manifest,packet,publication,entry}=publishedCurriculumFiles()
const source=n=>readFileSync('src/'+n+'.js','utf8')
const dependencies=['retrieval','ime','curriculum-morphology','curriculum-notices',
 'curriculum-repair','curriculum-assessment','curriculum-long-listen','curriculum-capstone',
 'curriculum-readiness','curriculum-negation-hold','curriculum-packet','curriculum-practice','track-backup']
const app=source('curriculum-app')
const anchor=' const api=Object.freeze({'
assert.equal(app.split(anchor).length,2)
const tapped=app.replace(anchor,
 ' globalThis.probe={loadStore,recordExercise,recordLessonSrs,dueLessons};\n'+anchor)
const key='hangul-step.curriculum.v1',D0='2026-12-31',D1='2027-01-01',D2='2027-01-02'
const location=new URL('https://fixture.invalid/hangul-step/index.html')
const disk=new Map()
const localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}
class FixedDate extends Date{
 static now(){return Date.parse(D1+'T12:00:00Z')}
 getFullYear(){return this.getUTCFullYear()}
 getMonth(){return this.getUTCMonth()}
 getDate(){return this.getUTCDate()}
}
const env={TextEncoder,TextDecoder,URL,crypto:webcrypto,localStorage,location,Date:FixedDate}
const {R,load,backup,practice,A}=runInNewContext(
 [...dependencies.map(source),tapped,';({R:HangulRetrieval,load:createCurriculumPackets,backup:createTrackBackup,'+
 'practice:l=>createCurriculumPractice(HangulRetrieval,l,imeText),A:probe})'].join('\n;'),env)
const archive=publication.mode==='content-addressed'
const hash=(await webcrypto.subtle.digest('SHA-256',manifest))
const manifestSHA=Buffer.from(hash).toString('hex')
const paths=new Map(archive?[
 [new URL(publication.manifest,location).href,manifest],
 [new URL(publication.stage1,location).href,packet]
]:[['./curriculum/manifest.json',manifest],[entry.url,packet]])
const loader=load(manifestSHA,async u=>{assert(paths.has(u),u);return paths.get(u)},publication.mode)
const lessons=(await loader.stage(await loader.catalog(),1)).lessons
const l=lessons.find(x=>x.no===173),c3=l.exercises.find(x=>x.id==='c3')
const readKey='l1-future-wish-clinic:c3:read:1',writeKey='l1-future-wish-clinic:future-plan:write:1'
assert.deepEqual([l.lessonId,l.edition,c3.kind,c3.targetId],['l1-future-wish-clinic',1,'choice','c3'])
const srs=()=>JSON.parse(disk.get(key)).srs[173]
const tryCard=(x,correct=true)=>{
 const state={independent:true,hintsUsed:0}
 A.recordExercise(A.loadStore(),l,x,state,correct)
 return state.independent
}
assert.equal(tryCard(c3,false),false)
assert.equal(tryCard(c3),false)
assert.equal(disk.has(key),false,'no hidden coached score, due or completion')

const oldState=R.recordAttempt(R.createRetrievalState(),{
 lessonId:l.lessonId,pointId:'c3',skill:'read',edition:1,day:D0,zone:'Asia/Taipei',
 taskId:'c3',correct:true,answerShown:true,submissionId:JSON.stringify([readKey,'c3',D0,0])
}).state
const oldRow=oldState.targets[readKey]
Object.assign(oldRow.history[0],{mode:'recognition',category:'recognition'})
const oldReceipt={lessonId:l.lessonId,stage:1,doneAt:Date.parse(D0),independent:true}
const archived=JSON.stringify({version:1,completed:{173:oldReceipt},
 srs:{173:{title:l.title,dueDate:D1,round:0,retrieval:oldState}},speakLogs:{},writingDrafts:{}})
disk.set(key,archived)
const p=practice(l)
for(const day of [D1,R.addDays(D1,3),R.addDays(D1,10)]){
 const plan=p.plan(oldState,day)
 assert.deepEqual(Array.from([...plan.tickets,...plan.blocked,...plan.extras]),[])
 const token=JSON.stringify(['scheduled',readKey,day,'review','c3',1,D1,0])
 assert.equal(p.submit(oldState,token,{day,zone:'Asia/Taipei',input:c3.correctIndex}).status,'stale')
 assert.equal(p.ask(oldState,token,day),null)
}
assert.equal(A.dueLessons(A.loadStore()).length,0)
assert.equal(tryCard(c3),false)
A.recordLessonSrs(A.loadStore(),l,false)
assert.equal(disk.get(key),archived,'do not normalize the raw older attempt or completion')
assert.equal(tryCard(l.exercises.at(-1)),true)
assert.equal(srs().retrieval.targets[writeKey].dueDate,D2)
assert.equal(srs().dueDate,D1,'stored minimum includes excluded-but-preserved recognition')
assert.equal(A.dueLessons(A.loadStore()).length,0,'current minimum excludes historical C3')
assert.equal(JSON.stringify(srs().retrieval.targets[readKey]),JSON.stringify(oldRow))
const view=await backup('curriculum',lessons,localStorage,R).open()
const saved=(await view.backupParts())[0]
assert.deepEqual(JSON.parse(saved).data.completed[173],oldReceipt)
assert.equal(JSON.stringify(JSON.parse(saved).data.srs[173].retrieval.targets[readKey]),JSON.stringify(oldRow))
assert(await view.inspect([saved]),'unchanged strict validator accepts the compatible archived due summary')

disk.clear()
for(const id of ['c1','c2','p1'])assert.equal(tryCard(l.exercises.find(x=>x.id===id)),true)
assert.equal(JSON.parse(disk.get(key)).completed[173],undefined)
const three=disk.get(key)
assert.equal(tryCard(c3),false)
assert.equal(disk.get(key),three)
assert.deepEqual(Array.from(p.plan(srs().retrieval,D1).extras,q=>q.taskId),['v3','v4','v5'],
 'these engine offers still need the real app’s saved-classroom-completion route check')
console.log('OK · #173 C3 practice-only, legacy receipt/date/backup unchanged, current due and independent goals separate')
