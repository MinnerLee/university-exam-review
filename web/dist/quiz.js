function createReviewQuiz(subject, chapterByTopic) {
  const size = 10;
  const indexedRoutes = new Map(subject.papersIndex.flatMap(paper => paper.questions.map(question => [
    'archive-' + paper.id + '/' + question.label, 'paper/' + paper.id + '/' + question.id,
  ])));
  const archiveChoices = subject.archiveExamPapers.flatMap(paper =>
    paper.questions.filter(question => question.accepted).map(question => ({
      id: paper.id + ':' + question.id,
      topic: question.topic,
      title: question.label + ' · ' + paper.title,
      prompt: question.source,
      promptImage: question.promptImage,
      answerImage: question.answerImage,
      examLink: 'quiz-exam/' + paper.id,
      reviewRoute: paper.volume ? 'paper/' + paper.id + '/' + question.id : indexedRoutes.get(paper.id + '/' + question.label),
      options: question.options,
      answer: question.options.indexOf(question.accepted),
      feedback: '按原卷答案判分。',
    })));
  const customChoices = subject.customQuizBank.filter(item => item.kind === 'choice').map(item => ({
    ...item, answer: 0, custom: true, reviewRoute: item.id, feedback: '打开本题解析，核对解法和各选项。',
  }));
  const currentChoices = customChoices.filter(item => !item.legacy);
  const bank = [...subject.reviewQuestionBank, ...archiveChoices, ...currentChoices];
  const questions = new Map([...bank, ...customChoices.filter(item => item.legacy)].map(item => [item.id, item]));
  const concepts = new Map();
  for (const item of subject.reviewQuestionBank) {
    const group = concepts.get(item.title) ?? [];
    group.push(item);
    concepts.set(item.title, group);
  }
  const draftKey = subjectStorage.key(subject.id, 'quiz-draft');
  const recordPrefix = subjectStorage.key(subject.id, 'quiz-result:');
  const records = new Map();
  let storageAvailable = true;
  let round, snapshot=null, conflict=false;
  function validRound(saved){
    if(!saved||!Array.isArray(saved.items)||!saved.items.length||saved.items.length>size||
      !Number.isInteger(saved.index)||saved.index<0||saved.index>=saved.items.length||
      typeof saved.id!=='string'||!/^[\w-]+$/.test(saved.id)||typeof saved.complete!=='boolean')return false;
    if(saved.complete&&!records.has(saved.id))return false;
    return saved.items.every((item,index)=>{
      const n=questions.get(item?.questionId)?.options?.length;
      return n&&Array.isArray(item.order)&&item.order.length===n&&new Set(item.order).size===n&&
        item.order.every(i=>Number.isInteger(i)&&i>=0&&i<n)&&
        (item.choice===null?!saved.complete&&index>=saved.index:Number.isInteger(item.choice)&&item.choice>=0&&item.choice<n);
    });
  }
  function addRecord(raw){
    const record=subjectStorage.parse(raw);
    if(!record||typeof record.id!=='string'||!/^[\w-]+$/.test(record.id)||!Number.isFinite(record.time)||
      !Number.isInteger(record.total)||record.total<1||!Number.isInteger(record.correct)||
      record.correct<0||record.correct>record.total||!Array.isArray(record.missed)||
      !record.missed.every(item=>item&&typeof item.title==='string'))return;
    records.set(record.id,record);
  }
  // Check the persisted snapshot immediately before changing an attempt, even after bfcache restore.
  function writable(){
    try{conflict=localStorage.getItem(draftKey)!==snapshot;}catch{storageAvailable=false;}
    return !conflict;
  }

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(recordPrefix)) continue;
      addRecord(localStorage.getItem(key));
    }
    snapshot=localStorage.getItem(draftKey);
    const saved=subjectStorage.parse(snapshot);
    if(validRound(saved))round=saved;
  } catch {
    storageAvailable = false;
  }

  function save(key, value) {
    try {
      const raw=JSON.stringify(value);
      localStorage.setItem(key,raw);
      if(key===draftKey)snapshot=raw;
    } catch {
      storageAvailable = false;
    }
  }

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function candidates(source = 'mixed', level = 0, topic = '', priority = 'fresh', chapter = '') {
    const previous = new Set(round?.items.map(item => item.questionId));
    const attempts = history();
    const recent = new Set(attempts.slice(0, 5).flatMap(record => record.questionIds ?? []));
    for (const id of previous) recent.add(id);
    const missed = new Set(attempts.flatMap(record => (record.missed ?? []).map(item => item.questionId ?? item.reviewRoute)));
    const done = new Set(attempts.flatMap(record => record.questionIds ?? []));
    const exams = subjectStorage.read(subject.id, 'exam-practice')?.results ?? [];
    for (const result of Array.isArray(exams)?exams:[]) {
      if(!result)continue;
      for (const id of Array.isArray(result.questionIds)?result.questionIds:[]) done.add(id);
      for (const id of Array.isArray(result.missedQuestionIds)?result.missedQuestionIds:[]) missed.add(id);
    }
    for (const id of missed) done.add(id);
    const rank = item => (priority === 'missed' && missed.has(item.id) ? -2 : 0) + Number(recent.has(item.id));
    const matchesTopic = item => (!topic || item.topic === topic) && (!chapter || chapterByTopic.get(item.topic)?.id === chapter) &&
      (priority !== 'unseen' || !done.has(item.id));
    const custom = currentChoices.filter(item => matchesTopic(item) && (!level || item.level === level));
    const archive = archiveChoices.filter(matchesTopic);
    const practicePool = subject.reviewQuestionBank.filter(matchesTopic);
    const count = source === 'archive' ? archive.length : source === 'custom' ? custom.length : archive.length + custom.length + practicePool.length;
    return { archive, custom, practicePool, matchesTopic, rank, count };
  }

  function start(source = 'mixed', level = 0, topic = '', priority = 'fresh', chapter = '') {
    const { archive, custom, practicePool, matchesTopic, rank } = candidates(source, level, topic, priority, chapter);
    const pick = (pool, count) => shuffle(pool).sort((a, b) => rank(a) - rank(b)).slice(0, count);
    const selected = source === 'archive' ? pick(archive, size) :
      source === 'custom' ? pick(custom, size) :
      [...pick(archive, 3), ...pick(custom, 3)];
    const practice = shuffle([...concepts.values()].map(group => group.filter(matchesTopic)))
      .filter(group => group.length)
      .slice(0, source === 'mixed' ? size - selected.length : 0)
      .map(group => pick(group, 1)[0]);
    const mixed = [...selected, ...practice];
    const fallback = source === 'mixed' ? pick(
      [...archive, ...custom, ...practicePool].filter(item => !mixed.includes(item)),
      size - mixed.length,
    ) : [];
    if (!mixed.length||!writable()) return false;
    const items = shuffle([...mixed, ...fallback]).map(item => {
      const order = item.options.map((_, index) => index);
      // The letters are printed in the original image, so preserve their order.
      return { questionId: item.id, order: item.promptImage ? order : shuffle(order), choice: null };
    });
    round = { id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      source, level, topic, priority, chapter, index: 0, items, complete: false };
    save(draftKey, round);
    return true;
  }

  function answer(choice) {
    const entry = round?.items[round.index];
    if (!entry || round.complete || entry.choice !== null || !Number.isInteger(choice) || choice < 0 || choice >= entry.order.length) return;
    if(!writable())return;
    entry.choice = choice;
    save(draftKey, round);
  }

  function move(offset) {
    if (!round || round.complete) return;
    const next = round.index + offset;
    if (next < 0 || next >= round.items.length || (offset > 0 && round.items[round.index].choice === null)) return;
    if(!writable())return;
    round.index = next;
    save(draftKey, round);
  }

  function submit() {
    if (!round || round.complete || round.items.some(item => item.choice === null)) return;
    if(!writable())return;
    if (!records.has(round.id)) {
      const missed = round.items.flatMap((item, index) => {
        const question = questions.get(item.questionId);
        if (item.order[item.choice] === question.answer) return [];
        return [{
          number: index + 1, questionId: question.id, topic: question.topic, title: question.title, prompt: question.custom ? '' : question.prompt,
          chosen: question.custom ? item.order[item.choice] : question.options[item.order[item.choice]],
          correct: question.custom ? question.answer : question.options[question.answer],
          feedback: question.feedback, promptImage: question.promptImage,
          examLink: question.examLink, reviewRoute: question.reviewRoute,
        }];
      });
      const record = { id: round.id, time: Date.now(), total: round.items.length, correct: round.items.length - missed.length,
        questionIds: round.items.map(item => item.questionId), missed };
      record.breakdown = {};
      for (const item of round.items) {
        const question = questions.get(item.questionId);
        const key = question.custom ? 'L' + question.level : question.examLink ? 'archive' : 'practice';
        const bucket = record.breakdown[key] ??= { total: 0, correct: 0 };
        bucket.total++;
        if (item.order[item.choice] === question.answer) bucket.correct++;
      }
      records.set(record.id, record);
      save(recordPrefix + record.id, record);
    }
    round.complete = true;
    save(draftKey, round);
  }

  window.addEventListener('storage', event => {
    if(event.key===null){records.clear();return;}
    if(!event.key.startsWith(recordPrefix))return;
    if(!event.newValue)records.delete(event.key.slice(recordPrefix.length));
    else addRecord(event.newValue);
  });

  function history() {
    return Array.from(records.values()).sort((a, b) => b.time - a.time);
  }

  return {
    size, count: bank.length, start, answer, move, submit,
    availableCount(...filters) { return candidates(...filters).count; },
    customCount(level) { return subject.customFacets?.choiceLevels?.[level] ?? currentChoices.filter(item => !level || item.level === level).length; },
    topics: [...new Set(bank.map(item => item.topic))],
    hasArchive: archiveChoices.length > 0,
    hasPractice: subject.reviewQuestionBank.length > 0,
    hasCustom: currentChoices.length > 0,
    get round() { return round; },
    get conflict(){return conflict;},
    get storageAvailable() { return storageAvailable; },
    get history() { return history(); },
    question(id) { return questions.get(id); },
    record(id) { return records.get(id); },
  };
}
