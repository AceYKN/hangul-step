import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {projectCurriculum} from './curriculum-release.mjs'

export const archiveDirectory='curriculum-assets'
const sha256=body=>createHash('sha256').update(body).digest('hex')

// Phase A copies one already approved Stage 1 release. It does not select a
// release, create lesson data, or grant admission to another stage.
export function makeStage1Archive(site){
 const catalog=projectCurriculum(site)
 assert.deepEqual(catalog.stages.map(({code,first,last,count,units})=>[code,first,last,count,units]),
  [['stage-1',117,206,90,15]],'archive only the approved Stage 1 release')
 const [stage]=catalog.stages
 const stageName=stage.code+'.'+stage.sha+'.json'
 const stageText=site.packets[stage.code+'.json']
 const manifestText=JSON.stringify({...catalog,stages:[{...stage,url:'./'+archiveDirectory+'/'+stageName}]},null,1)+'\n'
 const manifestName='manifest.'+sha256(manifestText)+'.json'
 return {[manifestName]:manifestText,[stageName]:stageText}
}
