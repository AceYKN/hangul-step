import {mkdirSync,writeFileSync} from 'node:fs'
import {compileSite} from './lib/site-build.mjs'
import {writeCurriculum} from './lib/curriculum-release.mjs'
const site=compileSite()
const {packets,html}=site
writeCurriculum(site)
mkdirSync('stages',{recursive:true})
for(const [name,text] of Object.entries(packets))writeFileSync('stages/'+name,text)
writeFileSync('index.html',html)
