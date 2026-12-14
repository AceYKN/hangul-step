const initials='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
const vowels='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'
const finals=' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'
function parts(s) {
  const n=s.charCodeAt(0)-0xac00
  return n<0||n>=11172 ? s : (initials[Math.floor(n/588)]+vowels[Math.floor(n/28)%21]+finals[n%28]).trim()
}
// Legacy spelling exercises check only letters; display and speech keep the full answer.
const writingUnits=word=>[...word].filter(ch=>!/[.,?! ]/.test(ch))
const spell=word=>writingUnits(word).map(parts).join('')
// New punctuation or calendar digits alone cannot make a familiar answer a new task.
// Keep the v1 attempted field strictly in Hangul letters.
const attemptKey=answer=>spell(answer).replace(/[0-9]/g,'')
const layoutKeys={spacing:' ',punctuation:' ,.?',date:' ,.?0123456789'}
const keyLimit=format=>format?32:24
function writingForms({answer,format}){
  if(format===undefined)return [spell(answer)]
  const keys=text=>[...text].map(parts).join('')
  if(format==='spacing')return [keys(answer.replace(/[.,?]/g,''))]
  if(format==='punctuation')return [keys(answer)]
  if(format!=='date')throw Error('未知的拼写格式')
  // 한글 맞춤법 제43항: expand only the gap between an Arabic number and its date unit.
  const [head,...rest]=answer.replace(/(\d+) ?(?=[년월일](?:[ .,?]|$))/g,'$1|').split('|')
  if(!rest.length||rest.length>3)throw Error('日期题应提供一至三个年月日单位')
  let forms=[keys(head)]
  for(const part of rest)forms=forms.flatMap(s=>[s+keys(part),s+' '+keys(part)])
  return forms
}
function writingError(item,typed){
  let k=-1,goal
  for(const candidate of writingForms(item)){
    if(typed===candidate)return ''
    let n=0
    while(n<typed.length&&typed[n]===candidate[n])n++
    if(n>k){k=n;goal=candidate}
  }
  if(!item.format)return typed.length===k?'还少了字母。':goal.length===k?'末尾多了字母。':'从第 '+(k+1)+' 个字母开始再检查一次。'
  const at='第 '+(k+1)+' 键：'
  if(typed[k]===' ')return at+'这里多了空格。'
  if(goal[k]===' ')return at+'检查这里是否漏了空格。'
  const pair=typed.charAt(k)+goal.charAt(k)
  if(/[.,?]/.test(pair))return at+'检查标点的种类或位置。'
  if(/\d/.test(pair))return at+'检查数字及其顺序。'
  return at+(typed.length===k?'还少了字母。':goal.length===k?'末尾多了字母。':'检查这一格的字母。')
}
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
// Before a package arrives only these four counts are available. A count
// cannot be used to grade an answer; variant checks still require the package.
const checkCount=i=>course[i].checks?.length??course[i].checkCount
const reviewCount=i=>course[i].revisit?.length??course[i].revisitCount
const variantCount=i=>guides[i]?.variants.length??course[i].extraCount
function restoreRecord(r,i){
  if(!r||!Number.isInteger(r.round)||r.round<0||r.round>gaps.length||
    !Number.isInteger(r.due)||!Number.isFinite(new Date(r.due).getTime()))return false
  if(r.attempted!==undefined&&(!Array.isArray(r.attempted)||
     !r.attempted.every(key=>typeof key==='string'&&/^[ㄱ-ㅣ]+$/.test(key))))return false
  if(r.repair!==undefined){
    if(r.round!==0||r.due!==0||r.dueDate!==undefined)return false
    if(r.repair!==null&&(!Number.isInteger(r.repair)||r.repair<checkCount(i)+1||
       r.repair>=firstExtra(i)+variantCount(i)))return false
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
       s.step>(active.steps?.length??active.stepCount)+checkCount(s.records.length)+1)s.step=0
    s.mistakes=[...new Set((Array.isArray(s.mistakes)?s.mistakes:[]).filter(k=>{
      if(typeof k!=='string'||!/^(0|[1-9]\d*):(0|[1-9]\d*)$/.test(k))return false
      const [i,q]=k.split(':').map(Number),l=course[i]
      if(!l||i>s.records.length||q>=firstExtra(i)+variantCount(i))return false
      return q<firstExtra(i)||s.records[i]?.attempted?.includes(attemptKey(question(i,q).answer))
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
const firstExtra=i=>checkCount(i)+1+reviewCount(i)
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
  // A different date, space, mark or label is not independent evidence.
  const l=course[i],seen=new Set(r.attempted||[])
  for(const [,answer] of [l.write,...l.revisit])seen.add(attemptKey(answer))
  const n=extras(i).findIndex(([,answer])=>!seen.has(attemptKey(answer)))
  return n<0?-1:firstExtra(i)+n
}
function recordExtra(s,i,q,correct,now){
  if(q<0||q!==nextExtra(s,i))return
  const r=s.records[i]
  r.attempted??=[]
  r.attempted.push(attemptKey(question(i,q).answer))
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
  const formats=writingFormats[l.lessonId]
  const format=extra>=0?formats?.variants[extra]:q===2?formats?.write:formats?.revisit[q-3]
  const units=writingUnits(answer).filter(ch=>!/\d/.test(ch))
  const sentence=units.length===answer.length?'':'完整写法：'+answer+'　'
  const dateNote=format==='date'?'阿拉伯数字和年、月、日单位之间原则上空一格，也允许紧贴。　':''
  return {prompt,answer,hint,format,why:sentence+dateNote+units.map(ch=>parts(ch).split('').join(' + ')+' → '+ch).join('　')}
}
