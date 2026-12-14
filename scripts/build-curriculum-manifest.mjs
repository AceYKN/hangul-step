// Same release allowlist as the site build. Never discover drafts by filename.
import {compileSite} from '../lib/site-build.mjs'
import {writeCurriculum} from '../lib/curriculum-release.mjs'
writeCurriculum(compileSite())
