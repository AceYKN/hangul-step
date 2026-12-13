import {mkdirSync,writeFileSync} from 'node:fs'
import {compileSite} from './lib/site-build.mjs'
const {packets,html}=compileSite()
mkdirSync('stages',{recursive:true})
for(const [name,text] of Object.entries(packets))writeFileSync('stages/'+name,text)
writeFileSync('index.html',html)
