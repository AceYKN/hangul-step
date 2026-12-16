// Optional Stage 1 production. This module never calls the scoring or review
// engine. Microphone interaction is possible only after the learner opts in.
;(function(root){
 const key='hangul-step.capstone-writing.v1'
 const MAX=4000
 const exact=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k))
 const plain=(v,max)=>typeof v==='string'&&v===v.trim().normalize('NFC')&&v.length>0&&v.length<=max&&
  !/[<>&\p{Cc}\p{Cf}]/u.test(v.replaceAll('\n',''))
 const label=(v,max)=>plain(v,max)&&/\p{Script=Han}/u.test(v)
 const texts=(v,lo,hi,max)=>Array.isArray(v)&&v.length>=lo&&v.length<=hi&&v.every(x=>label(x,max))
 const keys=(a,ids)=>Array.isArray(a)&&a.length===ids.length&&a.every((v,i)=>v?.id===ids[i])
 const blocks=s=>(s.normalize('NFC').match(/[가-힣]/gu)||[]).length
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const ko=x=>esc(x).replace(/[가-힣ㄱ-ㅣ]+/gu,s=>'<span lang="ko">'+s+'</span>')
 const list=(rows,ordered=false)=>'<'+(ordered?'ol':'ul')+'>'+rows.map(s=>'<li>'+ko(s)+'</li>').join('')+'</'+(ordered?'ol':'ul')+'>'
 const model=(s,max)=>plain(s,max)&&/[가-힣]/u.test(s)
 function projectWriting(w,l,need){
  need(l.lessonNo===204&&exact(w,['lessonNo','id','kind','officialEvidence','status','requiredBeforeModels','prompt',
    'length','outline','steps','anchors','rubric','revisionLog','completion'])&&w.lessonNo===204&&
    w.id==='stage1-diary-two-drafts'&&w.kind==='stage1-private-writing'&&w.officialEvidence===false&&
    plain(w.status,200)&&Array.isArray(w.requiredBeforeModels)&&w.requiredBeforeModels.join(':')==='own-first-draft:acknowledge-no-model-before-first'&&
    label(w.prompt,600)&&exact(w.length,['min','max','target','metric'])&&w.length.min===80&&w.length.max===120&&
    w.length.target===100&&plain(w.length.metric,140)&&texts(w.outline,2,10,400)&&texts(w.steps,2,12,420)&&
    keys(w.anchors,['low','high'])&&keys(w.rubric,['facts','order','tense','spacing','register'])&&
    texts(w.revisionLog,1,12,420)&&label(w.completion,400))
  for(const a of w.anchors)need(exact(a,['id','title','text','changes','hangulBlocks'])&&label(a.title,120)&&model(a.text,1000)&&
    Array.isArray(a.changes)&&a.changes.length>=1&&a.changes.length<=10&&
    a.changes.every(c=>Array.isArray(c)&&c.length===2&&c.every(t=>label(t,500)))&&
    a.hangulBlocks===blocks(a.text)&&a.hangulBlocks>=w.length.min&&a.hangulBlocks<=w.length.max)
  need(w.anchors[0].text!==w.anchors[1].text)
  for(const r of w.rubric)need(exact(r,['id','title','levels'])&&label(r.title,120)&&texts(r.levels,3,3,500))
  return {id:w.id,prompt:w.prompt,min:w.length.min,max:w.length.max,outline:w.outline.slice(),steps:w.steps.slice(),
   anchors:w.anchors.map(a=>({id:a.id,title:a.title,text:a.text,changes:a.changes.map(c=>c.slice()),hangulBlocks:a.hangulBlocks})),
   rubric:w.rubric.map(r=>({id:r.id,title:r.title,levels:r.levels.slice()})),
   revisionLog:w.revisionLog.slice(),completion:w.completion,evidence:false}
 }
 function projectSpeaking(w,l,need){
  need(l.lessonNo===205&&exact(w,['lessonNo','id','kind','status','evidence','scope','attempt','dimensions','cards'])&&
   w.lessonNo===205&&w.id==='stage1-oral-self-check'&&w.kind==='local-oral-self-review'&&
   plain(w.status,200)&&w.evidence===false&&label(w.scope,320)&&exact(w.attempt,['transcriptBeforeFirst','exampleAfterOwnAttempt','recording'])&&
   w.attempt.transcriptBeforeFirst===false&&w.attempt.exampleAfterOwnAttempt===true&&
   exact(w.attempt.recording,['optIn','upload','defaultOff','noMic','delete','scope'])&&
   w.attempt.recording.optIn===true&&w.attempt.recording.upload===false&&w.attempt.recording.defaultOff===true&&
   ['noMic','delete','scope'].every(k=>label(w.attempt.recording[k],350))&&
   keys(w.dimensions,['task','clear','register','repair'])&&keys(w.cards,['oral-meal','oral-direction','oral-intro']))
  for(const d of w.dimensions)need(exact(d,['id','name','guide'])&&label(d.name,100)&&texts(d.guide,3,3,420))
  const cards=w.cards.map(c=>{
   const required=['id','title','prompt','pre','needs','model','modelWhy']
   const optional=['modelTranslation','labelMeaning']
   need(exact(c,[...required,...optional.filter(k=>Object.hasOwn(c,k))])&&label(c.title,120)&&label(c.prompt,500)&&
    Array.isArray(c.pre)&&c.pre.length>=1&&c.pre.length<=6&&new Set(c.pre).size===c.pre.length&&
    c.pre.every(n=>Number.isInteger(n)&&n>0&&n<205)&&texts(c.needs,1,8,320)&&model(c.model,1000)&&label(c.modelWhy,500)&&
    optional.every(k=>!Object.hasOwn(c,k)||label(c[k],500)))
   return {...c,pre:c.pre.slice(),needs:c.needs.slice()}
  })
  return {id:w.id,scope:w.scope,recording:{noMic:w.attempt.recording.noMic,delete:w.attempt.recording.delete,scope:w.attempt.recording.scope},
   dimensions:w.dimensions.map(d=>({id:d.id,name:d.name,guide:d.guide.slice()})),cards,evidence:false}
 }

 const blank=()=>({v:1,first:'',second:'',locked:false,seen:false,editing:false,check:{}})
 function readWriting(ex){
  try{
   const raw=root.localStorage.getItem(key)
   if(raw===null)return {raw,state:blank(),ok:true}
   const s=JSON.parse(raw)
   if(!exact(s,Object.keys(blank()))||s.v!==1||typeof s.first!=='string'||s.first.length>MAX||
     typeof s.second!=='string'||s.second.length>MAX||typeof s.locked!=='boolean'||typeof s.seen!=='boolean'||
     typeof s.editing!=='boolean'||(!s.locked&&(s.seen||s.editing||Object.keys(s.check??{}).length>0||s.second))||
     (s.locked&&!blocks(s.first))||!s.check||typeof s.check!=='object'||Array.isArray(s.check)||
     Object.entries(s.check).some(([id,x])=>!ex.rubric.some(r=>r.id===id)||x<0||x>2||!Number.isInteger(x)))throw Error('draft')
   return {raw,state:s,ok:true}
  }catch{return {raw:null,state:blank(),ok:false}}
 }
 function createWriting(ex,active,{ephemeral=false}={}){
  const hasModels=ex.anchors.length>0
  let {raw,state:s,ok}=ephemeral?{raw:null,state:blank(),ok:true}:readWriting(ex),consent=false,proof=false,reveal=false,composing=false
  let last=ok?'':'无法读取此前的本机草稿，未覆盖任何旧记录。'
  const local=(value)=>{
   if(ephemeral||!ok)return false
   try{
    if(root.localStorage.getItem(key)!==raw)return false
    if(value===null)root.localStorage.removeItem(key)
    else root.localStorage.setItem(key,value)
    if(root.localStorage.getItem(key)!==value)return false
    raw=value;return true
   }catch{return false}
  }
  return host=>{
   composing=false
   const valid=()=>host.isConnected&&active()
   const textField=(name,label,content,locked=false)=>'<label for="cap-writing-'+name+'">'+label+'</label>'+
    '<textarea class="cur-textarea" id="cap-writing-'+name+'" data-cap-draft="'+name+'" lang="ko" rows="7" maxlength="'+MAX+'" autocorrect="off" autocapitalize="none" spellcheck="false" aria-describedby="count-'+name+'"'+(locked?' readonly':'')+'>'+
    esc(content)+'</textarea><p id="count-'+name+'"><span data-cap-count="'+name+'">'+blocks(content)+'</span> 个韩文字块</p>'
   const controls=ephemeral?'<button type="button" class="text" data-cap-clear>清空本页两份草稿</button>':
   '<p><label><input type="checkbox" data-cap-consent'+(consent?' checked':'')+'> 我同意将首稿、二稿和我的自查保存在这个浏览器。</label></p>'+
    '<div class="line"><button type="button" class="back" data-cap-save'+(consent?'':' disabled')+'>保存到本机</button>'+
    '<button type="button" class="text" data-cap-export>下载我的草稿</button>'+
    '<button type="button" class="text" data-cap-clear>删除本机草稿并重置</button></div>'
   const checklist=()=>ex.rubric.map(r=>'<fieldset class="cur-cap-criterion"><legend>'+ko(r.title)+'</legend>'+
    r.levels.map((v,i)=>'<label><input type="radio" name="cap-rubric-'+r.id+'" value="'+i+'" data-cap-rubric="'+r.id+'"'+
    (s.check[r.id]===i?' checked':'')+'> '+ko(v)+'</label>').join('')+'</fieldset>').join('')
   const examples=()=>ex.anchors.map(a=>'<article class="card pad"><h4>'+ko(a.title)+'</h4><p lang="ko" class="cur-cap-model">'+esc(a.text)+
    '</p><p>'+a.hangulBlocks+' 个韩文字块</p><dl>'+a.changes.map(([a,b])=>'<dt>'+ko(a)+'</dt><dd>'+ko(b)+'</dd>').join('')+'</dl></article>').join('')
   function draw(focus){
    host.innerHTML='<h2>写作：先写，再改 · 选练</h2><p class="prose">'+ko(ex.prompt)+'</p>'+
     '<p class="tip">目标 '+ex.min+'–'+ex.max+' 个韩文字块，只计完整韩文字块，不计空格、数字和标点。这不是 TOPIK I 笔试评分，不计分、不解锁。请用化名，不要写地址或联系方式。</p>'+
     '<h3>三步怎么练</h3>'+list(ex.steps,true)+'<h3>起草提纲</h3>'+list(ex.outline,true)+
     '<div class="cur-writing">'+textField('first',s.locked?'我的初稿（保留原文）':'我的初稿',s.first,s.locked)+'</div>'+
     (!s.locked?'<p><label><input type="checkbox" data-cap-proof'+(proof?' checked':'')+'> 我先独立写了这份初稿，没有先看本次范文。</label></p>'+
     '<button type="button" class="primary" data-cap-lock>保留初稿并开始自查</button>':
     '<h3 tabindex="-1" data-cap-self>对照五项检查初稿</h3><p>自己选择对应描述，不生成分数。</p>'+checklist()+
     (hasModels?'<div class="line"><button type="button" class="back" data-cap-reveal aria-expanded="'+reveal+'" aria-controls="cap-models">'+
     (reveal?'收起双档范文':'查看双档范文'+(s.seen?'（已看过）':'（会标记为已看）'))+'</button></div>'+
     '<section id="cap-models"'+(reveal?'':' hidden')+'>'+
     (reveal?'<h3 tabindex="-1" data-cap-read>双档范文（已看过）</h3><p>用于对照怎么改，不是标准答案，也不自动评定等级。</p>'+examples():'')+'</section>':'')+
     (s.editing?'<h3 tabindex="-1" data-cap-revision>我的二稿</h3><p>初稿仍在上方。挑一两处修改，再写自己的话。</p>'+list(ex.revisionLog,true)+
     '<div class="cur-writing">'+textField('second','修改后的二稿',s.second)+'</div><p>'+ko(ex.completion)+'</p>':
     '<button type="button" class="primary" data-cap-revise>根据自查开始写二稿</button>'))+
     '<p>'+(ephemeral?'两份草稿只留在当前网页内存，不评语言分、不保存、不上传。离开或刷新即清空。':
      '默认只在当前页面内。主动同意并点击保存才会写入本机；不会上传，不随课程备份。')+'</p>'+controls+
     '<p role="status" data-cap-message>'+esc(last)+'</p>'
    const el=sel=>host.querySelector(sel)
    const report=m=>{last=m;el('[data-cap-message]').textContent=m}
    const action=(sel,fn)=>{const b=el(sel);if(b)b.onclick=()=>{if(valid()&&!composing)fn()}}
    host.querySelectorAll('[data-cap-draft]').forEach(ta=>{
     const update=()=>{
      const name=ta.dataset.capDraft
      if(name==='first'&&s.locked)return
      s[name]=ta.value
      el('[data-cap-count="'+name+'"]').textContent=blocks(s[name])
     }
     ta.oninput=update
     ta.addEventListener('compositionstart',()=>{composing=true})
     ta.addEventListener('compositionend',()=>{composing=false;update()})
    })
    host.querySelectorAll('[data-cap-rubric]').forEach(b=>b.onchange=()=>{s.check[b.dataset.capRubric]=Number(b.value)})
    if(el('[data-cap-proof]'))el('[data-cap-proof]').onchange=e=>{proof=e.target.checked}
    const agree=el('[data-cap-consent]')
    if(agree)agree.onchange=e=>{consent=e.target.checked;el('[data-cap-save]').disabled=!consent}
    action('[data-cap-lock]',()=>{
     if(!blocks(s.first)){report('先写一些韩语，才开始自查。');el('[data-cap-draft="first"]').focus();return}
     if(!proof){report('请确认这是自己的初稿。');el('[data-cap-proof]').focus();return}
     s.locked=true;draw('[data-cap-self]')
    })
    action('[data-cap-reveal]',()=>{reveal=!reveal;if(reveal)s.seen=true;draw(reveal?'[data-cap-read]':'[data-cap-reveal]')})
    action('[data-cap-revise]',()=>{s.editing=true;draw('[data-cap-revision]')})
    action('[data-cap-save]',()=>{
     if(!consent)return
     if(!s.first.trim()){report('没有可保存的草稿。');return}
     report(local(JSON.stringify(s))?'已保存到本机。':'本机存储不可写或另一页已更新。原记录未覆盖。')
    })
    action('[data-cap-export]',()=>{
     if(!s.first.trim()){report('没有可下载的草稿。');return}
     const blob=new Blob(['初稿\n'+s.first+'\n\n二稿\n'+s.second+'\n'],{type:'text/plain;charset=utf-8'})
     const url=root.URL.createObjectURL(blob),a=document.createElement('a')
     a.href=url;a.download='hangul-step-204.txt';a.click();root.setTimeout(()=>root.URL.revokeObjectURL(url),500)
    })
    action('[data-cap-clear]',()=>{
     if(!root.confirm(ephemeral?'清空本页草稿和自查？':'清除本机写作记录并重置这次自查？不改变课程成绩。'))return
     s=blank();consent=false;proof=false;reveal=false
     last=ephemeral?'已清空本页草稿。':local(null)?'已删除本机草稿。':'只清空了本页。本机存档未能清除。';draw('[data-cap-draft="first"]')
    })
    el(focus)?.focus()
   }
   draw('[data-cap-no-auto-focus]')
  }
 }

 const REC_MS=45000
 const REC_MAX_BYTES=2*1024*1024
 function createSpeaking(ex,active){
  let index=0
  const tried=new Set(),seen=new Set(),checks=new Map()
  let destroy=()=>{}
  return host=>{
   destroy()
   let alive=true,open=false,consent=false,epoch=0,stream=null,recorder=null,clip=null,timer=0,state='idle',last=''
   const valid=()=>alive&&host.isConnected&&active()
   const stopTracks=s=>s?.getTracks().forEach(t=>t.stop())
   function revoke(){if(clip){host.querySelector('audio')?.pause();root.URL.revokeObjectURL(clip);clip=null}}
   function abort(){
    ++epoch;root.clearTimeout(timer)
    if(recorder){recorder.ondataavailable=null;recorder.onstop=null;recorder.onerror=null
     if(recorder.state!=='inactive')try{recorder.stop()}catch{}
    }
    recorder=null;stopTracks(stream);stream=null;revoke();state='idle'
   }
   const cleanup=()=>{
    if(!alive)return
    alive=false;abort();watch.disconnect()
    root.removeEventListener('pagehide',cleanup)
    root.removeEventListener('hashchange',cleanup)
    document.removeEventListener('visibilitychange',visibility)
   }
   const visibility=()=>{
    if(document.hidden&&(stream||recorder||clip||state==='pending')){
     abort();consent=false;last='离开页面，已关闭麦克风并丢弃本页录音。';draw()
    }
   }
   document.addEventListener('visibilitychange',visibility)
   const watch=new MutationObserver(()=>{if(!host.isConnected)cleanup()})
   watch.observe(host.closest('main')||document.body,{childList:true,subtree:true})
   root.addEventListener('pagehide',cleanup)
   root.addEventListener('hashchange',cleanup,{once:true})
   destroy=cleanup
   function setStatus(s){last=s;const a=host.querySelector('[data-cap-oral-status]');if(a)a.textContent=s}
   function draw(focus){
    if(!valid())return
    const c=ex.cards[index],own=tried.has(c.id)
    host.querySelector('audio')?.pause()
    host.innerHTML='<h2>口语：先说，再自查 · 选练</h2><p class="tip">自己练口语，不计分、不解锁，不能替代听、读、写或正式口语等级。</p>'+
     '<label for="cap-oral-scene">挑选一个场景</label><select id="cap-oral-scene">'+ex.cards.map((a,i)=>
      '<option value="'+i+'"'+(i===index?' selected':'')+'>'+esc(a.title)+'</option>').join('')+'</select>'+
     '<h3>'+ko(c.title)+'</h3><p>'+ko(c.prompt)+'</p>'+list(c.needs)+
     (c.labelMeaning?'<p>'+ko(c.labelMeaning)+'</p>':'')+
     '<p>必要时回看：'+c.pre.map(n=>'<a href="#lesson/'+n+'">第 '+n+' 课</a>').join('、')+'</p>'+
     '<p>可以直接说，不用开麦或录音。说的时候不要读范文。</p>'+
     '<fieldset class="cur-cap-criterion"><legend>录音（完全可选）</legend><p>'+ko(ex.recording.scope)+
      ' 单次最多 45 秒，只存在本页，离开或刷新即删除。不会上传。</p>'+
     '<label><input data-cap-mic-consent type="checkbox"'+(consent?' checked':'')+'> 我同意临时开启麦克风并在本页试听。</label>'+
     '<div class="line"><button type="button" class="back" data-cap-record'+(!consent&&state==='idle'||state==='stopping'?' disabled':'')+'>'+
      (state==='pending'?'取消开启麦克风':state==='recording'?'停止录音':state==='stopping'?'正在停止…':'开始录音')+'</button>'+
      '<button type="button" class="text" data-cap-discard'+(!clip&&state==='idle'?' disabled':'')+'>丢弃录音</button></div>'+
      (clip?'<audio controls preload="metadata" aria-label="本机录音试听" src="'+esc(clip)+'"></audio>':'')+
      '<p role="status" data-cap-oral-status>'+esc(last)+'</p></fieldset>'+
     (!own?'<button type="button" class="primary" data-cap-tried>我已经自己说完，开始自查</button>':
      '<h3 tabindex="-1" data-cap-oral-check>逐项自评（不计分）</h3>'+
      ex.dimensions.map(d=>'<fieldset class="cur-cap-criterion"><legend>'+ko(d.name)+'</legend>'+
       d.guide.map((guide,k)=>'<label><input type="radio" name="cap-oral-'+d.id+'" data-cap-dimension="'+d.id+'" value="'+k+'"'+
        (checks.get(c.id+':'+d.id)===k?' checked':'')+'> '+ko(guide)+'</label>').join('')+'</fieldset>').join('')+
      '<button type="button" class="back" aria-controls="cap-oral-model" aria-expanded="'+open+'" data-cap-oral-model>'+
       (open?'收起示范':'查看表达示范'+(seen.has(c.id)?'（已看过）':'（会标记为已看）'))+'</button>'+
      '<section id="cap-oral-model"'+(open?'':' hidden')+'>'+
       (open?'<h3 tabindex="-1" data-cap-oral-read>示范 · 已看过</h3><p lang="ko" class="cur-cap-model">'+esc(c.model)+'</p>'+
        (c.modelTranslation?'<p>'+ko(c.modelTranslation)+'</p>':'')+'<p>'+ko(c.modelWhy)+'</p>':'')+'</section>')
    const el=sel=>host.querySelector(sel)
    const action=(sel,fn)=>{const q=el(sel);if(q)q.onclick=()=>{if(valid())fn()}}
    el('#cap-oral-scene').onchange=e=>{
     if(!valid())return
     index=Number(e.target.value);abort();open=false;consent=false;last='切换场景后，前一段录音已丢弃。'
     draw('#cap-oral-scene')
    }
    el('[data-cap-mic-consent]').onchange=e=>{
     if(!valid())return
     consent=e.target.checked
     if(!consent){abort();last='已关闭麦克风并丢弃本页录音。';draw('[data-cap-mic-consent]')}
     else el('[data-cap-record]').disabled=false
    }
    action('[data-cap-record]',()=>{
     if(state==='pending'){abort();last='已取消开启麦克风。';draw('[data-cap-record]');return}
     if(state==='recording'){finish();return}
     if(consent)start()
    })
    action('[data-cap-discard]',()=>{
     if(clip&&!root.confirm('丢弃这段本机录音？不影响课程进度。'))return
     abort();last='已丢弃录音，并关闭麦克风。';draw('[data-cap-record]')
    })
    action('[data-cap-tried]',()=>{
     if(state==='recording')finish()
     if(state==='pending'){abort();consent=false;last='已取消开启麦克风。'}
     tried.add(c.id);draw('[data-cap-oral-check]')
    })
    action('[data-cap-oral-model]',()=>{open=!open;if(open)seen.add(c.id);draw(open?'[data-cap-oral-read]':'[data-cap-oral-model]')})
    host.querySelectorAll('[data-cap-dimension]').forEach(b=>b.onchange=()=>checks.set(c.id+':'+b.dataset.capDimension,Number(b.value)))
    if(focus)el(focus)?.focus()
   }
   function finish(){
    if(state!=='recording'||!recorder)return
    root.clearTimeout(timer)
    try{state='stopping';recorder.stop();stopTracks(stream);stream=null;draw('[data-cap-discard]')}
    catch{abort();last='录音停止失败，已关闭麦克风。可以直接口述。';draw('[data-cap-record]')}
   }
   async function start(){
    if(!root.navigator.mediaDevices?.getUserMedia||!root.MediaRecorder){
     setStatus('此浏览器不能录音。'+ex.recording.noMic);return
    }
    abort()
    const generation=epoch
    state='pending';last='正在等待麦克风权限，可随时取消。';draw('[data-cap-record]')
    let obtained
    try{
     obtained=await root.navigator.mediaDevices.getUserMedia({audio:true,video:false})
     if(!valid()||generation!==epoch){stopTracks(obtained);return}
     stream=obtained;recorder=new root.MediaRecorder(stream)
     const chunks=[]
     let size=0
     recorder.ondataavailable=e=>{
      if(generation!==epoch||!e.data?.size)return
      size+=e.data.size
      if(size>REC_MAX_BYTES){
       abort();last='录音超过临时存储限制，刚才的录音已丢弃。';draw('[data-cap-record]');return
      }
      chunks.push(e.data)
     }
     recorder.onerror=()=>{
      if(generation!==epoch)return
      abort();last='录音中断，麦克风已关闭。可以不录音直接口述。';draw('[data-cap-record]')
     }
     recorder.onstop=()=>{
      if(generation!==epoch)return
      stopTracks(stream);stream=null;root.clearTimeout(timer)
      if(!valid()){abort();return}
      const media=new Blob(chunks,{type:recorder?.mimeType||''})
      if(media.size)clip=root.URL.createObjectURL(media)
      state='idle';recorder=null
      last=clip?'录音在本页可试听，麦克风已关闭。':'没有可试听的声音。可以直接口述。'
      draw(clip?'audio':'[data-cap-record]')
     }
     recorder.start(250)
     timer=root.setTimeout(finish,REC_MS)
     state='recording';last='正在录音，最多 45 秒。也可以提前停止。';draw('[data-cap-record]')
    }catch{
     stopTracks(obtained)
     if(generation!==epoch||!valid())return
     abort();last='没有取得麦克风权限、没有可用设备，或录音不可用。'+ex.recording.noMic;draw('[data-cap-record]')
    }
   }
   draw()
  }
 }
 root.HangulCapstone=Object.freeze({projectWriting,projectSpeaking,createWriting,createSpeaking})
})(typeof globalThis!=='undefined'?globalThis:window)
