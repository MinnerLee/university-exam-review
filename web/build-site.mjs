import { execFileSync, execSync } from 'node:child_process';
import { cpSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync,
  renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const web = realpathSync(fileURLToPath(new URL('.', import.meta.url)));
const root = path.dirname(web);
const math = path.join(web, 'dist');
const cDocs = path.join(root, 'courses', 'c', 'docs');
const output = path.join(web, 'site');
const options = { cwd: root, stdio: 'inherit' };

execFileSync(process.execPath, [path.join(web, 'build.mjs')], options);
if (!process.argv.includes('--reuse-c-assets')) execSync('npm --prefix courses/c/scripts run build', options);

function replaceOnce(html, marker, replacement, filename) {
  if (html.split(marker).length !== 2) throw new Error(`Expected one ${marker} in ${filename}`);
  return html.replace(marker, replacement);
}

function refreshCLinks(text) {
  // New entry URLs keep the embedded browser from reusing the old select pages.
  return text.replace(/(?<=["'])(index|review|exam|paper-2026-midterm)\.html(\?)?/g,
    (_, page, query) => `${page}.html?nav=links${query ? '&' : ''}`);
}

const stage = mkdtempSync(path.join(web, '.site-'));
let keepStage = false;
try {
  const bundle = path.join(stage, 'new');
  cpSync(math, bundle, { recursive: true });
  writeFileSync(path.join(bundle, '.nojekyll'), '');

  const indexFile = path.join(bundle, 'index.html');
  const home = readFileSync(indexFile, 'utf8')
    .replaceAll('MinnerLee的数学复习簿', 'MinnerLee 的课程复习簿')
    .replaceAll('University Math Review', 'University Course Review')
    .replace('href="c/index.html?nav=links#home" hidden', 'href="c/index.html?nav=links#home"')
    .replace('按科目查数学笔记，分步读例题并做自测。', '复习数学分析、线性代数和 C 语言，阅读讲义并做自测。');
  writeFileSync(indexFile, replaceOnce(home, '<head>', '<head>\n  <meta name="c-review-path" content="c/">', indexFile));

  const section = path.join(bundle, 'c');
  mkdirSync(section);
  cpSync(path.join(web, 'course-c.css'), path.join(section, 'course-c.css'));
  for (const directory of ['assets', 'data']) {
    cpSync(path.join(cDocs, directory), path.join(section, directory), { recursive: true });
  }
  const linkScripts = ['app.js', 'exam.js', 'exam-session.js', 'paper-2026.js', 'review.js'];
  for (const file of linkScripts) {
    const script = path.join(section, 'assets', 'scripts', file);
    writeFileSync(script, refreshCLinks(readFileSync(script, 'utf8')));
  }
  const toolbar = '<div class="top-actions">';
  const picker = home.match(/<details class="subject-picker">[\s\S]*?<\/details>/)?.[0];
  if (!picker) throw new Error('Missing shared course menu');
  const coursePicker = picker
    .replace('<span class="current-subject">数学分析</span>', '<span class="current-subject">C 语言</span>')
    .replaceAll('href="#', 'href="../index.html?nav=links#')
    .replace('data-subject="c" href="c/', 'data-subject="c" aria-current="true" href="');
  const brand = '<a class="brand" href="../index.html#home"><span class="brand-mark" aria-hidden="true">C</span><span>MinnerLee 的课程复习簿</span></a>';
  const sharedStyles = '<link rel="icon" href="data:,">\n  <link rel="stylesheet" href="../course-theme.css?v=study-path">\n  <link rel="stylesheet" href="../course-tools.css?v=course-search">\n  <link rel="stylesheet" href="course-c.css?v=study-interiors">';
  const searchLabel = '<span class="search-icon" aria-hidden="true"></span><span class="search-label">搜索</span>';
  const searchButton = `<button class="search-open" id="search-button" type="button" aria-label="搜索 C 语言讲义" aria-haspopup="dialog">${searchLabel}<kbd>/</kbd></button>`;
  const searchLink = `<a class="search-open" href="index.html?nav=links&amp;search=1#home" aria-label="搜索 C 语言讲义">${searchLabel}</a>`;
  for (const file of readdirSync(cDocs).filter(name => name.endsWith('.html'))) {
    const page = readFileSync(path.join(cDocs, file), 'utf8');
    let html = refreshCLinks(replaceOnce(page, '<html lang="zh-CN">', '<html lang="zh-CN" data-course="c">', file))
      .replace('<body>', '<body class="course-c">')
      .replace('</head>', `  ${sharedStyles}\n</head>`)
      .replace(/<a class="brand"[^>]*>[\s\S]*?<\/a>/, brand)
      .replace(/<title>(.*?)C 语言复习手册<\/title>/, '<title>$1C 语言 · MinnerLee 的课程复习簿</title>')
      .replace('<option value="all">全站</option>', '<option value="all">全部 C 语言章节</option>')
      .replace(/<button class="search-trigger" id="search-button"[^>]*>[\s\S]*?<\/button>/, searchButton)
      .replace('class="icon-button" id="theme-button"', 'class="theme-toggle" id="theme-button"')
      .replace(/\s*<a class="github-link"[^>]*>GitHub<\/a>/, '');
    for (const script of linkScripts) {
      const version = script === 'app.js' ? 'study-path' : 'course-links';
      html = html.replace(`src="assets/scripts/${script}"`, `src="assets/scripts/${script}?v=${version}"`);
    }
    const search = file === 'index.html' ? '' : `\n        ${searchLink}`;
    writeFileSync(path.join(section, file), replaceOnce(html, toolbar, `<div class="top-tools">\n        ${coursePicker}${search}`, file));
  }

  const previous = lstatSync(output, { throwIfNoEntry: false });
  if (previous && (!previous.isDirectory() || previous.isSymbolicLink())) {
    throw new Error('The output web/site must be a regular directory.');
  }
  const backup = path.join(stage, 'previous');
  if (previous) renameSync(output, backup);
  try {
    renameSync(bundle, output);
  } catch (error) {
    if (previous) {
      try {
        renameSync(backup, output);
      } catch (restoreError) {
        keepStage = true;
        throw new AggregateError([error, restoreError], `The previous site is still available at ${backup}`);
      }
    }
    throw error;
  }
} finally {
  const resolved = realpathSync(stage);
  if (!keepStage && path.dirname(resolved) === web && path.basename(resolved).startsWith('.site-')) {
    rmSync(resolved, { recursive: true, force: true });
  }
}

console.log('Combined site built at web/site/index.html');
