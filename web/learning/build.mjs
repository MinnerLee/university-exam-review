import {readFileSync,writeFileSync,copyFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import './bridge.js';
import {attachLab,buildLab} from './c-lab/bundle.mjs';

const dir=fileURLToPath(new URL('.',import.meta.url));
const root=path.resolve(dir,'../..');
const read=file=>readFileSync(path.resolve(root,file),'utf8');
const load=name=>read('web/learning/'+name);
const overrides=JSON.parse(load('question-hints.json'));
const methods=new Map(['methods.tsv','linalg.tsv'].flatMap(file=>load(file).trim().split(/\r?\n/).map(row=>{
  const [id,...parts]=row.split('\t');
  if(parts.length!==4) throw Error('Invalid guidance '+id);
  return [id,parts];
})));

function math(course,file,site){
  const bank=JSON.parse(read('web/'+file+'.json'));
  const context=vm.createContext({});
  const files=course==='calculus'?['notes-calculus']:['notes-linalg-1','notes-linalg-2','notes-linalg-3','notes-linalg-4','notes-linalg-5','notes-linalg'];
  for(const name of files)vm.runInContext(read('web/dist/'+name+'.js'),context);
  const notes=context['studyNotes_'+course];
  site.summary[course]={
    examples:notes.filter(e=>!e.legacy&&(/^example-\d/.test(e.id)||e.example||e.difficulty)).map(e=>e.id)
  };
  const unitOf=q=>q.conceptId||q.topic;
  let chapter;
  for(const n of notes){
    if(n.level===2)chapter=n;
    const q=bank.find(entry=>unitOf(entry)===n.id);
    if(!q)continue;
    const [tag,rule,model,warning]=methods.get(n.id)??[];
    if(!warning)throw Error('Missing guidance '+n.id);
    const name=chapter.title.replace(/^第\s*\d+\s*章\s*/,'');
    const meta={schema:1,course,chapter:chapter.id,id:n.id,title:tag,prerequisites:[],tags:[...new Set([name,tag])]};
    site.chapters[course][chapter.id]=chapter.title;
    site.catalog.units.push({meta,rule,model,example:q.prompt,reasoning:q.solution,warning});
  }
  for(const q of bank){
    const unit=unitOf(q);
    const [tag,...fallback]=methods.get(unit);
    const [hint,step,pitfall]=overrides[q.id]??fallback;
    const kind=q.kind==='written'?'calculation':q.kind;
    site.catalog.questions.push({schema:1,course,id:q.id,unit,related:[],title:q.title,kind,level:'L'+q.level,
      tags:[tag],source:'自编题',prompt:q.prompt,options:(q.options||[]).map(o=>o.text),
      explanation:{hint,step,answer:q.answer,solution:q.solution,pitfall}});
  }
}

function cLanguage(site){
  // Only repository-owned generated scripts. Reuse the exact bank and pattern mappings of the C site.
  const ctx=vm.createContext({});
  for(const file of ['data/content','data/exam-practice','data/exam-content','assets/generated/exam-bank','data/review-topics','assets/scripts/review']){
    vm.runInContext(read('courses/c/docs/'+file+'.js'),ctx,{filename:file});
  }
  const {bank,topics,patterns,byId,machineExams}=vm.runInContext('({bank:buildExamBank(), topics:examTopics, patterns:reviewPatterns, byId:reviewQuestionIdsByPattern,machineExams})',ctx);
  site.machineExams=machineExams;
  site.summary.c={available:bank.filter(q=>!q.sourceMissing).length};
  for(const [chapter,name,anchor] of topics){
    site.chapters.c[chapter]=name;
    for(const p of patterns.filter(p=>p.topic===chapter)){
      const meta={schema:1,course:'c',chapter,id:p.id,title:p.title,prerequisites:[],tags:[...new Set([name,p.title])]};
      site.catalog.units.push({meta,rule:p.cue,model:p.method,example:p.prompt,reasoning:p.steps.join('\n')+'\n'+p.answer,warning:p.pitfall});
      site.notes[p.id]=p.href||anchor;
    }
  }
  for(const q of bank){
    const related=patterns.filter(p=>byId.get(p.id).includes(q.id));
    const p=related.find(p=>p.topic===q.topic)||related[0];
    // Unmapped recalled finals include missing question slots. Keep these in the original papers.
    if(!p && q.paper?.collectionLabel && /^(byr25cs|byr25ee)-/.test(q.id))continue;
    if(!p||q.missing)throw Error('Check C question '+q.id);
    const x=q.exercise, paper=q.paperQuestion;
    const sitting=machineExams.find(s=>s.ids.includes(q.id));
    const kind=({blank:'fill','code-blank':'code_blank'})[q.type]||q.type;
    const options=['choice','judge'].includes(kind)?q.choices:[];
    const solution=x?.steps.join('\n')||q.reason;
    const [hint,step,pitfall]=overrides[q.id]??[p.cue,x?.hint||p.method,p.pitfall];
    const disputed=!!q.manual&&options.length>0;
    const answer=disputed?paper.disputedAnswer:options.length?options[q.correct]:kind==='fill'?q.choices.join(' / '):solution;
    const parts=[q.prompt,paper?.tasks?.join('\n'),paper?.signature,paper?.input,paper?.output,paper?.limits];
    // Store offsets only. The canonical prompt remains identical for search and older drafts.
    const prompt=[q.prompt,...parts.slice(1).filter(Boolean)].join('\n');
    site.catalog.questions.push({schema:1,course:'c',id:q.id,unit:p.id,disputed,related:related.filter(t=>t!==p).map(t=>t.id),
      title:q.title||p.title,kind,level:({basic:'L1',intermediate:'L2',advanced:'L3'})[q.difficulty],
      tags:[p.title],source:[q.paper?.title||q.provenance||'课程练习',sitting&&sitting.id!==q.paper?.id?sitting.title:null,q.location].filter(Boolean).join(' · '),
      prompt,options,
      explanation:q.guide??{hint,step,answer,solution,pitfall}});
    // Source shown before submission is independent of the reference program used by the lab.
    const driver=['closest-ceiling','compact-string'].includes(x?.id)
      ? '#include <stdio.h>\n'+x.signature+'\n'+x.driver.trim() : paper?.judge;
    site.c[q.id]={note:sitting?'#'+sitting.chapter+'/'+q.location:undefined,
      partLengths:parts.slice(1).some(Boolean)?parts.map(part=>part?.length||0):undefined,
      fixedOrder:!!q.figure||!!q.diagram||disputed,figure:q.figure,questionCode:paper?.questionCode,signature:x?.signature,instruction:paper?.instruction,
      samples:paper?.samples||x?.cases,diagram:q.diagram,code:x?.code||q.referenceCode,judge:driver};
  }
}

export function buildLearning(bundle){
  const project=path.join(root,'crates/review-engine');
  const target=path.join(project,'target');
  execFileSync('cargo',['build','--locked','--release','--lib','--target','wasm32-unknown-unknown','--target-dir',target],{cwd:project,stdio:'inherit'});
  const binary=readFileSync(path.join(target,'wasm32-unknown-unknown/release/review_engine.wasm'));
  const site={summary:{},chapters:{calculus:{},linalg:{},c:{}},catalog:{units:[],questions:[]},c:{},notes:{}};
  math('calculus','custom-quiz-data',site);
  math('linalg','linalg-custom-quiz-data',site);
  cLanguage(site);
  for(const [id,parts] of Object.entries(overrides)){
    if(!site.catalog.questions.some(q=>q.id===id)||parts.length!==3||parts.some(s=>!s.trim()))throw Error('Bad hint '+id);
  }
  const paths=JSON.parse(load('paths.json'));
  const seen=new Set();
  for(const path of paths){
    const {course,unitId,prerequisiteIds,relatedUnitIds,workedExampleId,diagnosticIds}=path;
    const findUnit=id=>site.catalog.units.find(u=>u.meta.course===course&&u.meta.id===id);
    const unit=findUnit(unitId), key=course+':'+unitId;
    if(!unit||seen.has(key)||!relatedUnitIds.every(findUnit))throw Error('Invalid learning path '+key);
    seen.add(key);
    unit.meta.prerequisites=prerequisiteIds; // Rust validates targets and cycles.
    const pool=site.catalog.questions.filter(q=>q.course===course&&q.unit===unitId);
    for(const id of [workedExampleId,...diagnosticIds]){
      if(!pool.some(q=>q.id===id&&!q.disputed))throw Error('Invalid diagnostic '+id);
    }
    for(const q of pool)q.related=[...new Set([...q.related,...relatedUnitIds])];
    if(course!=='c'){
      const example=pool.find(q=>q.id===workedExampleId);
      unit.example=example.prompt;
      unit.reasoning=example.explanation.solution;
    }
  }
  attachLab(site);
  buildLab(bundle);
  const engine=globalThis.createReviewEngine(binary);
  engine(0,site.catalog);
  for(const course of Object.keys(site.chapters)){
    const hits=engine(1,{course,entity:'question'});
    const units=engine(1,{course,entity:'unit'});
    if(!units.length||hits.length!==site.catalog.questions.filter(q=>q.course===course).length)throw Error(course+' index mismatch');
    console.log(course,units.length,'units',hits.length,'questions');
  }
  // The full catalog stays available to the optional local CLI. The browser only
  // needs the key list for cross-course backups and a pack for its active subject.
  const directory={
    units:site.catalog.units.map(({meta})=>({meta})),
    questions:site.catalog.questions.map(({id,course,unit,kind})=>({id,course,unit,kind}))
  };
  writeFileSync(path.join(bundle,'learn-index.js'),'globalThis.reviewData='+JSON.stringify({
    catalog:directory,chapters:site.chapters,notes:site.notes,machineExams:site.machineExams,packs:{},c:{},paths
  })+';\n');
  for(const course of Object.keys(site.chapters)){
    const pack={units:site.catalog.units.filter(u=>u.meta.course===course),
      questions:site.catalog.questions.filter(q=>q.course===course)};
    engine(0,pack);
    const extra=course==='c'?'reviewData.c='+JSON.stringify(site.c)+';\n':'';
    writeFileSync(path.join(bundle,'learn-'+course+'.js'),
      'reviewData.packs.'+course+'='+JSON.stringify(pack)+';\n'+extra);
  }
  const {summary,...practice}=site;
  writeFileSync(path.join(bundle,'learn-data.js'),'globalThis.reviewData='+JSON.stringify(practice)+';\n');
  // Compress before base64 for both GitHub Pages and offline file://. Older engines can load the raw script.
  const raw='globalThis.reviewEngine=createReviewEngine(decodeReviewBinary("'+binary.toString('base64')+'"));';
  const fallback='learn-fallback-'+createHash('sha256').update(raw).digest('hex').slice(0,12)+'.js';
  writeFileSync(path.join(bundle,fallback),raw);
  const packed=gzipSync(binary,{level:9}).toString('base64');
  writeFileSync(path.join(bundle,'learn-engine.js'),load('bridge.js')+`
function decodeReviewBinary(base64){
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(base64);
  const text=atob(base64),bytes=new Uint8Array(text.length);
  for(let i=0;i<bytes.length;i++)bytes[i]=text.charCodeAt(i);
  return bytes;
}
globalThis.reviewEngineReady=(async()=>{
  if(globalThis.DecompressionStream)try{
    const data=decodeReviewBinary("${packed}");
    const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
    const module=await WebAssembly.compile(await new Response(stream).arrayBuffer());
    globalThis.reviewEngine=createReviewEngine(module);
    return;
  }catch{}
  await new Promise((resolve,reject)=>{
    const tag=document.createElement('script');
    tag.src="${fallback}";tag.onload=resolve;tag.onerror=reject;
    document.head.append(tag);
  });
})();`);
  for(const file of ['learn.html','learn.js','learn.css','learn-nav.css'])copyFileSync(path.join(dir,file),path.join(bundle,file));
  return site;
}
