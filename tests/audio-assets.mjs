import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const read=f=>readFileSync('src/'+f+'.js','utf8')
const app=read('app')
const catalog=runInNewContext([
 ...['course','guide','engine','blind','stage-zero'].map(read),
 app.slice(app.indexOf('const hLab='),app.indexOf('const clusterKeys=')),
 app.slice(app.indexOf('const speechClips='),app.indexOf('let currentClip=')),
 '({course,guides,stageListening,stageDictation,earPractice,hLab,clusterLab,joinBlock,initials,vowels,clipPath})'
].join('\n'))
const {course,guides,stageListening,stageDictation,earPractice,hLab,clusterLab,joinBlock,initials,vowels,clipPath}=catalog
const words=new Set()
course.forEach((l,i)=>{
 const g=guides[i]
 for(const w of [l.word,g.listen,...l.steps.map(row=>row[0]),...[l.write,...l.revisit,...g.variants].map(row=>row[1])])words.add(w)
})
for(const [,items] of Object.values(earPractice))
 for(const group of items)for(const [w] of group.rows||group)words.add(w)
for(const [w] of [...stageListening,...Object.values(hLab),...Object.values(clusterLab)])words.add(w)
for(const [,w] of stageDictation)words.add(w)
for(const a of initials)for(const b of vowels)for(const c of ' ㄱㄴㄷㄹㅁㅂㅇ')words.add(joinBlock(a,b,c))
const {compilePublishedSite}=await import('../lib/curriculum-publication.mjs')
const {publication}=compilePublishedSite()
const stage1=JSON.parse(readFileSync(publication.stage1,'utf8'))
for(const l of stage1.lessons){
 for(const s of l.steps)words.add(s.display)
 for(const p of l.routePractice?.prompts??[])words.add(p.script)
 for(const p of l.audioPractice?.items??[])words.add(p.script)
}
// Count tasks before inserting scripts into the shared Set; letting the Set
// deduplicate would hide recycled assessment audio and a short listening bank.
const assessmentCounts=new Map([[201,10],[202,0],[203,15]])
const assessmentScripts=new Set()
for(const l of stage1.lessons){
 for(const q of l.longListeningPractice?.items??[])words.add(q.audio.script.map(v=>v.text).join(' '))
 const w=l.assessmentPractice
 if(!w)continue
 assert(assessmentCounts.has(l.lessonNo),'unexpected assessment audio bank '+l.lessonNo)
 const items=w.items??w.sections.flatMap(s=>s.items)
 const heard=items.filter(item=>item.skill==='listen')
 assert.equal(heard.length,assessmentCounts.get(l.lessonNo),'assessment listening count '+l.lessonNo)
 assert(items.every(item=>item.skill==='listen'||!item.audio),'reading cannot supply listening audio')
 for(const item of heard){
  const {source,evidence,script}=item.audio??{}
  assert(source==='tts'&&evidence===false&&Array.isArray(script)&&script.length&&
   script.every(turn=>typeof turn.text==='string'&&turn.text.length),item.id+' missing synthetic practice script')
  const word=script.map(turn=>turn.text).join(' ')
  const key=word.normalize('NFC').replace(/[^가-힣]/gu,'')
  assert(key&&!assessmentScripts.has(key),item.id+' recycled assessment script')
  assessmentScripts.add(key)
  words.add(word)
 }
 assessmentCounts.delete(l.lessonNo)
}
assert.equal(assessmentCounts.size,0,'missing a Stage 1 assessment bank')
assert.equal(assessmentScripts.size,25,'exercise audio assets cover all independent scripts')
const readiness=stage1.lessons.find(l=>l.lessonNo===206)?.readinessTrial
assert.deepEqual(readiness?.listening,{status:'unmeasured',plannedItems:5},'no #206 listening scripts or assets are released')
const assets=new Set()
for(const word of words){
 const path=clipPath(word).split('?')[0]
 assert(!assets.has(path),'Audio filename collision: '+word)
 assert(statSync(path).size>1024,word)
 assets.add(path)
}
assert.doesNotMatch(readFileSync('index.html','utf8'),/speechSynthesis|SpeechSynthesisUtterance|设备合成音/)
console.log('OK · '+assets.size+' distinct audio files for course, reviews, listening and lab')
