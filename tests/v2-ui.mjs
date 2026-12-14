// Automated unit tests for src/v2-ui.js (4-layer disclosure, 4-tier scaffolding,
// mute-proof audio gate, and speak self-check).
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const UI=runInNewContext(readFileSync('src/v2-ui.js','utf8')+'\n;globalThis.HangulV2UI')

// ---------------------------------------------------------------------------
// 1. Four-Layer Progressive Disclosure
// ---------------------------------------------------------------------------
{
 const layers={
  deepDive:[{title:'为什么 ㅇ 在开头不发音？',body:'它只负责占位，保持音节方块整齐。'}],
  traps:[{id:'trap-ieyo',title:'不要混淆 이에요 和 예요',body:'看前一个字有没有收音。',counterExample:'우유이에요（错）→ 우유예요（对）'}],
  reference:[{kind:'faq',title:'为什么网上有人写 거에요？',body:'口语常混，规范写法是 거예요。'}],
  jaNote:'日语「あ」与韩语 아 开口相近。'
 }

 const withJa=UI.renderDisclosureDrawers(layers,{japanese:true})
 assert.ok(withJa.includes('data-layer="2"'))
 assert.ok(withJa.includes('data-layer="3"'))
 assert.ok(withJa.includes('data-layer="4"'))
 assert.ok(withJa.includes('data-ja-note="1"'))
 // Closed by default
 assert.ok(!withJa.includes('data-layer="3" open'))

 // Hiding Japanese must cleanly remove jaNote without touching core/traps
 const noJa=UI.renderDisclosureDrawers(layers,{japanese:false})
 assert.ok(!noJa.includes('data-ja-note="1"'))
 assert.ok(noJa.includes('trap-ieyo'))

 // Auto-open specific trap on error
 const trapOpened=UI.renderDisclosureDrawers(layers,{japanese:false,openTrapId:'trap-ieyo'})
 assert.ok(trapOpened.includes('data-layer="3" open'))
 assert.ok(trapOpened.includes('trap-focus'))
}

// ---------------------------------------------------------------------------
// 2. Four-Tier Exercise Scaffolding
// ---------------------------------------------------------------------------
{
 assert.ok(UI.renderScaffoldBadge('guided').includes('Tier 1'))
 assert.ok(UI.renderScaffoldBadge('recall').includes('Tier 2'))
 assert.ok(UI.renderScaffoldBadge('spaced').includes('Tier 3'))
 assert.ok(UI.renderScaffoldBadge('transfer').includes('Tier 4'))

 // Recall allows progressive hints and cleanly distinguishes independent vs assisted
 const rec=UI.createScaffoldController({tier:'recall',hints:['先找元音','再补收音']})
 assert.equal(rec.independent,true)
 const h1=rec.requestHint()
 assert.equal(h1.allowed,true)
 assert.equal(h1.hint,'先找元音')
 assert.equal(rec.independent,false)
 assert.deepEqual({...rec.recordFirstAttempt()},{independent:false,assisted:true})

 // Transfer STRICTLY forbids hints before first attempt!
 const tr=UI.createScaffoldController({tier:'transfer',hints:['看前字有没有收音']})
 const blocked=tr.requestHint()
 assert.equal(blocked.allowed,false)
 assert.equal(blocked.hint,null)
 assert.equal(tr.hintsUsed,0)
 // After first attempt, hints become available for remediation
 assert.deepEqual({...tr.recordFirstAttempt()},{independent:true,assisted:false})
 const after=tr.requestHint()
 assert.equal(after.allowed,true)
 assert.equal(after.hint,'看前字有没有收音')
}

// ---------------------------------------------------------------------------
// 3. Audio-Gated Listening (mute-proof, zero leak before reveal, error safe)
// ---------------------------------------------------------------------------
{
 let playResult=true
 const gate=UI.createAudioGateController({
  kind:'listen_pick_meaning',
  prompt:'先听音频，再选出你听到的意思。',
  audioText:'안녕하세요',
  meaning:'你好',
  audioSource:'tts',
  maxPlays:3,
  correctIndex:1,
  options:[
   {label:'谢谢',why:'감사합니다 才是谢谢。'},
   {label:'你好',why:'안녕하세요 是最常用的礼貌问候。'},
   {label:'对不起',why:'죄송합니다 是对不起。'}
  ]
 },(text,rate,done)=>done(playResult))

 // Before any playback: options locked AND target Korean MUST NOT appear in rendered HTML!
 const beforeHtml=gate.renderHtml()
 assert.ok(!beforeHtml.includes('안녕하세요'),'target Korean must not leak into DOM before reveal')
 assert.ok(!beforeHtml.includes('data-correct'))
 assert.ok(beforeHtml.includes('gate-lock'))
 assert.equal(gate.choose(1).accepted,false,'cannot submit before listening')

 // Failed playback must NOT unlock options or consume a play!
 playResult=false
 let lastSnap=null
 gate.play(snap=>{lastSnap=snap})
 assert.equal(lastSnap.invalidReason,'audio_error')
 assert.equal(lastSnap.plays,0)
 assert.equal(lastSnap.unlocked,false)

 // Successful playback unlocks choices, still zero target Korean leak!
 playResult=true
 assert.equal(gate.setRate(0.8),true)
 gate.play(snap=>{lastSnap=snap})
 assert.equal(lastSnap.plays,1)
 assert.equal(lastSnap.unlocked,true)
 const unlockedHtml=gate.renderHtml()
 assert.ok(!unlockedHtml.includes('안녕하세요'),'target Korean must still stay hidden when unlocked')
 assert.ok(unlockedHtml.includes('data-gate-choice="1"'))

 // Choosing correct option reveals answer, and honestly marks TTS as NOT blind listening evidence!
 const res=gate.choose(1)
 assert.equal(res.accepted,true)
 assert.equal(res.correct,true)
 assert.equal(res.countsAsBlindListeningEvidence,false,'TTS must not count as blind listening evidence')
 assert.equal(res.reveal.word,'안녕하세요')

 // Familiar licensed word demonstrations, like TTS, allow practice only.
 for(const [audioSource,tag] of [['licensed-demo','授权真人示范'],[undefined,'音频来源待核对']]){
  const demo=UI.createAudioGateController({
   kind:'listen_pick_form',prompt:'听音选字。',audioText:'아',audioSource,
   options:[{label:'아'},{label:'이'}],correctIndex:0
  },(t,r,done)=>done(true))
  assert.ok(demo.renderHtml().includes(tag+' · 仅作练习，不计真人听力证据'))
  assert.ok(!demo.renderHtml().includes('合成音'))
  demo.play()
  assert.equal(demo.choose(0).countsAsBlindListeningEvidence,false)
 }

 // Test-only fixture: licensed, independently reviewed listening material.
 const licensed=UI.createAudioGateController({
  kind:'listen_pick_form',
  prompt:'听音选出对应的韩文字。',
  audioText:'아이',
  meaning:'孩子',
  audioSource:'licensed-reviewed',
  correctIndex:0,
  options:[{label:'아이'},{label:'오이'}]
 },(t,r,done)=>done(true))
 licensed.play()
 const lRes=licensed.choose(0)
 assert.equal(lRes.correct,true)
 assert.equal(lRes.countsAsBlindListeningEvidence,true)
}

// ---------------------------------------------------------------------------
// 4. Speak Self-Check (starter checklist + 6-dim rubric)
// ---------------------------------------------------------------------------
{
 function playModel(ctrl,ok=true){
  const btn={disabled:false,isConnected:true},status={}
  let redraw=false
  ctrl.bindModel({querySelector:key=>key==='[data-speak-status]'?status:btn},
   (_,rate,done)=>{assert.equal(rate,1);done(ok)},()=>{redraw=true})
  btn.onclick?.()
  return redraw
 }
 const starter=UI.createSpeakSelfCheck({
  prompt:'向新同学打个招呼。',
  cue:'场景：教室门口见到新同学',
  modelText:'안녕하세요',
  meaning:'你好'
 })
 // Cannot submit before listening to model
 assert.equal(starter.submit().ok,false)
 assert.equal(playModel(starter),false)
 assert(!starter.renderHtml().includes('안녕하세요'))
 starter.markSpokeFirst()
 assert.equal(playModel(starter,false),false)
 assert.equal(starter.submit().ok,false)
 assert(!starter.renderHtml().includes('안녕하세요'))
 assert.equal(playModel(starter),true)
 assert.ok(starter.renderHtml().includes('안녕하세요'))
 starter.setCheck(0,true)
 starter.setCheck(1,true)
 starter.setCheck(2,true)
 const sOut=starter.submit()
 assert.equal(sOut.ok,true)
 assert.equal(sOut.allChecked,true)
 assert.equal(sOut.eligibleForRubricEvidence,false)

 // 6-dim rubric requires all 6 scores 0..2 and only counts as rubric evidence when recorded+replayed locally
 const r6=UI.createSpeakSelfCheck({
  prompt:'用 40 秒介绍自己的姓名、身份与爱好。',
  modelText:'저는 왕민이에요. 학생이에요.',
  rubricMode:'rubric6'
 })
 r6.markSpokeFirst()
 assert.equal(playModel(r6),true)
 assert.equal(r6.submit().ok,false,'incomplete 6-dim rubric must be rejected')
 for(let i=0;i<6;i++)assert.equal(r6.setCheck(i,2),true)
 const noRec=r6.submit()
 assert.equal(noRec.ok,true)
 assert.equal(noRec.eligibleForRubricEvidence,false,'without local recording+replay, not rubric evidence')
 r6.markLocalRecording({recorded:true,replayed:true})
 const withRec=r6.submit()
 assert.equal(withRec.ok,true)
 assert.equal(withRec.eligibleForRubricEvidence,true)
 assert.deepEqual(Array.from(withRec.rubric),[2,2,2,2,2,2])
}

console.log('OK · v2.1 UI components: 4-layer disclosure, 4-tier scaffolding, mute-proof audio gate, and speak self-check')
