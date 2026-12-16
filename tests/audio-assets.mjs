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
const stage1=JSON.parse(readFileSync('stages/stage-1.json','utf8'))
for(const l of stage1.lessons){
 for(const s of l.steps)words.add(s.display)
 for(const p of l.routePractice?.prompts??[])words.add(p.script)
 for(const p of l.audioPractice?.items??[])words.add(p.script)
}
const assets=new Set()
for(const word of words){
 const path=clipPath(word).split('?')[0]
 assert(!assets.has(path),'Audio filename collision: '+word)
 assert(statSync(path).size>1024,word)
 assets.add(path)
}
assert.doesNotMatch(readFileSync('index.html','utf8'),/speechSynthesis|SpeechSynthesisUtterance|设备合成音/)
console.log('OK · '+assets.size+' distinct audio files for course, reviews, listening and lab')
