const initials='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
const vowels='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'
const finals=' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'
function parts(s) {
  const n=s.charCodeAt(0)-0xac00
  return n<0||n>=11172 ? s : (initials[Math.floor(n/588)]+vowels[Math.floor(n/28)%21]+finals[n%28]).trim()
}
// The screen keyboard checks letters, not spaces or punctuation. Keep the
// complete written sentence for display and for speech.
const writingUnits=word=>[...word].filter(ch=>!/[.,? ]/.test(ch))
const spell=word=>writingUnits(word).map(parts).join('')
const letters=i=>course.slice(0,i+1).map(l=>l.add).join('')
function joinBlock(a,b,c=' '){
  const f=initials.indexOf(a),m=vowels.indexOf(b),e=finals.indexOf(c)
  if(Math.min(f,m,e)<0) throw Error('字母位置不正确')
  return String.fromCharCode(0xac00+f*588+m*28+e)
}
// A due date is a local calendar label, not a 24-hour countdown. UTC is
// used only to add whole dates to the local year/month/day without DST drift.
const gaps=[1,3,7]
const emptyState=()=>({records:[],mistakes:[],step:0})
function localDay(now,add=0){
  const d=new Date(now),day=new Date(0)
  day.setUTCFullYear(d.getFullYear(),d.getMonth(),d.getDate()+add)
  return day.toISOString().slice(0,10)
}
function schedule(r,now){
  if(r.round===gaps.length){r.due=0;delete r.dueDate;return}
  r.dueDate=localDay(now,gaps[r.round])
  // Keep the numeric field for v1 readers. Recreate it in each device's zone.
  r.due=Date.parse(r.dueDate+'T00:00:00')
}
function restoreRecord(r,i){
  if(!r||!Number.isInteger(r.round)||r.round<0||r.round>gaps.length||
    !Number.isInteger(r.due)||!Number.isFinite(new Date(r.due).getTime()))return false
  if(r.attempted!==undefined&&(!Array.isArray(r.attempted)||
     !r.attempted.every(key=>typeof key==='string'&&/^[ㄱ-ㅣ]+$/.test(key))))return false
  if(r.repair!==undefined){
    if(r.round!==0||r.due!==0||r.dueDate!==undefined)return false
    if(r.repair!==null&&(!Number.isInteger(r.repair)||r.repair<course[i].checks.length+1||
       r.repair>=firstExtra(i)+extras(i).length))return false
    return true
  }
  if(r.round===gaps.length)return r.due===0
  if(r.dueDate===undefined){
    // Legacy v1 stored the last pass + N * 24h; infer its local day once.
    schedule(r,r.due-gaps[r.round]*86400000)
  }
  if(typeof r.dueDate!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.dueDate)||
     new Date(r.dueDate+'T00:00:00Z').toISOString().slice(0,10)!==r.dueDate)return false
  r.due=Date.parse(r.dueDate+'T00:00:00')
  return Number.isFinite(r.due)
}
function restore(raw){
  try{
    const s=JSON.parse(raw)
    if(!Array.isArray(s.records)||s.records.length>course.length||
       !s.records.every(restoreRecord))return emptyState()
    // A retired question or step shouldn't invalidate other lessons.
    const active=course[s.records.length]
    if(!active||!Number.isInteger(s.step)||s.step<0||
       s.step>active.steps.length+active.checks.length+1)s.step=0
    s.mistakes=[...new Set((Array.isArray(s.mistakes)?s.mistakes:[]).filter(k=>{
      if(typeof k!=='string'||!/^(0|[1-9]\d*):(0|[1-9]\d*)$/.test(k))return false
      const [i,q]=k.split(':').map(Number),l=course[i]
      if(!l||i>s.records.length||q>=firstExtra(i)+extras(i).length)return false
      return q<firstExtra(i)||s.records[i]?.attempted?.includes(spell(question(i,q).answer))
    }))]
    s.records.forEach((r,i)=>{
      if(!Number.isInteger(r.repair))return
      const id=i+':'+r.repair
      if(!s.mistakes.includes(id))s.mistakes.push(id)
    })
    return s
  }catch{return emptyState()}
}
function finish(s,i,now){
  if(i!==s.records.length||!course[i])return
  const r={round:0}
  schedule(r,now)
  s.records.push(r)
  s.step=0
}
function due(s,now){
  const today=localDay(now)
  return s.records.map((r,i)=>r.repair===undefined&&r.round<gaps.length&&r.dueDate<=today?i:-1).filter(i=>i>=0)
}
// Old question numbers stay put. New writing tasks follow the scheduled set.
const firstExtra=i=>course[i].checks.length+1+course[i].revisit.length
const extras=i=>guides[i].variants
// repair: missing = scheduled, question number = correct it, null = try a new task.
function beginRepair(r,q){
  r.round=0
  r.due=0
  delete r.dueDate
  r.repair=q
}
function recordReview(s,i,correct,now){
  if(!due(s,now).includes(i))return
  const r=s.records[i]
  if(!correct)return beginRepair(r,course[i].checks.length+1+r.round)
  r.round++
  schedule(r,now)
}
function correctReview(s,i,q){
  const r=s.records[i]
  if(r&&Number.isInteger(q)&&r.repair===q)r.repair=null
}
function nextExtra(s,i){
  const r=s.records[i]
  if(r?.repair!==null)return -1
  // Deduplicate by what the learner must actually type, not punctuation or label.
  const l=course[i],seen=new Set(r.attempted||[])
  for(const [,answer] of [l.write,...l.revisit])seen.add(spell(answer))
  const n=extras(i).findIndex(([,answer])=>!seen.has(spell(answer)))
  return n<0?-1:firstExtra(i)+n
}
function recordExtra(s,i,q,correct,now){
  if(q<0||q!==nextExtra(s,i))return
  const r=s.records[i]
  r.attempted??=[]
  r.attempted.push(spell(question(i,q).answer))
  if(!correct)return beginRepair(r,q)
  delete r.repair
  schedule(r,now)
}
function question(i,q){
  const l=course[i]
  if(q<2){
    const [prompt,answer,why,b,bWhy,c,cWhy]=l.checks[q]
    return {prompt,answer,why,choices:[[answer,why],[b,bWhy],[c,cWhy]]}
  }
  const extra=q-firstExtra(i)
  const [prompt,answer,hint]=extra>=0
    ?[...extras(i)[extra],guides[i].hints[extra]]
    :q===2?l.write:l.revisit[q-3]
  const units=writingUnits(answer)
  const sentence=units.length===answer.length?'':'完整写法：'+answer+'　'
  return {prompt,answer,hint,why:sentence+units.map(ch=>parts(ch).split('').join(' + ')+' → '+ch).join('　')}
}
