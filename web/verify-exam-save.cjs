// Exercise the real input handler without network or browser timing noise.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const size of [0,50,200]){
  const listeners={},on=(k,fn)=>listeners[k]=fn;
  let raw=JSON.stringify({drafts:{},results:Array.from({length:size},(_,i)=>({paperId:'test',time:i,questionIds:Array.from({length:20},(_,j)=>'paper-1/question-'+j),score:50,total:100}))});
  let writes=0,bytes=0;
  const env={subjectStorage:{key:()=>''},createExamComposer:()=>({}),setTimeout,clearTimeout,addEventListener:on,
    window:{addEventListener:on},document:{addEventListener:on},localStorage:{getItem:()=>raw,setItem(k,v){writes++;bytes+=Buffer.byteLength(v);raw=v}}};
  vm.runInNewContext(fs.readFileSync(__dirname+'/dist/exam-practice.js','utf8'),env);
  const exam=env.createExamPractice({paperSuites:[],archiveExamPapers:[],indexedExamPapers:[],papersIndex:[],customQuizBank:[]});
  exam.bind({addEventListener:on},()=>true);
  const meter={max:1,value:0,dataset:{},getAttribute:()=>'',setAttribute(){},remove(){}};
  const region={dataset:{examPaper:'p'},querySelector:()=>meter};
  const field={dataset:{examAnswer:'a'},closest:()=>region};
  const start=performance.now();
  for(let i=1;i<=100;i++){
    field.value='解'.repeat(i);listeners.input({target:field});
  }
  const ms=performance.now()-start;
  listeners.pagehide?.();
  assert.equal(writes,1);
  assert.equal(JSON.parse(raw).drafts.p.answers.a,field.value);
  console.log({size,writes,bytes,handlerMs:ms.toFixed(2)});
}
