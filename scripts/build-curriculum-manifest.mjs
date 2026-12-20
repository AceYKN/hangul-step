// Same release allowlist as the site build. Never discover drafts by filename.
import {compilePublishedSite} from '../lib/curriculum-publication.mjs'
import {writeCurriculum} from '../lib/curriculum-release.mjs'
const site=compilePublishedSite()
if(site.publication.mode!=='legacy')throw Error('The legacy curriculum manifest is frozen; stage a new immutable archive instead.')
writeCurriculum(site)
