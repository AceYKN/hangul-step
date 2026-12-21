import './library.mjs'
import './curriculum-publication.mjs'
import './stage1-rotation-contract.mjs'
import './stage0-rotation-contract.mjs'
import './retention-grace.mjs'
import './early-stage1-recognition.mjs'
import './stage0-reviewed-copy.mjs'
import './teaching-spec.mjs'
import './retrieval.mjs'
import './curriculum-practice.mjs'
import './curriculum-173-c3.mjs'
import './curriculum-136-worked.mjs'
import './v2-ui.mjs'
import './v2-lesson-validate.mjs'
import './spiral-pilot.mjs'
import './curriculum-validate.mjs'
import './stages.mjs'
import './blind.mjs'
import './audio-assets.mjs'
import './ime.mjs'
import './stage-zero.mjs'
import './ear.mjs'
import './guide.mjs'
import './review.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=f=>readFileSync(f,'utf8')
import {compilePublishedSite} from '../lib/curriculum-publication.mjs'
const {scripts,html,packets,publication}=compilePublishedSite()
assert.equal(read('index.html'),html,'Rebuild index.html')
for(const [name,text] of Object.entries(packets)){
 const active=name==='stage-1.json'?publication.stage1:(publication.stage0?.[name.slice(0,-5)]??'stages/'+name)
 assert.equal(read(active),text,'Rebuild or stage exact bytes for '+active)
}
const fullSources=['course','guide','engine','retrieval','v2-ui','spiral-pilot','spiral-ext','ref-clinics','spiral-app','curriculum-practice','curriculum-app','blind','ime','stage-zero','app'].map(x=>read('src/'+x+'.js')).join('\n')
assert.ok(read('index.html').includes(scripts),'Rebuild index.html')
const env={assert}
runInNewContext(fullSources.slice(0,fullSources.indexOf('const $='))+`
// Stored routes, mistakes and review records use the original zero-based order.
assert.equal(course.length,116)
assert.deepEqual(course.slice(111,116).map(l=>l.word),['배','토끼','문이','나무가 바지를 봐요.','꽃이 커요.'])
for(let i=111;i<116;i++)for(let q=2;q<8;q++)assert.equal(question(i,q).format,'punctuation')
assert.deepEqual(course.slice(107,111).map(l=>l.word),['불','벌','문이','물이에요.'])
assert.equal(course.slice(107,111).map(l=>l.add).join(''),'')
for(const [i,cues] of [[107,'탈ː g b'],[108,'벌ː 검ː 줘ː요'],[109,'무니 국빱 궁물 가치 업ː써요 조ː아요 빋'],[110,'무리에요 다를 푸리']]){
 const text=course[i].steps.map(row=>row[2]).join(' ')
 for(const cue of cues.split(' '))assert.ok(text.includes('['+cue+']'),cue)
}
for(let q=2;q<8;q++){
 for(const i of [107,108,109])assert.equal(question(i,q).format,undefined)
 assert.equal(question(110,q).format,'punctuation')
}
assert.deepEqual(course.slice(102,107).map(l=>l.word),['띄어쓰기','김민수 씨','여자','봐요','같이'])
assert.equal(course.slice(102,107).map(l=>l.add).join(''),'')
for(const [i,models] of [[102,'띠어쓰기 띠여쓰기 싸를 할쑤'],[103,'씨 선생님'],
 [104,'여자 남녀 역싸 이ː력 이ː력써 노동 글ː로 내일 미ː래 비ː율'],[105,'봐ː요 와요 줘ː요 먹따 머거요'],
 [106,'가치 꼬치 꼬뒤 디그시 닥꼬기 업ː써요 노코 논는 조ː아요 궁물 실라 서울력 꼰닙 콘날 한ː국 한ː궁말 말ː']]){
 const text=course[i].steps.map(row=>row[2]).join(' ')
 for(const cue of models.split(' '))assert.ok(text.includes('['+cue+']'),cue)
}
for(const [step,left,right] of [[3,'녀뇨뉴니','여요유이'],[4,'랴려례료류리','야여예요유이'],[6,'라래로뢰루르','나내노뇌누느']]){
 const rows=studyMaps['initial-sound-law'][step].slice(2)
 assert.equal(rows.map(row=>row[1]).join(''),left)
 assert.equal(rows.map(row=>row[2]==='노동（看首格）'?'노':row[2]).join(''),right)
}
for(let q=2;q<8;q++){
 assert.equal(question(102,q).format,'spacing')
 assert.equal(question(103,q).format,q===4?'date':'punctuation')
 for(const n of [104,105,106])assert.equal(question(n,q).format,undefined)
}
const calendarLabel=question(103,4)
assert.equal(writingForms(calendarLabel).length,4)
for(const input of ['2월 5일','2 월 5일','2월 5 일','2 월 5 일'])
 assert.equal(writingError(calendarLabel,[...input].map(parts).join('')),'')
for(const input of ['2월5일','2월  5일','2월 6일','2월 5일.','2월  5 일'])
 assert.ok(writingError(calendarLabel,[...input].map(parts).join('')))
assert.deepEqual(course.slice(97,102).map(l=>l.word),['꽃잎','나뭇가지','숫자','의사','게'])
assert.equal(course.slice(97,102).map(l=>l.add).join(''),'')
for(const [i,models] of [[97,'꼰닙 한녀름 꼬치 서울력 물략 솜ː니불 생년필 시굥뉴 그묘일 모교일 여ː녜인 고양이 금늉 그뮹'],
 [98,'나무까지 나묻까지 초뿔 촏뿔 콘날 빈물 낸ː물 아랜니 깬닙 나문닙 찬닙 베갠닏 오시'],
 [99,'수ː짜 숟ː짜 개ː쑤 회쑤 훼쑤 횓쑤 휃쑤 고깐 곧깐 세ː빵 섿ː빵 초쩜 대ː까 최ː대깝 위빵 윋빵'],
 [100,'의사 히망 무니 주ː의 주ː이 에 의 이 우리의 우리에 민주주의 민주주이 의ː의 의ː이'],
 [101,'외ː투 웨ː투 눈ː 눈 그리고 그리구 먹꼬 먹꾸']]){
 const text=course[i].steps.map(row=>row[2]).join(' ')
 for(const cue of models.split(' '))assert.ok(text.includes('['+cue+']'),cue)
}
assert.ok(course[100].steps.some(([word])=>word==='민주주의의 의의'))
assert.deepEqual(studyMaps['saisiot-spelling'][7].slice(2).map(row=>row[1]).sort(),['곳간','셋방','숫자','찻간','툇간','횟수'].sort())
assert.deepEqual(course.slice(92,97).map(l=>l.word),['국물','종로','독립','신라','생산량'])
assert.equal(course.slice(92,97).map(l=>l.add).join(''),'')
for(const [i,models] of [[92,'궁물 멍는 단는 꼰만 밤물 엄ː는 감ː기 장년 항년 한궁말 암문 인몸 옌ː날 꼰망울 잠는'],
 [93,'종노 심니 정뉴장 대ː통녕 담ː녁 강능 항노 음녁 종ː뉴 장ː녜 침ː냑'],
 [94,'동닙 혐녁 뱅노 범뉼 음ː뇨수 궁닙 송녁 경녀 함니 섬니 망논'],
 [95,'실라 열락 설ː랄 철리 실래 일련 노리 물로리 월리 불리 질리 달림 별라라'],
 [96,'생산냥 열락 이붠뇨 결딴녁 횡단노 상견녜 동ː원녕 이ː원논 구근뉴 정신녁 생산녁 판단녁']]){
 const text=course[i].steps.map(row=>row[2]).join(' ')
 for(const cue of models.split(' '))assert.ok(text.includes('['+cue+']'),cue)
}
assert.ok(course[95].steps.some(([word])=>word==='일 년'))
assert.deepEqual(course.slice(88,92).map(l=>l.word),['국밥','신다','결심','갈 곳'])
assert.equal(course.slice(88,92).map(l=>l.add).join(''),'')
assert.deepEqual(course.slice(82,88).map(l=>l.word),['값','값이','넓다','닭','많다','닭 앞에'])
assert.deepEqual(course.slice(82,88).map(l=>l.add),['ㅄㄵㄳ','','ㄼㄽㄾ','ㄺㄻㄿ','ㄶㅀ',''])
assert.equal(spell('값이'),'ㄱㅏㅄㅇㅣ')
assert.equal(spell('닭 앞에'),'ㄷㅏㄺㅇㅏㅍㅇㅔ')
assert.equal(spell('많아요.'),'ㅁㅏㄶㅇㅏㅇㅛ')
const allFinals=studyMaps['double-coda-summary'][7].slice(2).flatMap(row=>row[1].split(' '))
assert.deepEqual(allFinals.sort(),[...finals.trim()].sort())
for(const [i,forms] of [[82,'갑 안따 업따 넉'],[83,'갑씨 넉씨 업써요 안자요'],[84,'널따 밥따 짤따 넙쩌카다 넙쭈카다 넙뚱글다'],[85,'삼 일꼬 일께 말꼬 닥꼬기 읍따'],[86,'만타 시러요 실레 뚤른'],[87,'다가페 가법따']]){
 for(const cue of forms.split(' '))assert.ok(course[i].steps.some(([,,body])=>body.includes('['+cue+']')),cue)
}
assert.deepEqual(course.slice(76,82).map(l=>l.word),['디귿이','같이','놓다','놓고','좋아요','놓는'])
assert.deepEqual(course.slice(65,69).map(l=>l.word),['빵이 커요.','나무가 커요.','시','빛이'])
assert.equal(course.slice(14,20).map(l=>l.word).join(' '),
 '마음이에요 왕 왕이에요 아니요 뭐예요? 우유예요?')
assert.equal(course.slice(15,20).map(l=>l.add).join(''),'ㅘㅝ')
assert.equal(course.slice(20,23).map(l=>l.word).join(' '),'야옹 고기 바구니')
assert.equal(course.slice(20,23).map(l=>l.add).join(''),'ㅑㄱㅂ')
assert.equal(course.slice(23,27).map(l=>l.word).join(' '),'여기 구두 모자 우산')
assert.equal(course.slice(23,27).map(l=>l.add).join(''),'ㅕㄷㅈㅅ')
assert.equal(course.slice(27,31).map(l=>l.word).join(' '),'차 보리차 물 주세요')
assert.equal(course.slice(27,31).map(l=>l.add).join('|'),'ㅊ|ㄹ||')
assert.equal(course.slice(31,35).map(l=>l.word).join(' '),'코코아 커피 토스트 홍차')
assert.equal(course.slice(31,35).map(l=>l.add).join(''),'ㅋㅍㅌㅎ')
assert.equal(course.slice(35,39).map(l=>l.word).join(' '),'배 키위 웨이퍼 참외')
assert.equal(course.slice(35,39).map(l=>l.add).join(''),'ㅐㅟㅞㅚ')
assert.equal([...vowels].filter(v=>!letters(38).includes(v)).join(''),'ㅒㅙㅢ')
assert.equal([...initials].filter(c=>!letters(38).includes(c)).join(''),'ㄲㄸㅃㅆㅉ')
for(const [j,c] of [...'ㅐㅟㅞㅚ'].entries()){
 assert.ok(!letters(34+j).includes(c)&&letters(35+j).includes(c))
}
assert.deepEqual(course.slice(39,43).map(l=>l.word),['얘기','돼지','의자','돼지의 의자'])
assert.deepEqual(course.slice(39,43).map(l=>l.add),['ㅒ','ㅙ','ㅢ',''])
for(const [j,c] of [...'ㅒㅙㅢ'].entries()){
 assert.ok(!letters(38+j).includes(c)&&letters(39+j).includes(c))
}
assert.equal([...vowels].filter(v=>letters(42).includes(v)).length,21)
assert.equal([...initials].filter(c=>!letters(42).includes(c)).join(''),'ㄲㄸㅃㅆㅉ')
assert.deepEqual(course.slice(43,47).map(l=>l.word),['토끼','딸기','빵','쌀'])
assert.equal(course.slice(43,47).map(l=>l.add).join(''),'ㄲㄸㅃㅆ')
assert.equal([...initials].filter(c=>!letters(46).includes(c)).join(''),'ㅉ')
// Introduce the last onset by changing only the left side of a fixed ㅣ.
assert.deepEqual(course.slice(47,50).map(l=>l.word),['찌개','치즈','지우개'])
assert.deepEqual(course.slice(47,50).map(l=>l.add),['ㅉ','',''])
assert.ok([...initials+vowels].every(c=>letters(47).includes(c)))
assert.ok(letters(25).includes('ㅈ')&&!letters(25).includes('ㅊ')&&letters(27).includes('ㅊ'))
assert.deepEqual(course[47].steps.slice(1,4).map(([w])=>parts(w)),['ㅈㅣ','ㅊㅣ','ㅉㅣ'])
assert.ok(course[47].steps[1][2].includes('松音'))
assert.ok(course[47].steps[2][2].includes('明显送出'))
assert.ok(course[47].steps[3][2].includes('起音稍紧'))
assert.ok(course[47].steps[4][2].includes('ㅆ'))
assert.ok(course[47].steps[6][2].includes('不写短横向左伸的 ㅔ'))
assert.ok(course[48].steps[5][2].includes('横线本身是元音'))
assert.ok(course[49].steps[6][2].includes('不等于'))
assert.deepEqual(course.slice(47,50).map(l=>spell(l.word)),['ㅉㅣㄱㅐ','ㅊㅣㅈㅡ','ㅈㅣㅇㅜㄱㅐ'])
assert.notEqual(spell('찌개'),spell('찌게'))
assert.notEqual(spell('찌개'),'ㅈㅈㅣㄱㅐ')
assert.notEqual(spell('지우개'),spell('지개'))
// Every version names the same three things; no name can be omitted. The
// learner must put them in a different order after the first correction.
for(const [q,order] of [[2,'ㅊㅉㅈ'],[6,'ㅉㅈㅊ']]){
 const words=question(49,q).answer.split(', ')
 assert.deepEqual([...words].sort(),course.slice(47,50).map(l=>l.word).sort())
 assert.equal(words.map(w=>parts(w[0])[0]).join(''),order)
}
assert.equal(spell(question(49,5).answer).length,24)
// One new final at a time, then change the onset and vowel, not the coda.
assert.deepEqual(course.slice(50,53).map(l=>l.word),['국','밥','떡'])
assert.equal(course.slice(50,53).map(l=>l.add).join(''),'')
for(const [i,partsList] of [[50,['ㄱㅜ','ㄱㅜㅇ','ㄱㅜㄱ']],[51,['ㅂㅏ','ㅂㅏㅁ','ㅂㅏㅂ']]]){
 assert.deepEqual(course[i].steps.slice(1,4).map(([w])=>parts(w)),partsList)
 assert.ok(course[i].steps[2][2].includes('哼'))
 assert.ok(course[i].steps[3][2].includes('停'))
 assert.ok(course[i].steps[4][2].includes('元音'))
}
assert.equal(spell('떡'),'ㄸㅓㄱ')
assert.equal(spell('떡').at(-1),spell('국').at(-1))
assert.notEqual(spell('밥').at(-1),spell('떡').at(-1))
for(const [n,write,fresh] of [[50,'ㄴㅗㄱ','ㄷㅜㄱ'],[51,'ㅇㅣㅂ','ㄱㅗㅂ'],[52,'ㄸㅓㅂ','ㄸㅣㅂ']]){
 assert.equal(spell(question(n,2).answer),write)
 assert.equal(spell(question(n,6).answer),fresh)
 for(const q of [2,4,6]){
  const {answer,prompt}=question(n,q)
  assert.equal(answer.length,1)
  assert.ok(prompt.includes('练习音'))
 }
 for(const q of [2,3,4,5,6,7]){
  const keys=spell(question(n,q).answer)
  assert.ok('ㄱㅂ'.includes(keys.at(-1)))
  assert.equal(writingUnits(question(n,q).answer).filter(w=>['ㄱ','ㅂ'].includes(parts(w)[2])).length,1)
 }
}
// Distinguish the alveolar stop from the two familiar alveolar codas,
// then hold the rest of the block fixed across all seven final sounds.
assert.deepEqual(course.slice(53,56).map(l=>l.word),['곧','디귿','옷'])
assert.equal(course.slice(53,56).map(l=>l.add).join(''),'')
assert.deepEqual(course[53].steps.slice(1,5).map(([w])=>parts(w)),['ㄱㅗ','ㄱㅗㄴ','ㄱㅗㄹ','ㄱㅗㄷ'])
assert.equal(spell('디귿'),'ㄷㅣㄱㅡㄷ')
assert.ok(course[54].steps[4][2].includes('特殊读法'))
assert.ok(course[54].steps[4][2].includes('只单独念名字'))
const seven=course[54].steps.slice(5).map(x=>x[2]).join('')
for(const end of 'ㄴㅁㅇㄹㄱㅂㄷ')assert.ok(seven.includes(joinBlock('ㄱ','ㅡ',end)))
assert.equal(spell('옷'),'ㅇㅗㅅ')
assert.notEqual(spell('옷'),spell('옫'))
assert.equal(parts('산')[0],parts('옷')[2])
assert.ok(course[55].steps[4][2].includes('[옫]'))
assert.ok(course[55].steps[4][2].includes('不是另一种'))
assert.ok(!course[55].steps.some(([w])=>w.includes('옫')))
for(const [i,fresh] of [[53,'ㄷ'],[54,'ㄷ'],[55,'ㅅ']]){
 for(const q of [2,4,6]){
  const task=question(i,q)
  assert.ok(task.prompt.includes('练习音'))
  assert.equal(task.answer.length,1)
  assert.equal(parts(task.answer)[2],fresh)
 }
}
for(const q of [2,3,4,5,6,7]){
 const {answer}=question(55,q)
 assert.equal(spell(answer).at(-1),'ㅅ')
 assert.ok(!answer.includes('옫')&&!answer.includes('['))
}
// Same isolated sound, three spellings. A pronunciation reminder is never
// a word card, a spoken prompt or an accepted spelling for these tasks.
const trio=['빗','빚','빛']
assert.deepEqual(course.slice(56,59).map(l=>l.word),trio)
assert.equal(course.slice(56,59).map(l=>l.add).join(''),'')
for (const [j,word] of trio.entries()){
 const i=56+j,l=course[i]
 assert.equal(parts(word),'ㅂㅣ'+'ㅅㅈㅊ'[j])
 assert.equal(guides[i].listen,word)
 assert.ok(l.steps.some(([w,,text])=>w===word&&text.includes('[빋]')))
 assert.ok(l.steps.some(([w,,text])=>w==='비'&&text.includes('练习音')))
 assert.ok(l.steps.every(([w,,text,gloss])=>!w.includes('빋')&&(w===word||gloss||text.includes('练习音'))))
 for(const q of [2,3,4,5,6,7]){
  const {prompt,answer}=question(i,q)
  assert.ok(!/[가-힣]/.test(prompt)||prompt.includes('练习音'))
  assert.ok(!answer.includes('빋')&&!answer.includes('['))
  if(prompt.includes('练习音')){
   assert.equal(answer.length,1)
   assert.equal(parts(answer)[2],parts(word)[2])
  }else {
   assert.ok(answer.includes(word))
   assert.ok(!/[가-힣]/.test(prompt))
  }
 }
}
assert.ok(question(57,0).answer.includes('不能'))
assert.ok(question(58,0).answer.includes('不行'))
assert.ok(course[58].steps.at(-1)[2].includes('不能判定写法'))
assert.equal(new Set(writingUnits(question(58,7).answer)).size,3)
assert.ok(trio.every(w=>question(58,7).answer.includes(w)))
// Keep the ㅌ introduced in toast as an onset separate from the final ㅌ.
// [받] is only the isolated reading cue, never a label or an accepted answer.
const field=course[59]
assert.equal(field.word,'밭')
assert.equal(field.add,'')
assert.equal(parts(field.word),'ㅂㅏㅌ')
assert.equal(parts('밥').slice(0,2),parts(field.word).slice(0,2))
assert.notEqual(parts('빛')[1],parts(field.word)[1])
assert.equal(guides[59].listen,field.word)
assert.deepEqual(field.steps.map(([word])=>word),['밭','밥','바','토','밭','밭','빛','밭'])
assert.ok(field.steps.every(([word,,body,meaning])=>word===field.word||meaning||body.includes('练习音')))
assert.ok(field.steps[3][2].includes('放开送气'))
assert.ok(field.steps[4][2].includes('挡住就停'))
assert.ok(field.steps[5][2].includes('[받]'))
assert.ok(field.steps[6][2].includes('整个词不同音'))
assert.ok(field.steps[7][2].includes('不往后接句尾'))
// The last worked step teaches one sign, not the exact two-label route
// that the learner will independently reconstruct in the writing task.
assert.match(field.steps[7][2],/光看上半格，还不能确定.*开头和元音都一样/)
assert.match(field.steps[7][2],/吐司开头的 ㅌ，还是跟米饭左边一样的 ㅂ/)
assert.match(field.steps[7][2],/跟读这张菜地牌.*用舌尖抵住上牙龈/)
assert.doesNotMatch(field.steps[7][2],/先走到菜地|倒过来走|按发现顺序/)
assert.equal(question(59,2).answer,'밥, 밭')
for(let q=2;q<8;q++){
 const {prompt,answer}=question(59,q)
 assert.ok(!/[가-힣]/.test(prompt)&&!answer.includes('받'))
 if(q===4){
  assert.ok(prompt.includes('练习音'))
  assert.equal(parts(answer),'ㅂㅣㅌ')
 }else assert.ok(answer.includes('밭'))
}
// The letter-name cue and the direction cue explain only the sound at a pause.
for(const [i,name,spoken,art,drill] of [
 [60,'키읔','키윽',['키읔','키위','키','으','읔','키읔','국','키읔'],'ㅇㅗㅋ'],
 [61,'앞','압',['앞','아','밥','피','앞','앞','밭','앞'],'ㅇㅗㅍ'],
 [62,'밖','박',['밖','앞','바','끼','밖','밖','국','밖'],'ㅂㅣㄲ'],
 [63,'빘','빋',['빘','빗','비','쌀','빘','빘','밖','빗'],'ㅇㅗㅆ']
]){
 const l=course[i]
 assert.equal(l.word,name)
 assert.equal(l.add,'')
 assert.equal(guides[i].listen,name)
 assert.deepEqual(l.steps.map(([word])=>word),art)
 assert.ok(l.steps.every(([word,,body,meaning])=>word===name||meaning||body.includes('练习音')))
 assert.ok(l.steps[5][2].includes('['+spoken+']'))
 assert.equal(spell(name).slice(0,-1),spell(spoken).slice(0,-1))
 assert.notEqual(spell(name).at(-1),spell(spoken).at(-1))
 for(let q=2;q<8;q++){
  const {prompt,answer}=question(i,q)
  assert.ok(!/[가-힣]/.test(prompt)&&!answer.includes(spoken))
  if(q===4){
   assert.ok(prompt.includes('练习音'))
   assert.equal(parts(answer),drill)
  }else assert.ok(answer.includes(name))
 }
}
assert.equal(spell('키읔'),'ㅋㅣㅇㅡㅋ')
assert.equal(spell('앞'),'ㅇㅏㅍ')
assert.equal(parts('윽')[2],parts('국')[2])
assert.equal(parts('압').slice(1),parts('밥').slice(1))
assert.ok(course[60].steps[2][2].includes('放开时明显送气'))
assert.ok(course[60].steps[4][2].includes('舌头后部抬起'))
assert.ok(course[60].steps[7][2].includes('助词时有特殊读法'))
assert.ok(course[61].steps[3][2].includes('送气去接'))
assert.ok(course[61].steps[4][2].includes('双唇合上就停'))
assert.ok(course[61].steps[7][2].includes('图的左边'))
// A doubled final takes one key. A letter used to begin an existing word
// is not a second onset when written below a vowel.
assert.equal(spell('밖'),'ㅂㅏㄲ')
assert.equal(spell('빘'),'ㅂㅣㅆ')
assert.equal(parts('끼')[0],parts('밖')[2])
assert.equal(parts('쌀')[0],parts('빘')[2])
assert.equal(parts('빗').slice(0,-1),parts('빘').slice(0,-1))
assert.notEqual(parts('빗')[2],parts('빘')[2])
assert.ok(course[62].steps[1][2].includes('界线'))
assert.ok(course[62].steps[4][2].includes('再点一次 ㄲ'))
assert.ok(course[62].steps[4][2].includes('舌头后部'))
assert.ok(course[63].meaning.includes('练习音'))
assert.ok(course[63].steps[3][2].includes('留一条缝'))
assert.ok(course[63].steps[4][2].includes('舌尖抵住上牙龈'))
assert.ok(course[63].steps[5][2].includes('只听声音分不出来'))
assert.ok(course[63].steps[7][2].includes('只退掉最后一个键'))
for(let q=2;q<8;q++)assert.ok(question(63,q).prompt.includes('练习音'))
for(const [i,wrong] of [[62,'ㄱㄱ'],[63,'ㅅㅅ']]){
 const expected=spell(question(i,2).answer)
 assert.ok(!expected.includes(wrong))
 assert.equal(expected.at(-1),parts(course[i].word)[2])
}
// 히읗 is the spelling, [히읃] a cue for the name alone. Do not teach
// letter-name endings or open productive ㅎ codas in the general lab.
const hName=course[64]
assert.equal(hName.word,'히읗')
assert.equal(hName.add,'')
assert.equal(guides[64].listen,'히읗')
assert.equal(spell('히읗'),'ㅎㅣㅇㅡㅎ')
assert.equal(spell('히읃'),'ㅎㅣㅇㅡㄷ')
assert.deepEqual(hName.steps.map(([w])=>w),['히읗','홍차','히','으','히읗','히읗','디귿','키읔','히읗'])
assert.ok(hName.steps.every(([w,,body,meaning])=>w===hName.word||meaning||body.includes('练习音')))
assert.ok(hName.steps[3][2].includes('不哼鼻音'))
assert.ok(hName.steps[4][2].includes('第一下和最后一下按同一个键'))
assert.ok(hName.steps[5][2].includes('写法是 히읗')&&hName.steps[5][2].includes('读作 [히읃]'))
assert.ok(hName.steps[5][2].includes('舌尖抵住上牙龈'))
assert.ok(hName.steps[8][2].includes('点对字母只能核对写法'))
for(let q=2;q<8;q++){
 const {prompt,answer}=question(64,q)
 assert.ok(!/[가-힣]/.test(prompt))
 assert.ok(answer.split(', ').includes('히읗')&&!answer.includes('읃'))
}
for(const [j,c] of [...'ㄲㄸㅃㅆ'].entries()){
 const i=43+j,plain='ㄱㄷㅂㅅ'[j],word=course[i].word
 assert.ok(!letters(i-1).includes(c)&&letters(i).includes(c))
 assert.equal(spell(word),['ㅌㅗㄲㅣ','ㄸㅏㄹㄱㅣ','ㅃㅏㅇ','ㅆㅏㄹ'][j])
 assert.ok(spell(word).includes(c)&&!spell(word).includes(plain+plain))
 assert.ok(course[i].steps.some(([block,,body])=>block===['끼','따','빠','싸'][j]&&body.includes('练习音')))
}
assert.equal(spell('빵이에요.'),'ㅃㅏㅇㅇㅣㅇㅔㅇㅛ')
assert.deepEqual([...'빵이에요'].map(s=>[parts(s).startsWith('ㅇ'),parts(s).endsWith('ㅇ')]),[
 [false,true],[true,false],[true,false],[true,false]])
assert.ok(guides[45].explain.includes('四个圆圈'))
assert.equal(spell('쌀이에요.'),'ㅆㅏㄹㅇㅣㅇㅔㅇㅛ')
assert.notEqual(spell('쌀이에요.'),spell('싸리에요.'))
assert.equal(spell('빵이에요? 아니요, 쌀이에요.').length,24)
for(const [i,w,sound] of [[44,'딸기','딸ː기'],[45,'빵이에요.','빵이에요'],[46,'쌀이에요.','싸리에요']]){
 assert.ok(course[i].steps.some(([word,,body])=>word===w&&body.includes('['+sound+']')))
 assert.ok(course[i].steps.every(([word])=>!word.includes('ː')&&!word.includes('싸리')))
}
assert.equal(spell('얘기'),'ㅇㅒㄱㅣ')
assert.notEqual(spell('얘기'),spell('예기'))
assert.equal(spell('돼지'),'ㄷㅙㅈㅣ')
assert.notEqual(spell('돼지'),spell('되지'))
assert.notEqual(spell('돼지'),spell('뒈지'))
assert.equal(spell('의자'),'ㅇㅢㅈㅏ')
assert.notEqual(spell('의자'),spell('이자'))
assert.notEqual(spell('희'),spell('히'))
assert.equal(spell('돼지의 의자'),'ㄷㅙㅈㅣㅇㅢㅇㅢㅈㅏ')
assert.notEqual(spell('돼지의 의자'),spell('돼지에 의자'))
for(const [i,w,sound] of [[39,'얘기','얘ː기'],[40,'돼지','돼ː지'],[41,'의자','의자'],[41,'희','히'],[42,'돼지의 의자','에']]){
 assert.ok(course[i].steps.some(([word,,body])=>word===w&&body.includes('['+sound+']')))
 assert.ok(course[i].steps.every(([word])=>!word.includes('ː')&&!word.includes('[')&&!word.includes(']')))
}
assert.equal(course[42].checks[0][1],'돼지의 의자')
// The letter-only keyboard can't grade spacing. The choice task must do so.
assert.ok(course[42].checks[0].slice(3).some(s=>s!=='돼지의 의자'&&spell(s)===spell('돼지의 의자')))
assert.equal(spell('배'),'ㅂㅐ')
assert.notEqual(spell('배'),spell('베'))
assert.equal(spell('키위'),'ㅋㅣㅇㅟ')
assert.notEqual(spell('키위'),spell('키우이'))
assert.equal(spell('웨이퍼'),'ㅇㅞㅇㅣㅍㅓ')
assert.equal(spell('참외'),'ㅊㅏㅁㅇㅚ')
for(const reading of ['차뫼','차뭬']){
 assert.notEqual(spell('참외'),spell(reading))
 assert.ok(course[38].steps.some(([word,,body])=>word==='참외'&&body.includes('['+reading+']')))
 assert.ok(course[38].steps.every(([word])=>!word.includes(reading)))
}
assert.equal([...letters(34)].filter(c=>'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'.includes(c)).length,14)
for(const [n,c] of [...'ㅋㅍㅌㅎ'].entries()){
 assert.ok(!letters(30+n).includes(c)&&letters(31+n).includes(c))
}
assert.equal(spell('코코아'),'ㅋㅗㅋㅗㅇㅏ')
assert.equal(spell('커피'),'ㅋㅓㅍㅣ')
assert.equal(spell('토스트'),'ㅌㅗㅅㅡㅌㅡ')
assert.equal(spell('홍차'),'ㅎㅗㅇㅊㅏ')
assert.equal(spell('코코아 주세요. 토스트 주세요.').length,24)
assert.equal(spell('커피예요? 아니요, 홍차예요.'),'ㅋㅓㅍㅣㅇㅖㅇㅛㅇㅏㄴㅣㅇㅛㅎㅗㅇㅊㅏㅇㅖㅇㅛ')
assert.ok(!letters(26).includes('ㅊ')&&!letters(27).includes('ㄹ'))
assert.equal(spell('차'),'ㅊㅏ')
assert.equal(spell('보리차'),'ㅂㅗㄹㅣㅊㅏ')
assert.equal(spell('물'),'ㅁㅜㄹ')
assert.equal(spell('물이에요.'),'ㅁㅜㄹㅇㅣㅇㅔㅇㅛ')
assert.notEqual(spell('물이에요.'),spell('무리에요.'))
assert.ok(course[29].steps.some(([word,,body])=>word==='물이에요.'&&body.includes('[무리에요]')))
assert.ok(course[29].steps.every(([word])=>!word.includes('무리')))
assert.equal(spell('주세요.'),'ㅈㅜㅅㅔㅇㅛ')
// Keep the field's underlying spelling stable across all three readings.
assert.deepEqual(course.slice(72,76).map(l=>l.word),['밭을 봐요.','밭이 커요.','아래','밭 아래'])
for(const [i,w,cue] of [[72,'밭을','바틀'],[73,'밭이','바치'],[75,'밭 아래','바다래']]){
 assert.ok(course[i].steps.some(([word,,body])=>word===w&&body.includes('['+cue+']')))
 assert.notEqual(spell(w),spell(cue))
 assert.ok(course[i].steps.every(([word])=>!word.includes(cue)))
 for(let q=2;q<=7;q++)assert.ok(question(i,q).answer.includes(w))
}
assert.ok(course[74].checks[0].slice(3).some(s=>s!=='나무 아래'&&spell(s)===spell('나무 아래')))
for(const l of course.slice(72,76)){
 assert.ok(l.steps.every(([word,,text,gloss])=>word===l.word||gloss||text.includes('练习音')))
 assert.ok(!l.add)
}
// Fully specified answers include spacing, punctuation, word order and speaker turns.
const counterAnswers=new Map([
 ['ime-layout-basics',['배, 치즈','커피, 차','차, 배','홍차, 치즈','배, 홍차','치즈, 커피']],
 ['ime-shift-and-diphthongs',['토끼, 웨이퍼','얘기, 돼지','의자, 토끼','돼지, 딸기','얘기, 웨이퍼','의자, 찌개']],
 ['ime-double-codas-backspace',['옷이 없어요.','닭이 좋아요.','문이 없어요.','옷이 좋아요.','닭이 없어요.','문이 좋아요.']],
 ['ime-sentence-speed',['아이가 토끼를 봐요.','우산 아래를 봐요?','토끼의 바지가 많아요.','돼지가 빵을 봐요?','의사가 토끼를 봐요.','아이의 모자가 없어요?']],
 ['stage0-capstone',['아이가 쌀을 봐요.','토끼가 나비를 봐요.','나비가 와요.','고양이가 바지를 봐요.','아이가 배를 봐요?','빵이 의자 아래예요.']],
 ['blind-listen-triads',['뿔, 달','풀, 딸','탈, 불','키, 찌다','짜다, 배다','패다, 끼']],
 ['blind-listen-vowels',['곰, 들','글, 볼','검, 둘','굴, 벌','왕, 줘요','원, 와요']],
 ['blind-listen-codas-changes',['없어요, 국밥','문이, 같이','좋아요, 국물','국밥, 문이','같이, 없어요','국물, 문이']],
 ['intonation-dictation',['달이 커요.','풀이에요?','뿔이 커요?','차가 좋아요.','굴을 봐요.','글을 봐요.']],
 ['spacing-fundamentals',['아이가 구두를 봐요.','고양이가 쌀을 봐요.','의사의 우산','문 아래','의사가 나비를 봐요.','아이의 우산']],
 ['spacing-punctuation',['김하나 씨, 의사예요?','이수미 선생님','2월 5일','김민수 씨, 의자예요?','이하나 씨, 이거 커피예요?','김나리 씨, 이거 우유예요?']],
 ['initial-sound-law',['여자, 미래','남녀, 내일','역사, 근로','노동, 이력','남녀, 근로','내일, 역사']],
 ['vowel-contraction-preview',['여기 와요.','커피를 줘요.','우유를 마셔요.','모자를 써요.','아이가 가요.','나비가 커요.']],
 ['orthography-sound-gap',['국물, 같이','닭고기, 꽃잎','좋아요, 없어요','서울역, 신라','꽃잎, 좋아요','같이, 닭고기']],
 ['n-insertion',['색연필','솜이불','금요일','물약','식용유','목요일']],
 ['saisiot-sound',['나뭇잎','빗물','촛불','아랫니','냇물','찻잎']],
 ['saisiot-spelling',['최댓값','개수','초점','인사말','윗방','대가']],
 ['ui-four-ways',['의사의 의자','나의 모자','무늬가 커요.','우리의 희망','의사의 구두','희망의 빛']],
 ['modern-spoken-vowels',['게가 커요.','개를 봐요.','베개가 커요.','이거 외투예요?','돼지가 커요.','웨이퍼를 봐요.']],
 ['nasalize-basic',['한국말','학년','앞문','옛날','잡는','꽃망울']],
 ['nasalize-r',['강릉','항로','음력','장례','종류','침략']],
 ['nasalize-double',['국립','합리','막론','섭리','격려','속력']],
 ['liquidize-lr',['물놀이','원리','달님','분리','진리','별나라']],
 ['liquidize-exceptions',['동원령','이원론','구근류','정신력','생산력','판단력']],
 ['tensify-stops',['책상','국수','접시','약속','택배','식사']],
 ['tensify-stem-nm',['앉고','감고','안고','넓고','핥고','여덟도']],
 ['tensify-sino-l',['갈증','결석','물질','일지','결단, 발표','일반, 결정']],
 ['tensify-adnominal-clinic',['갈게요.','할 것','먹을 곳','먹을게요.','만들게요.','먹을수록']],
 ['double-coda-left-1',['없다, 값','넋, 앉다','앉다, 없다','값, 넋','앉다, 값','없다, 넋']],
 ['double-coda-link',['아이가 앉아요.','빵이 없어요.','값을 봐요.','커피가 없어요.','토끼가 앉아요.','우산이 없어요.']],
 ['double-coda-left-2',['바지가 짧아요.','여덟, 밟다','밭이 넓어요.','핥다, 밟아','짧다, 외곬','의자가 넓어요.']],
 ['double-coda-right',['아이가 읽어요.','맑고, 읽고','닭이 커요.','삶이, 읊다','읽고, 닭고기','물이 맑아요.']],
 ['double-coda-h',['빵이 많아요.','커피가 싫어요.','많소, 싫네','잃다, 않다','토끼가 많아요.','우유가 싫어요.']],
 ['double-coda-summary',['토끼가 닭 앞에 앉아요.','값이, 값없다','닭이 나무 앞에 앉아요.','닭 앞, 닭고기','고양이가 닭 앞에 앉아요.','닭이 많아요.']],
 ['letter-name-link',['키읔이 커요.','히읗을 봐요.','빛이, 치읓이','디귿에, 피읖을','티읕이 커요.','지읒을, 키읔에']],
 ['palatalization-jeoleum-ext',['같이 봐요.','꽃 아래, 꽃 위','굳이, 굳히다','잔디, 겉옷','멋있다, 맛있다','같이, 꽃을']],
 ['stem-ending-intro',['보다, 놓다','크다, 보다','놓다, 봐요','봐요, 놓다, 크다','커요, 놓다','봐요, 크다']],
 ['h-aspiration',['좋고','좋지.','놓고, 좋다','축하, 놓다','놓지, 좋다','놓다, 놓고']],
 ['h-elision',['토스트를, 넣어요','빵이 좋아요.','토스트를, 놓아요','놓아, 넣어','딸기를, 넣어요','놓아, 좋아요']],
 ['h-before-s-n',['닿네.','좋소, 좋네','놓는, 놓소','놓고, 놓네','닿소, 좋소','놓아, 놓는']],
 ['counter-request',['뭐예요? 물이에요. 차 주세요.','우유 주세요.','이거 주세요.','아니요, 보리차 주세요.',
  '뭐예요? 차예요. 물 주세요.','우유예요? 아니요, 차 주세요.']],
 ['k-aspirated',['코코아 주세요.','코코아','이거 코코아예요?','아니요, 코코아예요.',
  '뭐예요? 코코아예요.','예, 코코아예요.']],
 ['p-aspirated',['아니요, 커피 주세요.','커피','커피 주세요.','이거 커피예요?',
  '뭐예요? 커피예요.','예, 커피예요.']],
 ['t-aspirated',['코코아 주세요. 토스트 주세요.','토스트','이거 토스트예요?','아니요, 토스트 주세요.',
  '뭐예요? 토스트예요.','토스트 주세요. 우유 주세요.']],
 ['h-start',['커피예요? 아니요, 홍차예요.','홍차','홍차 주세요.','이거 뭐예요? 홍차예요.',
  '홍차예요? 아니요, 커피예요.','토스트 주세요. 홍차 주세요.']],
 ['ae-pear',['배 주세요.','바나나, 배','이거 배예요?','아니요, 배예요.',
  '뭐예요? 배예요.','배예요? 아니요, 오이예요.']],
 ['wi-kiwi',['아니요, 키위예요.','키위, 배','키위 주세요.','이거 키위예요?',
  '뭐예요? 키위예요.','예, 키위예요.']],
 ['we-wafer',['뭐예요? 웨이퍼예요.','웨이퍼, 키위','아니요, 웨이퍼 주세요.','웨이퍼 주세요. 차 주세요.',
  '이거 웨이퍼예요?','아니요, 웨이퍼예요.']],
 ['oe-melon',['배예요? 아니요, 참외예요.','참외, 배','참외 주세요.','이거 뭐예요? 참외예요.',
  '참외예요? 아니요, 키위예요.','키위 주세요. 참외 주세요.']],
 ['yae-story',['고양이 얘기','구두 이야기','바나나 얘기','모자 얘기예요.','우유 이야기','바구니 얘기예요.']],
 ['wae-pig',['아니요, 돼지예요.','돼지, 고양이','이거 돼지예요?','돼지 얘기예요.','뭐예요? 돼지예요.','예, 돼지예요.']],
 ['ui-chair',['이거 뭐예요? 의자예요.','의자, 모자','이거 의자예요?','아니요, 의자예요.','의자 주세요.','의자 얘기예요.']],
 ['ui-owner',['고양이의 의자','돼지의 모자','고양이의 바구니예요.','이거 돼지의 의자예요?','고양이의 우산이에요.','돼지의 구두예요?']],
 ['kk-rabbit',['아니요, 토끼예요.','토끼, 돼지','토끼 얘기','토끼의 모자','뭐예요? 토끼예요.','토끼의 의자예요.']],
 ['tt-berry',['딸기 주세요.','키위, 딸기','이거 딸기예요?','아니요, 딸기예요.','뭐예요? 딸기예요.','토끼의 딸기']],
 ['pp-bread',['이거 뭐예요? 빵이에요.','딸기, 빵','빵 주세요.','딸기 주세요. 빵 주세요.','아니요, 빵이에요.','토끼의 빵이에요.']],
 ['ss-rice',['빵이에요? 아니요, 쌀이에요.','쌀, 빵','쌀 주세요.','뭐예요? 쌀이에요.','이거 쌀이에요?','빵 주세요. 쌀 주세요.']],
 ['jj-stew',['찌개 주세요.','차, 찌개','이거 찌개예요?','아니요, 찌개예요.','뭐예요? 찌개예요.','토끼의 찌개']],
 ['ch-cheese',['이거 뭐예요? 치즈예요.','치즈, 차','치즈 주세요.','찌개예요? 아니요, 치즈예요.','예, 치즈예요.','치즈 주세요. 물 주세요.']],
 ['j-eraser',['치즈, 찌개, 지우개','지우개 주세요.','이거 지우개예요?','지우개예요? 아니요, 치즈예요.','찌개, 지우개, 치즈','토끼의 지우개예요.']],
 ['k-end',['녹','찌개, 국','곡','토끼의 국','둑','차, 국']],
 ['p-end',['입','쌀, 밥','납','돼지의 밥','곱','빵, 밥']],
 ['rice-cake',['떱','쌀, 떡','벅','토끼의 떡','띱','치즈, 떡']],
 ['t-end',['넏','차, 곧','얻','볻','맏','고기, 곧']],
 ['d-name',['딛','구두, 디귿','갇','딩','둗','딸기, 디귿']],
 ['s-as-t',['웃','우산, 옷','잇','토끼의 옷','돗','쌀, 옷']],
 ['comb',['모자, 빗','구두, 빗','벗','토끼의 빗','딧','우산, 빗']],
 ['debt',['빗, 빚','빵, 빚','벚','돼지의 빚','딪','치즈, 빚']],
 ['light',['빚, 빛','빛, 빗','닻','의자, 빛','빛, 빚','빚, 빗, 빛']],
 ['field',['밥, 밭','밭, 빛','빝','토끼의 밭','딸기, 밭','빛, 밭, 밥']],
 ['kh-name',['키위, 키읔','국, 키읔','옼','디귿, 키읔','코코아, 키읔','키읔, 디귿, 국']],
 ['front',['밥, 앞','앞, 밭','옾','키읔, 앞','커피, 앞','앞, 밥, 밭']],
 ['outside',['앞, 밖','밖, 밭','빆','키읔, 밖','토끼, 밖','밖, 국']],
 ['ss-drill',['빗, 빘','빘, 빛','옸','밖, 빘','쌀, 빘','빚, 빘, 빗']],
 ['h-name',['홍차, 히읗','디귿, 히읗','히읗, 키읔','히읗, 차','히읗, 키위','코코아, 히읗']],
 ['subject-i',['문이 커요.','우산이 커요.','양이 커요.','멍이 커요.','몸이 커요.','우엉이 커요.']],
 ['subject-ga',['모자가 커요.','고양이가 커요.','바구니가 커요.','딸기가 커요.','토끼가 커요.','의자가 커요.']],
 ['si-link',['옷이 커요.','빗이 커요.','옷이, 빗이','빗이, 옷','옷, 빗이','옷이, 빵이']],
 ['link-trio',['빚이, 빛이','빛이, 빗이','빗이, 빚이','빚이, 빛','빛이, 빚이','빚이, 빗이']],
 ['watch',['아이가 봐요.','양이 봐요.','고양이가 봐요.','돼지가 봐요.','왕이 봐요.','나비가 봐요.']],
 ['object-reul',['고양이를 봐요.','모자를 봐요.','아이가 나비를 봐요.','토끼가 돼지를 봐요.','딸기를 봐요.','돼지가 의자를 봐요.']],
 ['field-object',['토끼가 밭을 봐요.','양이 밭을 봐요.','밭을, 문을','아이가 밭을 봐요.','고양이가 밭을 봐요.','우산을, 밭을']],
 ['field-subject',['돼지의 밭이 커요.','밭이, 밭을','문이, 밭이','토끼의 밭이 커요.','빗이, 밭이','밭이, 고양이']],
 ['below',['의자 아래를 봐요.','나무 아래예요.','바구니 아래','아이가 아래를 봐요.','모자 아래예요.','돼지가 나무 아래를 봐요.']],
 ['field-below',['아이가 밭 아래를 봐요.','밭 아래예요.','나무 아래, 밭 아래','밭 아래를, 밭을','돼지가 밭 아래를 봐요.','밭 아래, 밭이']],
 ['object-eul',['문을 봐요.','우산을 봐요.','돼지가 양을 봐요.','양이 돼지를 봐요.','멍을 봐요.','우엉을 봐요.']]
])
for(const [id,answers] of counterAnswers){
 const i=course.findIndex(l=>l.lessonId===id)
 assert.ok(i>=0)
 for(const [k,expected] of answers.entries())assert.equal(question(i,k+2).answer,expected)
}
assert.equal(spell('뭐예요? 물이에요. 차 주세요.'),'ㅁㅝㅇㅖㅇㅛㅁㅜㄹㅇㅣㅇㅔㅇㅛㅊㅏㅈㅜㅅㅔㅇㅛ')
assert.ok(course[30].steps.some(([word])=>word==='물 주세요.'))
assert.ok(course[30].steps.some(([word])=>word==='보리차 주세요.'))
assert.equal(spell('여기'),'ㅇㅕㄱㅣ')
assert.equal(spell('이거'),'ㅇㅣㄱㅓ')
assert.equal(spell('어디'),'ㅇㅓㄷㅣ')
assert.equal(spell('모자'),'ㅁㅗㅈㅏ')
assert.equal(spell('바지'),'ㅂㅏㅈㅣ')
assert.equal(spell('우산'),'ㅇㅜㅅㅏㄴ')
assert.ok(course[26].steps.some(([word,,body])=>word==='우산'&&body.includes('[우ː산]')))
assert.ok(course[26].steps.some(([word,,body])=>word==='우산이에요.'&&body.includes('[우ː사니에요]')))
assert.ok(course[26].steps.every(([word])=>!word.includes('ː')&&!word.includes('우사니')))
assert.ok(!letters(22).includes('ㅕ'))
assert.equal(spell('양'),'ㅇㅑㅇ')
assert.equal(spell('고양이'),'ㄱㅗㅇㅑㅇㅇㅣ')
assert.equal(spell('바구니'),'ㅂㅏㄱㅜㄴㅣ')
for(const [j,answer] of ['양이에요.','고양이예요.','뭐예요? 바구니예요.',
 '이거 바구니예요.','어디예요? 여기예요.','아니요, 모자예요.','이거 뭐예요? 우산이에요.',
 '아니요, 차예요.','이거 보리차예요.','이거 물이에요?','뭐예요? 물이에요. 차 주세요.',
 '코코아 주세요.','아니요, 커피 주세요.','코코아 주세요. 토스트 주세요.','커피예요? 아니요, 홍차예요.',
 '배 주세요.','아니요, 키위예요.','뭐예요? 웨이퍼예요.','배예요? 아니요, 참외예요.',
 '고양이 얘기','아니요, 돼지예요.','이거 뭐예요? 의자예요.','고양이의 의자',
 '아니요, 토끼예요.','딸기 주세요.','이거 뭐예요? 빵이에요.','빵이에요? 아니요, 쌀이에요.',
 '찌개 주세요.','이거 뭐예요? 치즈예요.','치즈, 찌개, 지우개',
 '녹','입','떱'].entries()){
 const i=20+j,l=course[i],item=question(i,2)
 const {revisit,write,...before}=l
 assert.equal(item.answer,answer)
 assert.equal(new Set([write,...revisit].map(x=>spell(x[1]))).size,4)
 const shown=[course.slice(0,i),guides.slice(0,i),before,item.prompt,item.hint]
 assert.ok(!spell(JSON.stringify(shown)).includes(spell(answer)),answer+' shown before production')
 const drill=['야','고','기','마','바','구','어','여','두','모','자','사','산','보','리','무','주','세','요',
  '코','커','비','피','도','토','스','트','오','호','홍','에','애','바','키','우','위','웨','이','퍼','참','외','얘','와','왜','돼','지','으','의','희','끼','다','타','따','딸','파','빠','싸','치','찌','개','즈','궁','막','밤','맙','떠','덥']
 for(const [word,,body,gloss] of l.steps){
  if(drill.includes(word))assert.ok(!gloss&&body.includes('练习音'),word+' missing drill description in '+(i+1))
  else assert.ok(word===l.word||gloss,'No meaning for '+word)
 }
}
assert.ok(course[0].steps[3][2].includes('退格'))
assert.ok(!course[0].steps.some(step=>step[2].includes('이아')))
assert.ok(!course[13].steps.some(([word])=>word==='무니에요'))
assert.equal(spell('뫙'),'ㅁㅘㅇ')
assert.equal(spell('뭐예요?'),'ㅁㅝㅇㅖㅇㅛ')
assert.notEqual(spell('아니요'),spell('아니에요'))
assert.notEqual(spell('아니에요'),spell('아니예요'))
assert.notEqual(spell('멍이에요'),spell('머이에요'))
assert.equal(spell('아니요, 요요예요.'),'ㅇㅏㄴㅣㅇㅛㅇㅛㅇㅛㅇㅖㅇㅛ')
assert.notEqual(spell('아니요, 요예요.'),spell('아니요, 요요예요.'))
for(const [j,answer] of ['뫙','멍이에요','아니요, 나무예요.','뭐예요? 나무예요.','아니요, 요요예요.'].entries()){
 const lesson=course[j+15],item=question(j+15,2)
 assert.equal(item.answer,answer)
 assert.ok(!JSON.stringify([lesson.steps,lesson.checks,lesson.compare,item.prompt]).includes(answer))
 assert.equal(new Set(lesson.revisit.map(x=>spell(x[1]))).size,3)
 if(answer.includes(' ')){
  assert.ok(item.why.includes('完整写法：'+answer))
  assert.ok(!/[.,?] →/.test(item.why))
 }
}
assert.equal(course.slice(0,14).map(l=>l.word).join(' '),
 '아이 오이 나 나무 어머니 으 우유 요요 문 마음 응 예 우유예요 문이에요')
const bridge=course[14],transfer=question(14,2)
assert.equal(bridge.add,'')
assert.equal(transfer.answer,'몸이에요')
assert.notEqual(spell(transfer.answer),spell('모미에요'))
assert.ok(!JSON.stringify([course.slice(0,14),bridge.title,bridge.goal,bridge.meaning,
 bridge.word,bridge.ja,bridge.steps,bridge.compare,bridge.checks,transfer.prompt]).includes(transfer.answer))
const notes=bridge.steps.map(step=>step[2]).join(' ')
for(const sample of ['예, 우유예요.', '마음이에요','[마으미에요]', '우엉이에요','[우엉이에요]', '몸'])
 assert.ok(notes.includes(sample),sample)
assert.ok(bridge.steps.every(([word])=>/^[가-힣]+$/.test(word)&&word!=='마으미에요'))
assert.equal(new Set(bridge.revisit.map(x=>x[1])).size,3)
const oldDue=new Date(2026,0,5).getTime()
// Migrate every v1 resume position through the current last lesson. Neither
// reaching the old course end nor having several errors should clear progress.
for(let n=0;n<=course.length;n++){
 const records=Array.from({length:n},(_,j)=>({round:j%4,due:j%4===3?0:oldDue}))
 const mistakes=records.flatMap((_,i)=>[0,1,2,3,4,5].map(q=>i+':'+q))
 const last=n===course.length?0:course[n].steps.length+3
 for(let step=0;step<=last;step++){
  const saved=restore(JSON.stringify({records,mistakes,step}))
  assert.deepEqual(saved.records.map(({round,due})=>({round,due})),records)
  assert.deepEqual(saved.mistakes,mistakes)
  assert.equal(saved.step,step)
 }
}
const old={records:Array.from({length:14},()=>({round:1,due:oldDue})),mistakes:['13:2'],step:0}
const advanced=restore(JSON.stringify(old))
assert.deepEqual(advanced.records.map(({round,due})=>({round,due})),old.records)
finish(advanced,14,new Date(2026,0,2).getTime())
assert.deepEqual(advanced.records.slice(0,14).map(({round,due})=>({round,due})),old.records)
assert.deepEqual(due(advanced,new Date(2026,0,3).getTime()),[14])
assert.deepEqual(advanced.mistakes,old.mistakes)
for(let n=0;n<11172;n++){
 const c=String.fromCharCode(n+0xac00)
 assert.equal(joinBlock(...parts(c)),c)
}
const day=n=>new Date(2026,0,1+n).getTime()
let s=emptyState()
for(const [i,l] of course.entries()){
 const allowed=letters(i)
 assert.equal(new Set(allowed).size,allowed.length)
 for(const c of spell(JSON.stringify(l)).match(/[ㄱ-ㅣ]/g)||[]){
  assert.ok(allowed.includes(c),'Lesson '+(i+1)+': unintroduced letter '+c)
 }
 assert.equal(l.checks.length,2)
 assert.equal(l.revisit.length,3)
 assert.ok(l.compare.length>20)
 for(let q=0;q<6;q++){
  const item=question(i,q)
  if(q<2){
   assert.equal(new Set(item.choices.map(pair=>pair[0])).size,3)
   assert.ok(item.choices.every(([a,b])=>a&&b))
  }else{
   if(!counterAnswers.has(l.lessonId))assert.ok(/^(?:이거 )?[가-힣]+([?,] [가-힣]+)?[?.]?$/.test(item.answer))
   if(item.answer.startsWith('이거')&&item.answer!=='이거')assert.ok(item.answer.startsWith('이거 '))
   assert.ok(spell(item.answer).length<=24)
   if(l.lessonId==='spacing-punctuation'&&q===4){
    assert.equal(item.answer,'2월 5일')
    assert.ok([...attemptKey(item.answer)].every(c=>allowed.includes(c)))
    for(const form of writingForms(item))assert.ok(form.length<=32&&[...form].every(c=>(allowed+layoutKeys.date).includes(c)))
   }else assert.ok([...spell(item.answer)].every(c=>allowed.includes(c)))
  }
 }
 finish(s,i+1,0);assert.equal(s.records.length,i)
 finish(s,i,day(0));assert.equal(s.records.length,i+1)
 assert.equal(restore(JSON.stringify(s)).records.length,i+1)
}
// Reach each extra from each failed round, including the courses with
// multi-sentence answers. A corrected attempt never counts as independent.
for(const i of course.keys()){
 for(const round of [0,1,2]){
  let retry=restore(JSON.stringify(s))
  retry.records[i].round=round
  recordReview(retry,i,false,day(1))
  correctReview(retry,i,3+round)
  for(const [j,[prompt,answer]] of guides[i].variants.entries()){
   const q=nextExtra(retry,i)
   assert.equal(q,6+j)
   assert.equal(question(i,q).prompt,prompt)
   assert.equal(question(i,q).hint,guides[i].hints[j])
   assert.equal(question(i,q).answer,answer)
   assert.ok([...spell(answer)].every(k=>letters(i).includes(k)))
   if(j===guides[i].variants.length-1){
    recordExtra(retry,i,q,true,day(3))
    assert.equal(retry.records[i].due,day(4))
    assert.equal(retry.records[i].round,0)
   }else{
    recordExtra(retry,i,q,false,day(2))
    retry=restore(JSON.stringify(retry))
    assert.ok(retry.mistakes.includes(i+':'+q))
    assert.ok(!due(retry,day(100)).includes(i))
    correctReview(retry,i,q)
    recordExtra(retry,i,q,true,day(2))
    assert.equal(retry.records[i].due,0)
   }
  }
 }
}
assert.equal(restore('{').step,0)
assert.equal(restore('{"records":[null]}').records.length,0)
assert.deepEqual(due(s,day(1)-1),[])
assert.equal(due(s,day(1)).length,course.length)
recordReview(s,0,true,day(1))
assert.equal(s.records[0].due,day(4))
recordReview(s,0,true,day(3))
assert.equal(s.records[0].round,1)
recordReview(s,0,false,day(4))
assert.equal(s.records[0].round,0)
assert.equal(s.records[0].repair,4)
assert.equal(s.records[0].due,0)
s=restore(JSON.stringify(s))
recordReview(s,0,true,day(5))
assert.ok(!due(s,day(30)).includes(0))
assert.equal(nextExtra(s,0),-1)
correctReview(s,0,3)
assert.equal(nextExtra(s,0),-1)
correctReview(s,0,4)
const first=nextExtra(s,0)
assert.equal(first,6)
recordExtra(s,0,first+1,true,day(6))
assert.equal(s.records[0].due,0)
recordExtra(s,0,first,true,day(6))
assert.equal(s.records[0].due,day(7))
assert.equal(s.records[0].round,0)
for(const d of [7,10,17])recordReview(s,0,true,day(d))
assert.equal(s.records[0].round,3)
assert.ok(!due(s,day(30)).includes(0))
`,env)
await import('./spacing.mjs')
// Exercise the full lesson sequence, a failed attempt, refresh and keyboard
// input with a minimal document adapter. Layout is checked on the deployed page.
const controls={},events={},store={}
const node=()=>({innerHTML:'',textContent:'',focus(){},addEventListener(){},classList:{add(){},contains(){return false}}})
// Model the transient spelling message as a removable child of the feedback box.
const position=()=>{
 const box=controls['#feedback']
 const part=box?.innerHTML.match(/<span data-position>[^<]+<\/span>/)?.[0]
 return part?{remove(){box.innerHTML=box.innerHTML.replace(part,'')}}:null
}
const document={querySelector:s=>s==='#feedback [data-position]'?position():controls[s]??=node(),querySelectorAll:()=>[],addEventListener:(e,f)=>events[e]=f}
const location={hash:'#learn/13'}
document.fire=e=>events.click(e)
const test={setTimeout,clearTimeout,document,location,window:{addEventListener(){},scrollTo(){}},localStorage:{setItem:(k,v)=>store[k]=v,getItem:k=>store[k]},assert}
runInNewContext(fullSources+`
const click=(act,extra={})=>{const button={dataset:{act,...extra},classList:{add(){}}}
 document.fire({target:{closest(){return button}}})}
assert.equal(current,null)
location.hash='#learn/14';route();assert.equal(current,null)
location.hash='#learn/19';route();assert.equal(current,null)
location.hash='#learn/22';route();assert.equal(current,null)
location.hash='#learn/26';route();assert.equal(current,null)
location.hash='#learn/30';route();assert.equal(current,null)
location.hash='#learn/34';route();assert.equal(current,null)
location.hash='#learn/38';route();assert.equal(current,null)
location.hash='#learn/42';route();assert.equal(current,null)
location.hash='#learn/49';route();assert.equal(current,null)
location.hash='#learn/52';route();assert.equal(current,null)
location.hash='#learn/55';route();assert.equal(current,null)
location.hash='#learn/58';route();assert.equal(current,null)
location.hash='#learn/59';route();assert.equal(current,null)
location.hash='#learn/60';route();assert.equal(current,null)
location.hash='#learn/61';route();assert.equal(current,null)
location.hash='#learn/62';route();assert.equal(current,null)
location.hash='#learn/63';route();assert.equal(current,null)
location.hash='#learn/64';route();assert.equal(current,null)
for(const n of [65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115]){location.hash='#learn/'+n;route();assert.equal(current,null)}
assert.ok(main.innerHTML.includes('S01'))
location.hash='#archive';route();assert.ok(main.innerHTML.includes('116 课'))
for(const step of [3,4])assert.ok(studyMap(course[94],step).includes('data-chain'))
assert.ok(!studyMap(course[94],7).includes('data-chain'))
for(const step of [4,6])assert.ok(studyMap(course[97],step).includes('data-chain'))
assert.ok(!studyMap(course[97],3).includes('data-chain'))
for(const [lesson,step,kind] of [[107,1,'parts'],[107,3,'parts'],[107,5,'flow'],[107,8,'parts'],[107,10,'flow'],
 [108,2,'parts'],[108,4,'parts'],[108,7,'flow'],[108,8,'parts'],[108,9,'flow'],
 [109,1,'flow'],[109,3,'parts'],[109,5,'parts'],[109,6,'flow'],[109,7,'flow'],
 [110,2,'parts'],[110,4,'parts'],[110,6,'flow'],[110,7,'flow'],[110,8,'parts'],
 [102,2,'parts'],[102,3,'parts'],[102,4,'parts'],[102,6,'parts'],[102,9,'parts'],
 [103,2,'parts'],[103,6,'parts'],[103,7,'parts'],[103,10,'parts'],[104,3,'flow'],[104,4,'flow'],[104,6,'flow'],[104,8,'parts'],[104,10,'parts'],
 [105,3,'flow'],[105,5,'parts'],[105,7,'flow'],[105,9,'parts'],[105,10,'parts'],
 [106,2,'parts'],[106,3,'parts'],[106,5,'parts'],[106,7,'parts'],[106,9,'parts'],[106,11,'parts'],
 [97,3,'flow'],[97,4,'flow'],[97,5,'flow'],[97,6,'flow'],[97,12,'parts'],
 [98,2,'flow'],[98,3,'flow'],[98,7,'flow'],[98,8,'parts'],[99,4,'parts'],[99,7,'parts'],[99,9,'parts'],
 [100,3,'flow'],[100,5,'parts'],[100,9,'parts'],[101,3,'parts'],[101,6,'parts'],[101,7,'flow'],[101,9,'parts'],
 [92,5,'flow'],[92,7,'flow'],[92,10,'flow'],[93,4,'flow'],[93,7,'parts'],[94,3,'flow'],[94,4,'flow'],[94,7,'flow'],[95,6,'flow'],[95,8,'parts'],[96,3,'flow'],[96,6,'flow'],[96,7,'parts'],[88,6,'flow'],[88,7,'flow'],[89,4,'flow'],[89,8,'parts'],[89,10,'flow'],[90,4,'flow'],[90,8,'flow'],[91,6,'flow'],[91,8,'flow'],[91,10,'flow'],[91,12,'flow'],[0,4,'flow'],[8,3,'stack'],[12,3,'parts'],[14,5,'flow'],[16,3,'flow'],[65,5,'parts'],[66,4,'flow'],[67,5,'flow'],[68,7,'flow'],[69,5,'parts'],[70,5,'parts'],[70,7,'parts'],[71,4,'flow'],[71,6,'flow'],[72,4,'flow'],[72,5,'parts'],[73,4,'flow'],[73,5,'flow'],[74,4,'parts'],[74,5,'parts'],[75,5,'flow'],[75,6,'flow'],[75,7,'parts'],[76,4,'flow'],[76,7,'parts'],[77,10,'flow'],[78,6,'parts'],[79,5,'flow'],[80,6,'flow'],[81,6,'flow'],[82,3,'stack'],[82,7,'flow'],[83,5,'flow'],[84,11,'flow'],[85,7,'flow'],[86,8,'flow'],[87,7,'flow']]){
 const html=studyMap(course[lesson],step)
 assert.ok(html.includes('class="study-map map-'+kind+'"')&&html.includes('<figcaption>'))
 assert.ok(!html.includes('data-word='))
}
assert.ok(studyMap(course[68],7).includes('비치'))
assert.ok(!studyMap(course[67],5).includes('비치'))
assert.equal(studyMap(course[0],1),'')
assert.ok(pathPage().includes('S01–S48 入门课'))
assert.equal(groups.flatMap(([start,end])=>course.slice(start,end)).map(l=>l.word).join(' '),
 course.map(l=>l.word).join(' '))
// Opening the exact teaching step must not restart the lesson or grade an attempt.
function checkRecap(i,q){
 const n=guides[i].back[q], [word,title,body]=course[i].steps[n-1]
 const snapshot=()=>JSON.stringify([current,state,typed,missed,solved,$('#feedback').innerHTML])
 const before=snapshot(),panel=$('#lesson-recap'),control=$('[data-act="recap"]')
 click('recap')
 assert.equal(panel.hidden,false)
 assert.equal(control.ariaExpanded,'true')
 assert.ok(panel.innerHTML.includes('第 '+n+' 步 · '+mark(title)))
 assert.ok(panel.innerHTML.includes(ko(word))&&panel.innerHTML.includes(mark(body)))
 assert.ok(panel.innerHTML.includes(studyMap(course[i],n)))
 assert.equal(snapshot(),before)
 click('resume')
 assert.equal(panel.hidden,true)
 assert.equal(control.ariaExpanded,'false')
 assert.equal(snapshot(),before)
}
for(let i=0;i<course.length;i++){
 location.hash='#learn/'+i;route()
 assert.equal(current.i,i)
 lab=['ㅇ','ㅏ',' ']
 const playground=labPage()
 lab=['ㄴ','ㅗ',' ']
 assert.equal(labPage().includes('data-slot="2" data-key="ㅎ"'),i>=82)
 if(i>=81)for(const [unlock,blocks] of [[83,'값앉넋'],[85,'넓곬핥'],[86,'닭삶읊'],[87,'많싫']]){
  for(const block of blocks){
   const [a,v,k]=parts(block)
   lab=[a,v,' ']
   assert.equal(labPage().includes('data-slot="2" data-key="'+k+'"'),i>=unlock)
  }
 }
 lab=['ㅇ','ㅏ',' ']
 for(const [letter,unlock] of [['ㄴ',9],['ㅁ',10],['ㅇ',11],['ㄹ',30],['ㄱ',51],['ㅂ',52],['ㄷ',54],['ㅅ',56],['ㅈ',58],['ㅊ',59],['ㅌ',60],['ㅋ',61],['ㅍ',62],['ㄲ',63],['ㅆ',64]]){
  assert.equal(playground.includes('data-slot="2" data-key="'+letter+'"'),i>=unlock)
 }
 assert.equal(playground.includes('data-slot="0" data-key="ㄹ"'),i>=29)
 assert.equal(playground.includes('data-slot="0" data-key="ㅊ"'),i>=28)
 for(const [n,letter] of [...'ㅋㅍㅌㅎ'].entries()){
  assert.equal(playground.includes('data-slot="0" data-key="'+letter+'"'),i>=32+n)
  if(letter==='ㅎ')assert.ok(!playground.includes('data-slot="2" data-key="'+letter+'"'))
 }
 for(const [n,letter] of [...'ㄲㄸㅃㅆㅉ'].entries()){
  assert.equal(playground.includes('data-slot="0" data-key="'+letter+'"'),i>=44+n)
  if('ㄸㅃㅉ'.includes(letter))assert.ok(!playground.includes('data-slot="2" data-key="'+letter+'"'))
 }
 for(const [n,vowel] of [...'ㅐㅟㅞㅚㅒㅙㅢ'].entries()){
  assert.equal(playground.includes('data-slot="1" data-key="'+vowel+'"'),i>=36+n)
 }
 const l=course[i],[word,,,gloss]=l.steps[0]
 const caption=word===l.word?l.meaning:gloss||'练习音 · 不用记词义'
 assert.ok(main.innerHTML.includes('<strong>'+caption+'</strong>'))
 if(word!==l.word)assert.ok(!main.innerHTML.includes('<strong>'+l.meaning+'</strong>'))
 if(i>=20){
  assert.ok(main.innerHTML.includes('role="img" aria-label="'+cards[l.word][0]+'"'))
  assert.ok(archiveHome().includes('href="#learn/'+i+'"'))
 }
 if(i===14){
  assert.ok(archiveHome().includes('href="#learn/14"'))
  assert.equal(known(),14)
  for(let n=0;n<course[i].steps.length;n++)click('next')
  assert.ok(main.innerHTML.includes('lang="ja"'))
  click('ja')
  assert.ok(main.innerHTML.includes('中文回顾'))
  assert.ok(!main.innerHTML.includes('lang="ja"'))
  assert.equal(known(),14)
  click('next')
 }else for(let n=0;n<course[i].steps.length+1;n++)click('next')
 assert.equal(current.q,0)
 click('choose',{index:1})
 assert.ok(!solved);assert.ok(state.mistakes.includes(i+':0'))
 checkRecap(i,0)
 route();assert.equal(current.q,0)
 for(let q=0;q<2;q++){
  if(q===1)checkRecap(i,1)
  click('choose',{index:0});assert.ok(solved);click('advance')
 }
 click('submit');assert.ok(!solved)
 if(i===0){
  click('key',{key:'ㅇ'});click('submit')
  assert.ok(missed&&!solved&&state.mistakes.includes('0:2'))
 }
 checkRecap(i,2)
 if(i===0){
  assert.equal(typed,'ㅇ')
  click('undo');click('recap')
 }
 if(i===14){
  assert.ok(!main.innerHTML.includes('몸이에요'))
  for(const k of spell('모미에요'))click('key',{key:k})
  click('submit')
  assert.ok(!solved);assert.equal(known(),14);assert.ok(state.mistakes.includes('14:2'))
  for(const k of spell('모미에요'))click('undo')
 }
 if(i===55){
  // The stop sound is not an accepted replacement for the written ㅅ.
  for(const k of spell('욷'))click('key',{key:k})
  click('submit')
  assert.ok(!solved&&state.mistakes.includes('55:2'))
  assert.ok($('#feedback').innerHTML.includes('不要把读音提示的框抄进来'))
  for(const k of spell('욷'))click('undo')
 }
 if(i>=72&&i<76){
  const copy=['토끼가 바틀 봐요.','돼지의 바치 커요.','의자 아래을 봐요.','아이가 바다래를 봐요.'][i-72]
  const wrong=spell(copy)
  for(const k of wrong)click('key',{key:k})
  click('submit');assert.ok(!solved&&state.mistakes.includes(i+':2'))
  assert.ok($('#feedback').innerHTML.includes('第 '+(i===72?10:9)+' 个字母'))
  checkRecap(i,2)
  for(const k of wrong)click('undo')
 }
 if(i>=111&&i<116){
  assert.ok(main.innerHTML.includes('id="ime-field"'))
  const wrong=[...question(i,2).answer.replace(' ','')].map(parts).join('')
  for(const k of wrong)click('key',{key:k})
  click('submit')
  assert.ok(!solved&&state.mistakes.includes(i+':2'))
  assert.ok($('#feedback').innerHTML.includes('漏了空格'))
  checkRecap(i,2)
  for(const k of wrong)click('undo')
 }
 if(i>=107&&i<111){
  const wrong=i===110?[...'달이 커요?'].map(parts).join(''):spell(['풀, 달','검, 들','업써요, 국밥'][i-107])
  for(const k of wrong)click('key',{key:k})
  click('submit')
  assert.ok(!solved&&state.mistakes.includes(i+':2'))
  if(i===110)assert.ok($('#feedback').innerHTML.includes('标点'))
  checkRecap(i,2)
  for(const k of wrong)click('undo')
 }
 if(i>=102&&i<107){
  const wrong=i===102||i===103?
   [...(i===102?'아이 가 구두를 봐요':'김하나 씨, 의사예요.')].map(parts).join(''):
   spell(['녀자, 미래','여기 오아요.','궁물, 가치'][i-104])
  for(const k of wrong)click('key',{key:k})
  click('submit')
  assert.ok(!solved&&state.mistakes.includes(i+':2'))
  if(i===102||i===103)assert.ok($('#feedback').innerHTML.includes(i===102?'空格':'标点'))
  checkRecap(i,2)
  for(const k of wrong)click('undo')
 }
 if(i>=97&&i<102){
  // Neither a sound cue nor a similarly pronounced word substitutes for the requested label.
  const wrong=spell(['생년필','나문닙','최대값','의사에 의자','개가 커요.'][i-97])
  for(const k of wrong)click('key',{key:k})
  click('submit')
  assert.ok(!solved&&state.mistakes.includes(i+':2'))
  checkRecap(i,2)
  for(const k of wrong)click('undo')
 }
 if(i>=92&&i<97){
  // Standard orthography is required even if the sound cue has been copied perfectly.
  const wrong=spell(['한궁말','강능','궁닙','물로리','동원녕'][i-92])
  for(const k of wrong)click('key',{key:k})
  click('submit')
  assert.ok(!solved&&state.mistakes.includes(i+':2'))
  checkRecap(i,2)
  for(const k of wrong)click('undo')
 }
 if(i>=88&&i<92){
  // The literal sounds in the diagrams must not pass as orthography.
  const wrong=spell(['책쌍','안꼬','갈쯩','갈께요.'][i-88])
  for(const k of wrong)click('key',{key:k})
  click('submit')
  assert.ok(!solved&&state.mistakes.includes(i+':2'))
  checkRecap(i,2)
  for(const k of wrong)click('undo')
 }
 if(i>=82&&i<88){
  // Literal sound transcriptions must not pass as standard written answers.
  const wrong=spell(['업따, 갑','아이가 안자요.','바지가 짤바요.','아이가 일거요.','빵이 마나요.','토끼가 다가페 안자요.'][i-82])
  for(const k of wrong)click('key',{key:k})
  click('submit')
  assert.ok(!solved&&state.mistakes.includes(i+':2'))
  checkRecap(i,2)
  for(const k of wrong)click('undo')
 }
 if(i===71){
  const wrong=spell('무늘 봐요.')
  for(const k of wrong)click('key',{key:k})
  click('submit');assert.ok(!solved&&state.mistakes.includes('71:2'))
  assert.ok($('#feedback').innerHTML.includes('第 4 个字母'))
  checkRecap(i,2)
  for(const k of wrong)click('undo')
 }
 if(i===64){
  for(const [wrong,place] of [['홍차, 히읃',10],['홍차, 히흫',8],['홍차, 히응',10]]){
   for(const k of spell(wrong))click('key',{key:k})
   click('submit')
   assert.ok(!solved&&state.mistakes.includes('64:2'))
   assert.ok($('#feedback').innerHTML.includes('第 '+place+' 个字母'))
   for(const k of spell(wrong))click('undo')
   assert.ok(!$('#feedback').innerHTML.includes('个字母开始再检查一次'))
  }
 }
 if(i===62||i===63){
  const twin=spell(course[i].write[1]).slice(0,-1)+(i===62?'ㄱㄱ':'ㅅㅅ')
  for(const k of twin)click('key',{key:k})
  click('submit')
  assert.ok(!solved&&state.mistakes.includes(i+':2'))
  assert.ok($('#feedback').innerHTML.includes('第 6 个字母'))
  for(const k of twin)click('undo')
  assert.ok(!$('#feedback').innerHTML.includes('第 6 个字母'))
 }
 for(const k of writingForms(question(i,2))[0])click('key',{key:k})
 click('submit');assert.ok(solved)
 assert.ok($('#lesson-recap').hidden)
 if(i>=17)assert.ok($('#feedback').innerHTML.includes('data-word="'+l.write[1]+'"'))
 assert.equal(($('#feedback').innerHTML.match(/class="assembly"/g)||[]).length,writingUnits(l.write[1]).length)
 click('advance')
 assert.equal(known(),i+1)
}
assert.ok(main.innerHTML.includes('查看复习'))
assert.ok(!main.innerHTML.includes('href="#learn/76"'))
assert.ok(!main.innerHTML.includes('href="#learn/82"'))
assert.ok(!main.innerHTML.includes('href="#learn/88"'))
assert.ok(!main.innerHTML.includes('href="#learn/92"'))
assert.ok(archiveHome().includes('116 课'))
assert.ok(!main.innerHTML.includes('href="#learn/97"'))
assert.ok(!main.innerHTML.includes('href="#learn/102"'))
assert.ok(!main.innerHTML.includes('href="#learn/107"'))
assert.ok(!main.innerHTML.includes('href="#learn/111"'))
assert.ok(!main.innerHTML.includes('href="#learn/116"'))
assert.ok(main.innerHTML.includes('href="#zero"'))
assert.equal(groups.length,31)
assert.equal(groups[30].slice(0,2).join(','),'111,116')
assert.equal(groups[29].slice(0,2).join(','),'107,111')
for(const [w,detail] of [['불','火焰'],['벌','蜜蜂'],['문이','门'],['물이에요.','水杯'],['물이에요?','水杯']]){
 assert.ok(cards[w][0].includes(detail)&&!/[가-힣]/u.test(cards[w][0]))
}
assert.equal(groups[28].slice(0,2).join(','),'102,107')
for(const [w,detail] of [['띄어쓰기','空格'],['김민수 씨','姓名牌'],['여자','女性'],['봐요','眼睛'],['같이','小伙伴']]){
 assert.ok(cards[w][0].includes(detail)&&!/[가-힣]/u.test(cards[w][0]))
}
assert.equal(groups[27].slice(0,2).join(','),'97,102')
for(const [w,detail] of [['꽃잎','花瓣'],['나뭇가지','树枝'],['숫자','数字'],['의사','医生'],['게','螃蟹']]){
 assert.ok(cards[w][0].includes(detail)&&!/[가-힣]/u.test(cards[w][0]))
}
assert.equal(groups[26].slice(0,2).join(','),'92,97')
for(const [w,detail] of [['국물','汤汁'],['종로','路牌'],['독립','独立'],['신라','金冠'],['생산량','产量']]){
 assert.ok(cards[w][0].includes(detail)&&!/[가-힣]/u.test(cards[w][0]))
}
assert.equal(groups[25].slice(0,2).join(','),'88,92')
for(const [w,detail] of [['국밥','汤'],['신다','鞋'],['결심','计划'],['갈 곳','地图']]){
 assert.ok(cards[w][0].includes(detail)&&!/[가-힣]/u.test(cards[w][0]))
}
for(const [word,alt] of [['야옹','小猫'],['양','羊'],['고기','肉'],['고양이','猫'],['바구니','篮子'],['바나나','香蕉'],
 ['여기','红点'],['이거','篮子'],['구두','皮鞋'],['어디','问号'],['모자','帽子'],['바지','裤'],['우산','雨伞'],
 ['차','茶杯'],['보리','大麦'],['보리차','麦穗'],['물','清水'],['주세요','递过来'],
 ['코코아','棉花糖'],['커피','咖啡豆'],['토스트','吐司'],['홍차','红茶'],
 ['배','梨肉'],['키위','猕猴桃'],['웨이퍼','威化饼'],['참외','白色条纹'],
 ['얘기','图画书'],['돼지','卷尾巴'],['의자','坐垫'],['돼지의 의자','名牌'],
 ['토끼','长耳朵'],['딸기','草莓'],['빵','圆面包'],['쌀','白米'],
 ['찌개','小锅'],['치즈','奶酪'],['지우개','橡皮擦'],
 ['국','清汤'],['밥','白米饭'],['떡','米糕'],['곧','时钟'],['디귿','字母'],['옷','短袖'],['빗','梳齿'],['빚','账本'],['빛','光'],['밭','菜地'],['키읔','字母卡'],['앞','前方'],['밖','蓝圈'],['빘','拼写练习卡'],['히읗','字母名片'],['밭을 봐요.','菜地'],['밭이 커요.','宽度'],['아래','钥匙'],['밭 아래','坡下']]){
 const pictureText=cards[word][0]
 assert.ok(pictureText.includes(alt)&&!/[가-힣]/.test(pictureText))
 assert.ok(picture(word).includes('aria-label="'+pictureText+'"'))
}
assert.equal(picture('야'),'')
assert.equal(picture('히읃'),'')
assert.ok(!labPage().includes('data-slot="2" data-key="ㅎ"'))
assert.ok(labPage().includes('data-slot="0" data-key="ㅎ"'))
// The last key is tied to an actual example, not all syllables containing ㅎ.
for(const [a,v,block,model] of [['ㄴ','ㅗ','놓','놓고'],['ㅈ','ㅗ','좋','좋아요'],['ㄴ','ㅓ','넣','넣어요'],['ㄷ','ㅏ','닿','닿소']]){
 lab=[a,v,' ']
 assert.ok(labPage().includes('data-slot="2" data-key="ㅎ"'))
 lab[2]='ㅎ'
 const page=labPage()
 assert.ok(page.includes('data-word="'+model+'"'))
 assert.ok(!page.includes('data-word="'+block+'"'))
 lab[1]='ㅑ'
 assert.ok(!labPage().includes('data-slot="2" data-key="ㅎ"'))
 assert.equal(lab[2],' ')
}
for(const [block,[word,cue]] of Object.entries(clusterLab)){
 lab=[...parts(block)]
 const page=labPage()
 assert.ok(page.includes('data-word="'+word+'"')&&page.includes(cue.slice(1,-1)),block)
 assert.ok(!page.includes('data-word="'+cue+'"'))
 if(block!==word)assert.ok(!page.includes('data-word="'+block+'"'))
 lab[1]='ㅑ'
 assert.ok(!labPage().includes('data-slot="2" data-key="'+parts(block)[2]+'"'))
 assert.equal(lab[2],' ')
}
assert.ok(!cards['빘'][0].includes('梳子'))
assert.ok(onsetTips['ㄱ'].includes('舌头后部'))
assert.ok(onsetTips['ㅂ'].includes('不哼鼻音'))
assert.ok(onsetTips['ㄷ'].includes('舌尖'))
assert.ok(onsetTips['ㅈ'].includes('先挡气'))
assert.ok(onsetTips['ㅅ'].includes('不用先挡气'))
assert.ok(onsetTips['ㅊ'].includes('送气'))
assert.ok(onsetTips['ㄹ'].includes('轻碰'))
for(const c of 'ㄲㄸㅃㅆㅉ')assert.ok(onsetTips[c].includes('稍紧'))
for(const letter of ['ㄱ','ㅂ','ㄷ','ㅈ','ㅅ','ㅊ','ㅋ','ㅍ','ㅌ','ㅎ','ㄲ','ㄸ','ㅃ','ㅆ','ㅉ']){
 lab=[letter,'ㅑ',' ']
 const html=labPage()
 assert.ok(html.includes(onsetTips[letter]))
 assert.ok(html.includes('data-slot="0" data-key="'+letter+'"'))
 assert.equal(html.includes('data-slot="2" data-key="'+letter+'"'),'ㄱㅂㄷㅅㅈㅊㅌㅋㅍㄲㅆ'.includes(letter))
}
for(const [a,v,c,result,tip] of [
 ['ㄱ','ㅜ','ㅇ','궁','鼻子里仍能哼'],['ㄱ','ㅜ','ㄱ','국','舌头后部挡住气就停'],
 ['ㅂ','ㅏ','ㅁ','밤','鼻子里仍能哼'],['ㅂ','ㅏ','ㅂ','밥','双唇合上就停'],
 ['ㄸ','ㅓ','ㄱ','떡','不哼，不补元音'],
 ['ㄱ','ㅗ','ㄴ','곤','鼻子里仍能哼'],['ㄱ','ㅗ','ㄹ','골','舌头两侧'],['ㄱ','ㅗ','ㄷ','곧','挡住就停'],
 ['ㅇ','ㅗ','ㅅ','옷','单独念这一格时按 [<span lang="ko">ㄷ</span>] 收住'],
 ['ㅂ','ㅣ','ㅅ','빗','不再摩擦'],['ㅂ','ㅣ','ㅈ','빚','不放开摩擦'],['ㅂ','ㅣ','ㅊ','빛','不再送气'],
 ['ㅂ','ㅏ','ㅌ','밭','不再送气，也不补元音'],
 ['ㅇ','ㅡ','ㅋ','읔','按 [<span lang="ko">ㄱ</span>] 收住。舌头后部挡住就停'],
 ['ㅇ','ㅏ','ㅍ','앞','按 [<span lang="ko">ㅂ</span>] 收住。双唇合上就停'],
 ['ㅂ','ㅏ','ㄲ','밖','按 [<span lang="ko">ㄱ</span>] 收住。舌头后部挡住一次就停'],
 ['ㅂ','ㅣ','ㅆ','빘','按 [<span lang="ko">ㄷ</span>] 收住。舌尖挡住一次就停']
]){
 lab=[a,v,c]
 const html=labPage()
 assert.ok(html.includes(result)&&html.includes(tip))
}
lab=['ㅁ','ㅜ','ㄹ']
assert.ok(labPage().includes('舌头两侧'))
lab=['ㅂ','ㅐ',' ']
assert.ok(labPage().includes('元音在开头字母右侧'))
lab=['ㅇ','ㅒ',' ']
assert.ok(labPage().includes('元音在开头字母右侧'))
lab=['ㅎ','ㅢ',' ']
assert.ok(labPage().includes('读作 [<span lang="ko">ㅣ</span>]'))
lab=['ㅇ','ㅢ',' ']
assert.ok(!labPage().includes('读作 [<span lang="ko">ㅣ</span>]'))
for(const vowel of ['ㅘ','ㅝ','ㅟ','ㅞ','ㅚ','ㅙ','ㅢ']){
 location.hash='#lab';route();lab=['ㅇ',vowel,' ']
 assert.ok(labPage().includes('同时占下方和右边'))
}
location.hash='#mistake/14/2';route()
for(const k of spell('몸이에요'))click('key',{key:k})
click('submit');assert.ok(solved);assert.ok(!state.mistakes.includes('14:2'))
location.hash='#mistake/55/2';route()
for(const k of spell('웃'))click('key',{key:k})
click('submit');assert.ok(solved);assert.ok(!state.mistakes.includes('55:2'))
for(const i of [0,62,63,64,71,72,73,74,75,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115]){
 assert.ok(state.mistakes.includes(i+':2'))
 location.hash='#mistake/'+i+'/2';route()
 for(const k of writingForms(question(i,2))[0])click('key',{key:k})
 click('submit');assert.ok(solved);assert.ok(!state.mistakes.includes(i+':2'))
}
location.hash='#mistake/0/0';route();click('choose',{index:0})
assert.equal(state.mistakes.length,course.length-1)
// Opening the last teaching screen is optional and is not a scored attempt.
{
 const progress=JSON.stringify(state)
 for(const [i,g] of guides.entries()){
  const n=course[i].steps.length
  renderLesson(i,n-1)
  assert.ok(!main.innerHTML.includes('想一想，再看答案'))
  renderLesson(i,n)
  const panel=recapGuide(i)
  assert.ok(main.innerHTML.includes(panel)&&panel.startsWith('<details class="unit"><summary>'))
  assert.ok(panel.includes(mark(g.check)+'</p><details class="pad"><summary>看答案'))
  assert.ok(panel.includes('</summary><p class="prose">'+mark(g.explain)+'</p>'))
  assert.equal(panel.includes('<dl>'),i>=76)
  assert.equal(panel.includes('data-word='),i>=76)
 }
 assert.equal(JSON.stringify(state),progress)
}
for(const page of ['home','review','lab','path']){location.hash='#'+page;route();assert.ok(main.innerHTML.length>200)}
// A failed review isn't a new schedule. Leave, reload, correct, fail a
// new task, correct it and pass a different one on the first try.
const go=hash=>{location.hash='#'+hash;route()}
const answerCurrent=()=>{
 for(const k of writingForms(question(current.i,current.q))[0])click('key',{key:k})
 click('submit')
}
const failCurrent=()=>{click('key',{key:'ㅇ'});click('submit');assert.ok(!solved)}
const reload=()=>{state=restore(localStorage.getItem(key));route()}
// Do not give away an independent review. After a wrong answer, opening
// lesson steps and coming back must preserve the exact attempt and schedule.
function reviewRecovery(){
 const snapshot=()=>JSON.stringify([location.hash,current,typed,state,missed,solved,$('#feedback').innerHTML])
 const control=$('[data-act="recap"]'),panel=$('#lesson-recap')
 const before=snapshot()
 assert.equal(control.hidden,false)
 click('recap')
 assert.equal(snapshot(),before)
 assert.equal(panel.hidden,false)
 assert.equal(control.ariaExpanded,'true')
 assert.ok(panel.innerHTML.includes('返回本题'))
 if(current.q>=3)course[current.i].steps.forEach(([,title,body],s)=>{
   assert.ok(panel.innerHTML.includes('第 '+(s+1)+' 步 · '+mark(title)))
   assert.ok(panel.innerHTML.includes(mark(body)))
 })
 else assert.ok(panel.innerHTML.includes('第 '+guides[current.i].back[current.q]+' 步 · '))
 click('resume')
 assert.equal(panel.hidden,true)
 assert.equal(control.ariaExpanded,'false')
 assert.equal(snapshot(),before)
}
// Copying the pronunciation of the actual word for clothes is not a pass.
const clothing=state.records[55]
schedule(clothing,new Date(2000,0,1).getTime())
go('due/55');assert.equal(current.q,3)
for(const k of spell('우산, 옫'))click('key',{key:k})
click('submit')
assert.ok(!solved&&state.mistakes.includes('55:3'))
assert.ok($('#feedback').innerHTML.includes('不抄注音'))
assert.equal(clothing.due,0)
reviewRecovery()
click('undo');click('key',{key:'ㅅ'});click('submit')
assert.ok(solved&&current.extra===6)
assert.equal(clothing.due,0)
go('extra/55/6');answerCurrent()
assert.equal(clothing.dueDate,localDay(Date.now(),1))
// Changing a homophone into the incorrect third spelling must not count
// as a pass, even though the pronunciation on its own is identical.
const light=state.records[58]
schedule(light,new Date(2000,0,1).getTime())
go('due/58');assert.equal(current.q,3)
for(const k of spell('빛, 빚'))click('key',{key:k})
click('submit')
assert.ok(!solved&&state.mistakes.includes('58:3'))
assert.ok($('#feedback').innerHTML.includes('第 6 个字母'))
assert.ok($('#feedback').innerHTML.includes('两笔'))
assert.equal(light.due,0)
const failedLight=JSON.stringify(state)
click('undo')
assert.ok(!$('#feedback').innerHTML.includes('第 6 个字母'))
assert.ok($('#feedback').innerHTML.includes('两笔'))
click('submit')
assert.ok($('#feedback').innerHTML.includes('还少了字母'))
click('key',{key:'ㅅ'})
assert.ok(!$('#feedback').innerHTML.includes('还少了字母'))
click('key',{key:'ㅏ'});click('submit')
assert.ok($('#feedback').innerHTML.includes('末尾多了字母'))
click('undo')
assert.ok(!$('#feedback').innerHTML.includes('末尾多了字母'))
assert.equal(typed,spell('빛, 빗'))
assert.ok($('#feedback').innerHTML.includes('两笔'))
assert.equal(JSON.stringify(state),failedLight)
assert.ok(!solved&&missed&&light.repair===3)
click('submit')
assert.ok(solved&&current.extra===6)
const locked=$('#feedback').innerHTML
click('undo');click('key',{key:'ㄱ'})
assert.equal(typed,spell('빛, 빗'))
assert.equal($('#feedback').innerHTML,locked)
assert.equal(light.due,0)
go('extra/58/6')
for(const k of spell('빛, 빋'))click('key',{key:k})
click('submit')
assert.ok(!solved&&state.mistakes.includes('58:6'))
reviewRecovery()
assert.equal(light.due,0)
click('undo');click('key',{key:'ㅈ'});click('submit')
assert.ok(solved&&current.extra===7)
assert.equal(light.due,0)
go('extra/58/7');answerCurrent()
assert.equal(light.dueDate,localDay(Date.now(),1))
// An isolated pronunciation cue instead of the spelling must be repaired
// and followed by a separate unprompted answer before the next due day.
const plot=state.records[59]
schedule(plot,new Date(2000,0,1).getTime())
go('due/59');assert.equal(current.q,3)
for(const k of spell('받, 빛'))click('key',{key:k})
click('submit')
assert.ok(!solved&&state.mistakes.includes('59:3'))
assert.ok($('#feedback').innerHTML.includes('第 3 个字母'))
assert.equal(plot.due,0)
for(const k of spell('받, 빛'))click('undo')
for(const k of spell('밭, 빛'))click('key',{key:k})
click('submit');assert.ok(solved&&current.extra===6)
assert.equal(plot.due,0)
go('extra/59/6');answerCurrent()
assert.equal(plot.dueDate,localDay(Date.now(),1))
// Never schedule independent success for copying the bracketed pronunciation.
for(const [i,wrong,place] of [[60,'국, 키윽',8],[61,'압, 밭',3],[62,'박, 밭',3],[63,'빋, 빛',3],[64,'디귿, 히읃',10]]){
 const r=state.records[i]
 schedule(r,new Date(2000,0,1).getTime())
 go('due/'+i);assert.equal(current.q,3)
 for(const k of spell(wrong))click('key',{key:k})
 click('submit')
 assert.ok(!solved&&state.mistakes.includes(i+':3'))
 assert.ok($('#feedback').innerHTML.includes('第 '+place+' 个字母'))
 assert.equal(r.due,0)
 for(const k of spell(wrong))click('undo')
 answerCurrent()
 assert.ok(solved&&current.extra===6)
 assert.equal(r.due,0)
 go('extra/'+i+'/6');answerCurrent()
 assert.equal(r.dueDate,localDay(Date.now(),1))
}
const r0=state.records[0]
r0.round=1
schedule(r0,new Date(2000,0,1).getTime())
go('due/0');assert.equal(current.q,4)
assert.ok(main.innerHTML.includes('aria-controls="lesson-recap" aria-expanded="false" hidden'))
click('recap');assert.equal(location.hash,'#due/0')
assert.equal($('[data-act="recap"]').ariaExpanded,'false')
failCurrent()
assert.equal(r0.due,0)
reload();assert.equal(current,null)
assert.ok(main.innerHTML.includes('待纠正'))
go('extra/0/6');assert.equal(current,null)
go('mistake/0/4');answerCurrent()
assert.equal(current.extra,6)
assert.equal(state.records[0].due,0)
assert.equal(state.records[0].repair,null)
go('review');reload()
assert.ok(main.innerHTML.includes('href="#extra/0/6"'))
go('extra/0/6');click('submit')
assert.ok(main.innerHTML.includes('aria-controls="lesson-recap" aria-expanded="false" hidden'))
click('recap');assert.equal(location.hash,'#extra/0/6')
assert.equal($('[data-act="recap"]').ariaExpanded,'false')
assert.equal(nextExtra(state,0),6)
failCurrent();click('undo');answerCurrent()
assert.equal(current.extra,7)
assert.equal(state.records[0].due,0)
assert.ok(state.mistakes.includes('0:6'))
go('extra/0/6');assert.equal(current,null)
go('extra/0/7');reload();answerCurrent()
assert.equal(state.records[0].round,0)
assert.equal(state.records[0].dueDate,localDay(Date.now(),1))
go('extra/0/7');assert.equal(current,null)
go('mistake/0/6');answerCurrent()
assert.equal(state.records[0].round,0)
assert.equal(state.records[0].dueDate,localDay(Date.now(),1))
assert.ok(!state.mistakes.includes('0:6'))
// Exhausting the pool must not grant automatic credit or revoke other lessons.
const exhausted=state.records[0]
exhausted.attempted=extras(0).map(([,answer])=>spell(answer))
schedule(exhausted,new Date(2000,0,1).getTime())
go('due/0');failCurrent();click('undo');answerCurrent()
go('review');reload()
assert.ok(main.innerHTML.includes('暂无新题'))
assert.equal(state.records[0].due,0)
assert.equal(known(),course.length)
go('mistake/1/0')
click('choose',{index:1});reviewRecovery()
click('recap');click('choose',{index:0})
assert.ok(solved&&$('#lesson-recap').hidden&&state.mistakes.includes('1:0'))
speak('아',false);assert.ok($('#notice').textContent.includes('没能播放'))
// Check authored one-based destinations, not the order after shuffling.
// The UI never parses explanatory text to decide where a learner lands.
for(const [id,rows] of Object.entries(wrongStepByChoice)){
 const l=course.find(x=>x.lessonId===id)
 assert.ok(l&&rows.length>0&&rows.length<=l.checks.length)
 for(const pair of rows)assert.ok(pair.length===2&&pair.every(n=>Number.isInteger(n)&&l.steps[n-1]))
}
for(const [i,l] of course.entries())for(const [q,choices] of l.checks.entries()){
 for(const index of [1,2]){
  const note=choices[2*index+2].match(/第 ([0-9]+) 步/u)
  assert.equal(wrongStep(i,q,index),note?Number(note[1]):guides[i].back[q],l.lessonId+' wrong step')
 }
}
// The two distractors in lesson 80 point to 2 and 1; 7 is the shared fallback.
for(const mode of ['learn','mistake']){
 const i=course.findIndex(l=>l.lessonId==='h-aspiration')
 const l=course[i],panel=$('#lesson-recap'),control=$('[data-act="recap"]')
 const starts=n=>assert.ok(panel.innerHTML.startsWith('<h3 id="recap-title" tabindex="-1">第 '+n+' 步 · '+mark(l.steps[n-1][1])))
 quiz(i,0,mode,l.steps.length+1)
 if(mode==='learn'){click('recap');starts(7);click('resume')}
 click('choose',{index:1})
 const stored=JSON.stringify(state)
 click('recap');starts(2)
 assert.ok(panel.innerHTML.includes('本题通用讲解：第 7 步'))
 assert.equal(JSON.stringify(state),stored)
 click('choose',{index:2});starts(1)
 assert.equal(control.ariaExpanded,'true')
 assert.equal(JSON.stringify(state),stored)
 click('resume');click('recap');starts(1)
 click('choose',{index:0})
 assert.ok(solved&&panel.hidden&&control.hidden)
}
// Isolated fixtures never enter the book. The same question must keep its
// format after a wrong answer, a reload, a corrected review and an unseen task.
{
 const i=course.findIndex(l=>l.lessonId==='modern-spoken-vowels'),l=course[i],g=guides[i],id='test-format'
 const task=answer=>['测试输入',answer,'只检查按键顺序。']
 const press=s=>{for(const c of s)for(const k of parts(c))click('key',{key:k})}
 const keyPresent=k=>main.innerHTML.includes('data-key="'+k+'"')
 quiz(i,2,'learn')
 assert.ok(!keyPresent(' ')&&!keyPresent('.')&&!keyPresent('1'))
 press('아'.repeat(16));assert.equal(typed.length,24)
 const stored=JSON.stringify(state)
 course[i]={...l,lessonId:id,write:task('집이 커요.'),revisit:[task('네, 좋아요.'),task('김민수 씨'),task('2026년 봄')]}
 guides[i]={...g,id,variants:[['测试日期','2024년 여름'],['测试词组','우리 집']]}
 writingFormats[id]={write:'spacing',revisit:['punctuation','spacing','date'],variants:['date','spacing']}
 assert.deepEqual([0,1,2,3,4,5,6,7].map(q=>question(i,q).format),
  [undefined,undefined,'spacing','punctuation','spacing','date','date','spacing'])
 quiz(i,2,'learn')
 assert.ok(keyPresent(' ')&&!keyPresent('.')&&!keyPresent('1'))
 assert.ok(!main.innerHTML.includes('只检查韩文字母'))
 press('집이 커요');assert.ok($('#input').textContent.includes('␣'))
 click('submit');assert.ok(solved)
 assert.ok($('#feedback').innerHTML.includes('data-word="집이 커요."'))
 const r=state.records[i]
 r.round=0;schedule(r,new Date(2000,0,1).getTime())
 go('due/'+i)
 assert.ok(keyPresent(' ')&&keyPresent('.')&&keyPresent(',')&&keyPresent('?')&&!keyPresent('1'))
 press('네,좋아요.');click('submit')
 assert.ok(!solved&&missed&&$('#feedback').innerHTML.includes('漏了空格'))
 assert.ok(!$('#feedback').innerHTML.includes('data-word='))
 reviewRecovery()
 click('undo');assert.ok(!$('#feedback').innerHTML.includes('漏了空格'))
 go('mistake/'+i+'/3');reload()
 assert.equal(current.format,'punctuation')
 press('네, 좋아요.');click('submit')
 assert.ok(solved&&state.records[i].repair===null&&state.records[i].due===0)
 go('extra/'+i+'/6');reload()
 assert.ok(keyPresent(' ')&&keyPresent('?')&&[...'0123456789'].every(keyPresent))
 press('아'.repeat(18));assert.equal(typed.length,32)
 for(let j=0;j<32;j++)click('undo')
 press('2025년 여름');click('submit')
 assert.ok(!solved&&$('#feedback').innerHTML.includes('数字'))
 go('mistake/'+i+'/6');reload()
 assert.equal(current.format,'date')
 assert.equal(state.records[i].attempted.at(-1),spell('년 여름'))
 press('2024 년 여름');click('submit')
 assert.ok(solved&&$('#feedback').innerHTML.includes('允许紧贴'))
 assert.ok(!$('#feedback').innerHTML.includes('2 → 2'))
 assert.equal(nextExtra(state,i),7)
 go('extra/'+i+'/7');reload()
 assert.ok(keyPresent(' ')&&!keyPresent('?')&&!keyPresent('1'))
 press('우리 집');click('submit')
 assert.ok(solved&&state.records[i].dueDate===localDay(Date.now(),1))
 assert.deepEqual(state.records.slice(0,i),JSON.parse(stored).records.slice(0,i))
}
`,test)
console.log('OK · 116 lessons · 696 exercises · 11,172 Hangul syllables · progression, storage, review and audio failure')
