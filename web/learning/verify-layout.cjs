// Extended layout pass. Run after build-site, separately from timing benchmarks.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {pathToFileURL}=require('node:url');
const base=process.env.SITE_URL||pathToFileURL(require('node:path').resolve(__dirname,'../site')).href+'/';
const pages=[
  ['index.html#home','.course-start'],
  ['index.html#calculus/topics','#chapter-nav a'],
  ['index.html#calculus/examples','.library-row'],
  ['index.html#calculus/custom-examples','.library-row'],
  ['index.html#linalg/part-12','.article .katex'],
  ['index.html#linalg/quiz-small','#small-source'],
  ['index.html#calculus/quiz-exam','.exam-paper-row'],
  ['index.html#calculus/paper/1/一-1','.article details'],
  ['c/index.html#notes-pointer-course/pointer-example-18','#pointer-example-18'],
  ['c/index.html#notes-modules/module-example-06','#module-example-06'],
  ['c/index.html#notes-files/file-example-12','#file-example-12'],
  ['c/index.html#notes-third-lab/6-2','[id="6-2"] .machine-detail'],
  ['c/index.html#notes-final-practice-01/7-2','[id="7-2"] .machine-detail'],
  ['learn.html#course=c&kind=final01&id=final01-7-2&mode=test','#lab-check'],
  ['c/index.html#home/revision-guide','.revision-grid'],
  ['c/index.html#papers-final','.paper-entry'],
  ['c/index.html#notes-exam/part-9','.prep-item'],
  ['c/index.html#notes-checks/part-2','.check-result'],
  ['c/index.html#notes-all-exam-topics/part-5','#part-5 .revision-route'],
  ['learn.html#course=c&kind=lab3&id=lab3-7-3','#lab-check'],
  ['c/review.html#matrix-pointer','#matrix-pointer'],
  ['c/exam.html','#exam-start-paper'],
  ['learn.html#course=calculus','#next'],
  ['learn.html#course=linalg&id=LA-001','#next'],
  ['learn.html#course=c&id=mid26-2-2','.given-code'],
  ['learn.html#course=c&id=mid26-6-2','.prompt-field']
];
const widths=[320,375,760,980,1280];
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN});
  const issues=[];
  let checked=0;
  try{
    const p=await browser.newPage({offline:base.startsWith('file:')});
    p.setDefaultTimeout(8000);
    await p.addInitScript(()=>localStorage.setItem('minner:reading-size:v1','130'));
    p.on('pageerror',err=>issues.push([p.url(),err.message]));
    p.on('request',r=>{
      if(/^https?:/.test(r.url())&&!r.url().startsWith(base))issues.push(['external request',r.url()]);
    });
    for(const [path,sel] of pages){
      await p.setViewportSize({width:1280,height:800});
      await p.goto(base+path);
      await p.waitForSelector(sel,{state:'attached'});
      await p.evaluate(()=>document.fonts.ready);
      for(const theme of ['light','dark']){
        if(await p.getAttribute('html','data-theme')!==theme)await p.click('#theme-toggle');
        await p.waitForSelector('html[data-theme='+theme+']');
        for(const width of widths){
          await p.setViewportSize({width,height:800});
          const result=await p.evaluate(async()=>{
            await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
            return {
              overflow:document.documentElement.scrollWidth-innerWidth,
              formulaErrors:document.querySelectorAll('main .katex-error').length,
              scale:document.querySelector('.reading-size button:nth-child(2)')?.textContent
            };
          });
          if(result.overflow>0||result.formulaErrors||result.scale&&result.scale!=='130%'){
            issues.push([path,width,theme,result]);
          }
          checked++;
        }
      }
    }
    assert.deepEqual(issues,[]);
    console.log('Layout checks passed',checked,'cases at 130% reading size');
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
