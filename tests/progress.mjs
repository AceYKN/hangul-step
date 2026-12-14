import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {createHash,webcrypto} from 'node:crypto'
const source=['course','guide','engine','progress'].map(s=>readFileSync('src/'+s+'.js','utf8')).join('\n')
const {course,guides,emptyState,restore,finish,recordReview,recordExtra,correctReview,nextExtra,createProgressVault}=
 runInNewContext(source+'\n;({course,guides,emptyState,restore,finish,recordReview,recordExtra,correctReview,nextExtra,createProgressVault})',
 {TextEncoder,crypto:webcrypto})
const catalogue=Array.from(course,(l,i)=>({lessonId:l.lessonId,edition:l.edition,
 stepCount:l.steps.length,checkCount:l.checks.length,revisitCount:l.revisit.length,extraCount:guides[i].variants.length}))
assert(catalogue.length>=111)
const v1='hangul-step.v1',v2='hangul-step.v2'
const json=JSON.stringify,native=value=>JSON.parse(json(value))
const sig=data=>createHash('sha256').update(json(data)).digest('hex')
const at=date=>Date.parse(date+'T23:30:00')
function memory(legacy){
 const values=new Map([['hangul-step.ja','off']])
 if(legacy!==undefined)values.set(v1,legacy)
 return {
  values,writes:[],deny:false,readFailure:0,
  getItem(k){
   if(this.deny||this.readFailure-->0)throw Error('disabled')
   return values.get(k)??null
  },
  setItem(k,value){
   assert.equal(k,v2,'legacy store is immutable')
   if(this.quota)throw Error('quota')
   values.set(k,value)
   this.writes.push(k)
   if(this.failNextRead){this.failNextRead=false;this.readFailure=1}
   if(this.race)values.set(k,this.race)
  },
  removeItem(k){assert.equal(k,v2);values.delete(k)}
 }
}
const open=(storage,opts={})=>createProgressVault({catalogue,storage,...opts})
const expectProjection=async(api,view,raw)=>{
 const state=await api.project(view)
 assert.deepEqual(native(state),native(restore(raw)))
}
const originalTZ=process.env.TZ
try{
 process.env.TZ='America/New_York'
 const earlier={records:[{round:0,due:at('2026-03-07')+86400000},{round:1,due:at('2026-10-31')+259200000},
  {round:3,due:0}],mistakes:['0:5','3:1'],step:1}
 const old=json(earlier),host=memory(old),api=open(host)
 let view=await api.open()
 assert.equal(view.source,'v1')
 assert.equal(host.writes.length,0)
 assert.equal(view.data.records[0].dueDate,'2026-03-08')
 assert.equal(view.data.records[1].dueDate,'2026-11-03')
 await expectProjection(api,view,old)
 const snapshot=await api.backup(view)
 assert(!/[ㄱ-ㅣ가-힣]/u.test(snapshot))
 const token=await api.inspect(view,snapshot)
 assert.equal(token.before.completed,3)
 assert.equal(token.after.completed,3)
 assert.equal(host.writes.length,0)
 process.env.TZ='Asia/Taipei'
 view=await api.confirm(token)
 assert.equal(host.values.get(v1),old)
 assert.equal(host.values.get('hangul-step.ja'),'off')
 assert.equal((await api.project(view)).records[0].due,Date.parse('2026-03-08T00:00:00'))
 assert.equal((await api.project(await api.open())).step,1)
 await assert.rejects(()=>api.confirm(token),/重新检查/)
 const raw=json({...earlier,step:999,mistakes:['3:0','3:0','0:99','0:6','9:2']})
 const tolerant=open(memory(raw)),restored=await tolerant.open()
 assert.equal(restored.warnings.length,2)
 await expectProjection(tolerant,restored,raw)
 await assert.rejects(()=>api.inspect(view,raw),/失效/)
 const sparse=open(memory(JSON.stringify({records:[]})))
 assert.deepEqual(native(await sparse.project(await sparse.open())),native(emptyState()))
 const l0=catalogue[0].lessonId
 const base=emptyState()
 for(let i=0;i<catalogue.length;i++){
  finish(base,i,at('2026-12-30'))
  switch(i%5){
   case 0:
    recordReview(base,i,false,at('2026-12-31'))
    base.mistakes.push(i+':3')
    correctReview(base,i,3)
    recordExtra(base,i,nextExtra(base,i),false,at('2026-12-31'))
    base.mistakes.push(i+':6')
    break
   case 1:
    recordReview(base,i,true,at('2026-12-31'))
    recordReview(base,i,false,at('2027-01-03'))
    base.mistakes.push(i+':4')
    correctReview(base,i,4)
    break
   case 2:
    for(const day of ['2026-12-31','2027-01-03','2027-01-10'])recordReview(base,i,true,at(day))
    break
   case 3:
    recordReview(base,i,false,at('2026-12-31'))
    base.mistakes.push(i+':3')
    correctReview(base,i,3)
    recordExtra(base,i,nextExtra(base,i),true,at('2026-12-31'))
    break
   case 4:
    recordReview(base,i,true,at('2026-12-31'))
    recordReview(base,i,true,at('2027-01-03'))
    break
  }
 }
 const all=json(base),disk=memory(all),loaded=[]
 const vault=open(disk,{ensure:async i=>loaded.push(i)})
 let full=await vault.open()
 assert.deepEqual(loaded,Array.from(base.records,(r,i)=>r.attempted?.length||r.repair===null?i:-1).filter(i=>i>=0))
 assert.deepEqual(native(await vault.project(full)),native(base))
 const file=await vault.backup(full)
 assert(!/[ㄱ-ㅣ가-힣]/u.test(file))
 assert.equal(disk.writes.length,0)
 full=await vault.saveLegacy(full,base)
 await expectProjection(vault,await vault.open(),all)
 const dims=vault.report(full,l0,'core').dimensions
 assert.deepEqual(Object.values(dims).map(d=>d.status),['未测','未测','旧版书面轨迹','未测'])
 const initial=await vault.inspect(full,old)
 full.data.records.length=0 // the public view cannot alter the transaction
 const smaller=await vault.confirm(initial)
 assert.equal(smaller.data.records.length,3)
 assert.equal(disk.values.get(v1),all)
 assert.equal(smaller.canUndo,true)
 const reopened=await vault.open()
 const undo=vault.rollback(reopened)
 assert.equal(undo.after.completed,catalogue.length)
 full=await vault.confirm(undo)
 assert.equal(await vault.backup(full),file)
 assert.equal(disk.values.get(v1),all)
 const before=disk.values.get(v2)
 const negative=[
  d=>d.extra='unsafe',d=>d.records[0].round=4,d=>d.records[0].points[0].edition++,
  d=>d.records[0].points.push({...d.records[0].points[0]}),
  d=>d.records[0].lessonId=d.records[1].lessonId,d=>d.records[1].dueDate='2026-12-31',
  d=>d.records[0].attempted=[],d=>d.records[0].attempted=['v99'],
  d=>d.mistakes.push(d.mistakes[0]),d=>d.mistakes.push({lessonId:l0,task:'v2'}),
  d=>d.mistakes=d.mistakes.filter(m=>m.task!=='v1'),
  d=>d.active=l0,d=>d.step=1,d=>d.records[4].dueDate='2027-02-29',
  d=>d.records[4].dueDate='2027-01-01T00:00Z',d=>d.records[2].dueDate='2026-12-30',
  d=>d.evidence.push({lessonId:l0,pointId:'core',edition:1,task:'c1',skill:'listen',result:'correct',day:'2026-12-13'}),
  d=>d.evidence.push({lessonId:l0,pointId:'core',edition:1,task:'c1',skill:'read',result:'reviewed',day:'2026-12-13'}),
  d=>d.evidence.push({lessonId:l0,pointId:'core',edition:1,task:'p1',skill:'write',result:'correct',day:'2026-12-13',answer:'not allowed'}),
  d=>d.records[0].points[0].id='constructor',d=>d.records[0].task='x'
 ]
 for(const mutate of negative){
  const packet=JSON.parse(file)
  mutate(packet.data)
  packet.checksum=sig(packet.data)
  await assert.rejects(()=>vault.inspect(full,json(packet)))
 }
 for(const bad of ['not-json','null','{}',' '.repeat(1024*1024+1),'中'.repeat(350000),
  file.replace('"schema":2','"schema":3'),file.replace('"round":0','"round":1'),
  '{"records":[],"__proto__":{"x":true}}','{"records":[{"round":3,"due":1}]}']){
  await assert.rejects(()=>vault.inspect(full,bad))
 }
 assert.equal(disk.values.get(v2),before)
 const quota=await vault.inspect(full,old)
 disk.quota=true
 await assert.rejects(()=>vault.confirm(quota),/quota/)
 disk.quota=false
 assert.equal(disk.values.get(v2),before)
 const broken=await vault.inspect(full,old)
 disk.failNextRead=true
 await assert.rejects(()=>vault.confirm(broken),/已保留/)
 assert.equal(disk.values.get(v2),before)
 const next=await vault.inspect(full,old)
 disk.race='other-tab'
 await assert.rejects(()=>vault.confirm(next),/无法确认/)
 assert.equal(disk.values.get(v2),'other-tab')
 assert.equal(disk.values.get(v1),all)
 await assert.rejects(()=>vault.open(),/JSON/)
 const denied=memory(old),noAccess=open(denied)
 denied.deny=true
 await assert.rejects(()=>noAccess.open(),/disabled/)
 assert.equal(denied.writes.length,0)
 denied.deny=false
 const fresh=await noAccess.open()
 const failed=await noAccess.inspect(fresh,file)
 denied.failNextRead=true
 await assert.rejects(()=>noAccess.confirm(failed),/已保留/)
 assert(!denied.values.has(v2))
 const stale=await noAccess.inspect(fresh,file)
 denied.values.set(v1,all)
 await assert.rejects(()=>noAccess.confirm(stale),/另一页/)
 assert(!denied.values.has(v2))
 assert.equal(denied.values.get(v1),all)
 const missing=open(memory(all),{ensure:async()=>{throw Error('packet offline')}})
 await assert.rejects(()=>missing.open(),/offline/)
 const corrupted=memory(old)
 corrupted.values.set(v2,json({revision:1,current:{schema:3},previous:null}))
 await assert.rejects(()=>open(corrupted).open())
 assert.equal(corrupted.values.get(v1),old)
 assert.equal(corrupted.writes.length,0)
 // Test-only media IDs. The published book has no eligible blind or
 // speaking tasks yet; no learner recordings or pass flags enter this file.
 const outline=n=>catalogue.map((l,i)=>i?l:{...l,points:[
  {id:'core',edition:n,read:['c1','c2'],write:['p1'],listen:['blind-1'],speak:['oral-1']},
  {id:'detail',edition:1,read:['c2'],write:['d1']}
 ]})
 const home=memory(old),engine=open(home,{catalogue:outline(1)})
 let learner=await engine.open()
 const event={lessonId:l0,pointId:'core',skill:'read',task:'c1',day:'2026-12-13',
  result:'correct',independent:true,fresh:true}
 for(const override of [{independent:false},{fresh:false},{lessonId:catalogue[8].lessonId},{skill:'speak',task:'oral-1'},
  {skill:'listen',task:'blind-1',audio:'tts',hidden:true,finished:true},
  {skill:'listen',task:'blind-1',audio:'licensed-demo',hidden:true,finished:true},
  {skill:'listen',task:'blind-1',audio:'licensed-reviewed',hidden:false,finished:true},
  {skill:'listen',task:'blind-1',audio:'licensed-reviewed',hidden:true,finished:false},
  {result:'certified'}]){
  await assert.rejects(()=>engine.observe(learner,{...event,...override}))
 }
 assert.equal(home.writes.length,0)
 const oldPreview=await engine.inspect(learner,file)
 learner=await engine.observe(learner,event)
 await assert.rejects(()=>engine.confirm(oldPreview),/另一页/)
 await assert.rejects(()=>engine.observe(learner,event),/重复/)
 learner=await engine.observe(learner,{...event,pointId:'detail',task:'c2'})
 assert.deepEqual(Object.values(engine.report(learner,l0,'core').dimensions).map(d=>d.status),
  ['独立答对','未测','旧版书面轨迹','未测'])
 learner=await engine.observe(learner,{...event,skill:'listen',task:'blind-1',audio:'licensed-reviewed',hidden:true,finished:true})
 learner=await engine.observe(learner,{...event,skill:'write',task:'p1',result:'retry'})
 const speaking={...event,skill:'speak',task:'oral-1',result:'self',recorded:true,replayed:true,consent:true,rubric:[2,1,0,1,2,1]}
 for(const override of [{replayed:false},{rubric:[2,1]},{rubric:[2,2,2,2,2,3]},{consent:false},{result:'correct'}]){
  await assert.rejects(()=>engine.observe(learner,{...speaking,...override}))
 }
 learner=await engine.observe(learner,speaking)
 assert.deepEqual(Object.values(engine.report(learner,l0,'core').dimensions).map(d=>d.status),
  ['独立答对','独立答对','待纠正','本地自评'])
 assert(!/replayed|consent|recorded|audio|tts|answer/.test(await engine.backup(learner)))
 const upgrade=open(home,{catalogue:outline(2)})
 let upgraded=await upgrade.open()
 assert.equal(upgrade.report(upgraded,l0,'core').reconfirm,true)
 assert.equal(upgrade.report(upgraded,l0,'detail').reconfirm,false)
 assert.equal(upgrade.report(upgraded,l0,'detail').dimensions.read.status,'独立答对')
 assert.equal(upgrade.report(upgraded,catalogue[1].lessonId,'core').reconfirm,false)
 assert.deepEqual(Object.values(upgrade.report(upgraded,l0,'core').dimensions).map(d=>d.status),
  ['待复认','待复认','待复认','待复认'])
 upgraded=await upgrade.observe(upgraded,{...event,task:'c2'})
 assert.equal(upgrade.report(upgraded,l0,'core').dimensions.write.status,'待复认')
 assert.equal(upgrade.report(upgraded,l0,'core').dimensions.read.status,'独立答对')
 assert.equal(upgrade.report(upgraded,l0,'core').dimensions.read.count,1)
 const pending=()=>Object.entries(upgrade.report(upgraded,l0,'core').dimensions)
  .filter(([,d])=>d.reconfirm).map(([skill])=>skill)
 assert.equal(upgrade.report(upgraded,l0,'core').reconfirm,true)
 assert.deepEqual(pending(),['listen','write','speak'])
 upgraded=await upgrade.observe(upgraded,{...event,skill:'listen',task:'blind-1',audio:'licensed-reviewed',hidden:true,finished:true})
 assert.equal(upgrade.report(upgraded,l0,'core').reconfirm,true)
 assert.deepEqual(pending(),['write','speak'])
 upgraded=await upgrade.observe(upgraded,{...event,skill:'write',task:'p1'})
 assert.equal(upgrade.report(upgraded,l0,'core').reconfirm,true)
 assert.deepEqual(pending(),['speak'])
 upgraded=await upgrade.observe(upgraded,speaking)
 assert.equal(upgrade.report(upgraded,l0,'core').reconfirm,false)
 assert.equal(upgrade.report(upgraded,l0,'core').dimensions.speak.status,'本地自评')
 assert.deepEqual(pending(),[])
 await assert.rejects(()=>engine.open(),/版本/)
 assert.equal(home.values.get(v1),old)
 // A complete v1 book remains complete when new lessons ship; the first
 // new lesson is merely open at step zero, never marked passed.
 const more=[...catalogue,{...catalogue[0],lessonId:'next-fixture'}]
 const bigger=open(memory(),{catalogue:more,legacyLength:catalogue.length})
 const appended=await bigger.confirm(await bigger.inspect(await bigger.open(),file))
 assert.equal(appended.data.active,'next-fixture')
 assert.equal(appended.data.records.length,catalogue.length)
 await expectProjection(bigger,appended,all)
 for(const custom of [false,true]){
  const solo={...more.at(-1),stepCount:1,checkCount:1}
  if(custom)solo.points=[{id:'focus',edition:1,read:['c1']}]
  const isolated=open(memory(),{legacyLength:0,catalogue:[solo]})
  let live=await isolated.open()
  const send=async(task,result,mode,independent)=>{
   live=await isolated.saveNative(live,{lessonId:solo.lessonId,kind:'answer',task,result,mode,independent,day:'2026-12-13'})
  }
  live=await isolated.saveNative(live,{kind:'step',step:1,lessonId:solo.lessonId})
  for(const task of ['c1','p1']){
   await send(task,'retry','learn',false)
   await send(task,'correct','mistake',true)
   live=await isolated.open()
   assert(live.data.mistakes.some(m=>m.task===task))
   await send(task,'correct','learn',true)
  }
  assert.equal(live.data.records[0].repair,null)
  assert.equal(live.data.records[0].dueDate,undefined)
  assert.equal(live.data.evidence.length,0)
 }
 const nextLesson={...more.at(-1),stepCount:2,checkCount:3}
 const nativeHost=memory(all)
 const api2=open(nativeHost,{catalogue:[...catalogue,nextLesson],legacyLength:catalogue.length})
 let student=await api2.open()
 const target=nextLesson.lessonId
 const editedActive=JSON.parse(await api2.backup(student))
 const activeFile=()=>json({...editedActive,checksum:sig(editedActive.data)})
 editedActive.data.step=5
 assert.equal((await api2.inspect(student,activeFile())).after.step,5)
 editedActive.data.step=6
 await assert.rejects(()=>api2.inspect(student,activeFile()),/续学位置/)
 editedActive.data.step=0
 editedActive.data.mistakes.push({lessonId:target,task:'p1'})
 await assert.rejects(()=>api2.inspect(student,activeFile()),/错题/)
 editedActive.data.mistakes.pop()
 editedActive.data.evidence.push({...eventHistory(target),task:'p1',skill:'write'})
 function eventHistory(lessonId){return {lessonId,pointId:'core',edition:1,day:'2026-12-31',result:'correct'}}
 await assert.rejects(()=>api2.inspect(student,activeFile()),/尚未开放/)
 editedActive.data.evidence[0].task='v1'
 await assert.rejects(()=>api2.inspect(student,activeFile()),/尚未作答/)
 const lastOldStep={...earlier,step:catalogue[3].stepCount+catalogue[3].checkCount+1}
 assert.equal((await api2.inspect(student,json(lastOldStep))).after.step,lastOldStep.step)
 const sync=async action=>{
  const writes=nativeHost.writes.length
  student=await api2.saveNative(student,{lessonId:target,...action})
  assert.equal(nativeHost.writes.length,writes+1,'one transaction per action')
  assert.deepEqual(native((await api2.open()).data),native(student.data))
  return student.data.records.at(-1)
 }
 const action=(task,result='correct',mode='learn',day='2026-12-31',independent=true)=>({
  kind:'answer',task,day,mode,result,independent
 })
 const step=n=>({kind:'step',step:n})
 await assert.rejects(()=>sync(step(2)),/跳过/)
 await assert.rejects(()=>sync(action('p1')),/当前步骤/)
 await sync(step(1))
 await sync(step(2))
 await assert.rejects(()=>sync(step(3)),/跳过/)
 await assert.rejects(()=>sync(action('c2')),/当前步骤/)
 await sync(action('c1','retry'))
 assert.equal(student.data.step,2)
 await sync(action('c1'))
 assert.equal(student.data.step,3)
 assert.equal(api2.report(student,target,'core').dimensions.read.status,'待纠正')
 await sync(action('c2'))
 await sync(action('c3'))
 await sync(action('p1','retry'))
 assert.equal(student.data.step,5)
 student=await api2.open()
 let record=await sync(action('p1'))
 assert.equal(record.repair,null)
 assert.equal(record.dueDate,undefined)
 assert.equal(student.data.active,null)
 assert.equal(api2.report(student,target,'core').dimensions.write.status,'待纠正')
 await assert.rejects(()=>sync(action('d1','correct','due')),/到期/)
 await assert.rejects(()=>sync(action('v2','correct','extra')),/没有这道/)
 record=await sync(action('v1','correct','extra'))
 assert.equal(record.dueDate,'2027-01-01')
 await assert.rejects(()=>sync(action('d1','correct','due')),/到期/)
 record=await sync(action('d1','retry','due','2027-01-01'))
 assert.equal(record.repair,'d1')
 record=await sync(action('d1','correct','due','2027-01-01',false))
 assert.equal(record.repair,null)
 assert.equal(record.dueDate,undefined)
 await assert.rejects(()=>sync(action('v1','correct','extra')),/没有这道/)
 record=await sync(action('v2','correct','extra','2027-01-01'))
 assert.equal(record.dueDate,'2027-01-02')
 record=await sync(action('d1','correct','due','2027-01-02'))
 assert.equal(record.dueDate,'2027-01-05')
 record=await sync(action('d4','correct','due','2027-01-05'))
 assert.equal(record.dueDate,'2027-01-12')
 record=await sync(action('d11','correct','due','2027-01-12'))
 assert.equal(record.round,3)
 assert.equal(record.dueDate,undefined)
 assert.equal(student.data.evidence.filter(e=>e.task==='d1').length,1)
 record=await sync(action('d1','correct','mistake','2027-01-13'))
 assert.equal(record.round,3)
 assert(!student.data.mistakes.some(m=>m.lessonId===target&&m.task==='d1'))
 const projected=await api2.project(student)
 student=await api2.saveLegacy(student,projected)
 assert.equal(student.data.records.at(-1).lessonId,target)
 assert.equal(student.data.records.at(-1).round,3)
 assert.equal(nativeHost.values.get(v1),all)
 student=await api2.confirm(await api2.inspect(student,file))
 await sync(step(1))
 await sync(step(2))
 for(const task of ['c1','c2','c3','p1'])record=await sync(action(task))
 assert.equal(record.dueDate,'2027-01-01')
 record=await sync(action('d1','retry','due','2027-01-01'))
 record=await sync(action('d1','correct','mistake','2027-01-01'))
 assert.equal(record.repair,null)
 record=await sync(action('v1','retry','extra','2027-01-01'))
 assert.equal(record.repair,'v1')
 record=await sync(action('v1','correct','extra','2027-01-01',false))
 assert.equal(record.repair,null)
 record=await sync(action('v2','correct','extra','2027-01-01',false))
 assert.equal(record.repair,null)
 assert.equal(record.dueDate,undefined)
 await assert.rejects(()=>sync(action('v1','correct','extra')),/没有这道/)
 assert.equal(student.data.evidence.filter(e=>e.task==='v2').length,0)
 // Pure storage capacity witness: test-only opaque IDs; no course text or
 // evidence is shipped, and no claim that later lessons exist is implied.
 const large=n=>Array.from({length:n},(_,i)=>({
  lessonId:'fixture-capacity-point-'+(i+1),edition:2,checkCount:4,stepCount:12,revisitCount:3,extraCount:2,
  points:[{id:'focus',edition:2,read:['c1','c2','c3','c4'],write:['p1','d1','d4','d11','v1','v2'],
    listen:['blind-1'],speak:['oral-1']}]
 }))
 const synthetic=large(666-catalogue.length)
 const largeHost=memory(all)
 const big=open(largeHost,{catalogue:[...catalogue,...synthetic],legacyLength:catalogue.length})
 const holder=JSON.parse(file).data
 const table={format:'targets-1',targets:[],rows:[]}
 for(const l of synthetic){
  const {lessonId}=l
  holder.records.push({lessonId,points:[{id:'focus',edition:2}],round:3,attempted:['v1','v2']})
  for(const edition of [1,2]){
   const n=table.targets.push([lessonId,'focus',edition])-1
   for(const skill of ['read','write','listen','speak']){
    for(const task of l.points[0][skill]){
     const row=[n,skill,task,'2026-12-13',skill==='speak'?'self':'correct']
     if(skill==='speak')row.push([0,1,2,2,1,0])
     table.rows.push(row)
     if(edition===1&&(skill==='read'||skill==='write'))holder.mistakes.push({lessonId,task})
    }
   }
  }
 }
 holder.evidence=table
 const packet=d=>json({app:'hangul-step',schema:2,data:d,checksum:sig(d)})
 const encoded=packet(holder)
 assert(Buffer.byteLength(encoded)<1024*1024)
 const many=await big.confirm(await big.inspect(await big.open(),encoded))
 assert.equal(many.data.records.length,666)
 assert.equal(many.data.evidence.length,synthetic.length*24)
 const packed=await big.backup(await big.open())
 const bytes=Buffer.byteLength(packed)
 assert(bytes<1024*1024)
 const replay=await big.confirm(await big.inspect(many,packed))
 assert.deepEqual(native(replay.data),native(many.data))
 assert.equal(largeHost.values.get(v1),all)
 const maxed=largeHost.values.get(v2)
 for(const mutate of [
  e=>e.format='unknown',e=>e.targets[0][1]='missing',e=>e.targets.push(e.targets[0]),
  e=>e.targets.push(['spurious','entry',1]),e=>e.rows[0][0]=e.targets.length,e=>e.rows[0].push('hidden free text'),
  e=>e.rows[0][3]='2026-02-29',e=>e.rows[0][4]='certified',e=>e.rows[0]=e.rows[1],
  e=>e.rows.at(-1).pop()
 ]){
  const malformed=native(holder)
  mutate(malformed.evidence)
  await assert.rejects(()=>big.inspect(replay,packet(malformed)))
 }
 assert.equal(largeHost.values.get(v2),maxed)
 console.log('OK · storage only, synthetic 666 slots · '+many.data.evidence.length+' observations · '+many.data.mistakes.length+' mistakes · '+bytes+' bytes · 10 malformed compact files rejected')
 // Stress a longer-than-published namespace and four historical editions.
 // The authoring contract intentionally sets no upper bound on future units.
 const longId='i'.repeat(160)
 const expanded=synthetic.map(l=>({...l,lessonId:l.lessonId+'-'+longId,edition:4,
  points:[{...l.points[0],id:longId,edition:4}]}))
 const largeData=JSON.parse(await big.backup(many)).data
 assert.equal(largeData.mistakes.format,'record-refs-1')
 for(const invalid of [()=>['bad'],()=>[-1,'p1'],()=>[667,'p1'],()=>[1,'p1','extra']]){
  const corrupt=native(largeData)
  corrupt.mistakes.rows.push(invalid())
  await assert.rejects(()=>big.inspect(replay,packet(corrupt)),/错题索引/)
 }
 const exam=largeData.evidence
 const expandedIndex=new Map(expanded.map((l,i)=>[synthetic[i].lessonId,l.lessonId]))
 for(const r of largeData.records.slice(catalogue.length)){
  r.lessonId=expandedIndex.get(r.lessonId)
  r.points=[{id:longId,edition:4}]
 }
 const updated=exam.targets.map(([lessonId,,edition])=>[expandedIndex.get(lessonId),longId,edition])
 exam.targets=[...updated,...updated.map(([l,p,n])=>[l,p,n+2])]
 exam.rows.push(...exam.rows.map(([i,...etc])=>[i+updated.length,...etc]))
 const longRaw=packet(largeData),longSig=createHash('sha256').update(longRaw).digest('hex')
 function makeParts(text){
  const chunk=480*1024,count=Math.ceil(text.length/chunk)
  return Array.from({length:count},(_,i)=>json({app:'hangul-step',schema:2,format:'parts-1',set:longSig,
   count,part:i+1,payload:text.slice(i*chunk,(i+1)*chunk)}))
 }
 const actualParts=makeParts(longRaw)
 const targetDisk=memory(all)
 const targetVault=open(targetDisk,{catalogue:[...catalogue,...expanded],legacyLength:catalogue.length})
 const initialView=await targetVault.open()
 await assert.rejects(()=>targetVault.inspect(initialView,longRaw),/太大/)
 const edits=[
  p=>p.slice(0,-1),p=>[p[0],...p.slice(0,-1)],p=>[...p,p[0]],
  p=>[p[0].replace('"payload":"{','"payload":"['),...p.slice(1)],
  p=>[p[0].replace(longSig,'a'.repeat(64)),...p.slice(1)],
  p=>[p[0].replace('parts-1','parts-2'),...p.slice(1)],
  p=>[p[0].slice(0,-3)+'"}',...p.slice(1)]
 ]
 for(const change of edits)await assert.rejects(()=>targetVault.inspectParts(initialView,change(actualParts)))
 assert.equal(targetDisk.writes.length,0)
 const largeTicket=await targetVault.inspectParts(initialView,[...actualParts].reverse())
 const fullResult=await targetVault.confirm(largeTicket)
 assert.equal(fullResult.data.evidence.length,exam.rows.length)
 await assert.rejects(()=>targetVault.backup(fullResult),/分卷备份/)
 const exported=await targetVault.backupParts(await targetVault.open())
 assert.deepEqual(Array.from(exported),actualParts)
 assert(exported.every(part=>Buffer.byteLength(part)<=1024*1024))
 const beforeQuota=targetDisk.values.get(v2)
 const smallerFile=await targetVault.inspectParts(fullResult,[file])
 targetDisk.quota=true
 await assert.rejects(()=>targetVault.confirm(smallerFile),/quota/)
 targetDisk.quota=false
 assert.equal(targetDisk.values.get(v2),beforeQuota)
 assert.equal(targetDisk.values.get(v1),all)
 const returned=await targetVault.confirm(targetVault.rollback(fullResult))
 assert.equal(returned.data.records.length,catalogue.length)
 assert.equal((await targetVault.backupParts(returned)).length,1)
 assert.equal((await targetVault.open()).canUndo,true)
 console.log('OK · 666-slot stress fixture · '+exam.rows.length+' observations, long IDs, four editions · '+longRaw.length+' bytes / '+exported.length+' parts · missing, duplicate, mixed, damaged and oversized files rejected; quota safe')
 console.log('OK · native test-only lesson · one write per step/check · correction, repair, transfer exhaustion, calendar, historic prefix')
 console.log('OK · v2 progress · '+catalogue.length+' v1 records · '+negative.length+' signed malformed files · 4 tracks · DST/travel · refusal, rollback, concurrency')
}finally{
 if(originalTZ===undefined)delete process.env.TZ
 else process.env.TZ=originalTZ
}
