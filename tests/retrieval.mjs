// Automated contract tests for src/retrieval.js covering every rule and all 5
// developer examples in spec/retrieval.md.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const R=runInNewContext(readFileSync('src/retrieval.js','utf8')+'\n;globalThis.HangulRetrieval')
const day=(base,n)=>R.addDays(base,n)
const D0='2026-06-01'
const tWrite={lessonId:'s01-block-ai',pointId:'core',skill:'write',edition:1}
const tListen={lessonId:'s01-block-ai',pointId:'core',skill:'listen',edition:1}

// ---------------------------------------------------------------------------
// Example 1 from spec/retrieval.md:
// "D0、D1 顺利，D4 错，D4 订正。第 1 轮仍有效。D5 独立通过第 2 轮，D12 查第 3 轮。
//  若 D5 又错，则退回 0 轮，D6 复查第 1 轮。"
// ---------------------------------------------------------------------------
{
 let s=R.createRetrievalState()
 // D0 first independent completion -> round 0, due D1 (+1d)
 let res=R.recordAttempt(s,{...tWrite,taskId:'p1',day:day(D0,0),correct:true})
 s=res.state
 assert.equal(res.target.round,0)
 assert.equal(res.target.dueDate,day(D0,1))

 // D1 due pass -> round 1, due D4 (+3d)
 res=R.recordAttempt(s,{...tWrite,taskId:'d1',day:day(D0,1),correct:true})
 s=res.state
 assert.equal(res.target.round,1)
 assert.equal(res.target.dueDate,day(D0,4))

 // D4 due MISS -> round 1 PRESERVED (soft lapse!), due D5 (+1d)
 res=R.recordAttempt(s,{...tWrite,taskId:'d4',day:day(D0,4),correct:false})
 s=res.state
 assert.equal(res.target.round,1,'1st miss must preserve round 1')
 assert.equal(res.target.consecutiveMisses,1)
 assert.equal(res.target.recheckPending,true)
 assert.equal(res.target.dueDate,day(D0,5))

 // D4 same-day correction -> does NOT overwrite first miss, does NOT advance round
 res=R.recordAttempt(s,{...tWrite,taskId:'d4',day:day(D0,4),correct:true,isCorrection:true})
 s=res.state
 assert.equal(res.target.round,1)
 assert.equal(res.target.dueDate,day(D0,5))

 // D4 another wrong attempt on same day -> must NOT double-demote!
 res=R.recordAttempt(s,{...tWrite,taskId:'d4-extra',day:day(D0,4),correct:false})
 s=res.state
 assert.equal(res.target.round,1,'same-day repeated misses must never demote')
 assert.equal(res.target.consecutiveMisses,1)

 // Branch A: D5 independent pass -> round 2, due D12 (+7d)
 const branchA=R.recordAttempt(s,{...tWrite,taskId:'d4',day:day(D0,5),correct:true})
 assert.equal(branchA.target.round,2)
 assert.equal(branchA.target.consecutiveMisses,0)
 assert.equal(branchA.target.dueDate,day(D0,12))

 // Continue Branch A to Round 3 -> enters 30-day maintenance, then 60-day maintenance
 const r3=R.recordAttempt(branchA.state,{...tWrite,taskId:'d11',day:day(D0,12),correct:true})
 assert.equal(r3.target.round,3)
 assert.equal(r3.target.phase,'maintenance')
 assert.equal(r3.target.dueDate,day(D0,42),'round 3 -> +30d maintenance')

 // Maintenance 1st miss -> keeps maintenance phase, next-day recheck; next-day pass -> restores +30d
 const mMiss=R.recordAttempt(r3.state,{...tWrite,taskId:'m1',day:day(D0,42),correct:false})
 assert.equal(mMiss.target.phase,'maintenance')
 assert.equal(mMiss.target.dueDate,day(D0,43))
 const mRecover=R.recordAttempt(mMiss.state,{...tWrite,taskId:'m1',day:day(D0,43),correct:true})
 assert.equal(mRecover.target.phase,'maintenance')
 assert.equal(mRecover.target.dueDate,day(D0,73),'maintenance recovery restores +30d')

 // Normal maintenance pass -> +60d
 const m60=R.recordAttempt(mRecover.state,{...tWrite,taskId:'m2',day:day(D0,73),correct:true})
 assert.equal(m60.target.dueDate,day(D0,133),'+60d maintenance after 30d pass')

 // Branch B: D5 second consecutive due-day miss -> step back 1 round (1 -> 0), due D6
 const branchB=R.recordAttempt(s,{...tWrite,taskId:'d4',day:day(D0,5),correct:false})
 assert.equal(branchB.target.round,0,'2 consecutive due-day misses step back 1 round')
 assert.equal(branchB.target.dueDate,day(D0,6))
}

// ---------------------------------------------------------------------------
// Example 2 from spec/retrieval.md:
// "D4 看提示后完成，D5 没来，D8 独立通过第 2 轮。下次是 D15。若当日提前练另一题，不改变 D15。"
// ---------------------------------------------------------------------------
{
 let s=R.createRetrievalState()
 s=R.recordAttempt(s,{...tWrite,taskId:'p1',day:day(D0,0),correct:true}).state
 s=R.recordAttempt(s,{...tWrite,taskId:'d1',day:day(D0,1),correct:true}).state // round 1, due D4

 // D4 assisted -> guided practice, round stays 1, consecutiveMisses stays 0, due D5
 let res=R.recordAttempt(s,{...tWrite,taskId:'d4',day:day(D0,4),correct:true,assisted:true})
 s=res.state
 assert.equal(res.outcome.category,'guided')
 assert.equal(res.target.round,1)
 assert.equal(res.target.consecutiveMisses,0,'assisted without independent error adds no miss')
 assert.equal(res.target.dueDate,day(D0,5))

 // D5 absent -> still due on D8
 assert.equal(R.dueTargets(s,day(D0,8)).length,1)

 // D8 overdue independent pass -> round 2, due D15 (D8 + 7d)
 res=R.recordAttempt(s,{...tWrite,taskId:'d4',day:day(D0,8),correct:true})
 s=res.state
 assert.equal(res.target.round,2)
 assert.equal(res.target.dueDate,day(D0,15))

 // Same-day extra/early practice on D8 or D10 -> must NOT change D15
 res=R.recordAttempt(s,{...tWrite,taskId:'extra-1',day:day(D0,8),correct:true})
 assert.equal(res.target.dueDate,day(D0,15))
 res=R.recordAttempt(res.state,{...tWrite,taskId:'extra-2',day:day(D0,10),correct:true})
 assert.equal(res.target.dueDate,day(D0,15))
 assert.equal(res.target.round,2)
}

// ---------------------------------------------------------------------------
// Example 3 from spec/retrieval.md:
// "两道新题都已看过，订正完成，仍有次日任务。用旧题通过只更新保持，迁移显示待测。
//  补充未曝光的新情境后，才可补记迁移。"
// ---------------------------------------------------------------------------
{
 let s=R.createRetrievalState()
 s=R.recordAttempt(s,{...tWrite,taskId:'p1',day:day(D0,0),correct:true}).state
 // Miss on both transfer tasks v1 and v2 on D1 and D2
 s=R.recordAttempt(s,{...tWrite,taskId:'v1',day:day(D0,1),correct:false,changeType:'context'}).state
 s=R.recordAttempt(s,{...tWrite,taskId:'v1',day:day(D0,1),correct:true,isCorrection:true}).state
 s=R.recordAttempt(s,{...tWrite,taskId:'v2',day:day(D0,2),correct:false,changeType:'context'}).state
 s=R.recordAttempt(s,{...tWrite,taskId:'v2',day:day(D0,2),correct:true,isCorrection:true}).state

 // Still has next-day task D3! Never dead-ends!
 assert.equal(R.ensureTarget(s,tWrite).dueDate,day(D0,3))
 const pick=R.selectNextTask(s,tWrite,{familiarPool:['p1'],transferPool:['v1','v2']})
 assert.equal(pick.exhausted,true)
 assert.equal(pick.statusLabel,'旧题巩固，迁移待测')
 assert.equal(pick.taskId,'p1')

 // Passing with familiar item updates retention, keeps pendingTransfer = true
 const passOld=R.recordAttempt(s,{...tWrite,taskId:'p1',day:day(D0,3),correct:true,transferPoolSize:2})
 assert.equal(passOld.target.round,1)
 assert.equal(passOld.target.dueDate,day(D0,6))
 assert.equal(passOld.target.pendingTransfer,true)
 assert.equal(passOld.target.transferPassed,false)
 assert.ok(R.formatTargetStatus(passOld.target,{transferExhausted:true}).includes('旧题巩固，迁移待测'))

 // Add unexposed transfer scenario v3 -> now transfer can pass!
 const pickNew=R.selectNextTask(passOld.state,tWrite,{familiarPool:['p1'],transferPool:['v1','v2','v3']})
 assert.equal(pickNew.exhausted,false)
 assert.equal(pickNew.taskId,'v3')
 const passNew=R.recordAttempt(passOld.state,{...tWrite,taskId:'v3',day:day(D0,6),correct:true,changeType:'context'})
 assert.equal(passNew.outcome.category,'context_transfer')
 assert.equal(passNew.target.transferPassed,true)
 assert.equal(passNew.target.pendingTransfer,false)
}

// ---------------------------------------------------------------------------
// Example 4 from spec/retrieval.md:
// "同一词听辨正确但拼写错误。只给拼写安排次日复查。无音频时可完成拼写，听辨保留未测。"
// ---------------------------------------------------------------------------
{
 let s=R.createRetrievalState()
 // Establish both skills on D0
 s=R.recordAttempt(s,{...tListen,taskId:'l1',day:day(D0,0),correct:true,audioSource:'licensed-reviewed'}).state
 s=R.recordAttempt(s,{...tWrite,taskId:'w1',day:day(D0,0),correct:true}).state

 // On D1: listen passes -> D4; write fails -> D2 recheck only for write!
 s=R.recordAttempt(s,{...tListen,taskId:'l1',day:day(D0,1),correct:true,audioSource:'licensed-reviewed'}).state
 s=R.recordAttempt(s,{...tWrite,taskId:'w1',day:day(D0,1),correct:false}).state

 const dueD2=R.dueTargets(s,day(D0,2))
 assert.deepEqual(Array.from(dueD2,x=>x.skill),['write'])
 assert.equal(R.ensureTarget(s,tListen).dueDate,day(D0,4))

 // Audio playback fails for a new lesson -> listen stays invalid/untested, write still succeeds!
 const tListen2={lessonId:'s02-block-oi',pointId:'core',skill:'listen',edition:1}
 const tWrite2={lessonId:'s02-block-oi',pointId:'core',skill:'write',edition:1}
 const audioFail=R.recordAttempt(s,{...tListen2,taskId:'l2',day:day(D0,2),invalidReason:'audio_error',answerShown:false})
 assert.equal(audioFail.outcome.valid,false)
 assert.equal(audioFail.target.dueDate,null,'failed audio does not score or penalize')
 assert.equal(audioFail.target.exposed.length,0,'unshown audio failure preserves fresh eligibility')

 // If answer WAS shown after playback failure, item MUST still be recorded as exposed!
 const audioFailShown=R.recordAttempt(audioFail.state,{...tListen2,taskId:'l2',day:day(D0,2),invalidReason:'playback_incomplete',answerShown:true})
 assert.deepEqual(Array.from(audioFailShown.target.exposed),['l2'])

 // Write works independently without audio
 const writeOk=R.recordAttempt(audioFailShown.state,{...tWrite2,taskId:'w2',day:day(D0,2),correct:true})
 assert.equal(writeOk.target.dueDate,day(D0,3))
}

// ---------------------------------------------------------------------------
// Example 5 from spec/retrieval.md:
// "两个标签页对同一轮提交，导出再导入并跨年。轮次只变一次。旧档缺少技能或帮助信息时保留原始书面结果，不猜测。
//  旧档已耗尽题库且无日期时，迁移后加入待复查，保留原答题历史。"
// ---------------------------------------------------------------------------
{
 // Year boundary + dual-tab duplicate submit + export/import roundtrip
 let s=R.createRetrievalState()
 s=R.recordAttempt(s,{...tWrite,taskId:'p1',day:'2026-12-31',zone:'Asia/Shanghai',correct:true,submissionId:'sub-0'}).state
 assert.equal(R.ensureTarget(s,tWrite).dueDate,'2027-01-01')

 const sub1='s01-block-ai:core:write:r0:2027-01-01'
 const tab1=R.recordAttempt(s,{...tWrite,taskId:'d1',day:'2027-01-01',zone:'Asia/Shanghai',correct:true,submissionId:sub1})
 assert.equal(tab1.duplicate,false)
 assert.equal(tab1.target.round,1)
 assert.equal(tab1.target.dueDate,'2027-01-04')

 // Export -> import -> second tab submits same round with same submissionId OR different submissionId same day
 const restored=R.importRetrieval(R.exportRetrieval(tab1.state))
 const tab2Dup=R.recordAttempt(restored,{...tWrite,taskId:'d1',day:'2027-01-01',zone:'America/New_York',correct:true,submissionId:sub1})
 assert.equal(tab2Dup.duplicate,true)
 assert.equal(tab2Dup.target.round,1,'dual tab must not double-promote')
 assert.equal(tab2Dup.target.dueDate,'2027-01-04')

 // Device clock rollback warning (never loses history)
 const rollback=R.recordAttempt(restored,{...tWrite,taskId:'p1',day:'2026-12-20',correct:true})
 assert.equal(rollback.clockWarning,true)
 assert.equal(rollback.state.clockWarning,true)
 assert.ok(rollback.target.history.length>=2,'history preserved on clock rollback')
 assert.ok(R.formatTargetStatus(rollback.target).includes('请核对设备时钟'))

 // Legacy v1 migration: exhausted legacy record with no dueDate is RESCUED!
 const legacy={
  records:[
   {round:1,due:Date.parse('2026-12-20T00:00:00'),dueDate:'2026-12-20'},
   {round:0,due:0,repair:null,attempted:['ㄱㅏ','ㄴㅏ']}, // exhausted 2-variant dead end!
   {round:3,due:0}
  ]
 }
 const catalogue=[
  {lessonId:'block-ai',edition:1,extraCount:2},
  {lessonId:'vowel-o-u',edition:1,extraCount:2},
  {lessonId:'onset-n',edition:1,extraCount:2}
 ]
 const migrated=R.migrateLegacyState(legacy,catalogue,'2026-12-13')
 // Does not invent listen/speak records
 assert.equal(Object.keys(migrated.targets).length,3)
 assert.ok(Object.values(migrated.targets).every(t=>t.skill==='write'&&t.legacyWrittenOnly===true))
 // Record 0 keeps round 1 & dueDate
 const m0=migrated.targets['block-ai:core:write:1']
 assert.equal(m0.round,1)
 assert.equal(m0.dueDate,'2026-12-20')
 // Record 1 (exhausted v1 dead end) is RESCUED into due today with pendingTransfer & preserved attempted history!
 const m1=migrated.targets['vowel-o-u:core:write:1']
 assert.equal(m1.dueDate,'2026-12-13')
 assert.equal(m1.recheckPending,true)
 assert.equal(m1.pendingTransfer,true)
 assert.deepEqual(Array.from(m1.exposed),['legacy:ㄱㅏ','legacy:ㄴㅏ'])
 // Record 2 (round 3) enters 30-day maintenance
 const m2=migrated.targets['onset-n:core:write:1']
 assert.equal(m2.phase,'maintenance')
 assert.equal(m2.dueDate,'2027-01-12')
}

// ---------------------------------------------------------------------------
// Evidence classification boundaries (mechanical swaps & TTS must NOT claim transfer/listening)
// ---------------------------------------------------------------------------
{
 for(const swap of ['number_swap','color_swap','option_shuffle','punctuation_only','mechanical_onset_swap']){
  const c=R.classifyAttempt({correct:true,assisted:false,exposedBefore:false,sameDay:true,changeType:swap})
  assert.equal(c.countsForTransfer,false,swap+' must not count as transfer')
 }
 const tts=R.classifyAttempt({correct:true,assisted:false,exposedBefore:false,sameDay:false,skill:'listen',audioSource:'tts',changeType:'context'})
 assert.equal(tts.listeningEvidence,false,'TTS must never count as blind listening evidence')
 assert.equal(tts.countsForTransfer,false)
 for(const audioSource of ['licensed-demo',undefined,'unverified']){
  for(const assisted of [true,false]){
   const result=R.classifyAttempt({correct:true,assisted,exposedBefore:false,sameDay:false,skill:'listen',audioSource,changeType:'context'})
   assert.equal(result.listeningEvidence,false)
   assert.equal(result.countsForTransfer,false)
   assert.equal(result.consumesFresh,false)
   assert.ok(result.label.includes(audioSource==='licensed-demo'?'授权真人示范':'来源待核对'))
   assert.ok(!result.label.includes('合成音'))
  }
 }
 const speaker=R.classifyAttempt({correct:true,assisted:false,exposedBefore:true,sameDay:false,changeType:'speaker_only'})
 assert.equal(speaker.category,'speaker_recognition')
 assert.equal(speaker.countsForTransfer,false)
}

console.log('OK · v2.1 retrieval engine: all 5 spec/retrieval.md scenarios, soft-lapse, 30/60d maintenance, pool exhaustion rescue, idempotency, clock skew and legacy migration')
