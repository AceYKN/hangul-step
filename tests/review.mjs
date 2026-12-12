import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const engine=runInNewContext(['course','guide','engine'].map(name=>readFileSync('src/'+name+'.js','utf8')).join('\n')+
 '\n;({course,emptyState,restore,finish,due,recordReview})')
const {course,emptyState,restore,finish,due,recordReview}=engine
const at=(date,time='00:00:00')=>Date.parse(date+'T'+time)
const reload=state=>restore(JSON.stringify(state))
const ready=(state,now)=>Array.from(due(state,now))
const oldTZ=process.env.TZ
try{
 for(const [zone,start,d1,d4,d11] of [
  ['Asia/Taipei','2026-12-31','2027-01-01','2027-01-04','2027-01-11'],
  ['UTC','2028-02-28','2028-02-29','2028-03-03','2028-03-10'],
  ['America/New_York','2026-03-07','2026-03-08','2026-03-11','2026-03-18'],
  ['America/New_York','2026-10-31','2026-11-01','2026-11-04','2026-11-11'],
  ['Australia/Lord_Howe','2026-10-03','2026-10-04','2026-10-07','2026-10-14']
 ]){
  process.env.TZ=zone
  let s=emptyState()
  finish(s,0,at(start,'23:59:59.999'))
  for(const [n,date] of [d1,d4,d11].entries()){
   s=reload(s)
   assert.equal(s.records[0].dueDate,date,zone)
   assert.equal(s.records[0].due,at(date))
   assert.deepEqual(ready(s,at(date)-1),[])
   recordReview(s,0,true,at(date)-1)
   assert.equal(s.records[0].round,n)
   assert.deepEqual(ready(s,at(date)),[0])
   recordReview(s,0,true,at(date,'23:59:59'))
   recordReview(s,0,true,at(date,'23:59:59'))
   assert.equal(s.records[0].round,n+1)
  }
  assert.deepEqual(ready(reload(s),at('2030-01-01')),[])
 }
 process.env.TZ='America/New_York'
 // v1 used a duration, so spring-forward could push the timestamp into the wrong day.
 const old={records:[{round:0,due:at('2026-03-07','23:30:00')+86400000},
  {round:1,due:at('2026-10-31','00:30:00')+3*86400000},{round:3,due:0}],
  mistakes:['0:5','3:1'],step:1}
 let s=reload(old)
 assert.equal(s.records[0].dueDate,'2026-03-08')
 assert.equal(s.records[1].dueDate,'2026-11-03')
 assert.equal(s.records[2].round,3)
 assert.equal(s.step,1)
 assert.deepEqual([...s.mistakes],old.mistakes)
 const saved=JSON.stringify(s)
 for(const zone of ['Pacific/Kiritimati','America/Los_Angeles','Asia/Taipei']){
  process.env.TZ=zone
  s=restore(saved)
  assert.equal(s.records[0].dueDate,'2026-03-08')
  assert.equal(s.records[0].due,at('2026-03-08'))
  assert.deepEqual(ready(s,at('2026-03-08')-1),[])
  assert.deepEqual(ready(s,at('2026-03-08')),[0])
  assert.deepEqual(Array.from(s.records,r=>r.round),[0,1,3])
 }
 // Overdue work advances one schedulable round from the actual day of success.
 recordReview(s,0,true,at('2026-06-20'))
 assert.equal(s.records[0].dueDate,'2026-06-23')
 assert.deepEqual(ready(s,at('2026-06-20')),[])
 for(const record of [null,{round:-1,due:33},{round:1,due:1e20},{round:1,due:'7'},
  {round:2,due:1,dueDate:'2026-02-29'},{round:0,due:1,dueDate:'2026-07-01T00:00'}]){
  assert.equal(reload({...old,records:[record]}).records.length,0)
 }
 // A removed/out-of-range question or step must not erase the rest of the book.
 s=reload({...old,step:999,mistakes:['0:5','0:5','0:999','0:bad','3:0','4:1',null]})
 assert.equal(s.records.length,3)
 assert.deepEqual([...s.mistakes],['0:5','3:0'])
 assert.equal(s.step,0)
 // An invalid v1 number must not expose an unseen writing task via the mistake book.
 assert.deepEqual([...reload({...old,mistakes:['0:6','0:7','0:8']}).mistakes],[])
}finally{
 if(oldTZ===undefined)delete process.env.TZ
 else process.env.TZ=oldTZ
}
console.log('OK · local calendar reviews, DST, travel, legacy progress and damaged data')
