const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {pathToFileURL}=require('node:url');
const base=process.env.SITE_URL||pathToFileURL(require('node:path').resolve(__dirname,'../site')).href+'/';
async function checkRevisionGuide(p,fit){
  const index=base+'c/index.html';
  await p.goto(index+'#home/revision-guide');
  await p.waitForSelector('.revision-grid');
  const groups=await p.locator('.revision-groups [data-group]').evaluateAll(nodes=>
    nodes.map(n=>[n.dataset.group,[...n.querySelectorAll('a')].map(a=>a.href)]));
  assert.deepEqual(groups.map(([id,links])=>[id,links.length]),
    [['exam-prep',3],['exercise-guide',4],['exam-practice',3],['machine-exams',3]]);
  for(const [id,links] of groups){
    assert.deepEqual(await p.locator('#topic-'+id+' li a').evaluateAll(ns=>ns.map(n=>n.href)),links);
  }
  await fit();
  await p.click('#topic-exam-practice [href="#papers-midterm"]');
  await p.waitForSelector('#paper-mid26');
  assert.equal(await p.locator('.paper-row').count(),5);
  assert.equal(await p.locator('#mark-complete').count(),0);
  await p.click('.revision-route [href="#papers-final"]');
  await p.waitForSelector('#paper-byr25cs');
  assert.equal(await p.locator('.paper-row').count(),7);
  assert((await p.innerText('#paper-byr25cs')).includes('缺编程第 3 题'));
  assert((await p.innerText('#paper-byr25ee')).includes('9 题可作答'));
  await p.click('#paper-byr25cs .paper-actions a.primary');
  await p.waitForSelector('#exam-directory input');
  assert.equal(await p.inputValue('#exam-paper'),'byr25cs');
  assert.equal(await p.locator('#exam-directory input:enabled').count(),18);
  await p.goto(index+'#papers-final');
  await p.click('#paper-byr25cs .paper-focus a:first-of-type');
  await p.waitForSelector('#part-5 .revision-route');
  assert(p.url().endsWith('#notes-all-exam-topics/part-5'));
  assert.equal(await p.locator('.article-body .revision-route').count(),7);
  await p.click('#part-5 .revision-route a[href*="topic=memory"]');
  await p.waitForSelector('#exam-directory input');
  assert.equal(await p.inputValue('#exam-topic'),'memory');
  await p.goto(index+'#notes-exam/part-9');
  await p.waitForSelector('.prep-item');
  assert.equal(await p.locator('.prep-item').count(),31);
  assert.equal(await p.locator('.prep-options input').count(),48);
  assert.equal(await p.locator('.prep-item details[open]').count(),0);
  const first=p.locator('.prep-item').first();
  await first.locator('input[value="A"]').check();
  await first.locator('summary').click();
  assert((await first.innerText()).includes('选 A'));
  await p.evaluate(()=>dispatchEvent(new Event('beforeprint')));
  assert.equal(await p.locator('.prep-item details[open]').count(),31);
  await fit();
  await p.evaluate(()=>dispatchEvent(new Event('afterprint')));
  assert.equal(await p.locator('.prep-item details[open]').count(),1);
  await first.locator('a').click();
  await p.waitForSelector('#part-1 .revision-route');
  assert(p.url().endsWith('#notes-all-exam-topics/part-1'));
  await p.goto(index+'#notes-checks/part-2');
  await p.waitForSelector('.check-result');
  assert.equal(await p.locator('.check-result').count(),19);
  await p.locator('.check-result summary').first().click();
  assert((await p.innerText('.check-result[open]')).includes('0'));
  await p.click('#menu-button');
  await p.click('[data-group="exam-practice"] summary');
  assert.equal(await p.locator('.revision-groups details[open]').count(),1);
  await p.click('#sidebar [href="#papers-final"]');
  await p.waitForSelector('#paper-byr25cs');
  assert.equal(await p.getAttribute('#menu-button','aria-expanded'),'false');
  console.log('C revision guide passed: categories, papers, topic links and written practice');
}
async function checkFinalPractice(p,fit){
  const numbers=['6-1','6-2','6-3','6-4','7-1','7-2','7-3','7-4','7-5','7-6'];
  const ids=numbers.map(n=>'final01-'+n);
  await p.goto(base+'c/index.html#notes-final-practice-01');
  await p.waitForSelector('.machine-task');
  assert.deepEqual(await p.locator('.machine-task').evaluateAll(rows=>rows.map(r=>r.id)),numbers);
  assert.equal(await p.locator('.machine-sample').count(),13);
  const weights = p.locator('[id="7-2"]');
  assert((await weights.innerText()).includes('400 ms'));
  assert.deepEqual(await weights.locator('.machine-sample pre').allTextContents().then(rows=>rows.map(row=>row.trim())),
    ['11\n1 2 1 3 2 1 2 1 3 2 1','4 3','5\n2 2 2 2 2','3 3']);
  assert.equal(await p.locator('.machine-detail pre code').filter({hasText:'int main(void)'}).count(),4);
  assert.equal(await p.locator('.machine-detail[open]').count(),0);
  await fit();
  await p.click('#overview a[href*="kind=final01"]');
  for(const [i,id] of ids.entries()){
    await p.waitForSelector('.meta span:text-is("'+id+'")');
    assert.equal(await p.inputValue('#kind'),'final01');
    assert((await p.innerText('#count')).includes((i+1)+' / '+ids.length));
    assert.equal(await p.locator('main a[href$="#notes-final-practice-01/'+numbers[i]+'"]').count(),1);
    if(i<4){
      await p.click('#lab-template');
      const code=await p.inputValue('#response');
      assert(code.includes(['edit','clearBalls','ways','light'][i]+'(')&&!code.includes('main('));
    }
    await p.click('.answer [data-stage="3"] summary');
    await p.waitForSelector('.answer .solution');
    assert((await p.innerText('.answer')).includes('复杂度'));
    await fit();
    if(id==='final01-7-2'){
      await p.click('.answer .lab-alternative summary');
      assert((await p.innerText('.answer .lab-alternative')).includes('cnt[i] / k'));
      await fit();
    }
    if(i+1<ids.length)await p.click('#next');
  }
  await p.goto(base+'c/exam.html?source=final01');
  await p.waitForSelector('#exam-directory input');
  assert.deepEqual(await p.locator('#exam-directory input').evaluateAll(ns=>ns.map(n=>n.value)),ids);
  await p.click('#exam-start-paper');
  await p.waitForSelector('[data-question="final01-6-1"]');
  assert.equal(await p.locator('#exam-numbers button').count(),ids.length);
  await fit();
  console.log('Final practice 01 passed: notes, code, templates, ordering and paper');
}
async function checkMachineExams(p,fit){
  const numbers=['6-1','6-2','7-1','7-2','7-3'];
  const ids=numbers.map(n=>'lab3-'+n);
  await p.goto(base+'c/review.html');
  await p.fill('#pattern-search','第三次机考');
  await p.waitForSelector('#pattern-results:has-text("5 个专题")');
  await p.click('.review-toolbar a[href$="#home/topic-machine-exams"]');
  await p.waitForSelector('#topic-machine-exams[open]');
  const sidebar=p.locator('#sidebar [data-group="machine-exams"] a');
  assert.deepEqual(await sidebar.allTextContents(),['第一次机考','第二次机考','第三次机考']);
  assert.equal(await p.locator('#sidebar [data-group="exam-practice"], #sidebar [data-group="exam-prep"]').count(),2);
  await p.click('#topic-machine-exams a[href$="#notes-third-lab"]');
  await p.waitForSelector('.machine-task');
  assert.deepEqual(await p.locator('.machine-task').evaluateAll(rows=>rows.map(r=>r.id)),numbers);
  assert.equal(await p.locator('.machine-detail[open]').count(),0);
  const alternatives=p.locator('.machine-task .machine-detail').filter({has:p.locator('summary:has-text("课件解法")')});
  assert.equal(await alternatives.count(),numbers.length);
  const programs=await alternatives.locator('pre code').allTextContents();
  assert.equal(programs.length,numbers.length);
  const pathCodes=p.locator('[id="6-2"] pre code').filter({hasText:'int top ='});
  assert.equal(await pathCodes.count(),2);
  for(const code of await pathCodes.all()){
    assert((await code.textContent()).includes("s[i] != '\\0'"));
    assert.equal(await code.evaluate(el=>getComputedStyle(el).fontVariantLigatures),'none');
  }
  assert.equal(await p.locator('.machine-detail').count(),17+numbers.length);
  await p.evaluate(()=>dispatchEvent(new Event('beforeprint')));
  assert.equal(await p.locator('.machine-detail[open]').count(),17+numbers.length);
  await fit();
  await p.evaluate(()=>dispatchEvent(new Event('afterprint')));
  assert.equal(await p.locator('.machine-detail[open]').count(),0);
  await p.click('#overview a[href*="kind=lab3"]');
  for(const [i,id] of ids.entries()){
    await p.waitForSelector('.meta span:text-is("'+id+'")');
    assert.equal(await p.inputValue('#kind'),'lab3');
    assert.equal(await p.getAttribute('[data-mode=test]','aria-pressed'),'true');
    assert((await p.innerText('#count')).includes((i+1)+' / 5'));
    assert.equal(await p.locator('.answer details[open]').count(),0);
    const link='a[href$="#notes-third-lab/'+numbers[i]+'"]';
    assert.equal(await p.locator('main '+link).count(),1);
    if(i<2){
      await p.click('#lab-template');
      const code=await p.inputValue('#response');
      assert(code.startsWith(i ? 'void getPath(char s[]) {' : 'int triangle(int m, int n) {'));
      assert(!code.includes('main('));
    }
    await p.click('.answer [data-stage="3"] summary');
    await p.waitForSelector('.answer .solution');
    assert((await p.innerText('.answer')).includes('复杂度'));
    const alt=p.locator('.answer .lab-alternative');
    assert.equal(await alt.locator('pre').isVisible(),false);
    await alt.locator('summary').click();
    assert.equal(await alt.locator('pre').isVisible(),true);
    assert.equal(await alt.locator('.copy-source').inputValue(),programs[i]);
    await fit();
    if(i<4)await p.click('#next');
    else await p.click('main '+link);
  }
  await p.waitForSelector('[id="7-3"] .machine-task-head');
  assert(await p.locator('[id="7-3"]').evaluate(el=>el.getBoundingClientRect().top<innerHeight));
  await p.click('[id="7-3"] a[href*="question="]');
  await p.waitForSelector('[data-question="lab3-7-3"]');
  await p.click('#exam-attempt [data-action="check"]');
  await p.waitForSelector('.exam-explanation:has-text("分步解析")');
  assert((await p.innerText('.exam-explanation')).includes('need + 2 * d'));
  await p.click('.exam-explanation .machine-detail summary');
  assert((await p.innerText('.exam-explanation')).includes('int check('));
  await fit();
  for(const [source,size] of [['mid26',19],['lab2',5],['lab3',5]]){
    await p.goto(base+'c/exam.html?source='+source);
    await p.waitForSelector('#exam-directory input');
    assert.equal(await p.inputValue('#exam-paper'),source);
    assert.equal(await p.locator('#exam-directory input').count(),size);
    if(source!=='mid26')assert.deepEqual(await p.locator('#exam-directory input').evaluateAll(ns=>ns.map(n=>n.value)),
      source==='lab3'?ids:numbers.map(n=>'mid26-'+n));
  }
  await p.click('#exam-start-paper');
  await p.waitForSelector('[data-question="lab3-6-1"]');
  assert.equal(await p.locator('#exam-numbers button').count(),5);
  assert.equal(await p.locator('#exam-attempt a[href*="paper-2026"], #exam-attempt .exam-explanation').count(),0);
  await p.click('#exam-submit');
  await p.waitForSelector('.exam-explanation');
  await p.click('.exam-explanation .machine-detail summary');
  assert((await p.innerText('.exam-explanation')).includes('triangle(m - 1, n)'));
  await fit();
  console.log('Machine exams passed: notes, filters, templates, practice order, return links and mock paper');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN});
  try{
    const errors=[];
    const ctx=await browser.newContext({offline:base.startsWith('file:'),viewport:{width:360,height:800},isMobile:true,hasTouch:true});
    ctx.setDefaultTimeout(7500);
    ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
    const p=await ctx.newPage();
    const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const scripts=[];
    p.on('request',r=>{if(r.resourceType()==='script')scripts.push(r.url());});
    await p.goto(base+'index.html');
    await p.waitForSelector('.course-start');
    assert(!scripts.some(src=>/notes-|quiz-bank|archive|subjects\.js/.test(src)));
    for(const course of ['calculus','linalg','c']){
      const card=p.locator('[data-course-card="'+course+'"]');
      assert.equal(await card.locator('.course-start').getAttribute('href'),'learn.html#course='+course);
      assert((await card.innerText()).includes('专项错题'));
    }
    await fit();
    console.log('Home scripts',scripts.length);
    scripts.length=0;
    await p.getByText('编程实训',{exact:true}).click();
    await p.waitForSelector('.lab');
    assert(!scripts.some(src=>/custom-quiz|learn-(calculus|linalg)|c-toolchain/.test(src)));
    await fit();
    const b=await ctx.newPage();
    const two=base+'learn.html#course=c&kind=lab&id=mid26-6-1';
    await p.goto(two);await p.waitForSelector('.meta:has-text("mid26-6-1")');
    await b.goto(two);await b.waitForSelector('#response');
    await p.fill('#response','int keep = 42;');
    await p.click('#mistake');
    await b.click('#save');
    for(const page of [p,b]){
      await page.reload();
      await page.waitForSelector('#mistake:disabled');
      assert.equal(await page.inputValue('#response'),'int keep = 42;');
      assert.equal(await page.getAttribute('#save','aria-pressed'),'true');
      const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('minner:learning:v1:question:c:mid26-6-1')));
      assert(state.due_at&&state.state.wrong&&state.state.review);
    }
    await b.focus('#response');
    await p.fill('#response','int another = 17;');
    await b.waitForSelector('#notice:has-text("另一标签")');
    await b.fill('#response','int stale = 1;');
    await p.reload();await p.waitForSelector('#response');
    assert.equal(await p.inputValue('#response'),'int another = 17;');
    await b.close();
    await p.goto(base+'learn.html#course=calculus&id=custom-basic-limits-01');
    await p.waitForSelector('input[type=radio]');
    for(const theme of ['light','dark']){
      await p.click('#theme-toggle');
      for(const v of ['0','1','2','4'])assert.equal(await p.getByRole('radio',{name:new RegExp('^[A-D]，'+v+'$')}).count(),1);
    }
    await p.focus('#mastery');
    await p.keyboard.press('Tab');
    for(let i=0;i<24&&!await p.evaluate(()=>document.activeElement.matches('input[type=radio]'));i++)
      await p.keyboard.press('Tab');
    assert(await p.evaluate(()=>document.activeElement.matches('input[type=radio]')));
    await p.keyboard.press('ArrowRight');
    if(await p.isChecked('[data-idx="0"]'))await p.keyboard.press('ArrowRight');
    await p.keyboard.press('Enter');
    await p.waitForSelector('#verdict:focus');
    await p.click('#save');
    await p.fill('#q','custom-basic-limits-01');
    await p.selectOption('#mastery','learning');
    await p.selectOption('#level','L1');
    await p.selectOption('#kind','choice');
    await p.click('[data-flag=wrong]');await p.click('[data-flag=review]');
    assert(!/wrong|review=|mastery|&q=/.test(p.url()));
    for(const action of ['reload','back','resume']){
      if(action==='reload')await p.reload();
      if(action==='back'){
        await p.click('.meta a');
        await p.waitForSelector('main h1');
        await p.goBack();
      }
      if(action==='resume'){await p.click('#reset');await p.click('#resume-scope');}
      await p.waitForSelector('#count:has-text("1 / 1 题")');
      assert.equal(await p.inputValue('#mastery'),'learning');
      assert.equal(await p.inputValue('#q'),'custom-basic-limits-01');
      assert.equal(await p.getAttribute('[data-flag=wrong]','aria-pressed'),'true');
      assert.equal(await p.getAttribute('[data-flag=review]','aria-pressed'),'true');
      await fit();
    }
    await p.click('#redo');await p.click('[data-idx="0"]');await p.click('#submit');
    await p.waitForSelector('#queue-note:has-text("移出")');
    for(const id of ['byr25cs','byr25ee','byr25com']){
      await p.goto(base+'c/exam.html?source='+id);
      await p.click('#exam-start-paper');
      await p.click('#exam-submit');
      const summary=await p.innerText('#exam-summary');
      assert(summary.includes(id==='byr25cs'?'自动判分 0 / 20':'尚未自评'));
      assert(!summary.includes('得分 0 / 0'));
      await p.click('[data-action=pending]');
      const grade='[data-action=self-correct]';
      p.once('dialog',d=>d.dismiss());
      await p.click(grade);
      assert.equal(await p.innerText('#exam-summary'),summary);
      p.once('dialog',d=>d.accept());
      await p.click(grade);
      await p.waitForSelector('#exam-summary:has-text("已评题得分")');
    }
    await p.goto(base+'c/review.html#pointer-cases');
    await p.waitForSelector('.pointer-cases[open]');
    assert.equal(await p.locator('.pointer-cases a:visible').count(),19);
    await p.fill('#pattern-search','bsearch');
    const link=p.locator('.pointer-cases a:visible').filter({hasText:'bsearch'});
    await link.click();
    await p.waitForSelector('#pointer-example-18');
    assert(p.url().endsWith('#notes-pointer-course/pointer-example-18'));
    assert(await p.locator('#pointer-example-18').evaluate(el=>el.getBoundingClientRect().top<innerHeight));
    const cases=p.locator('.pointer-example');
    assert.equal(await cases.count(),19);
    assert.equal(await p.locator('.pointer-example details[open]').count(),0);
    for(const card of await cases.all()){
      await card.locator('summary').click();
      const detail=await card.locator('details').innerText();
      assert(detail.includes('答案 ')&&detail.includes('解析 '));
    }
    for (const width of [320,360,1280]) {
      await p.setViewportSize({width,height:800});
      await fit();
      await p.click('#theme-toggle');
      await fit();
    }
    await p.setViewportSize({width:360,height:800});
    console.log('Pointer course examples, search and layout passed');
    for (const [key,chapter,phrase,num,answer] of [
      ['module','modules','count_pairs','06','3 1 0 3'],
      ['file','files','链表原地拆成','12','There is no item in C list.']
    ]) {
      const index = '#' + key + '-cases';
      const route = '#notes-' + chapter;
      const item = key + '-example-' + num;
      await p.goto(base + 'c/review.html' + index);
      await p.waitForSelector(index + '[open]');
      assert.equal(await p.locator(index + ' a:visible').count(), 12);
      await p.fill('#pattern-search', phrase);
      await p.locator(index + ' a[href$="/' + item + '"]:visible').click();
      await p.waitForSelector('#' + item);
      assert(p.url().endsWith(route + '/' + item));
      assert(await p.locator('#' + item).evaluate(el => el.getBoundingClientRect().top < innerHeight));
      assert.equal(await p.locator('.pointer-example details[open]').count(), 0);
      const details = p.locator('.pointer-example details');
      assert.equal(await details.count(), 12);
      await p.click('#' + item + ' summary');
      assert((await p.innerText('#' + item + ' details')).includes(answer));
      await p.evaluate(() => dispatchEvent(new Event('beforeprint')));
      assert(await details.evaluateAll(list => list.every(el => el.open && el.innerText.includes('答案 ') && el.innerText.includes('解析 '))));
      for (const width of [320, 360, 1280]) {
        await p.setViewportSize({width, height:800});
        await fit();
      }
      await p.evaluate(() => dispatchEvent(new Event('afterprint')));
      assert.equal(await p.locator('.pointer-example details[open]').count(), 1);
      await p.click('#mark-complete');
      await p.reload();
      await p.waitForSelector('#mark-complete[aria-pressed="true"]');
      await p.click('#mark-complete');
      await p.locator('.study-practice a[href$="' + index + '"]').click();
      await p.waitForSelector(index + '[open]');
      await p.setViewportSize({width:360, height:800});
    }
    console.log('C elective examples, search, deep links, print, progress and layout passed');
    await checkRevisionGuide(p,fit);
    await checkMachineExams(p,fit);
    await checkFinalPractice(p,fit);
    for(const [topic,count] of [['integral-calculus',147],['textbook-integral-methods',50],['textbook-integral-apps',23]]){
      await p.goto(base+'index.html#calculus/'+topic);
      await p.locator('main a[href$="source=workbook"]').first().click();
      await p.waitForSelector('#example-results .library-row');
      assert((await p.innerText('#example-results')).includes('共 '+count+' 道'));
      assert.equal(await p.getAttribute('main [data-filter="workbook"]','aria-pressed'),'true');
      await fit();
    }
    await p.locator('#example-results a[href$="/workbook-3-4-8"]').click();
    const solution=p.locator('main .worked-solution');
    await solution.waitFor();
    assert.equal(await solution.getAttribute('open'),null);
    await solution.locator('summary').click();
    await solution.locator('h4').first().waitFor();
    assert.deepEqual(await solution.locator('h4').allTextContents(),['答案','解析']);
    assert((await solution.innerText()).includes('薄圆柱壳'));
    await fit();
    await p.click('main a[href="#calculus/textbook-integral-apps"]');
    await p.waitForSelector('main a[href*="source=workbook"]');
    for(let i=1;i<=5;i++){
      await p.goto(base+'index.html#calculus/workbook-3-3-b-'+i);
      await p.waitForSelector('main h1:has-text("3.3（B）'+i+'")');
      assert((await p.innerText('main .article')).includes('第三章习题(2).pdf'));
      assert.equal(await solution.getAttribute('open'),null);
      await solution.locator('summary').click();
      assert.deepEqual(await solution.locator('h4').allTextContents(),['答案','解析']);
      assert(await solution.locator('ol > li').count()>=3);
      if(i===5)for(const value of ['10.94975430','18.27374094']){
        assert((await solution.textContent()).includes(value));
      }
      await fit();
    }
    for(const [topic,query,count] of [
      ['textbook-integral-apps','3.4',10],['textbook-improper','3.5',15],
      ['textbook-ode-first','401.pdf',39],['textbook-ode-higher','402.pdf',25]
    ]){
      await p.goto(base+'index.html#calculus/'+topic);
      await p.click('main article a[href*="source=workbook&q="][href*="'+query+'"]');
      const rows=p.locator('#example-results .library-row[href*="lecture=1"]');
      await rows.first().waitFor();
      assert.equal(await p.innerText('#example-results .library-count strong'),String(count));
      await rows.first().click();
      await p.click('main .worked-solution summary');
      assert(!(await p.innerText('main .article')).includes('$'));
      await fit();
    }
    for(const [topic,count] of [['curvature',3],['textbook-improper',23],['integral-calculus',16]]){
      await p.goto(base+'index.html#calculus/'+topic);
      await p.locator('main a[href*="source=workbook&q="]').first().click();
      await p.waitForSelector('#example-results .library-row[href*="lecture=1"]');
      assert.equal(await p.innerText('#example-results .library-count strong'),String(count));
      await fit();
    }
    // Shared cards keep their original progress ID, even when following lecture order.
    for(const [number,id] of [[4,'workbook-3-3-a-9-14'],[11,'exam-example-3-1-3']]){
      const row=p.locator('#example-results .library-row').nth(number-1);
      assert.equal(await row.getAttribute('href'),'#calculus/'+id+'?lecture=1');
      await row.click();
      await p.click('main .worked-solution summary');
      assert.equal(await p.locator('main .worked-solution h4').count(),2);
      await fit();
      await p.click('main .example-actions a:has-text("下一题")');
      await p.waitForSelector('main h1:has-text("习题课 例 '+(number+1)+' ")');
      await p.click('main .breadcrumb a:has-text("返回这组例题")');
      await p.waitForSelector('#example-results .library-row');
    }
    console.log('Workbook filters, answers and return link passed');
    await p.goto(base+'index.html#calculus/examples?source=methods');
    await p.waitForSelector('#example-results .library-row[href$="?methods=all"]');
    assert.equal(await p.innerText('#example-results .library-count strong'),'35');
    await p.goto(base+'index.html#calculus/differentiation');
    await p.click('main article a[href*="source=methods"]');
    const methods=p.locator('#example-results .library-row[href$="?methods=differentiation"]');
    await methods.first().waitFor();
    assert.equal(await methods.count(),3);
    await methods.first().click();
    await p.waitForSelector('main h1:has-text("隐函数")');
    await p.click('main .example-actions a:has-text("下一题")');
    await p.waitForSelector('main h1:has-text("参数方程")');
    await p.click('main .worked-solution summary');
    await fit();
    await p.click('main .breadcrumb a:has-text("返回这组例题")');
    await methods.first().waitFor();
    for(const [course,total,topic,count] of [
      ['calculus',19,'textbook-integral-apps',4],['linalg',58,'part-32',17]
    ]){
      const root=base+'index.html#'+course+'/';
      await p.goto(root+'examples?source=final');
      await p.waitForSelector('#example-results .library-row[href$="?final=all"]');
      assert.equal(await p.innerText('#example-results .library-count strong'),String(total));
      await p.goto(root+topic);
      await p.click('main article a[href*="source=final"]');
      const rows=p.locator('#example-results .library-row[href$="?final='+topic+'"]');
      await rows.first().waitFor();
      assert.equal(await rows.count(),count);
      if(course==='calculus')assert((await rows.last().getAttribute('href')).includes('/workbook-3-4-8?'));
      await rows.first().click();
      await p.click('main .worked-solution summary');
      assert(!(await p.innerText('main .article')).includes('$'));
      await fit();
      await p.click('main .breadcrumb a:has-text("返回这组例题")');
      await rows.first().waitFor();
      assert.equal(await rows.count(),count);
    }
    assert.deepEqual(errors,[]);
    console.log('Review checks passed: lazy loading, two tabs, keyboard, queues, 3 exam reports.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
