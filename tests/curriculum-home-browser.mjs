import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {createHash} from 'node:crypto'
import {readLegacyCurriculumFixture as readFileSync} from './lib/curriculum-files.mjs'
import {createRequire} from 'node:module'

const {chromium}=createRequire(import.meta.url)('playwright')
// An unpublished catalogue is not a failed request. Repin only this
// in-memory empty fixture; production is tested in curriculum-packet-browser.
const empty=JSON.stringify({schema:1,stages:[],index:[]})+'\n'
const pin=s=>'const curriculumPackets=createCurriculumPackets("'+createHash('sha256').update(s).digest('hex')+'")'
const built=readFileSync('index.html','utf8')
const current=pin(readFileSync('curriculum/manifest.json'))
assert.equal(built.split(current).length,2)
const html=built.replace(current,pin(empty))
const server=createServer((req,res)=>{
 if(req.url==='/curriculum/manifest.json')return res.writeHead(200,{'Content-Type':'application/json'}).end(empty)
 if(req.url==='/')return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
 return res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
let browser
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH})
 const url='http://127.0.0.1:'+server.address().port+'/'
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:800}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url+'#home')
  assert.equal(await page.locator('.hero .primary').count(),1)
  assert.equal(await page.locator('.hero .primary').getAttribute('href'),'#spiral/0')
  assert.equal(await page.locator('main a[href^="#learn/"], main a[href="#archive"]').count(),0)
  await page.getByRole('link',{name:/查看进阶路线/}).click()
  await page.getByText('进阶课尚未开放试读，请先从入门主线学习。',{exact:true}).waitFor()
  assert.equal(await page.locator('#cur-q').count(),0)
  assert.equal(await page.locator('main a[href^="#stage/"], main a[href^="#lesson/"]').count(),0)
  await page.goto(url+'#path')
  assert.equal(await page.locator('main a[href^="#stage/"]').count(),0)
  await page.evaluate(()=>{
   localStorage.setItem('hangul-step.v1', JSON.stringify({records:[{round:3,due:0}],step:0,mistakes:[]}))
  })
  await page.goto(url+'#home')
  await page.reload()
  assert.equal(await page.locator('.hero .primary').getAttribute('href'),'#spiral/0')
  assert.equal(await page.locator('main a[href^="#learn/"], main a[href="#archive"]').count(),0)
  await page.goto(url+'#backup')
  await page.getByText('入门主线：已完成 0 / 48 课，进度保存在当前浏览器。',{exact:true}).waitFor()
  await page.getByRole('link',{name:'打开历史学习记录'}).click()
  assert.equal(await page.locator('.hero .primary').getAttribute('href'),'#learn/1')
  const old=await page.evaluate(()=>localStorage.getItem('hangul-step.v1'))
  assert.equal(JSON.parse(old).records.length,1)
  await page.evaluate(()=>{
   localStorage.removeItem('hangul-step.v1')
   localStorage.setItem('hangul-step.spiral.v1',JSON.stringify({completed:[HangulSpiralPilot.SPIRAL_LESSONS[0].lessonId]}))
  })
  await page.goto(url+'#home')
  await page.reload()
  assert.equal(await page.locator('.hero .primary').getAttribute('href'),'#spiral/1')
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('hangul-step.spiral.v1')).completed.length),1)
  await page.evaluate(()=>localStorage.setItem('hangul-step.spiral.v1',JSON.stringify({completed:[...HangulSpiralPilot.SPIRAL_LESSONS.map(l=>l.lessonId),'unknown-id']})))
  await page.reload()
  assert.equal(await page.locator('.hero .primary').getAttribute('href'),'#curriculum')
  assert.equal(await page.locator('#progress').innerText(),'48 / 48 入门课')
  await page.goto(url+'#spiral')
  assert.equal(await page.locator('.spiral-banner .primary').getAttribute('href'),'#curriculum')
  assert.deepEqual(errors,[])
  await page.close()
 }
 console.log('OK · advanced route without published data: honest counts, no dead search or lesson links, 320/1280px')
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
