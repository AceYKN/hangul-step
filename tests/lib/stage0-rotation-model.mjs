// In-memory Stage 0 fixtures from today's canonical release; no dependence
// on the continued existence of a specific older live snapshot.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {archiveDirectory} from '../../lib/curriculum-archive.mjs'
import {makeFoundationArchive,foundationStages} from '../../lib/stage0-archive.mjs'

export const sha=bytes=>createHash('sha256').update(bytes).digest('hex')
const foundationPath=(stage,pin)=>archiveDirectory+'/'+stage+'.'+pin+'.json'
const filesFor=archive=>Object.entries(archive.files).map(([name,body])=>[archiveDirectory+'/'+name,Buffer.from(body)])
const inline=listing=>JSON.stringify(listing).replaceAll('<','\\u003c')
export function foundationRevision(source,title,mutate=()=>{},code='stage-0a'){
 const p=JSON.parse(source.packets[code+'.json'])
 p.lessons[code==='stage-0a'?52:0].course.steps[0][1]=title
 mutate(p)
 const body=JSON.stringify(p)+'\n',sha256=sha(body)
 const v1Manifest={...source.v1Manifest,published:source.v1Manifest.published.map(row=>row.stage===code?
  {...row,sha:sha256,bytes:Buffer.byteLength(body),url:'./stages/'+code+'.json?v='+sha256.slice(0,16)}:row)}
 const site={...source,v1Manifest,packets:{...source.packets,[code+'.json']:body}}
 site.foundation=makeFoundationArchive(site)
 const old=inline(source.foundation.listing)
 assert.equal(source.html.split(old).length,2)
 site.html=source.html.replace(old,()=>inline(site.foundation.listing))
 return site
}
export function stage0RotationModel({site,policy,files}){
 const old=foundationRevision(site,'本地轮换测试：旧版同一课')
 const next=foundationRevision(site,'本地轮换测试：新版同一课')
 const A=site.foundation.pins,B=old.foundation.pins,C=next.foundation.pins
 const a=foundationStages.map(code=>foundationPath(code,A[code]))
 const b=foundationStages.map(code=>foundationPath(code,B[code]))
 const c=foundationStages.map(code=>foundationPath(code,C[code]))
 const baseFiles=[...files].filter(([path])=>!path.startsWith(archiveDirectory+'/stage-0'))
 const withAB=new Map([...baseFiles,...filesFor(site.foundation),...filesFor(old.foundation)])
 const withABC=new Map([...withAB,...filesFor(next.foundation)])
 const holdover=new Map([...withABC,['index.html',Buffer.from(next.html)]])
 const previous=pins=>({role:'previous',pins})
 const base={...policy,version:policy.grace?4:policy.transition?3:2,stage0:{active:A,companion:previous(B)}}
 const warm={...base,version:Math.max(3,base.version),stage0:{...base.stage0,transition:{role:'prepared',pins:C}}}
 const promote={...base,version:Math.max(3,base.version),
  stage0:{active:C,companion:previous(A),transition:{role:'holdover',pins:B}}}
 const settle={...base,stage0:{active:C,companion:previous(A)}}
 const keep=new Set([...a,...c])
 const settledFiles=new Map([...holdover].filter(([p])=>!b.includes(p)||keep.has(p)))
 return {A,B,C,a,b,c,
  steady:{site,policy:base,files:withAB},
  warming:{site,policy:warm,files:withABC},
  observing:{site:next,policy:promote,files:holdover},
  settled:{site:next,policy:settle,files:settledFiles}
 }
}
