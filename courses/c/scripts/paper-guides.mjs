import { examKnowledgeAnchors, examTopics, questions, sources } from './read-bank.mjs';

// Keep the reader independent from the full exam payload, including the solutions.
export function examTopicLinks(noteLinks) {
  return new Map(examTopics.map(([id, title]) => {
    const href = noteLinks[examKnowledgeAnchors[id]];
    if (!href) throw Error('Missing exam note for ' + id);
    return [id, { title, href }];
  }));
}

export function paperGuides(links, escape) {
  function topicLinks(rows) {
    const counts = new Map();
    for (const { topic } of rows) counts.set(topic, (counts.get(topic) ?? 0) + 1);
    return [...counts].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([topic, count]) => {
      const { title, href } = links.get(topic);
      return `<a href="${href}">${escape(title)} <span>${count} 题</span></a>`;
    }).join('');
  }

  function section(paper) {
    const rows = questions.filter(q => q.paper?.id === paper.id && !q.sourceMissing);
    const match = paper.title.match(/^(\d{2,4})[–-](\d{2,4})\s+上\s*·\s*(期中|期末)(.*)$/);
    if (!match || !rows.length) throw Error('Check paper guide for ' + paper.id);
    const [, start, end, stage, track] = match;
    const year = (start.length === 2 ? '20' + start : start) + '–' + end.slice(-2);
    const title = year + ' 上 · ' + stage + track;
    const source = paper.url ? '回忆卷' : paper.id === 'mid26' ? '试卷整理' : '试卷原题';
    const note = paper.id === 'mid26' ? '含第二次机考的 5 道题。' : paper.coverage;
    return {
      id: 'paper-' + paper.id, title, subsections: [],
      shortTitle: year + (track ? ' · ' + track.slice(1, -1) : ''),
      body: `<div class="paper-entry">
        <div class="paper-info">
          <div class="paper-meta"><span>${source}</span><strong>${rows.length} 题可作答</strong></div>
          <div class="paper-focus">相关考点${topicLinks(rows)}</div>
          ${note ? '<p>' + escape(note) + '</p>' : ''}
        </div>
        <div class="paper-actions">
          <a class="button primary" aria-label="${escape(title)}，选这套卷" href="exam.html?source=${encodeURIComponent(paper.id)}">选这套卷</a>
          ${paper.id === 'mid26' ? '<a href="#notes-autumn-2026/part-1">逐题复盘</a>' : ''}
        </div>
      </div>`
    };
  }

  return ['midterm', 'final'].map(stage => {
    const sections = sources.filter(p => p.stage === stage).map(section)
      .sort((a, b) => b.title.slice(0, 4).localeCompare(a.title.slice(0, 4)));
    return {
      id: 'papers-' + stage, title: stage === 'midterm' ? '期中试卷' : '期末试卷',
      summary: '共 ' + sections.length + ' 套，可整卷模拟或只选部分题目。题数仅统计可作答的题目。',
      paperCount: sections.length, sections
    };
  });
}
