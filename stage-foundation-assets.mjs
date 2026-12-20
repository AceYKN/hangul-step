import assert from 'node:assert/strict'
import {lstatSync,mkdtempSync,realpathSync,renameSync,rmSync,writeFileSync} from 'node:fs'
import {isAbsolute,join,relative,sep} from 'node:path'
import {archiveDirectory} from './lib/curriculum-archive.mjs'
import {compileSite} from './lib/site-build.mjs'
import {makeFoundationArchive} from './lib/stage0-archive.mjs'

assert.equal(process.argv.length,3,'Usage: node stage-foundation-assets.mjs <existing outside preview directory>')
const out=realpathSync(process.argv[2])
const inside=relative(realpathSync('.'),out)
assert(isAbsolute(inside)||inside==='..'||inside.startsWith('..'+sep),'preview directory must be outside the source checkout')
assert(lstatSync(out).isDirectory(),'preview directory must be a directory')
const dest=join(out,archiveDirectory)
assert(!lstatSync(dest,{throwIfNoEntry:false}),'archive output already exists')
const {files}=makeFoundationArchive(compileSite())
const temp=mkdtempSync(join(out,'.foundation-'))
try{
 for(const [file,body] of Object.entries(files))writeFileSync(join(temp,file),body,{flag:'wx'})
 assert(!lstatSync(dest,{throwIfNoEntry:false}),'archive output already exists')
 renameSync(temp,dest)
}catch(err){
 rmSync(temp,{recursive:true,force:true})
 throw err
}
for(const [file,body] of Object.entries(files))console.log(archiveDirectory+'/'+file+' '+Buffer.byteLength(body)+' bytes')
