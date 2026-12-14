import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'

const {chromium}=createRequire(import.meta.url)('playwright')
const html=readFileSync('index.html')
const server=createServer((req,res)=>{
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
  await page.getByText('阶段 1–6 进阶路线（第 117–666 课）',{exact:true}).waitFor()
  await page.getByRole('link',{name:/查看进阶路线/}).click()
  await page.getByText('进阶课尚未开放试读。可以先学原版第 1–116 课。',{exact:true}).waitFor()
  assert.equal(await page.locator('#cur-q').count(),0)
  assert.equal(await page.locator('main a[href^="#stage/"], main a[href^="#lesson/"]').count(),0)
  await page.goto(url+'#path')
  assert.equal(await page.locator('main a[href^="#stage/"]').count(),0)
  await page.evaluate(()=>{
   localStorage.setItem('hangul-step.v1', JSON.stringify({records:[{round:3,due:0}],step:0,mistakes:[]}))
  })
  await page.goto(url+'#home')
  await page.reload()
  assert.equal(await page.locator('.hero .primary').getAttribute('href'),'#learn/1')
  const old=await page.evaluate(()=>localStorage.getItem('hangul-step.v1'))
  assert.equal(JSON.parse(old).records.length,1)
  await page.evaluate(()=>{
   localStorage.removeItem('hangul-step.v1')
   localStorage.setItem('hangul-step.spiral.v1',JSON.stringify({completed:['s01-first-block']}))
  })
  await page.reload()
  assert.equal(await page.locator('.hero .primary').getAttribute('href'),'#spiral')
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('hangul-step.spiral.v1')).completed.length),1)
  assert.deepEqual(errors,[])
  await page.close()
 }
 console.log('OK · advanced route without published data: honest counts, no dead search or lesson links, 320/1280px')
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
