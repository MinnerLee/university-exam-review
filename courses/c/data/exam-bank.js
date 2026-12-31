'use strict';

const examQuestionTypes = {
  choice: '单选题', judge: '判断题', blank: '填空题', 'code-blank': '程序填空',
  short: '简答题', design: '算法设计', function: '函数题', coding: '编程题'
};

const examPaperSources = [
  ['mid26', autumn2026Paper.sourceTitle, 'midterm'],
  ['pdf09', '2009–10 上 · 期中', 'midterm'],
  ['pdf23', '2023–24 上 · 期中', 'midterm'],
  ['pdf22en', '2022–23 上 · 期末（英文卷）', 'final'],
  ['pdf22net', '2022–23 上 · 期末（网安）', 'final'],
  ['byr24mid', '24–25 上 · 期中（网安）', 'midterm', '24-25-1-计算导论与程序设计-期中'],
  ['byr25mid', '25–26 上 · 期中', 'midterm', '25-26-1-计算导论与程序设计-期中'],
  ['byr24final', '24–25 上 · 期末', 'final', '24-25-1-计算导论与程序设计-期末'],
  ['byr24net', '24–25 上 · 期末（网安）', 'final', '24-25-1-计算导论与程序设计-期末（网络空间安全学院）'],
  ['byr25com', '25–26 上 · 期末（信通机考）', 'final', '25-26-1-计算导论与程序设计-期末（信息与通信工程学院）', '信通机考', '来源收录 5 道编程题，未标明原卷分值。'],
  ['byr25cs', '25–26 上 · 期末（计算机／网安／未来）', 'final', '25-26-1-计算导论与程序设计-期末（计算机学院-网络空间安全学院-未来学院）', '计算机／网安／未来', '来源缺编程第 3 题（7-3）。已收录题目沿用公开卷面分值。'],
  ['byr25ee', '25–26 上 · 期末（电子／集成电路）', 'final', '25-26-1-计算导论与程序设计-期末', '电子／集成电路', '来源缺解答第 2 题，未标明原卷分值。'],
  ['matrix-practice', '二维数组与动态字符串实训', 'practice']
].map(([id, title, stage, slug, collectionLabel, coverage]) => ({
  id, title, stage, collectionLabel, coverage, url: slug ? 'https://wiki.byrdocs.org/exam/' + encodeURIComponent(slug) + '/' : ''
})).concat(machineExams);

const topicTitle = (topic) => examTopics.find(([id]) => id === topic)[1];

const paperDiagrams = {
  'pdf22en-h': 'gcd(48, 18)\n└─ gcd(18, 12)\n   └─ gcd(12, 6)\n      └─ gcd(6, 0) → 6\n各层将 6 返回给上一层',
  'pdf22net-a6': 'f(4)\n└─ f(3)\n   └─ f(2)\n      └─ f(1)\n         └─ f(0) → 0\n回退后依次得到 1、3、6、10',
  'pdf22net-d2': 'findMin([4, 2, 7], 0)\n└─ findMin(…, 1)\n   └─ findMin(…, 2) → 7\n回退时依次输出后缀最小值 7、2、2',
  'byr25mid-b3': 'main\n└─ A\n   ├─ B\n   │  └─ C\n   └─ D\n返回 C → B → D → A'
};

function loadExamPaper(paperId, rows) {
  const paper = examPaperSources.find(({ id }) => id === paperId);
  return rows.map(([id, location, type, topic, prompt, answer, explanation, correct, details]) => ({
    id: paperId + '-' + id, location, type, topic, prompt, paper, stage: paper.stage,
    provenance: paper.url ? '回忆卷题意' : '试卷原题',
    choices: type === 'judge' ? ['正确', '错误'] : type === 'choice' || type === 'blank' ? answer : undefined,
    correct: type === 'judge' ? Number(!answer) : correct,
    reason: ['judge', 'choice', 'blank'].includes(type) ? explanation : answer,
    referenceCode: (paperId.startsWith('pdf') ? pdfExamPrograms : webExamPrograms)[paperId + '-' + id],
    diagram: paperDiagrams[paperId + '-' + id],
    ...details
  }));
}

function buildExamBank() {
  const writtenTopics = ['strings', 'memory', 'language', 'memory', 'algorithms', 'arrays'];
  const reviewTopics = ['algorithms', 'computer', 'computer', 'computer', 'language', 'algorithms', 'language', 'language', 'strings', 'memory'];
  const codingTopics = {
    triad: 'algorithms', 'factor-digits': 'algorithms', 'extract-average': 'arrays',
    'compact-string': 'strings', blocks: 'arrays', 'order-discount': 'language',
    'invert-case': 'strings', 'prime-pairs': 'algorithms', ranking: 'arrays', 'closest-ceiling': 'arrays'
  };
  const written = (id, topic, question, answer, diagram, source) => ({
    id, topic, prompt: question, reason: Array.isArray(answer) ? answer.join('\n') : answer,
    diagram, source, type: 'short', stage: source && source !== 'mid' ? 'final' : 'midterm'
  });
  const types = { '函数题': 'function', '算法设计': 'design', '编程题': 'coding' };
  const autumnPaper = examPaperSources.find(({ id }) => id === 'mid26');
  const matrixPractice = examPaperSources.find(({ id }) => id === 'matrix-practice');
  const finalPractice = examPaperSources.find(({ id }) => id === 'final01');
  const thirdLab = examPaperSources.find(({ id }) => id === 'lab3');
  return [
    ...autumn2026Paper.sections.flatMap(({ title, questions }) => questions.map(question => ({
      id: 'mid26-' + question.id, location: question.id, paper: autumnPaper,
      title: question.title, topic: question.topic, choices: question.choices, correct: question.correct, manual: question.manual,
      stage: autumnPaper.stage, type: question.choices ? 'choice' : types[title] || (question.tasks ? 'design' : 'short'),
      prompt: question.stem, reason: question.answer, referenceCode: question.code,
      provenance: '试卷整理', paperQuestion: question
    }))),
    ...pdfExamQuestions,
    ...webExamQuestions,
    ...matrixQuestions.map(question => ({ ...question, paper: matrixPractice, stage: matrixPractice.stage })),
    ...finalPracticeQuestions.map(question => ({ ...question, paper: finalPractice, stage: finalPractice.stage })),
    ...thirdLabQuestions.map(question => ({ ...question, paper: thirdLab, stage: thirdLab.stage })),
    ...examQuestions,
    {"id": "finite-search", "title": "穷举的充分条件", "type": "choice", "stage": "final", "topic": "algorithms", "prompt": "按以下约定判断有几项错误。① 经典五部件为输入、输出、内存、外存和 CPU。② 结构化程序宜减少循环的额外出口。③ 每个函数应承担尽可能多的职责。④ 候选有限、能逐个枚举且能在有限步内判定每个候选是否合格时，可用穷举判断是否有解。", "choices": ["1", "2", "3", "4"], "correct": 1, "reason": "① 把存储器拆开并把控制器、运算器合为 CPU，不符合经典五部件划分。③ 违背单一职责。② 是设计建议，④ 保证枚举和判定均能终止。因此恰有两项错误。", "provenance": "同型改编"},
    {"id": "array-conversion", "title": "数组何时不转换", "type": "choice", "stage": "final", "topic": "memory", "prompt": "在定义 int a[4] = {0}; 的同一作用域中，哪一项的表达式类型是 int (*)[4]？", "choices": ["a + 0", "&a[0]", "&a", "sizeof a"], "correct": 2, "reason": "一元 & 的操作数 a 保留数组类型，取地址得到指向整个数组的指针。a + 0 和 &a[0] 都是 int *。sizeof a 也保留数组对象来计算大小，但结果类型是 size_t。", "provenance": "本站自编"},
    {"id": "parameter-row", "title": "数组形参保留了哪一维", "type": "choice", "stage": "final", "topic": "memory", "prompt": "调用 void f(int a[3][4]) 时传入 int m[3][4]。在 f 内，sizeof a 和 sizeof *a 分别等于什么？", "choices": ["sizeof m 和 sizeof(int *)", "sizeof(int (*)[4]) 和 4 * sizeof(int)", "3 * sizeof(int *) 和 sizeof(int)", "sizeof(int **) 和 sizeof(int *)"], "correct": 1, "reason": "形参最外层的数组声明调整为 int (*a)[4]。a 是指针，*a 是一整行。在 sizeof 内这一行不转换为指针，故第二个大小为四个 int。不能由形参反推出行数。", "provenance": "本站自编"},
    {"id": "one-past", "title": "尾后指针的边界", "type": "choice", "stage": "final", "topic": "memory", "prompt": "int a[4] = {1,2,3,4}; int *end = a + 4; 下列哪个表达式有定义且结果为 4？", "choices": ["*end", "*(end + 1 - 2)", "end[0]", "end[-1]"], "correct": 3, "reason": "end 可以形成和参与合法的回退运算。end[-1] 等于 *(end-1)，读到 a[3]。直接解引用尾后指针是未定义行为。end + 1 这一步本身已越过合法范围，随后减 2 也不能补救。", "provenance": "本站自编"},
    {"id": "prefix-balance", "title": "先比较还是先累加", "type": "choice", "stage": "final", "topic": "arrays", "prompt": "中心下标两侧的和相等，均不计当前位置，空侧之和为零。下标从 0 开始。数组 [5, -2, 2] 和 [2, -2, 5] 的首个中心下标依次是什么？", "choices": ["0 和 2", "2 和 0", "1 和 1", "两者都不存在"], "correct": 0, "reason": "两组总和均为 5。先算 right = total - left - a[i]。第一组在下标 0 时两侧均为 0。第二组前两次的左右和为 (0,3)、(2,5)，到下标 2 才是 (0,0)。比较后再累加当前项，避免重复扣除。", "provenance": "本站自编"},
    ...courseShortAnswers.map(([topic, question, points, diagram], index) =>
      written('course-short-' + index, topic, question, points, diagram)),
    ...extraShortAnswers.map(([source, question, points, diagram], index) =>
      written('extra-short-' + index, writtenTopics[index], question, points, diagram, source)),
    ...shortAnswers.map(([question, answer], index) =>
      written('review-short-' + index, reviewTopics[index], question, answer)),
    ...codingExercises.map((exercise) => ({
      id: 'exercise-' + exercise.id, title: exercise.title, prompt: exercise.prompt,
      type: types[exercise.type], stage: exercise.source === 'mid' ? 'midterm' : 'final',
      topic: codingTopics[exercise.id], source: exercise.source, exercise
    }))
  ];
}
