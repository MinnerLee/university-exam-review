const subjectStorage = (() => {
  const key = (subject, name) => 'minner-math-review:' + subject + ':' + name;
  function parse(value) {
    try { return JSON.parse(value); } catch { return null; }
  }
  function read(subject, name) {
    try { return parse(localStorage.getItem(key(subject, name))); } catch { return null; }
  }

  const prefix = 'calculus-review-quiz-result:';
  const fixed = new Map([
    ['calculus-review-v1', 'progress'],
    ['calculus-review-quiz-draft', 'quiz-draft'],
    ['calculus-review-exam-practice-v1', 'exam-practice'],
  ]);
  try {
    const keys = Array.from({length: localStorage.length}, (_, i) => localStorage.key(i));
    for (const old of keys) {
      const name = fixed.get(old) ?? (old?.startsWith(prefix) ? 'quiz-result:' + old.slice(prefix.length) : null);
      if (!name) continue;
      const target = key(globalThis.defaultStudySubject, name);
      const value = localStorage.getItem(old);
      if (localStorage.getItem(target) === null && parse(value) !== null) localStorage.setItem(target, value);
    }
  } catch {
    // Restricted or full storage must not block access to the site.
  }
  return { key, parse, read };
})();

