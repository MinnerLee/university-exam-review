// Exercise real localStorage and script loading. Only the test pages receive faults.
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.SITE_URL||pathToFileURL(require('node:path').resolve(__dirname,'../site')).href+'/';
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN});
  try{
    const ctx=await browser.newContext({offline:base.startsWith('file:'),viewport:{width:360,height:800}});
    const errors=[];
    ctx.on('weberror',event=>errors.push(String(event.error())));
    ctx.setDefaultTimeout(6500);
    const page=await ctx.newPage();
    const go=async(path,selector)=>{
      await page.goto(base+path);
      await page.waitForSelector(selector);
    };
    const question=id=>'.meta span:nth-child(3):text-is("'+id+'")';
    const fit=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const prefix='minner:learning:v1:';
    await go('index.html#home','.course-start');
    // The first C body request fails. Title and math results must survive, and retry must really fetch it.
    await page.evaluate(()=>{
      const load=window.reviewAsset;
      window.reviewAsset=file=>{
        if(file===window.courseFinder.body){
          window.reviewAsset=load;
          return Promise.reject(new Error('simulated missing text'));
        }
        return load(file);
      };
    });
    await page.click('.search-open');
    await page.selectOption('#search-scope','all');
    await page.fill('#search-query','ＬＡ－００１');
    await page.waitForSelector('#search-count button');
    await page.waitForSelector('#search-results a[href="#linalg/LA-001"]');
    await page.click('#search-count button');
    await page.waitForSelector('#search-count:has-text("找到")');
    await page.fill('#search-query','bsearch');
    const hit='#search-results a[href$="#notes-pointer-course/pointer-example-18"]';
    await page.waitForSelector(hit);
    await page.press('#search-query','ArrowDown');
    await page.waitForSelector(hit+':focus');
    await page.keyboard.press('ArrowUp');
    await page.waitForSelector('#search-query:focus');
    await page.press('#search-query','Enter');
    await page.waitForSelector('#pointer-example-18');
    await page.click('.reading-size [aria-label=放大字号]');
    await page.click('.reading-size [aria-label=放大字号]');
    await page.click('.reading-size [aria-label=放大字号]');
    await fit();
    await page.click('#search-button');
    await page.click('.open-all-search');
    await page.waitForSelector('#search-dialog[open]');
    assert.equal(await page.inputValue('#search-scope'),'all');
    await page.fill('#search-query','mid26-2-2');
    await page.click('#search-results a[href$="id=mid26-2-2"]');
    await page.waitForSelector('.given-code');
    await page.waitForFunction(()=>document.querySelector('#card').getBoundingClientRect().top<155);
    assert.equal(await page.innerText('.reading-size button:nth-child(2)'),'130%');
    await fit();
    await page.click('#edit-filters');
    await page.waitForSelector('#q:focus');
    await go('index.html#linalg/part-12','.article');
    assert.equal(await page.innerText('.reading-size button:nth-child(2)'),'130%');
    await page.locator('.math-scroll').first().evaluate(el=>el.scrollIntoView({block:'center'}));
    await page.waitForSelector('.math-scroll[tabindex="0"]');
    await fit();
    await page.click('.reading-size button:nth-child(2)');
    // Exact IDs use the local manifest. Other scopes must never jump to a different subject.
    await page.click('.search-open');
    await page.selectOption('#search-scope','current');
    await page.fill('#search-query','mid26-2-2');
    await page.press('#search-query','Enter');
    await page.waitForSelector('#search-count:has-text("没有找到")');
    assert(page.url().includes('linalg/part-12'));
    await page.selectOption('#search-scope','all');
    await page.fill('#search-query','ＬＡ－００１');
    await page.press('#search-query','Enter');
    await page.waitForURL(/#linalg\/LA-001$/);
    await page.waitForSelector('.article');
    await go('learn.html#course=linalg&id=LA-001',question('LA-001'));
    await page.evaluate(()=>{
      const load=window.reviewAsset;
      window.reviewAsset=file=>{
        if(file===reviewData.mathFiles.linalg['LA-100']){
          window.reviewAsset=load;
          return Promise.reject(new Error('simulated missing question'));
        }
        return load(file);
      };
    });
    await page.fill('#q','LA-100');
    await page.waitForSelector('#load-notice button');
    assert.equal(await page.locator('#card .prompt,#submit').count(),0);
    await page.click('#load-notice button');
    await page.waitForSelector(question('LA-100'));
    assert(!page.url().includes('&q='));
    await page.reload();await page.waitForSelector(question('LA-100'));
    assert.equal(await page.inputValue('#q'),'LA-100');
    await page.fill('#q','LA-001');await page.waitForSelector(question('LA-001'));
    await page.click('[data-idx="1"]');
    await page.click('#save');
    await page.fill('#q','LA-002');await page.waitForSelector(question('LA-002'));
    await go('index.html#home','.resume-study');
    await page.click('.resume-study');
    await page.waitForSelector(question('LA-001'));
    assert(await page.isChecked('[data-idx="1"]'));
    await page.evaluate(prefix=>{
      localStorage.setItem(prefix+'question:linalg:LA-002',JSON.stringify({state:{mastery:'learning',wrong:true,review:false},due_at:1000000000,mistakes:1,streak:0}));
      localStorage.setItem(prefix+'question:linalg:LA-003',JSON.stringify({state:{mastery:'learning',wrong:false,review:false},due_at:4000000000,mistakes:0,streak:1}));
      localStorage.setItem(prefix+'question:linalg:removed','{"due_at":1}');
    },prefix);
    await go('index.html#home','.review-queue');
    assert.equal(await page.innerText('.review-queue [href*="due=1"]'),'到期 1 题');
    assert.equal(await page.innerText('.review-queue [href*="review=1"]'),'待复习 1 题');
    await page.click('.review-queue [href*="due=1"]');
    await page.waitForSelector(question('LA-002'));
    assert.equal(await page.getAttribute('[data-flag=due]','aria-pressed'),'true');
    await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('Quota','QuotaExceededError');};});
    await page.click('#save');
    await page.waitForSelector('#storage-warning');
    await page.click('#reset');
    await page.waitForSelector('#storage-warning');
    await go('index.html#calculus/quiz-small','#small-source');
    await page.selectOption('#small-source','custom');
    await page.click('[data-quiz=start]');
    await page.waitForSelector('[data-option]');
    const second=await ctx.newPage();
    await second.goto(page.url());
    await second.waitForSelector('[data-option]');
    await page.click('[data-option="0"]');
    await second.click('[data-option="1"]');
    await second.waitForSelector('[data-quiz=reload]');
    await second.click('[data-quiz=reload]');
    await second.waitForSelector('[data-option="0"]:disabled');
    const key='minner-math-review:calculus:quiz-draft';
    assert.equal(await second.evaluate(k=>JSON.parse(localStorage.getItem(k)).items[0].choice,key),0);
    await second.close();
    await page.evaluate(k=>{
      const invalid=JSON.parse(localStorage.getItem(k));
      invalid.items[0].order=[0,0,0,0];
      localStorage.setItem(k,JSON.stringify(invalid));
    },key);
    await page.reload();
    await page.waitForSelector('#small-source');
    await fit();
    await page.setViewportSize({width:1280,height:780});
    await go('learn.html#course=c&id=mid26-6-1','#lab-in');
    assert.deepEqual(await page.locator('.prompt-field h3').allTextContents(),['函数接口','输入格式','输出格式','资源限制']);
    assert.equal(await page.locator('.prompt-field .copy-source').first().inputValue(),'int integerConcatenation(int a, int b, int n);');
    await page.fill('#response','int keep = 42;');
    await page.fill('#lab-in','12 34');
    async function backup(){
      const download=page.waitForEvent('download');
      await page.click('#export-study');
      return JSON.parse(require('node:fs').readFileSync(await (await download).path(),'utf8'));
    }
    const basic=await backup();
    assert.equal(basic.format,'minner-study-1');
    assert(!('drafts' in basic)&&!JSON.stringify(basic).includes('int keep'));
    await page.check('#include-drafts');
    await page.waitForSelector('#draft-note');
    const rich=await backup();
    assert.equal(rich.format,'minner-study-2');
    const la=rich.drafts.find(d=>d.id==='LA-001');
    assert.equal(la.answer.choice,1);
    assert(!JSON.stringify(rich).includes('revision'));
    const fresh=await browser.newPage({viewport:{width:1280,height:780},offline:base.startsWith('file:')});
    fresh.on('pageerror',err=>errors.push(String(err)));
    fresh.on('dialog',d=>d.accept());
    fresh.setDefaultTimeout(6500);
    await fresh.goto(base+'learn.html#course=c&id=mid26-6-1');
    await fresh.waitForSelector('#lab-in');
    const send=data=>fresh.setInputFiles('#import-file',{
      name:'study.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))
    });
    const damaged=structuredClone(la);
    damaged.answer.order.fill(0);
    await send({format:rich.format,items:[],drafts:[damaged]});
    await fresh.waitForSelector('#import-status:has-text("没有可新增")');
    const snapshot=()=>fresh.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort()));
    const before=await snapshot();
    await fresh.evaluate(()=>{
      const write=Storage.prototype.setItem;
      let left=2;
      Storage.prototype.setItem=function(k,v){
        if(!--left){Storage.prototype.setItem=write;throw new DOMException('Quota','QuotaExceededError');}
        return write.call(this,k,v);
      };
    });
    await send(rich);
    await fresh.waitForSelector('#import-status:has-text("已撤销")');
    assert.equal(await snapshot(),before);
    await send(rich);
    await fresh.waitForFunction(()=>document.querySelector('#response')?.value==='int keep = 42;');
    assert.equal(await fresh.inputValue('#lab-in'),'12 34');
    await fresh.fill('#response','int mine = 7;');
    await fresh.locator('#response').blur();
    await send(rich);
    await fresh.waitForSelector('#import-status:has-text("没有可新增")');
    await fresh.reload();await fresh.waitForSelector('#response');
    assert.equal(await fresh.inputValue('#response'),'int mine = 7;');
    await fresh.goto(base+'learn.html#course=linalg&id=LA-001');
    await fresh.waitForSelector('[data-idx="1"]:checked');
    await fresh.selectOption('#mastery','draft');
    await fresh.waitForSelector(question('LA-001'));
    assert.equal(await fresh.innerText('#count'),'第 1 / 1 题');
    assert(!fresh.url().includes('draft'));
    await fresh.click('#submit');
    await fresh.waitForSelector('#queue-note button');
    await fresh.reload();
    await fresh.waitForSelector('#show-all');
    assert.equal(await fresh.inputValue('#mastery'),'draft');
    await fresh.close();
    assert.deepEqual(errors,[]);
    console.log('Continuity checks passed: search, mobile reading, retries, unfinished work, due queue, quota, quiz conflict, backup and rollback');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
