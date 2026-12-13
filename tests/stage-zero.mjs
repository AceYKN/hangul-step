// Check the new writing bridge from data, not from answer-bearing UI state.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const source=['course','guide','engine','ime','stage-zero'].map(f=>readFileSync('src/'+f+'.js','utf8')).join('\n')
const {course,guides,parts,initials,vowels,finals,typingModels,layoutTable,readingEdges,stageListening,timedPractice,stageDictation,stageKeyboard,workshopError,studyMaps,question}=runInNewContext(source+
 '\n;({course,guides,parts,initials,vowels,finals,typingModels,layoutTable,readingEdges,stageListening,timedPractice,stageDictation,stageKeyboard,workshopError,studyMaps,question})')
const clean=s=>s.normalize('NFC').replace(/[^가-힣]/gu,'')
const partsOf=s=>[...s].map(parts).join('')
const positions=initials+vowels+finals.slice(1)
assert.equal(positions.length,67)
const expected={
 ㄱ:'r',ㄲ:'R',ㄴ:'s',ㄷ:'e',ㄸ:'E',ㄹ:'f',ㅁ:'a',ㅂ:'q',ㅃ:'Q',ㅅ:'t',ㅆ:'T',ㅇ:'d',ㅈ:'w',ㅉ:'W',ㅊ:'c',ㅋ:'z',ㅌ:'x',ㅍ:'v',ㅎ:'g',
 ㅏ:'k',ㅐ:'o',ㅑ:'i',ㅒ:'O',ㅓ:'j',ㅔ:'p',ㅕ:'u',ㅖ:'P',ㅗ:'h',ㅘ:'hk',ㅙ:'ho',ㅚ:'hl',ㅛ:'y',ㅜ:'n',ㅝ:'nj',ㅞ:'np',ㅟ:'nl',ㅠ:'b',ㅡ:'m',ㅢ:'ml',ㅣ:'l',
 ㄳ:'rt',ㄵ:'sw',ㄶ:'sg',ㄺ:'fr',ㄻ:'fa',ㄼ:'fq',ㄽ:'ft',ㄾ:'fx',ㄿ:'fv',ㅀ:'fg',ㅄ:'qt'
}
assert.deepEqual({...layoutTable},expected)
assert.equal(new Set(Object.values(layoutTable)).size,Object.keys(layoutTable).length)
for(const ch of positions)assert.ok(layoutTable[ch])
const panels=[]
for(const [n,length] of [[112,5],[113,5],[114,5],[115,2]]){
 assert.equal(typingModels[n].length,length)
 for(const [word,gloss,keys] of typingModels[n]){
  assert.ok(course[n-1].steps.some(([w])=>w===word),word+' not demonstrated in the accompanying lesson')
  assert.equal([...partsOf(word)].map(c=>expected[c]||c).join(''),keys,word)
  assert.equal(workshopError(word,word,false),'')
  assert.equal(workshopError(word,partsOf(word),true),'')
  assert.ok(workshopError(word,word+' ',false))
  panels.push(word+gloss)
 }
}
for(const [i,pre,back] of [
 [111,[50,103],[6,8,8]],[112,[112],[1,5,7]],[113,[86,113],[2,8,6]],[114,[104,114],[2,6,3]],
 [115,[78,88,92,97,101,107,111,115],[2,4,9]]
]){
 const l=course[i],g=guides[i]
 for(const n of pre)assert.ok(g.requires.includes(n),'missing prerequisite '+n)
 assert.deepEqual([...g.back],back)
 assert.ok(l.steps.length>=9&&Object.keys(studyMaps[g.id]).length>=3)
 for(const [k,check] of l.checks.entries()){
  for(const j of [4,6])assert.ok(check[j].includes('第 '+back[k]+' 步'))
 }
 for(let j=2;j<8;j++){
  const {answer,format}=question(i,j)
  assert.equal(format,'punctuation')
  assert.match(answer,i<113?/^[가-힣]+, [가-힣]+$/u:/^[가-힣]+(?: [가-힣]+)+[.?]$/u)
  assert.equal(workshopError(answer,answer,false),'')
  assert.equal(workshopError(answer,partsOf(answer),true),'')
  for(const wrong of [answer.replace(' ',''),answer.replace(/[.,?]/u,''),answer+' ']){
   assert.ok(workshopError(answer,wrong,false))
   assert.ok(workshopError(answer,partsOf(wrong),true))
  }
 }
}
assert.equal(readingEdges.length,12)
assert.equal(new Set(readingEdges.map(([n])=>n)).size,12)
for(const [n,prompt,yes,no,why] of readingEdges){
 assert.ok(n>0&&n<116&&yes!==no&&why.length>20)
 const terms=prompt.match(/[가-힣]+/gu)
 assert.ok(terms?.length>0)
 for(const term of terms)assert.ok(JSON.stringify([course[n-1].steps,guides[n-1].glossary]).includes(term),term+' not taught at the cited anchor')
 panels.push(prompt+yes+no,yes+why)
}
assert.equal(stageListening.length,3)
for(const [word,gloss,n,reason] of stageListening){
 assert.match(word,/^[달탈딸]이 좋아요\.$/u)
 assert.ok(n>0&&n<116&&gloss&&reason)
 panels.push(reason)
}
assert.equal(timedPractice.length,4)
assert.equal(stageDictation.length,2)
const previous=[],shown=[]
function collect(o){
 if(typeof o==='string')shown.push(clean(o))
 else if(o&&typeof o==='object')Object.values(o).forEach(collect)
}
for(const [i,l] of course.entries()){
 const {write,revisit,...body}=l,g=guides[i]
 const tasks=[write,...revisit,...g.variants]
 collect([body,g.hints,g.glossary,g.listen,g.check,g.explain,studyMaps[g.id],tasks.map(([prompt,,hint])=>[prompt,hint])])
 previous.push(...tasks.map(([,word])=>clean(word)))
}
const extra=[...timedPractice,...stageDictation,stageKeyboard,...stageListening.map(([word,meaning,n,reason])=>[meaning,word,n,reason])]
// Pin the contextual additions as complete prompts: an unseen animal,
// grammatical ending or spacing cannot slip past the format test alone.
assert.deepEqual(extra.map(([,word])=>word),[
 '아이가 치즈를 봐요.','돼지가 달을 봐요?','아이의 옷이 많아요.','옷이 의자 아래예요.',
 '국밥이 좋아요.','닭이 와요.','의사가 쌀을 봐요.',
 '달이 좋아요.','탈이 좋아요.','딸이 좋아요.'
])
for(const [prompt,word,n,reason=''] of extra){
 assert.ok(n>0&&n<116)
 assert.match(word,/^[가-힣]+(?: [가-힣]+)+[.?]$/u)
 assert.ok(partsOf(word).length<=32)
 const key=clean(word)
 assert.ok(!shown.some(t=>t.includes(key)),word+' already displayed')
 assert.ok(!previous.includes(key),word+' duplicate')
 previous.push(key)
 for(const sentence of ['딸이 와요.','글이 커요?','풀을 봐요.'])assert.notEqual(key,clean(sentence))
 panels.push(prompt+reason)
}
for(const panel of panels.map(clean)){
 for(const answer of previous.slice(35*6))assert.ok(!panel.includes(answer),answer+' exposed in '+panel)
}
console.log('OK · 67 keyboard slots, 17 guided entries, 30 unseen answers, four timed sentences and separate four-axis practice')
