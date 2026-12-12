import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=f=>readFileSync(f,'utf8')
const scripts=['course','engine','app'].map(x=>read('src/'+x+'.js')).join('\n')
assert.ok(read('index.html').includes(scripts),'Rebuild index.html')
const env={assert}
runInNewContext(scripts.slice(0,scripts.indexOf('const $='))+`
assert.equal(course.length,14)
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
   assert.ok(/^[가-힣]+$/.test(item.answer))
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
assert.equal(due(s,DAY).length,14)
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
for(let i=0;i<course.length;i++){
 location.hash='#learn/'+i;route()
 assert.equal(current.i,i)
 for(let n=0;n<course[i].steps.length+1;n++)click('next')
 assert.equal(current.q,0)
 click('choose',{index:1})
 assert.ok(!solved);assert.ok(state.mistakes.includes(i+':0'))
 route();assert.equal(current.q,0)
 for(let q=0;q<2;q++){click('choose',{index:0});assert.ok(solved);click('advance')}
 click('submit');assert.ok(!solved)
 for(const k of spell(course[i].write[1]))click('key',{key:k})
 click('submit');assert.ok(solved);click('advance')
 assert.equal(known(),i+1)
}
location.hash='#mistake/0/0';route();click('choose',{index:0})
assert.equal(state.mistakes.length,13)
for(const page of ['home','review','lab','path']){location.hash='#'+page;route();assert.ok(main.innerHTML.length>200)}
speak('아',false);assert.ok($('#notice').textContent.includes('无法朗读'))
`,test)
console.log('OK · 14 lessons · 84 exercises · 11,172 Hangul syllables · progression, storage, review and audio fallback')
