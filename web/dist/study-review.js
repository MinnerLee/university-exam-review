const studyReview = (() => {
  const modes = { explain: '讲解', practice: '只做题', formulas: '公式速查' };
  const types = globalThis.studyReviewTypes;
  const questions = new Map(globalThis.papersIndex.flatMap(paper =>
    paper.questions.map(question => [paper.id + '/' + question.id, { paper, question }])));
  let mode = 'explain';

  function mastered() {
    return new Set(Array.isArray(state.mastered) ? state.mastered : []);
  }

  function card(item, marked) {
    const { paper, question } = questions.get(item.question);
    const [src, width, height] = question.preview;
    const source = `卷 ${paper.id} · ${question.label} · PDF 第 ${question.page} 页`;
    return `<section class="flow-card" id="flow-${item.id}" aria-labelledby="flow-title-${item.id}">
      <header class="flow-card-header">
        <div><p class="flow-source">${safe(source)}</p><h2 id="flow-title-${item.id}">${safe(item.title)}</h2></div>
        <label class="flow-mastery"><input type="checkbox" data-flow-mastery="${item.id}" ${marked ? 'checked' : ''}> 已掌握</label>
      </header>
      <div class="flow-formula flow-formula-only"><p>${safe(item.cue)}</p>${item.formula}</div>
      <div class="flow-spread flow-question">
        <figure class="flow-figure">
          <button type="button" data-flow-image="${item.id}" aria-label="放大原题：${safe(item.title)}"><img src="${safe(src)}" width="${width}" height="${height}" loading="lazy" alt="${safe(item.title + '原题')}"></button>
          <figcaption>原题截图 · ${safe(source)}</figcaption>
        </figure>
        <div class="flow-text">
          <div class="flow-prompt">${item.prompt}</div>
          <div class="flow-explanation">
            <p class="flow-cue">${safe(item.cue)}</p>
            <h3>解题步骤</h3>
            <ol class="flow-steps">${item.steps.map(step => `<li>${step}</li>`).join('')}</ol>
            <div class="flow-answer"><strong>答案</strong>${item.answer}</div>
            <div class="flow-pitfall"><strong>易错点</strong>${item.pitfall}</div>
            <a class="flow-note-link" href="#${item.topic}">回看相关考点</a>
          </div>
        </div>
      </div>
    </section>`;
  }

  function view(active) {
    const checked = mastered();
    const count = types.filter(item => checked.has(item.id)).length;
    return `<div class="flow-review" data-flow-mode="${mode}">
      <header class="flow-cover">
        <div><p class="breadcrumb"><a href="#home">复习首页</a></p><h1>题型复习</h1><p>从原题认出考法，再把关键一步做出来。</p></div>
        <div class="flow-progress"><span data-flow-count aria-live="polite">已掌握 ${count} / ${types.length}</span><progress data-flow-progress max="${types.length}" value="${count}" aria-label="题型掌握进度"></progress></div>
      </header>
      <div class="flow-toolbar">
        <div class="flow-modes" role="group" aria-label="复习模式">${Object.entries(modes).map(([key, title]) =>
          `<button type="button" class="button" aria-pressed="${mode === key}" data-flow-mode-button="${key}">${title}</button>`).join('')}</div>
        <button class="button" type="button" data-flow-print>打印讲义</button>
      </div>
      <div class="flow-layout">
        <nav class="flow-index" aria-label="题型目录">
          <details open><summary>题型目录</summary><ol>${types.map(item => `<li><a href="#study-review/${item.id}" ${active === item.id ? 'aria-current="location"' : ''}>${safe(item.title)}</a><span data-flow-marker="${item.id}" ${checked.has(item.id) ? '' : 'hidden'}>已掌握</span></li>`).join('')}</ol></details>
        </nav>
        <div class="flow-cards">${types.map(item => card(item, checked.has(item.id))).join('')}</div>
      </div>
      <dialog class="flow-image-dialog" aria-labelledby="flow-image-title">
        <div class="flow-dialog-head"><h2 id="flow-image-title">原题截图</h2><button type="button" class="button" data-flow-close autofocus>返回讲义</button></div>
        <div class="flow-large-image"></div>
      </dialog>
    </div>`;
  }

  function bind(main) {
    main.addEventListener('click', event => {
      const control = event.target.closest('[data-flow-mode-button], [data-flow-image], [data-flow-close], [data-flow-print]');
      if (!control) return;
      if (control.hasAttribute('data-flow-print')) { window.print(); return; }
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
      const id = event.target.dataset.flowMastery;
      if (!id) return;
      const checked = mastered();
      if (event.target.checked) checked.add(id);
      else checked.delete(id);
      state.mastered = [...checked];
      persist();
      const count = types.filter(item => checked.has(item.id)).length;
      main.querySelector('[data-flow-count]').textContent = `已掌握 ${count} / ${types.length}`;
      main.querySelector('[data-flow-progress]').value = count;
      main.querySelector(`[data-flow-marker="${id}"]`).hidden = !event.target.checked;
    });
  }

  function search(query) {
    if (!query) return [];
    const tokens = query.split(/\s+/).map(normalize);
    return types.filter(item => tokens.every(token => normalize(item.title + ' ' + item.cue).includes(token)))
      .map(item => ({ id: 'study-review/' + item.id, title: item.title, text: item.cue }));
  }

  return { view, bind, search };
})();
