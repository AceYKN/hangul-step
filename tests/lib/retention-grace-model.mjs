// Private in-memory transitions. These fixtures cannot check or mutate a deployment.
import {archiveDirectory} from '../../lib/curriculum-archive.mjs'
import {foundationStages} from '../../lib/stage0-archive.mjs'
import {pathsFor,stage1Revision} from './stage1-rotation-model.mjs'
import {foundationRevision} from './stage0-rotation-model.mjs'

export const archiveEntries=files=>Object.entries(files)
 .map(([name,body])=>[archiveDirectory+'/'+name,Buffer.from(body)])
export const foundationPaths=pins=>foundationStages.map(stage=>archiveDirectory+'/'+stage+'.'+pins[stage]+'.json')
const newIndex=(files,site)=>new Map([...files,['index.html',Buffer.from(site.html)]])
const without=(files,drop,keep)=>new Map([...files].filter(([name])=>!drop.includes(name)||keep.includes(name)))

export function stage0GraceModel(before,site=foundationRevision(before.site,'私有验算：第四份拼读课文')){
 const {policy,files}=before
 const p=policy.stage0
 const A=p.active,B=p.companion.pins,C=p.transition.pins,D=site.foundation.pins
 const bytes=new Map([...files,...archiveEntries(site.foundation.files)])
 const warmPolicy={...policy,version:4,stage0:{...p,transition:{role:'prepared',pins:D},grace:{pins:C}}}
 const stage0={active:D,companion:{role:'previous',pins:A},transition:{role:'holdover',pins:B}}
 const promoted=newIndex(bytes,site)
 return {A,B,C,D,
  warm:{site:before.site,policy:warmPolicy,files:bytes},
  promoted:{site,policy:{...policy,version:4,stage0:{...stage0,grace:{pins:C}}},files:promoted},
  settled:{site,policy:{...policy,version:policy.grace?4:3,stage0},
   files:without(promoted,foundationPaths(C),[A,B,D].flatMap(foundationPaths))}
 }
}

export function stage1GraceModel(before,revision=stage1Revision(before.site,'私有验算：第四份进阶课文')){
 const {policy,files}=before,{site,pin:D}=revision
 const A=policy.active,B=policy.companion.sha,C=policy.transition.sha
 const bytes=new Map([...files,...archiveEntries(site.curriculumArchive)])
 const warmPolicy={...policy,version:4,transition:{role:'prepared',sha:D},grace:{sha:C}}
 const settledPolicy={...policy,version:policy.stage0?.grace?4:3,active:D,
  companion:{role:'previous',sha:A},transition:{role:'holdover',sha:B}}
 const promoted=newIndex(bytes,site)
 return {A,B,C,D,
  warm:{site:before.site,policy:warmPolicy,files:bytes},
  promoted:{site,policy:{...settledPolicy,version:4,grace:{sha:C}},files:promoted},
  settled:{site,policy:settledPolicy,files:without(promoted,pathsFor(C,promoted),[A,B,D].flatMap(pin=>pathsFor(pin,promoted)))}
 }
}
