// An immutable catalogue is embedded in the page. Only the two approved v1
// packets can supply lessons. Failed or partial responses never enter the book.
async function fetchStage(path){
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),20000)
 try{
  const response=await fetch(path,{signal:controller.signal,mode:'same-origin',redirect:'error',cache:'no-cache'})
  if(!response.ok||response.redirected)throw Error('课程包暂不可用')
  return await response.arrayBuffer()
 }finally{clearTimeout(timeout)}
}
function createStageStore(manifest,request=fetchStage,addressMode='legacy'){
 function requireShape(ok){
  if(!ok)throw Error('课程包与本页版本不符')
 }
 function freeze(value){
  if(value&&typeof value==='object'){
   for(const child of Object.values(value))freeze(child)
   Object.freeze(value)
  }
  return value
 }
 const immutable=addressMode==='content-addressed'
 requireShape(addressMode==='legacy'||immutable)
 const {lessons,published}=freeze(manifest)
 requireShape(manifest.schema===2&&published.length===2)
 const course=lessons.slice(),guides=[],studyMaps={},wrongStepByChoice={},writingFormats={}
 const packets=[],loaded=new Set(),pending=new Map()
 for(const [index,packet] of published.entries()){
  const {stage,first,last,sha,url,bytes}=packet
  const approvedStage=index===0?'stage-0a':'stage-0b'
  const approvedPath=immutable?'./curriculum-assets/'+approvedStage+'.'+sha+'.json'
   :'./stages/'+approvedStage+'.json?v='+String(sha).slice(0,16)
  requireShape(stage===approvedStage&&Number.isSafeInteger(last)&&
   first===packets.length+1&&last>=first&&last<117&&(!index?last===76:last===lessons.length)&&
   typeof sha==='string'&&sha.length===64&&/^[0-9a-f]{64}$/.test(sha)&&Number.isSafeInteger(bytes)&&bytes>0&&url===approvedPath)
  for(let i=first;i<=last;i++)packets.push(packet)
 }
 function matches(entry,expected){
  const c=entry.course,g=entry.guide
  return c.lessonId===expected.lessonId&&g.id===c.lessonId&&g.word===c.word&&
   ['edition','word','meaning','title','add','ja','goal'].every(k=>c[k]===expected[k])&&
   [[c.steps,expected.stepCount],[c.checks,expected.checkCount],[c.revisit,expected.revisitCount],
    [g.variants,expected.extraCount]].every(([rows,n])=>Array.isArray(rows)&&rows.length===n)
 }
 async function receive(info){
  const {stage,first,last,sha,url,bytes}=info
  const buffer=await request(url)
  requireShape(buffer.byteLength===bytes)
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',buffer))
  requireShape(Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')===sha)
  const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(buffer))
  requireShape(data.schema===manifest.schema&&data.stage===stage&&data.first===first&&data.last===last&&
   Array.isArray(data.lessons)&&data.lessons.length===last-first+1)
  const start=first-1
  for(const [j,row]of data.lessons.entries())requireShape(matches(row,lessons[start+j]))
  // No async boundary from here to loaded.add. No half-available lessons.
  for(const [j,row]of data.lessons.entries()){
   const id=row.guide.id
   course[start+j]=row.course
   guides[start+j]=row.guide
   for(const [field,index] of Object.entries({studyMaps,wrongStepByChoice,writingFormats})){
    if(row[field]!=null)index[id]=row[field]
   }
  }
  loaded.add(info)
 }
 function load(i){
  const packet=Number.isInteger(i)&&packets[i]
  if(!packet)return Promise.reject(Error('课程尚未开放'))
  if(loaded.has(packet))return Promise.resolve()
  if(!pending.has(packet))pending.set(packet,receive(packet).finally(()=>pending.delete(packet)))
  return pending.get(packet)
 }
 // Most v1 records need only sizes. Replaying a correction awaiting a new
 // variant, or validating a stored variant, also needs the actual answer set.
 function restoreNeeds(raw){
  let parsed
  try{parsed=JSON.parse(raw)}catch{return []}
  if(!Array.isArray(parsed?.records)||parsed.records.length>lessons.length)return []
  const needed=new Set()
  parsed.records.forEach((r,i)=>{if(r?.repair===null)needed.add(i)})
  if(Array.isArray(parsed.mistakes)){
   for(const key of parsed.mistakes){
    if(typeof key!=='string'||!/^(0|[1-9]\d*):(0|[1-9]\d*)$/.test(key))continue
    const [i,q]=key.split(':').map(Number),l=lessons[i]
    if(l&&q>=l.checkCount+1+l.revisitCount&&Array.isArray(parsed.records[i]?.attempted))needed.add(i)
   }
  }
  return [...needed]
 }
 return Object.freeze({course,guides,studyMaps,wrongStepByChoice,writingFormats,
  manifest,addressMode,load,restoreNeeds,ready:i=>loaded.has(packets[i])})
}
