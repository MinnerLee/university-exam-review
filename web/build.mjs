import fs from 'node:fs';
import { marked } from './vendor/marked.esm.js';
import katex from './vendor/katex.mjs';

const input = process.argv[2] ?? '../calculus-exam-review-notes.md';
const notes = fs.readFileSync(input, 'utf8').replace(/\r\n/g, '\n');
const anchors = [...notes.matchAll(/^(?:&lt;a name=&quot;([\w-]+)&quot;&gt;&lt;\/a&gt;|<a name="([\w-]+)"><\/a>)[ \t]*$/gm)];
const issues = new Set();
const suiteSources = [
  {
    id: 'engineering-analysis-midterm-2026',
    title: '2026–2027 学年第一学期工科数学分析（上）期中',
    course: '工科数学分析',
    groups: [['一、填空题', 10, 50], ['二、选择题', 10, 50]],
  },
  {
    id: 'mathematical-analysis-midterm-2026',
    title: '2026–2027 学年第一学期数学分析（上）期中',
    course: '数学分析',
    groups: [['一、填空题', 10, 50], ['二、选择题', 10, 50]],
  },
  {
    id: 'advanced-mathematics-a-midterm-2026',
    title: '2026 年秋季高等数学 A（上）期中',
    course: '高等数学',
    groups: [['一、选择题', 5, 30], ['二、填空题', 5, 30], ['三、解答题', 3, 40]],
  },
];
const suiteIds = new Set(suiteSources.map(({ id }) => id));
const questionPattern = /^### 第 (\d+) 题 · (.+)\n\n<a id="question-\1"><\/a>\n\n\*\*题源\*\* (.+)\n\n\*\*题目\*\*\n\n([\s\S]+?)\n\n\*\*答案\*\*\n\n([\s\S]+?)\n\n\*\*解析\*\*\n\n([\s\S]+?)(?=\n\n#{2,3} |(?![\s\S]))/gm;

function html(markdown, outline = []) {
  const equations = [];
  const prepared = markdown.replace(/\$\$([\s\S]+?)\$\$|\$([^\n$]+?)\$/g, (_, display, inline) => {
    const formula = (display ?? inline).trim();
    let markup;
    try {
      markup = katex.renderToString(formula, { displayMode: Boolean(display), strict: 'ignore' });
    } catch {
      issues.add(formula);
      markup = katex.renderToString(formula, { displayMode: Boolean(display), throwOnError: false });
    }
    return `MATHPLACEHOLDER${equations.push(markup) - 1}END`;
  });
  let headingIndex = 0;
  return marked.parse(prepared)
    .replace(/<h([45])>/g, (tag, depth) => {
      const item = outline[headingIndex++];
      return item ? '<h' + depth + ' id="point-' + item.index + '">' : tag;
    })
    .replace(/MATHPLACEHOLDER(\d+)END/g, (_, index) => equations[Number(index)])
    .replace(/href="([\w-]+)\.md(?:#question-(\d+))?"/g, (link, id, number) =>
      suiteIds.has(id) ? 'href="#paper/' + id + (number ? '/' + number : '') + '"' : link)
    .replace(/src="web\/dist\/paper-suites\//g, 'src="paper-suites/');
}

const entries = anchors.map((anchor, index) => {
  const id = anchor[1] ?? anchor[2];
  const section = notes.slice(anchor.index + anchor[0].length, anchors[index + 1]?.index).trim();
  const heading = section.match(/^(#{2,4})\s+(.+?)(?:\n|$)/);
  const body = heading ? section.slice(heading[0].length).trim() : section;
  const [question, ...solution] = body.split(/(?=\*\*破题思路\*\*|\*\*思路\*\*)/);
  const example = id.startsWith('example-') && /^example-\d/.test(id);
  const outline = example ? [] : [...body.matchAll(/^(#{4,5})[ \t]+(.+?)$/gm)].map((match, index) => ({
    index: index + 1, level: match[1].length, title: match[2],
  }));
  return {
    id,
    title: heading?.[2] ?? id,
    level: heading?.[1].length ?? 0,
    text: body,
    html: html(example && solution.length ? question : body, outline),
    ...(outline.length ? { outline } : {}),
    solution: example && solution.length ? html(solution.join('')) : '',
  };
});

const ids = new Set(entries.map(({ id }) => id));
const missing = [...new Set([...notes.matchAll(/\]\(#([\w-]+)\)/g)].map((match) => match[1]))].filter((id) => !ids.has(id));
if (missing.length || ids.size !== entries.length) {
  throw new Error(`Invalid anchors. Missing: ${missing.join(', ')}`);
}
const customBank = JSON.parse(fs.readFileSync(new URL('./custom-quiz-data.json', import.meta.url), 'utf8'));
if (customBank.length !== 150 || new Set(customBank.map(q => q.id)).size !== customBank.length) throw new Error('Invalid custom bank.');
const previousMathIssueCount = issues.size;
const difficulties = ['', 'L1 真题基准', 'L2 真题进阶', 'L3 拔高冲刺'];
const customData = customBank.map(({ prompt, answer, solution, options, ...q }) => {
  if (!ids.has(q.topic)) throw new Error('Invalid topic for ' + q.id);
  return { ...q, difficulty: difficulties[q.level], text: prompt + '\n' + solution,
    prompt: html(prompt), answer: html(answer), solution: html(solution),
    options: options.map(option => ({ ...option, html: html(option.text) })),
  };
});
if (issues.size > previousMathIssueCount) throw new Error('Invalid KaTeX in the custom bank: ' + [...issues].join(', '));
fs.writeFileSync('dist/custom-quiz-bank.js', 'globalThis.customQuizBank = ' + JSON.stringify(customData) + ';\n');
for (const [index, q] of customData.entries()) {
  const orderedOptions = q.options.slice(1);
  if (q.options.length) orderedOptions.splice(index % 4, 0, q.options[0]);
  const options = orderedOptions.length ? '<ol type="A">' + orderedOptions.map(option => '<li>' + option.html + '</li>').join('') + '</ol>' : '';
  const wrong = q.options.length ? '<h4>干扰项为什么错</h4><ul>' + q.options.slice(1).map(option =>
    '<li>' + option.html + '<p>' + option.reason + '</p></li>').join('') + '</ul>' : '';
  entries.push({
    id: q.id, title: q.title, level: 3, difficulty: q.difficulty, topic: q.topic, kind: q.kind, text: q.text,
    html: q.prompt + options, solution: '<h4>答案</h4>' + q.answer + '<h4>解析</h4>' + q.solution + wrong,
  });
}
fs.writeFileSync('dist/notes.js', `globalThis.studyNotes = ${JSON.stringify(entries)};\n`);
const reviewTypes = JSON.parse(fs.readFileSync(new URL('./review-types.json', import.meta.url), 'utf8'));
const reviewEntries = reviewTypes.map(({ formula, prompt, steps, answer, pitfall, ...item }) => ({
  ...item,
  formula: html(formula),
  prompt: html(prompt),
  steps: steps.map(step => html(step)),
  answer: html(answer),
  pitfall: html(pitfall),
}));
fs.writeFileSync('dist/review-types.js', `globalThis.studyReviewTypes = ${JSON.stringify(reviewEntries)};\n`);

const suites = suiteSources.map(({ id, title, course, groups }) => {
  const examText = fs.readFileSync(new URL('../' + id + '.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const questions = [...examText.matchAll(questionPattern)]
    .map(([, id, topic, source, prompt, answer, explanation]) => ({
      id, topic, source, prompt: html(prompt), answer: html(answer), explanation: html(explanation),
    }));
  const total = groups.reduce((sum, [, count]) => sum + count, 0);
  if (questions.length !== total || questions.some((question, i) => question.id !== String(i + 1))) {
    throw new Error(id + ' needs questions 1 through ' + total + ' in order.');
  }
  return { id, title, course, year: 2026, term: '上', exam: '期中', questions, groups };
});
fs.writeFileSync('dist/paper-suites.js', `globalThis.paperSuites = ${JSON.stringify(suites)};\n`);
console.log(`Built ${entries.length} sections and ${entries.filter(e => /^example-\d/.test(e.id)).length} examples.`);
if (issues.size) console.log(`Math rendering issues (${issues.size}):`, [...issues].slice(0, 12));
