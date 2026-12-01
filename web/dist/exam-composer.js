function createExamComposer(subject, chapterByTopic, performance) {
  const kinds = { choice: '选择题', fill: '填空题', written: '解答题', proof: '证明题' };
  const archived = subject.archiveExamPapers.filter(paper => paper.volume);
  const pool = [
    ...archived.flatMap(paper => paper.questions.map(question => ({
      ...question, id: paper.id + ':' + question.id, volume: paper.volume,
      originalRoute: 'paper/' + paper.id + '/' + question.id,
      title: '卷 ' + paper.volume + ' · ' + question.label + ' · ' + (subject.archiveMethods[question.method]?.title ?? ''),
    }))),
    ...subject.customQuizBank.map(question => ({ ...question, origin: '自编题', points: 5 })),
  ];
  const byId = new Map(pool.map(item => [item.id, item]));
  const chapters = [...new Set(chapterByTopic.values())];
  const newFilters = source => ({ source, chapter: '', topic: '', kind: '', query: '', level: '', priority: '' });
  const manualFilters = newFilters('');
  const randomFilters = newFilters('');
  const customFilters = newFilters('custom');
  const selected = new Set();
  const batch = 25;
  let limit = batch;

  function matching(filters) {
    const words = filters.query.trim().split(/\s+/).map(normalize).filter(Boolean);
    const { done } = performance();
    return pool.filter(item => !item.legacy && (!filters.source || filters.source === (item.origin ? 'custom' : 'archive')) &&
      (!filters.chapter || chapterByTopic.get(item.topic)?.id === filters.chapter) &&
      (!filters.topic || item.topic === filters.topic) &&
      (!filters.level || !item.origin || String(item.level) === filters.level) &&
      (filters.priority !== 'unseen' || !done.has(item.id)) &&
      (!filters.kind || item.kind === filters.kind) &&
      words.every(word => normalize(item.title + ' ' + item.text + ' ' + (chapterByTopic.get(item.topic)?.title ?? '')).includes(word)));
  }

  function options(values, current) {
    return values.map(([id, label]) => `<option value="${safe(id)}"${id === current ? ' selected' : ''}>${safe(label)}</option>`).join('');
  }

  function choices() {
    return Object.entries(kinds).filter(([kind]) => pool.some(item => item.kind === kind));
  }

  function topics(chapter) {
    const ids = new Set(pool.filter(item => !item.legacy && (!chapter || chapterByTopic.get(item.topic)?.id === chapter))
      .map(item => item.topic));
    return [['','全部考点'], ...subject.notes.filter(note => ids.has(note.id)).map(note => [note.id, topicLabel(note.title)])];
  }

  function filtersFor(form) {
    return form.dataset.manual === 'true' ? manualFilters : form.dataset.custom === 'true' ? customFilters : randomFilters;
  }

  function view(manual, custom) {
    const filters = manual ? manualFilters : custom ? customFilters : randomFilters;
    const title = manual ? '自己组卷' : custom ? '自编题随机练' : '随机抽题';
    return heading(title, manual ? '勾选试卷里的题目，选好后开始答题。' : '选择题源和章节，再设置各种题型的数量。',
      '<p class="breadcrumb"><a href="#quiz">随堂测验</a> / <a href="#quiz-exam">考试自测</a></p>') +
      `<form id="exam-compose" class="article" data-manual="${manual}" data-custom="${custom}">
        <div class="quiz-settings compose-filters">
          <label>题源<select data-compose-filter="source">${options([['','全部题源'],['archive','历年真题'],['custom','自编题']], filters.source)}</select></label>
          <label>教材章节<select data-compose-filter="chapter">${options([['','全部章节'],...chapters.map(chapter => [chapter.id, chapter.title])], filters.chapter)}</select></label>
          <label>考点<select data-compose-filter="topic">${options(topics(filters.chapter), filters.topic)}</select></label>
          <label>自编题难度<select data-compose-filter="level"${filters.source==='archive'?' disabled':''}>${options([['','全部难度'],['1','L1'],['2','L2'],['3','L3']], filters.level)}</select></label>
          <label>做题记录<select data-compose-filter="priority">${options([['','全部题目'],['unseen','仅抽未做题'],['missed','错题优先']], filters.priority)}</select></label>
          ${manual ? `<label>题型<select data-compose-filter="kind">${options([['','全部题型'],...choices()], filters.kind)}</select></label>
          <label>搜索题目<input type="search" data-compose-filter="query" value="${safe(filters.query)}" placeholder="例如「卷 99」或「正定」"></label>` : ''}
        </div>
        ${manual ? '' :
          `<div class="actions quiz-settings">${choices().map(([kind, label]) => `<label>${label}
            <input type="number" data-compose-count="${kind}" min="0" max="50" step="1" value="${(custom ? {choice:4,fill:2,written:2,proof:2} : {choice:8,fill:6,written:6})[kind] ?? 0}">
            <small data-compose-available="${kind}"></small></label>`).join('')}</div>`}
        <div class="actions compose-actions"><button type="submit" class="button primary">${manual ? '开始组卷作答' : '抽题并开始作答'}</button>
        ${manual ? '<button class="button" type="button" data-compose-clear>清空已选</button>' : ''}
        <span id="compose-status" role="status"></span></div>
        ${manual ? '<div id="compose-results" class="compose-results"></div><button class="button" type="button" data-compose-more>查看更多题目</button>' : ''}
      </form>`;
  }

  function update(form) {
    const manual = form.dataset.manual === 'true';
    const filters = filtersFor(form);
    const items = matching(filters);
    const { missed } = performance();
    if (!manual) {
      for (const label of form.querySelectorAll('[data-compose-available]')) {
        label.textContent = `可抽 ${items.filter(item => item.kind === label.dataset.composeAvailable).length} 道`;
      }
      return;
    }
    if (filters.priority === 'missed') items.sort((left, right) => Number(missed.has(right.id))-Number(missed.has(left.id)));
    form.querySelector('#compose-results').innerHTML = items.length ? items.slice(0, limit).map(item => `
      <div class="compose-result">
        <label><input type="checkbox" data-compose-pick="${safe(item.id)}"${selected.has(item.id) ? ' checked' : ''}>
        <span>${safe(item.title)}<small>${kinds[item.kind] ?? '解答题'} · ${safe(item.difficulty ?? item.origin ?? '历年真题')} · ${item.points} 分</small></span></label>
        <a href="${hrefFor(item.originalRoute ?? item.id)}" target="_blank" rel="noopener">查看题目</a>
      </div>`).join('') :
      '<p>没有找到符合筛选条件的题目。</p>';
    form.querySelector('[data-compose-more]').hidden = limit >= items.length;
    form.querySelector('#compose-status').textContent = `已选 ${selected.size} 道 · 当前筛选 ${items.length} 道`;
  }

  function random(pool, count) {
    const result = [...pool];
    for (let index = 0; index < count; index++) {
      const swap = index + Math.floor(Math.random() * (result.length - index));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result.slice(0, count);
  }

  function bind(main, isActive, start) {
    main.addEventListener('input', event => {
      if (!isActive()) return;
      const input = event.target;
      const form = input.closest('#exam-compose');
      if (!form) return;
      const { composeFilter, composePick } = input.dataset;
      if (composeFilter) {
        const filters = filtersFor(form);
        filters[composeFilter] = input.value;
        if (composeFilter === 'chapter') {
          filters.topic = '';
          form.querySelector('[data-compose-filter="topic"]').innerHTML = options(topics(filters.chapter), '');
        }
        if (composeFilter === 'source') form.querySelector('[data-compose-filter="level"]').disabled = input.value === 'archive';
        limit = batch;
        update(form);
      }
      if (composePick) {
        if (input.checked) selected.add(composePick);
        else selected.delete(composePick);
        form.querySelector('#compose-status').textContent = `已选 ${selected.size} 道 · 当前筛选 ${matching(manualFilters).length} 道`;
      }
    });
    main.addEventListener('click', event => {
      if (!isActive()) return;
      const control = event.target.closest('[data-compose-more], [data-compose-clear]');
      const form = control?.closest('#exam-compose');
      if (!form) return;
      if (control.hasAttribute('data-compose-more')) limit += batch;
      else selected.clear();
      update(form);
    });
    main.addEventListener('submit', event => {
      if (!isActive() || event.target.id !== 'exam-compose') return;
      event.preventDefault();
      const form = event.target;
      const status = form.querySelector('#compose-status');
      const manual = form.dataset.manual === 'true';
      let ids = [...selected];
      if (!manual) {
        const filters = filtersFor(form);
        const items = matching(filters);
        const { missed } = performance();
        ids = [];
        for (const input of form.querySelectorAll('[data-compose-count]')) {
          const kind = input.dataset.composeCount;
          const count = Math.max(0, Number(input.value));
          const candidates = items.filter(item => item.kind === kind);
          if (count > candidates.length) {
            status.textContent = `${kinds[kind]}只有 ${candidates.length} 道可抽，请调低题量或放宽范围。`;
            return;
          }
          const shuffled = random(candidates, candidates.length);
          if (filters.priority === 'missed') shuffled.sort((left,right) => Number(missed.has(right.id))-Number(missed.has(left.id)));
          ids.push(...shuffled.slice(0,count).map(item => item.id));
        }
      }
      if (!ids.length || ids.length > 50) {
        status.textContent = '每套请选 1–50 道题。';
        return;
      }
      if (start(ids, manual ? '自选试卷' : '随机组卷')) selected.clear();
    });
  }

  function open(manual, custom) {
    limit = batch;
    return view(manual, custom);
  }
  return { available: archived.length > 0, open, update, bind, select: ids => ids.map(id => byId.get(id)) };
}
