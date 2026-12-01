# MinnerLee的数学复习簿

双击 `web/dist/index.html` 即可离线复习。笔记、公式、题库、已打包的真题题面和答案随页面提供。进度与成绩由浏览器在当前站点或本地文件环境保存。

## 目录

```text
.
├── notes/                       各科 Markdown 笔记
│   ├── calculus-exam-review-notes.md
│   └── linear-algebra-review.md
├── exams/calculus/               数学分析和高数整卷 Markdown
├── docs/calculus/                数分自编题规划、样例和验算说明
├── docs/linalg/                  线代自编题配额、验算报告与样题
└── web/
    ├── subjects.json             科目、笔记、题库、卷源与计分配置
    ├── build.mjs                 构建入口与 Markdown、KaTeX 预渲染
    ├── quiz-bank.rs              数分小测生成器
    ├── linalg-quiz.rs            旧线代题的 Rust 生成器
    ├── linalg-questions.txt      线代自编题题源与逐题验算表达式
    ├── validate-linalg-quiz.py   线代自编题验算与 JSON 生成
    ├── validate-custom-quiz.py   数分自编题符号验算
    ├── vendor/                  构建时使用的 Marked 与 KaTeX
    └── dist/                    离线网页与静态资源
        ├── index.html
        ├── subjects.js
        ├── notes-calculus.js
        ├── notes-linalg.js
        ├── notes-linalg-*.js    线代笔记数据分片
        ├── custom-quiz-bank.js
        ├── custom-quiz-linalg.js
        └── exam-archive/
```

## 构建和校验

在仓库根目录运行。需要 Node.js、Rust 工具链。自编题验算另需 Python 和 SymPy。

```sh
python web/validate-custom-quiz.py
python web/validate-linalg-quiz.py
node web/build.mjs
```

线代验算脚本从题源生成 `web/linalg-custom-quiz-data.json`。构建加载这份 JSON 并预渲染公式，同时通过 `rustc` 编译旧线代题库，供已有草稿和旧链接引用。修改旧数分小测源码时，可单独重建旧题库。

```sh
rustc --edition=2021 web/quiz-bank.rs -o quiz-bank
./quiz-bank web/dist/quiz-bank.js
```

Windows 编译时可指定 `-o quiz-bank.exe`，再运行 `.\quiz-bank.exe web/dist/quiz-bank.js`。

## 路由和学习记录

- `#home` 显示各科进度和上次学习位置。`#calculus/topics` 和 `#linalg/topics` 等链接直达对应科目。旧版无前缀链接仍进入数学分析。
- `minner-math-review:<科目>:<键>` 隔离笔记进度、单选草稿与历史、整卷草稿与成绩。旧数分键在同一浏览器和同一站点首次访问时按键复制，已有新键优先。迁移保留旧键作为备份。线上和本地文件之间的记录仍由浏览器分开管理。
- 深浅色主题继续采用原 `calculus-review-theme` 键，跨科目共用。

## 新科目接入

1. 将 Markdown 放进 `notes/`。每个可跳转条目前独占一行写 `<a id="topic-id"></a>`，标题依次用二级章、三级节、四级考点。有独立代表例题时，先设置 `worked-examples`，再用 `example-01` 等稳定题号。也可采用线代的 `exampleMode: "worked-blocks"`，把正文里的【题目】和【逐步解答】抽进例题库。
2. 在 `web/subjects.json` 添加唯一的 `id`、`name`、`badge`、`summary` 和 `notes`。按需设置 `indexes`、`chapterSummaries` 和题库。自编题对象包含 `id`、`topic`、`level`、`kind`、`title`、`prompt`、`answer`、`solution`、`options`。单选的正确项在第一位，作答时会重新排序。可配置带题量的 `custom.source` JSON 或 `custom.rust` 标准输出，格式参见线代生成器与数分题库。
3. 有整卷时，把 Markdown 放进 `exams/<科目>/`，为每个条目配置 `id`、`title`、`course`、`year`、`term`、`exam`、`groups`、`source`，及可选的 `grading.choice`、`grading.points`、`grading.multiple`。题面格式可参考数分整卷。原卷 PDF 索引与截图用 `assets` 和 `globals.papersIndex`、`globals.archiveExamPapers` 注册。现有内置 PDF 阅读器适配《大邮数学集》v1.5.0，新增不同 PDF 时需接入相应页数与来源校验。
4. 执行构建。构建生成各科 JS 和 `subjects.js`，同时更新离线入口的脚本清单。脚本用 `globalThis.studySubjects` 提供科目数据，`globalThis.studyNotes` 仍指向数分笔记。缺少题库或试卷时，相应页面显示空状态。

## 真题资源

数学分析索引收录 50 套历年卷与 3 套 2026 秋季期中卷。其中 2025–2026 学年 10 套可在考试自测中直接读取题面和参考答案。春季高数 B 的原卷分值未知，自测按每题 1 分。题源为 [fa_555 等编，《大邮数学集》v1.5.0](https://github.com/ArtveFlinaInBupt/bump-archive/releases/tag/v1.5.0)。

在 `web/` 中安装 `pypdf` 后运行 `python import-papers.py 原卷路径` 重建索引。需要重新打包用于整卷自测的截图时，安装 `pypdfium2` 和 `Pillow` 后运行 `python build-exam-archive.py 原卷路径`。

线性代数笔记按《线性代数与几何（第 2 版）》的九章顺序编排。例题库可按教材章节和题源查找。收录《大邮数学集》卷 98–118 的 21 套期末卷，共 348 道原卷条目。线代小测可抽原卷单选或自编单选，整卷自测支持全部 21 套。题面与参考答案均有离线截图。

「考点题型复习」把讲解卡与笔记例题放在同一个目录。数分沿用 Markdown 的题型分组，线代按教材章节分组。线代「考试自测」支持按题源、章节和各题型题量随机组卷，也可以跨原卷手选题目。自组卷继续沿用考试自测的草稿、答案核对与成绩记录。

重建线代真题时，在仓库根目录运行 `python web/build-linalg-archive.py 大邮数学集-1.5.0.pdf`，需要 `pypdf`、`pypdfium2` 与 `Pillow`。脚本从 PDF 按原题号裁图并生成 Markdown 卷册。维护题型和解题提示时编辑 `exams/linalg/topics.json`，维护逐题解析时编辑 `exams/linalg/solutions.md`。最后运行 `node web/build.mjs` 生成网站数据。

## 线代自编题

100 道题覆盖教材 40 个小节，包括 37 道选择、20 道填空、30 道计算和 13 道证明。例题库可按小节、难度与题型查看题解。随堂小测抽单选，考试自测可选择线代自编题，按题型和数量组卷。填空、计算和证明在交卷后对照解析自行核对。线代成绩和错题保存在当前浏览器。参阅[分布统计、验算报告与六道样题](../docs/linalg/custom-quiz-report.md)。
