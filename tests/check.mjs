import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=f=>readFileSync(f,'utf8')
const scripts=['course','engine','app'].map(x=>read('src/'+x+'.js')).join('\n')
assert.ok(read('index.html').includes(scripts),'Rebuild index.html')
const env={assert}
runInNewContext(scripts.slice(0,scripts.indexOf('const $='))+`
// Stored routes, mistakes and review records use the original zero-based order.
assert.equal(course.length,20)
assert.equal(course.slice(14).map(l=>l.word).join(' '),
 '마음이에요 왕 왕이에요 아니요 뭐예요? 우유예요?')
assert.equal(course.slice(15).map(l=>l.add).join(''),'ㅘㅝ')
assert.ok(course[0].steps[3][2].includes('退格'))
assert.ok(!course[0].steps.some(step=>step[2].includes('이아')))
assert.ok(!course[13].steps.some(([word])=>word==='무니에요'))
assert.equal(spell('뫙'),'ㅁㅘㅇ')
assert.equal(spell('뭐예요?'),'ㅁㅝㅇㅖㅇㅛ')
assert.notEqual(spell('아니요'),spell('아니에요'))
assert.notEqual(spell('아니에요'),spell('아니예요'))
assert.notEqual(spell('멍이에요'),spell('머이에요'))
assert.equal(spell('아니요, 요요예요.'),'ㅇㅏㄴㅣㅇㅛㅇㅛㅇㅛㅇㅖㅇㅛ')
assert.notEqual(spell('아니요, 요예요.'),spell('아니요, 요요예요.'))
for(const [j,answer] of ['뫙','멍이에요','아니요, 나무예요.','뭐예요? 나무예요.','아니요, 요요예요.'].entries()){
 const lesson=course[j+15],item=question(j+15,2)
 assert.equal(item.answer,answer)
 assert.ok(!JSON.stringify([lesson.steps,lesson.checks,lesson.compare,item.prompt]).includes(answer))
 assert.equal(new Set(lesson.revisit.map(x=>spell(x[1]))).size,3)
 if(answer.includes(' ')){
  assert.ok(item.why.includes('完整写法：'+answer))
  assert.ok(!/[.,?] →/.test(item.why))
 }
}
assert.equal(course.slice(0,14).map(l=>l.word).join(' '),
 '아이 오이 나 나무 어머니 으 우유 요요 문 마음 응 예 우유예요 문이에요')
const bridge=course[14],transfer=question(14,2)
assert.equal(bridge.add,'')
assert.equal(transfer.answer,'몸이에요')
assert.notEqual(spell(transfer.answer),spell('모미에요'))
assert.ok(!JSON.stringify([course.slice(0,14),bridge.title,bridge.goal,bridge.meaning,
 bridge.word,bridge.ja,bridge.steps,bridge.compare,bridge.checks,transfer.prompt]).includes(transfer.answer))
const notes=bridge.steps.map(step=>step[2]).join(' ')
for(const sample of ['예, 우유예요.', '마음이에요','[마으미에요]', '우엉이에요','[우엉이에요]', '몸'])
 assert.ok(notes.includes(sample),sample)
assert.ok(bridge.steps.every(([word])=>/^[가-힣]+$/.test(word)&&word!=='마으미에요'))
assert.equal(new Set(bridge.revisit.map(x=>x[1])).size,3)
const old={records:Array.from({length:14},()=>({round:1,due:4*DAY})),mistakes:['13:2'],step:0}
const advanced=restore(JSON.stringify(old))
assert.deepEqual(advanced,old)
finish(advanced,14,DAY)
assert.deepEqual(advanced.records.slice(0,14),old.records)
assert.deepEqual(due(advanced,2*DAY),[14])
assert.deepEqual(advanced.mistakes,old.mistakes)
for(let n=0;n<11172;n++){
 const c=String.fromCharCode(n+0xac00)
 assert.equal(joinBlock(...parts(c)),c)
}
let s=emptyState()
for(const [i,l] of course.entries()){
 const allowed=letters(i)
 assert.equal(new Set(allowed).size,allowed.length)
 for(const c of spell(JSON.stringify(l)).match(/[ㄱ-ㅣ]/g)||[]){
  assert.ok(allowed.includes(c),'Lesson '+(i+1)+': unintroduced letter '+c)
 }
 assert.equal(l.checks.length,2)
 assert.equal(l.revisit.length,3)
 assert.ok(l.compare.length>20)
 for(let q=0;q<6;q++){
  const item=question(i,q)
  if(q<2){
   assert.equal(new Set(item.choices.map(pair=>pair[0])).size,3)
   assert.ok(item.choices.every(([a,b])=>a&&b))
  }else{
   assert.ok(/^[가-힣]+([?,] [가-힣]+)?[?.]?$/.test(item.answer))
   assert.ok(spell(item.answer).length<=24)
   assert.ok([...spell(item.answer)].every(c=>allowed.includes(c)))
  }
 }
 finish(s,i+1,0);assert.equal(s.records.length,i)
 finish(s,i,0);assert.equal(s.records.length,i+1)
 assert.equal(restore(JSON.stringify(s)).records.length,i+1)
}
assert.equal(restore('{').step,0)
assert.equal(restore('{"records":[null]}').records.length,0)
assert.deepEqual(due(s,DAY-1),[])
assert.equal(due(s,DAY).length,course.length)
recordReview(s,0,true,DAY)
assert.equal(s.records[0].due,DAY*4)
recordReview(s,0,true,DAY*3)
assert.equal(s.records[0].round,1)
recordReview(s,0,false,DAY*4)
assert.deepEqual(s.records[0],{round:0,due:DAY*5})
for(const day of [5,8,15])recordReview(s,0,true,DAY*day)
assert.equal(s.records[0].round,3)
assert.ok(!due(s,DAY*30).includes(0))
`,env)
// Exercise the full lesson sequence, a failed attempt, refresh and keyboard
// input with a minimal document adapter. Layout is checked on the deployed page.
const controls={},events={},store={}
const node=()=>({innerHTML:'',textContent:'',focus(){},classList:{add(){},contains(){return false}}})
const document={querySelector:s=>controls[s]??=node(),querySelectorAll:()=>[],addEventListener:(e,f)=>events[e]=f}
const location={hash:'#learn/13'}
document.fire=e=>events.click(e)
const test={document,location,window:{addEventListener(){},scrollTo(){}},localStorage:{setItem:(k,v)=>store[k]=v,getItem:k=>store[k]},assert}
runInNewContext(scripts+`
const click=(act,extra={})=>{const button={dataset:{act,...extra},classList:{add(){}}}
 document.fire({target:{closest(){return button}}})}
assert.equal(current,null)
location.hash='#learn/14';route();assert.equal(current,null)
location.hash='#learn/19';route();assert.equal(current,null)
assert.ok(main.innerHTML.includes('20 课'))
assert.ok(pathPage().includes('20 课试读'))
assert.equal(groups.flatMap(([start,end])=>course.slice(start,end)).map(l=>l.word).join(' '),
 course.map(l=>l.word).join(' '))
for(let i=0;i<course.length;i++){
 location.hash='#learn/'+i;route()
 assert.equal(current.i,i)
 const l=course[i],[word,,,gloss]=l.steps[0]
 const caption=word===l.word?l.meaning:gloss||'练习音 · 不用记词义'
 assert.ok(main.innerHTML.includes('<strong>'+caption+'</strong>'))
 if(word!==l.word)assert.ok(!main.innerHTML.includes('<strong>'+l.meaning+'</strong>'))
 if(i===14){
  assert.ok(home().includes('href="#learn/14"'))
  assert.equal(known(),14)
  for(let n=0;n<course[i].steps.length;n++)click('next')
  assert.ok(main.innerHTML.includes('lang="ja"'))
  click('ja')
  assert.ok(main.innerHTML.includes('中文回顾'))
  assert.ok(!main.innerHTML.includes('lang="ja"'))
  assert.equal(known(),14)
  click('next')
 }else for(let n=0;n<course[i].steps.length+1;n++)click('next')
 assert.equal(current.q,0)
 click('choose',{index:1})
 assert.ok(!solved);assert.ok(state.mistakes.includes(i+':0'))
 route();assert.equal(current.q,0)
 for(let q=0;q<2;q++){click('choose',{index:0});assert.ok(solved);click('advance')}
 click('submit');assert.ok(!solved)
 if(i===14){
  assert.ok(!main.innerHTML.includes('몸이에요'))
  for(const k of spell('모미에요'))click('key',{key:k})
  click('submit')
  assert.ok(!solved);assert.equal(known(),14);assert.ok(state.mistakes.includes('14:2'))
  for(const k of spell('모미에요'))click('undo')
 }
 for(const k of spell(course[i].write[1]))click('key',{key:k})
 click('submit');assert.ok(solved)
 if(i>=17)assert.ok($('#feedback').innerHTML.includes('data-word="'+l.write[1]+'"'))
 click('advance')
 assert.equal(known(),i+1)
}
assert.ok(main.innerHTML.includes('查看复习'))
assert.ok(!main.innerHTML.includes('href="#learn/20"'))
assert.ok(home().includes('20 课'))
for(const vowel of ['ㅘ','ㅝ']){
 location.hash='#lab';route();lab=['ㅇ',vowel,' ']
 assert.ok(labPage().includes('同时占下方和右边'))
}
location.hash='#mistake/14/2';route()
for(const k of spell('몸이에요'))click('key',{key:k})
click('submit');assert.ok(solved);assert.ok(!state.mistakes.includes('14:2'))
location.hash='#mistake/0/0';route();click('choose',{index:0})
assert.equal(state.mistakes.length,course.length-1)
for(const page of ['home','review','lab','path']){location.hash='#'+page;route();assert.ok(main.innerHTML.length>200)}
speak('아',false);assert.ok($('#notice').textContent.includes('无法朗读'))
`,test)
console.log('OK · 20 lessons · 120 exercises · 11,172 Hangul syllables · progression, storage, review and audio fallback')
