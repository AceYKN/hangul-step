import assert from 'node:assert/strict'
import {curriculumText} from './curriculum-release.mjs'
import {makeStage1Archive} from './curriculum-archive.mjs'
import {makeFoundationArchive} from './stage0-archive.mjs'
import {createHash} from 'node:crypto'
import {readFileSync,existsSync,readdirSync,statSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {lessons as stage1Lessons} from '../src/stages/stage-1.js'

const read=name=>readFileSync('src/'+name,'utf8').replace(/\r\n/g,'\n')
const sha256=text=>createHash('sha256').update(text).digest('hex')
const freezeIds='3102c6df83d68e0c72c8cb50f86d8b530ac5bf43f023778fbddc10210076bd9d'
const blocks=[['stage-0a',1,76],['stage-0b',77,116]]
const v2Releases=[['stage-1',117,206,stage1Lessons]]
const planned=[[201,206],[207,302],[303,402],[403,498],[499,590],[591,666]]
const resources=['engine.js','retrieval.js','v2-ui.js','spiral-pilot.js','spiral-ext.js','ref-clinics.js','spiral-app.js','curriculum-practice.js','curriculum-morphology.js','curriculum-negation-hold.js','curriculum-app.js','blind.js','ime.js','stage-zero.js','progress.js','backup.js','app.js']
const readSources=names=>names.map(read).join('\n')

// The root is the Pages deployment. A draft source file there would be public
// even without a link. New stages need an explicit release + validation gate.
export function compileSite({curriculumMode='legacy',stage0Mode='legacy'}={}){
 assert(curriculumMode==='legacy'||curriculumMode==='content-addressed','unknown curriculum build mode')
 assert(stage0Mode==='legacy'||stage0Mode==='content-addressed','unknown Stage 0 build mode')
 const supplements=stage1Lessons.filter(l=>Object.hasOwn(l,'longListeningPractice'))
 if(supplements.length){
  assert.deepEqual(supplements.map(l=>l.lessonNo),[201,203],'release both reviewed long listening pairs together')
  const project=runInNewContext(read('curriculum-long-listen.js')+'\n;projectLongListeningPractice')
  const seen=new Set()
  for(const l of supplements){
   const s=project(l.longListeningPractice,l,ok=>assert(ok,'long listening release contract, lesson '+l.lessonNo))
   for(const q of s.items){
    let hash=2166136261
    for(const c of q.script)hash=Math.imul(hash^c.charCodeAt(0),16777619)
    const id=(hash>>>0).toString(16).padStart(8,'0')
    const f='audio/ko/'+id[0]+'/'+id+'.mp3'
    assert(!seen.has(f)&&existsSync(f)&&statSync(f).size>1024,'verified bundled long listening audio: '+q.id)
    seen.add(f)
   }
  }
 }
 const allowedSources=v2Releases.map(([id])=>id+'.js')
 assert(readdirSync('src/stages').every(f=>allowedSources.includes(f)),'Do not publish unlisted v2 authoring drafts')
 const files=[...blocks,...v2Releases].map(([id])=>id+'.json')
 if(existsSync('stages'))assert(readdirSync('stages').every(f=>files.includes(f)),'Unlisted stage file')
 const source=readSources(['course.js','guide.js'])
 const data=runInNewContext(source+'\n;({course,guides,studyMaps,wrongStepByChoice,writingFormats})')
 const {course,guides}=data
 assert.equal(course.length,blocks.at(-1)[2])
 assert.equal(course.length,guides.length)
 assert.equal(sha256(JSON.stringify(course.map(l=>l.lessonId))),freezeIds,'v1 lesson IDs/order')
 const packets={},v1Published=[]
 for(const [stage,first,last] of blocks){
  const lessons=course.slice(first-1,last).map((l,j)=>{
   const id=l.lessonId,guide=guides[first-1+j]
   assert.equal(id,guide.id)
   return {course:l,guide,studyMaps:data.studyMaps[id]??null,
    wrongStepByChoice:data.wrongStepByChoice[id]??null,writingFormats:data.writingFormats[id]??null}
  })
  const body=JSON.stringify({schema:2,stage,first,last,lessons})+'\n'
  const sha=sha256(body)
  packets[stage+'.json']=body
  v1Published.push({stage,first,last,sha,bytes:Buffer.byteLength(body),url:'./stages/'+stage+'.json?v='+sha.slice(0,16)})
 }
 const published=[...v1Published]
 for(const [stage,first,last,rows] of v2Releases){
  assert.equal(rows.length,last-first+1,stage+' approved lesson count')
  const body=JSON.stringify({schema:2,stage,first,last,lessons:rows})+'\n'
  const sha=sha256(body)
  packets[stage+'.json']=body
  published.push({stage,first,last,sha,bytes:Buffer.byteLength(body),url:'./stages/'+stage+'.json?v='+sha.slice(0,16)})
 }
 // The table of contents also holds counts for checking the original v1 save.
 // Do not put answer strings, hints, answer hashes or quiz bodies in it.
 const lessons=course.map(({lessonId,edition,title,word,meaning,ja,add,goal,steps,checks,revisit},i)=>({
  lessonId,edition,title,word,meaning,ja,add,goal,
  stepCount:steps.length,checkCount:checks.length,revisitCount:revisit.length,extraCount:guides[i].variants.length
 }))
 const roadmap=planned.map(([first,last],i)=>({stage:'stage-'+(i+1),first,last}))
  .filter(p=>!v2Releases.some(([code,,through])=>code===p.stage&&through>=p.last))
 const v1Manifest={schema:2,published:v1Published,planned:roadmap,lessons}
 const manifest={schema:2,published,planned:roadmap,lessons}
 const foundation=stage0Mode==='content-addressed'?makeFoundationArchive({v1Manifest,packets}):null
 const inline=JSON.stringify(foundation?.listing||v1Manifest).replaceAll('<','\\u003c')
 // Share the reader with the standalone shelf. No extra fetches in a lesson until media is requested.
 const library=file=>readFileSync('library/'+file,'utf8').replace(/\r\n/g,'\n')
 const styles=library('shelf.css').replace(':root{',':host{')+read('lesson-reading.css')
 const reading=['const lessonReading=(()=>{',library('stories.js'),library('shelf.js'),read('lesson-reading.js'),
  'return makeLessonReading('+JSON.stringify(styles)+')','})()'].join('\n')
 const legacyCatalog=curriculumText({manifest,packets})
 const curriculumArchive=curriculumMode==='content-addressed'?makeStage1Archive({manifest,packets}):null
 const archiveManifest=curriculumArchive&&Object.keys(curriculumArchive).find(name=>name.startsWith('manifest.'))
 const catalogSha=sha256(curriculumArchive?curriculumArchive[archiveManifest]:legacyCatalog)
 const catalogArgs=JSON.stringify(catalogSha)+(curriculumArchive?',undefined,"content-addressed"':'')
 const scripts=[reading,read('stage-loader.js'),read('curriculum-capstone.js'),read('curriculum-readiness.js'),read('curriculum-notices.js'),read('curriculum-repair.js'),read('curriculum-assessment.js'),read('curriculum-long-listen.js'),read('curriculum-packet.js'),
  'const curriculumPackets=createCurriculumPackets('+catalogArgs+')','const stageStore=createStageStore('+inline+
   (foundation?',undefined,"content-addressed"':'')+')',
  'const {course,guides,studyMaps,wrongStepByChoice,writingFormats}=stageStore',read('track-backup.js'),readSources(resources)].join('\n')
 const html=read('page.html').replace('/*STYLE*/',()=>read('style.css'))
  .replace('<!--ART-->',()=>read('hero.svg')).replace('/*CODE*/',()=>scripts)
 return {manifest,v1Manifest,packets,scripts,html,...(curriculumArchive?{curriculumArchive}:{}),
  ...(foundation?{foundation}:{})}
}
