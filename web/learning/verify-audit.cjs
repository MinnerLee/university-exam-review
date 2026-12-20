const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict'),path=require('node:path');
const base=process.env.SITE_URL || require('node:url').pathToFileURL(path.resolve(__dirname,'../site')).href+'/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN});
 try{
  const ctx=await browser.newContext({offline:base.startsWith('file:'),viewport:{width:390,height:844}});
  const p=await ctx.newPage();
  p.setDefaultTimeout(7000);
  p.on('pageerror',e=>{throw e});
  const go=async id=>{
    await p.goto(base+'learn.html#course=c&id='+id);
    await p.waitForSelector('.meta span:nth-child(3):text-is("'+id+'")');
  };
  await go('mid26-2-4');
  const count=await p.evaluate(async()=>{
    function perms(a){return !a.length?[[]]:a.flatMap(x=>perms(a.filter(y=>x!==y)).map(t=>[x,...t]));}
    const k='minner:learning:v1:draft:c:mid26-2-4', all=perms([0,1,2,3]);
    for(const order of all){
      const draft=JSON.parse(localStorage.getItem(k));
      Object.assign(draft,{order,choice:3,revision:crypto.randomUUID(),stage:0,outcome:null,used:false});
      const newValue=JSON.stringify(draft);
      localStorage.setItem(k,newValue);
      window.dispatchEvent(new StorageEvent('storage',{key:k,newValue}));
      if(!document.querySelector('[data-idx="3"]:checked'))throw Error('Old choice lost');
      document.querySelector('#submit').click();
      const label=document.querySelector('.choice.correct input');
      const solution=document.querySelector('.solution').textContent;
      if(label.dataset.idx!=='3'||!label.ariaLabel.startsWith('ABCD'[order.indexOf(3)]+'，x != 0 &&')||
         !draft.options||JSON.parse(draft.options).some(expr=>!solution.includes(expr)))throw Error('Shuffle '+order);
    }
    return all.length;
  });
  assert.equal(count,24);
  await go('mid26-2-10');
  await p.click('[data-idx="2"]');await p.click('#submit');
  await p.waitForSelector('#right');
  assert.equal(await p.locator('.choice.correct,.choice.wrong,#verdict').count(),0);
  await p.click('#right');
  assert.match(await p.innerText('#verdict'),/自评结果/);
  await go('finite-search');
  await p.click('[data-idx="1"]');await p.click('#submit');
  assert.match(await p.innerText('#verdict'),/独立答对/);
  await p.goto(base+'c/exam.html?question=mid26-2-10');
  await p.check('[data-response][value="2"]');
  await p.click('#exam-submit');
  const summary=await p.innerText('#exam-summary');
  assert.match(summary,/1 题待自评/);
  assert.match(summary,/可自动判分 0 分/);
  await p.reload();await p.waitForSelector('#exam-summary');
  assert.equal(await p.innerText('#exam-summary'),summary);
  await p.click('[data-action="self-correct"]');
  assert.match(await p.innerText('#exam-summary'),/2 \/ 2/);
  await p.evaluate(()=>{
    const k='c-review-notes.exam.session.v1',s=JSON.parse(localStorage.getItem(k));
    delete s.gradingRevision;
    s.selfGrades={};
    // Legacy score was 0 for answer "3". Reload must preserve it.
    localStorage.setItem(k,JSON.stringify(s));
  });
  await p.reload();await p.waitForSelector('#exam-summary');
  assert.match(await p.innerText('#exam-summary'),/0 \/ 2/);
  await p.goto(base+'c/paper-2026-midterm.html#q-2-10');
  assert.match(await p.innerText('#q-2-10'),/题意有歧义/);
  await p.goto(base+'index.html#home');
  await p.waitForSelector('.course-start');
  await p.evaluate(()=>{
    const key='minner:learning:v1:question:c:';
    localStorage.setItem('c-review-notes.exam.mistakes.v1',JSON.stringify(['mid26-2-4','finite-search']));
    localStorage.setItem(key+'mid26-2-4','{"state":{"wrong":false}}');
    localStorage.setItem(key+'finite-search','{');
    localStorage.setItem(key+'deleted-id','{"state":{"wrong":true}}');
  });
  await p.reload();
  assert.equal(await p.innerText('[data-course-card=c] a[href*="wrong=1"] small'),'1');
  await p.goto(base+'index.html#calculus/quiz-exam');
  await p.locator('.exam-paper-row').first().click();
  const answer=p.locator('[data-exam-answer]').first();
  await answer.fill('第一步');
  await p.reload();assert.equal(await answer.inputValue(),'第一步');
  await answer.fill('');
  assert.equal(await p.locator('.exam-track progress').evaluate(m=>m.value),0);
  await answer.fill('保留末字');
  await answer.blur();
  const second=await ctx.newPage();
  await second.goto(p.url());
  const other=second.locator('[data-exam-answer]').first();
  assert.equal(await other.inputValue(),'保留末字');
  await answer.fill('先存的内容');await answer.blur();
  await other.fill('冲突草稿');await other.blur();
  await second.waitForSelector('[data-save-notice]:not([hidden])');
  assert.match(await second.inputValue('[data-save-notice] textarea'),/冲突草稿/);
  await p.reload();assert.equal(await answer.inputValue(),'先存的内容');
  await p.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('quota')}});
  await answer.fill('无法持久化');await answer.blur();
  await p.waitForSelector('[data-save-notice]:not([hidden])');
  assert.match(await p.inputValue('[data-save-notice] textarea'),/无法持久化/);
  console.log('Audit checks passed: 24 orders, original and variant, saved manual score, draft conflict');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
