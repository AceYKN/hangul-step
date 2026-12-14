// Storage is not switched on by visiting this page. A successful, explicitly
// confirmed restore is the only operation here that opts the old app into v2.
function createProgressBridge(book,storage,initial,notice){
 const vault=createProgressVault({catalogue:book.manifest.lessons,storage,ensure:book.load})
 const oldKey='hangul-step.v1',key='hangul-step.v2'
 let legacy=initial,view=null,last=null,opening=null,committing=null
 let queue=Promise.resolve(),problem='',saving=0
 function load(){
  if(!opening)opening=vault.open().then(async current=>{
   if(current.source!=='v2')throw Error('进度已改变，请刷新后重试')
   const projection=await vault.project(current)
   view=current
   last=JSON.stringify(projection)
   return projection
  }).finally(()=>{opening=null})
  return opening
 }
 function save(state){
  const raw=JSON.stringify(state)
  if(committing||problem)return
  if(!view){
   if(storage.getItem(key)!==null||storage.getItem(oldKey)!==legacy){
    problem='另一页的进度已变化，本页已停止写入。请刷新后再继续。'
    notice(problem)
    return
   }
   storage.setItem(oldKey,raw)
   legacy=raw
   return
  }
  if(last===raw)return
  last=raw
  saving++
  queue=queue.then(async()=>{
   if(!problem)view=await vault.saveLegacy(view,JSON.parse(raw))
  }).catch(()=>{
   problem='这次进度未保存。请检查剩余空间和其他打开的页面，保留备份后再刷新。'
   notice(problem)
  }).finally(()=>{saving--})
 }
 async function inspectCurrent(){
  await queue
  if(problem)throw Error(problem)
  const snapshot=await vault.open()
  if((view&&snapshot.revision!==view.revision)||(!view&&(snapshot.source==='v2'||storage.getItem(oldKey)!==legacy)))
   throw Error('另一页已更新进度，请刷新后重试')
  return snapshot
 }
 function confirm(ticket){
  if(committing)return committing
  committing=vault.confirm(ticket).then(async next=>{
   const projection=await vault.project(next)
   view=next
   last=JSON.stringify(projection)
   return projection
  }).finally(()=>{committing=null})
  return committing
 }
 return {vault,load,save,inspectCurrent,confirm,
  get needsLoad(){
   try{return Boolean(view)||storage.getItem(key)!==null}catch{return true}
  },
  get committing(){return committing},
  get pending(){return Boolean(saving||committing)}}
}

function showBackup(bridge,installed,flash=''){
 const notice='已完成指做完课内练习。听、读、写、说各自记录，不代表通过等级考试。'
 display(`<section class="narrow backup">
  <a class="text" href="#spiral">← 返回课程目录</a>
  <h1>进度与备份</h1>
  <p>各区分开保存。完成课程不等于独立掌握；备份保留原有练习记录，不包含答题原文、写作草稿或录音。</p>
  <section class="card pad" id="transfer-spiral"></section>
  <details class="card pad"><summary>进阶课程备份</summary><section id="transfer-curriculum"></section></details>
  <div class="card pad">
   <h2>历史学习记录</h2>
   <p id="backup-current">正在读取…</p>
   <div id="backup-skills" hidden>
    <label>查看某课的记录<select id="backup-lesson"></select></label>
    <dl id="backup-scores"></dl>
    <small>${notice}</small>
   </div>
   <p id="backup-note"></p>
  </div>
  <section class="card pad">
   <h2>备份历史学习记录</h2>
   <p>这个文件只含历史学习记录，不含入门主线或进阶课程。</p>
   <div id="backup-downloads"></div>
  </section>
  <section class="card pad">
   <h2>恢复历史学习记录</h2>
   <p>选好文件后先比较记录，确认前不会替换。分卷备份要一次选齐。</p>
   <label class="backup-pick">选择 JSON 备份<input id="backup-files" type="file" accept=".json,application/json" multiple disabled></label>
   <button id="backup-undo" class="text" hidden>预览上一次替换前的记录</button>
   <div id="backup-preview" hidden>
    <h3 id="backup-heading" tabindex="-1"></h3>
    <table><thead><tr><th scope="col">比较</th><th scope="col">当前</th><th scope="col" id="backup-target"></th></tr></thead>
     <tbody id="backup-diff"></tbody></table>
    <p id="backup-warning"></p>
    <div class="actions"><button type="button" id="backup-confirm" class="primary"></button>
    <button type="button" id="backup-cancel" class="text">取消</button></div>
   </div>
  </section>
  <p id="backup-status" role="status" aria-live="polite" tabindex="-1"></p>
 ${known()||state.step||state.mistakes.length?'<p><a class="text" href="#archive">打开历史学习记录</a></p>':''}
  </section>`)
 const root=main.querySelector('.backup')
 const el=id=>root.querySelector('#backup-'+id)
 const urls=[],alive=()=>root.isConnected&&location.hash==='#backup'
 for(const track of ['spiral','curriculum'])showLearningBackup(root,track,alive,urls)
 const say=message=>{el('status').textContent=message}
 let view,ticket,busy=false
 const origin=key=>({v1:'历史学习记录',new:'空白记录',v2:'恢复后的记录',
  previous:'替换前的快照','parts-1':'分卷备份'})[key]||'本机记录'
 const stamp=ms=>ms?new Date(ms).toLocaleString('zh-CN',{hour12:false}):'未记录'
 const node=(element,text)=>{
  const tag=document.createElement(element)
  tag.textContent=text
  return tag
 }
 const setBusy=flag=>{
  busy=flag
  for(const id of ['files','undo','confirm','cancel'])el(id).disabled=flag
 }
 const clear=()=>{
  el('preview').hidden=true
  el('files').value=''
  ticket=null
 }
 const fail=error=>{
  const message=error?.message||''
  say(/^[\u3400-\u9fff]/u.test(message)?message:'文件无法读取或空间不足，请保留原文件再试。')
  el('status').focus()
 }
 function showPreview(next){
  ticket=next
  const undo=next.source==='previous'
  const {before,after}=next
  el('heading').textContent=undo?'撤销上次替换？':'用备份替换当前记录？'
  el('target').textContent=undo?'替换前':'待恢复'
  el('diff').replaceChildren()
  for(const [title,get] of [
   ['完成课数',s=>s.completed],['错题数',s=>s.mistakes],['答题来源',s=>origin(s.origin)],
   ['备份时间',s=>stamp(s.savedAt)],['分项记录',s=>s.observations]
  ]){
   const row=document.createElement('tr'),label=node('th',title)
   label.scope='row'
   row.append(label,node('td',get(before)),node('td',get(after)))
   el('diff').append(row)
  }
  const loss=before.completed>after.completed?'将少 '+(before.completed-after.completed)+' 课。':''
  el('warning').textContent=loss+(undo?'将恢复到上次替换前的 '+after.completed+' 课、'+after.mistakes+' 道错题。':
    '确认后使用这份记录，不会合并。下次保存学习进度前，可以回到这里撤销。')
  el('confirm').textContent=undo?'确认撤销':'确认替换'
  el('preview').hidden=false
  say('')
  el('heading').focus()
 }
 async function init(){
  if(!bridge){
   el('current').textContent='浏览器不允许保存进度。请在允许存储的窗口打开本站，再恢复备份。'
   return
  }
  try{
   view=await bridge.inspectCurrent()
   if(!alive())return
   const {data}=view
   el('current').textContent='历史学习记录：已完成 '+data.records.length+' / '+course.length+' 课 · 错题 '+data.mistakes.length+' 道'
   el('note').textContent=view.warnings.join('。')
   if(data.records.length){
    const selector=el('lesson')
    for(const [i,r] of data.records.entries())selector.add(new Option('第 '+(i+1)+' 课 · '+course[i].title,r.lessonId))
    selector.selectedIndex=data.records.length-1
    const update=()=>{
     const {dimensions}=bridge.vault.report(view,selector.value,'core')
     const panel=el('scores')
     panel.replaceChildren()
     for(const [key,title] of [['read','读'],['listen','听'],['write','写'],['speak','说']]){
      const detail=node('div','')
      detail.append(node('dt',title),node('dd',dimensions[key].status))
      panel.append(detail)
     }
    }
    selector.onchange=update
    update()
    el('skills').hidden=false
   }
   el('files').disabled=false
   el('undo').hidden=!view.canUndo
   if(flash){say(flash);el('status').focus()}
   const now=Date.now(),files=await bridge.vault.backupParts(view,now)
   if(!alive())return
   const downloads=el('downloads')
   if(files.length>1)downloads.append(node('p','共 '+files.length+' 卷，请逐个保存全部文件。'))
   files.forEach((raw,i)=>{
    const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a')
    urls.push(url)
    a.className='primary'
    a.href=url
    a.download='hangul-step-'+now+(files.length===1?'':'-'+(i+1)+'-of-'+files.length)+'.json'
    a.textContent=files.length===1?'下载 JSON 备份':'下载第 '+(i+1)+' 卷'
    downloads.append(a)
   })
   downloads.append(node('small','备份时间（本机） · '+stamp(now)))
  }catch(error){
   if(!alive())return
   if(!view)el('current').textContent='本次没有改动原记录。'
   fail(error)
  }
 }
 el('files').onchange=async()=>{
  if(!view||busy)return
  const files=Array.from(el('files').files)
  clear()
  if(!files.length)return
  setBusy(true)
  try{
   if(files.length>18||files.some(f=>f.size>1024*1024))throw Error('文件过大或卷数过多。请使用完整的本站备份。')
   say('正在核对文件…')
   const chunks=await Promise.all(files.map(f=>f.text()))
   if(!alive())return
   const next=await bridge.vault.inspectParts(view,chunks)
   if(alive())showPreview(next)
  }catch(error){if(alive())fail(error)}
  finally{if(alive())setBusy(false)}
 }
 el('undo').onclick=()=>{
  if(!busy&&view?.canUndo){
   clear()
   try{showPreview(bridge.vault.rollback(view))}catch(error){fail(error)}
  }
 }
 el('cancel').onclick=()=>{
  clear()
  say('已取消，当前记录没有改动。')
  el('files').focus()
 }
 el('confirm').onclick=async()=>{
  if(busy||!ticket)return
  const undo=ticket.source==='previous'
  setBusy(true)
  say('正在恢复本机进度…')
  try{
   const restored=await bridge.confirm(ticket)
   installed(restored,undo?'已撤销，恢复到上次替换前的记录。':'已恢复备份。')
  }catch(error){
   if(alive()){clear();setBusy(false);fail(error)}
  }
 }
 init()
 return ()=>urls.forEach(url=>URL.revokeObjectURL(url))
}
