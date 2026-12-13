import {readFileSync} from 'node:fs'

// Serve only the two published static assets, under the same subpath as Pages.
export function serveStage(request,response){
 const path=request.url.split('?')[0]
 if(!/^\/hangul-step\/stages\/stage-0[ab]\.json$/.test(path))return false
 const bytes=readFileSync(path.slice('/hangul-step/'.length))
 response.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Content-Length':bytes.length})
 response.end(bytes)
 return true
}
