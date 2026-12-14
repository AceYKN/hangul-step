// Positive and adversarial negative tests for tests/lib/v2-lesson-contract.mjs.
import assert from 'node:assert/strict'
import {validateV2Lesson,validateV2Unit} from './lib/v2-lesson-contract.mjs'

const copy=x=>JSON.parse(JSON.stringify(x))

// Valid v2.1 Spiral Unit fixture (demonstrating recall of taught word '아이',
// mute-proof listening, speak self-check, unexposed transfer '이', and 0-new-word fluency).
const validLesson={
 lessonId:'s01-block-ai',
 stage:0,
 coreSteps:[
  {word:'아이',title:'第一个词：孩子',body:'先听声音。韩字是把字母装进一个小方块里。这个词有两格，读作“孩子”。',gloss:'孩子'},
  {word:'아',title:'第一格怎么拼',body:'圆圈在开头不发音，只占位置；右边一竖加一横读 a。合在一起就是第一格。',gloss:'音节 a'},
  {word:'이',title:'第二格怎么拼',body:'同样用圆圈占开头，右边一条竖线读 i。把两格连起来，就是“孩子”。',gloss:'音节 i'}
 ],
 layers:{
  deepDive:[{title:'为什么韩字要加无声圆圈？',body:'因为韩语元音不能单独站成一格，开头放占位圆圈能让音节块工整。'}],
  traps:[{id:'t1',title:'不要漏掉开头的圆圈',body:'写单个元音音节时，圆圈不能省略。',counterExample:'直接写 ㅏ（错）→ 아（对）'}],
  reference:[{kind:'faq',title:'这个圆圈在末尾也静音吗？',body:'在收音位置它发鼻音 ng，后面第 4 单元会专门学。'}],
  jaNote:'两个元音与日语「あ」「い」相近。'
 },
 vocabNew:[
  {word:'아이',meaning:'孩子',role:'productive'}
 ],
 exercises:[
  {tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范，听音拼出“孩子”。',answer:'아이'},
  // v2.1 ALLOWS recall of the taught word '아이'!
  {tier:'recall',strand:'language_focused',kind:'spell',prompt:'遮住文字，听音自己拼出“孩子”。',answer:'아이',hints:['第一格元音带一横','第二格元音是一条竖线']},
  {tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'아이',prompt:'先听音频，再选出听到的意思。',options:[{label:'孩子'},{label:'黄瓜'}],correctIndex:0},
  {tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'看图先自己说出“孩子”，再听示范核对。',modelText:'아이'},
  // Transfer uses an unexposed real syllable/word ('아아' / '오이' once taught) not present anywhere above!
  {tier:'transfer',strand:'language_focused',kind:'spell',prompt:'把“孩子”的两格顺序对调，拼出新组合。',answer:'이아',allowHintBeforeFirst:false}
 ]
}

const fluencyLesson={
 lessonId:'s04-unit1-fluency',
 stage:0,
 isFluencyOnly:true,
 coreSteps:[
  {word:'아이',title:'第一单元熟词快听快读',body:'这一课不加任何新字母，只用前面学过的熟词练反应速度。',gloss:'孩子'}
 ],
 vocabNew:[],
 exercises:[
  {tier:'spaced',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'아이',prompt:'快速听音选义。',options:[{label:'孩子'},{label:'树'}],correctIndex:0}
 ]
}

// 1. Positive checks
const s1=validateV2Lesson(validLesson)
assert(s1.layer1Zh<=350)
assert.equal(s1.productiveCount,1)
const unitRes=validateV2Unit([validLesson,fluencyLesson])
assert.equal(unitRes.count,2)
assert.equal(unitRes.strands.length,4)

// 2. Adversarial negative checks
// (a) Layer 1 prose bloat (> 350 Chinese chars for Stage 0)
{
 const bloated=copy(validLesson)
 bloated.coreSteps[0].body='这是一段过度冗长的技术说明书式讲解，用来验证字数红线。'.repeat(20)
 assert.throws(()=>validateV2Lesson(bloated),/exceeds stage 0 cap/)
}

// (b) Transfer answer leaked into Layer 4 FAQ
{
 const leakedFaq=copy(validLesson)
 leakedFaq.layers.reference.push({kind:'faq',title:'彩蛋',body:'倒过来读就是 이아 啦。'})
 assert.throws(()=>validateV2Lesson(leakedFaq),/leaked in lesson body\/drawers\/FAQ/)
}

// (c) Transfer allowing hints before first attempt
{
 const hintedTransfer=copy(validLesson)
 hintedTransfer.exercises.find(e=>e.tier==='transfer').allowHintBeforeFirst=true
 assert.throws(()=>validateV2Lesson(hintedTransfer),/must not allow hints before first attempt/)
}

// A complete speaking model cannot be given away by punctuation, spacing,
// decomposed Hangul, or by spreading it between a prompt and a cue.
for(const fields of [{prompt:'先说 아이'},{cue:'예시: 아 이.'.normalize('NFD')},{prompt:'아',cue:'이'}]){
 const leaked=copy(validLesson)
 Object.assign(leaked.exercises.find(e=>e.kind==='speak_selfcheck'),fields)
 assert.throws(()=>validateV2Lesson(leaked),/leaks modelText/)
}
for(const modelText of ['','아이 [아이]','아ː이']){
 const malformed=copy(validLesson)
 malformed.exercises.find(e=>e.kind==='speak_selfcheck').modelText=modelText
 assert.throws(()=>validateV2Lesson(malformed),/invalid speaking model/)
}

// (d) Mute-passable listening prompt (leaks Korean audioText in prompt)
{
 const muteLeak=copy(validLesson)
 muteLeak.exercises.find(e=>e.kind==='listen_pick_meaning').prompt='听一听 아이 是什么意思。'
 assert.throws(()=>validateV2Lesson(muteLeak),/mute-passable/)
}

// (e) Listening task missing audioGate: true
{
 const noGate=copy(validLesson)
 noGate.exercises.find(e=>e.kind==='listen_pick_meaning').audioGate=false
 assert.throws(()=>validateV2Lesson(noGate),/must enable audioGate/)
}

// (f) Productive vocab exceeding Stage 0 cap (>6) or >0 on fluency/mock/clinic
{
 const tooMany=copy(validLesson)
 tooMany.vocabNew=Array.from({length:7},(_,k)=>({word:'词'+k,meaning:'义'+k,role:'productive'}))
 assert.throws(()=>validateV2Lesson(tooMany),/productive vocab/)

 const fluencyWithNew=copy(fluencyLesson)
 fluencyWithNew.vocabNew=[{word:'오이',meaning:'黄瓜',role:'productive'}]
 assert.throws(()=>validateV2Lesson(fluencyWithNew),/exceeds cap \(0\)/)
}

// (g) Unit missing a Nation strand (e.g. fluency)
{
 assert.throws(()=>validateV2Unit([validLesson]),/missing Nation strand: fluency/)
}

console.log('OK · v2.1 lesson contract validator: Layer 1 caps, 4-tier anti-leak (allowing recall, blocking transfer leaks), mute-proof listening, lexicon caps and Four Strands')
