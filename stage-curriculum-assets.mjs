import assert from 'node:assert/strict'
import {lstatSync,mkdtempSync,readFileSync,realpathSync,renameSync,rmSync,writeFileSync} from 'node:fs'
import {isAbsolute,join,relative,sep} from 'node:path'
import {compileSite} from './lib/site-build.mjs'
import {curriculumPath,curriculumText} from './lib/curriculum-release.mjs'
import {archiveDirectory,makeStage1Archive} from './lib/curriculum-archive.mjs'

assert.equal(process.argv.length,3,'Usage: node stage-curriculum-assets.mjs <existing output directory outside the checkout>')
const out=realpathSync(process.argv[2])
const fromSource=relative(realpathSync('.'),out)
assert(isAbsolute(fromSource)||fromSource==='..'||fromSource.startsWith('..'+sep),
 'output directory must be outside the source checkout')
const dest=join(out,archiveDirectory)

const site=compileSite()
const legacy=[
 ['index.html',site.html],[curriculumPath,curriculumText(site)],
 ...Object.entries(site.packets).map(([name,body])=>['stages/'+name,body])
]
for(const [file,body] of legacy){
 assert(readFileSync(file).equals(Buffer.from(body)),'rebuild and verify exact legacy bytes: '+file)
}
const archive=makeStage1Archive(site)
assert(!lstatSync(dest,{throwIfNoEntry:false}),'archive output already exists')
const staging=mkdtempSync(join(out,'.'+archiveDirectory+'-'))
try{
 for(const [name,body] of Object.entries(archive))writeFileSync(join(staging,name),body,{flag:'wx'})
 assert(!lstatSync(dest,{throwIfNoEntry:false}),'archive output already exists')
 renameSync(staging,dest)
}catch(err){
 rmSync(staging,{recursive:true,force:true})
 throw err
}
for(const [name,body] of Object.entries(archive))console.log(archiveDirectory+'/'+name+' '+Buffer.byteLength(body)+' bytes')
