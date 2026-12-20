// Automated contract & asset verification for Full Spiral Stage 0 (S01-S48)
// AND all 18 On-Demand Phonology & Orthography Reference Clinics (R01-R18).
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {validateV2Unit} from './lib/v2-lesson-contract.mjs'

const vmCtx={}
runInNewContext(readFileSync('src/spiral-pilot.js','utf8'),vmCtx)
runInNewContext(readFileSync('src/spiral-ext.js','utf8'),vmCtx)
runInNewContext(readFileSync('src/ref-clinics.js','utf8'),vmCtx)

const spiral=JSON.parse(JSON.stringify(vmCtx.HangulSpiralPilot))
const clinics=JSON.parse(JSON.stringify(vmCtx.HangulRefClinics))
const {SPIRAL_UNITS,SPIRAL_LESSONS}=spiral
const {REF_GROUPS,REF_CLINICS}=clinics

// 1. Exact count, unit ranges, and 1-to-1 parity with spec/00-phonology-orthography.md
assert.equal(SPIRAL_UNITS.length,12,'Expected 12 units for S01-S48')
assert.equal(SPIRAL_LESSONS.length,48,'Expected 48 lessons for S01-S48')
assert.equal(REF_GROUPS.length,6,'Expected 6 clinic groups for R01-R18')
assert.equal(REF_CLINICS.length,18,'Expected 18 reference clinics for R01-R18')

const spec00=readFileSync('spec/00-phonology-orthography.md','utf8')
const expectedS=[],expectedR=[]
for(const line of spec00.split(/\r?\n/)){
 const ms=line.match(/^\|\s*(S\d{2})\s*\|\s*`([a-z0-9-]+)`\s*\|/)
 if(ms)expectedS.push([ms[1],ms[2]])
 const mr=line.match(/\|\s*(R\d{2})\s*\|\s*`([a-z0-9-]+)`\s*\|/)
 if(mr)expectedR.push([mr[1],mr[2]])
}
assert.equal(expectedS.length,48)
assert.equal(expectedR.length,18)
assert.deepEqual(SPIRAL_LESSONS.map(l=>[l.code,l.lessonId]),expectedS,'S01-S48 parity with spec/00')
assert.deepEqual(REF_CLINICS.map(c=>[c.code,c.lessonId]),expectedR,'R01-R18 parity with spec/00')

// 2. Validate every Spiral lesson and every unit against v2.1 Lesson Contract
const stats=[]
for(const u of SPIRAL_UNITS){
 const slice=SPIRAL_LESSONS.slice(u.range[0],u.range[1])
 assert.equal(slice.length,4,u.code+' must have 4 lessons')
 const unitCheck=validateV2Unit(slice)
 stats.push({unit:u.code,maxLayer1:Math.max(...unitCheck.stats.map(s=>s.layer1Zh))})
}

// 3. Validate all 18 reference clinics structure & concise summary (<300 zh chars)
for(const c of REF_CLINICS){
 const zh=(c.summary.match(/[\u4e00-\u9fff]/g)||[]).length
 assert(zh>20&&zh<=260,`${c.code}: clinic summary length ${zh} out of bounds`)
 assert(Array.isArray(c.examples)&&c.examples.length>=2,`${c.code}: needs >=2 examples`)
 assert(c.check&&Array.isArray(c.check.options)&&c.check.options.length>=2,`${c.code}: needs diagnostic check`)
}

// A movement contrast should make sense without Japanese or Chinese sound-alikes.
const movements = codes => SPIRAL_LESSONS.filter(l=>codes.includes(l.code))
const vowelSet = movements(['S01','S02','S05','S06'])
assert.equal(vowelSet.length,4)
for(const l of vowelSet){
 const bodies = l.coreSteps.map(s=>s.body).join(' ')
 assert.match(bodies,/舌面/u,l.code+' needs a tongue cue in the Chinese explanation')
 assert.match(bodies,/唇/u,l.code+' needs a lip cue in the Chinese explanation')
 assert.doesNotMatch(JSON.stringify(l),/保持牙齿轻靠|“呜”|“额”|拼音 o 那样滑成|近似日语「う」的不圆唇发法/u)
}
const legacyVowels = runInNewContext(readFileSync('src/course.js','utf8')+';course.slice(0,6)')
assert.doesNotMatch(JSON.stringify(legacyVowels),/像说“[啊衣]”|比读日语「う」时更圆/u)

// First-time learners can hear both samples in place and do the first-unit
// listening exercise from audio alone. In particular, the old "树的第二格"
// instruction disclosed the correct choice even if the audio was not understood.
const [intro1,intro2,intro3,intro4]=SPIRAL_LESSONS
const introTask=(lesson,id)=>lesson.exercises.find(ex=>ex.id===id)
const checkS04Prompt=ex=>{
 assert.doesNotMatch(ex.prompt,/树|第[二2]格|后[一1]格|合唇|闭唇|双唇|舌尖|[가-힣ㄱ-ㅣ]/u,'The listening prompt must not tell which of the two sounds to select')
}
const s04Listen=introTask(intro4,'s04-l1')
checkS04Prompt(s04Listen)
assert.throws(()=>checkS04Prompt({...s04Listen,prompt:'听音频，找出“树”的第二格。'}),/must not tell/)
assert.deepEqual(intro2.coreSteps[2].contrastPairs.map(([word])=>word),['오','우'])
assert.deepEqual(intro3.coreSteps[1].contrastPairs.map(([word])=>word),['아','나'])
assert.deepEqual(intro4.coreSteps[1].contrastPairs.map(([word])=>word),['우','무'])
assert.match(intro3.coreSteps[0].body,/上门牙.*鼻子.*张口/u)
assert.match(intro4.coreSteps[1].body,/合上双唇.*鼻子.*再把嘴唇打开/u)
assert.equal(introTask(intro4,'s04-fl1').tier,'recall','in-class review is not proof of delayed recall')
for(const test of [introTask(intro1,'s01-sp1'),introTask(intro2,'s02-sp1'),introTask(intro4,'s04-sp1')]){
 assert.equal(test.checklist.length,3,test.id)
 assert.doesNotMatch(test.checklist.join(' '),/收音|敬语|语调|礼貌句尾/u,test.id)
}
assert.match(introTask(intro4,'s04-sp1').cue,/示范只读最后一个词/u)
for(const [lesson,id,source] of [[intro1,'s01-l1','licensed-demo'],[intro2,'s02-l1','tts'],
 [intro3,'s03-l1','licensed-demo'],[intro4,'s04-l1','tts'],[intro4,'s04-fl1','tts']]){
 assert.equal(introTask(lesson,id).audioSource,source,id)
}

// Solving the first transfer requires applying the taught rule to a new base.
// A pre-answer FAQ used to walk through the exact base 누 without printing
// the result 느, which the full-answer substring guard cannot catch.
const [s05Audit,s06Audit,s07Audit,s08Audit]=SPIRAL_LESSONS.slice(4,8)
const s06Transfer=s06Audit.exercises.find(x=>x.id==='s06-t1')
const assertNoSourceWalkthrough=lesson=>{
 const {exercises,...body}=lesson
 const before=exercises.slice(0,exercises.findIndex(e=>e.id==='s06-t1'))
 assert.doesNotMatch(JSON.stringify([body,before]),/누/u,'s06-t1 source was already walked through')
}
assertNoSourceWalkthrough(s06Audit)
const leakS06=structuredClone(s06Audit)
leakS06.layers.reference[0].body='把「누」下半格的短竖遮住。'
assert.throws(()=>assertNoSourceWalkthrough(leakS06),/source was already walked through/u)
assert.match(s06Transfer.prompt,/누.*ㅡ/u)
assert.equal(s06Transfer.allowHintBeforeFirst,false)
// Chinese body text teaches the cue rather than requiring Latin letters, and
// option meanings in today's lesson don't supply a delayed retrieval claim.
assert.match(s05Audit.coreSteps[2].body,/整个字母.*右边.*朝左.*短横/u)
assert.match(s07Audit.coreSteps[1].body,/舌面前部.*滑到.*一拍/u)
assert.match(s08Audit.coreSteps[1].body,/오 和 요.*ㅗ.*요 和 유.*ㅗ 和 ㅜ/u)
assert.match(s08Audit.layers.reference[0].body,/不是所有日常句都用它/u)
assert.doesNotMatch(s08Audit.layers.reference[0].body,/几乎每句/u)
for(const e of s08Audit.exercises.filter(e=>e.strand==='fluency')){
 assert.equal(e.tier,'recall',e.id+' must not call today\'s work delayed')
 assert.match(e.prompt,/不计时/u)
}
for(const l of [s05Audit,s06Audit,s07Audit,s08Audit]){
 const listen=l.exercises.find(e=>e.kind==='listen_pick_form')
 assert.equal(listen.audioSource,'tts',listen.id)
 assert.equal(listen.audioGate,true,listen.id)
 assert.doesNotMatch(listen.prompt,/[가-힣ㄱ-ㅣ]/u,listen.id+' has visible Korean answer path')
 assert.match(l.exercises.find(e=>e.kind==='speak_selfcheck').checklist.join(' '),/示范/u)
}

// S17 compares a label with its actual response, then teaches beginners
// to distinguish a bottom vowel stroke from a separate coda letter.
const s17=SPIRAL_LESSONS[16]
assert.equal(s17.code,'S17')
assert.deepEqual(s17.coreSteps[0].contrastPairs.map(([word])=>word),['우유','우유예요.'])
assert.match(s17.coreSteps[1].body,/ㅠ.*短画.*属于元音.*另一个辅音/u)
assert.match(s17.coreSteps[1].body,/ㅖ.*不写 ㅔ/u)
const assertS17BeforeTransfer=lesson=>{
 const {exercises,...body}=lesson
 const i=exercises.findIndex(e=>e.id==='s17-t1')
 assert(i>=0)
 const before=[body,exercises.slice(0,i)]
 assert.doesNotMatch(JSON.stringify(before),/나무|이에요/u,
  'S17 must not model the transfer base or the following lesson form')
}
assertS17BeforeTransfer(s17)
const exposedS17=structuredClone(s17)
exposedS17.layers.reference[0].body='用 나무 来试试看。'
assert.throws(()=>assertS17BeforeTransfer(exposedS17),/must not model/u)
assert.equal(s17.exercises.find(e=>e.id==='s17-t1').allowHintBeforeFirst,false)

// S18–S20: sound/spelling and question intent remain different; do not
// claim that remembering a familiar clip during today's lesson is spaced.
{
 const [s18,s19,s20]=SPIRAL_LESSONS.slice(17,20)
 assert.deepEqual(s18.coreSteps[0].contrastPairs.map(([word])=>word),['문','문이에요.'])
 assert.match(s18.coreSteps[0].body,/发音时.*下一格.*书写时.*下方/u)
 assert.match(s18.coreSteps[1].body,/下面的 ㅗ 和右边的 ㅏ.*一拍/u)
 assert.match(s18.coreSteps[2].body,/前一格.*不像刚才的 ㄴ/u)
 assert.doesNotMatch(JSON.stringify(s18.layers),/表意兼表音/u)
 assert.match(s19.goal,/用本课音频练习分清/u)
 assert.match(s19.coreSteps[0].body,/空一格.*下面是 ㅜ、右边是 ㅓ/u)
 assert.match(s19.layers.reference[0].body,/也可以在口语用/u)
 assert.doesNotMatch(JSON.stringify(s19.layers),/一定|几乎都|句尾都是/u)
 assert.doesNotMatch(JSON.stringify([s20.coreSteps,s20.layers]),/아니에요|你已经能听懂/u)
 const s20Audio=s20.exercises.find(e=>e.id==='s20-fl1')
 assert.equal(s20Audio.tier,'recall')
 assert.equal(s20Audio.prompt,'先听完整句，再选出它的意思。')
 assert.match(s20.layers.reference[0].body,/课内听辨不计时.*不代表隔天也能认出来/u)
 const noFutureOrAnswer=(lesson,id,pattern)=>{
  const {exercises,...body}=lesson
  const i=exercises.findIndex(e=>e.id===id)
  assert(i>=0)
  assert.doesNotMatch(JSON.stringify([body,exercises.slice(0,i)]),pattern,'no future form or protected transfer answer before attempting it')
 }
 noFutureOrAnswer(s18,'s18-t1',/물이에요/u)
 noFutureOrAnswer(s20,'s20-t1',/아니에요|아니요,? ?문이에요/u)
 const s20Seed=structuredClone(s20)
 s20Seed.layers.reference[0].body='문을 보면 아니요, 문이에요. 해요.'
 assert.throws(()=>noFutureOrAnswer(s20Seed,'s20-t1',/아니에요|아니요,? ?문이에요/u),/before attempting it/u)
}

// S21–S24: compare actual sounds without substituting another language;
// identity listening must not require knowing an unscored spelling or gender.
{
 const [a,b,c,d]=SPIRAL_LESSONS.slice(20,24)
 assert.deepEqual(a.coreSteps[2].contrastPairs.map(pair=>pair[0]),['자','사','지','시'])
 assert.doesNotMatch(JSON.stringify(a.layers),/像汉语|x\/sh/u)
 assert.match(b.coreSteps[1].body,/ㅎ 的圆圈不是收音/u)
 assert.match(b.coreSteps[2].body,/再听后面元音的音高/u)
 assert.doesNotMatch(JSON.stringify(b.layers),/像英文|不送气|非常轻/u)
 assert.match(c.coreSteps[2].body,/只认出这份身份，不考拼写/u)
 assert(!c.exercises.find(e=>e.id==='s23-l1').options.some(o=>/[她他]叫/u.test(o.label)))
 assert.match(c.layers.reference[0].body,/这不等于自动翻译姓名/u)
 assert.deepEqual(d.coreSteps[1].contrastPairs.map(pair=>pair[0]),['안녕하세요.','저는 미나예요.','만나서 반갑습니다.'])
 assert.doesNotMatch(JSON.stringify([d.coreSteps,d.layers]),/几乎都会|반가워요|一口气说完/u)
 const item=d.exercises.find(e=>e.id==='s24-fl1')
 assert.equal(item.tier,'recall')
 assert.doesNotMatch(item.prompt,/立刻|隔天|第六单元/u,'reuse the neutral prompt on the due-review route')
 const clearBeforeTransfer=lesson=>{
  const {exercises,...body}=lesson
  assert.doesNotMatch(JSON.stringify([body,exercises.slice(0,exercises.findIndex(e=>e.id==='s23-t1'))]),/유나/u)
 }
 clearBeforeTransfer(c)
 const seeded=structuredClone(c)
 seeded.layers.reference[0].body='示范另外一个姓名 유나。'
 assert.throws(()=>clearBeforeTransfer(seeded),{code:'ERR_ASSERTION'})
}

// S25–S28: what the learner hears, writes, and earns credit for are separate.
{
 const [a,b,c,d]=movements(['S25','S26','S27','S28'])
 assert.deepEqual(a.coreSteps[2].contrastPairs.map(pair=>pair[0]),['고','코','바','파'])
 assert.match(a.coreSteps[1].body,/第一格和第三格.*不是收音/u)
 assert.match(b.coreSteps[1].body,/双写的字母只占.*一个起音位/u)
 assert.doesNotMatch(JSON.stringify([a,b]),/先憋紧喉部|第一声里的|三组送气|几乎全用/u)
 assert.match(c.coreSteps[2].body,/ㅒ.*ㅞ.*ㅚ/u)
 assert.match(c.layers.reference[0].body,/同一字格内.*也允许读/u)
 assert.doesNotMatch(JSON.stringify(c),/已经发生元音合流|读 ui/u)
 assert.doesNotMatch(JSON.stringify(d),/动词永远站句末|全部动词变形/u)
 const t=d.exercises.find(e=>e.id==='s28-t1')
 assert.equal(t.tier,'recall','the exact legacy #71 answer is already exposed outside the Spiral route')
 assert.ok(readFileSync('src/course.js','utf8').includes(t.orthography))
 assert.equal(t.allowHintBeforeFirst,false)
 assert.doesNotMatch(JSON.stringify([d.coreSteps,d.layers,d.vocabNew]),/모자를\s*봐요/u)
 const item=d.exercises.find(e=>e.id==='s28-fl1')
 assert.equal(item.tier,'recall','reusing the demonstrated sentence cannot establish fluency')
 assert.equal(item.audioText,d.coreSteps[1].word)
}

// S29–S32: sound vs spelling and known examples vs timed/independent evidence.
{
 const [a,b,c,d]=movements(['S29','S30','S31','S32'])
 assert.match(a.coreSteps[1].body,/停时.*ㅅ.*ㅌ.*\[ㄷ\]/u)
 assert.match(a.coreSteps[2].body,/七种.*下一格/u)
 assert.match(b.coreSteps[1].body,/밭을.*\[바치\].*腭化/u)
 assert.match(b.layers.deepDive[0].body,/黏着成分.*不把这条用到所有相邻/u)
 assert.match(c.coreSteps[0].body,/后格原写 ㅂ.*\[ㅃ\].*不把 ㅃ 写进去/u)
 assert.match(c.coreSteps[1].body,/前一格的收尾/u)
 assert.match(c.coreSteps[2].body,/标准读音是 \[감사함니다\]/u)
 assert.match(d.coreSteps[1].body,/穿（鞋）.*\[신꼬\].*名词.*\[신고\]/u)
 for(const id of ['s32-fl1','s32-fl2']){
  const item=d.exercises.find(e=>e.id===id)
  assert.equal(item.tier,'recall')
  assert.doesNotMatch(item.prompt,/立刻|流利度/u)
 }
 assert.doesNotMatch(JSON.stringify([a,b,c,d]),/全韩国人都读|你已经掌握|自动读紧|原封不动滑到/u)
}

// S33–S36: one coherent order, standard sound variants, and no false transfer.
{
 const [a,b,c,d]=movements(['S33','S34','S35','S36'])
 const t=a.exercises.find(e=>e.id==='s33-t1')
 assert.equal(t.tier,'recall','the exact answer is in the legacy course and guide')
 assert.ok(readFileSync('src/course.js','utf8').includes(t.orthography))
 assert.ok(readFileSync('src/guide.js','utf8').includes(t.orthography))
 assert.match(a.coreSteps[0].body,/空一格写 주세요/u)
 assert.match(a.layers.traps[0].counterExample,/물이에요.*说明.*물 주세요.*请求/u)
 assert.match(a.layers.traps[0].body,/告诉别人是什么.*차예요\./u)
 assert.match(b.coreSteps[0].body,/홍차.*没.*收音/u)
 assert.match(c.layers.deepDive[0].body,/\[ㅂ\].*\[ㅃ\].*都符合标准/u)
 assert.doesNotMatch(c.layers.deepDive[0].body,/自动紧音化/u)
 assert.match(d.coreSteps[0].body,/아이스 커피 주세요.*녹차예요.*第②步原样/u)
 assert.doesNotMatch(d.coreSteps[0].body,/녹차 주세요/u)
 assert.ok(d.exercises.filter(e=>e.audioGate).every(e=>e.tier==='recall'&&!/立刻|流利度/.test(e.prompt)))
 // Gate the choices on audio, and do not give away the answer category in the instruction.
 const menuPrompt=c.exercises.find(e=>e.id==='s35-l1').prompt
 assert.match(menuPrompt,/菜单上的一项/u)
 assert.doesNotMatch(menuPrompt,/食物|菜名|饮品|紫菜包饭|김밥/u)
 for(const id of ['s36-fl1','s36-fl2']){
  const item=d.exercises.find(e=>e.id===id)
  assert.equal(item.audioSource,'tts')
  assert.doesNotMatch(item.prompt,/招呼|道歉|介绍|点单|绿茶|冰咖啡|服务员/u,id)
 }
 const repair=d.exercises.find(e=>e.id==='s36-sp1')
 assert.equal(repair.tier,'guided')
 assert.match(repair.prompt,/绿茶.*不是.*原样点一次冰咖啡.*道谢/u)
 assert.equal(repair.modelText,d.coreSteps[0].word)
 assert.match(repair.cue,/只读点单句/u)
}

// S37–S44: distinguish units and rehearsed answers across both public routes.
{
 const [a,b,c,d,e,f,g,h]=movements(['S37','S38','S39','S40','S41','S42','S43','S44'])
 const oldStage1=readFileSync('src/stages/stage-1.js','utf8')
 for(const [lesson,id] of [[a,'s37-t1'],[e,'s41-t1']]){
  const item=lesson.exercises.find(e=>e.id===id)
  assert.equal(item.tier,'recall')
  assert.ok(oldStage1.includes(item.orthography),'same answer already exists in the other public route')
  assert.equal(item.allowHintBeforeFirst,false)
 }
 for(const lesson of [d,h]) assert.ok(lesson.exercises.filter(e=>e.audioGate).every(e=>e.tier==='recall'))
 assert.match(a.layers.reference[0].body,/한 잔.*2잔.*不.*连起来/u)
 assert.match(b.coreSteps[1].body,/삼천.*원.*3,000/u)
 assert.match(c.coreSteps[0].body,/이거.*这个.*마.*没有收音.*예요/u)
 // Do not give this exact two-part recognition answer in the optional trap.
 const priceTrap=c.layers.traps.find(t=>t.id==='s39-unit').body
 assert.ok(!/两杯|두 잔/u.test(priceTrap)||!/四千|4,000|사천 원/u.test(priceTrap),'S39 trap must use a different quantity or amount')
 assert.match(b.exercises.find(e=>e.id==='s38-l1').prompt,/刚练过.*不是陌生报价测试/u)
 assert.match(d.exercises.find(e=>e.id==='s40-sp1').cue,/只读点单句.*S39 第 2 步.*S12 第 1 步/u)
 assert.doesNotMatch(d.exercises.find(e=>e.id==='s40-fl2').prompt,/问句|问价|问什么|点单/u,'S40 second listening question must not name its answer category')
 assert.doesNotMatch(d.coreSteps[0].body,/听力题只练点单与问价/u,'S40 must not preview both listening answer categories')
 assert.match(e.coreSteps[1].body,/삼십.*분.*반 不需要再接 분/u)
 assert.match(e.layers.reference[0].body,/두시 삼십분 也允许.*한 잔 是普通数量/u)
 assert.match(d.layers.reference[0].body,/第 148 课练电话号码.*第 149 课练/u)
 assert.match(f.coreSteps[1].body,/晚上八点结束/u)
 assert.match(f.exercises.find(e=>e.id==='s42-c1').prompt,/每日.*没有另外安排休息或停业/u)
 assert.match(g.coreSteps[1].body,/钟点单位 시 后.*만나요.*见面/u)
 assert.match(f.coreSteps[1].body,/오전 9시부터 오후 8시까지/u)
 assert.doesNotMatch(f.coreSteps[1].body,/오전 10시 ~ 오후 6시/u)
 assert.match(f.vocabNew.find(v=>v.word==='오후').meaning,/包括晚上/u)
 assert.match(f.coreSteps[1].contrastPairs.find(([term])=>term==='오후')[1],/也可到晚上/u)
 assert.match(f.layers.reference[0].body,/包括晚上/u)
 assert.match(h.coreSteps[0].body,/第一条.*第二条各自播放.*不用凭上一条猜下一条/u)
 const fl2=h.exercises.find(t=>t.id==='s44-fl2')
 assert.doesNotMatch([h.title,h.goal,h.coreSteps[0].body,fl2.prompt].join(' '),/今天下午一点|去咖啡店|地点|准备去哪|练过的动作/u)
 assert.equal(fl2.audioText,'카페에 가요.')
 assert.equal(fl2.correctIndex,0)
 assert.deepEqual(fl2.options.map(opt=>opt.label),['去咖啡店','点两杯咖啡','自我介绍'])
 assert.doesNotMatch(JSON.stringify([a,b,c,d,e,f,g,h]),/全韩国商店通用|3 分钟就能认全|一耳朵听清|真实语音.*立刻/u)
}

// S45–S48: device-specific input and honest results for already-heard clips.
{
 const [a,b,c,d]=movements(['S45','S46','S47','S48'])
 assert.match(a.coreSteps[0].body,/键位.*Shift（上档键）.*手机/u)
 assert.match(a.coreSteps[2].body,/Shift.*R.*松开 Shift.*L/u)
 assert.match(b.coreSteps[1].body,/韩文字.*不是价签.*半角句号/u)
 assert.match(b.layers.traps[0].body,/单独的 ㄴ.*A、N、S、D、L 重新打/u)
 assert.match(d.layers.deepDive[0].body,/熟题做对.*不当成第一次听陌生材料/u)
 assert.match(c.coreSteps[1].body,/菜单的标价按杯.*单价还是合计/u)
 assert.match(d.coreSteps[0].body,/待补听辨.*不等于陌生材料的独立听说/u)
 for(const [l,id,source] of [[c,'s47-l1','s38-l1'],[d,'s48-fl1','s43-l1']]){
  const item=l.exercises.find(e=>e.id===id)
  const demonstrated=SPIRAL_LESSONS.flatMap(l=>l.exercises).find(e=>e.id===source)
  assert.equal(item.audioText,demonstrated.audioText)
  assert.equal(item.tier,'recall')
  assert.equal(item.audioSource,'tts')
  assert.ok(item.audioGate)
 }
}

// 4. Pedagogical regression checks: S11/S12/S24 chunkOnly; no 요유 or 뫙
for(const id of ['s11-greet-annyeong','s12-greet-thanks','s24-self-intro-scene']){
 const l=SPIRAL_LESSONS.find(x=>x.lessonId===id)
 assert.equal(l.chunkOnly,true,id+' must be chunkOnly')
 assert.ok(!l.exercises.some(e=>e.kind==='spell'),id+' must NOT force spelling of untaught letters')
}
const s08=SPIRAL_LESSONS.find(x=>x.lessonId==='s08-glide-yo')
assert.ok(s08.exercises.some(e=>e.tier==='recall'&&e.answer==='요요'))
assert.ok(!JSON.stringify(s08).includes('요유'))
const s18=SPIRAL_LESSONS.find(x=>x.lessonId==='s18-copula-closed')
assert.ok(s18.exercises.some(e=>e.tier==='recall'&&e.answer==='왕'))
assert.ok(!JSON.stringify(s18).includes('뫙'))

// Protect the full legacy correction even when S34 splits it across fields
// or puts it into a feedback, cue or audio-only string.
const s34=SPIRAL_LESSONS.find(l=>l.code==='S34')
const oldOrder=runInNewContext(readFileSync('src/course.js','utf8')+'\n;course[32].write[1]')
const plain=t=>t.normalize('NFC').replace(/[^가-힣]/gu,'')
assert.ok(!plain(JSON.stringify(s34)).includes(plain(oldOrder)),'S34 exposes the old lesson 33 production')
assert.equal(s34.exercises.find(e=>e.kind==='speak_selfcheck').modelText,s34.word)

// The first independent combination must not have been shown earlier,
// including an earlier lesson's answer key, an optional drawer or the goal.
function checkSpiralExposure(lessons){
 let seen=''
 for(const {exercises,...body} of lessons){
  seen+=plain(JSON.stringify(body))
  for(const e of exercises){
   if(e.tier==='transfer'){
    const key=plain(e.answer||e.audioText)
    assert(key&&!seen.includes(key),e.id+': exposed before this exercise')
   }
   seen+=plain(JSON.stringify(e))
  }
 }
}
checkSpiralExposure(SPIRAL_LESSONS)
const badGoal=structuredClone(SPIRAL_LESSONS)
badGoal[2].goal+='「노」'
assert.throws(()=>validateV2Unit(badGoal.slice(0,4)),/leaked/)
assert.throws(()=>checkSpiralExposure(badGoal),/s03-t1: exposed/)
const badFaq=structuredClone(SPIRAL_LESSONS)
badFaq[14].layers.reference[0].body+='물 이에요.'
assert.throws(()=>checkSpiralExposure(badFaq),/s18-t1: exposed/)
for(const lesson of SPIRAL_LESSONS){
 const edition=vmCtx.HangulSpiralPilot.skillEdition
 assert.equal(edition(lesson,'listen'),lesson.edition)
 assert.equal(edition(lesson,'read'),lesson.edition)
 assert.equal(edition(lesson,'write'),['S03','S18'].includes(lesson.code)?2:lesson.edition)
}

// S48 asks for the bill, not the menu price. Both amounts must be taught in S38.
const bill=SPIRAL_LESSONS.find(l=>l.code==='S48').exercises.find(e=>e.id==='s48-c1')
const prices=SPIRAL_LESSONS.find(l=>l.code==='S38').coreSteps.flatMap(s=>s.contrastPairs||[])
const amount=won=>prices.find(([,zh])=>zh===won.toLocaleString('en-US')+' 韩元')?.[0]
const unitPrice=Number(bill.prompt.match(/([0-9,]+)원/)?.[1].replaceAll(',',''))
assert.match(bill.prompt,/两杯.*总价/)
assert.ok(amount(unitPrice)&&amount(unitPrice*2),'S48: use a taught price for both one and two cups')
assert.match(bill.prompt,/아이스 커피/)
const correctLabel='아이스 커피 두 잔 주세요. / '+amount(unitPrice*2)
assert.equal(bill.options[bill.correctIndex].label,correctLabel,'S48: two cups cost twice the menu price')
assert.equal(bill.options.filter(o=>o.label===correctLabel).length,1)
assert.match(bill.options[bill.correctIndex].why,/两杯.*总价/)

// S45 builds five known words. Validate their physical-key paths independently
// of the site's jamo decomposition and distinguish Shift from an ordinary key.
const ime45=SPIRAL_LESSONS.find(l=>l.code==='S45')
const ime46=SPIRAL_LESSONS.find(l=>l.code==='S46')
const guided=ime45.exercises.filter(e=>e.kind==='spell')
const forms=ime46.exercises.filter(e=>e.kind==='spell'&&e.orthography)
assert.deepEqual(guided.map(e=>e.answer),['아이','커피','토끼','돼지','의자'])
assert.deepEqual(forms.map(e=>e.orthography),['빵이 커요.','빵을 봐요.','물을 주세요.'])
const taughtLetters=SPIRAL_LESSONS.slice(0,44).map(l=>l.add).join('')
const {spell}=runInNewContext(readFileSync('src/engine.js','utf8')+'\n;({spell})')
const keys={D:'ㅇ',K:'ㅏ',L:'ㅣ',Z:'ㅋ',J:'ㅓ',V:'ㅍ',X:'ㅌ',H:'ㅗ','Shift+R':'ㄲ',E:'ㄷ',O:'ㅐ',W:'ㅈ',M:'ㅡ'}
for(const [idx,item] of guided.entries()){
 assert.equal(item.tier,'guided')
 assert.equal(item.modelWord,item.answer)
 const path=['D K D L','Z J V L','X H Shift+R L','E H O W L','D M L W K'][idx].split(' ')
 assert.equal(path.map(k=>keys[k]).join('').replace('ㅗㅐ','ㅙ').replace('ㅡㅣ','ㅢ'),spell(item.answer))
 assert.deepEqual(item.prompt.match(/(?:Shift )?[A-Z](?![a-z])/g).map(k=>k.trim()),path.map(k=>k.replace('Shift+','')))
}
for(const item of [...guided,...ime46.exercises.filter(e=>e.kind==='spell')]){
 assert.equal(item.checkSpacing,true)
 assert.equal(item.checkPunctuation,true)
 for(const key of spell(item.answer)){
  assert(taughtLetters.includes(key),item.id+': untaught key '+key)
  assert(item.padLetters.includes(key),item.id+': not solvable with the fallback keypad')
 }
}
for(const item of forms){
 assert.match(item.orthography,/^(빵|물)(이|을) [가-힣]+\.$/u)
 assert(!item.prompt.includes(item.answer))
 assert(!item.prompt.includes(item.orthography))
}
const newRequest=forms[2]
assert.equal(newRequest.tier,'transfer')
assert.equal(newRequest.changeType,'condition')
assert.equal(newRequest.allowHintBeforeFirst,false)
const inScope=SPIRAL_LESSONS.slice(0,46).map(l=>({...l,exercises:l.exercises.filter(e=>e!==newRequest)}))
assert(!JSON.stringify(inScope).replace(/[^가-힣]/gu,'').includes(newRequest.answer),'request form leaks in earlier teaching')

// 5. Verify 100% of audio references across S01-S48 AND R01-R18 exist on disk as >1KB MP3s
const appSrc=readFileSync('src/app.js','utf8')
const {clipPath,practiceAudioSource}=runInNewContext(
 appSrc.slice(appSrc.indexOf('const speechClips='),appSrc.indexOf('let currentClip='))+
 '\n;({clipPath,practiceAudioSource})'
)
const audioTexts=new Set()
for(const l of SPIRAL_LESSONS){
 audioTexts.add(l.word)
 for(const st of l.coreSteps){
  audioTexts.add(st.word)
  for(const [w] of st.contrastPairs||[])audioTexts.add(w)
 }
 for(const ex of l.exercises){
  if(ex.kind==='listen_pick_form'||ex.kind==='listen_pick_meaning'){
   // All current MP3s are either the licensed demonstration bank or generated speech.
   const expected=clipPath(ex.audioText).startsWith('./audio/ko/')?'tts':'licensed-demo'
   assert.equal(ex.audioSource,expected,ex.id+': wrong practice source or unsupported blind-listening claim')
   assert.equal(practiceAudioSource(ex.audioText),expected,ex.id+': random practice source drift')
  }
  if(ex.audioText)audioTexts.add(ex.audioText)
  if(ex.modelText)audioTexts.add(ex.modelText)
  if(ex.modelWord)audioTexts.add(ex.modelWord)
  if(ex.kind==='spell'){
   // Every solved item, including a transfer task, offers an exact audio replay.
   const written=ex.orthography||ex.answer,spoken=ex.audioWord||written
   assert.equal(written.replace(/[ .,?]/gu,''),ex.answer,ex.id+': spelling slots do not match the written form')
   assert.match(written,/^[가-힣]+(?:,? [가-힣]+)*[.?]?$/u,ex.id+': not an orthographic answer')
   assert.equal(spoken,written,ex.id+': never substitute a similar word or another sentence')
   audioTexts.add(spoken)
  }
 }
}
for(const c of REF_CLINICS){
 audioTexts.add(c.word)
 for(const ex of c.examples)audioTexts.add(ex.word)
}
const missingAudio=[]
for(const text of audioTexts){
 const p=clipPath(text).split('?')[0]
 try{
  if(statSync(p).size<=1024)missingAudio.push(text)
 }catch{missingAudio.push(text)}
}
assert.deepEqual(missingAudio,[],'Missing audio files: '+missingAudio.join(', '))

const maxL1=Math.max(...stats.map(s=>s.maxLayer1))
console.log(`OK · Full Stage 0 Spiral (S01–S48, 12 units, max Layer 1 = ${maxL1} zh chars <= 350) + 18 Reference Clinics (R01–R18), all Four Strands, 4-tier anti-leak, ${audioTexts.size} verified MP3s`)
