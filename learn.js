// Script transport also works for local files. Ignore payloads from a different build.
globalThis.reviewAsset=(()=>{
  const pending=new Map();
  return file=>{
    if(!pending.has(file)){
      const task=new Promise((resolve,reject)=>{
        const tag=document.createElement('script');
        const name=file.match(/chunks\/(.+)-[a-f0-9]{12}\.js$/)?.[1];
        tag.src=file;
        tag.onerror=()=>reject(Error('资源载入失败，请检查离线包或重试。'));
        tag.onload=()=>{
          const value=name?globalThis.reviewChunks?.[name]:true;
          if(value==null)reject(Error('资源版本不一致，请刷新。'));
          else resolve(value);
        };
        document.head.append(tag);
      }).catch(e=>{pending.delete(file);throw e;});
      pending.set(file,task);
    }
    return pending.get(file);
  };
})();
(async () => {
'use strict';
const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const plain = value => '<div class="plain">'+esc(value)+'</div>';
const button = (id,label,attrs='') => `<button id="${id}" ${attrs}>${label}</button>`;
const names={calculus:'数学分析',linalg:'线性代数',c:'C 语言'};
const kinds={choice:'选择题',judge:'判断题',fill:'填空题',calculation:'解答题',proof:'证明题',code_blank:'程序填空',short:'简答题',function:'函数题',design:'算法设计',coding:'编程题'};
const labels={L1:'基础',L2:'进阶',L3:'压轴'};
const params=new URLSearchParams(location.hash.slice(1));
const {catalog,chapters,notes,packs}=reviewData;
const {cLab}=globalThis;
// Older mixed-practice bookmarks stored the actual course in subject.
const initialCourse=[params.get('course'),params.get('subject')].find(id=>Object.hasOwn(names,id));
let course=initialCourse || catalog.questions.find(q=>q.id===params.get('id'))?.course || 'calculus';
const key = item=>item.course+':'+item.id;
const questions=new Map(catalog.questions.map(q=>[key(q),q]));
const units=catalog.units.map(u=>u.meta);
const maths=new Map(),banks=new Map();
const resources={calculus:['learn-calculus.js?v=f240be71de35','custom-quiz-bank.js?v=913d79e1d263'],linalg:['learn-linalg.js?v=25dc8b0c8cad','custom-quiz-linalg.js?v=922f504ccfc3'],c:['learn-c.js?v=1b8980d6c4a1']};
function loadBank(id){
  if(!banks.has(id)){
    const task=Promise.all(resources[id].filter(src=>!globalThis.reviewAsset||src.startsWith('learn-')).map(src=>new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=src;script.onload=resolve;
      script.onerror=()=>reject(Error('题库载入失败，请重新选择科目。'));
      document.head.append(script);
    }))).then(()=>{
      const bank=id==='c'||reviewData.mathFiles?.[id]?[]:id==='calculus'?globalThis.customQuizBank:globalThis.customQuiz_linalg;
      if(!bank||!packs[id])throw Error('题库内容无效');
      for(const q of bank)maths.set(id+':'+q.id,q);
      for(const q of packs[id].questions)questions.set(key(q),q);
    }).catch(e=>{banks.delete(id);throw e;});
    banks.set(id,task);
  }
  return banks.get(id);
}
const local=new Map();
function read(k,fallback){
  if(local.has(k))return local.get(k);
  try{return JSON.parse(localStorage.getItem(k))??fallback;}catch{return fallback;}
}
function save(k,v){
  try{localStorage.setItem(k,JSON.stringify(v));local.delete(k);}
  catch{local.set(k,structuredClone(v));}
  const warning=$('storage-warning');
  warning.hidden=local.size===0;
}
const prefix='minner:learning:v1:';
// The course script and its initial math batch can load while Wasm is compiling.
// Only warm an unfiltered route. Resume and queue filters must select their own batch.
const firstBank=loadBank(course);
firstBank.then(()=>{
  if(history.state?.range||[...params.keys()].some(k=>!['course','subject','id'].includes(k)))return;
  const files=reviewData.mathFiles?.[course];
  if(!files)return;
  const last=read(prefix+'last:'+course,'');
  const resume=typeof last==='string'&&last.startsWith(course+':')&&last.slice(course.length+1);
  const id=params.get('id')||resume||packs[course].questions[0]?.id;
  if(Object.hasOwn(files,id))return reviewAsset(files[id]);
}).catch(()=>{}); // start/openQuestion below own errors and retry UI.
// Both scripts are deferred. Start loading the bank above without blocking on
// the larger engine, then wait for its script and asynchronous compilation.
if(!globalThis.reviewEngineReady)await new Promise((resolve,reject)=>{
  const tag=$('learn-engine');
  tag.addEventListener('load',resolve,{once:true});
  tag.addEventListener('error',reject,{once:true});
});
await globalThis.reviewEngineReady;
const engine=globalThis.reviewEngine;
cLab.walkthrough(engine);
$('modes').before(makeReadingSize());
const target=(q,unit)=>({entity:unit?'unit':'question',course:q.course,id:q.id});
const legacy={};
let cWrong,cMastered;
const records=new Map();
let railKey='',stored;
function resetRecords(){
  for(const id of Object.keys(names))legacy[id]=read('minner-math-review:'+id+':progress',{});
  cMastered=read('c-review-notes.pattern-mastery.v1',[]);
  cWrong=read('c-review-notes.exam.mistakes.v1',[]);
  records.clear();
  railKey='';
  try{stored=new Set(Object.keys(localStorage).filter(k=>k.startsWith(prefix)));}
  catch{stored=null;}
}
resetRecords();
function record(q,unit=false,fresh=false){
  const k=prefix+(unit?'unit:':'question:')+key(q);
  if(fresh||!records.has(k)){
    const old=legacy[q.course];
    const has=list=>Array.isArray(list)&&list.includes(q.id);
    const wrong=!unit&&q.course==='c'&&has(cWrong);
    const mastered=unit?q.course==='c'&&has(cMastered):!wrong&&has(old.mastered);
    const state={mastery:mastered?'mastered':wrong||(!unit&&has(old.done))?'learning':'new',review:!unit&&has(old.saved),wrong};
    const fallback={state,streak:0,due_at:null,mistakes:0};
    let value=!fresh&&stored&&!stored.has(k)&&!local.has(k)?null:read(k,null);
    if(value){
      try{value=engine(3,value);}catch{value=null;}
    }
    records.set(k,value||fallback);
  }
  return records.get(k);
}
function hasProgress(data){
  return data.state.mastery!=='new'||data.state.review||data.state.wrong||data.mistakes||data.due_at;
}
function hasAnswer(d){
  return d&&!d.outcome&&(d.choice!=null||d.text?.trim?.()||d.checked||d.stdin?.trim?.());
}
// Backups contain no history, search terms, execution results or device-specific revisions.
function copyAnswer({prompt,options,order,text,choice,stage,used,checked,stdin,sample}){
  return {prompt,options,order,text,choice,stage,used:!!used||stage>0||!!checked,checked:!!checked,stdin,sample};
}
const maxBackup=16*1024*1024;
const backupStatus=$('import-status');
$('include-drafts').onchange=()=>{
  $('draft-note').hidden=!$('include-drafts').checked;
};
$('export-study').onclick=()=>{
  flushDraft();
  const items=[],drafts=[],include=$('include-drafts').checked;
  for(const unit of [false,true]){
    for(const q of unit?units:catalog.questions){
      const data=record(q,unit,true);
      if(hasProgress(data))items.push({key:target(q,unit),record:data});
      if(!include||unit)continue;
      const entry=current&&key(current)===key(q)?draft:read(prefix+'draft:'+key(q),null);
      if(hasAnswer(entry))drafts.push({course:q.course,id:q.id,answer:copyAnswer(entry)});
    }
  }
  const backup=include?{format:'minner-study-2',items,drafts}:{format:'minner-study-1',items};
  const file=new Blob([JSON.stringify(backup)],{type:'application/json'});
  if(file.size>maxBackup){backupStatus.textContent='备份超过 16 MB，请先单独导出进度。';return;}
  const link=document.createElement('a');
  link.href=URL.createObjectURL(file);
  link.download=(include?'minner-study-drafts-':'minner-study-')+new Date().toISOString().slice(0,10)+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),10000);
  backupStatus.textContent=`已生成 ${items.length} 条进度的备份`+(include?`，包含 ${drafts.length} 份草稿。`:'，未包含草稿。');
};
function restorable(d,q){
  return validDraft(d,q)&&hasAnswer(d)&&d.text.length<=16000
    &&(d.stdin===undefined||typeof d.stdin==='string'&&d.stdin.length<=16000)
    &&(d.sample===undefined||typeof d.sample==='string'&&/^\d{0,3}$/.test(d.sample))
    &&typeof d.used==='boolean'&&typeof d.checked==='boolean'
    &&(!d.checked||d.stage===3&&(!q.options.length||q.disputed));
}
function emptyAnswer(raw,q){
  if(raw===null||raw==='null')return true;
  let old;
  try{old=JSON.parse(raw);}catch{return false;}
  return validDraft(old,q)&&!old.used&&!old.stage&&!old.outcome&&!hasAnswer(old);
}
// Recheck immediately before each write. Roll back only the values this import wrote.
function applyBackup(batch){
  const writes=[];
  try{
    for(const row of batch.values()){
      if(localStorage.getItem(row.k)!==row.before)throw Error('changed');
      localStorage.setItem(row.k,row.after);
      writes.push(row);
    }
  }catch(error){
    let incomplete=false;
    for(const {k,before,after} of writes.reverse()){
      try{
        if(localStorage.getItem(k)!==after)continue;
        if(before===null)localStorage.removeItem(k);
        else localStorage.setItem(k,before);
      }catch{incomplete=true;}
    }
    if(incomplete)return '未能完全撤销本次导入，请检查浏览器存储空间和已有进度。';
    return error.message==='changed'?'其他页面更新了记录，请重新导入。':'浏览器存储空间不足或不可用，导入已撤销。';
  }
}
$('import-study').onclick=()=>$('import-file').click();
$('import-file').onchange=async event=>{
  const file=event.target.files[0];
  event.target.value='';
  if(!file||$('import-study').disabled)return;
  $('import-study').disabled=true;
  backupStatus.textContent='正在核对备份…';
  try{
    if(file.size>maxBackup)throw Error();
    const data=JSON.parse(await file.text());
    const drafts=data.format==='minner-study-1'?[]:data.format==='minner-study-2'?data.drafts:null;
    if(!Array.isArray(data.items)||data.items.length>5000||!Array.isArray(drafts)||drafts.length>catalog.questions.length)throw Error();
    const known=new Map([...units.map(u=>['unit:'+key(u),u]),...catalog.questions.map(q=>['question:'+key(q),q])]);
    const candidates=drafts.filter(d=>typeof d?.course==='string'&&typeof d.id==='string'&&known.has('question:'+key(d))&&Object.hasOwn(names,d.course));
    try{await Promise.all([...new Set(candidates.map(d=>d.course))].map(loadBank));}
    catch{backupStatus.textContent='题库载入失败，未写入备份，请稍后重试。';return;}
    if(!ready||loadingQuestion||!flushDraft()||draftConflict){
      backupStatus.textContent='请先等题目加载完成或处理草稿冲突，再导入。';return;
    }
    const batch=new Map();
    function stage(ref,entry,q){
      const k=prefix+ref;
      if(local.has(k)||batch.has(k))return;
      const before=localStorage.getItem(k);
      if(q?!emptyAnswer(before,q):before!==null)return;
      batch.set(k,{k,before,after:JSON.stringify(entry),q});
    }
    for(const item of data.items){
      const {entity,course,id}=item.key;
      const ref=entity+':'+course+':'+id;
      const q=known.get(ref);
      if(!q||q.course!==course||q.id!==id||hasProgress(record(q,entity==='unit',true)))continue;
      const value=engine(3,item.record);
      if(hasProgress(value))stage(ref,value);
    }
    const progress=batch.size;
    for(const d of candidates){
      const q=questions.get(key(d));
      if(!q||q.course!==d.course||q.id!==d.id||!restorable(d.answer,q))continue;
      stage('draft:'+key(q),{...copyAnswer(d.answer),revision:newRevision()},q);
    }
    const count=batch.size-progress,skipped=data.items.length+drafts.length-batch.size;
    if(!batch.size){backupStatus.textContent=`没有可新增的进度。已跳过 ${skipped} 条已有或无法匹配的记录。`;return;}
    if(!confirm(`导入 ${progress} 条专项进度和 ${count} 份草稿？已有记录和作答将保留。`)){
      backupStatus.textContent='已取消导入。';return;
    }
    const error=applyBackup(batch);
    if(error){backupStatus.textContent=error;return;}
    resetRecords();
    filter(current&&key(current));
    backupStatus.textContent=`已导入 ${progress} 条进度和 ${count} 份草稿，跳过 ${skipped} 条。`;
    if(count){
      const {q}=[...batch.values()].find(row=>row.q);
      const link=document.createElement('a');
      link.href='#'+new URLSearchParams({course:q.course,id:q.id});
      link.textContent='打开草稿 · '+q.title;
      link.onclick=event=>{
        if(!current||key(current)!==key(q))return;
        event.preventDefault();
        $('card').scrollIntoView({block:'start'});
        $('card').querySelector('#response,input:checked')?.focus({preventScroll:true});
      };
      backupStatus.append(' ',link);
    }
  }catch(err){
    backupStatus.textContent=err.name==='SecurityError'?'浏览器禁止访问本地存储，无法导入。':'文件无效，请选择专项练习导出的 JSON 文件。';
  }finally{$('import-study').disabled=false;}
};
function change(q,action,unit=false){
  const k=prefix+(unit?'unit:':'question:')+key(q);
  const previous=records.get(k)?.state;
  const next=engine(2,{record:record(q,unit,true),action,now:Math.floor(Date.now()/1000)});
  if(unit?previous?.mastery!==next.state.mastery:previous?.wrong!==next.state.wrong)railKey='';
  records.set(k,next);
  save(k,next);
}
function code(text){
  if(!text)return '';
  const lines=text.trimEnd().split('\n').map((line,i)=>`<span data-line="${i+1}">${esc(line).replace(/\b(int|long|size_t|return|if|else|while|for|void|char|const|struct|typedef|double|float|static|break|continue)\b/g,'<em>$1</em>')}</span>`);
  return '<div class="snippet"><button data-copy>复制代码</button><textarea class="copy-source" hidden readonly aria-label="可复制的原始代码">\n'+esc(text)+'</textarea><pre tabindex="0">'+lines.join('')+'</pre></div>';
}
function promptBlocks(text,lengths){
  if(!lengths)return plain(text);
  const names=['','作答要求','函数接口','输入格式','输出格式','资源限制'];
  let start=0;
  return lengths.map((size,i)=>{
    const part=text.slice(start,start+size);
    if(size||!i)start+=size+1;
    if(!size)return '';
    if(!i)return plain(part);
    return '<section class="prompt-field"><h3>'+names[i]+'</h3>'+(i===2?code(part):plain(part))+'</section>';
  }).join('');
}
function orderFor(q){
  const indexes=q.options.map((_,i)=>i);
  if(q.kind!=='judge'&&!reviewData.c[q.id]?.fixedOrder)for(let i=indexes.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [indexes[i],indexes[j]]=[indexes[j],indexes[i]];
  }
  return indexes;
}
const narrow=matchMedia('(max-width:980px)');
$('rail').open=!narrow.matches;
narrow.onchange=()=>{$('rail').open=!narrow.matches;};
let mode=params.get('mode')==='test'?'test':read(prefix+'mode','test');
let unit='',chapter='';
let list=[],current,draft;
const queueFlags=['wrong','review','due'];
function selection(){
  return {course,chapter,unit,id:current?.id,kind:$('kind').value,level:$('level').value,
    q:$('q').value.trim(),mastery:$('mastery').value,flags:[...flags]};
}
function updateLink(){
  const range=selection(),route=new URLSearchParams();
  for(const field of ['course','chapter','unit','id','kind','level']){
    if(range[field])route.set(field,range[field]);
  }
  // Persist private filters only in this history entry, never in a shared URL.
  const hash='#'+route;
  try{history.replaceState({range,hash},'',hash);}catch{}
  if(current){
    save(prefix+'continue:'+course,{...range,title:current.title,position:list.indexOf(current)+1,total:list.length});
    if(range.q||range.mastery||flags.size||chapter||unit||range.kind||range.level)save(prefix+'scope:'+course,range);
  }
  $('resume-scope').hidden=!read(prefix+'scope:'+course,null);
  $('scope-note').textContent='专项记录独立于'+(course==='c'?'机考。另有 27 道回忆题可在原卷作答。':'随堂和整卷记录。');
}
// Internal question changes use replaceState. Reopen externally pasted bookmarks in this tab.
window.addEventListener('hashchange',()=>location.reload());
const flags=new Set();
const draftKey=()=>prefix+'draft:'+key(current);
let revision,draftConflict=false;
const newRevision=()=>crypto.randomUUID?.()??Date.now()+'-'+Math.random();
const revisionOf=value=>value?.revision??JSON.stringify(value);
function canWrite(){
  if(revision===revisionOf(read(draftKey(),null)))return true;
  draftConflict=true;
  $('conflict').hidden=false;
  $('conflict').scrollIntoView({block:'nearest'});
  return false;
}
let pendingDraft;
function flushDraft(){
  return !pendingDraft||persist();
}
function scheduleDraft(){
  clearTimeout(pendingDraft);
  pendingDraft=setTimeout(persist,180);
}
$('card').addEventListener('focusout',flushDraft);
document.addEventListener('click',flushDraft,true);
window.addEventListener('pagehide',flushDraft);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushDraft();});
function persist(){
  clearTimeout(pendingDraft);
  pendingDraft=null;
  if(!canWrite())return false;
  draftConflict=false;
  $('conflict').hidden=true;
  draft.revision=revision=newRevision();
  save(draftKey(),draft);
  stored?.add(draftKey());
  // Visiting a different question must not displace an unfinished answer.
  if(hasAnswer(draft)){
    save(prefix+'unfinished:'+course,{...selection(),title:current.title,position:list.indexOf(current)+1});
  }
  return true;
}
function validDraft(value,q){
  const n=q.options.length;
  return value?.prompt===q.prompt&&value.options===JSON.stringify(q.options)&&typeof value.text==='string'
    &&Array.isArray(value.order)&&value.order.length===n&&new Set(value.order).size===n
    &&value.order.every(i=>Number.isInteger(i)&&i>=0&&i<n)
    &&(value.choice===null||value.order.includes(value.choice))
    &&[0,1,2,3].includes(value.stage);
}
function syncDraft(){
  if(!current||loadingQuestion)return;
  const newest=read(draftKey(),null);
  if(revision===revisionOf(newest))return;
  if(!validDraft(newest,current)||pendingDraft||draftConflict||$('response')===document.activeElement){
    canWrite();return;
  }
  draft=newest;revision=revisionOf(draft);
  render();
}
$('reload-draft').onclick=()=>{if(current&&canLeave())openQuestion(current);};
window.addEventListener('storage',event=>{
  const k=event.key;
  if(k===null){syncDraft();refreshProgress();return;}
  if(k==='c-review-notes.exam.mistakes.v1'||k==='c-review-notes.pattern-mastery.v1'||k.endsWith(':progress')){
    refreshProgress();return;
  }
  if(k.startsWith(prefix+'draft:')){
    if(event.newValue===null)stored?.delete(k);else stored?.add(k);
  }
  if(k.startsWith(prefix+'question:')||k.startsWith(prefix+'unit:')){
    if(event.newValue===null)stored?.delete(k);else stored?.add(k);
    records.delete(k);railKey='';
  }
  if(!current||!k.startsWith(prefix)||loadingQuestion)return;
  if(k===draftKey()){
    syncDraft();
  }else if(k.startsWith(prefix+'question:')||k.startsWith(prefix+'unit:')){
    sidebar();
    const u=units.find(x=>x.course===current.course&&x.id===current.unit);
    if(k===prefix+'question:'+key(current)||k===prefix+'unit:'+key(u))syncMarks(u);
  }
});
function syncMarks(u){
  const {state}=record(current);
  $('save').setAttribute('aria-pressed',state.review);
  $('mistake').disabled=$('master').disabled=state.wrong;
  $('master').setAttribute('aria-pressed',state.mastery==='mastered');
  $('unitMaster').setAttribute('aria-pressed',record(u,true).state.mastery==='mastered');
  $('marks').innerHTML=badges(state);
  queueNotice();
}
function badges(state){
  return (state.wrong?'<span class="badge wrong">未订正</span>':'')+(state.mastery==='mastered'?'<span class="badge correct">已掌握</span>':'');
}
function navigation(){
  document.getElementById('math-rights').hidden=course==='c';
  const id=course;
  const links=id==='c'?['c/index.html?nav=links#home/course-guide','c/review.html?nav=links','c/exam.html?nav=links']:['topics','examples','quiz'].map(x=>'index.html#'+id+'/'+x);
  document.querySelector('.current-subject').textContent=names[course];
  for(const link of document.querySelectorAll('.course-options a')){
    if(link.dataset.subject===course)link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  for(const [i,tab] of ['topics','examples','quiz'].entries()){
    document.querySelector('[data-tab="'+tab+'"]').href=links[i];
  }
}
function refreshProgress(){
  if(document.hidden)return;
  resetRecords();
  if(loadingQuestion||!ready)return;
  syncDraft();
  if(!current){if(flags.has('due'))filter();return;}
  sidebar();
  const u=units.find(x=>x.course===current.course&&x.id===current.unit);
  if(u)syncMarks(u);
  if(flags.has('due')&&!pendingDraft&&!draftConflict&&!$('card').contains(document.activeElement))filter(key(current));
}
window.addEventListener('pageshow',e=>{if(e.persisted)refreshProgress();});
document.addEventListener('visibilitychange',refreshProgress);
const chapterStats=new Map();
function indexChapters(course){
  const groups=new Map(),byUnit=new Map();
  for(const u of units)if(u.course===course){
    if(!groups.has(u.chapter))groups.set(u.chapter,{members:[],questions:[]});
    const group=groups.get(u.chapter);
    group.members.push(u);
    byUnit.set(u.id,group);
  }
  for(const q of catalog.questions)if(q.course===course)byUnit.get(q.unit).questions.push(q);
  chapterStats.set(course,groups);
}
function sidebar(){
  const range=JSON.stringify([course,chapter,unit]);
  if(!chapterStats.has(course))indexChapters(course);
  if(railKey===range)return;
  railKey=range;
  const old=$('rail').scrollTop;
  let html=`<button data-chapter="" class="${chapter?'':'selected'}">全部章节</button>`;
  for(const [ch,title] of Object.entries(chapters[course])){
    const {members:group,questions:items}=chapterStats.get(course).get(ch);
    const done=u=>record(u,true).state.mastery==='mastered';
    const pending=items.reduce((count,q)=>count+Number(record(q).state.wrong),0);
    const selected=chapter===ch;
    html+=`<button data-chapter="${ch}" class="${selected?'selected':''}">${esc(title)}<small aria-label="已掌握单元">${group.filter(done).length} / ${group.length}${pending?'<br><span class="error-count">'+pending+' 道错题</span>':''}</small></button>`;
    if(selected)for(const u of group)html+=`<button data-unit="${u.id}" class="unit ${unit===u.id?'selected':''}">${esc(u.title)}${done(u)?'<small>✓</small>':''}</button>`;
  }
  $('chapters').innerHTML=html;
  $('rail').scrollTop=old;
}
function setKinds(){
  $('lab-filter').hidden=$('lab-trace').hidden=course!=='c';
  const labOption=course==='c'?'<option value="lab">编程实训</option><optgroup label="按场次练习">'+
    reviewData.machineExams.map(s=>`<option value="${s.id}">${esc(s.title)}</option>`).join('')+'</optgroup>':'';
  const present=new Set(catalog.questions.filter(q=>q.course===course).map(q=>q.kind));
  $('kind').innerHTML='<option value="">全部题型</option>'+labOption+Object.entries(kinds).filter(([k])=>present.has(k)).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
}
function inQueue(q,now=Date.now()/1000){
  const status=$('mastery').value;
  if(status==='draft'){
    const k=prefix+'draft:'+key(q);
    if(stored&&!stored.has(k)&&!local.has(k))return false;
    const item=read(k,null);
    if(!validDraft(item,q)||!hasAnswer(item))return false;
  }
  if(!flags.size&&(!status||status==='draft'))return true;
  const {state,due_at}=record(q);
  return (!status||status==='draft'||state.mastery===status)&&
    (!flags.has('wrong')||state.wrong)&&(!flags.has('review')||state.review)&&
    (!flags.has('due')||(due_at&&due_at<=now));
}
function queueNotice(){
  const note=$('queue-note');
  note.replaceChildren();
  if(!current||inQueue(current))return;
  const left=list.filter(q=>q!==current&&inQueue(q));
  note.textContent=left.length?'本题已移出筛选范围。':'本组已无符合条件的题目，本题将移出队列。';
  const next=document.createElement('button');
  next.textContent=left.length?'继续剩余 '+left.length+' 题':'查看全部练习';
  next.onclick=()=>left.length?advance(left[0]):reset(key(current));
  note.append(next);
}
function setSelection(range){
  unit=units.find(u=>u.course===course&&u.id===range.unit)?.id||'';
  chapter=units.find(u=>u.course===course&&u.id===unit)?.chapter||
    (Object.hasOwn(chapters[course],range.chapter)?range.chapter:'');
  for(const field of ['kind','level','mastery']){
    const select=$(field);
    select.value=Array.from(select.options).some(o=>o.value===range[field])?range[field]:'';
  }
  $('q').value=typeof range.q==='string'?range.q.slice(0,128):'';
  flags.clear();
  for(const flag of queueFlags)if(Array.isArray(range.flags)&&range.flags.includes(flag))flags.add(flag);
}
function restoreRange(range){
  setSelection(range);
  filter(course+':'+range.id);
}
$('resume-scope').onclick=()=>restoreRange(read(prefix+'scope:'+course,{}));
let committed;
function canLeave(){
  flushDraft();
  if(!draftConflict)return true;
  if(!confirm('当前页有未保存的答案。放弃本页改动并读取已保存版本吗？')){
    if(committed)setSelection(committed);
    return false;
  }
  draftConflict=false;
  $('conflict').hidden=true;
  return true;
}
function filter(prefer){
  if(!ready||!canLeave())return;
  if($('mastery').value==='draft')resetRecords();
  const now=Date.now()/1000;
  const sitting=course==='c'&&reviewData.machineExams.find(s=>s.id===$('kind').value);
  const labOnly=course==='c'&&($('kind').value==='lab'||!!sitting);
  $('lab-filter').setAttribute('aria-pressed',labOnly);
  const query={q:$('q').value,entity:'question',course,chapter:chapter||null,unit:unit||null,kind:labOnly?null:$('kind').value||null,level:$('level').value||null};
  list=engine(1,query).map(k=>questions.get(key(k))).filter(q=>{
    if(sitting&&!sitting.ids.includes(q.id))return false;
    if(labOnly&&!reviewData.c[q.id]?.code)return false;
    return inQueue(q,now);
  });
  if(sitting)list.sort((a,b)=>sitting.ids.indexOf(a.id)-sitting.ids.indexOf(b.id));
  for(const b of document.querySelectorAll('[data-flag]'))b.setAttribute('aria-pressed',flags.has(b.dataset.flag));
  openQuestion(list.find(q=>key(q)===prefer)||list[0]);
}
let openTicket=0,loadingQuestion=false;
let jumpToCard=matchMedia('(max-width: 760px)').matches&&
  (params.has('id')||params.has('resume')||queueFlags.some(f=>params.has(f)))&&
  performance.getEntriesByType('navigation')[0]?.type!=='back_forward';

function retryLoad(message,load){
  $('load-notice').textContent=message+' ';
  const retry=document.createElement('button');
  retry.textContent='重试';
  retry.onclick=load;
  $('load-notice').append(retry);
}
async function openQuestion(q){
  const ticket=++openTicket;
  const file=q&&reviewData.mathFiles?.[q.course]?.[q.id];
  if(file&&!maths.has(key(q))){
    loadingQuestion=true;
    cLab.stop();
    $('card').setAttribute('aria-busy','true');
    $('card').inert=true;
    $('random').disabled=true;
    $('load-notice').textContent='正在载入题目…';
    try{
      const items=await reviewAsset(file);
      if(ticket!==openTicket)return;
      if(!Array.isArray(items)||!items.some(item=>item.id===q.id))throw Error('题库版本不匹配，请刷新页面。');
      for(const item of items)maths.set(q.course+':'+item.id,item);
    }catch(e){
      if(ticket!==openTicket)return;
      current=draft=undefined;
      loadingQuestion=false;
      $('card').removeAttribute('aria-busy');
      $('card').inert=false;
      $('card').replaceChildren();
      $('count').textContent='未载入';
      queueNotice();sidebar();navigation();
      retryLoad(q.id+' · '+e.message,()=>openQuestion(q));
      return;
    }
  }
  loadingQuestion=false;
  $('card').removeAttribute('aria-busy');
  $('card').inert=false;
  current=q;
  committed=selection();
  $('load-notice').textContent='';
  if(q){
    draft=read(draftKey(),null);
    revision=revisionOf(draft);
    // These two wording corrections keep option identity and the original draft.
    if(draft?.prompt && q.course==='c'){
      const previous={
        'struct-equality':q.prompt.replace('已初始化、类型相同的结构体变量 left 和 right，且 left 是可修改左值','已初始化且同类型的结构体变量 left 和 right'),
        'exercise-closest-ceiling':q.prompt.replace('1 ≤ n ≤ 20','n 最大为 20')
      };
      if(previous[q.id]===draft.prompt)draft.prompt=q.prompt;
    }
    if(!validDraft(draft,q)){
      draft={prompt:q.prompt,options:JSON.stringify(q.options),order:orderFor(q),text:'',choice:null,stage:0,used:false};
      persist();
    }
    if(mode==='read'&&!draft.outcome&&!draft.used){draft.used=true;persist();}
    save(prefix+'last:'+course,key(q));
  }
  updateLink();
  navigation();
  render();
  if(jumpToCard){
    jumpToCard=false;
    if(q&&$('storage-warning').hidden){
      requestAnimationFrame(()=>{
        if(ticket===openTicket&&scrollY<10&&!$('q').matches(':focus'))$('card').scrollIntoView({block:'start'});
      });
    }
  }
}
function noteLink(u){
  return u.course==='c'?'c/index.html?nav=links'+notes[u.id]:'index.html#'+u.course+'/'+u.id;
}
function learningPath(unit,q){
  const plan=reviewData.paths.find(p=>p.course===q.course&&p.unitId===unit.id);
  if(!plan)return '';
  const note=id=>{
    const target=units.find(v=>v.course===q.course&&v.id===id);
    return `<a href="${esc(noteLink(target))}" target="_blank" rel="noopener">${esc(target.title)} ↗</a>`;
  };
  const exercise=id=>{
    const item=questions.get(q.course+':'+id);
    return id===q.id?'当前题':`<a href="learn.html#course=${q.course}&amp;id=${id}" target="_blank" rel="noopener">${esc(item.title)} ↗</a>`;
  };
  return `<details class="study-path"><summary>先修知识与对照练习</summary>
    <p>${esc(plan.misconception)}</p>
    <p><strong>先掌握</strong> ${plan.prerequisiteIds.map(note).join(' · ')}</p>
    <p><strong>代表题</strong> ${exercise(plan.workedExampleId)}</p>
    <p><strong>辨析练习</strong> ${plan.diagnosticIds.map(exercise).join(' · ')}</p>
    <p><strong>关联笔记</strong> ${plan.relatedUnitIds.map(note).join(' · ')}</p></details>`;
}
function render(){
  cLab.stop();
  queueNotice();
  sidebar();
  for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',mode===b.dataset.mode);
  const q=current,i=list.indexOf(q);
  $('count').textContent=q?`第 ${i+1} / ${list.length} 题`:'0 道题';
  $('random').disabled=list.length<2;
  if(!q){
    $('card').innerHTML='<div class="empty"><h2>没有符合条件的练习</h2><p>可以取消一项筛选，或查看本学科全部题目。</p><button id="show-all">清除筛选</button></div>';
    $('show-all').onclick=()=>reset();
    return;
  }
  const u=units.find(x=>x.course===q.course&&x.id===q.unit);
  const lesson=packs[course].units.find(v=>v.meta.id===u.id);
  const e=q.explanation,m=maths.get(key(q)),extra=q.course==='c'?reviewData.c[q.id]:{};
  const {state}=record(q),us=record(u,true).state;
  const test=mode==='test',done=!!draft.outcome;
  const lab=!!extra.code;
  const isChoice=q.options.length>0;
  const locked=done||!test||draft.checked;
  const full=!test||draft.stage===3;
  const answer=m?m.answer:plain(e.answer);
  const featured=q.course==='c'?`<details class="walkthrough"><summary>配套例题 · ${esc(u.title)}</summary>${plain(lesson.example)}<div class="block">${plain(lesson.reasoning)}</div></details>`:'';
  const focus=!test?`<section class="brief"><h3>${esc(u.title)}</h3><p>${esc(lesson.rule)}</p><p>${esc(lesson.model)}</p>${featured}</section>`:'';
  const correct=q.options.indexOf(e.answer);
  const order=extra.fixedOrder?q.options.map((_,i)=>i):draft.order;
  const options=order.map((idx,pos)=>{
    const selected=idx===draft.choice;
    const mark=full&&!q.disputed?(idx===correct?'correct':selected?'wrong':''):'';
    const letter=String.fromCharCode(65+pos);
    const label=q.options[idx].replace(/\$/g,'').replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g,'$2 分之 $1').replace(/\\(left|right)/g,'');
    const result=mark==='correct'?'正确选项':mark?'你的选择，错误':'';
    return `<label class="choice ${mark}"><input type="radio" name="answer" data-idx="${idx}" aria-label="${letter}，${esc(label)}${result?'，'+result:''}" ${selected?'checked':''} ${locked?'disabled':''}><b>${letter}</b><div>${m?m.options[idx].html:esc(q.options[idx])}</div>${result?'<strong>'+result+'</strong>':''}</label>`;
  }).join('');
  const outcome={independent:'独立答对',assisted:'借助提示答对',incorrect:'未答对，已加入错题'}[draft.outcome];
  const assessment=done?`<div role="status" id="verdict" tabindex="-1" class="block ${draft.outcome==='incorrect'?'wrong':'correct'}">${draft.bySamples&&draft.outcome!=='incorrect'?'旧记录 · 仅通过公开样例':(draft.sampleFailure?'样例未通过':q.disputed&&!draft.selfAssessed?'旧版判分，建议重新核对':isChoice&&!q.disputed?'判题结果':'自评结果')+' · '+outcome}</div>`:'';
  const selfGrade=test&&!done&&(!isChoice||q.disputed)&&draft.checked;
  const showAnswer=test&&!done&&!draft.checked;
  const samples=(extra.samples||[]).map(([input,output])=>`<div class="block">样例输入${plain(input)}${full?'样例输出'+plain(output):''}</div>`).join('');
  const givenCode=extra.questionCode
    ? `<div class="given-code${/^\(1\)/.test(extra.questionCode)?' numbered':''}">${code(extra.questionCode)}</div>`
    : '';
  const reasoning=full?`<div class="block correct"><h3>参考答案</h3>${answer}</div>
    ${m||e.answer!==e.solution?'<div class="solution"><h3>分步解析</h3>'+(m?m.solution:plain(e.solution))+'</div>':''}
    ${extra.diagram?'<pre>'+esc(extra.diagram)+'</pre>':''}${code(extra.code)}
    ${extra.judge&&extra.code&&!/\bmain\s*\(/.test(extra.code)?'<details><summary>完整可运行源码（含测试入口）</summary>'+code(extra.judge+'\n'+extra.code)+'</details>':''}
    ${extra.alternative?'<details class="lab-alternative"><summary>'+esc(extra.alternative.title)+'</summary>'+plain(extra.alternative.explanation)+code(extra.alternative.code)+'</details>':''}
    ${m&&draft.choice!=null&&m.options[draft.choice]?.reason?'<div class="block warning"><h3>选项辨析</h3>'+esc(m.options[draft.choice].reason)+'</div>':''}
    <div class="block warning"><h3>考点易错点</h3>${esc(e.pitfall)}</div>`:'';
  $('card').innerHTML=`<article>
    <div class="row meta"><span>${names[q.course]}</span><span>${esc(q.source)}</span><span>${esc(q.id)}</span><span class="badge ${q.level}">${q.level} ${labels[q.level]}</span><span>${kinds[q.kind]}</span>
    <span id="marks" class="row">${badges(state)}</span><button id="edit-filters" type="button" aria-label="返回筛选区">筛选 ↑</button></div>
    ${!test?learningPath(u,q):''}${focus}<h2>${esc(q.title)}</h2>
    <div class="row meta"><button id="scope">${esc(u.title)} · 练同类题</button><a href="${esc(extra.note?'c/index.html?nav=links'+extra.note:noteLink(u))}">回看笔记 ↗</a></div>
    ${q.disputed?'<p class="block warning disputed">题意有歧义 · 保留原卷措辞。请核对假设后自评，系统不会按选项自动判错。 <a href="learn.html#course=c&id=finite-search" target="_blank" rel="noopener">练条件明确的变式 ↗</a></p>':''}
    <div class="prompt">${m?m.prompt:promptBlocks(q.prompt,extra.partLengths)}${givenCode}
      ${extra.figure?`<figure><img style="max-width:100%" src="c/${esc(extra.figure.src)}" alt="${esc(extra.figure.alt)}"></figure>`:''}
      ${extra.judge?'<p><strong>考试提交</strong> 按接口实现函数，网页测试会补上 main。'+(q.id==='exercise-closest-ceiling'?'返回最高分或 −1，由 main 打印，函数内无需打印。':'按题意返回结果或写回参数。')+'</p>':''}
      ${extra.signature?'<h3>函数接口</h3>'+code(extra.signature):''}
      ${extra.instruction?plain(extra.instruction):''}
      ${extra.judge?'<details><summary>函数测试主程序 · 网页运行用</summary>'+code(extra.judge)+'</details>':''}${lab?'<details><summary>'+(extra.supplement?'补充样例':'公开样例')+' · '+extra.samples.length+' 组'+(full?'':'输入')+'</summary>'+samples+'</details>':samples}</div>
    ${isChoice?'<fieldset><legend>单选题</legend>'+options+'</fieldset>':''}
    ${lab?cLab.markup():!isChoice&&test?`<textarea id="response" maxlength="16000" class="${m?'':'code'}" ${done||draft.checked?'readonly':''} aria-label="我的答案" placeholder="写下答案或解题过程，核对后自评" rows="${q.kind==='fill'?2:5}">${esc(draft.text)}</textarea>`:''}
    ${showAnswer?'<div class="row actions">'+button('submit',q.disputed?'核对两种解释':isChoice?'提交答案':'核对答案','class="primary" '+((isChoice?draft.choice===null:!draft.text.trim())?'disabled':''))+'</div>':''}
    ${draft.sampleCount?'<div class="block">公开样例通过 '+draft.sampleCount+' / '+extra.samples.length+'。请再检查最小输入、极值和特殊分支。你还会补哪个边界用例？</div>':''}
    ${assessment}
    ${test&&draft.used&&!done?'<small>本轮已查看学习材料。独立重做答对后可移出错题。</small>':''}
    <div class="answer">
      ${[e.hint,e.step,reasoning].map((body,j)=>!test&&j<2?'':`<details data-stage="${j+1}" ${!test||draft.stage>=j+1?'open':''}><summary>${['思路提示','关键一步','答案与完整解析'][j]}</summary>${!test||draft.stage>=j+1?(j===2?body:'<div class="block">'+esc(body)+'</div>'):''}</details>`).join('')}
    </div>
    ${selfGrade?'<div class="row actions">核对结果'+button('right','答对了','class="primary"')+button('wrong','需要订正')+'</div>':''}
    <div class="row actions">${button('save','待复习','aria-pressed="'+state.review+'"')}${button('mistake','标为错题',state.wrong?'disabled':'')}${button('master','本题已掌握','aria-pressed="'+(state.mastery==='mastered')+'" '+(state.wrong?'disabled':''))}${button('unitMaster','考点已掌握','aria-pressed="'+(us.mastery==='mastered')+'"')}
    ${done||draft.used||draft.checked?button('redo','重新作答'):''}</div>
    <footer class="line">${button('prev','← 上一题',i?'':'disabled')}<span>${i+1} / ${list.length}</span>${button('next','下一题 →',i+1<list.length?'class="primary"':'disabled')}</footer>
  </article>`;
  if(lab)cLab.attach({extra,draft,test,locked:locked||draft.checked,persist:scheduleDraft,engine,
    grade:passed=>{
      if(!passed){draft.sampleFailure=true;grade(false);return;}
      draft.sampleCount=extra.samples.length;
      draft.checked=true;draft.stage=3;
      refresh('.answer details:last-child summary');
    }});
  fitMath();
}
function fitMath(){
  for(const el of $('card').querySelectorAll('.katex-display')){
    if(el.clientWidth&&el.scrollWidth>el.clientWidth+1){
      el.tabIndex=0;el.setAttribute('role','region');el.setAttribute('aria-label','横向滚动查看公式');
    }else for(const name of ['tabindex','role','aria-label'])el.removeAttribute(name);
  }
  const inline=[...$('card').querySelectorAll('.katex')].filter(el=>!el.closest('.katex-display'));
  for(const el of inline){
    if(!el.classList.contains('wide'))continue;
    el.classList.remove('wide');
    for(const name of ['tabindex','role','aria-label'])el.removeAttribute(name);
  }
  const wide=inline.filter(el=>el.offsetWidth>el.parentElement.clientWidth&&el.parentElement.clientWidth>0);
  for(const el of wide){
    el.classList.add('wide');
    if(!el.closest('a,button,label')){
      el.tabIndex=0;
      el.setAttribute('role','region');
      el.setAttribute('aria-label','横向滚动查看公式');
    }
  }
}
let width=0;
new ResizeObserver(([entry])=>{
  if(entry.contentRect.width!==width){
    width=entry.contentRect.width;
    fitMath();
  }
}).observe($('card'));
document.fonts.addEventListener('loadingdone',fitMath);
window.addEventListener('reading-size-change',fitMath);
$('card').addEventListener('toggle',fitMath,true);
function refresh(focus){
  if(!persist())return;
  render();
  if(focus)document.querySelector(focus)?.focus({preventScroll:true});
}
function grade(correct){
  if(draft.outcome||!canWrite())return;
  const outcome=correct?(draft.used?'assisted':'independent'):'incorrect';
  change(current,{type:'graded',outcome});
  if(current.disputed)draft.selfAssessed=true;
  draft.outcome=outcome;
  draft.stage=3;
  refresh('#verdict');
}
async function advance(q){
  const now=Date.now()/1000;
  if(!q||!canLeave())return;
  list=list.filter(item=>item===q||inQueue(item,now));
  await openQuestion(q);
  if(current!==q||loadingQuestion)return;
  $('card').scrollIntoView({block:'start'});
  $('card').querySelector('h2')?.setAttribute('tabindex','-1');
  $('card').querySelector('h2')?.focus({preventScroll:true});
}
function reset(prefer){
  flags.clear();
  for(const id of ['q','kind','level','mastery'])$(id).value='';
  unit=chapter='';
  filter(prefer);
}
let switchId=0,ready=false;
async function selectCourse(value){
  if(!Object.hasOwn(names,value))return;
  const token=++switchId;
  try{await loadBank(value);}
  catch(e){if(token===switchId)retryLoad(e.message,()=>selectCourse(value));return;}
  if(token!==switchId||!canLeave())return;
  engine(0,packs[value]);
  course=value;
  ready=true;
  setKinds();
  unit=chapter='';
  reset(read(prefix+'last:'+course,''));
}
document.querySelector('.course-options').onclick=e=>{
  const link=e.target.closest('a[data-subject]');
  if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(!ready||course!==link.dataset.subject)selectCourse(link.dataset.subject);else switchId++;
  document.querySelector('.subject-picker summary').focus({preventScroll:true});
  window.scrollTo(0,0);
};
function searchPractice(){
  $('q').focus({preventScroll:true});
  $('q').scrollIntoView({block:'center'});
  $('q').select();
}
document.querySelector('.search-open').onclick=searchPractice;
$('learn-link').onclick=e=>{e.preventDefault();$('card').scrollIntoView();};
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea,select,[contenteditable]')){
    e.preventDefault();
    searchPractice();
  }
});
$('reset').onclick=reset;
$('lab-filter').onclick=()=>{
  $('kind').value=$('lab-filter').getAttribute('aria-pressed')==='true'?'':'lab';
  filter(current&&key(current));
};
$('q').oninput=e=>{if(!e.isComposing)filter();};
$('q').oncompositionend=()=>filter();
for(const id of ['kind','level','mastery'])$(id).onchange=()=>filter();
$('flags').onclick=e=>{
  const f=e.target.dataset.flag;
  if(!f)return;
  if(flags.has(f))flags.delete(f);else flags.add(f);
  filter();
};
$('modes').onclick=e=>{
  const next=e.target.dataset.mode;
  if(!ready||!next||next===mode||loadingQuestion||draftConflict)return;
  mode=next;
  save(prefix+'mode',mode);
  if(current&&mode==='test'&&!draft.outcome&&!draft.checked){draft.stage=0;persist();}
  if(current&&mode==='read'){draft.used=true;persist();}
  render();
};
$('chapters').onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.unit){
    unit=b.dataset.unit;
    if(narrow.matches)$('rail').open=false;
  }else{chapter=b.dataset.chapter;unit='';}
  filter();
};
$('random').onclick=()=>{
  const rest=list.filter(q=>q!==current);
  if(rest.length)advance(rest[Math.floor(Math.random()*rest.length)]);
};
$('card').onkeydown=e=>{
  if(e.key==='Enter'&&e.target.matches('[data-idx]')){e.preventDefault();$('submit')?.click();}
};
$('card').oninput=e=>{
  if(e.target.matches('[data-idx]')){
    draft.choice=Number(e.target.dataset.idx);
    persist();
    $('submit').disabled=false;
    return;
  }
  if(e.target.id==='response'&&mode==='test'&&!draft.checked&&!draft.outcome){
    draft.text=e.target.value;
    delete draft.sampleCount;
    scheduleDraft();
    $('submit').disabled=!draft.text.trim();
  }
};
$('card').onclick=async e=>{
  if(loadingQuestion||draftConflict&&e.target.closest('button:not([data-copy]),summary,input[type=radio]')){e.preventDefault();return;}
  const summary=e.target.closest('summary');
  if(summary&&mode==='test'&&summary.parentElement.dataset.stage){
    const stage=Number(summary.parentElement.dataset.stage);
    if(stage>draft.stage){
      e.preventDefault();
      draft.stage=stage;
      draft.used=true;
      refresh('[data-stage="'+stage+'"] summary');
    }
    return;
  }
  const b=e.target.closest('button');
  if(!b||!current)return;
  const q=current;
  const u=units.find(x=>x.course===q.course&&x.id===q.unit);
  if(b.hasAttribute('data-copy')){
    const source=b.nextElementSibling;
    try{await navigator.clipboard.writeText(source.value);b.textContent='已复制';}
    catch{
      source.hidden=false;
      source.rows=6;
      source.focus();source.select();
      b.textContent='已选中，请复制';
    }
    return;
  }
  switch(b.id){
    case 'edit-filters':
      window.scrollTo(0,0);$('q').focus({preventScroll:true});return;
    case 'submit':
      if(q.options.length&&!q.disputed){grade(q.options[draft.choice]===q.explanation.answer);return;}
      draft.checked=true;draft.stage=3;refresh('.answer details:last-child summary');return;
    case 'right':case 'wrong':grade(b.id==='right');return;
    case 'save':change(q,{type:'review',enabled:!record(q).state.review});break;
    case 'mistake':change(q,{type:'flag_wrong'});break;
    case 'master':change(q,{type:'mastered',enabled:record(q).state.mastery!=='mastered'});break;
    case 'unitMaster':change(u,{type:'mastered',enabled:record(u,true).state.mastery!=='mastered'},true);break;
    case 'redo':
      if(!canWrite())return;
      mode='test';save(prefix+'mode',mode);
      save(draftKey(),null);
      advance(q);return;
    case 'prev':case 'next':advance(list[list.indexOf(q)+(b.id==='prev'?-1:1)]);return;
    case 'scope':
      course=q.course;chapter=u.chapter;unit=u.id;
      setKinds();
      flags.clear();
      for(const field of ['q','mastery','level'])$(field).value='';
      filter(key(q));return;
    default:return;
  }
  syncMarks(u);sidebar();
};
async function start(first){
  const token=++switchId;
  $('load-notice').textContent='';
  try{await (first??loadBank(course));}
  catch(e){
    if(token===switchId){
      $('card').textContent='题库暂时无法打开，检查离线包或网络后可重新加载。';
      retryLoad(e.message,()=>start());
    }
    return;
  }
  if(token!==switchId)return;
  engine(0,packs[course]);
  ready=true;
  setKinds();
  const saved=history.state?.range;
  const resume=read(prefix+'continue:'+course,null);
  const unfinished=read(prefix+'unfinished:'+course,null);
  const requested=params.has('resume')&&params.get('id');
  const target=requested&&unfinished?.id===requested?unfinished:resume;
  if(params.has('resume')&&target&&(!requested||target.id===requested)){
    setSelection(target);
    const q=questions.get(course+':'+target.id);
    // A mark can change after the draft was saved. Resume the answer even then.
    if(q&&!inQueue(q)){flags.clear();$('mastery').value='';}
    filter(course+':'+target.id);
  }
  else if(saved?.course===course&&(history.state.hash?history.state.hash===location.hash:
    (saved.id||'')===(params.get('id')||'')&&!queueFlags.some(f=>params.has(f))))restoreRange(saved);
  else{
    setSelection({...Object.fromEntries(params),flags:queueFlags.filter(f=>params.has(f)&&params.get(f)!=='0')});
    filter(params.get('id')?course+':'+params.get('id'):read(prefix+'last:'+course,''));
  }
}
await start(firstBank);
})().catch(error=>{
  document.getElementById('card').textContent='练习页未能载入，请刷新页面或重新构建离线版。';
  console.error(error);
});
