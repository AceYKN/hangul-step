import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {compileSite} from '../lib/site-build.mjs'
import {verifyFoundationCompatibility} from '../lib/stage0-archive.mjs'

// Use the retained public wire format as the original grading contract.
// Keep the narrow review replay independent of any future archive retirement.
const old={'stage-0a':readFileSync('stages/stage-0a.json'),'stage-0b':readFileSync('stages/stage-0b.json')}
const source=JSON.parse(old['stage-0a'])
const manifest=compileSite().v1Manifest
const row=(p,no)=>p.lessons[no-1]
const reviewed=structuredClone(source)
const l49=row(reviewed,49),l52=row(reviewed,52)
assert.deepEqual([l49.course.lessonId,l52.course.lessonId],['ch-cheese','p-end'])
l49.course.checks[0][6]='这张卡只和奶酪第二格共用开头的 ㅈ。卡片右边是 ㅣ，奶酪第二格下面是 ㅡ，不是同一格。回看第 2 步：这一题找第一格，左边顶上还少了什么？'
l52.course.checks[1][4]='面包的紧音开头有单独的按键，不能靠把同一个键连点两次拼出来。回看第 5 步：米饭的一次合唇在元音前，另一次在元音后；按键也照这个次序。'
l52.studyMaps['3'][1]='单读这一格后停。双唇碰在一起时，声音能不能继续？'
l52.studyMaps['3'][2][0]='ㅁ：空方框'
l52.studyMaps['3'][3][0]='ㅂ：中间有一横'

const buffer=value=>Buffer.from(JSON.stringify(value)+'\n')
const compare=(packet,base=old)=>verifyFoundationCompatibility({...old,'stage-0a':buffer(packet)},base,manifest)
assert.doesNotThrow(()=>compare(source),'unchanged archive remains admissible')
assert.doesNotThrow(()=>compare(reviewed),'all five reviewed text leaves cohere')
const plusProse=structuredClone(reviewed)
row(plusProse,50).course.steps[7][2]+='（只测试已有的教学正文例外。）'
assert.doesNotThrow(()=>compare(plusProse),'later independent step prose can retain the exact reviewed text')

const wrong=(name,mutate)=>{
 const fixture=structuredClone(reviewed)
 mutate(fixture)
 assert.throws(()=>compare(fixture),/Stage 0 generations preserve grading and media/,name)
}
wrong('a partial copy delta is not the reviewed group',p=>{row(p,52).studyMaps['3'][1]=row(source,52).studyMaps['3'][1]})
wrong('an appended response key cannot pass in an allowed wrong-feedback slot',p=>{row(p,49).course.checks[0][6]+=' '+row(p,49).course.write[1]})
wrong('passing on a different distractor index is not allowed',p=>{row(p,49).course.checks[0][4]=row(reviewed,49).course.checks[0][6]})
wrong('right feedback is still locked',p=>{row(p,49).course.checks[0][2]+=' 更改。'})
wrong('a quiz prompt is still locked',p=>{row(p,49).course.checks[0][0]+=' 更改。'})
wrong('the correct choice string is still locked',p=>{row(p,49).course.checks[0][1]+=' 更改。'})
wrong('the wrong choice label is still locked',p=>{row(p,52).course.checks[1][3]+=' 更改。'})
wrong('choice positions carry their original scoring keys',p=>{
 const c=row(p,49).course.checks[0];[c[3],c[5]]=[c[5],c[3]]
})
wrong('write answer is still locked',p=>{row(p,52).course.write[1]+='아'})
wrong('revisit answer remains locked independently',p=>{row(p,49).course.revisit[0][1]+='아'})
wrong('the variant answer cannot change alone',p=>{row(p,52).guide.variants[0][1]+='아'})
wrong('same authorized map leaf cannot hold a different spelling clue',p=>{row(p,52).studyMaps['3'][3][0]+=row(p,52).course.write[1]})
wrong('different map cells remain locked',p=>{row(p,52).studyMaps['3'][2][1]='其他说明'})
wrong('the diagram renderer is not a copy field',p=>{row(p,52).studyMaps['3'][0]='flow'})
wrong('the map row order remains stable',p=>{const map=row(p,52).studyMaps['3'];[map[2],map[3]]=[map[3],map[2]]})
wrong('the wrong-answer route anchor is still locked',p=>{row(p,49).guide.back[0]++})
wrong('step audio/model remains stable',p=>{row(p,52).course.steps[3][0]='아'})
wrong('wrong feedback elsewhere remains locked',p=>{row(p,51).course.checks[0][4]+=' 更改。'})

const differentlyPinnedBase=structuredClone(source)
row(differentlyPinnedBase,50).course.steps[7][2]+='（另一份历史包。）'
assert.throws(()=>compare(reviewed,{...old,'stage-0a':buffer(differentlyPinnedBase)}),
 /Stage 0 generations preserve grading and media/,'non-original baseline may not activate the exception')
const other=JSON.parse(old['stage-0b'])
other.lessons[0].course.checks[0][6]=l49.course.checks[0][6]
assert.throws(()=>verifyFoundationCompatibility({'stage-0a':buffer(reviewed),'stage-0b':buffer(other)},old,manifest),
 /Stage 0 generations preserve grading and media: stage-0b/,'approved 0A copy cannot loosen 0B')
console.log('OK · exact Stage 0 #49–52 feedback/map copy, unchanged keys and media, all negative compatibility checks rejected')
