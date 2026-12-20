import assert from 'node:assert/strict'
import {readFileSync,realpathSync,writeFileSync} from 'node:fs'
import {isAbsolute,join,relative,sep} from 'node:path'
import {compileSite} from './lib/site-build.mjs'
import {curriculumPath,curriculumText} from './lib/curriculum-release.mjs'
import {archiveDirectory} from './lib/curriculum-archive.mjs'

assert.equal(process.argv.length,3,'Usage: node prepare-curriculum-shell.mjs <existing isolated Phase A preview>')
const preview=realpathSync(process.argv[2])
const fromSource=relative(realpathSync('.'),preview)
assert(isAbsolute(fromSource)||fromSource==='..'||fromSource.startsWith('..'+sep),
 'preview directory must be outside the source checkout')
const site=compileSite({curriculumMode:'content-addressed'})
const targets=[
 [curriculumPath,curriculumText(site)],
 ...Object.entries(site.packets).map(([name,body])=>['stages/'+name,body]),
 ...Object.entries(site.curriculumArchive).map(([name,body])=>[archiveDirectory+'/'+name,body])
]
for(const [file,body] of targets){
 assert(readFileSync(join(preview,file)).equals(Buffer.from(body)),'preview resource does not match: '+file)
}
writeFileSync(join(preview,'index.next.html'),site.html,{flag:'wx'})
console.log('Prepared a private immutable shell: index.next.html')
