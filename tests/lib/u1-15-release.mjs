// Guard the released packet and runtime, not the private authoring workbook.
// The independent authoring gate also reviews the unrecorded listening scripts;
// those scripts must never be copied into the release to run a public test.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const ids=['l1-topik-listen-intro','l1-topik-read-intro','l1-topik-mini-mock',
 'l1-write-capstone','l1-speak-capstone','stage1-capstone']
const fields=['assessmentPractice','capstoneWriting','capstoneSpeaking','readinessTrial']
const expected=[fields[0],fields[0],fields[0],fields[1],fields[2],fields[3]]
const plain=x=>JSON.parse(JSON.stringify(x))

export function checkPackagedUnitFifteen(released){
 const unit=released.filter(l=>l.lessonNo>=201)
 assert.deepEqual(unit.map(l=>l.lessonNo),[201,202,203,204,205,206],'release one complete final Stage 1 unit')
 assert.deepEqual(unit.map(l=>l.lessonId),ids,'stable U1.15 lesson IDs')
 assert(unit.every(l=>l.unitId==='u1-15'),'no unregistered Stage 1 unit')
 assert(released.filter(l=>l.lessonNo<201).every(l=>fields.every(k=>!Object.hasOwn(l,k))),
  'keep previously released lessons on their own workspaces')
 // Use the actual packet loader so missing runtime integration cannot be
 // treated as a passing content-only test. No write, microphone or storage.
 const mods=['curriculum-capstone','curriculum-notices','curriculum-repair','curriculum-assessment','curriculum-long-listen','curriculum-readiness','curriculum-packet']
 const text=mods.map(n=>readFileSync(new URL('../../src/'+n+'.js',import.meta.url),'utf8')).join('\n;')
 const hook='return Object.freeze({catalog,stage})'
 assert.equal(text.split(hook).length,2,'public loader test hook')
 const project=runInNewContext(text.replace(hook,'return Object.freeze({catalog,stage,classroom})')+
  '\n;createCurriculumPackets(null,()=>{}).classroom')
 const classrooms=unit.map((l,i)=>{
  const key=expected[i]
  assert.deepEqual(fields.filter(k=>Object.hasOwn(l,k)),[key],'one canonical workspace for lesson '+l.lessonNo)
  const row={no:l.lessonNo,lessonId:l.lessonId,stage:1,unit:l.unitId,kind:'core',title:l.title,pattern:l.focus}
  const view=project(l,row,new Set())
  assert(view[key],'cannot publish an unreachable workspace '+l.lessonNo)
  return view
 })
 const long=classrooms.filter(l=>l.longListeningPractice)
 if(long.length){
  assert.deepEqual(long.map(l=>l.no),[201,203],'only two supplemental listening entries')
  assert.deepEqual(long.map(l=>l.longListeningPractice.items.length),[2,2])
 }
 const quizzes=classrooms.slice(0,3).map(l=>l.assessmentPractice)
 assert(quizzes.every(q=>q.officialEvidence===false),'original assessment practice cannot earn formal credit')
 assert.deepEqual(plain(quizzes.map(q=>q.sections.map(s=>[s.skill,s.items.length]))),
  [[['listen',10]],[['read',12]],[['listen',15],['read',20]]])
 assert(quizzes.flatMap(q=>q.sections).filter(s=>s.skill==='listen').every(s=>s.items.every(i=>i.media.source==='tts'&&i.media.evidence===false)),
  'listening exercises are synthetic practice only')
 assert(classrooms[3].capstoneWriting.evidence===false&&classrooms[4].capstoneSpeaking.evidence===false,
  'writing and oral self-check are not exam scores')
 const raw206=unit[5].readinessTrial,release206=classrooms[5].readinessTrial
 assert.deepEqual(raw206.listening,{status:'unmeasured',plannedItems:5},'licensed listening is unavailable')
 assert.doesNotMatch(JSON.stringify(raw206),/s1-exit-listen-|transcript|audioEvidence|not-recorded-awaiting-licensed/u,
  'do not ship private listening scripts, options or paths in the Stage 1 packet')
 assert.deepEqual(plain(release206.listening),raw206.listening)
 assert.equal(release206.reading.sections[0].items.length,5)
 assert.equal(release206.reading.sections[0].skill,'read')
 assert.equal(release206.speaking.review,205)
 assert.equal(release206.writing.evidence,false)
 for(const k of ['officialEvidence','totalScore','stage2Unlocked'])assert.equal(release206[k],false,k+' remains disabled')
 assert(raw206.policy.draftOnly&&!raw206.policy.generateCertificate,'no official readiness or certificate')
}
