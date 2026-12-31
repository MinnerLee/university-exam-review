'use strict';

const main = select('main');
const sidebar = select('sidebar');
const outline = select('outline');
const menu = select('menu-button');
const dialog = select('search-dialog');
const input = select('search-input');
const results = select('search-results');
const catalog = select('top-catalog');
const reviewLessons = [...lessons, patternChapter, examChapter];
const chapters = [...reviewLessons, ...detailedLessons];
const byId = new Map(chapters.map((chapter) => [chapter.id, chapter]));
const studyGroups = lessonGroups.filter(group => group.review);
const revisionGroups = lessonGroups.filter(group => !group.review);
const readable = chapters.filter(chapter => !chapter.paperCount && chapter.id !== 'patterns');
const groupsByChapter = new Map(lessonGroups.flatMap((group) => group.chapters.map((id) => [id, group])));
const catalogHash = (group) => '#home/topic-' + group.id;
const chapterUrl = (id, section) => id === 'home' ? '#home/course-guide' : id === 'patterns'
  ? 'review.html?nav=links' + (section ? '#' + section : '')
  : '#' + id + (section ? '/' + section : '');

const readKey = 'c-review-notes.read.v1';

function getProgress() {
  try {
    const values = JSON.parse(getPreference(readKey) ?? '[]');
    return new Set(Array.isArray(values) ? values.filter((id) => byId.has(id)) : []);
  } catch {
    return new Set();
  }
}

const progress = getProgress();
mountTheme();

function setMenu(open) {
  sidebar.toggleAttribute('data-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '关闭章节目录' : '打开章节目录');
  if (open) revealCurrentLink();
}
menu.addEventListener('click', () => setMenu(!sidebar.hasAttribute('data-open')));
catalog.addEventListener('click', () => {
  if (catalog.hash === location.hash) drawRoute();
});
sidebar.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.querySelector('.skip').addEventListener('click', (event) => {
  event.preventDefault();
  main.focus();
});

function drawSidebar(activeId, activeGroup) {
  const opened = new Set([...sidebar.querySelectorAll('.sidebar-group[open]')].map((item) => item.dataset.group));
  const scroll = sidebar.scrollTop;
  function link(id, label) {
    const count = byId.get(id)?.paperCount;
    const status = count ? `<span class="paper-count">${count} 套</span>` :
      progress.has(id) ? '<span class="state" aria-label="已复习">✓</span>' : '';
    return `<a href="${chapterUrl(id)}"${id === activeId ? ' aria-current="page"' : ''}>${htmlEscape(label)}${status}</a>`;
  }
  function renderGroup(group) {
    const revision = revisionGroups.includes(group);
    const keepOpen = opened.has(group.id) && !(revision && revisionGroups.includes(activeGroup));
    return `<details class="sidebar-group" data-group="${group.id}"${revision ? ' name="revision"' : ''}${group === activeGroup || keepOpen ? ' open' : ''}>
      <summary>${group.title}</summary>
      ${group.chapters.map((id) => link(id, byId.get(id).title)).join('')}
    </details>`;
  }
  sidebar.innerHTML = `<nav>${link('home', '复习目录')}
    ${studyGroups.map(renderGroup).join('')}
    <div class="revision-groups" role="group" aria-labelledby="revision-heading">
      <a id="revision-heading" href="#home/revision-guide">备考与练习</a>
      ${revisionGroups.map(renderGroup).join('')}
    </div>
  </nav>`;
  sidebar.scrollTop = scroll;
  revealCurrentLink();
}

function revealCurrentLink() {
  const current = sidebar.querySelector('[aria-current="page"]');
  if (current && sidebar.clientHeight) {
    const bounds = sidebar.getBoundingClientRect();
    const row = current.getBoundingClientRect();
    if (row.bottom > bounds.bottom) sidebar.scrollTop += row.bottom - bounds.bottom + 8;
    if (row.top < bounds.top) sidebar.scrollTop += row.top - bounds.top - 8;
  }
}

function outlineLinks(chapterId, sections) {
  if (chapterId === 'exam') sections = sections.filter(item => !codingExercises.some(ex => ex.id === item.id));
  return sections.map((item) => `<a href="#${chapterId}/${item.id}">${htmlEscape(item.shortTitle || item.title)}</a>`).join('');
}

const catalogSections = [
  { id: 'course-guide', title: '复习目录' },
  ...studyGroups.map((group) => ({ id: 'topic-' + group.id, title: group.title })),
  { id: 'revision-guide', title: '备考与练习' },
  ...revisionGroups.map((group) => ({ id: 'topic-' + group.id, title: group.title })),
  { id: 'exam-knowledge', title: '历年考点地图' },
  { id: 'quick-links', title: '常查知识点' },
];

const oldCatalogSections = new Set(['', 'study-path', 'chapter-list', 'detailed-library']);

function drawCatalog() {
  const completed = readable.filter(chapter => progress.has(chapter.id)).length;
  main.innerHTML = `
    <section class="home-section" id="course-guide">
      <h1>复习目录</h1>
      <p class="progress-text">C 语言 · 已复习 ${completed} / ${readable.length} 章　<a href="#home/revision-guide">备考与练习 ↓</a></p>
      <div class="home-topics">${studyGroups.map((group) => `
        <details class="home-topic" id="topic-${group.id}">
          <summary><span class="home-topic-title">${group.title}</span><span class="home-topic-count">${group.chapters.length} 章</span>
            <span class="home-topic-description">${group.summary}</span></summary>
          <ul>${group.chapters.map((id) => {
            const chapter = byId.get(id);
            return `<li><a href="${chapterUrl(id)}">${chapter.title}${progress.has(id) ? ' ✓' : ''}</a><p>${chapter.summary}</p></li>`;
          }).join('')}</ul>
          <a class="topic-to-exam" href="${examNoteLinks[examKnowledgeAnchors[group.review]]}">查看本章历年考点 →</a>
        </details>
      `).join('')}</div>
    </section>
    <section class="home-section" id="revision-guide">
      <h2>备考与练习</h2>
      <div class="revision-grid">${revisionGroups.map(group => `
        <details class="home-topic revision-topic" id="topic-${group.id}" open>
          <summary>${group.title}</summary>
          <ul>${group.chapters.map(id => {
            const chapter = byId.get(id);
            const info = chapter.paperCount ? chapter.paperCount + ' 套' : progress.has(id) ? '已复习' : '→';
            return `<li><a href="${chapterUrl(id)}">${htmlEscape(chapter.title)}<span>${info}</span></a></li>`;
          }).join('')}</ul>
        </details>`).join('')}
      </div>
    </section>
    <section class="home-section" id="exam-knowledge">
      <h2>历年考点地图</h2>
      <p>从考点进入讲义，再看同类例题或做自测。</p>
      <div class="hero-actions">
        ${examTopics.map(([id, title]) => `<a class="button" href="${examNoteLinks[examKnowledgeAnchors[id]]}">${title}</a>`).join('')}
      </div>
      <div class="hero-actions exam-knowledge-papers">
        <a class="button" href="${examNoteLinks['exam-all-sources']}">历年卷次对照</a>
        <a class="button" href="${examNoteLinks['exam-all-answers']}">纸笔与机试作答要点</a>
      </div>
    </section>
    <section class="home-section" id="quick-links">
      <h2>常查知识点</h2>
      <div class="hero-actions"><a class="button" href="#io/fgets">fgets 行边界</a><a class="button" href="#recursion/hanoi">汉诺塔演示</a><a class="button" href="#primes/goldbach">P1304 题解</a></div>
    </section>`;
}

function examTopicPath(chapter, section) {
  const target = '#' + chapter.id + '/' + section.id;
  const topic = examTopics.find(([id]) => examNoteLinks[examKnowledgeAnchors[id]] === target);
  if (!topic) return '';
  const [id, title, notes] = topic;
  return `<nav class="revision-route" aria-label="${title}练习路径">
    <a href="${notes}">回看讲义</a>
    <a href="review.html?nav=links#topic-${id}">看例题与解法</a>
    <a href="exam.html?nav=links&topic=${id}">本考点自测 →</a>
  </nav>`;
}

function chapterShortcuts(chapter) {
  const routes = {
    'notes-exam': [['#notes-exam/part-1', '复习路线'], ['#notes-exam/part-9', '开始笔试自测'], ['#exam/short-answers', '核对简答得分点']],
    'notes-autumn-2026': [['paper-2026-midterm.html?nav=links', '原题与解析'], ['#notes-second-lab', '第二次机考'], ['exam.html?nav=links&source=mid26', '整卷自测']],
    'notes-checks': [['#notes-checks/part-1', '核对题意'], ['#notes-checks/part-2', '手算边界'], ['#notes-checks/part-3', '定位错误']],
    'notes-index': [['#notes-index/part-1', '数组作业'], ['#notes-index/part-2', '函数练习'], ['#notes-index/part-4', '按知识点反查']]
  };
  const links = chapter.paperCount ? [
    ['#papers-midterm', '期中试卷'], ['#papers-final', '期末试卷'],
    [examNoteLinks['exam-all-sources'], '卷次与考点对照']
  ] : routes[chapter.id];
  if (!links) return '';
  return `<nav class="revision-route" aria-label="复习入口">${links.map(([href, label]) =>
    `<a href="${href}"${href === '#' + chapter.id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`;
}

function drawChapter(chapter) {
  const group = groupsByChapter.get(chapter.id);
  const collection = group.chapters.map((id) => byId.get(id));
  const position = collection.indexOf(chapter);
  const last = collection[position - 1];
  const next = collection[position + 1];
  const locationLabel = `<a href="#home/course-guide">复习目录</a> / <a href="${catalogHash(group)}">${group.title}</a>`;
  const sitting = machineExams.find(paper => paper.chapter === chapter.id);
  const integrated = document.documentElement.dataset.course === 'c';
  const practiceLink = chapter.id === 'notes-autumn-2026' ? 'exam.html?nav=links&source=mid26' :
    sitting ? 'exam.html?nav=links&source=' + sitting.id :
    group.review ? 'exam.html?nav=links&topic=' + encodeURIComponent(group.review) : 'exam.html?nav=links';
  function codeLink(id, label) {
    if (!sitting || !integrated) return '';
    return `<a class="button primary" href="../learn.html#course=c&amp;kind=${sitting.id}&amp;id=${id}&amp;mode=test">${label}</a>`;
  }
  function sectionMarkup(item) {
    const title = `<h2>${htmlEscape(item.title)}</h2>`;
    if (chapter.paperCount) return `<section class="paper-row" id="${item.id}">${title}${item.body}</section>`;
    if (sitting && item.id === 'overview') {
      return `<section id="overview" class="machine-overview" aria-label="场次说明">
        <div class="hero-actions">${codeLink(sitting.ids[0], '按顺序练 ' + sitting.ids.length + ' 题')}<a class="button" href="${practiceLink}">整卷自测</a></div>
        ${item.body}</section>`;
    }
    const question = sitting && sitting.prefix + '-' + item.id;
    if (!sitting?.ids.includes(question)) return `<section id="${item.id}">${title}${examTopicPath(chapter, item)}${item.body}</section>`;
    return `<section id="${item.id}" class="machine-task">
      <div class="machine-task-head">${title}
        <div class="actions">${codeLink(question, '写代码')}<a class="button" href="exam.html?nav=links&question=${question}">单题自测</a></div>
      </div>${item.body}</section>`;
  }

  main.innerHTML = `<article class="article">
    <div class="breadcrumb">${locationLabel} / ${htmlEscape(chapter.title)}</div>
    <h1>${chapter.title}</h1><p class="lede">${chapter.summary}</p>
    ${chapterShortcuts(chapter)}
    <details class="mobile-outline"><summary>${chapter.paperCount ? '按学年定位' : '本章目录'}</summary><nav aria-label="本章目录">${outlineLinks(chapter.id, chapter.sections)}</nav></details>
    <div class="article-body">${chapter.sections.map(sectionMarkup).join('')}</div>
    ${chapter.paperCount ? '' : `<nav class="study-connections" aria-label="本章学习路径">
      <div class="study-practice"><h2>学完就练</h2><div class="actions">
        ${chapter.caseBook ? `<a class="button" href="review.html?nav=links#${chapter.caseBook.key}-cases">按题名找${htmlEscape(chapter.caseBook.subject)}例题</a>` : ''}
        <a class="button" href="review.html?nav=links${group.review ? '#topic-' + group.review : ''}">${group.review ? '本主题例题' : '题型复习'}</a>
        ${group.review ? `<a class="button" href="${examNoteLinks[examKnowledgeAnchors[group.review]]}">历年考点</a>` : ''}
        <a class="button primary" href="${practiceLink}">${sitting || chapter.id === 'notes-autumn-2026' ? '整卷自测' : group.review ? '做本主题自测' : '选择试卷'}</a>
      </div></div>
    </nav>`}
    <div class="article-footer">
      ${last ? `<a href="${chapterUrl(last.id)}">上一篇 · ${last.title}</a>` : `<a href="${catalogHash(group)}">返回主题目录</a>`}
      ${chapter.paperCount ? '' : '<button class="button" type="button" id="mark-complete"></button>'}
      ${next ? `<a href="${chapterUrl(next.id)}">下一篇 · ${next.title}</a>` : ''}
    </div>
  </article>`;

  if (chapter.paperCount) return;
  if (chapter.id === 'notes-checks') {
    for (const cell of main.querySelectorAll('[id="part-2"] tbody td:last-child')) {
      const reveal = document.createElement('details');
      const label = document.createElement('summary');
      label.textContent = '核对结果';
      reveal.className = 'check-result';
      reveal.append(label, ...cell.childNodes);
      cell.append(reveal);
    }
  }
  const mark = select('mark-complete');
  function showProgress() {
    const completed = progress.has(chapter.id);
    mark.textContent = completed ? '已复习 ✓' : '标记为已复习';
    mark.setAttribute('aria-pressed', String(completed));
  }
  mark.addEventListener('click', () => {
    if (progress.has(chapter.id)) progress.delete(chapter.id);
    else progress.add(chapter.id);
    setPreference(readKey, JSON.stringify([...progress]));
    showProgress();
    drawSidebar(chapter.id, group);
  });
  showProgress();
  if (chapter.id === 'recursion') mountHanoi();
  if (chapter.id === 'exam') {
    mountSampleChecks(main.querySelector('.article-body'));
  }
}

let visibleChapter;
let routeVersion=0;
async function drawRoute() {
  const ticket=++routeVersion;
  const [name,requestedSection='']=location.hash.replace(/^#+/,'').split('/');
  const id=name||'home';
  if (id === 'patterns') {
    location.replace(chapterUrl('patterns', requestedSection));
    return;
  }
  if (id === 'exam' && requestedSection === 'quiz') {
    location.replace('exam.html?nav=links');
    return;
  }
  const chapter = byId.get(id);
  if(chapter?.file){
    visibleChapter=null;
    main.textContent='正在载入讲义…';
    try{
      chapter.sections=await reviewAsset(chapter.file);
      delete chapter.file;
    }catch{
      if(ticket===routeVersion){
        main.innerHTML='<p>讲义加载失败。</p><button class="button">重试</button>';
        main.querySelector('button').onclick=drawRoute;
      }
      return;
    }
    if(ticket!==routeVersion)return;
  }
  const active = chapter?.id ?? 'home';
  const section = active === 'home' && oldCatalogSections.has(requestedSection) ? 'course-guide' : requestedSection;
  if (active === 'home' && section === 'course-guide' && location.hash !== '#home/course-guide') {
    try { history.replaceState(history.state, '', '#home/course-guide'); } catch {}
  }
  const activeGroup = chapter ? groupsByChapter.get(active) : lessonGroups.find((group) => 'topic-' + group.id === section);
  document.querySelectorAll('.top-nav a').forEach((link) => {
    if (link.dataset.nav === 'notes') link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const brand = document.documentElement.dataset.course === 'c' ? 'MinnerLee 的课程复习簿' : 'C 语言复习手册';
  document.title = chapter ? chapter.title + ' · ' + brand : '复习目录 · C 语言 · ' + brand;
  const sections = chapter?.sections ?? catalogSections;
  if (active !== visibleChapter || active === 'home') drawSidebar(active, activeGroup);
  if (active !== visibleChapter) {
    if (chapter) {
      drawChapter(chapter);
      if(globalThis.makeReadingSize)main.querySelector('.article')?.prepend(makeReadingSize());
    } else drawCatalog();
    outline.innerHTML = `<div class="outline-label">本页内容</div><nav>${outlineLinks(active, sections)}</nav>`;
    visibleChapter = active;
  }
  const parentId = active === 'exam' && codingExercises.some(ex => ex.id === section) ? 'coding' : section;
  const parent = sections.find((item) => item.id === parentId || item.examples?.some(ex => ex.id === section) || item.subsections?.some((nested) => nested.id === section));
  outline.querySelectorAll('a').forEach((link) => {
    if (parent && link.getAttribute('href') === '#' + active + '/' + parent.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  setMenu(false);
  const destination = section ? select(section) : null;
  if (destination?.matches('.home-topic')) destination.open = true;
  if (destination && section !== 'course-guide' && main.contains(destination)) destination.scrollIntoView();
  else window.scrollTo(0, 0);
}

main.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy-code');
  if (!button) return;
  const source = button.closest('.code-block').querySelector('code');
  try {
    await navigator.clipboard.writeText(source.textContent);
    button.textContent = '已复制';
  } catch {
    const selection = getSelection();
    const range = document.createRange();
    range.selectNodeContents(source);
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = '已选中代码';
  }
  setTimeout(() => { button.textContent = '复制'; }, 1600);
});

function mountHanoi() {
  const demo = select('hanoi-demo');
  const moves = [];
  function buildMoves(n, from, spare, to) {
    if (n === 0) return;
    buildMoves(n - 1, from, to, spare);
    moves.push({ disk: n, from, to });
    buildMoves(n - 1, spare, from, to);
  }
  buildMoves(3, 'A', 'B', 'C');

  const states = [{ A: [3, 2, 1], B: [], C: [] }];
  for (const move of moves) {
    const prior = states.at(-1);
    const following = { A: [...prior.A], B: [...prior.B], C: [...prior.C] };
    following[move.to].push(following[move.from].pop());
    states.push(following);
  }

  demo.innerHTML = `<div class="hanoi-status" aria-live="polite"></div><div class="pegs"></div>
    <div class="hanoi-actions"><button class="button" type="button">上一步</button><button class="button primary" type="button">下一步</button></div>`;
  const status = demo.querySelector('.hanoi-status');
  const board = demo.querySelector('.pegs');
  const [previous, next] = demo.querySelectorAll('button');
  let step = 0;

  function draw() {
    const move = moves[step - 1];
    const state = states[step];
    const stage = step < 4 ? '两小盘移到 B' : step === 4 ? '最大盘移到 C' : '两小盘移到 C';
    status.textContent = move
      ? `第 ${step} / 7 步 · ${stage} · 盘 ${move.disk} 从 ${move.from} 到 ${move.to}`
      : '第 0 / 7 步 · 三个盘都在 A';
    board.innerHTML = ['A', 'B', 'C'].map((peg) => `<div role="img" aria-label="柱 ${peg}${state[peg].length ? '，自底向上为 ' + state[peg].join('、') + ' 号盘' : ' 为空'}">
      <div class="peg-stack" aria-hidden="true">${state[peg].map((disk) => `<span class="disk" data-size="${disk}">${disk}</span>`).join('')}</div>
      <div class="peg-label" aria-hidden="true">${peg}</div>
    </div>`).join('');
    previous.disabled = step === 0;
    next.disabled = step === moves.length;
  }
  previous.addEventListener('click', () => { if (step > 0) { step--; draw(); } });
  next.addEventListener('click', () => { if (step < moves.length) { step++; draw(); } });
  draw();
}

function plainText(html) {
  const template = document.createElement('template');
  template.innerHTML = html;
  return template.content.textContent.trim().replace(/\s+/g, ' ');
}
let searchIndex,searchLoad,searchSerial=0;
async function setupSearch(){
  const [,bodies]=await Promise.all([ensureCore(),globalThis.studyTextURL&&reviewAsset(studyTextURL)]);
  const docs=bodies?reviewLessons.concat(detailedLessons.map((ch,i)=>({...ch,
    sections:ch.sections.map((s,j)=>({...s,body:bodies[i][j]}))}))):chapters;
  searchIndex = lessonGroups.map((group) => ({
  url: catalogHash(group), title: group.title, subtitle: '复习目录', text: group.summary, chapterId: 'home'
})).concat(docs.flatMap((chapter) => [
  { url: chapterUrl(chapter.id), title: chapter.title, subtitle: chapter.summary, text: chapter.summary },
  ...chapter.sections.flatMap((item) => [{
    url: chapterUrl(chapter.id, item.id), title: item.title, subtitle: chapter.title, text: plainText(item.body)
  }, ...(item.examples ?? []).map(ex => ({
    url: chapterUrl(chapter.id, ex.id), title: ex.title, subtitle: chapter.title + ' · 例 ' + ex.number, text: ex.prompt
  })), ...(item.subsections ?? []).map((nested) => ({
    url: chapterUrl(chapter.id, nested.id), title: nested.title, subtitle: chapter.title + ' · ' + item.title, text: ''
  }))])
].map((item) => ({ ...item, chapterId: chapter.id }))));
studyCore({ op: 'load_search', entries: searchIndex.map(item => ({
  chapter: item.chapterId, title: item.title.toLowerCase(),
  text: (item.title + ' ' + item.subtitle + ' ' + item.text).toLowerCase()
})) });

}

function searchSnippet(item, words) {
  const source = item.text || item.subtitle;
  const offsets = words.map((word) => source.toLowerCase().indexOf(word)).filter((index) => index >= 0);
  const start = offsets.length ? Math.max(0, Math.min(...offsets) - 15) : 0;
  const chunk = source.slice(start, start + 76);
  return (start ? '…' : '') + chunk + (start + chunk.length < source.length ? '…' : '');
}

async function drawSearch() {
  const ticket=++searchSerial;
  const query = input.value.trim().toLowerCase();
  if (!query) {
    results.innerHTML = '<p class="search-message">输入关键词查找章节和知识点。</p>';
    return;
  }
  results.replaceChildren();
  try{await (searchLoad??=setupSearch());}
  catch{
    searchLoad=null;
    if(ticket===searchSerial)results.textContent='搜索索引载入失败，请重试。';
    return;
  }
  if(ticket!==searchSerial)return;
  const words = query.split(/\s+/);
  const thisChapter = select('search-scope').value === 'chapter';
  const matches = studyCore({ op: 'search', query, chapter: thisChapter ? visibleChapter : null })
    .map(index => searchIndex[index]);

  results.innerHTML = matches.length
    ? `<p class="search-message">找到 ${matches.length} 项${matches.length > 12 ? '，显示前 12 项' : ''}</p>` +
      matches.slice(0, 12).map((item) => `<a class="search-result" href="${item.url}">${htmlEscape(item.title)}<small>${htmlEscape(item.subtitle)}</small><span class="search-snippet">${htmlEscape(searchSnippet(item, words))}</span></a>`).join('')
    : '<p class="search-message">没有找到匹配的知识点。</p>';
}
function openSearch() {
  const scope = select('search-scope');
  scope.options[1].disabled = visibleChapter === 'home';
  if (scope.options[1].disabled) scope.value = 'all';
  drawSearch();
  if (!dialog.open) dialog.showModal();
  input.focus();
  input.select();
}
select('search-button').addEventListener('click', openSearch);
select('search-close').addEventListener('click', () => dialog.close());
input.addEventListener('input',e=>{if(!e.isComposing)drawSearch();});
input.addEventListener('compositionstart',()=>{++searchSerial;results.replaceChildren();});
input.addEventListener('compositionend',drawSearch);
select('search-scope').addEventListener('change', drawSearch);
results.addEventListener('click', (event) => {
  const target = event.target.closest('a');
  if (!target) return;
  dialog.close();
  if (target.pathname === location.pathname && target.hash === location.hash) drawRoute();
});
input.addEventListener('keydown', (event) => {
  if(event.isComposing||event.keyCode===229)return;
  if(event.key==='Enter'){
    event.preventDefault();
    const pending=drawSearch(),ticket=searchSerial;
    pending.then(()=>{if(ticket===searchSerial&&dialog.open)results.querySelector('a')?.click();});
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    results.querySelector('a')?.focus();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !dialog.open && sidebar.hasAttribute('data-open')) {
    setMenu(false);
    menu.focus();
  }
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
      !dialog.open && !event.target.closest('input, textarea, [contenteditable]')) {
    event.preventDefault();
    openSearch();
  }
});

window.addEventListener('hashchange', drawRoute);
let printDetails = [];
window.addEventListener('beforeprint', () => {
  printDetails = [...main.querySelectorAll('details:not([open]):not(.mobile-outline)')];
  for (const detail of printDetails) detail.open = true;
});
window.addEventListener('afterprint', () => {
  for (const detail of printDetails) detail.open = false;
  printDetails = [];
});
drawRoute();

const launchUrl = new URL(location.href);
if (launchUrl.searchParams.get('search') === '1') {
  openSearch();
  launchUrl.searchParams.delete('search');
  try { history.replaceState(history.state, '', launchUrl); } catch {}
}
