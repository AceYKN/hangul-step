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
const DAY=86400000
const gaps=[1,3,7]
const emptyState=()=>({records:[],mistakes:[],step:0})
function restore(raw){
  try{
    const s=JSON.parse(raw)
    if(!Array.isArray(s.records)||s.records.length>course.length||
      s.records.some(x=>!Number.isInteger(x.round)||x.round<0||x.round>3||!Number.isFinite(x.due))||
      !Array.isArray(s.mistakes)||s.mistakes.some(k=>!/^\d+:[0-5]$/.test(k)||Number(k.split(':')[0])>Math.min(s.records.length,course.length-1))||
      !Number.isInteger(s.step)||s.step<0||s.step>(course[s.records.length]?.steps.length||0)+3)return emptyState()
    return s
  }catch{return emptyState()}
}
function finish(s,i,now){
  if(i!==s.records.length||!course[i])return
  s.records.push({round:0,due:now+DAY})
  s.step=0
}
function due(s,now){
  return s.records.map((r,i)=>r.round<3&&r.due<=now?i:-1).filter(i=>i>=0)
}
function recordReview(s,i,correct,now){
  if(!due(s,now).includes(i))return
  const r=s.records[i]
  r.round=correct?r.round+1:0
  r.due=r.round===3?0:now+DAY*gaps[r.round]
}
function question(i,q){
  const l=course[i]
  if(q<2){
    const [prompt,answer,why,b,bWhy,c,cWhy]=l.checks[q]
    return {prompt,answer,why,choices:[[answer,why],[b,bWhy],[c,cWhy]]}
  }
  const [prompt,answer,hint]=q===2?l.write:l.revisit[q-3]
  const units=writingUnits(answer)
  const sentence=units.length===answer.length?'':'完整写法：'+answer+'　'
  return {prompt,answer,hint,why:sentence+units.map(ch=>parts(ch).split('').join(' + ')+' → '+ch).join('　')}
}
