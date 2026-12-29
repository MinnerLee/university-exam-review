// Compare serialized objects after assembly with the original static source scripts.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const src=vm.createContext({}),out=vm.createContext({});
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const scripts=read('dist/index.html').split('subject-storage.js')[0];
for(const [,file] of scripts.matchAll(/<script defer src="([^"?]+\.js)/g)){
  vm.runInContext(read('dist/'+file),src);
}
vm.runInContext(read('site/course-index.js'),out);
const manifest=JSON.parse(read('site/perf-manifest.json'));
const byPath=new Map(Object.entries(manifest).map(([key,{file}])=>[file,key]));
function chunk(file){
  const key=byPath.get(file);
  assert(key,'Unlisted chunk '+file);
  if(!out.reviewChunks?.[key])vm.runInContext(read('site/'+file),out);
  return out.reviewChunks[key];
}
function same(x,y,name){
  if(JSON.stringify(x)!==JSON.stringify(y))throw Error('Content mismatch at '+name);
}
const titles=Object.fromEntries(Object.entries(out.courseFinder.titles).map(([id,file])=>[id,chunk(file)]));
assert.equal(src.studySubjects.length,2);
for(const subject of src.studySubjects){
  const {id,notes,customQuizBank,paperSuites,archiveSolutions}=subject;
  const r=out.courseRoutes[id],catalog=chunk(r.directory),lib=chunk(r.papers);
  same(catalog.notes.map(n=>n.id),notes.map(n=>n.id),id+' notes order');
  same(titles[id],notes.filter(e=>!e.legacy&&e.id!=='study-navigation').map(e=>[e.id,e.title]),id+' quick titles');
  same(out.courseOverview[id].ids,customQuizBank.filter(q=>!q.legacy).map(q=>q.id),id+' exact question IDs');
  const normalized=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
  const searchRows=[];
  const {tex,chars,noteBodies}=chunk(r.search);
  for(const [rank,raw] of noteBodies){
    const body=raw.replace(/[\u0100-\u04ff]/g,c=>chars[c.charCodeAt(0)-256]).replace(/[A-Z]/g,c=>tex[c.charCodeAt(0)-65]);
    const [key,title]=titles[id][rank];
    searchRows[rank]=[key,title,normalized(key+' '+title)+body];
  }
  same(searchRows,notes.filter(e=>!e.legacy&&e.id!=='study-navigation')
    .map(e=>[e.id,e.title,normalized(e.id+' '+e.title+' '+e.text)]),id+' full search index and order');
  for(const q of customQuizBank){
    const {choicesHtml,feedbackHtml,...item}=chunk(catalog.mathFiles[q.id]).find(a=>a.id===q.id);
    same(item,q,q.id);
  }
  for(const [i,entry] of notes.entries()){
    const meta=catalog.notes[i];
    let data;
    if(catalog.mathFiles[entry.id]){
      const q=chunk(catalog.mathFiles[entry.id]).find(q=>q.id===entry.id);
      data={...meta,text:q.text,html:q.prompt+q.choicesHtml,solution:'<h4>答案</h4>'+q.answer+'<h4>解析</h4>'+q.solution+q.feedbackHtml};
    }else data=chunk(catalog.noteFiles[meta.piece]).find(n=>n.id===entry.id);
    for(const k of Object.keys(entry))same(data[k],entry[k],entry.id+' '+k);
  }
  for(const key of ['papersIndex','archiveExamPapers','indexedExamPapers','archiveMethods'])same(lib[key],subject[key],id+' '+key);
  for(const p of paperSuites)same(chunk(lib.paperFiles[p.id]).questions,p.questions,p.id);
  const all=Object.assign({},...Object.values(lib.paperFiles).map(file=>chunk(file).solutions));
  for(const [key,value] of Object.entries(archiveSolutions))same(all[key],value,key);
  console.log(id,'matched notes / custom questions / explanations',notes.length,customQuizBank.length,Object.keys(archiveSolutions).length);
}
const cnotes=vm.runInNewContext(read('../courses/c/docs/assets/generated/library.js')+';detailedLessons');
const index=vm.runInNewContext(read('site/c/assets/generated/note-catalog.js')+';detailedLessons');
for(const [i,ch] of index.entries()){
  assert.equal(ch.id,cnotes[i].id);
  same(chunk(ch.file.slice(3)),cnotes[i].sections,ch.id);
}
assert.equal(index.length,cnotes.length);
console.log('C chapters matched',index.length);

// Check every C result destination and the body used for matching its title.
const lessons=vm.runInNewContext(read('site/c/data/content.js')+';lessons');
const pack=vm.runInNewContext(read('site/learn-c.js')+';reviewData',{reviewData:{packs:{}}});
const {questions,units}=pack.packs.c;
const targets=new Map();
for(const ch of [...cnotes,...lessons]){
  targets.set(ch.id,['讲义',ch.title]);
  for(const s of ch.sections){
    for(const entry of [s,...(s.subsections||[])])targets.set(ch.id+'/'+entry.id,['笔记',entry.title]);
    for(const ex of s.examples||[])targets.set(ch.id+'/'+ex.id,['例题',ex.title]);
  }
}
same(out.courseOverview.c.ids,questions.map(q=>q.id),'C exact question IDs');
for(const {meta} of units)targets.set(meta.id,['题型',meta.title]);
const bodies=chunk(out.courseFinder.body),text=chunk(out.courseFinder.text);
const questionsById=new Map();
let formatted=0;
for(const q of questions){
  targets.set(q.id,['专项',q.title]);
  questionsById.set(q.id,q);
  const lengths=pack.c[q.id].partLengths;
  if(!lengths)continue;
  formatted++;
  let offset=0;
  const parts=lengths.map((n,i)=>{
    const part=q.prompt.slice(offset,offset+n);
    if(n||i===0)offset+=n+1;
    return part;
  });
  assert.equal(parts.filter((v,i)=>i===0||v).join('\n'),q.prompt,q.id+' prompt fields');
}
assert.equal(titles.c.length,text.length);
assert.equal(titles.c.length,targets.size);
for(const [i,[id,title,kind,section]] of titles.c.entries()){
  same(targets.get(id),[kind,title],'C search target '+id);
  targets.delete(id);
  if(section){
    const [ch,s]=section;
    assert.equal(bodies[ch][s],cnotes[ch].sections[s].body.replace(/<[^>]*>/g,''),id);
  }
  if(kind==='专项'){
    assert(text[i].includes(questionsById.get(id).prompt),id+' missing searchable prompt');
    const code=pack.c[id].questionCode;
    if(code)assert(text[i].includes(code),id+' missing searchable source');
  }
}
assert.equal(targets.size,0);
console.log('Matched title targets',Object.values(titles).map(entries=>entries.length),'C prompts with fields',formatted);
