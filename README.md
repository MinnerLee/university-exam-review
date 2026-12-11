# MinnerLee 的课程复习簿

数学分析、线性代数与 C 语言的复习网站。三科从同一首页进入，按课程查阅笔记、练题和复盘。

- [在线复习](https://minnerlee.github.io/university-exam-review/)
- [下载三科离线版](https://github.com/MinnerLee/university-exam-review/releases/latest)
- [数学分析笔记](notes/calculus-exam-review-notes.md) · [线性代数笔记](notes/linear-algebra-review.md)
- [C 语言学习笔记](courses/c/notes/c-study-notes.md) · [二维数组实训](courses/c/notes/c-matrix-practice.md) · [原 C 语言站与往期版本](https://github.com/MinnerLee/c-review-notes/releases)
- [工科数学分析第三章习题精讲（27 个作答项）](notes/chapter-3-exercises.md)
- [线代 100 道自编题配额与样题](docs/linalg/custom-quiz-report.md)
- [线性代数历年真题](exams/linalg/README.md) · [分步解析](exams/linalg/solutions.md)
- [构建、目录与新科目接入](web/README.md)

## 构建三科离线版

在仓库根目录运行以下命令，然后双击 `web/site/index.html`。分享时打包整个 `web/site/`。

```sh
rustup target add wasm32-unknown-unknown
npm --prefix courses/c/scripts ci
node web/build-site.mjs
```

使用仓库已生成的 C 语言题库、讲义和 Rust WebAssembly 时，可运行 `node web/build-site.mjs --reuse-c-assets`。修改 C 语言数据或 Rust 核心后，请用完整构建命令重新生成这些文件。
