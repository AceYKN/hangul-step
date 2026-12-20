// Check the documented route against the released course, independently of teaching outcomes.
import assert from 'node:assert/strict'
import {existsSync, readFileSync, readdirSync} from 'node:fs'
import {dirname, resolve} from 'node:path'

const read = file => readFileSync(file, 'utf8')
const rows = file => read(file).split(/\r?\n/)
  .filter(line => /^\| \d+ \|/.test(line))
  .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()))
const seq = (start, end) => Array.from({length:end-start+1}, (_,i) => i+start)
const stage0 = existsSync('curriculum-publication.json')?
  (await import('../lib/curriculum-publication.mjs')).compilePublishedSite().publication.stage0:null
const course = ['stage-0a','stage-0b'].flatMap(id=>JSON.parse(read(stage0?.[id]??'stages/'+id+'.json')).lessons)
const plan = rows('spec/legacy-index.md')
const index = plan.filter(row=>row[1].startsWith('`'))
assert.deepEqual(index.map(([n,id]) => [+n,id.replaceAll('`','')]),
  course.map(({course:c},i) => [i+1,c.lessonId]), 'Legacy lesson index differs from the two published bundles')


const units = plan.filter(row => !row[1].startsWith('`') && row.length===4)
const groups = read('src/app.js').match(/^const groups=(.+)$/m)[1]
const boundaries = Array.from(groups.matchAll(/\[(\d+),(\d+|course\.length),/g),
  ([,start,end],i) => [i+1,(+start+1)+'–'+(end==='course.length'?course.length:end)])
assert.equal(boundaries.length,31)
assert.deepEqual(units.map(([n,range])=>[+n,range]),boundaries)
const pilot = plan.filter(row => !row[1].startsWith('`') && row.length===5)
assert.deepEqual(pilot.map(row=>+row[0]),seq(1,20))
assert.ok([...units,...pilot].every(row => row.every(Boolean)))

const specs = readdirSync('spec').filter(name=>name.endsWith('.md')).map(name=>'spec/'+name)
const stages = specs.filter(name=>/\/0[1-6]-/.test(name)).sort()
const ids = new Set(course.map(({course:c})=>c.lessonId))
const numbered = (file, prefix) => read(file).split(/\r?\n/).flatMap(line=>{
  const cells = line.split('|').map(s=>s.trim())
  const i = cells.findIndex(cell=>new RegExp('^'+prefix+'[0-9]{2}$').test(cell))
  return i>0 ? [cells.slice(i,-1)] : []
})
const route = 'spec/00-phonology-orthography.md'
const core = numbered(route,'S')
for(const [no,,,,,,source] of core){
  for(const [,key,num] of source.matchAll(/`([^`]+)`（(\d+)/g)){
    assert.equal(course[+num-1]?.course.lessonId,key,no+' incorrect legacy id')
  }
}
const clinics = numbered(route,'R')
const sample = numbered('spec/foundation-plan.md','S')
for(const [prefix,list,count] of [['S',core,48],['R',clinics,18]]){
  assert.deepEqual(list.map(row=>row[0]),seq(1,count).map(n=>prefix+String(n).padStart(2,'0')))
  const seen = new Set()
  for(const [no,id,,,prior] of list){
    if(prefix==='S' && no!=='S01'){
      for(const dep of prior.split(/,\s*/)) assert.ok(seen.has(dep),no+' missing '+dep)
    }
    assert.match(id,/^`[a-z0-9-]+`$/)
    assert.ok(!ids.has(id.slice(1,-1)),id)
    seen.add(id)
    ids.add(id.slice(1,-1))
  }
}
assert.deepEqual(sample.map(r=>r.slice(0,2)),core.slice(0,20).map(r=>r.slice(0,2)))
const entryIds = new Set([...core,...clinics].map(row=>row[1].slice(1,-1)))
const limits = [116,206,302,402,498,590,666]
assert.equal(stages.length,6)
for (const [i,file] of stages.entries()){
  const lessons = rows(file)
  assert.deepEqual(lessons.map(row=>+row[0]),seq(limits[i]+1,limits[i+1]),file)
  for (const [num,key,,,requires] of lessons){
    const id = key.replaceAll('`','')
    assert.ok(id && !ids.has(id),file+' duplicate '+id)
    ids.add(id)
    for (const group of requires.split(/,\s*/)){
      if (/^[a-z]/.test(group)){
        assert.ok(entryIds.has(group),file+' '+num+' missing '+group)
        continue
      }
      assert.match(group,/^\d+(?:[–-]\d+)?$/,file+' '+num)
      const [first,last=first] = group.split(/[–-]/).map(Number)
      assert.ok(first>=1 && first<=last && last<+num,file+' '+num+' requires '+group)
    }
  }
}
for (const file of ['SPEC.md',...specs,'docs/TOPIK-completion-map.md','docs/stage-v2-contract.md','docs/previews/daily-counter.md']){
  for (const [,url] of read(file).matchAll(/\]\(([^\s)]+)\)/g)){
    if (/^(?:https?:|#)/.test(url)) continue
    assert.ok(existsSync(resolve(dirname(file),url.split('#')[0])),file+' missing '+url)
  }
}
console.log('Teaching plan checked against 116 published lessons, 31 units, 48 proposed lessons, 18 reference topics, 20 pilot drafts and 550 planned lessons.')
