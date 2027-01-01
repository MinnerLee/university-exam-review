# MinnerLee 的课程复习簿

数学分析、线性代数与 C 语言的复习网站。三科从同一首页进入，按课程查阅笔记、练题和复盘。

- [在线复习](https://minnerlee.github.io/university-exam-review/)
- [下载 v2.4.1 三科离线版](https://github.com/MinnerLee/university-exam-review/releases/download/v2.4.1/university-exam-review-v2.4.1.zip) · [版本说明](https://github.com/MinnerLee/university-exam-review/releases/tag/v2.4.1)
- [高数解题法 · 第 2–11 讲 35 组](https://minnerlee.github.io/university-exam-review/index.html#calculus/examples?source=methods) · [按讲次查考点](notes/calculus-methods-2026-map.md) · [分步解析](notes/calculus-methods-2026.md)
- 期末题单 · [数学分析 19 题](https://minnerlee.github.io/university-exam-review/index.html#calculus/examples?source=final) · [线性代数 58 题](https://minnerlee.github.io/university-exam-review/index.html#linalg/examples?source=final)
- [第三章习题 3.3（B）](https://minnerlee.github.io/university-exam-review/index.html#calculus/workbook-3-3-b-1) · [14 个常用页面的性能实测与复测方法](docs/v2.2-performance.md)
- [数学分析笔记](notes/calculus-exam-review-notes.md) · [第三章习题精讲](notes/chapter-3-exercises.md) · [曲率、一元积分与常微分方程例题](notes/calculus-lecture-examples.md) · [线性代数笔记](notes/linear-algebra-review.md)
- [C 语言学习笔记](courses/c/notes/c-study-notes.md) · [指针七讲与 19 道例题](https://minnerlee.github.io/university-exam-review/c/review.html#pointer-cases) · [二维数组实训](courses/c/notes/c-matrix-practice.md) · [原 C 语言站与往期版本](https://github.com/MinnerLee/c-review-notes/releases)
- C 语言选学 · [模块化与工程 12 题](https://minnerlee.github.io/university-exam-review/c/review.html#module-cases) · [文件 12 题](https://minnerlee.github.io/university-exam-review/c/review.html#file-cases) · [下载 13 个实训项目源码与样例](https://github.com/MinnerLee/university-exam-review/releases/download/v2.4.1/c-electives-v2.4.1.zip)
- [线代 100 道自编题配额与样题](docs/linalg/custom-quiz-report.md)
- [线性代数历年真题](exams/linalg/README.md) · [分步解析](exams/linalg/solutions.md)
- [构建、目录与新科目接入](web/README.md) · [三科网站优化方案与验收记录](docs/site-optimization-round2.md)

完整解压离线包后双击根目录的 `index.html`。下方的构建步骤仅供修改源码时使用。

C 语言[备考与练习](https://minnerlee.github.io/university-exam-review/c/index.html#home/revision-guide)按考前复习、题型与作业、历年试卷、上机考试分组。第二次和[第三次机考](courses/c/notes/c-lab-3.md)都能按原题顺序写代码、运行样例或整卷自测。[期末练习 01](courses/c/notes/c-final-practice-01.md) 收录全部 4 道函数题和 6 道编程题，支持网页作答与整卷自测。

三科导航中的[专项练习](web/learning/README.md)支持按章节、难度和复习状态选题，切换阅读与自测，并在当前浏览器保留草稿。检索和复习调度使用 Rust 编译的 WebAssembly。[C 语言编程实训](https://minnerlee.github.io/university-exam-review/learn.html#course=c&kind=lab) 支持在浏览器中编写、运行程序并检查公开样例，离线版也可用。

## 数学真题来源与授权范围

部分数学资料来自[fa_555 等编《大邮数学集》v1.5.0](https://github.com/ArtveFlinaInBupt/bump-archive/releases/tag/v1.5.0)。该书的 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 仅涵盖编者在排版设计、勘误、答案和汇编工作中的独创性内容。**原始试题不在授权范围内**，本站不依据该协议对原题、原题截图或文字转录进行再授权。

本站对部分页面做了裁切、分题、分类索引和网页排版。对已授权内容所作的改编沿用相同许可。独立编写的题解、自编题和其他来源的材料不自动适用该许可。使用原题须另行核实权利依据。即使编者日后取得原题授权，版权声明未明确扩大许可范围时，仍按上述范围处理。

## GitHub Pages 静态版

[专项练习](https://minnerlee.github.io/university-exam-review/learn.html)与笔记、例题库共用科目菜单和主题设置。网站无需注册或启动本地服务，进度只存当前浏览器。在「章节与进度」可导出或导入专项练习记录。切换网址或浏览器前请先导出。当前源码构建的版本还可勾选「同时导出未完成的作答」，备份专项草稿、代码和测试输入。默认只导出进度，随堂和整卷记录不在备份范围内。

GitHub Pages 使用 `gh-pages` 分支根目录，部署内容为 `web/site/` 的完整构建产物（包括 `.nojekyll`）。不发布数据库、服务端程序或本地配置。

## 构建三科离线版

在仓库根目录运行以下命令，然后双击 `web/site/index.html`。分享时打包整个 `web/site/`。

```sh
rustup target add wasm32-unknown-unknown
npm --prefix courses/c/scripts ci
node web/build-site.mjs
```

两种构建方式都需要 Cargo 和 `wasm32-unknown-unknown` 目标。使用仓库已生成的 C 语言题库、讲义和 Rust WebAssembly 时，可运行 `node web/build-site.mjs --reuse-c-assets`。修改 C 语言数据或 Rust 核心后，请用完整构建命令重新生成这些文件。
