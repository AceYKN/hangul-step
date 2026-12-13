// Static and event-contract tests (no browser, operating system or real IME).
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
const source=['course','guide','engine','ime'].map(f=>readFileSync('src/'+f+'.js','utf8')).join('\n')
const {course,guides,letters,spell,parts,writingError,writingForms,imeText,imeExamplesFor,bindIme,imeLessons,imeWritingError,question}=runInNewContext(source+
 '\n;({course,guides,letters,spell,parts,writingError,writingForms,imeText,imeExamplesFor,bindIme,imeLessons,imeWritingError,question})')

const invalid=value=>{
 const result=imeText(value)
 assert.ok(result.note&&!Object.hasOwn(result,'text'),JSON.stringify(value))
}
for(let c=0xac00;c<=0xd7a3;c++){
 const word=String.fromCodePoint(c)
 assert.equal(imeText(word).text,word)
 assert.equal(imeText(word.normalize('NFD')).text,word)
}
assert.equal(imeText('값').text,'값')
assert.equal(imeText('  치즈  ').text,'  치즈  ')
for(const raw of ['','  ','ㄱㅏㅄ','ㄱㅏㅂㅅ','가ㅄ','집ᄀ','[갑]','값ː','ᄀ','값\t이','값\n','가\u200b요',
 '값\u00a0이','가요。','가…','사과🇰🇷','ㅂㅐ','qo','비\u0301','\uffa0ᄀ','\u115f\u1160','값\ud800','123.?'])invalid(raw)

// The browser bridge preserves boundary characters, even if a later exercise
// rejects them. Only its declared format may decide which gaps are allowed.
const keys=raw=>[...imeText(raw).text].map(parts).join('')
const date={format:'date',answer:'2026년 12 월 1일.'}
for(const item of [date,{format:'spacing',answer:'값이 커요'},{format:'punctuation',answer:'네, 커요?'}]){
 assert.equal(writingError(item,keys(item.answer.normalize('NFD'))),'')
 for(const s of [item.answer.replace(' ',''),' '+item.answer,item.answer+' '])assert.ok(writingError(item,keys(s)))
 for(const flat of writingForms(item))invalid(flat)
}
for(const a of ['',' '])for(const b of ['',' '])for(const c of ['',' ']){
 const raw='2026'+a+'년 12'+b+'월 1'+c+'일.'
 assert.equal(writingError(date,keys(raw.normalize('NFD'))),'')
}

const examples=imeExamplesFor(course.length)
assert.deepEqual(Array.from(examples,([n])=>course[n-1].word),['배','치즈','밥','값'])
const protectedKeys=course.flatMap((l,i)=>[l.write,...l.revisit,...guides[i].variants]
 .map(([,s])=>spell(s).replace(/[0-9]/g,''))).filter(Boolean)
for(const [index,[n,caps,cue]] of examples.entries()){
 const l=course[n-1]
 assert.equal(imeExamplesFor(n-1).length,index)
 assert.equal(imeExamplesFor(n).length,index+1)
 assert.ok(l.steps.some(([word])=>word===l.word))
 assert.ok([...spell(l.word)].every(ch=>letters(n-1).includes(ch)))
 assert.equal(spell(l.word).replace('ㅄ','ㅂㅅ'),[...caps].map(c=>'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣㅋㅌㅊㅍㅠㅜㅡ'['qwertyuiopasdfghjklzxcvbnm'.indexOf(c)]).join(''))
 const labels=spell(l.word)+spell(l.word).replace('ㅄ','ㅂㅅ')+cue.replace(/[^가-힣ㄱ-ㅣ]/g,'')+spell(l.word)
 assert.ok(!protectedKeys.some(key=>labels.includes(key)),'A copy demo would reveal another exercise')
}

// Simulate pointerdown → compositionend → click, a missing end, a stale
// detached control, and keyboard recovery. The browser suite also uses CDP.
const control=()=>Object.assign(new EventTarget(),{isConnected:true})
const field=control(),check=control(),swap=control(),status={},sent=[]
const bridge=bindIme(field,status)
bridge.check(check,s=>sent.push(s))
bridge.guard(swap,()=>sent.push('switched'))
const emit=(el,type,props={})=>el.dispatchEvent(Object.assign(new Event(type,{cancelable:true}),props))
const start=()=>emit(field,'compositionstart'),end=()=>emit(field,'compositionend')
start()
for(const text of ['ㄱ','가','갑','값']){
 field.value=text
 emit(field,'input',{isComposing:true})
 emit(check,'click')
 assert.equal(sent.length,0)
}
emit(check,'pointerdown');end();emit(field,'blur');emit(check,'click')
assert.equal(sent.length,0)
emit(check,'pointerdown');emit(check,'click')
assert.deepEqual(sent.splice(0),['값'])
start();emit(swap,'pointerdown');end();emit(swap,'click')
assert.equal(sent.length,0)
start();emit(swap,'pointerdown');emit(swap,'pointercancel');end();emit(swap,'click')
assert.deepEqual(sent.splice(0),['switched'])
start();field.value='';emit(field,'input');emit(field,'blur');emit(check,'click')
assert.equal(sent.length,0)
start();field.value='치즈'.normalize('NFD');emit(check,'pointerdown');end()
emit(check,'keydown',{key:'Enter'});emit(check,'click')
assert.deepEqual(sent.splice(0),['치즈'])
assert.equal(field.value,'치즈'.normalize('NFD'))
for(const value of ['ㅊㅣㅈㅡ','', 'abcd']){field.value=value;emit(check,'click')}
assert.equal(sent.length,0)
field.value='밥'
emit(check,'keydown',{key:'Enter',keyCode:229});emit(check,'click')
field.isConnected=false
emit(check,'click');emit(swap,'click')
assert.equal(sent.length,0)
console.log('OK · IME NFC, raw jamo, format boundaries, copy examples and composition guards (simulated events)')

// IME tasks cannot use the old layout-blind letter-only check.
for(const [i,l] of course.entries())if(imeLessons.has(l.lessonId)){
 for(let q=2;q<6+guides[i].variants.length;q++){
   const t=question(i,q)
   assert.ok(['spacing','punctuation'].includes(t.format),l.lessonId+' needs a writing format')
   const answer=t.format==='spacing'?t.answer.replace(/[.,?]/g,''):t.answer
   assert.equal(imeWritingError(t,answer),'')
   assert.match(imeWritingError(t,' '+answer),/第 1 个字符.*多了空格/)
   assert.match(imeWritingError(t,answer+' '),/多了空格/)
   if(answer.includes(' '))assert.match(imeWritingError(t,answer.replace(' ','')),/漏了空格/)
 }
}
const strict={answer:'문이 커요.',format:'punctuation'}
assert.equal(imeWritingError(strict,'문이 커요.'),'')
assert.match(imeWritingError(strict,'무니 커요.'),/第 1 个字符.*收音/)
assert.match(imeWritingError(strict,'문이커요.'),/第 3 个字符.*漏了空格/)
assert.match(imeWritingError(strict,'문이 커요?'),/第 6 个字符.*标点/)
assert.match(imeWritingError({answer:'닭이',format:'spacing'},'닭이.'),/标点/)
