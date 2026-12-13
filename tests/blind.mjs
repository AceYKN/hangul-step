// Run without a browser or a speech provider. The browser suite separately
// checks rendered choices, focus, stale events, navigation and stored progress.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const read=src=>readFileSync('src/'+src+'.js','utf8')
const timers=new Map(),calls=[]
let seq=0,cancels=0
const window={}
const env={window,SpeechSynthesisUtterance:class{constructor(t){this.text=t}},
 setTimeout(fn){timers.set(++seq,fn);return seq},clearTimeout(id){timers.delete(id)}}
const app=read('app')
const {pool,speak,cancel,course,guides}=runInNewContext([read('course'),read('guide'),read('blind'),
 app.slice(app.indexOf('function koreanVoice('),app.indexOf('function clearSpeechWait(')),
 '({pool:blindPool,speak:blindSpeech,cancel:()=>cancelBlind?.(),course,guides})'].join('\n'),env)

assert.equal(pool(44).length,0)
assert.equal(pool(45).length,1)
assert.equal(pool(88).length,1)
assert.equal(pool(89).length,2)
assert.equal(pool(95).length,2)
assert.equal(pool(96).length,3)
assert.deepEqual(Array.from(pool(96).flat(),([n])=>course[n-1].word),
 ['키위','참외','딸기','찌개','치즈','국밥','종로','독립','신라'])
const protectedWords=course.flatMap((l,i)=>[l.write,...l.revisit,...guides[i].variants]
 .map(([,answer])=>answer.replace(/[^가-힣]/g,''))).filter(Boolean)
for(const group of pool(course.length)){
 assert.equal(group.length,3)
 assert.equal(new Set(group.map(([n])=>course[n-1].meaning)).size,3)
 for(const [n,step,cue] of group){
   const l=course[n-1]
   assert.ok(l.steps[step-1]&&cue.trim()&&l.steps.some(([word])=>word===l.word))
   assert.match(l.word,/^[가-힣]+$/)
   assert.ok(!protectedWords.some(word=>l.word.includes(word)),'Do not reveal a protected spelling in the debrief')
   assert.doesNotMatch(cue,/[가-힣ㄱ-ㅣ]|[<>]/)
   assert.doesNotMatch(l.meaning,/[가-힣ㄱ-ㅣ]|[<>]/)
 }
}

const results=[],request=()=>speak(course[36].word,.8,ok=>results.push(ok))
const expect=ok=>{
 assert.deepEqual(results.splice(0),[ok])
 assert.equal(timers.size,0)
}
request();expect(false) // API absent
const syn=window.speechSynthesis=new EventTarget()
syn.voices=[{lang:'en'}]
syn.getVoices=()=>syn.voices
syn.speak=u=>calls.push(u)
syn.cancel=()=>{cancels++;calls.at(-1)?.onerror?.()}
request();expect(false) // wrong language only
assert.equal(calls.length,0)
syn.voices=[]
request()
const timeout=()=>[...timers.values()][0]()
timeout();expect(false)
request();cancel();expect(false)
syn.voices=[{lang:'ko-KR',name:'test'}]
syn.dispatchEvent(new Event('voiceschanged'))
assert.equal(calls.length,0) // both listeners retired
syn.voices=[]
request()
syn.voices=[{lang:'en'},{lang:'ko-KR',name:'test'}]
syn.dispatchEvent(new Event('voiceschanged'))
syn.dispatchEvent(new Event('voiceschanged'))
assert.equal(calls.length,1)
const [u]=calls
assert.equal(u.text,'키위')
assert.equal(u.rate,.8)
assert.equal(u.voice,syn.voices[1])
u.onstart()
assert.equal(results.length,0)
u.onend();u.onend();u.onerror();expect(true)
request();calls.at(-1).onend();expect(false) // no start
request();calls.at(-1).onerror();expect(false)
request();timeout();expect(false)
request();calls.at(-1).onstart();timeout();expect(false)
request()
const stale=calls.at(-1)
stale.onstart();cancel();expect(false)
request();stale.onstart();stale.onend();stale.onerror()
assert.equal(results.length,0)
calls.at(-1).onstart();calls.at(-1).onend();expect(true)
assert.ok(cancels>0)
syn.speak=()=>{throw Error('blocked')}
request();expect(false)
console.log('OK · blind practice prerequisites, disclosure data and simulated playback lifecycle')
