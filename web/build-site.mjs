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
execSync('npm --prefix courses/c/scripts run build', options);

function replaceOnce(html, marker, replacement, filename) {
  if (html.split(marker).length !== 2) throw new Error(`Expected one ${marker} in ${filename}`);
  return html.replace(marker, replacement);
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
    .replace('按科目查数学笔记，分步读例题并做自测。', '复习数学分析、线性代数和 C 语言，阅读讲义并做自测。');
  writeFileSync(indexFile, replaceOnce(home, '<head>', '<head>\n  <meta name="c-review-path" content="c/">', indexFile));

  const section = path.join(bundle, 'c');
  mkdirSync(section);
  for (const directory of ['assets', 'data']) {
    cpSync(path.join(cDocs, directory), path.join(section, directory), { recursive: true });
  }
  const marker = '<nav class="top-nav" aria-label="主导航">';
  const returnLink = '<a href="../index.html#home" aria-label="返回三科复习首页">总览</a>';
  for (const file of readdirSync(cDocs).filter(name => name.endsWith('.html'))) {
    const html = readFileSync(path.join(cDocs, file), 'utf8');
    writeFileSync(path.join(section, file), replaceOnce(html, marker, `${marker}\n        ${returnLink}`, file));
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
