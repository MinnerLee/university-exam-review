// Both builds read the same source data. The notes only ship a per-paper summary.
import { readFile } from 'node:fs/promises';
import { createContext, runInContext } from 'node:vm';
import { readThirdLab, readFinalPractice } from './read-third-lab.mjs';

const root = new URL('../', import.meta.url);
const scripts = [
  ...['content', 'exam-practice', 'exam-content', 'paper-2026-data'].map(name => 'docs/data/' + name),
  ...['exam-pdf-programs', 'exam-web-programs', 'exam-bank', 'exam-pdf-questions', 'exam-web-questions']
    .map(name => 'data/' + name)
];
const context = createContext({});
const [matrixNotes, studyNotes] = await Promise.all(['c-matrix-practice', 'c-study-notes'].map(async name =>
  (await readFile(new URL('notes/' + name + '.md', root), 'utf8')).replace(/\r\n/g, '\n')));
const codeFrom = section => section.match(/^```c\n([\s\S]+?)\n```$/m)?.[1];
const dynamicStringsCode = codeFrom(studyNotes.split('<a name="pta-dynamic-strings"></a>')[1] ?? '');
const matrixQuestions = [...matrixNotes.matchAll(/^### (7-\d+) (.+)\n([\s\S]*?)(?=^### |(?![\s\S]))/gm)].map(([, number, title, section]) => {
  const read = label => section.match(new RegExp('^- \\*\\*' + label + '\\*\\* (.+)$', 'm'))?.[1].replaceAll('`', '');
  const [prompt, method, example, checks] = ['题意', '解法', '手算', '检查'].map(read);
  const referenceCode = number === '7-15' ? dynamicStringsCode : codeFrom(section);
  if (!prompt || !method || !example || !checks || !referenceCode) throw new Error('Incomplete matrix practice: ' + number);
  const topic = number === '7-14' ? 'strings' : number === '7-15' ? 'memory' : 'arrays';
  const difficulty = Number(number.slice(2)) <= 16 && number !== '7-15' ? 'basic' :
    ['7-20', '7-23', '7-25'].includes(number) ? 'advanced' : 'intermediate';
  return { id: 'matrix-' + number, location: number, title, topic, difficulty, type: 'coding',
    provenance: '课程实训题意', prompt, reason: [method, example, checks].join('\n\n'), referenceCode, noteAnchor: 'matrix-' + number };
});
if (matrixQuestions.length !== 13 || matrixQuestions.some(({location}, index) => location !== '7-' + (13 + index))) {
  throw new Error('Expected matrix practice exercises 7-13 through 7-25.');
}
context.matrixQuestions = matrixQuestions;
context.thirdLabQuestions = readThirdLab(await readFile(new URL('notes/c-lab-3.md', root), 'utf8'));
context.finalPracticeQuestions = readFinalPractice(await readFile(new URL('notes/c-final-practice-01.md', root), 'utf8'));
for (const script of scripts) {
  const file = script + '.js';
  runInContext(await readFile(new URL(file, root), 'utf8'), context, { filename: file });
}
export const { questions, sources, types, examTopics, examKnowledgeAnchors } = runInContext(
  '({ questions: buildExamBank(), sources: examPaperSources, types: examQuestionTypes, examTopics, examKnowledgeAnchors })', context);
