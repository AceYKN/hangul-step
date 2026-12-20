// In-memory three-generation policy specimens derived from the canonical
// Stage 1 packet, so the check never depends on an expired public archive.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,readdirSync} from 'node:fs'
import {archiveDirectory,makeStage1Archive} from '../../lib/curriculum-archive.mjs'
import {compilePublishedSite,legacyCurriculumPaths} from '../../lib/curriculum-publication.mjs'

export const sha=bytes=>createHash('sha256').update(bytes).digest('hex')
export const marker='轮换验算专用课名'
const current=JSON.parse(readFileSync('curriculum-publication.json'))
assert.equal(current.mode,'content-addressed')
const source=compilePublishedSite()
const A=current.active
export function stage1Revision(source,title){
 const packet=JSON.parse(source.packets['stage-1.json'])
 packet.lessons[0].title=title
 const body=JSON.stringify(packet)+'\n',hash=sha(body)
 const site={...source,packets:{...source.packets,'stage-1.json':body},
  manifest:{...source.manifest,published:source.manifest.published.map(row=>row.stage==='stage-1'?
   {...row,sha:hash,bytes:Buffer.byteLength(body),url:'./stages/stage-1.json?v='+hash.slice(0,16)}:row)}}
 site.curriculumArchive=makeStage1Archive(site)
 const manifest=Object.keys(site.curriculumArchive).find(name=>name.startsWith('manifest.'))
 const pin=manifest.split('.')[1]
 const old=Object.keys(source.curriculumArchive).find(name=>name.startsWith('manifest.')).split('.')[1]
 const from='createCurriculumPackets("'+old+'",undefined,"content-addressed")'
 assert.equal(source.html.split(from).length,2)
 site.html=source.html.replace(from,'createCurriculumPackets("'+pin+'",undefined,"content-addressed")')
 return {site,pin}
}
const {site:older,pin:B}=stage1Revision(source,marker+'旧')
const {site:fixture,pin:C}=stage1Revision(source,marker+'新')
const live={version:current.stage0.grace?4:current.stage0.transition?3:2,
 mode:current.mode,active:A,companion:{role:'previous',sha:B},
 frozenAliases:current.frozenAliases,stage0:current.stage0}
const bytesOf=archive=>Object.entries(archive).map(([path,bytes])=>[archiveDirectory+'/'+path,Buffer.from(bytes)])
const site=source
const files=new Map([...legacyCurriculumPaths,...readdirSync(archiveDirectory).filter(name=>/^stage-0[ab]\./.test(name))
 .map(name=>archiveDirectory+'/'+name)].map(p=>[p,readFileSync(p)]))
files.set('index.html',Buffer.from(site.html))
for(const [path,bytes] of [...bytesOf(source.curriculumArchive),...bytesOf(older.curriculumArchive)])files.set(path,bytes)
export {A,B,C}

export function pathsFor(digest,contents){
 const manifest=archiveDirectory+'/manifest.'+digest+'.json'
 const catalog=JSON.parse(contents.get(manifest))
 return [manifest,catalog.stages[0].url.slice(2)]
}
export const a=pathsFor(A,files),b=pathsFor(B,files)
const combined=new Map([...files,...Object.entries(fixture.curriculumArchive).map(([path,text])=>
 [archiveDirectory+'/'+path,Buffer.from(text)])])
export const c=pathsFor(C,combined)
const prepare={...live,version:Math.max(3,live.version),transition:{role:'prepared',sha:C}}
const promote={...prepare,active:C,companion:{role:'previous',sha:A},transition:{role:'holdover',sha:B}}
const clean={...live,active:C,companion:{role:'previous',sha:A}}
const upgraded=new Map([...combined,['index.html',Buffer.from(fixture.html)]])
const kept=new Set([...a,...c])
const afterFiles=new Map([...upgraded].filter(([path])=>!b.includes(path)||kept.has(path)))
export const steady={site,policy:live,files}
export const warming={site,policy:prepare,files:combined}
export const observing={site:fixture,policy:promote,files:upgraded}
export const settled={site:fixture,policy:clean,files:afterFiles}
