// The paper workbench must never award listening credit. These are content
// and wiring checks; tests/ear-browser.mjs exercises the rendered controls.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=name=>readFileSync('src/'+name+'.js','utf8')
const {earPractice,course,guides,studyMaps,parts,letters}=runInNewContext(
 ['course','guide','engine','blind'].map(read).join('\n')+'\n;({earPractice,course,guides,studyMaps,parts,letters})')
assert.deepEqual(Object.keys(earPractice),['108','109','110','111'])
const line=t=>t.normalize('NFC').replace(/[^가-힣]/gu,'')
const keys=course.flatMap((l,i)=>[l.write,...l.revisit,...guides[i].variants]
 .map(([,answer],j)=>({answer:line(answer),lesson:i+1,q:j+2})))
const triads=['불 풀 뿔','달 탈 딸','기 키 끼','자다 차다 짜다','지다 치다 찌다','배다 패다 빼다']
const vowels=['벌 볼','검 곰','글 굴','들 둘','왕 원','와요 줘요']
const contextual=['문이','국밥','국물','같이','없어요','좋아요']
const hiddenSentences=['딸이 와요.','글이 커요?','풀을 봐요.']
const shown=[]
const collect=value=>{
 if(typeof value==='string')shown.push(line(value))
 else if(value&&typeof value==='object')Object.values(value).forEach(collect)
}
for(const [i,l] of course.entries()){
 const {write,revisit,...body}=l,g=guides[i]
 collect([body,studyMaps[g.id],g.glossary,g.listen,g.hints,g.check,g.explain,
   [write,...revisit,...g.variants].map(([p,,h])=>[p,h])])
}
let words=0
for(const [n,[name,groups]] of Object.entries(earPractice)){
 const lesson=Number(n),i=lesson-1
 const allowed=letters(i)
 assert.doesNotMatch(name,/[가-힣ㄱ-ㅣ<>]/)
 assert.equal(groups.length,6)
 for(const [j,item] of groups.entries()){
  const rows=item.rows||item,forms=Array.from(rows,r=>r[0])
  assert.equal(new Set(rows.map(r=>r[1])).size,rows.length)
  if(lesson===108){
   assert.equal(forms.join(' '),triads[j])
   assert.equal(new Set(forms.map(w=>[...w].map(parts).join('').slice(1))).size,1)
   assert.equal(new Set(forms.map(w=>parts(w[0])[0])).size,3)
  }
  if(lesson===109){
   assert.equal(forms.join(' '),vowels[j])
   if(j<4){
    const [a,b]=forms.map(parts)
    assert.equal(a[0],b[0]);assert.equal(a[2],b[2]);assert.notEqual(a[1],b[1])
   }
  }
  if(lesson===110)assert.deepEqual(forms,[contextual[j]])
  if(lesson===111&&j<3){
   assert.equal(item.tone,true)
   assert.deepEqual(forms,['물','차','우유'].slice(j,j+1).flatMap(n=>['.','?'].map(p=>n+(j?'예요':'이에요')+p)))
  }
  if(lesson===111&&j>=3){
   assert.deepEqual(forms,[hiddenSentences[j-3]])
   const key=line(forms[0])
   assert.ok(key.length>=3&&key.length<=5&&!shown.some(t=>t.includes(key)),'dictation already demonstrated: '+key)
  }
  if(rows.length===1){
   assert.ok(item.scene?.length>=12)
   assert.doesNotMatch(item.scene,/[가-힣ㄱ-ㅣ<>]/)
  }
  for(const [word,zh,step,hint] of rows){
   words++
   assert.match(word,/^[가-힣]+(?: [가-힣]+)*[.?]?$/u)
   assert.equal(word,word.normalize('NFC'))
   assert.ok(course[i].steps[step-1]&&zh&&hint.length>=8)
   assert.doesNotMatch(zh+hint,/[가-힣ㄱ-ㅣ<>]/)
   assert.ok([...line(word)].flatMap(c=>[...parts(c)]).every(c=>allowed.includes(c)))
   if(lesson<=110)assert.ok(guides[i].glossary.some(([w])=>w===word),'missing meaning: '+word)
   for(const k of keys){
    if(k.lesson<36&&k.q<=5&&shown.includes(k.answer))continue
    assert.ok(k.lesson<36?word.split(/[ .,?]+/u).every(w=>w!==k.answer):!line(word).includes(k.answer),
       'debrief discloses lesson '+k.lesson+' key: '+k.answer)
   }
  }
 }
}
assert.equal(words,45)
console.log('OK · 24 masked groups / '+words+' prompts · orthography, 3 novel dictations, cues and protected tasks')
