import assert from 'node:assert/strict'
import {createHash,webcrypto} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const src=['retrieval','spiral-pilot','spiral-ext','track-backup'].map(s=>readFileSync('src/'+s+'.js','utf8')).join('\n')
const {createTrackBackup,R,lessons,skillEdition}=runInNewContext(src+'\n;({createTrackBackup,R:HangulRetrieval,lessons:HangulSpiralPilot.SPIRAL_LESSONS,skillEdition:HangulSpiralPilot.skillEdition})',{crypto:webcrypto,TextEncoder})
const json=JSON.stringify,copy=x=>JSON.parse(json(x))
const values=new Map([['hangul-step.v1','unchanged legacy'],['hangul-step.v2','unchanged history']])
const storage={
 getItem:k=>values.get(k)??null,
 setItem(k,v){if(this.deny)throw Error('quota');values.set(k,v)}
}
const sk='hangul-step.spiral.v1',ck='hangul-step.curriculum.v1'
const zone='Asia/Taipei',day='2026-12-31',tomorrow='2027-01-01'
const first=lessons[0].lessonId,old=lessons[33].lessonId
const listen={lessonId:first,skill:'listen',taskId:'s01-l1',audioSource:'licensed-demo',zone,day}
const aid='s46-ime-coda-space:1:s46-r1'
assert(lessons[45].exercises.some(e=>e.id==='s46-r1'))
const store=createTrackBackup('spiral',lessons,storage)
const retrieve=(r,a)=>R.recordAttempt(r,a).state
let state=retrieve(R.createRetrievalState(),{...listen,correct:true})
const id=R.targetKey(listen)
const daily={...listen,day:tomorrow,correct:false}
for(const [i,a]of [{...daily,invalidReason:'audio_error'},daily,{...daily,isCorrection:true,correct:true}].entries()){
 const submissionId=json(['spiral-review',id,tomorrow,tomorrow,i+1])
 state=retrieve(state,{...a,submissionId})
 const h=state.targets[id].history.at(-1)
 Object.assign(h,{dailyReview:true,mode:'recognition',audioSource:listen.audioSource,listeningEvidence:false,
  rates:i?[.8]:[],plays:i?1:0})
}
state=retrieve(state,{lessonId:old,edition:1,taskId:'s34-c1',day:tomorrow,correct:true,skill:'read'})
const existing={completed:[first,old],retrieval:state,previewAll:true,privateNote:'do not export'}
values.set(sk,json(existing))
values.set(sk+'.aid.'+aid,tomorrow)
const view=await store.open(),files=await view.backupParts()
assert.equal(values.get(sk),json(existing))
assert.doesNotMatch(files[0],/do not export|previewAll|privateNote|[ㄱ-ㅣ가-힣]/u)
assert.equal(JSON.parse(files[0]).data.aid[aid],tomorrow)
values.delete(sk+'.aid.'+aid)
const baseline=json({completed:[first],previewAll:false,privateNote:'keep here'})
values.set(sk,baseline)
const second=await store.open()
const preview=await second.inspect(files)
assert.equal(preview.after.completed,2)
// S34 read:1 is still in history but must not inflate the active plan.
assert.equal(preview.after.attempts,5)
assert.equal(preview.after.targets,1)
assert.equal(preview.after.due,1)
assert.equal(values.get(sk),baseline)
await second.confirm(preview)
await assert.rejects(second.confirm(preview))
const restored=JSON.parse(values.get(sk))
assert.deepEqual(restored.retrieval,copy(state))
assert.equal(restored.previewAll,false)
assert.equal(restored.privateNote,'keep here')
assert.equal(restored.restoredAid[aid],tomorrow)
assert.equal(restored.retrieval.targets[old+':core:read:2'],undefined)
assert.equal(retrieve(restored.retrieval,{...daily,submissionId:state.seenSubmissions[0]}).targets[id].history.length,4)
const fresh=await store.open()
assert(!json(await fresh.backupParts()).includes('backupUndo'))
const undo=fresh.rollback()
assert.equal(undo.after.completed,1)
await fresh.confirm(undo)
assert.equal((await store.open()).rollback,null)
assert.equal(JSON.parse(values.get(sk)).retrieval,undefined)
const safe=await store.open(),expected=values.get(sk)
storage.deny=true
await assert.rejects(safe.confirm(await safe.inspect(files)),/无法写入/)
assert.equal(values.get(sk),expected)
storage.deny=false
const stale=await safe.inspect(files)
values.set(sk,baseline)
await assert.rejects(safe.confirm(stale),/另一页/)
assert.equal(values.get(sk),baseline)
function change(file,edit){
 const {checksum,...body}=JSON.parse(file)
 edit(body)
 return json({...body,checksum:createHash('sha256').update(json(body)).digest('hex')})
}
await assert.rejects(safe.inspect([files[0].replace('Taipei','Taiwan')]),/校验/)
for(const edit of [
 p=>p.schema++,p=>p.data.completed.push('not-published'),p=>p.data.aid.private='2026-12-31',
 p=>p.data.retrieval.targets[id].round=99,p=>Object.assign(p.data.retrieval.targets[id],{phase:'maintenance',round:3}),
 p=>p.data.retrieval.targets[id].history[1].answer='secret',
 p=>p.data.retrieval.targets[id].history[1].listeningEvidence=true,
 p=>p.data.retrieval.targets[id].history[1].zone='user@host.com',p=>p.data.retrieval.targets[id].transferPassed=true,
 p=>p.data.retrieval.seenSubmissions.push('not an ID'),p=>p.data.retrieval.targets[id].exposed.push('unregistered'),
 p=>Object.defineProperty(p.data,'__proto__',{value:{polluted:1},enumerable:true})
])await assert.rejects(safe.inspect([change(files[0],edit)]))
assert.equal(values.get(sk),baseline)
const large=copy(existing)
const log=large.retrieval.targets[id].history
for(let i=0;i<9000;i++)log.push(log[3])
values.set(sk,json(large))
const big=await store.open()
const parts=await big.backupParts()
assert(parts.length>1&&parts.every(p=>Buffer.byteLength(p)<=1024*1024))
assert.equal((await big.inspect([...parts].reverse())).after.attempts,9005)
await assert.rejects(big.inspect(parts.slice(1)))
await assert.rejects(big.inspect([parts[0],...parts.slice(0,-1)]))
values.set(sk,'broken')
await assert.rejects(store.open())
assert.equal(values.get(sk),'broken')
// Synthetic approved-catalog view only. No stage is published by this test.
const lesson={no:117,stage:1,lessonId:'fixture',title:'标题',edition:1,
 exercises:[{id:'p1',targetId:'spell',kind:'compose',skill:'write'}],
 revisit:[{id:'d1',targetId:'spell',kind:'compose',skill:'write',modality:'spelling'}]}
const test=createTrackBackup('curriculum',[lesson],storage)
const desc={lessonId:lesson.lessonId,skill:'write',pointId:'spell',edition:1}
const k=R.targetKey(desc)
const submitted=json([k,'p1',day,0])
let r=retrieve(R.createRetrievalState(),{...desc,day,zone,taskId:'p1',correct:false,submissionId:submitted})
r.targets[k].history[0].mode='production'
const oldSrs={title:'private local title',round:0,dueDate:tomorrow,retrieval:r}
const inProgress={version:1,completed:{},srs:{117:oldSrs},speakLogs:{voice:'private voice'},writingDrafts:{essay:'private essay'}}
values.set(ck,json(inProgress))
const draft=await (await test.open()).backupParts()
assert(!draft[0].includes('private'))
const scheduled=json(['scheduled',k,tomorrow,'review','d1',1,tomorrow,0])
r=retrieve(r,{...desc,day:tomorrow,zone,taskId:'d1',correct:true,submissionId:scheduled})
Object.assign(r.targets[k].history[1],{mode:'production',modality:'spelling',queueMode:'review'})
r.targets[k].help={taskId:'p1',day:tomorrow}
const rec={lessonId:lesson.lessonId,stage:1,doneAt:Date.now(),independent:false}
const now={...inProgress,writingDrafts:{essay:'only here'},completed:{117:rec},
 srs:{117:{title:lesson.title,round:r.targets[k].round,dueDate:r.targets[k].dueDate,retrieval:r}}}
values.set(ck,json(now))
const current=await test.open()
await assert.rejects(current.inspect(files))
await current.confirm(await current.inspect(draft))
const target=JSON.parse(values.get(ck))
assert.deepEqual(target.completed,{})
assert.equal(target.writingDrafts.essay,'only here')
assert.equal(target.srs[117].title,lesson.title)
assert.equal(target.srs[117].retrieval.targets[k].history[0].result,'miss')
const reverted=await test.open()
await reverted.confirm(reverted.rollback())
assert.deepEqual(JSON.parse(values.get(ck)),copy(now))
assert.equal(values.get(sk),'broken')
assert.equal(values.get('hangul-step.v1'),'unchanged legacy')
assert.equal(values.get('hangul-step.v2'),'unchanged history')
console.log('OK · per-track backup, exact history and editions, daily + advanced tokens, private fields, quota, undo, stale view, split files')
// Exercise every published non-guided activity, keeping its own ID/edition.
let every=R.createRetrievalState(),count=0
for(const l of lessons)for(const e of l.exercises){
 if(e.tier==='guided'||e.kind==='speak_selfcheck')continue
 const skill=e.kind==='choice'?'read':e.kind==='spell'?'write':'listen'
 every=retrieve(every,{lessonId:l.lessonId,edition:skillEdition(l,skill),taskId:e.id,skill,zone,day,
  correct:true,changeType:e.changeType||'none',audioSource:e.audioSource})
 count++
}
assert(count>=121)
values.set(sk,json({completed:lessons.map(l=>l.lessonId),retrieval:every}))
const all=await store.open()
assert.equal((await all.inspect(await all.backupParts())).after.attempts,count)
// A write-only edition bump is not permission to import a future listen
// target. Recompute both the target key and checksum to isolate this guard.
for(const i of [2,17]){
 const prefix=lessons[i].lessonId+':core:'
 assert(every.targets[prefix+'write:2']&&every.targets[prefix+'listen:1'])
 for(const [skill,n] of [['listen',1],['write',2]]){
  const altered=change((await all.backupParts())[0],packet=>{
   const targets=packet.data.retrieval.targets
   const key=prefix+skill+':'+n
   const next={...targets[key],edition:n+1}
   delete targets[key]
   targets[R.targetKey(next)]=next
  })
  await assert.rejects(all.inspect([altered]))
 }
}
console.log('OK · every active Spiral activity round-tripped:',count)
