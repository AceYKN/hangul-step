// The hosted build must never rely on the VM fixture with all chapters loaded.
import assert from 'node:assert/strict'
import {createHash,webcrypto} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {compileSite} from '../lib/site-build.mjs'

const {v1Manifest:manifest,packets,html}=compileSite()
const read=name=>readFileSync('src/'+name+'.js','utf8')
const factory=runInNewContext(read('stage-loader')+'\n;createStageStore',{crypto:webcrypto,TextDecoder})
const copy=data=>JSON.parse(JSON.stringify(data))
const digest=data=>createHash('sha256').update(data).digest('hex')
const [a,b]=manifest.published
const N=manifest.lessons.length
const bodies=new Map([a,b].map(p=>[p.url,packets[p.stage+'.json']]))
const get=async path=>{
 assert(bodies.has(path))
 return new TextEncoder().encode(bodies.get(path)).buffer
}
const make=(request=get,listing=copy(manifest))=>factory(listing,request)
const sums=listing=>listing.map(x=>[x.stage,x.first,x.last])
assert.deepEqual(sums(manifest.published),[['stage-0a',1,76],['stage-0b',77,N]])
assert.deepEqual(sums(manifest.planned),[
 ['stage-2',207,302],['stage-3',303,402],['stage-4',403,498],
 ['stage-5',499,590],['stage-6',591,666]])
assert(manifest.planned.every(p=>!('url'in p)))
const stageOne=JSON.parse(packets['stage-1.json'])
assert.equal(stageOne.last,206,'all of Stage 1 fits the approved packet')
assert.equal(manifest.planned[0].stage,'stage-2','completed Stage 1 has no separate plan or duplicate lessons')
assert.equal(stageOne.last+1,manifest.planned[0].first,'no overlap or hole at the unpublished Stage 2 boundary')
assert(!packets['stage-2.json'],'Stage 2 remains an outline, not a downloadable packet')
assert(!html.includes(read('guide'))&&!html.includes(read('course'))&&!html.includes('stage-1.json'))
for(const r of manifest.lessons)assert.deepEqual(Object.keys(r),[
 'lessonId','edition','title','word','meaning','ja','add','goal','stepCount','checkCount','revisitCount','extraCount'])
for(const p of [a,b]){
 const body=bodies.get(p.url)
 assert(!html.includes(body))
 assert.equal(Buffer.byteLength(body),p.bytes)
 assert.equal(digest(body),p.sha)
}
for(const mutate of [
 x=>x.schema++,x=>x.published[1].first--,x=>x.published[1].last--,x=>x.published[0].url='https://example.com',
 x=>x.published[0].stage='stage-1',x=>x.published.push({stage:'stage-1',first:117,last:121})
]){
 const invalid=copy(manifest)
 mutate(invalid)
 assert.throws(()=>make(get,invalid))
}
const requests=[]
const lazy=make(path=>{requests.push(path);return get(path)})
assert(Object.isFrozen(lazy.manifest.lessons[0])&&Object.isFrozen(lazy.manifest.published[1]))
for(const n of [-1,N,116,665,'1',null,0.3])await assert.rejects(lazy.load(n))
assert.deepEqual(requests,[])
const intro=lazy.load(75)
assert.equal(lazy.load(0),intro)
assert.equal(lazy.ready(75),false)
assert.equal(lazy.course[0].steps,undefined)
await intro
await lazy.load(38)
assert.deepEqual(requests,[a.url])
assert(lazy.ready(0)&&lazy.ready(75)&&!lazy.ready(76))
assert.equal(lazy.guides[76],undefined)
await lazy.load(N-1)
assert.deepEqual(requests,[a.url,b.url])
assert(lazy.ready(76)&&lazy.ready(N-1))
const old=runInNewContext([read('course'),read('guide'),'({course,guides,studyMaps,wrongStepByChoice,writingFormats})'].join('\n;'))
for(const key in old)assert.deepEqual(copy(lazy[key]),copy(old[key]),key+' changed after lazy loading')

// A retry must get a new promise. A late error at the last lesson must
// neither expose the first lesson of the failing stage nor evict the other.
const body=bodies.get(b.url)
for(const fail of [
 async()=>{throw Error('offline')},async()=>new TextEncoder().encode('<!doctype html>').buffer,
 async()=>new TextEncoder().encode(body.slice(0,-1)).buffer,async()=>new TextEncoder().encode(body.slice(0,-1)+' ').buffer
]){
 let n=0
 const book=make(url=>url===b.url&&n++===0?fail():get(url))
 await book.load(0)
 const broken=book.load(76)
 assert.equal(book.load(N-1),broken)
 await assert.rejects(broken)
 assert(book.ready(0)&&!book.ready(76))
 assert.equal(book.course[76].checks,undefined)
 await book.load(N-1)
 assert(n===2&&book.ready(76))
}
const mutations=[
 p=>p.schema++,p=>p.stage='stage-1',p=>p.first--,p=>p.last++,p=>p.lessons.reverse(),
 p=>p.lessons.pop(),p=>p.lessons.at(-1).course.lessonId='another-id',p=>p.lessons.at(-1).guide.id='another-id',
 p=>p.lessons.at(-1).course.steps.pop(),p=>p.lessons.at(-1).course.checks.pop(),
 p=>p.lessons.at(-1).course.revisit.pop(),p=>p.lessons.at(-1).guide.variants.pop()
]
for(const mutate of mutations){
 const packet=JSON.parse(body)
 mutate(packet)
 const changed=JSON.stringify(packet),listing=copy(manifest),spec=listing.published[1]
 spec.sha=digest(changed)
 spec.url='./stages/stage-0b.json?v='+spec.sha.slice(0,16)
 spec.bytes=Buffer.byteLength(changed)
 const book=make(async()=>new TextEncoder().encode(changed).buffer,listing)
 await assert.rejects(book.load(76))
 assert(!book.ready(76)&&!book.ready(N-1))
 assert.equal(book.course[76].steps,undefined)
 assert.equal(book.guides[76],undefined)
 assert.deepEqual(Object.keys(book.studyMaps),[])
}

// Compare a full-source restore with the actual data available before the
// first request. Every old lesson number and each old quiz slot is covered.
const engine=data=>runInNewContext(read('engine')+'\n;({restore,nextExtra,question,firstExtra,attemptKey})',{...data})
const full=engine(old),cold=make(),bootstrap=engine(cold)
const complete=()=>({round:3,due:0})
const records=Array.from({length:N},complete)
const roundtrip=(api,session)=>copy(api.restore(JSON.stringify(session)))
const loaded=engine(lazy)
for(let i=0;i<N;i++){
 const l=old.course[i]
 const sample={records:records.slice(0,i),step:l.steps.length+3,mistakes:[i+':2',i+':3',i+':8000']}
 for(const step of [0,1,l.steps.length+3,l.steps.length+4]){
  const s={...sample,step}
  assert.deepEqual(roundtrip(bootstrap,s),roundtrip(full,s))
 }
 for(let q=0;q<full.firstExtra(i)+old.guides[i].variants.length;q++){
  assert.deepEqual(copy(loaded.question(i,q)),copy(full.question(i,q)),i+':'+q)
 }
}

const variantKey=(i,n)=>full.attemptKey(full.question(i,full.firstExtra(i)+n).answer)
for(const [requiresA,requiresB]of [[false,false],[true,false],[false,true],[true,true]]){
 const s={records:records.map(complete),mistakes:['0:2','76:2','76:3','75:900'],step:0}
 s.records[0]={round:1,due:1672531200000}
 s.records[76]={round:0,due:0,repair:3}
 if(requiresA)s.records[75]={round:0,due:0,repair:null,attempted:[variantKey(75,0)]}
 if(requiresB){
  s.records[N-1]={round:0,due:0,repair:6,attempted:[variantKey(N-1,0)]}
  s.mistakes.push((N-1)+':6',(N-1)+':7')
 }
 const book=make()
 const needed=book.restoreNeeds(JSON.stringify(s))
 await Promise.all(needed.map(book.load))
 assert.equal(book.ready(0),requiresA)
 assert.equal(book.ready(76),requiresB)
 const api=engine(book)
 const expected=roundtrip(full,s),actual=roundtrip(api,s)
 assert.deepEqual(actual,expected)
 for(let i=0;i<N;i++)assert.equal(api.nextExtra(actual,i),full.nextExtra(expected,i))
}
for(const raw of [null,'{','[]','null','{"records":5}','{"records":[null],"mistakes":[{},5,"1:2"]}']){
 assert.deepEqual(copy(cold.restoreNeeds(raw)),[])
 assert.deepEqual(copy(bootstrap.restore(raw)),copy(full.restore(raw)))
}
console.log('OK · stage loader: '+N+' v1 lessons, all old question slots, restore boundaries, rollover, deduplication and rejected malformed packets')
