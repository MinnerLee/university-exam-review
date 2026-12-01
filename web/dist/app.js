function makeSubjectContext(subject) {
  const notes = subject.notes;
  const chapterSummaries = subject.chapterSummaries;
  const byId = new Map(notes.map(entry => [entry.id, entry]));
  const noteOrder = new Map(notes.map((entry, index) => [entry.id, index]));
  const groups = [];
  const otherTopics = { id: 'other-topics', chapterId: 'other-topics', title: '其它考点', points: [] };
  const sectionByRoute = new Map();
  let currentSection;
  let currentPoint;
  for (const entry of notes) {
    if (entry.id === 'worked-examples') break;
    if (subject.intro.includes(entry.id) || subject.indexes.includes(entry.id)) continue;
    if (entry.level === 2 && entry.id !== 'study-navigation') {
      groups.push({ ...entry, title: entry.title.replace(/^[一二三四五六七八九十]+、/, ''), summary: chapterSummaries[entry.id] ?? '', sections: [], extras: [] });
      currentSection = null;
      currentPoint = null;
    } else if (entry.level === 3 && groups.length) {
      currentSection = { ...entry, chapterId: groups.at(-1).id, points: [] };
      (entry.chapterExtra ? groups.at(-1).extras : groups.at(-1).sections).push(currentSection);
      currentPoint = null;
    }
    if (!groups.length) continue;
    const section = currentSection ?? otherTopics;
    if (entry.level === 4) {
      currentPoint = { ...entry, points: [] };
      section.points.push(currentPoint);
    }
    if (entry.level >= 3) sectionByRoute.set(entry.id, section);
    for (const point of entry.outline ?? []) {
      const item = { id: entry.id + '/point-' + point.index, title: point.title, points: [] };
      if (point.level === 5 && currentPoint) currentPoint.points.push(item);
      else { section.points.push(item); currentPoint = item; }
      sectionByRoute.set(item.id, section);
    }
  }
  const state = { done: [], saved: [], recent: [], answers: {}, ...subjectStorage.read(subject.id, 'progress') };
  const examples = notes.filter(entry => !entry.legacy && (/^example-\d/.test(entry.id) || entry.example || entry.difficulty));
  const chapterByTopic = new Map(groups.flatMap(chapter => [chapter, ...chapter.sections, ...chapter.extras,
    ...chapter.sections.flatMap(section => section.points)].map(entry => [entry.id, chapter])));
  const quiz = createReviewQuiz(subject, chapterByTopic);
  return { subject, notes, byId, noteOrder, groups, otherTopics, sectionByRoute, chapterByTopic, state,
    indexes:subject.indexes, examples,
    quiz, flow:createStudyReview(subject, examples, byId, chapterByTopic),
    exams:createExamPractice(subject, chapterByTopic, quiz), papers:createExamPapers(subject), exampleFilter:'all', exampleChapter:'', examplePage:0 };
}

const defaultSubject = globalThis.defaultStudySubject;
const contexts = new Map(globalThis.studySubjects.map(subject => [subject.id, makeSubjectContext(subject)]));
let active;
let byId, groups, otherTopics, sectionByRoute, indexes, examples, customExamples, otherTopicRanks, reviewQuiz, studyReview, examPractice, examPapers, state;

function activate(id) {
  const context = contexts.get(id);
  if (context === active) return;
  active = context;
  ({byId, groups, otherTopics, sectionByRoute, indexes, examples, state,
    quiz:reviewQuiz, flow:studyReview, exams:examPractice, papers:examPapers} = active);
  customExamples = examples.filter(entry => entry.difficulty);
  if (active.subject.textbookOrder) customExamples.sort((left, right) => compareTopicOrder(left.topic, right.topic));
  otherTopicRanks = new Map(otherTopics.points.map((point,index)=>[point.id,index+1]));
  renderSidebars();
}

function compareTopicOrder(left, right) {
  return (active.noteOrder.get(left) ?? Infinity) - (active.noteOrder.get(right) ?? Infinity);
}

function topicLabel(title) {
  return title
    .replace('(\$u\\to0\$)', '')
    .replace('（$u\\to0$）', '（u → 0）')
    .replace('$\\ln(x+\\sqrt{x^2+c})$', 'ln(x + √(x² + c))')
    .replace("$f''-\\lambda^2 f=0$", 'f″ − λ²f = 0')
    .replace(/\$([a-zA-Z])\$/g, '$1')
    .replace(/\$[^$]+\$/g, '公式');
}

function numberedTopicTitle(id, title) {
  const rank = otherTopicRanks.get(id);
  const label = topicLabel(title);
  return rank ? `考点 ${rank}：${label.replace(/^考点\s*\d+[：:]\s*/, '')}` : label;
}
const main = document.querySelector('main');
const layout = main.closest('.layout');
const sidebar = layout.querySelector('.sidebar');
const topicSidebar = sidebar.querySelector('#topic-sidebar');
const exampleSidebar = sidebar.querySelector('#example-sidebar');
const dialog = document.querySelector('#search-dialog');
const search = document.querySelector('#search-query');
const searchResults = document.querySelector('#search-results');
const themeToggle = document.querySelector('#theme-toggle');
const themeKey = 'calculus-review-theme';
const subjectSelect = document.querySelector('#subject-select');
const searchScope = document.querySelector('#search-scope');

function persist() {
  try { localStorage.setItem(subjectStorage.key(active.subject.id, 'progress'), JSON.stringify(state)); } catch {}
}

function syncThemeIcon() {
  if (!themeToggle) return;
  const dark = document.documentElement.dataset.theme === 'dark';
  const icon = themeToggle.querySelector('.theme-icon');
  if (icon) icon.textContent = dark ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
  themeToggle.title = dark ? '切换到浅色主题' : '切换到深色主题';
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  if (next === 'dark') document.documentElement.dataset.theme = 'dark';
  else delete document.documentElement.dataset.theme;
  try { localStorage.setItem(themeKey, next); } catch {}
  syncThemeIcon();
  drawHero();
}

function safe(value) {
  return String(value).replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function paperImage([path, width, height], alt) {
  const image = `<img class="quiz-paper-image" src="${safe(path)}" width="${width}" height="${height}" alt="${safe(alt)}" loading="lazy">`;
  if (!path.startsWith('linalg-archive/')) return image;
  return `<button type="button" class="archive-zoom" data-archive-zoom aria-label="放大${safe(alt)}">${image}<span>点按放大</span></button>`;
}

function metaClass(meta) {
  if (meta === '已完成') return ' is-done';
  if (meta === '待复习') return ' is-saved';
  if (meta === '例题') return ' is-example';
  return '';
}

function hrefFor(route, subject = active?.subject.id ?? defaultSubject) {
  return route === 'home' ? '#home' : '#' + subject + '/' + route;
}

function scopeLinks(container) {
  for (const link of container.querySelectorAll('a[href^="#"]')) {
    const id = link.getAttribute('href').slice(1);
    if (id && id !== 'main' && !contexts.has(id.split('/')[0])) link.href = hrefFor(id);
  }
}

function row(entry, meta = '', subject = active.subject.id) {
  const title = subject === active.subject.id ? numberedTopicTitle(entry.id, entry.title) : topicLabel(entry.title);
  return `<a class="row" href="${hrefFor(entry.id, subject)}"><strong>${safe(title)}</strong>${meta ? `<span class="row-meta${metaClass(meta)}">${safe(meta)}</span>` : ''}</a>`;
}

function button(href, label, variant = '') {
  return `<a class="button ${variant}" href="#${href}">${safe(label)}</a>`;
}

function questionBadges(item) {
  const topic = byId.get(item.conceptId ?? item.topic);
  return `<div class="question-tags"><span>自编题</span>${item.id?.startsWith('LA-') ? `<span>${safe(item.id)}</span>` : ''}
    ${item.difficulty ? `<span>${safe(item.difficulty)}</span>` : ''}
    ${topic ? `<a href="#${topic.id}">${safe(topicLabel(topic.title))}</a>` : ''}</div>`;
}

function heading(title, description = '', back = '') {
  return `<header class="page-head">${back}<h1>${safe(title)}</h1>${description ? `<p>${safe(description)}</p>` : ''}</header>`;
}

function home() {
  const steps = [['topics','考点笔记'],['examples','例题库'],['quiz','随堂测验'],['quiz-exam','整卷自测']];
  const cards = [...contexts.values()].map(context => {
    const {subject, examples, state, byId} = context;
    const completed = examples.filter(item => state.done.includes(item.id)).length;
    const recent = state.recent.map(id => byId.get(id)).find(Boolean);
    return `<article class="card subject-card"><h2>${safe(subject.name)}</h2><p>${safe(subject.summary)}</p>
      <p>例题进度 ${completed} / ${examples.length}</p><progress aria-label="${safe(subject.name)}例题完成进度" value="${completed}" max="${Math.max(examples.length, 1)}"></progress>
      <p class="muted">${recent ? '最近学习 · ' + safe(topicLabel(recent.title)) : '还没有学习记录'}</p>
      <a class="button primary" href="${hrefFor(recent?.id ?? 'topics', subject.id)}">${recent ? '继续上次复习' : '进入考点笔记'}</a>
      <ol class="learning-path" aria-label="${safe(subject.name)}学习路径">${steps.map(([id,label]) =>
        `<li><a href="${hrefFor(id, subject.id)}">${label}</a></li>`).join('')}</ol>
    </article>`;
  }).join('');
  return `<section class="hero"><div class="hero-copy"><h1>MinnerLee的数学复习簿</h1><p>选一门课，从考点、例题和自测开始复习。</p></div>
    <figure class="hero-graph"><canvas id="curve-art" role="img" aria-label="抛物线 y=x² 和它的一条切线"></canvas></figure></section>
    <section class="section"><h2>选择科目</h2><div class="example-sources">${cards}</div></section>`;
}

function drawHero() {
  const canvas = document.querySelector('#curve-art');
  if (!canvas || !canvas.clientWidth) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(ratio, ratio);
  const unit = Math.min(width / 5.6, height / 4.5);
  const x = value => width * .45 + value * unit;
  const y = value => height * .73 - value * unit;
  function line(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x(x1), y(y1));
    ctx.lineTo(x(x2), y(y2));
    ctx.stroke();
  }
  ctx.strokeStyle = '#b0cde32b';
  for (let tick = -3; tick <= 4; tick++) {
    line(tick, -2, tick, 5);
    line(-4, tick, 5, tick);
  }
  ctx.strokeStyle = '#c8dceb8c';
  line(-4, 0, 5, 0);
  line(0, -2, 0, 5);
  ctx.strokeStyle = '#f3aa99';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  line(-1, -3, 3, 5);
  ctx.setLineDash([]);
  ctx.strokeStyle = '#9fd6ea';
  ctx.lineWidth = 2.75;
  ctx.beginPath();
  ctx.moveTo(x(-2.3), y(2.3 ** 2));
  for (let t = -2.27; t <= 2.3; t += .03) ctx.lineTo(x(t), y(t * t));
  ctx.stroke();
  ctx.fillStyle = '#f3aa99';
  ctx.beginPath();
  ctx.arc(x(1), y(1), 4.5, 0, 2 * Math.PI);
  ctx.fill();
}

function pointLinks(points, active = '') {
  if (!points.length) return '';
  return `<ul class="directory-points">${points.map(point => {
    const title = otherTopicRanks.has(point.id) ? numberedTopicTitle(point.id, point.title) : topicLabel(point.title).replace(/^考点\s*\d+[：:]\s*/, '');
    return `<li><a href="#${point.id}"${point.id === active ? ' aria-current="location"' : ''}>${safe(title)}</a>${pointLinks(point.points, active)}</li>`;
  }).join('')}</ul>`;
}

function sectionLink(section) {
  const title = topicLabel(section.title);
  const [, number, label] = title.match(/^(\d+[.-]\d+)\s+(.+)$/) ?? ['', '', title];
  return `<a class="directory-section-link${number ? '' : ' is-unnumbered'}" href="#${section.id}">${number ? '<span class="directory-number">' + number + '</span>' : ''}<span class="directory-label">${safe(label)}</span></a>`;
}

function directoryChapter(chapter, isOverview) {
  const extras = chapter.extras.length ? `<footer class="directory-extras"><span>练习与速查</span><ul>${
    chapter.extras.map(entry => `<li><a href="#${entry.id}">${safe(topicLabel(entry.title))}</a></li>`).join('')
  }</ul></footer>` : '';
  return `<section class="directory-chapter">
    ${isOverview ? `<header><h2><a href="#${chapter.id}">${safe(chapter.title)}</a></h2>${chapter.summary ? `<p>${safe(chapter.summary)}</p>` : ''}</header>` : ''}
    <ul class="directory-sections">${chapter.sections.length ? '' : `<li>${row(chapter, '阅读专题')}</li>`}${chapter.sections.map(section => `<li>${sectionLink(section)}
      ${section.points.length ? `<details class="directory-details"><summary aria-label="${safe(topicLabel(section.title))}的小考点">${section.points.length} 个考点</summary>
        ${pointLinks(section.points)}</details>` : ''}</li>`).join('')}</ul>${extras}</section>`;
}

function topicList(group) {
  if (group) return heading(group.title, group.summary, '<p class="breadcrumb"><a href="#topics">复习目录</a></p>') + directoryChapter(group, false);
  const intro = active.subject.textbookOrder ? '《线性代数与几何（第 2 版）》教材顺序' : '';
  const references = active.subject.textbookOrder ? `<nav class="actions textbook-reference-links" aria-label="复习资料">
    <a href="#overview">序篇</a><a href="#course-quick-reference">全课速查</a><a href="#video-index">视频课程对照</a>
  </nav>` : '';
  return heading('复习目录', intro) + `${references}<div class="directory-overview">${groups.map(chapter => directoryChapter(chapter, true)).join('')}${otherTopicPanel(true)}</div>`;
}

function otherTopicPanel(isOverview) {
  if (!otherTopics.points.length) return isOverview ? '' : '<p class="muted">当前考点都已归入对应小节。</p>';
  return `<section class="directory-chapter directory-other">
    ${isOverview ? '<header><h2><a href="#other-topics">其它考点</a></h2></header>' : ''}
    ${pointLinks(otherTopics.points)}
  </section>`;
}

function readingDirectory(id) {
  const section = sectionByRoute.get(id);
  if (!section?.points.length) return '';
  if (section === otherTopics) {
    const point = otherTopics.points.find(item => item.id === id || item.points.some(child => child.id === id));
    if (!point?.points.length) return '';
    return `<details class="reading-directory"><summary>本考点小节</summary>${pointLinks(point.points, id)}</details>`;
  }
  return `<details class="reading-directory"${section.id === id ? ' open' : ''}><summary>本节考点</summary>${pointLinks(section.points, id)}</details>`;
}

function exampleList() {
  const archive = active.subject.textbookOrder && examPapers.count;
  const variants = examples.filter(entry => entry.practiceExample).length;
  const sourceLabels = archive ? { all: '全部', archive: '历年真题', worked: '笔记例题', custom: '自编练习', saved: '待复习', done: '已完成' } :
    { all: '全部例题', custom: '自编题', saved: '待复习', done: '已完成' };
  return heading('例题库') + `<section class="example-sources">
    ${examPapers.count ? `<a class="card" href="#papers"><h2>历年真题</h2><p>${examPapers.count} 套试卷 · ${examPapers.questionCount} 个题号可查</p></a>` : ''}
    <a class="card" href="#study-review"><h2>考点题型复习</h2><p>${studyReview.count} 道例题 · 讲解、只做题与公式速查</p></a>
    <a class="card" href="#custom-examples"><h2>自编题</h2><p>${customExamples.length} 道题${variants ? ' · ' + variants + ' 道真题变式' : ' · 按题型和难度筛选'}</p></a>
  </section><div class="field section example-search"><input id="example-query" type="search" aria-label="搜索例题" placeholder="${archive ? '搜考点、学年或卷号，例如「卷 98」' : '搜索例题，例如「二阶导数」「2.2.91」'}">
  ${archive ? `<label>教材章节 <select id="example-chapter"><option value="">全部章节</option>${groups.map(group => `<option value="${group.id}"${active.exampleChapter === group.id ? ' selected' : ''}>${safe(group.title)}</option>`).join('')}</select></label>` : ''}</div>
  <div class="filters" aria-label="例题题源或状态">${Object.entries(sourceLabels).map(([id, label]) => `<button type="button" class="button" data-filter="${id}" aria-pressed="${active.exampleFilter === id}">${label}</button>`).join('')}</div><div id="example-results" class="section row-list"></div>`;
}

function normalize(value) {
  return value.normalize('NFKC').toLowerCase().replace(/\s/g, '');
}

function matches(entry, query) {
  return normalize(`${numberedTopicTitle(entry.id, entry.title)} ${entry.text}`).includes(normalize(query));
}

function renderExampleResults() {
  const query = document.querySelector('#example-query').value;
  const group = groups.find(chapter => chapter.id === active.exampleChapter);
  const topics = group ? new Set([group.id, ...group.sections.map(section => section.id), ...group.extras.map(section => section.id)]) : null;
  const filter = active.exampleFilter;
  const result = examples.filter(entry => (!topics || topics.has(entry.topic)) && (
    filter === 'all' || filter === 'custom' && (entry.difficulty || entry.practiceExample) ||
    filter === 'worked' && !entry.difficulty && !entry.practiceExample ||
    state[filter]?.includes(entry.id)) && matches(entry, query));
  const papers = filter === 'saved' || filter === 'done' ? examPapers.marked(state[filter], query) :
    filter === 'all' || filter === 'archive' ? examPapers.findQuestions(query, topics) : [];
  const items = [...result, ...papers.filter(entry => !topics || topics.has(entry.topic))];
  const pageSize = active.subject.textbookOrder ? 30 : Math.max(items.length, 1);
  const pages = Math.ceil(items.length / pageSize);
  const page = Math.max(0, Math.min(active.examplePage, pages - 1));
  document.querySelector('#example-results').innerHTML = items.length ?
    (active.subject.textbookOrder ? `<p class="muted" role="status">共 ${items.length} 道${pages > 1 ? ' · 第 ' + (page + 1) + ' / ' + pages + ' 页' : ''}</p>` : '') +
    items.slice(page * pageSize, (page + 1) * pageSize).map(entry => row(entry, state.done.includes(entry.id) ? '已完成' : state.saved.includes(entry.id) ? '待复习' :
      entry.id.startsWith('paper/') ? '历年真题' : entry.practiceExample ? '原创变式' : entry.difficulty ?? '')).join('') :
    '<p class="muted">这里暂时没有符合条件的例题。</p>';
  if (pages > 1) {
    const controls = (label, offset, disabled) => `<button class="button" type="button" data-example-page="${offset}" ${disabled ? 'disabled' : ''}>${label}</button>`;
    document.querySelector('#example-results').insertAdjacentHTML('beforeend', `<nav class="actions" aria-label="例题分页">
      ${controls('上一页', -1, page === 0)}${controls('下一页', 1, page + 1 === pages)}</nav>`);
  }
  for (const filter of main.querySelectorAll('[data-filter]')) filter.setAttribute('aria-pressed', filter.dataset.filter === active.exampleFilter);
}

function article(entry, id) {
  const isExample = examples.includes(entry) || entry.legacy;
  const section = sectionByRoute.get(id);
  const chapter = section === otherTopics ? otherTopics : groups.find(group => group.id === section?.chapterId);
  const back = isExample ? '<p class="breadcrumb"><a href="#examples">例题库</a>' + (entry.difficulty ? ' / <a href="#custom-examples">自编题</a>' : '') + '</p>' :
    `<p class="breadcrumb"><a href="#topics">复习目录</a>${chapter ? `<span aria-hidden="true"> / </span><a href="#${chapter.id}">${safe(chapter.title)}</a>` : ''}</p>`;
  const related = [];
  if (!isExample) {
    for (const candidate of examples) if (candidate.topic === entry.id || candidate.text.includes(`](#${entry.id})`)) related.push(candidate);
  }
  const paperExamples = isExample ? [] : examPapers.findQuestions('', new Set([entry.id]));
  if (paperExamples.length) related.push(...paperExamples);
  const relatedHtml = related.length ? `<section class="section"><div class="section-heading"><h2>配套例题</h2></div><div class="row-list">${related.map(candidate =>
    row(candidate, candidate.id.startsWith('paper/') ? '历年真题' : candidate.practiceExample ? '原创变式' : '例题')).join('')}</div></section>` : '';
  const previous = examples[examples.indexOf(entry) - 1];
  const next = examples[examples.indexOf(entry) + 1];
  const sectionNotes = section?.id === id ? section.points.map(point => {
    const child = byId.get(point.id);
    return child?.html.trim() ? `<section class="reading-point"><h4>${safe(topicLabel(child.title))}</h4>${child.html}</section>` : '';
  }).join('') : '';
  const content = entry.html + sectionNotes + (entry.solution ? `<details><summary>${safe(entry.solutionLabel ?? '展开思路与解析')}</summary>${entry.solution}</details>` : '');
  const topicLink = entry.topic ? `<p>${button(entry.topic, '回看考点笔记')}</p>` : '';
  return heading(numberedTopicTitle(entry.id, entry.title), entry.difficulty ?? '', back) + readingDirectory(id) + (content.trim() ? `<article class="article">${entry.conceptId ? questionBadges(entry) : ''}${content}${topicLink}</article>` : '') + (isExample ? `<div class="actions article-actions example-actions"><div class="actions"><button type="button" class="button" data-toggle="saved" aria-pressed="${state.saved.includes(entry.id)}">${state.saved.includes(entry.id) ? '已加入待复习' : '加入待复习'}</button><button type="button" class="button" data-toggle="done" aria-pressed="${state.done.includes(entry.id)}">${state.done.includes(entry.id) ? '已完成' : '标记完成'}</button></div><div class="actions">${previous ? button(previous.id, '上一题') : ''}${next ? button(next.id, '下一题') : ''}</div></div>` : relatedHtml);
}

function quizView(id) {
  const round = reviewQuiz.round;
  const historyLink = button('quiz-history', '历次成绩');
  const onlineNote = reviewQuiz.storageAvailable ? '' : '<p class="feedback" role="status">浏览器暂时无法保存记录。本次结果关闭页面后可能丢失。</p>';
  const date = value => new Date(value).toLocaleString('zh-CN', { dateStyle: 'medium', timeStyle: 'short' });
  const score = record => Math.round(record.correct / record.total * 100);
  const start = label => `<button type="button" class="button primary" data-quiz="start">${label}</button>`;
  const customStart = active.subject.textbookOrder && reviewQuiz.hasCustom
    ? '<button type="button" class="button" data-quiz="start-custom">自编题随机练</button>'
    : '';
  const sources = [];
  if (reviewQuiz.hasArchive && (reviewQuiz.hasCustom || reviewQuiz.hasPractice)) sources.push(['mixed', '混合练习']);
  if (reviewQuiz.hasArchive) sources.push(['archive', '仅历年真题']);
  if (reviewQuiz.hasCustom) sources.push(['custom', '仅自编题']);
  if (!sources.length) sources.push(['mixed', '考点练习']);
  const settings = `<div class="actions quiz-settings">
    <label>题源 <select id="small-source">${sources.map(([value,label]) => `<option value="${value}"${round?.source === value ? ' selected' : ''}>${label}</option>`).join('')}</select></label>
    <label>自编题难度 <select id="small-level"${round?.source === 'archive' ? ' disabled' : ''}><option value="0">全部难度</option>${[1, 2, 3].map(level => '<option value="' + level + '"' + (round?.level === level ? ' selected' : '') + '>L' + level + '（' + reviewQuiz.customCount(level) + ' 道单选）</option>').join('')}</select></label>
    ${active.subject.textbookOrder ? `<label>教材章节<select id="small-chapter"><option value="">全部章节</option>${groups.map(chapter =>
      `<option value="${safe(chapter.id)}"${round?.chapter === chapter.id ? ' selected' : ''}>${safe(chapter.title)}</option>`).join('')}</select></label>` : ''}
    <label>考点 <select id="small-topic"><option value="">全部考点</option>${(active.subject.textbookOrder ? [...reviewQuiz.topics].sort(compareTopicOrder) : reviewQuiz.topics).map(id =>
      `<option value="${safe(id)}"${round?.topic === id ? ' selected' : ''}>${safe(byId.has(id) ? topicLabel(byId.get(id).title) : ({
        other: '其他考点', multivariable: '多元微分', 'one-integral': '一元积分',
        'multiple-integrals': '重积分', 'vector-integrals': '曲线与曲面积分', series: '级数',
      }[id] ?? id))}</option>`).join('')}</select></label>
    <label>抽题偏好 <select id="small-priority"><option value="fresh">优先抽近期未做的题</option>
    <option value="unseen"${round?.priority === 'unseen' ? ' selected' : ''}>仅抽未做题</option>
    <option value="missed"${round?.priority === 'missed' ? ' selected' : ''}>历史错题优先</option></select></label>
  </div><p id="quiz-selection-message" role="status"></p>`;
  const reviewLink = item => item.examLink ? button(item.examLink, '打开整套原卷') :
    item.reviewRoute ? button(item.reviewRoute, '查看自编题解析') : button(item.topic, '回看考点笔记');

  if (id === 'quiz-history') {
    const history = reviewQuiz.history;
    if (!history.length) return heading('历次成绩') + `<section class="article">${onlineNote}<p>交卷后，这里会显示分数和答错的考点。</p>${button('quiz-small', '返回随堂小测', 'primary')}</section>`;
    const concepts = new Map();
    for (const record of history) {
      for (const item of record.missed) {
        const key = item.topic + ':' + item.title;
        const previous = concepts.get(key);
        concepts.set(key, { ...item, count: (previous?.count ?? 0) + 1 });
      }
    }
    const missed = [...concepts.values()].sort((a, b) => b.count - a.count || a.title.localeCompare(b.title, 'zh-CN'));
    const totals = { archive: [0, 0], L1: [0, 0], L2: [0, 0], L3: [0, 0] };
    for (const record of history) {
      for (const [key, stat] of Object.entries(record.breakdown ?? {})) {
        if (!Object.hasOwn(totals, key)) continue;
        totals[key][0] += stat.correct;
        totals[key][1] += stat.total;
      }
    }
    const stats = Object.entries(totals).filter(([, [, total]]) => total).map(([key, [correct, total]]) =>
      `<li>${key === 'archive' ? '历年真题' : '自编题 ' + key} · 答对 ${correct} / ${total} 题 · 正确率 ${Math.round(correct / total * 100)}%</li>`);
    return heading('历次成绩', `共完成 ${history.length} 轮，最高 ${history.reduce((best, record) => Math.max(best, score(record)), 0)} 分。`) + onlineNote + `
      <section class="row-list" aria-label="测验成绩">${history.map(record => row({
        id: 'quiz-result/' + record.id, title: date(record.time),
      }, `${score(record)} 分 · 答对 ${record.correct}/${record.total}`)).join('')}</section>
      ${stats.length ? '<section class="section"><h2>按题源和难度统计</h2><ul>' + stats.join('') + '</ul></section>' : ''}
      <section class="section"><h2>累计错题考点</h2>${missed.length ? `<div class="row-list">${missed.map(item => row({
        id: item.examLink ?? item.reviewRoute ?? item.topic, title: item.title,
      }, `错 ${item.count} 次`)).join('')}</div>` : '<p class="muted">目前没有答错的考点。</p>'}</section>
      <div class="actions article-actions">${button('quiz-small', '返回随堂小测')}</div>`;
  }

  if (id.startsWith('quiz-result/') || round?.complete) {
    const record = reviewQuiz.record(id.startsWith('quiz-result/') ? id.slice('quiz-result/'.length) : round.id);
    if (!record) return heading('自测结果') + `<section class="article"><p>在当前浏览器里找不到这轮记录。</p>${historyLink}</section>`;
    return heading('自测结果', `${score(record)} 分 · 答对 ${record.correct} / ${record.total} 题 · ${date(record.time)}`) +
      `<section class="article">${onlineNote}${record.missed.length ? `<h2>本轮答错的考点</h2>${record.missed.map(item => {
        const custom = item.reviewRoute ? reviewQuiz.question(item.reviewRoute) : null;
        return `<details class="quiz-mistake"><summary>第 ${item.number} 题 · ${safe(item.title)}</summary>${custom?.prompt ?? `<p>${safe(item.prompt)}</p>`}${item.promptImage ? paperImage(item.promptImage, '原题') : ''}
        <div>你的答案：${custom?.options[item.chosen]?.html ?? safe(item.chosen)}<br>正确答案：${custom?.options[item.correct]?.html ?? safe(item.correct)}</div><p>${safe(item.feedback)}</p>${reviewLink(item)}</details>`;
      }).join('')}` : '<p>本轮全部答对。</p>'}
        ${id === 'quiz-small' ? settings : ''}
        <div class="actions article-actions">${id === 'quiz-small' ? start('再抽 10 题') + customStart : button('quiz-small', '返回随堂小测', 'primary')}${historyLink}</div>
      </section>`;
  }

  if (!reviewQuiz.count) return heading('随堂小测') + '<p>本科目暂未收录小测题。</p>' + button('topics', '查看考点笔记');
  if (!round) {
    return heading('随堂小测', `题库有 ${reviewQuiz.count} 道单选题，每轮最多抽 ${reviewQuiz.size} 道。成绩按正确率换算为百分制。`) +
      `<section class="article">${onlineNote}<p>${reviewQuiz.hasArchive ? '混合练习会抽取真题、自编题和原有考点练习。' : '可按难度和考点抽取单选题。'}分数与错题按科目保存。</p>${settings}<div class="actions">${start('开始抽题')}${customStart}${historyLink}</div></section>`;
  }

  const entry = round.items[round.index];
  const item = reviewQuiz.question(entry.questionId);
  const answered = entry.choice !== null;
  const answeredCount = round.items.filter(question => question.choice !== null).length;
  const correct = entry.order[entry.choice] === item.answer;
  const last = round.index === round.items.length - 1;
  const answerLetter = 'ABCDE'[entry.order.indexOf(item.answer)];
  return heading('随堂小测', `第 ${round.index + 1} / ${round.items.length} 题 · ${item.title}`) +
    `<article class="article">${onlineNote}<p class="muted">已答 ${answeredCount} / ${round.items.length}${item.promptImage ? ' · 历年真题' : ''}</p>
    ${item.promptImage ? `<p>${safe(item.prompt)}</p>${paperImage(item.promptImage, item.title + '原题')}` :
      item.custom ? questionBadges(item) + item.prompt : `<h2>${safe(item.prompt)}</h2>`}
    <div class="quiz-options">${entry.order.map((index, position) => {
      const style = answered && index === item.answer ? 'correct' : answered && position === entry.choice ? 'wrong' : '';
      const label = item.custom ? item.options[index].html.replace(/^<p>|<\/p>\s*$/g, '') : safe(item.options[index]);
      return `<button type="button" data-option="${position}" class="button option ${style}" ${answered ? 'disabled' : ''}><b>${'ABCDE'[position]}</b>${item.promptImage ? '' : `<span>${label}</span>`}</button>`;
    }).join('')}</div><div class="feedback" aria-live="polite">${answered ? `<strong>${correct ? '答对了。' : '正确答案是 ' + answerLetter + '。'}</strong> ${safe(item.feedback)} ${reviewLink(item)}` : ''}</div>
    <div class="actions quiz-actions">${round.index > 0 ? '<button type="button" class="button" data-quiz="previous">上一题</button>' : ''}
      <button type="button" class="button primary" data-quiz="${last ? 'submit' : 'next'}" ${answered ? '' : 'disabled'}>${last ? '交卷并查看结果' : '下一题'}</button>${historyLink}</div></article>`;
}

function customExampleList() {
  const types = { choice: '单选题', fill: '填空题', written: '综合计算', proof: '证明题' };
  const choices = (id, label, options) => `<label>${label} <select id="${id}"><option value="">全部</option>${
    options.map(([value, title]) => `<option value="${safe(value)}">${safe(title)}</option>`).join('')}</select></label>`;
  const variants = examples.filter(entry => entry.practiceExample);
  const topics = [...new Set([...customExamples, ...variants].map(item => item.topic))]
    .map(id => [id, topicLabel(byId.get(id).title)]);
  return heading('自编题', '按难度、考点或题型练习', '<p class="breadcrumb"><a href="#examples">例题库</a></p>') +
    '<div class="actions quiz-settings">' +
    (active.subject.textbookOrder ? choices('custom-chapter', '教材章节', groups.map(chapter => [chapter.id, chapter.title])) : '') +
    choices('custom-level', '难度', [[1, 'L1 真题基准'], [2, 'L2 真题进阶'], [3, 'L3 拔高冲刺']]) +
    choices('custom-topic', '考点', topics) +
    choices('custom-type', '题型', [...Object.entries(types), ...(variants.length ? [['variant','原创变式']] : [])]) + '</div>' +
    '<p id="custom-count" class="muted" role="status"></p><div class="row-list">' +
    variants.map(item => `<div data-custom-kind="variant" data-custom-topic="${item.topic}" data-custom-level="">${row(item, '原创变式')}</div>`).join('') +
    customExamples.map(item => `<div data-custom-kind="${item.kind}" data-custom-topic="${item.topic}" data-custom-level="${item.difficulty[1]}">${row(item.conceptId ? {...item,title:item.id+' · '+item.title} : item, item.difficulty + ' · ' + types[item.kind])}</div>`).join('') + '</div>';
}

function filterCustomExamples() {
  const filters = ['level', 'topic', 'type'].map(id => main.querySelector('#custom-' + id).value);
  const chapter = main.querySelector('#custom-chapter')?.value;
  let count = 0;
  for (const row of main.querySelectorAll('[data-custom-kind]')) {
    const { customLevel, customTopic, customKind } = row.dataset;
    row.hidden = Boolean(chapter && active.chapterByTopic.get(customTopic)?.id !== chapter) ||
      (customKind === 'variant' && filters[2] !== 'variant') ||
      ![customLevel, customTopic, customKind].every((value, index) => !filters[index] || filters[index] === value);
    if (!row.hidden) count++;
  }
  main.querySelector('#custom-count').textContent = '共 ' + count + ' 道题';
}

function readRoute() {
  let hash = location.hash.slice(1);
  try { hash = decodeURIComponent(hash); } catch {}
  const [first, ...rest] = hash.split('/');
  if (contexts.has(first)) return { subject: first, route: rest.join('/') || 'topics' };
  return { subject: defaultSubject, route: hash || 'home' };
}

function emptyPaperPage(title) {
  return heading(title, active.subject.name) + '<section class="article"><p>本科目暂未收录历年真题 PDF 或整套试卷。</p>' +
    '<div class="actions">' + button('quiz-small', '做随堂小测', 'primary') + button('examples', '打开例题库') + '</div></section>';
}

function route(resetScroll = true) {
  const { subject, route: hash } = readRoute();
  activate(subject);
  subjectSelect.value = subject;
  const id = hash === 'worked-examples' ? 'examples' : hash === 'quiz-major' ? 'quiz-small' : hash || 'home';
  const topicRoute = id.match(/^([\w-]+)\/(point-\d+)$/);
  const reviewRoute = (['example-topics', 'worked-library'].includes(id) ? 'study-review' : id)
    .match(/^study-review(?:\/([\w-]+))?$/);
  const entry = byId.get(topicRoute?.[1] ?? id);
  const group = groups.find(item => item.id === id);
  const isQuiz = id === 'quiz' || id === 'quiz-small' || id === 'quiz-history' || id.startsWith('quiz-result/');
  const examRoute = id.match(/^quiz-exam(?:\/([\w-]+))?$/);
  const isPaper = id === 'papers' || id.startsWith('paper/');
  const tab = isQuiz || examRoute ? 'quiz' : isPaper || reviewRoute || id === 'examples' || id === 'custom-examples' || id === 'worked-library' ||
    examples.includes(entry) || entry?.legacy || indexes.includes(id) ? 'examples' :
    id === 'topics' || id === otherTopics.id || entry ? 'topics' : 'home';
  topicSidebar.hidden = tab !== 'topics';
  exampleSidebar.hidden = tab !== 'examples';
  sidebar.hidden = topicSidebar.hidden && exampleSidebar.hidden;
  layout.classList.toggle('layout-wide', sidebar.hidden);
  layout.classList.toggle('layout-study', Boolean(reviewRoute));
  for (const link of document.querySelectorAll('[data-tab]')) {
    link.href = hrefFor(link.dataset.tab);
    if (link.dataset.tab === tab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const currentSection = sectionByRoute.get(id);
  const sectionId = currentSection?.id;
  for (const link of document.querySelectorAll('.sidebar a')) {
    if (link.hash === hrefFor(id) || (sectionId && link.hash === hrefFor(sectionId)) ||
        (reviewRoute && link.hash === hrefFor('study-review'))) {
      link.setAttribute('aria-current', link.hash === hrefFor(id) ? 'page' : 'location');
      const section = link.closest('details');
      if (section) section.open = true;
    } else link.removeAttribute('aria-current');
  }
  for (const chapter of document.querySelectorAll('#chapter-nav > details')) {
    if (chapter.dataset.chapter === id || chapter.dataset.chapter === currentSection?.chapterId || (id === 'topics' && !document.querySelector('#chapter-nav > details[open]'))) chapter.open = true;
  }
  if (id === 'quiz') main.innerHTML = heading('随堂测验') + `<div class="example-sources">
    <a class="card" href="#quiz-small"><h2>随堂小测</h2><p>${reviewQuiz.hasArchive ? '每轮最多 10 题，可选真题、自编题或混合练习。' : '按考点和难度抽题，交卷后复盘。'}</p></a>
    <a class="card" href="#quiz-exam"><h2>考试自测</h2><p>${examPractice.available ? '按套卷作答，交卷后核对填空、计算与证明。' : '查看本科目的整卷收录情况。'}</p></a>
  </div>`;
  else if (examRoute) main.innerHTML = examPractice.available ? examPractice.view(examRoute[1]) : emptyPaperPage('考试自测');
  else if (isQuiz) main.innerHTML = quizView(id);
  else if (isPaper) {
    main.innerHTML = examPapers.count ? examPapers.view(id) : emptyPaperPage('历年真题');
    if (examPapers.count) examPapers.renderList();
  }
  else if (reviewRoute) main.innerHTML = studyReview.view(reviewRoute[1]);
  else if (id === 'custom-examples') { main.innerHTML = customExampleList(); filterCustomExamples(); }
  else if (id === 'examples') { main.innerHTML = exampleList(); renderExampleResults(); }
  else if (id === 'topics' || group?.sections.length) main.innerHTML = topicList(group);
  else if (id === otherTopics.id) main.innerHTML = heading(otherTopics.title, '', '<p class="breadcrumb"><a href="#topics">复习目录</a></p>') + otherTopicPanel(false);
  else if (entry) {
    state.recent = [entry.id, ...state.recent.filter(key => key !== entry.id)].slice(0, 6);
    persist();
    main.innerHTML = article(entry, id);
  }
  else { main.innerHTML = home(); drawHero(); }
  const composer = main.querySelector('#exam-compose');
  if (composer) examPractice.refreshComposer(composer);
  scopeLinks(main);
  for (const formula of main.querySelectorAll('.katex-display')) {
    const wrap = document.createElement('div');
    wrap.className = 'math-scroll';
    wrap.tabIndex = 0;
    wrap.setAttribute('aria-label', '横向滚动查看公式');
    formula.before(wrap); wrap.append(formula);
  }
  for (const table of main.querySelectorAll('table')) {
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.before(wrap); wrap.append(table);
  }
  document.title = id === 'home' ? 'MinnerLee的数学复习簿' : (main.querySelector('h1')?.textContent ?? active.subject.name) + ' · MinnerLee的数学复习簿';
  if (resetScroll) {
    window.scrollTo(0, 0);
    if (topicRoute && sectionByRoute.has(id)) document.getElementById(topicRoute[2])?.scrollIntoView();
    if (reviewRoute) studyReview.position(reviewRoute[1]);
    if (isPaper) document.getElementById('suite-question-' + id.split('/')[2])?.scrollIntoView();
  }
}

function updateSearch() {
  const query = search.value.trim();
  const keyword = normalize(query);
  const scope = searchScope.value === 'all' ? [...contexts.values()] : [active];
  const bySubject = scope.map(context => {
    const entries = query ? context.notes.filter(item => !item.legacy && item.id !== 'study-navigation' &&
      normalize(item.title + ' ' + item.text).includes(keyword)) : context.groups.slice(0, 3);
    entries.unshift(...context.flow.search(query));
    if (query) entries.push(...context.papers.findQuestions(query));
    if (query && context.otherTopics.points.length && normalize(context.otherTopics.title).includes(normalize(query.replace('其他','其它')))) {
      entries.unshift(context.otherTopics);
    }
    return entries.map(entry => ({entry, context,
      titleMatch: query && normalize(entry.title).includes(keyword) ? 1 : 0})).sort((a,b) => b.titleMatch - a.titleMatch);
  });
  const results = [];
  for (let i = 0; results.length < 16 && bySubject.some(items => items.length > i); i++) {
    for (const items of bySubject) if (items[i] && results.length < 16) results.push(items[i]);
  }
  searchResults.innerHTML = results.map(({entry,context}) =>
    row(entry, context.subject.badge + ' · ' + (context.examples.includes(entry) ? '例题' :
      entry.id.startsWith('study-review/') ? '题型' : entry.id.startsWith('paper/') ? '历年真题' : '笔记'), context.subject.id)
  ).join('') || '<p class="muted">没有匹配内容。可以换个关键词。</p>';
}

function openSearch() {
  updateSearch();
  dialog.showModal();
  search.focus();
}

function renderSidebars() {
  document.querySelector('#topic-sidebar .directory-home').href = hrefFor('topics');
  document.querySelector('#chapter-nav').innerHTML = groups.map(chapter => `<details class="side-chapter" name="review-directory" data-chapter="${chapter.id}">
  <summary>${safe(chapter.title)}</summary>
  <div class="side-chapter-body">${chapter.sections.length ? chapter.sections.map(sectionLink).join('') : `<a href="#${chapter.id}">阅读专题</a>`}
    ${chapter.extras.length ? `<details class="side-extras"><summary>练习与速查</summary>${chapter.extras.map(sectionLink).join('')}</details>` : ''}
  </div>
</details>`).join('') + (otherTopics.points.length ? `<details class="side-chapter" name="review-directory" data-chapter="${otherTopics.id}">
  <summary>其它考点</summary>
  <div class="side-chapter-body"><a href="#${otherTopics.id}">查看全部</a>${pointLinks(otherTopics.points)}</div>
</details>` : '');
  document.querySelector('#index-nav').innerHTML = (examPapers.count ? '<a href="#papers">历年真题</a>' : '') +
    '<a href="#study-review">考点题型复习</a><a href="#custom-examples">自编题</a>' +
    indexes.filter(id => id !== 'example-topics').map(id => byId.get(id)).filter(Boolean).map(entry => `<a href="#${entry.id}">${safe(entry.title)}</a>`).join('');
  scopeLinks(sidebar);
}

subjectSelect.innerHTML = [...contexts.values()].map(({ subject }) => `<option value="${safe(subject.id)}">${safe(subject.name)}</option>`).join('');
subjectSelect.addEventListener('change', () => {
  const tab = document.querySelector('[data-tab][aria-current]')?.dataset.tab;
  location.hash = hrefFor(!tab || tab === 'home' ? 'topics' : tab, subjectSelect.value);
});
searchScope.addEventListener('change', updateSearch);
document.querySelector('#skip-main').addEventListener('click', event => {
  event.preventDefault(); main.focus();
});
document.querySelector('.search-open').addEventListener('click', openSearch);
if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
document.querySelector('#search-close').addEventListener('click', () => dialog.close());
search.addEventListener('input', updateSearch);
search.addEventListener('keydown', event => {
  if (event.key === 'Enter') searchResults.querySelector('a')?.click();
});
dialog.addEventListener('click', event => {
  if (event.target.closest('a') || event.target === dialog) dialog.close();
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !dialog.open && !event.target.closest('input, textarea, [contenteditable]')) {
    event.preventDefault(); openSearch();
  }
});
main.addEventListener('input', event => {
  if (event.target.id === 'example-query') { active.examplePage = 0; renderExampleResults(); }
});
main.addEventListener('change', event => {
  if (event.target.id === 'example-chapter') {
    active.exampleChapter = event.target.value;
    active.examplePage = 0;
    renderExampleResults();
  }
  if (event.target.matches('#custom-level, #custom-topic, #custom-type, #custom-chapter')) filterCustomExamples();
  if (event.target.id === 'small-source') main.querySelector('#small-level').disabled = event.target.value === 'archive';
});
main.addEventListener('click', event => {
  const target = event.target.closest('button');
  if (!target) return;
  const { filter, toggle, option, examplePage, quiz: action } = target.dataset;
  if (target.hasAttribute('data-archive-zoom')) {
    const dialog = document.querySelector('#archive-image-dialog');
    const image = target.querySelector('img').cloneNode();
    image.loading = 'eager';
    dialog.querySelector('h2').textContent = image.alt;
    dialog.querySelector('.archive-image-viewport').replaceChildren(image);
    dialog.showModal();
  }
  if (filter) { active.exampleFilter = filter; active.examplePage = 0; renderExampleResults(); }
  if (examplePage) {
    active.examplePage += Number(examplePage);
    renderExampleResults();
    const first = document.querySelector('#example-results .row');
    first?.focus();
  }
  if (toggle) {
    const id = readRoute().route;
    const present = state[toggle].includes(id);
    state[toggle] = present ? state[toggle].filter(key => key !== id) : [...state[toggle], id];
    target.setAttribute('aria-pressed', String(!present));
    target.textContent = toggle === 'done' ? present ? '标记完成' : '已完成' : present ? '加入待复习' : '已加入待复习';
    persist();
  }
  if (option !== undefined) {
    reviewQuiz.answer(Number(option));
    route(false);
    main.querySelector('[data-quiz="next"], [data-quiz="submit"]')?.focus();
  }
  if (action) {
    if (action === 'start' || action === 'start-custom') {
      const source = main.querySelector('#small-source');
      const level = main.querySelector('#small-level');
      if (action === 'start-custom') {
        source.value = 'custom';
        level.disabled = false;
      }
      const selected = [source.value, Number(level.value),
        main.querySelector('#small-topic').value, main.querySelector('#small-priority').value, main.querySelector('#small-chapter')?.value ?? ''];
      if (!reviewQuiz.start(...selected)) {
        main.querySelector('#quiz-selection-message').textContent = '这个组合暂时没有可抽取的单选题，可以放宽筛选范围。';
        return;
      }
    }
    if (action === "previous") reviewQuiz.move(-1);
    if (action === "next") reviewQuiz.move(1);
    if (action === "submit") reviewQuiz.submit();
    route();
    main.focus();
  }
});
window.addEventListener('hashchange', () => {
  if (dialog.open) dialog.close();
  route();
  main.focus({ preventScroll: true });
});
window.addEventListener('resize', drawHero);
syncThemeIcon();
for (const context of contexts.values()) {
  const isActive = () => active === context;
  context.flow.bind(main, isActive);
  context.exams.bind(main, isActive);
  context.papers.bind(main, isActive);
}
route();
