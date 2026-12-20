import {readFileSync} from 'node:fs'
import {compilePublishedSite} from '../../lib/curriculum-publication.mjs'

let allowedArchive
// Simulate Pages: legacy aliases can be requested by a cached old shell,
// and the archived canonical shell loads only its two exact pinned URLs.
// A deliberate two-generation test uses its own finite allowlist/server.
export function serveStage(request,response){
 const base='/hangul-step/'
 const url=request.url
 if(!url.startsWith(base))return false
 const file=url.slice(base.length).split('?')[0]
 if(!/^stages\/stage-0[ab]\.json$/.test(file)){
  if(!/^curriculum-assets\/stage-0[ab]\.[a-f0-9]{64}\.json$/.test(file)||url!==base+file)return false
  allowedArchive??=new Set(Object.values(compilePublishedSite().publication.stage0??{}))
  if(!allowedArchive.has(file))return false
 }
 const bytes=readFileSync(file)
 response.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Content-Length':bytes.length})
 return response.end(bytes)
}
