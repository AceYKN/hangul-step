import assert from 'node:assert/strict'
import {publishedCurriculumFiles} from './curriculum-files.mjs'

// Only for isolated classroom component tests. Their partial exercise view
// models are not release packets. The full, pinned packet path is exercised
// separately in curriculum-packet-browser.mjs, without this substitution.
export function classroomFixture(packet,manifest){
 const {html:bytes,loaderPin}=publishedCurriculumFiles()
 const html=bytes.toString('utf8')
 const marker='const curriculumPackets='+loaderPin
 assert.equal(html.split(marker).length,2,'classroom integration changed')
 const inline=data=>JSON.stringify(data).replaceAll('<','\\u003c')
 const index=manifest??{schema:1,stages:[{stage:1}],index:packet.lessons.map(({no})=>({no,stage:1}))}
 return html.replace(marker,()=>'const curriculumPackets={catalog:async()=>('+inline(index)+'),stage:async()=>('+inline(packet)+')}')
}
