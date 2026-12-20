import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {compileSite} from '../../lib/site-build.mjs'
import {compilePublishedSite} from '../../lib/curriculum-publication.mjs'
import {curriculumPath,curriculumText} from '../../lib/curriculum-release.mjs'

const stage1='stages/stage-1.json'
const sha256=body=>createHash('sha256').update(body).digest('hex')
let fixture
// Only for legacy-addressed mock/adversarial fixtures. Derive their complete
// shell and source bytes from today's exact compiler, not the frozen aliases.
export function readLegacyCurriculumFixture(path,encoding){
 if(path!=='index.html'&&path!==curriculumPath&&path!==stage1)return readFileSync(path,encoding)
 if(!fixture){
  const site=compileSite({curriculumMode:'legacy'})
  fixture={'index.html':site.html,[curriculumPath]:curriculumText(site),[stage1]:site.packets['stage-1.json']}
 }
 const bytes=Buffer.from(fixture[path])
 return encoding?bytes.toString(encoding):bytes
}

// Real-release tests use the actual canonical on-disk shell and whichever
// exact assets its tracked policy selects. No fallback to a fixture or alias.
export function publishedCurriculumFiles(){
 const site=compilePublishedSite()
 const {publication}=site
 const html=readFileSync('index.html')
 const manifest=readFileSync(publication.manifest)
 const packet=readFileSync(publication.stage1)
 const expected=publication.mode==='content-addressed'?
  site.curriculumArchive[publication.manifest.split('/').at(-1)]:curriculumText(site)
 const entry=JSON.parse(manifest).stages.find(r=>r.stage===1)
 const loaderPin='createCurriculumPackets("'+sha256(manifest)+'"'+
  (publication.mode==='content-addressed'?',undefined,"content-addressed"':'')+')'
 assert(html.equals(Buffer.from(site.html))&&html.includes(loaderPin),'canonical shell does not match tracked publication')
 assert(manifest.equals(Buffer.from(expected)),'active manifest bytes do not match the approved release')
 assert(entry&&entry.sha===sha256(packet)&&entry.bytes===packet.length&&
  packet.equals(Buffer.from(site.packets['stage-1.json'])),'active Stage 1 packet bytes do not match the approved release')
 return {html,manifest,packet,entry,publication,loaderPin,v1Manifest:site.foundation?.listing??site.v1Manifest,
  files:{'index.html':html,[publication.manifest]:manifest,[publication.stage1]:packet}}
}
