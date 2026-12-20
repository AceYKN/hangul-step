import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {statSync,createReadStream} from 'node:fs'
import {publishedCurriculumFiles} from './lib/curriculum-files.mjs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const release=publishedCurriculumFiles()
const loaded=JSON.parse(release.packet).lessons
const pos=loaded.filter(l=>l.longListeningPractice).flatMap(l=>l.longListeningPractice.items.map((q,i)=>({n:l.lessonNo,q,i})))
assert.equal(pos.length,4)
const id=text=>{let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0).toString(16).padStart(8,'0')}
const files=new Set([...Object.keys(release.files),...pos.map(p=>{
 const k=id(p.q.audio.script.map(v=>v.text).join(' '))
 p.path='audio/ko/'+k[0]+'/'+k+'.mp3';return p.path
})])
const srv=createServer((req,res)=>{
 const path=new URL(req.url,'http://127.0.0.1').pathname.slice('/hangul-step/'.length)||'index.html'
 if(!files.has(path)){res.writeHead(404).end();return}
 const size=statSync(path).size,t=path.endsWith('.mp3')?'audio/mpeg':path.endsWith('.json')?'application/json':'text/html; charset=utf-8'
 const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range??'')
 const from=range?Number(range[1]):0,to=range?.[2]?Math.min(size-1,Number(range[2])):size-1
 if(from>to){res.writeHead(416,{'Content-Range':'bytes */'+size}).end();return}
 const hdr={'Accept-Ranges':'bytes','Content-Type':t,'Content-Length':to-from+1}
 if(range)hdr['Content-Range']='bytes '+from+'-'+to+'/'+size
 res.writeHead(range?206:200,hdr);createReadStream(path,{start:from,end:to}).pipe(res)
})
await new Promise(r=>srv.listen(0,'127.0.0.1',r))
const root='http://127.0.0.1:'+srv.address().port+'/hangul-step/'
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
try{
 await Promise.all(pos.map(async({n,q,i,path},j)=>{
  const p=await browser.newPage({viewport:{width:[320,390,1280,390][j],height:840},reducedMotion:'reduce'})
  p.setDefaultTimeout(50000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(root+'#lesson/'+n)
  const practice=p.locator('[data-cur-long-listening]')
  const card=practice.locator('[data-long-slot="'+i+'"]')
  const find=x=>card.locator('[data-long-'+x+']')
  if(n===203){
   const omitted=p.locator('[data-assessment-track=listen] [data-assess-abandon-listen]')
   await omitted.waitFor()
   assert.equal(await practice.isHidden(),true)
   await omitted.press('Enter')
  }
  await find('play').waitFor()
  assert.equal(await find('rate').count(),0)
  assert.equal(await find('choice').count(),0)
  assert.equal(await find('transcript').count(),0)
  const expected=p.waitForResponse(r=>r.url()===root+path&&[200,206].includes(r.status()))
  const start=performance.now()
  await find('play').press('Enter')
  assert.equal((await expected).headers()['content-type'],'audio/mpeg')
  assert.equal(await find('choice').count(),0)
  assert.equal(await find('transcript').count(),0)
  await find('choice').first().waitFor()
  const elapsed=(performance.now()-start)/1000
  assert(elapsed>=q.audio.seconds-0.5,q.id+' choices before full playback: '+elapsed)
  assert.equal(await find('choice').count(),3)
  assert.equal(await find('transcript').count(),0)
  await find('choice').first().press('Space')
  assert.equal(await find('transcript').count(),0)
  await find('commit').press('Enter')
  assert.equal(await find('transcript').count(),1)
  assert.equal(await find('option-feedback').locator('li').count(),3)
  for(const line of q.audio.script)assert((await find('transcript').innerText()).includes(line.text))
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.deepEqual(errors,[])
  await p.close()
  console.log('Native Chromium full play:',q.id,path,'MP3 '+q.audio.seconds.toFixed(3)+'s, choices after '+elapsed.toFixed(2)+'s')
 }))
}finally{await browser.close();await new Promise(r=>srv.close(r))}
