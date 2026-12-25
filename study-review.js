function createStudyReview(subject, examples, byId, chapterByTopic, loadAll) {
  const modes = { explain: '讲解', practice: '只做题', formulas: '公式速查' };
  const notesExamples = examples.filter(item => !item.difficulty);
  const curated = subject.reviewTypes.filter(item => !examples.some(entry => entry.id === item.id));
  const selection = subject.flowSelection ?? byId.get('example-topics')?.text ?? '';
  const indexedTopics = [...selection.matchAll(/^\*\*([^\n]+)\*\*\n+([\s\S]*?)(?=^\*\*|(?![\s\S]))/gm)]
    .flatMap(([, title, links]) => [...links.matchAll(/#(example-\d+)/g)].map(([, id]) => [id, title]));
  const groupByExample = new Map(indexedTopics);
  const groupByTopic = new Map();
  const sections = new Map();
  const types = [...curated, ...notesExamples.map(entry => {
    const topic = entry.topic ?? subject.topicHints?.[entry.id] ?? [...entry.solution.matchAll(/href="#([\w-]+)"/g)].map(match => match[1])
      .find(id => byId.has(id) && !id.startsWith('example-'));
    const chapter = chapterByTopic.get(topic)?.title;
    const group = subject.textbook ? chapter ?? '专题例题' : groupByExample.get(entry.id) ?? chapter ?? '课程导读';
    if (topic && !groupByTopic.has(topic)) groupByTopic.set(topic, group);
    // The directory keeps stable entry objects. A group can arrive after this index was made.
    return { ...entry, topic, group, get prompt(){return entry.html;},
      get answer(){return entry.answer;}, get solution(){return entry.solution;},
      source: entry.source ?? (entry.practiceExample ? '原创变式' : '笔记例题') };
  })];
  const groupOrder = subject.textbook
    ? [...new Set(chapterByTopic.values())].map(chapter => chapter.title)
    : groupByExample.values();
  for (const title of groupOrder) sections.set(title, []);
  for (const item of types) {
    const topicTitle = chapterByTopic.get(item.topic)?.title;
    const title = item.group ?? (subject.textbook ? topicTitle : groupByExample.get(item.relatedExample)) ??
      groupByTopic.get(item.topic) ?? topicTitle ?? '专题例题';
    if (!sections.has(title)) sections.set(title, []);
    sections.get(title).push(item);
  }
  for (const [title, items] of sections) if (!items.length) sections.delete(title);
  const questions = new Map(subject.papersIndex.flatMap(paper =>
    paper.questions.map(question => [paper.id + '/' + question.id, { paper, question }])));
  let mode = 'explain';
  let selectedGroup = sections.keys().next().value;
  let indexScroll = 0;
  let indexOpen = !matchMedia('(max-width: 940px)').matches;
  const groupOf = new Map([...sections].flatMap(([title, items])=>items.map(item=>[item.id,title])));
  function pieces(all, active) {
    const rows=all ? notesExamples : sections.get(groupOf.get(active) ?? selectedGroup) ?? [];
    return new Set(rows.map(row=>row.piece).filter(Number.isInteger));
  }

  function noteExplanation(item) {
    const template = document.createElement('template');
    template.innerHTML = item.solution;
    const first = template.content.firstElementChild;
    const label = first?.querySelector('strong');
    let cue;
    if (first?.nextElementSibling && label && /破题思路|审题与切入点|切入点|思路/.test(label.textContent)) {
      label.remove();
      cue = first.innerHTML.trim().replace(/^[：:\s]+/, '');
      first.remove();
    }
    return { cue, solution: template.innerHTML };
  }

  function mastered() {
    return new Set(Array.isArray(state.mastered) ? state.mastered : []);
  }

  function card(item, marked) {
    const entry = questions.get(item.question);
    const [src, width, height] = entry?.question.preview ?? [];
    const {paper,question} = entry ?? {};
    const source = entry ? `卷 ${paper.id} · ${question.label} · PDF 第 ${question.page} 页` : item.source;
    const note = item.solution ? noteExplanation(item) : null;
    const topicLink = item.topic ? `<a class="flow-note-link" href="#${item.topic}">回看考点笔记</a>` : '';
    const cue = note ? note.cue : safe(item.cue);
    const title = topicLabel(item.title);
    const answer = item.answer ? `<div class="flow-answer"><strong>答案</strong>${item.answer}</div>` : '';
    return `<section class="flow-card" id="flow-${item.id}" aria-labelledby="flow-title-${item.id}">
      <header class="flow-card-header">
        <div><p class="flow-source">${safe(source)}</p><h2 id="flow-title-${item.id}">${safe(title)}</h2></div>
        <label class="flow-mastery"><input type="checkbox" data-flow-mastery="${item.id}" ${marked ? 'checked' : ''}> 已掌握</label>
      </header>
      <div class="flow-formula flow-formula-only">${cue ? `<p>${cue}</p>` : ''}${item.formula ?? topicLink}</div>
      <div class="flow-spread flow-question${src ? '' : ' no-source-image'}">
        ${src ? `<figure class="flow-figure">
          <button type="button" data-flow-image="${item.id}" aria-label="放大原题：${safe(item.title)}"><img src="${safe(src)}" width="${width}" height="${height}" loading="lazy" alt="${safe(item.title + '原题')}"></button>
          <figcaption>原题截图 · ${safe(source)}</figcaption>
        </figure>` : ''}
        <div class="flow-text">
          <div class="flow-prompt">${item.prompt}</div>
          <button class="button flow-reveal" aria-expanded="false" aria-controls="explain-${item.id}" type="button" data-flow-reveal>查看答案与解析</button>
          <div class="flow-explanation" id="explain-${item.id}">
            ${cue ? `<p class="flow-cue">${cue}</p>` : ''}
            ${note ? answer : ''}
            <h3>${note && answer ? '解析' : '解题步骤'}</h3>
            ${note ? `<div class="flow-note-steps">${note.solution}</div>` : `<ol class="flow-steps">${item.steps.map(step => `<li>${step}</li>`).join('')}</ol>`}
            ${note ? '' : answer}
            ${item.pitfall ? `<div class="flow-pitfall"><strong>易错点</strong>${item.pitfall}</div>` : ''}
            ${topicLink}
          </div>
        </div>
      </div>
    </section>`;
  }

  function view(active) {
    if (!types.length) return heading('考点题型复习') + '<p>这门课暂未收录题型讲解。</p>';
    const checked = mastered();
    selectedGroup = groupOf.get(active) ?? selectedGroup;
    const items = sections.get(selectedGroup);
    const count = types.filter(item => checked.has(item.id)).length;
    return `<div class="flow-review" data-flow-mode="${mode}">
      <header class="flow-cover">
        <div><p class="breadcrumb"><a href="#examples">例题库</a></p><h1>考点题型复习</h1><p>${sections.size} 组考点 · ${types.length} 道例题</p></div>
        <div class="flow-progress"><span data-flow-count aria-live="polite">已掌握 ${count} / ${types.length}</span><progress data-flow-progress max="${types.length}" value="${count}" aria-label="题型掌握进度"></progress></div>
      </header>
      <div class="flow-toolbar">
        <label class="flow-group-picker">考点分组<select data-flow-group>${[...sections].map(([title, groupItems]) => `<option value="${safe(groupItems[0].id)}"${title === selectedGroup ? ' selected' : ''}>${safe(title)}（${groupItems.length} 题）</option>`).join('')}</select></label>
        <div class="flow-modes" role="group" aria-label="复习模式">${Object.entries(modes).map(([key, title]) =>
          `<button type="button" class="button" aria-pressed="${mode === key}" data-flow-mode-button="${key}">${title}</button>`).join('')}</div>
        <button class="button flow-print" type="button" data-flow-print>打印讲义</button>
      </div>
      <div class="flow-layout">
        <nav class="flow-index" aria-label="题型目录">
          <details ${indexOpen ? 'open' : ''}><summary>本组题目 <span>${items.length} 题</span></summary>
          <div class="flow-index-scroll" tabindex="0" role="region" aria-label="滚动查看本组题目">
            <ol>${items.map(item => `<li><a href="#study-review/${item.id}" ${(active ?? items[0].id) === item.id ? 'aria-current="location"' : ''}>${safe(topicLabel(item.title))}</a><span data-flow-marker="${item.id}" ${checked.has(item.id) ? '' : 'hidden'}>已掌握</span></li>`).join('')}</ol>
          </div></details>
        </nav>
        <div class="flow-cards"><div class="flow-group"><h2>${safe(selectedGroup)}</h2>${items.map(item => card(item, checked.has(item.id))).join('')}</div>
          ${[...sections.keys()].indexOf(selectedGroup) + 1 < sections.size ? `<a class="button flow-next" href="#study-review/${[...sections.values()][[...sections.keys()].indexOf(selectedGroup) + 1][0].id}">下一组考点 →</a>` : ''}
        </div>
      </div>
      <dialog class="flow-image-dialog" aria-labelledby="flow-image-title">
        <div class="flow-dialog-head"><h2 id="flow-image-title">原题截图</h2><button type="button" class="button" data-flow-close autofocus>返回讲义</button></div>
        <div class="flow-large-image"></div>
      </dialog>
    </div>`;
  }

  function position(id) {
    const index = document.querySelector('.flow-index-scroll');
    if (!index) return;
    index.scrollTop = indexScroll;
    const selected = index.querySelector('[aria-current]');
    if (selected && index.clientHeight) {
      const bounds = index.getBoundingClientRect();
      const link = selected.getBoundingClientRect();
      if (link.top < bounds.top || link.bottom > bounds.bottom) index.scrollTop += link.top - bounds.top;
    }
    if (id) document.getElementById('flow-' + id)?.scrollIntoView();
  }

  function bind(main, isActive) {
    window.addEventListener('beforeprint', () => {
      const sheet = main.querySelector('.flow-review');
      if (!isActive() || !sheet || sheet.querySelector('.flow-print-all')) return;
      const print = document.createElement('div');
      print.className = 'flow-print-all';
      const checked = mastered();
      // The browser menu can fire beforeprint without waiting for async work.
      const groups = notesExamples.every(e=>e.html) ? [...sections] : [[selectedGroup,sections.get(selectedGroup)]];
      print.innerHTML = groups.map(([title,items]) => `<h2>${safe(title)}</h2>${items.map(item => card(item, checked.has(item.id))).join('')}`).join('');
      for (const node of print.querySelectorAll('[id]')) node.removeAttribute('id');
      for (const image of print.querySelectorAll('img')) image.loading = 'eager';
      sheet.append(print);
    });
    window.addEventListener('afterprint', () => {
      if (isActive()) main.querySelector('.flow-print-all')?.remove();
    });
    main.addEventListener('scroll', event => {
      if (isActive() && event.target.matches?.('.flow-index-scroll')) indexScroll = event.target.scrollTop;
    }, true);
    main.addEventListener('toggle', event => {
      if (isActive() && event.target.matches?.('.flow-index > details')) indexOpen = event.target.open;
    }, true);
    window.addEventListener('keydown', event => {
      if (!isActive() || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'p') return;
      const button=main.querySelector('[data-flow-print]');
      if(button && loadAll){event.preventDefault();button.click();}
    });
    main.addEventListener('click', async event => {
      if (!isActive()) return;
      const reveal = event.target.closest('[data-flow-reveal]');
      if (reveal) {
        const opened = reveal.getAttribute('aria-expanded') === 'true';
        reveal.setAttribute('aria-expanded', String(!opened));
        reveal.textContent = opened ? '查看答案与解析' : '收起答案与解析';
        return;
      }
      if (event.target.closest('.flow-index a') && matchMedia('(max-width: 940px)').matches) {
        indexOpen = false;
        main.querySelector('.flow-index details').open = false;
      }
      const currentLink = event.target.closest('.flow-index a[aria-current]');
      if (currentLink?.hash === location.hash) {
        event.preventDefault();
        position(location.hash.split('/').at(-1));
        return;
      }
      const control = event.target.closest('[data-flow-mode-button], [data-flow-image], [data-flow-close], [data-flow-print]');
      if (!control) return;
      if (control.hasAttribute('data-flow-print')) {
        control.disabled=true;
        control.textContent='正在准备完整讲义…';
        try{
          await loadAll?.();
          control.textContent='打印讲义';
          if(control.isConnected && isActive())window.print();
        }catch{control.textContent='准备失败，重试打印';}
        finally{control.disabled=false;}
        return;
      }
      if (control.dataset.flowModeButton) {
        mode = control.dataset.flowModeButton;
        control.closest('.flow-review').dataset.flowMode = mode;
        for (const button of main.querySelectorAll('[data-flow-mode-button]')) {
          button.setAttribute('aria-pressed', String(button === control));
        }
        return;
      }
      const dialog = main.querySelector('.flow-image-dialog');
      if (control.hasAttribute('data-flow-close')) { dialog.close(); return; }
      const image = control.querySelector('img').cloneNode();
      image.removeAttribute('loading');
      dialog.querySelector('.flow-large-image').replaceChildren(image);
      dialog.showModal();
    });
    main.addEventListener('change', event => {
      if (!isActive()) return;
      if (event.target.hasAttribute('data-flow-group')) {
        indexScroll = 0;
        location.hash = hrefFor('study-review/' + event.target.value);
        return;
      }
      const id = event.target.dataset.flowMastery;
      if (!id) return;
      persist('mastered',id,event.target.checked);
      const checked = mastered();
      const count = types.filter(item => checked.has(item.id)).length;
      main.querySelector('[data-flow-count]').textContent = `已掌握 ${count} / ${types.length}`;
      main.querySelector('[data-flow-progress]').value = count;
      main.querySelector(`[data-flow-marker="${id}"]`).hidden = !event.target.checked;
    });
  }

  function search(query) {
    if (!query) return [];
    const tokens = query.split(/\s+/).map(normalize);
    return curated.filter(item => tokens.every(token => normalize(item.title + ' ' + item.cue).includes(token)))
      .map(item => ({ id: 'study-review/' + item.id, title: item.title, text: item.cue }));
  }

  return { view, position, bind, search, pieces, count: types.length };
}
