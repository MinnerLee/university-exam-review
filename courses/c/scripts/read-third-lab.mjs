// The notes, printable solutions, exam and browser lab all use the same Markdown.
const metadata = {
  '6-1': ['recursion', 'basic'],
  '6-2': ['strings', 'intermediate'],
  '7-1': ['arrays', 'basic'],
  '7-2': ['algorithms', 'intermediate'],
  '7-3': ['algorithms', 'advanced']
};

export function labFields(source) {
  const fields = {};
  for (const [, name, body] of source.trim().split(/(?=^\*\*[^*\n]+\*\*)/m)
    .map(part => part.match(/^\*\*([^*\n]+)\*\*\s*([\s\S]*)$/)).filter(Boolean)) {
    if (fields[name]) throw Error('Duplicate lab field: ' + name);
    fields[name] = body.trim();
  }
  return fields;
}

export function labAlternative(fields) {
  const titles = Object.keys(fields).filter(name => name.startsWith('课件解法 · '));
  const title = titles[0];
  const match = fields[title]?.match(/^([\s\S]+?)\n\n```c\n([\s\S]+?)\n```$/);
  if (titles.length !== 1 || !match) throw Error('Expected one worked alternative with C code');
  return { title, explanation: match[1], code: match[2] };
}

export function readThirdLab(source) {
  const parts = source.replace(/\r\n/g, '\n').split(/^<a name="lab3-([\d-]+)"><\/a>\s*/m);
  const [, limits, stack] = parts.shift().match(/原评测限制为每题 (.+?)，编程题另有 (.+?)。/);
  const questions = [];
  for (let i = 0; i < parts.length; i += 2) {
    const no = parts[i];
    const [, number, title, body] = parts[i + 1].match(/^### (\d-\d) (.+)\n+([\s\S]+)/);
    if (!metadata[no] || no !== number) throw Error('Invalid machine exam number: ' + no);
    const [topic, difficulty] = metadata[no];
    const fields = labFields(body);
    function field(name) {
      if (!fields[name]) throw Error('Missing ' + name + ' for ' + no);
      return fields[name];
    }
    const plain = name => field(name).replace(/`([^`]+)`/g, '$1').replace(/\*\*/g, '');
    function block(name, language) {
      const lines = field(name).split('\n');
      if (lines.shift() !== '```' + language || lines.pop() !== '```' || !lines.length)
        throw Error('Invalid ' + name + ' block for ' + no);
      return lines.join('\n');
    }
    const fn = no.startsWith('6-');
    const id = 'lab3-' + no;
    const referenceCode = block('参考代码', 'c');
    const alternative = labAlternative(fields);
    alternative.explanation = alternative.explanation.replace(/`([^`]+)`/g, '$1');
    const paperQuestion = {
      input: plain('输入'), output: plain('输出'), limits: fn ? limits : limits + '、' + stack,
      samples: [[block('样例输入', 'text'), block('样例输出', 'text')]]
    };
    if (fn) {
      paperQuestion.signature = plain('函数接口');
      paperQuestion.judge = block('测试主程序', 'c');
      paperQuestion.instruction = plain('提交要求');
      if (!paperQuestion.judge.includes(paperQuestion.signature) ||
          [referenceCode, alternative.code].some(code =>
            !code.startsWith(paperQuestion.signature.slice(0, -1) + ' {') || /\bmain\s*\(/.test(code))) throw Error('Function signature mismatch: ' + id);
    }
    const answer = plain('答案');
    const solution = plain('分步解析') + '\n\n复杂度　' + plain('复杂度');
    const pitfall = plain('易错点');
    questions.push({
      id, noteAnchor: id, location: no, title, topic, difficulty, type: fn ? 'function' : 'coding',
      provenance: '北邮 scs · 机考题面整理', points: 100, prompt: plain('题意'), paperQuestion, referenceCode, alternative,
      guide: {hint: plain('思路提示'), step: plain('关键一步'), answer, solution, pitfall},
      reason: '答案　' + answer + '\n\n分步解析\n' + solution + '\n\n易错点　' + pitfall
    });
  }
  if (questions.length !== Object.keys(metadata).length) throw Error('Expected five questions in c-lab-3.md');
  return questions;
}
