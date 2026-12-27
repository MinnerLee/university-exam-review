// The Markdown edition keeps its printable question and answer tables. Join them
// by number on the site and keep the four existing subsection destinations.
const topics = {
  '期中单选自测': ['computer', 'computer', 'language', 'computer', 'strings', 'strings',
    'language', 'language', 'language', 'algorithms', 'memory', 'memory'],
  '期中简答自测': ['algorithms', 'computer', 'computer', 'computer', 'language',
    'algorithms', 'language', 'language', 'strings', 'memory'],
  '课程综合自测': ['memory', 'memory', 'memory', 'arrays', 'arrays', 'language',
    'arrays', 'algorithms', 'algorithms']
};

export function reviewChecks(markdown, source, sections, topicLinks) {
  const tables = new Map();
  let heading, rows, cells;
  const tokens = markdown.parse(source, {});
  for (const [i, token] of tokens.entries()) {
    if (token.type === 'heading_open') heading = tokens[i + 1].content;
    if (token.type === 'tbody_open') {
      rows = [];
      tables.set(heading, rows);
    }
    if (token.type === 'tbody_close') rows = null;
    if (!rows) continue;
    if (token.type === 'tr_open') {
      cells = [];
      rows.push(cells);
    }
    if (token.type === 'inline') cells.push(token.content);
  }
  const anchors = new Map(sections.map(s => [s.title, s.id]));
  const key = '单选答案与推导';
  const answers = new Map(tables.get(key).map(([no, letter, proof]) => [no, {letter, proof}]));
  const inline = text => markdown.renderInline(text);
  let html = '<p>选好答案或写下思路，再逐题核对。需要重温概念时，展开答案即可回到相关考点。</p>';
  html += '<nav class="revision-route" aria-label="笔试题型">' + Object.keys(topics).map(title =>
    `<a href="#notes-exam/${anchors.get(title)}">${title}</a>`).join('') + '</nav>';
  for (const [title, topicIds] of Object.entries(topics)) {
    const rows = tables.get(title);
    const choice = title === '期中单选自测';
    if (!anchors.has(title) || rows?.length !== topicIds.length || (choice && rows.length !== answers.size))
      throw Error('Update topic links for ' + title);
    html += `<h3 id="${anchors.get(title)}">${title} · ${rows.length} 题</h3>`;
    html += choice ? `<div id="${anchors.get(key)}">` : '<div>';
    for (const [i, row] of rows.entries()) {
      const [no, prompt, content] = row.length === 2 ? [String(i + 1), ...row] : row;
      const topic = topicLinks.get(topicIds[i]);
      if (no !== String(i + 1) || !topic?.href) throw Error('Check question ' + title + ' ' + no);
      let solution = inline(content);
      html += `<fieldset class="prep-item"><legend><b>${no}.</b> ${inline(prompt)}</legend>`;
      if (choice) {
        const answer = answers.get(no);
        const options = content.split(/　(?=[ABCD]\. )/);
        if (!answer || !/^[A-D]$/.test(answer.letter) || options.length !== 4 ||
            options.some((s, j) => !s.startsWith('ABCD'[j] + '. ')))
          throw Error('Invalid options or answer for ' + no);
        html += '<div class="prep-options">' + options.map(s =>
          `<label><input type="radio" name="prep-${no}" value="${s[0]}"><span>${inline(s)}</span></label>`).join('') + '</div>';
        solution = `<strong>选 ${answer.letter}。</strong> ${inline(answer.proof)}`;
      }
      html += `<details><summary>${choice ? '核对答案与推导' : '查看作答要点'}</summary>
        <p>${solution}</p><a href="${topic.href}">回看考点 · ${topic.title}</a></details></fieldset>`;
    }
    html += '</div>';
  }
  return html;
}
