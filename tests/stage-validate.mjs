// Node >=20，独立引擎 / 课程合同检查，不修改清单、页面或读者记录。
// node tests/stage-validate.mjs --contract-only：仅允许阶段 0A/B 和独立测试样本。
// node tests/stage-validate.mjs：根据实际发布文件核验完整单元；不偷偷承认后续草稿。
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {legacyIndex,validateStage1} from './lib/stage-contract.mjs'
import {checkFixture,checkBlindBoundary} from './fixtures/stage-v2-sample.mjs'

const root=new URL('../',import.meta.url)
const at=name=>new URL(name,root)
const read=name=>readFileSync(at(name),'utf8')
const exists=name=>existsSync(at(name))
const plain=value=>JSON.parse(JSON.stringify(value))
const args=process.argv.slice(2)
assert(args.length===0||(args.length===1&&args[0]==='--contract-only'),'unknown validator flag')

function checkPacket(stage,first,last){
 const packet=JSON.parse(read('stages/'+stage+'.json'))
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
const packets=[...checkPacket('stage-0a',1,76),...checkPacket('stage-0b',77,116)]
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
const prior=legacyIndex(legacy)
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
 const {lessons}=await import(at(src).href)
 assert(Array.isArray(lessons)&&lessons.length>=5,'partial first unit')
 const released=checkPacket('stage-1',117,116+lessons.length)
 assert.deepEqual(lessons,released,'compiled stage 1 must match the entire authoring source')
 const stats=validateStage1(released,prior)
 const {checkUnitOne,testMutations}=await import('./lib/u1-01.mjs')
 checkUnitOne(released.slice(0,5),prior)
 testMutations(released.slice(0,5),prior)
 // 添加一个已核准的完整单元时，必须同批添加其语义白名单与随堂目标断言。
 assert.equal(released.length,5,'register and validate the next full unit before release')
 console.log('v2: stage 0 packets match sources; Stage 1 Unit 1.1 contract and adversarial probes passed',stats)
}
