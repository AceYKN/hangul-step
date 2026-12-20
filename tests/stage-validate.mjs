// Node >=20，独立引擎 / 课程合同检查，不修改清单、页面或读者记录。
// node tests/stage-validate.mjs --contract-only：仅允许阶段 0A/B 和独立测试样本。
// node tests/stage-validate.mjs：根据实际发布文件核验完整单元；不偷偷承认后续草稿。
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {legacyIndex,validateStage1} from './lib/stage-contract.mjs'
import {foundationRows,stageOnePlan,checkStageOneDependencies} from './lib/stage1-prerequisites.mjs'
import {validExample,checkFixture,checkBlindBoundary} from './fixtures/stage-v2-sample.mjs'

const root=new URL('../',import.meta.url)
const at=name=>new URL(name,root)
const read=name=>readFileSync(at(name),'utf8')
const exists=name=>existsSync(at(name))
const plain=value=>JSON.parse(JSON.stringify(value))
const args=process.argv.slice(2)
assert(args.length===0||(args.length===1&&args[0]==='--contract-only'),'unknown validator flag')

function checkPacket(stage,first,last,file='stages/'+stage+'.json'){
 const packet=JSON.parse(read(file))
 const {lessons,...metadata}=packet
 assert.deepEqual(metadata,{schema:2,stage,first,last},stage+' header')
 assert(Array.isArray(lessons)&&lessons.length===last-first+1,stage+' count')
 return lessons
}
const legacy=plain(runInNewContext(
 read('src/course.js')+'\n'+read('src/guide.js')+'\n;({course,guides,studyMaps,wrongStepByChoice,writingFormats})'
))
assert.equal(legacy.course.length,116,'finish stage 0 before validating stage 1')
assert.equal(legacy.guides.length,116)
const publication=exists('curriculum-publication.json')?(await import('../lib/curriculum-publication.mjs')).compilePublishedSite().publication:null
const packets=[
 ...checkPacket('stage-0a',1,76,publication?.stage0?.['stage-0a']),
 ...checkPacket('stage-0b',77,116,publication?.stage0?.['stage-0b'])
]
for(const [i,entry]of packets.entries()){
 const guide=legacy.guides[i],id=guide.id
 const {requires}=guide
 assert(requires.every(n=>Number.isInteger(n)&&n>=1&&n<=i)&&new Set(requires).size===requires.length,'old prerequisite graph: '+id)
 assert.deepEqual(entry,{
  course:legacy.course[i],guide,
  studyMaps:legacy.studyMaps[id]??null,
  wrongStepByChoice:legacy.wrongStepByChoice[id]??null,
  writingFormats:legacy.writingFormats[id]??null
 },'packaged v1 row '+(i+1))
}
legacy.workshops=plain(runInNewContext(
 read('src/blind.js')+'\n'+read('src/stage-zero.js')+'\n;({earPractice,timedPractice,stageDictation,stageKeyboard,typingModels})'
))
legacy.foundation=foundationRows()
const prior=legacyIndex(legacy)
assert.equal(prior.ids.size,116,'S/R must not renumber the legacy course')
const plan=stageOnePlan(prior.foundationIds)
const probe=structuredClone(validExample)
Object.assign(probe,structuredClone(plan.get(117)))
assert.deepEqual(probe.prerequisites,['s28-first-verbs','s48-stage0-capstone'])
assert.deepEqual(plan.get(118).prerequisites,['s28-first-verbs','ref-p04-h-aspiration',probe.lessonId])
checkStageOneDependencies([probe],plan)
validateStage1([probe],prior)
assert.throws(()=>validateStage1([{...probe,prerequisites:['s99-nonexistent']}],prior),/unknown or forward/)
assert.throws(()=>validateStage1([{...probe,lessonId:'s28-first-verbs'}],prior),/lessonId/)
for(const prerequisites of [['object-eul','stage0-capstone'],['s28-first-verbs'],['s28-first-verbs','s48-stage0-capstone','ref-p04-h-aspiration']]){
 assert.throws(()=>checkStageOneDependencies([{...probe,prerequisites}],plan),/exact prerequisites/)
}
const exposed=structuredClone(probe)
exposed.production.accepted=['내일 오후 두 시에 만나요.']
assert.throws(()=>validateStage1([exposed],prior),/foundation field exposes #117/)
checkFixture(validateStage1,prior)
checkBlindBoundary(validateStage1,prior)
const src='src/stages/stage-1.js',file='stages/stage-1.json'
const beyond=readdirSync(at('stages/')).filter(name=>/^stage-[1-9]/u.test(name))
assert(beyond.every(name=>name==='stage-1.json'),'a later stage is missing its validator')
if(args.includes('--contract-only')||(!exists(src)&&!exists(file))){
 assert(!exists(src)&&!exists(file)&&!exists('src/stages/stage-1/'),'stage 1 content must stay out of an engine-only build')
 console.log('v2 contract only: stage 0 sources = both static packets (116); synthetic positive/negative checks passed; zero Stage 1 lessons evaluated.')
}else{
 assert(exists(src)&&exists(file),'expected both approved stage 1 source and package')
 assert(publication,'published Stage 1 needs a tracked publication policy')
 const {lessons}=await import(at(src).href)
 assert(Array.isArray(lessons)&&lessons.length>=5,'partial first unit')
 const released=checkPacket('stage-1',117,116+lessons.length,publication.stage1)
 assert.deepEqual(lessons,released,'compiled stage 1 must match the entire authoring source')
 checkStageOneDependencies(released,plan)
 const stats=validateStage1(released,prior)
 const {checkUnitOne,testMutations}=await import('./lib/u1-01.mjs')
 checkUnitOne(released.slice(0,5),prior)
 testMutations(released.slice(0,5),prior)
 const {checkUnitTwo,testUnitTwoMutations}=await import('./lib/u1-02.mjs')
 checkUnitTwo(released.slice(5,10),prior)
 testUnitTwoMutations(released,prior)
 const {checkUnitThree,testUnitThreeMutations}=await import('./lib/u1-03.mjs')
 checkUnitThree(released.slice(10,15))
 testUnitThreeMutations(released)
 const {checkUnitFour,testUnitFourMutations}=await import('./lib/u1-04.mjs')
 checkUnitFour(released.slice(15,20))
 testUnitFourMutations(released)
 const {checkUnitFive,testUnitFiveMutations}=await import('./lib/u1-05.mjs')
 checkUnitFive(released.slice(20,26))
 testUnitFiveMutations(released)
 const {checkUnitSix,testUnitSixMutations}=await import('./lib/u1-06.mjs')
 checkUnitSix(released.slice(26,31))
 testUnitSixMutations(released)
 const {checkUnitSeven,testUnitSevenMutations}=await import('./lib/u1-07.mjs')
 checkUnitSeven(released.slice(31,39))
 testUnitSevenMutations(released)
 const {checkUnitEight,testUnitEightMutations}=await import('./lib/u1-08.mjs')
 checkUnitEight(released.slice(39,46))
 testUnitEightMutations(released)
 const {checkUnitNine,testUnitNineMutations}=await import('./lib/u1-09.mjs')
 checkUnitNine(released.slice(46,51))
 testUnitNineMutations(released)
 const {checkUnitTen,testUnitTenMutations}=await import('./lib/u1-10.mjs')
 checkUnitTen(released.slice(51,57))
 testUnitTenMutations(released)
 // 添加一个已核准的完整单元时，必须同批添加其语义白名单与随堂目标断言。
 const {checkUnitEleven,testUnitElevenMutations}=await import('./lib/u1-11.mjs')
 checkUnitEleven(released.slice(57,63))
 testUnitElevenMutations(released)
 const {checkUnitTwelve,testUnitTwelveMutations}=await import('./lib/u1-12.mjs')
 checkUnitTwelve(released.slice(63,71))
 testUnitTwelveMutations(released)
 const {checkUnitThirteen,testUnitThirteenMutations}=await import('./lib/u1-13.mjs')
 checkUnitThirteen(released,prior)
 testUnitThirteenMutations(released,prior)
 const {checkUnitFourteen,testUnitFourteenMutations}=await import('./lib/u1-14.mjs')
 checkUnitFourteen(released,prior)
 testUnitFourteenMutations(released)
 // Original unrecorded #206 scripts stay in the private authoring gate.
 // Validate the real public projection, which must omit them, separately.
 const {checkPackagedUnitFifteen}=await import('./lib/u1-15-release.mjs')
 checkPackagedUnitFifteen(released)
 assert.equal(released.length,90,'register and validate the next complete stage before release')
 console.log('v2: stage 0 packets match sources; Stage 1 Units 1.1–1.15 contract and adversarial probes passed',stats)
}
