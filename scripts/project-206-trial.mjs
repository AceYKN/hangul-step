// Produce a sanitized lesson.readinessTrial from the reviewed, private
// blueprint. Send stdout to a temporary file, not to the author directory.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import '../src/curriculum-readiness.js'

const input=process.argv[2]
assert(input,'使用: node scripts/project-206-trial.mjs 私有R2输入文件')
const bytes=readFileSync(input)
assert.equal(createHash('sha256').update(bytes).digest('hex'),
 '486e42066ef7ad1057f2030107ca8de950c3d3a71f5dcd9753facb73130109dd','请使用审核过的冻结 R2 原稿')
const trial=globalThis.HangulReadiness.prepare(JSON.parse(bytes))
process.stdout.write(JSON.stringify(trial,null,2)+'\n')
