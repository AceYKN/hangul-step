// Runtime unit tests don't invent or substitute student-facing course material.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'
import {runInNewContext} from 'node:vm'
const module=readFileSync('src/curriculum-assessment.js','utf8')
const {projectAssessmentPractice:project,createAssessmentSession:session}=runInNewContext(
 module+'\n;({projectAssessmentPractice,createAssessmentSession})')
const requirePacket=x=>{if(!x)throw Error('bad bank')}
const items=[{id:'first',correctIndex:2},{id:'second',correctIndex:1}]
const disk=new Map(),storage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}
const t=Date.UTC(2026,11,20,4,0)
const read={skill:'read',seconds:1080,items},listen={skill:'listen',seconds:720,items}
let r=session(read,true,storage,'read'),l=session(listen,true,storage,'listen')
assert.equal(r.get().mode,'timed-practice')
assert.equal(l.start('untimed',t),false,'probe required only on listening')
assert.equal(r.start('timed-practice',t),true)
assert.equal(r.get().deadline,t+1080000)
assert.equal(l.get().phase,'ready')
r.update('first',{selected:2});assert(r.commit('first',t+1))
r.update('second',{selected:1})
r=session(read,true,storage,'read')
assert.equal(r.get().deadline,t+1080000)
assert(r.expire(t+1080000))
assert.equal(r.commit('second',t+1080001),false)
assert.deepEqual(JSON.parse(JSON.stringify(r.metrics())),{answered:1,right:1,skipped:0,unanswered:1,unmeasured:0})
assert.equal(r.get().end,'timeout')
l.get().probe=true;l.save()
assert(l.start('extended',t+5000))
assert.equal(l.get().deadline,t+5000+1080000)
l.update('first',{selected:2})
assert.equal(l.commit('first',t+5001),false,'even a selected ordinal cannot bypass the listening gate')
l.update('first',{heard:1,selected:2})
assert(l.commit('first',t+5002))
l.update('second',{status:'unmeasured'})
assert(l.finish('manual'))
assert.equal(l.metrics().unmeasured,1)
assert.equal(r.metrics().unanswered,1)
l=session(listen,true,storage,'listen')
assert.equal(l.get().end,'manual')
l.restart()
assert(l.get().retake&&l.start('untimed',t))
assert.equal(l.get().deadline,null)
assert.equal(l.expire(t+999999999),false)
assert.equal(l.metrics().answered,0)
assert.equal(r.metrics().answered,1)

let replay=session(listen,false,storage,'replay')
assert(replay.start('untimed',t))
assert.equal(replay.recordAudio('first',false).status,'unmeasured')
assert.equal(replay.metrics().unmeasured,1)
assert.equal(replay.recordAudio('first',true).heard,1)
replay.update('first',{selected:2})
assert.equal(replay.recordAudio('first',false).status,'open')
assert.equal(replay.entry('first').heard,1)
assert.equal(replay.entry('first').selected,2)
replay=session(listen,false,storage,'replay')
assert.equal(replay.entry('first').selected,2)
assert.equal(replay.metrics().unmeasured,0)
assert(replay.commit('first',t+1),'failed replay preserves the listener’s first completed playback')
assert.equal(replay.metrics().right,1)
assert.equal(replay.recordAudio('first',false),null,'late replay must not overwrite an answer')
assert.equal(replay.metrics().right,1)
assert.equal(replay.recordAudio('second',true).heard,1)
replay.update('second',{selected:1})
assert.equal(replay.recordAudio('second',true).heard,2)
assert.equal(replay.entry('second').selected,1,'successful replay should preserve a pending choice as well')
assert.equal(replay.recordAudio('second',false),null,'playback cap still enforced')

// On the exact compiled release, exercise the positive bank and reject
// well-formed mutations rather than simulating content or weakening checks.
const rows=JSON.parse(publishedCurriculumFiles().packet).lessons.filter(l=>l.assessmentPractice)
if(!rows.length&&process.env.HANGUL_ASSESS_BANK){
 const w=JSON.parse(readFileSync(process.env.HANGUL_ASSESS_BANK)).lessons
 const ids=['l1-topik-listen-intro','l1-topik-read-intro','l1-topik-mini-mock']
 rows.push(...w.map((b,i)=>({lessonNo:b.lessonNo,lessonId:ids[i],steps:Array(4).fill({}),assessmentPractice:b})))
}
if(rows.length){
 assert.deepEqual(rows.map(l=>l.lessonNo),[201,202,203])
 for(const l of rows)project(l.assessmentPractice,l,requirePacket)
 const mock=rows[2]
 for(const mutate of [
  b=>b.officialEvidence=true,b=>b.timer.officialEquivalence=true,
  b=>b.surfaceLanguage='zh-ko',b=>b.sections[0].items[0].afterSubmit.explanation='不一致',
  b=>b.evidencePolicy.allowStageUnlock=true,b=>b.evidencePolicy.combineUnavailable=true,
  b=>b.sections.reverse(),b=>b.sections[0].items.pop(),
  b=>b.sections[1].items[0].audio=structuredClone(b.sections[0].items[0].audio),
  b=>b.sections[0].items[0].audio.evidence=true,
  b=>b.sections[0].items[0].audio.script[0].speaker='unapproved',
  b=>b.sections[0].items[0].audio.url='invalid',
  b=>b.sections[0].items[0].options[0].label=b.sections[0].items[0].options[1].label,
  b=>b.sections[0].items[1].id=b.sections[0].items[0].id,
  b=>b.sections[0].items[0].correctIndex=4,
  b=>b.sections[0].items.find(t=>t.type==='picture').options[0].visual.objects[0].token='invalid',
  b=>b.sections[1].items.find(t=>t.type==='notice').table.rows[0].pop()
 ]){
  const b=structuredClone(mock.assessmentPractice)
  mutate(b)
  assert.throws(()=>project(b,mock,requirePacket),/bad bank/)
 }
 console.log('OK · built #201–203: exact 10/12/15+20 and adverse projection cases')
}
console.log('OK · independent tracks, absolute deadline + reload, unanswered selection, probe/audio gate, unmeasured and untimed retake')
