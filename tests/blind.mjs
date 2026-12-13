// Run without a browser or a speech provider. The browser suite separately
// checks rendered choices, focus, stale events, navigation and stored progress.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const read=src=>readFileSync('src/'+src+'.js','utf8')
const timers=new Map(),calls=[]
let seq=0,cancels=0
const env={$:()=>({}),persistent:true,
 setTimeout(fn){timers.set(++seq,fn);return seq},clearTimeout(id){timers.delete(id)}}
const app=read('app')
const {pool,speak,cancel,course,guides,clipPath}=runInNewContext([read('course'),read('guide'),read('blind'),
 app.slice(app.indexOf('const speechClips='),app.indexOf('function display(')),
 '({pool:blindPool,speak:blindSpeech,cancel:stopSound,course,guides,clipPath})'].join('\n'),env)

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
env.Audio=class{
 constructor(path){this.path=path}
 play(){calls.push(this)}
 pause(){cancels++}
}
const timeout=()=>[...timers.values()][0]()
request();timeout();expect(false)
request();cancel();expect(false)
request()
const u=calls.at(-1)
assert.equal(u.path,clipPath('키위'))
assert.equal(u.playbackRate,.8)
u.onplaying()
assert.equal(results.length,0)
u.onended();u.onended();u.onerror();expect(true)
request();calls.at(-1).onended();expect(false)
request();calls.at(-1).onerror();expect(false)
request();calls.at(-1).onplaying();timeout();expect(false)
request()
const stale=calls.at(-1)
stale.onplaying();cancel();expect(false)
request();stale.onplaying();stale.onended();stale.onerror()
assert.equal(results.length,0)
calls.at(-1).onplaying();calls.at(-1).onended();expect(true)
assert.ok(cancels>0)
env.Audio.prototype.play=()=>{throw Error('blocked')}
request();expect(false)
console.log('OK · blind practice prerequisites, disclosure data and simulated playback lifecycle')
