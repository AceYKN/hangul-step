import assert from 'node:assert/strict'
import {lessons} from '../src/stages/stage-1.js'

const gets=no=>lessons.find(l=>l.lessonNo===no)
const lines=value=>typeof value==='string'?[value]:(!value||typeof value!=='object'?[]:Object.values(value).flatMap(lines))
const normalize=value=>value.normalize('NFC').replace(/[\s.!?。？！]+/gu,'')
for(const no of [120,122,125,126,127,128,129,130,132,133]){
 const core=gets(no).steps.flatMap(s=>[s.title,s.body,s.gloss]).join('')
 assert((core.match(/\p{Script=Han}/gu)?.length||0)<=350,'first-layer Chinese cap in #'+no)
}
const rows=[
 [120,'c3','시간이 없어요.'],[125,'c1','배고파요.'],
 [122,'c1','싸요.'],[122,'c2','받아요.'],[122,'c3','꽈요.'],
 [126,'c2','어떻게 읽어요?'],
 [127,'c1','닫습니다.'],[127,'c2','기자입니다.'],[127,'c3','수업을 합니다.'],
 [128,'c1','놉니다.'],[128,'c2','수업이 깁니까?'],[128,'c3','팔아요. / 팝니다.'],
 [129,'c1','저는 기자입니다.'],[129,'c2','제 취미는 운동이에요.'],
 [130,'c1','박 선생님, 안녕히 가세요.'],[130,'c2','이수연 씨, 안녕히 계세요.'],[130,'c3','정말 감사합니다.'],
 [132,'c1','가방은 / 우유는'],[132,'c2','물은 [무른] / 빵은 [빵은]'],[132,'c3','빵은 있어요. 우유는 없어요.'],
 [133,'c1','제가 전화해요.'],[133,'c2','누가 먹어요? / 누구를 봐요? / 누구예요?'],[133,'c3','네가 봐요.'],
]
for(const [no,id,correct] of rows){
 const l=gets(no),q=l.checks.find(c=>c.id===id)
 assert.equal(q.choices.find(c=>c.correct).text,correct)
 assert.equal(q.audio,null,'these are written recognition, not listening')
 const preAnswer=lines([l.focus,l.goal,l.vocabNew,l.steps,l.layers,l.faq,l.l1Trap,l.compareJa,q.prompt])
 const answer=normalize(correct)
 assert.equal(preAnswer.some(text=>normalize(text).includes(answer)),false,no+' '+id+' must not copy a shown word or sentence')
}
assert.match(gets(122).checks[0].choices[1].why,/必须合成一格.*不是规范全形/)
assert.match(gets(122).checks[2].choices[1].why,/全形这样写也规范.*本题|全形这样写也规范.*这题/)
for(const task of [...gets(122).revisit,...gets(122).repairVariants]){
 assert.match(task.prompt,/连写，空一格.*句末加半角句号 \./,task.id)
}
assert.match(gets(129).repairVariants.find(t=>t.id==='v2').prompt,/日常肯定判断的短形/)
assert.match(gets(129).revisit.find(t=>t.id==='d11').prompt,/日常礼貌体的常见短形/)
assert.equal(gets(130).production.tier,'recall','the copied farewell frame is classroom recall, not transfer')
assert.match(gets(130).revisit.find(t=>t.id==='d4').prompt,/本课表示见面时高兴的形容词/)
for(const c of gets(130).checks.find(c=>c.id==='c3').choices.filter(c=>!c.correct)){
 assert.equal(c.backStep,4,'the correction link must go to the step named by its explanation')
 assert.match(c.why,/第 4 步/)
}
for(const no of [129,130]){
 assert(gets(no).examMapping.itemTypes.some(x=>x.startsWith('题型对照：')&&x.includes('本课')),
  '#'+no+' historical audio models are not independent listening evidence')
}
for(const no of [132,133]){
 for(const t of [gets(no).production,...gets(no).revisit,...gets(no).repairVariants]){
  assert.match(t.prompt,/半角(?:句|问)号/,no+' '+t.id+' standalone writing layout')
 }
}
const taste132=gets(132).vocabNew.find(v=>v.ko==='맛있다')
assert.equal(taste132.reading,'[마싣따]','retain the displayed permitted variant')
assert.match(taste132.ruleRef,/\[마딛따\].*\[마싣따\]/,'state the rule-derived form and the permitted variant separately')
assert.match(gets(132).revisit.find(t=>t.id==='d1').modelWhy,/비싸 的末格 싸/,'the expensive stem is not the standalone cheap stem')
assert.match(gets(133).revisit[0].modelWhy,/指定主格缩形.*全形 누구가/)
assert.match(gets(133).production.prompt,/日常礼貌短形/)
assert.match(gets(133).revisit.find(t=>t.id==='d11').prompt,/日常礼貌短形/)
assert.match(gets(133).repairVariants.find(t=>t.id==='v1').prompt,/日常礼貌短形/)
assert.match(gets(133).steps[3].body,/规范读音是 \[네가\]/)
const forms125=gets(125).checks[2].choices.map(c=>c.text.split(' / '))
assert.deepEqual(forms125,[['늦어요','만들어요'],['늦어요','만덜어요'],['넛어요','만들어요']],
 'the old demonstrated left form cannot identify the correct option by itself')
assert.equal(gets(126).vocabNew.find(v=>v.ko==='언제').pos,'副词')
console.log('OK · early Stage 1 text checks do not pre-display the tested forms')
