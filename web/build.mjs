
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { marked } from './vendor/marked.esm.js';
import katex from './vendor/katex.mjs';

const web = fileURLToPath(new URL('.', import.meta.url));
const root = path.dirname(web);
const dist = path.join(web, 'dist');
const read = file => fs.readFileSync(path.resolve(root, file), 'utf8').replace(/\r\n/g, '\n');
const config = JSON.parse(read('web/subjects.json'));
const subjects = config.subjects;
const suites = subjects.flatMap(subject => subject.exams ?? []);
const suiteIds = new Set(suites.map(({ id }) => id));
const subjectIds = new Set(subjects.map(({id}) => id));
if (subjectIds.size !== subjects.length || !subjectIds.has(config.defaultSubject) || [...subjectIds].some(id => !/^[a-z][a-z0-9-]*$/.test(id))) {
  throw new Error('Invalid subject IDs or default subject');
}
if (suites.length !== suiteIds.size) throw new Error('Duplicate exam suite ID');
const issues = new Set();
const anchorPattern = /^(?:&lt;a name=&quot;([\w-]+)&quot;&gt;&lt;\/a&gt;|<a (?:name|id)="([\w-]+)"><\/a>)[ \t]*$/gm;
const questionPattern = /^### 第 (\d+) 题 · (.+)\n\n<a id="question-\1"><\/a>\n\n\*\*题源\*\* (.+)\n\n\*\*题目\*\*\n\n([\s\S]+?)\n\n\*\*答案\*\*\n\n([\s\S]+?)\n\n\*\*解析\*\*\n\n([\s\S]+?)(?=\n\n#{2,3} |(?![\s\S]))/gm;
const outputs = new Map();
// Map lecture sections to the same example library, including shared questions.
const lectures = new Map([
  ['第三章习题(3).pdf · 3.4', { label:'习题 3.4', prefix:'34', anchor:'areas-volumes', section:'textbook-integral-apps', total:10 }],
  ['第三章习题(3).pdf · 3.5', { label:'习题 3.5', prefix:'35', anchor:'improper-tests', section:'textbook-improper', total:15 }],
  ['401.pdf', { label:'简单微分方程', prefix:'401', anchor:'textbook-ode-first', section:'textbook-ode-first', total:39 }],
  ['402.pdf', { label:'高阶线性方程', prefix:'402', anchor:'textbook-ode-higher', section:'textbook-ode-higher', total:25 }],
  ['曲率.pdf', { label:'曲率', prefix:'curve', anchor:'curvature', total:3 }],
  ['305.pdf', { label:'反常积分', prefix:'305', anchor:'textbook-improper', total:23 }],
  ['一元积分学习题课(1).pdf', { label:'一元积分习题课', prefix:'lesson', anchor:'integral-practice', total:16, numbered:true }],
]);
function lectureRoute(file, lecture) {
  const scope = lecture.numbered ? 'chapter=integral-calculus' : 'section=' + (lecture.section ?? lecture.anchor);
  return 'examples?' + scope + '&source=workbook&q=' + encodeURIComponent(file);
}
const emit = (file, name, data) => outputs.set(file, 'globalThis.' + name + ' = ' + JSON.stringify(data) + ';\n');

function html(markdown, outline = []) {
  const equations = [];
  const prepared = markdown.replace(/\$\$([\s\S]+?)\$\$|\$([^\n$]+?)\$/g, (_, display, inline) => {
    const formula = (display ?? inline).trim();
    try {
      const rendered = katex.renderToString(formula, { displayMode: display !== undefined, strict: 'ignore' });
      return 'MATHPLACEHOLDER' + (equations.push(rendered) - 1) + 'END';
    } catch (error) {
      issues.add(error.message);
      return _;
    }
  });
  let headingIndex = 0;
  return marked.parse(prepared)
    .replace(/<h([345])>/g, (tag, depth) => {
      const item = outline[headingIndex];
      if (!item || Number(depth) !== item.level) return tag;
      headingIndex++;
      return '<h' + depth + ' id="point-' + item.index + '">';
    })
    .replace(/MATHPLACEHOLDER(\d+)END/g, (_, index) => equations[Number(index)])
    .replace(/href="(?:\.\.\/exams\/[\w-]+\/)?([\w-]+)\.md(?:#question-(\d+))?"/g, (link, id, number) =>
      suiteIds.has(id) ? 'href="#paper/' + id + (number ? '/' + number : '') + '"' : link)
    .replace(/src="(?:\.\.\/)*web\/dist\/paper-suites\//g, 'src="paper-suites/')
    .replace(/href="calculus-methods-2026\.md(?:#([\w-]+))?"/g, (_, topic) =>
      'href="#examples?source=methods' + (topic ? '&amp;section=' + topic : '') + '"')
    .replace(/href="(?:calculus|linalg)-final-practice\.md#([\w-]+)"/g, 'href="#examples?section=$1&amp;source=final"')
    .replace(/href="chapter-3-exercises\.md(?:#([\w-]+))?"/g, (_, section) =>
      'href="#examples?' + (section ? 'section=' + section : 'chapter=integral-calculus') + '&amp;source=workbook"')
    .replace(/href="calculus-lecture-examples\.md#([\w-]+)"/g, (_, anchor) => {
      const [file, lecture] = [...lectures].find(([, item]) => item.anchor === anchor) ?? [];
      if (!lecture) throw Error('Unknown lecture section ' + anchor);
      return 'href="#' + lectureRoute(file, lecture).replaceAll('&','&amp;') + '"';
    })
    .replace(/href="\.\.\/exams\/linalg\/README\.md"/g, 'href="#papers"')
    .replace(/href="\.\.\/exams\/linalg\/(linalg-\d+)\.md#q-(\d+)"/g, 'href="#paper/$1/$2"');
}

function parseNotes(subject) {
  const notes = read(subject.notes);
  const anchors = [...notes.matchAll(anchorPattern)];
  const entries = [];
  const worked = [];
  const exampleCounts = new Map();
  for (const [index, anchor] of anchors.entries()) {
    const id = anchor[1] ?? anchor[2];
    const section = notes.slice(anchor.index + anchor[0].length, anchors[index + 1]?.index).trim();
    const heading = section.match(/^(#{2,4})\s+(.+?)(?:\n|$)/);
    const body = heading ? section.slice(heading[0].length).trim() : section;
    const example = /^example-\d/.test(id);
    const [question, ...solution] = body.split(/(?=\*\*破题思路\*\*|\*\*思路\*\*)/);
    const outline_pattern = subject.exampleMode === 'worked-blocks' && id !== 'course-intro'
      ? /^(#{3,5})[ \t]+(.+?)$/gm : /^(#{4,5})[ \t]+(.+?)$/gm;
    const outline = example ? [] : [...body.matchAll(outline_pattern)].map((match, i) => ({
      index: i + 1, level: match[1].length, title: match[2],
    }));
    const level = heading?.[1].length ?? 0;
    entries.push({
      id, level, title: heading?.[2] ?? id, text: body,
      ...(subject.textbookOrder && level === 3 && !/^\d+\.\d+\s/.test(heading[2]) ? { chapterExtra: true } : {}),
      html: html(example && solution.length ? question : body, outline),
      ...(outline.length ? { outline } : {}),
      solution: example && solution.length ? html(solution.join('')) : '',
    });
    if (subject.exampleMode === 'worked-blocks') {
      const origins = [...body.matchAll(/^<!-- example-origin: ([\w-]+) -->/gm)];
      let origin = id;
      let originIndex = 0;
      const blocks = [...body.matchAll(/^(?:\*\*【(?:自编)?题目】\*\*|\*\*【自编例题】\*\*)[ \t　]*([\s\S]+?)(?=\n\n(?:#{2,5} |[>]|(?:\*\*【(?:自编)?题目】\*\*))|(?![\s\S]))/gm)];
      for (const block of blocks) {
        while (originIndex < origins.length && origins[originIndex].index < block.index) {
          origin = origins[originIndex++][1];
        }
        const number = (exampleCounts.get(origin) ?? 0) + 1;
        exampleCounts.set(origin, number);
        const boundary = /^\*\*【(?:审题与切入点|切入点|详细解答|逐步解答|零跳步详细解答|复盘与变式|复盘|解题复盘与变式提醒)】\*\*/m.exec(block[1]);
        if (!boundary) continue;
        const title = (heading?.[2] ?? id) + ' · 例题 ' + number;
        const namedTitle = /^#### (原创变式.+|刷题 \d+\.\d+\.\d+ .+)$/m.exec(body.slice(0,block.index).split(/\n(?=#### )/).at(-1))?.[1];
        worked.push({id:'example-' + origin + '-' + number, topic:id, title:namedTitle ?? title, level:3, example:true,
          ...(namedTitle?.startsWith('原创变式') ? { practiceExample:true } : {}),
          text:block[1], html:html(block[1].slice(0,boundary.index)), solution:html(block[1].slice(boundary.index))});
      }
    }
  }
  const ids = new Set(entries.map(entry => entry.id));
  const routes = new Set([...ids, ...worked.map(entry => entry.id)]);
  const missing = [...notes.matchAll(/\]\(#([\w-]+)\)/g)].map(match => match[1]).filter(id => !routes.has(id));
  if (missing.length || routes.size !== entries.length + worked.length) throw new Error(subject.id + ' invalid anchors: ' + missing.join(', '));
  if (worked.length) entries.push({id:'worked-examples',title:'代表例题',level:2,text:'',html:''}, ...worked);
  return { entries, ids, worked };
}

// Keep the readable workbook as the single source for exercise cards.
function addWorkbook(file, entries, ids) {
  const parts = read(file).replace(/^<a id="[\w-]+"><\/a>$/gm, '').split(/^## /m).slice(1);
  if (!parts.length) throw Error('Empty workbook: ' + file);
  const seen = new Set();
  const sources = new Set();
  for (const part of parts) {
    const [heading, ...blocks] = part.split(/^### /m);
    const group = /^(习题|课件) (\d+\.\d+)(?:（([AB])）)?｜/.exec(heading);
    const [, kind, section, set] = group ?? [];
    const pdf = group ? (set ? '第三章习题(2).pdf' : '304.pdf') : heading.split('｜')[0];
    const lecture = lectures.get(pdf);
    if (!blocks.length || (!group && !lecture) || (lecture && blocks.length !== lecture.total))
      throw Error('Invalid workbook section or count: ' + pdf);
    if (lecture) sources.add(pdf);
    for (const [index, block] of blocks.entries()) {
      const header = /^(?:例 )?(\d+(?:\.\d+)?(?:（\d+）)?) (.+)（第 ([\d–]+) 页）\s+<!-- (topic|reuse): ([\w-]+) -->\s+/.exec(block);
      if (!header) throw Error('Incomplete workbook exercise ' + block.slice(0,60));
      const [, number, label, pages, relation, topic] = header;
      if (lecture?.numbered && Number(number) !== index+1) throw Error('Unexpected lecture number ' + number);
      const source = pdf + ' 第 ' + pages + ' 页' + (lecture ? ' · 例 ' + number : '');
      const order = lecture ? { lectureRoute:lectureRoute(pdf,lecture), lectureOrder:index+1 } : {};
      const prefix = lecture ? lecture.label + (lecture.label.startsWith('习题') ? ' · ' : ' 例 ') : kind + ' ' + section + (set ? '（' + set + '）' : ' 例 ');
      const page = lecture && !lecture.numbered ? '（第 ' + pages + ' 页）' : '';
      const title = prefix + number + page + ' · ' + label;
      const fields = /^\*\*题目\*\*\s+([\s\S]+?)\s+\*\*答案\*\*\s+([\s\S]+?)\s+\*\*解析\*\*\s+([\s\S]+)$/.exec(block.slice(header[0].length).trim());
      if (!fields || fields.slice(1).some(field => !field.trim() || field.replace(/\$\$[\s\S]+?\$\$|\$[^\n$]+?\$/g, '').includes('$')))
        throw Error('Incomplete field or unbalanced math in ' + source);
      const [, prompt, answer, solution] = fields;
      if (relation === 'reuse') {
        const item = entries.find(e => e.id === topic);
        if (!lecture || !item?.answer || item.answer !== html(answer) || !item.solution || seen.has(topic)) throw Error('Invalid shared example ' + topic);
        seen.add(topic);
        Object.assign(item, order, {lectureTitle:title, source:item.source + ' · ' + source, text:[title,source,item.text].join('\n')});
        continue;
      }
      const id = lecture ? 'workbook-' + lecture.prefix + '-' + (lecture.numbered ? number : 'p' + pages.split('–')[0])
        : ['workbook', section.replace('.', '-'), set?.toLowerCase(), ...number.match(/\d+/g)].filter(Boolean).join('-');
      if (ids.has(id) || !ids.has(topic)) throw Error('Check workbook ID or topic ' + id + ' ' + topic);
      ids.add(id);
      entries.push({id, title, topic, level:3, example:true, workbook:true, source, ...order,
        text:[source,prompt,answer,solution].join('\n'), html:html(prompt), answer:html(answer),
        solution:html(solution), solutionLabel:'展开答案与解析'});
    }
  }
  if (sources.size && sources.size !== lectures.size) throw Error('Missing lecture source in ' + file);
}

function addTextbookExamples(textbook, entries, ids) {
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  const index = byId.get(textbook.exampleIndex);
  if (!index) throw new Error('Missing textbook example index: ' + textbook.exampleIndex);
  const mapped = new Set();
  for (const [, topic, examples] of index.text.matchAll(/^\| \[[^\]\n]+\]\(#([\w-]+)\) \| (.+) \|$/gm)) {
    if (!ids.has(topic)) throw new Error('Unknown textbook topic: ' + topic);
    for (const [, id] of examples.matchAll(/\]\(#(example-\d+)\)/g)) {
      const entry = byId.get(id);
      if (!entry || mapped.has(id)) throw new Error('Invalid textbook example reference: ' + id);
      entry.topic = topic;
      mapped.add(id);
    }
  }
  if (entries.some(entry => /^example-\d+$/.test(entry.id) && !mapped.has(entry.id))) {
    throw new Error('Unmapped textbook example');
  }

  const exercise = /^##### (\d+(?:\.\d+)+) (.+)\n\n([\s\S]+?)\n\n\*\*答案\*\*[ \t　]+([\s\S]+?)\n\n\*\*解析\*\*\n\n([\s\S]+?)(?=^##### |(?![\s\S]))/gm;
  function appendExercises(topic, chapterText, prefix, titlePrefix = '') {
    if (!ids.has(topic)) throw new Error('Unknown exercise topic: ' + topic);
    const headings = [...chapterText.matchAll(/^##### \d+(?:\.\d+)+ /gm)];
    const questions = [...chapterText.matchAll(exercise)];
    if (!headings.length || questions.length !== headings.length) {
      throw new Error('Missing question, answer or explanation in ' + topic);
    }
    for (const [, number, title, prompt, answer, solution] of questions) {
      const id = prefix + number.replaceAll('.', '-');
      if (ids.has(id)) throw new Error('Duplicate textbook question ' + number);
      const source = /^题源为([^。\n]+)。[ \t]*/.exec(prompt);
      const question = source ? prompt.slice(source[0].length).trim() : prompt.trim();
      if (!question || !answer.trim() || !solution.trim()) throw new Error('Empty textbook question ' + number);
      ids.add(id);
      entries.push({
        id, title: titlePrefix + number + ' ' + title, topic, level: 3, example: true,
        source: source?.[1], text: question + '\n' + solution,
        html: html(question), answer: html(answer), solution: html(solution),
        solutionLabel: '展开答案与解析',
      });
    }
  }

  for (const topic of textbook.exerciseTopics) {
    appendExercises(topic, byId.get(topic)?.text ?? '', 'exam-example-');
  }
  if (textbook.workbook) addWorkbook(textbook.workbook, entries, ids);
  if (textbook.classifiedExercises) {
    const sections = [...read(textbook.classifiedExercises).matchAll(/^## ([\w-]+)\n\n([\s\S]+?)(?=^## |(?![\s\S]))/gm)];
    if (!sections.length) throw new Error('Missing classified exercise sections');
    for (const [, topic, body] of sections) {
      appendExercises(topic, body.trimEnd(), 'classified-integral-', '大邮分类 ');
    }
  }
}

// Each section shares its topic ID with the main notes. Keep existing cards and progress
// when the revision list refers to an exercise that is already in a workbook.
function addPracticeCollection(file, entries, collection) {
  const orderKey = collection + 'Order';
  const byId = new Map(entries.map(item => [item.id, item]));
  let order = 0;
  for (const group of read(file).split(/^## /m).slice(1)) {
    const [intro, ...cards] = group.split(/^### /m);
    const topic = intro.match(/^<a id="([\w-]+)"><\/a>$/m)?.[1] ?? intro.match(/^<!-- topic: ([\w-]+) -->$/m)?.[1];
    if (!byId.has(topic) || !cards.length) throw Error('Invalid practice section: ' + intro);
    for (const card of cards) {
      const match = card.trim().match(/^(.+)\n\n<!-- id: ([\w-]+) -->\n\n\*\*题源\*\*　(.+)\n\n\*\*题目\*\*　([\s\S]+?)\n\n\*\*答案\*\*　([\s\S]+?)\n\n\*\*解析\*\*\n\n([\s\S]+)$/);
      if (!match) throw Error('Incomplete practice card: ' + card.slice(0, 60));
      const [, title, key, source, question, answer, solution] = match;
      const id = collection + '-' + topic + '-' + key;
      if (byId.has(id)) throw Error('Duplicate practice ID: ' + id);
      if ([question,answer,solution].some(s=>s.split('\n').some(row=>row.split('$').length % 2 === 0)))
        throw Error('Unclosed math span in ' + id);
      const item = { id, topic, title, source, level:3, example:true, [orderKey]:++order,
        text:[source, question, answer, solution].join('\n'),
        html:html(question), answer:html(answer), solution:html(solution) };
      entries.push(item);
      byId.set(id, item);
    }
    for (const [, key] of intro.matchAll(/^<!-- reuse: ([\w-]+) -->$/gm)) {
      const item = byId.get(key);
      if (item?.topic !== topic || item[orderKey] || !item.solution) throw Error('Bad shared example: ' + key);
      item[orderKey] = ++order;
    }
  }
  if (!order) throw Error('No practice cards in ' + file);
}

function runRustJson(source, args = [], input) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(),'math-review-rust-'));
  const bin = path.join(temp, process.platform === 'win32' ? 'generator.exe' : 'generator');
  try {
    execFileSync('rustc', ['--edition=2021',path.resolve(root,source),'-o',bin],{stdio:'inherit'});
    return JSON.parse(execFileSync(bin, args, {input, encoding:'utf8', maxBuffer:32 * 1024 * 1024}));
  } finally {
    fs.rmSync(temp,{force:true,recursive:true});
  }
}

function loadCustom(custom) {
  if (!custom) return [];
  return custom.source ? JSON.parse(read(custom.source)) : runRustJson(custom.rust);
}

const registry = [];
export const subjectAssets = {};
const assets = new Set();
const facetRows = [];
for (const subject of subjects) {
  const files = new Set();
  const { entries, ids } = parseNotes(subject);
  if (subject.textbook) addTextbookExamples(subject.textbook, entries, ids);
  if (subject.finalPractice) addPracticeCollection(subject.finalPractice, entries, 'final');
  if (subject.methodPractice) addPracticeCollection(subject.methodPractice, entries, 'methods');
  // Lecture groups can share progress with both textbook and final practice cards.
  if (subject.textbook?.lectureWorkbook) addWorkbook(subject.textbook.lectureWorkbook, entries, ids);
  if (subject.practice) {
    const {rust, output} = subject.practice;
    const global = subject.globals.reviewQuestionBank;
    const practice = runRustJson(rust, ['--json']);
    for (const question of practice) {
      if (!ids.has(question.topic)) throw new Error('Unknown practice topic for ' + question.id);
    }
    const rows = practice.map(question => JSON.stringify(question)).join(',\n');
    outputs.set(output, '// Generated by ' + path.basename(rust) + '.\nglobalThis.' + global + ' = [\n' + rows + '\n];\n');
    files.add(output);
  }
  for (const file of subject.assets ?? []) files.add(file);
  const names = Object.fromEntries(['reviewQuestionBank','papersIndex','archiveExamPapers','indexedExamPapers','customQuizBank','reviewTypes','paperSuites'].map(key => [key,
    subject.globals?.[key] ? { global:subject.globals[key] } : []]));
  const bank = loadCustom(subject.custom);
  for (const {topic, kind, level} of bank) facetRows.push([subject.id, topic, kind, level].join('\t'));
  const legacy = subject.custom?.legacyRust ? loadCustom({ rust: subject.custom.legacyRust }).map(item=>({...item, legacy:true})) : [];
  const difficulty = ['', 'L1 真题基准','L2 真题进阶','L3 拔高冲刺'];
  if (subject.custom && (bank.length !== subject.custom.count || new Set(bank.map(q=>q.id)).size !== bank.length)) {
    throw new Error(subject.id + ' invalid custom bank length or IDs');
  }
  if (subject.custom) {
    const ids = JSON.parse(read('web/'+subject.id+'-ids.json'));
    const active = Object.values(ids).filter(v=>v!=='retired');
    if(active.length!==bank.length || new Set(active).size!==active.length ||
       bank.some(q=>ids[q.id]!==createHash('sha256').update(q.prompt).digest('hex')))
      throw Error('Question identity changed: '+subject.id);
  }
  if (subject.custom?.legacyRust && bank.some(q => !/^LA-\d{3,}$/.test(q.id) ||
    q.topic !== q.conceptId || !q.section || q.options.length !== (q.kind === 'choice' ? 4 : 0))) {
    throw new Error('Invalid linear algebra question schema');
  }
  const custom = [...bank, ...legacy].map(({prompt,answer,solution,options,...q}, index) => {
    if (!ids.has(q.topic)) throw new Error('Unknown topic for ' + q.id);
    const rendered = { ...q, difficulty:difficulty[q.level], text:prompt + '\n' + solution,
      prompt:html(prompt), answer:html(answer), solution:html(solution),
      options:options.map(option => ({ ...option, html:html(option.text) })) };
    const ordered = rendered.options.slice(1);
    if (ordered.length) ordered.splice(index % 4, 0, rendered.options[0]);
    const list = ordered.length ? '<ol type="A">' + ordered.map(option=>'<li>'+option.html+'</li>').join('')+'</ol>' : '';
    const wrong = rendered.options.slice(1).filter(option=>option.reason);
    entries.push({id:q.id,title:q.title,level:3,difficulty:rendered.difficulty,
      topic:q.topic,kind:q.kind,section:q.section,conceptId:q.conceptId,legacy:q.legacy,text:rendered.text,html:rendered.prompt+list,
      solution:'<h4>答案</h4>'+rendered.answer+'<h4>解析</h4>'+rendered.solution+
        (wrong.length ? '<h4>干扰项为什么错</h4><ul>'+wrong.map(option=>'<li>'+option.html+html(option.reason)+'</li>').join('')+'</ul>' : '')});
    return rendered;
  });
  if (subject.custom) {
    const global = subject.id === config.defaultSubject ? 'customQuizBank' : 'customQuiz_' + subject.id.replaceAll('-', '_');
    emit(subject.custom.output, global, custom);
    files.add(subject.custom.output);
    names.customQuizBank = {global};
  }
  const review = subject.review ? JSON.parse(read(subject.review)).map(({ formula, prompt, steps, answer, pitfall,...item }) => ({
    ...item, formula:html(formula),prompt:html(prompt),steps:steps.map(step=>html(step)),answer:html(answer),pitfall:html(pitfall),
  })) : [];
  if (review.length) {
    const file=subject.id === config.defaultSubject ? 'review-types.js' : 'review-types-'+subject.id+'.js';
    const global=subject.id === config.defaultSubject ? 'studyReviewTypes' : 'studyReviewTypes_'+subject.id.replaceAll('-', '_');
    emit(file,global,review);
    files.add(file);
    names.reviewTypes={global};
  }
  if (subject.exams?.length) {
    const paperSuites = subject.exams.map(({id,title,course,groups,source,year,term,exam,grading})=>{
      const questions=[...read(source).matchAll(questionPattern)].map(([, id, topic, source, prompt, answer, explanation])=>({
        id,topic,source,prompt:html(prompt),answer:html(answer),explanation:html(explanation),
      }));
      if(questions.length !== groups.reduce((sum,[,count])=>sum+count,0) ||
          questions.some((question,i)=>question.id !== String(i+1))) throw new Error('Invalid suite ' + id);
      return {id,title,course,year,term,exam,questions,groups,...(grading ? {grading} : {})};
    });
    const file=subject.id === config.defaultSubject ? 'paper-suites.js' : 'paper-suites-'+subject.id+'.js';
    const global=subject.id === config.defaultSubject ? 'paperSuites' : 'paperSuites_'+subject.id.replaceAll('-', '_');
    emit(file,global,paperSuites);
    files.add(file);
    names.paperSuites={global};
  }
  const notesFile='notes-'+subject.id+'.js';
  const notesGlobal='studyNotes_'+subject.id.replaceAll('-', '_');
  const maxPartBytes = subject.notesPartBytes;
  if (maxPartBytes) {
    let part = [];
    let bytes = 0;
    const globals = [];
    const writePart = () => {
      if (!part.length) return;
      const number = globals.length + 1;
      const name = notesGlobal + '_' + number;
      const file = 'notes-' + subject.id + '-' + number + '.js';
      emit(file, name, part);
      files.add(file);
      globals.push(name);
      part = [];
      bytes = 0;
    };
    for (const entry of entries) {
      const size = Buffer.byteLength(JSON.stringify(entry), 'utf8') + 1;
      if (bytes + size > maxPartBytes) writePart();
      part.push(entry);
      bytes += size;
    }
    writePart();
    outputs.set(notesFile, 'globalThis.' + notesGlobal + ' = [' +
      globals.map(name => '...globalThis.' + name).join(', ') + '];\n' +
      globals.map(name => 'delete globalThis.' + name + ';').join('\n') + '\n');
  } else emit(notesFile, notesGlobal, entries);
  files.add(notesFile);
  subjectAssets[subject.id]=[...files];
  for(const asset of files)assets.add(asset);
  const archiveGuide = subject.archiveGuide ? JSON.parse(read(subject.archiveGuide)) : null;
  if (archiveGuide) {
    for (const [code, method] of Object.entries(archiveGuide.methods)) {
      if (!ids.has(method.topic)) throw new Error('Unknown topic for archive method ' + code);
    }
  }
  const archiveSolutions = subject.archiveSolutions ? [...read(subject.archiveSolutions).matchAll(/^## (\d+\/[^\n]+)\n\n([\s\S]+?)(?=\n\n## |$(?![\s\S]))/gm)] : [];
  registry.push({id:subject.id,name:subject.name,badge:subject.badge,summary:subject.summary,
    archiveMethods:archiveGuide ? Object.fromEntries(Object.entries(archiveGuide.methods).map(([code, method])=>
      [code, {...method, steps:html(method.steps), pitfall:html(method.pitfall)}])) : {},
    archiveSolutions:Object.fromEntries(archiveSolutions.map(([, id, solution])=>[id, html(solution.trim())])),
    indexes:subject.indexes ?? [],intro:subject.intro ?? [],chapterSummaries:subject.chapterSummaries ?? {},
    textbookOrder:!!subject.textbookOrder, textbook:subject.textbook ?? null,
    archive:!!subject.archive, mockFormat:subject.mockFormat ?? [], notes:{global:notesGlobal},...names});
  console.log(subject.name+': '+entries.length+' sections, '+entries.filter(e=>/^example-\d/.test(e.id)||e.example).length+
    ' worked examples, '+bank.length+' practice questions');
}
if (issues.size) throw new Error('KaTeX: ' + [...issues].join('\n'));
const customFacets = runRustJson('web/quiz-facets.rs', [...subjectIds], facetRows.join('\n'));
for (const subject of registry) subject.customFacets = customFacets[subject.id];
const renderSubject = subject=>'{' + Object.entries(subject).map(([key,value])=>
  JSON.stringify(key)+':'+(value?.global ? '(globalThis['+JSON.stringify(value.global)+'] ?? [])' : JSON.stringify(value))
).join(',')+'}';
const registration = '[' + registry.map(renderSubject).join(',')+']';
const overview=registry.map(subject=>{
  const {id,name,summary}=subject;
  outputs.set('subject-'+id+'.js','globalThis.loadedSubject['+JSON.stringify(id)+']='+renderSubject(subject)+';\n');
  return {id,name,summary,pending:true};
});
outputs.set('course-index.js','globalThis.defaultStudySubject='+JSON.stringify(config.defaultSubject)+';\n'+
  'globalThis.loadedSubject={};globalThis.studySubjects='+JSON.stringify(overview)+';\n');
outputs.set('subjects.js','globalThis.defaultStudySubject = '+JSON.stringify(config.defaultSubject)+';\n'+
  'globalThis.studySubjects = '+registration+';\n'+
  'globalThis.studyNotes = globalThis.studySubjects.find(subject => subject.id === globalThis.defaultStudySubject).notes;\n');
for (const [file, contents] of outputs) fs.writeFileSync(path.join(dist,file), contents);
const indexPath=path.join(dist,'index.html');
const index=fs.readFileSync(indexPath,'utf8');
const dataScripts='<!-- subject-data:start -->\n'+[...assets,'subjects.js'].map(file => {
  const generated = outputs.get(file);
  const revision = generated ? '?v=' + createHash('sha256').update(generated).digest('hex').slice(0, 12) : '';
  return '  <script defer src="' + file + revision + '"></script>';
}).join('\n')+'\n  <!-- subject-data:end -->';
if (!index.includes('<!-- subject-data:start -->')) throw new Error('Missing subject script markers');
fs.writeFileSync(indexPath,index.replace(/<!-- subject-data:start -->[\s\S]*?<!-- subject-data:end -->/,dataScripts));
