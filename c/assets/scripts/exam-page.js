'use strict';

select('exam-intro').textContent = '可以选一套试卷限时作答，也可以按考点和题型抽题。答题记录保存在当前浏览器。';
mountTheme();
mountQuiz();
document.getElementById('exam-quiz').addEventListener('click', async event => {
  const button = event.target.closest('.copy-code');
  if (!button) return;
  const code = button.closest('.code-block').querySelector('code').textContent;
  try {
    await navigator.clipboard.writeText(code);
    button.textContent = '已复制';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(button.closest('.code-block').querySelector('code'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = '代码已选中';
  }
  setTimeout(() => { button.textContent = '复制'; }, 1600);
});
