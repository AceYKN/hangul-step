import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=file=>readFileSync('library/'+file,'utf8')
const js=read('shelf.js')
assert.doesNotMatch(js,/speechSynthesis|SpeechSynthesisUtterance/)
const entries=runInNewContext(read('stories.js')+'\n'+js+'\nentries')
assert.equal(entries.length,31)
assert.equal(new Set(entries.map(b=>b.id)).size,entries.length)
const lessonSource=readFileSync('src/lesson-reading.js','utf8')
const reader=runInNewContext([read('stories.js'),js,lessonSource,'makeLessonReading("")'].join('\n'))
assert.equal(new Set(entries.map(b=>b.after)).size,entries.length)
for(const item of entries){
 const phase=item.pool?'review':'complete'
 assert.ok(reader.slot(item.after,phase).includes('data-reading="'+item.id+'"'),item.id)
 assert.equal(reader.slot(item.after,item.pool?'complete':'review'),'')
}
for(const [code,id] of Object.entries({S01:'first',S03:'people',S04:'listen-na',S14:'family',S19:'where',S26:'0111',S29:'0337',S31:'0089',S35:'0027',S39:'0004',S41:'0141',S43:'0066',S47:'0110',S48:'0315'}))
 assert.ok(reader.slot(code,['S01','S03','S14','S19'].includes(code)?'review':'complete').includes('data-reading="'+id+'"'))
assert.equal(reader.slot(3,'welcome'),'')
assert.equal(reader.slot(9,'welcome'),'')
const clips=new Set()
for(const item of entries){
 assert.ok(item.title&&item.after>=1&&item.after<=116)
 if(item.pool){
  for(const [ko,word,meaning,note] of item.pool){
   assert.ok(ko&&meaning&&note&&statSync('audio/'+word+'.mp3').size>0)
   assert.ok(readFileSync('src/app.js','utf8').includes(`['${ko}','./audio/${word}.mp3']`))
  }
  continue
 }
 assert.ok(item.goal&&item.q&&item.lines.length>=2&&item.lines.length<=4)
 assert.match(item.source,/^https:\/\//)
 if(!item.sample){
  assert.equal(new Set(item.choices).size,3)
  assert.ok(item.why)
 }
 if(!item.where){
  assert.equal(item.by.length,4)
  assert.ok(item.by.every(Boolean)&&item.koTitle&&item.original)
  assert.match(item.license,/^https:\/\/creativecommons\.org\/licenses\/by\/[34]\.0\/$/)
  if(!item.sample)assert.equal(item.words.length,3)
 }
 for(const line of item.lines){
  assert.ok(line.ko&&line.zh)
  if(item.where)continue
  assert.ok(line.note)
  assert.match(line.clip,/^\d{4}-\d{2}$/)
  assert.ok(item.source.endsWith('/'+line.clip.slice(0,4)+'/'))
  clips.add(line.clip)
 }
}
assert.equal(clips.size,59)
const rows=read('sources.tsv').trim().split(/\r?\n/).slice(1)
assert.equal(rows.length,clips.size)
for(const row of rows){
 const [clip,url,sha,source,lufs,peak,seconds]=row.split('\t')
 assert.ok(clips.delete(clip),clip)
 assert.ok(url.endsWith('/'+clip.replace('-','/')+'.jpg'))
 assert.match(sha,/^[a-f0-9]{64}$/)
 assert.ok(Number.isFinite(+source)&&Math.abs(+lufs+19)<0.25&&+peak>0&&+peak<1&&+seconds>0.5,clip)
 for(const ext of ['mp3','jpg'])assert.ok(statSync('library/media/'+clip+'.'+ext).size>1000)
}
console.log('OK · library: 31 activities, licensed sources, 59 local recording and illustration pairs')
