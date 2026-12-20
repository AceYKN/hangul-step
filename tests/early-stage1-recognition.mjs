import assert from 'node:assert/strict'
import {lessons} from '../src/stages/stage-1.js'

const gets=no=>lessons.find(l=>l.lessonNo===no)
const lines=value=>typeof value==='string'?[value]:(!value||typeof value!=='object'?[]:Object.values(value).flatMap(lines))
const normalize=value=>value.normalize('NFC').replace(/[\s.!?。？！]+/gu,'')
for(const no of [120,122,125,126,127,128]){
 const core=gets(no).steps.flatMap(s=>[s.title,s.body,s.gloss]).join('')
 assert((core.match(/\p{Script=Han}/gu)?.length||0)<=350,'first-layer Chinese cap in #'+no)
}
const rows=[
 [120,'c3','시간이 없어요.'],[125,'c1','배고파요.'],
 [122,'c1','싸요.'],[122,'c2','받아요.'],[122,'c3','꽈요.'],
 [126,'c2','어떻게 읽어요?'],
 [127,'c1','닫습니다.'],[127,'c2','기자입니다.'],[127,'c3','수업을 합니다.'],
 [128,'c1','놉니다.'],[128,'c2','수업이 깁니까?'],[128,'c3','팔아요. / 팝니다.'],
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
const forms125=gets(125).checks[2].choices.map(c=>c.text.split(' / '))
assert.deepEqual(forms125,[['늦어요','만들어요'],['늦어요','만덜어요'],['넛어요','만들어요']],
 'the old demonstrated left form cannot identify the correct option by itself')
assert.equal(gets(126).vocabNew.find(v=>v.ko==='언제').pos,'副词')
console.log('OK · early Stage 1 text checks do not pre-display the tested forms')
