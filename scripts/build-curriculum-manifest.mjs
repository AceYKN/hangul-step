// Builds curriculum/manifest.json from published curriculum/level-1.json .. level-6.json
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'

mkdirSync('curriculum',{recursive:true})
const stages=[]
const index=[]

for(let n=1;n<=6;n++){
 const p=`curriculum/level-${n}.json`
 if(!existsSync(p))continue
 const data=JSON.parse(readFileSync(p,'utf8'))
 stages.push({
  stage:data.stage,
  code:data.code,
  title:data.title,
  first:data.first,
  last:data.last,
  count:data.lessons.length,
  units:data.units.length
 })
 for(const l of data.lessons){
  index.push({
   no:l.no,
   lessonId:l.lessonId,
   stage:l.stage,
   unit:l.unit,
   kind:l.kind,
   title:l.title,
   pattern:l.pattern||''
  })
 }
}

writeFileSync('curriculum/manifest.json',JSON.stringify({schema:1,stages,index},null,1)+'\n','utf8')
console.log(`Built curriculum/manifest.json: ${stages.length} stage(s), ${index.length} lesson(s)`)
