# 数分复习簿

下载本仓库的 ZIP 后，解压并用浏览器打开 `web/dist/index.html`。公式、搜索、例题和自测均可离线使用。

复习进度保存在当前浏览器。修改根目录的笔记后，在 `web` 目录运行 `node build.mjs ../calculus-exam-review-notes.md` 重新生成网页内容。

## 历年真题

索引含 2020–2021 学年起 50 套试卷。网页可以选取对应版本的本地 PDF。题源为 [fa_555 等编，《大邮数学集》v1.5.0](https://github.com/ArtveFlinaInBupt/bump-archive/releases/tag/v1.5.0)。

在 web 目录安装 pypdf 后运行 python import-papers.py 原卷路径，即可重新生成试卷索引。

在「随堂测验 → 考试自测」可以离线按顺序作答。入口收录 2026 年秋季的三套期中卷，以及《大邮数学集》2025–2026 学年的 10 套卷。选择题自动判分，填空和解答题对照参考答案自评。2026 年春季高数 B 期中卷的原卷分值未知，自测每题计 1 分。作答和成绩保存在当前浏览器。

2025–2026 学年的题面、选项与参考答案随离线包提供。安装 `pypdfium2` 和 `Pillow` 后，从 `web` 目录运行 `python build-exam-archive.py 原卷路径` 可重新生成考试自测截图。

## 自编题

「例题库 → 自编题」收录 150 道题，可按难度、考点或题型查找。随堂小测可以选择真题、自编单选题或混合练习。考试自测可生成含选择、填空与解答的 20 题模拟卷。

编辑 `custom-quiz-questions.txt` 后，在 `web` 目录用安装了 SymPy 的 Python 执行 `python validate-custom-quiz.py`，再运行 `node build.mjs` 生成静态题库及公式。
