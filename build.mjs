import {mkdirSync,writeFileSync} from 'node:fs'
import {compilePublishedSite} from './lib/curriculum-publication.mjs'
import {writeCurriculum} from './lib/curriculum-release.mjs'
const site=compilePublishedSite()
const {packets,html,publication}=site
if(publication.mode==='legacy'){
 writeCurriculum(site)
 mkdirSync('stages',{recursive:true})
 for(const [name,text] of Object.entries(packets))writeFileSync('stages/'+name,text)
}
// Immutable mode can only select already-staged bytes; legacy aliases and
// retained archive snapshots are never regenerated in this mode.
writeFileSync('index.html',html)
