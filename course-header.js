// Loaded before styles on every course page to avoid a light flash on navigation.
(() => {
  const root = document.documentElement;
  root.dataset.courseHeader = '';
  const key = 'calculus-review-theme';
  const legacy = 'c-review-notes.theme.v1';
  const system = matchMedia('(prefers-color-scheme: dark)');
  let fallback;
  function draw() {
    let mode = fallback;
    try { mode ??= localStorage.getItem(key) || localStorage.getItem(legacy); } catch {}
    const dark = mode === 'dark' || (mode !== 'light' && system.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    button.title = dark ? '切换到浅色主题' : '切换到深色主题';
    button.setAttribute('aria-label', button.title);
    button.querySelector('.theme-icon').innerHTML = dark
      ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/></svg>';
  }
  draw();
  system.addEventListener('change', draw);
  window.addEventListener('pageshow', draw);
  window.addEventListener('storage', e => {
    if (!e.key || e.key === key || e.key === legacy) { fallback = null; draw(); }
  });
  document.addEventListener('DOMContentLoaded', () => {
    draw();
    document.getElementById('theme-toggle').addEventListener('click', () => {
      fallback = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, fallback); fallback = null; } catch {}
      draw();
    });
    const menu = document.querySelector('.subject-picker');
    document.addEventListener('click', e => {
      if (!menu.contains(e.target) || e.target.closest('.course-options a')) menu.open = false;
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  });
})();

// Scale reading content only. Navigation and KaTeX's relative script sizes stay intact.
(() => {
  const key='minner:reading-size:v1', steps=[90,100,110,120,130];
  let value,temporary;
  function apply(){
    let n=temporary;
    try{n??=Number(localStorage.getItem(key));}catch{}
    n=steps.includes(n)?n:100;
    if(value===n)return;
    value=n;
    document.documentElement.style.setProperty('--reading-scale',String(n/100));
    document.querySelectorAll('.reading-size').forEach(update);
    window.dispatchEvent(new Event('reading-size-change'));
  }
  function update(group){
    const [less,reset,more]=group.children;
    less.disabled=value===steps[0];
    more.disabled=value===steps.at(-1);
    reset.textContent=value+'%';
    reset.setAttribute('aria-label','当前字号 '+value+'%，恢复默认字号');
  }
  globalThis.makeReadingSize=()=>{
    const group=document.createElement('div');
    group.className='reading-size';
    group.setAttribute('role','group');
    group.setAttribute('aria-label','正文字号');
    group.innerHTML='<button type="button" title="缩小字号" aria-label="缩小字号">A−</button><button type="button" title="恢复默认字号"></button><button type="button" title="放大字号" aria-label="放大字号">A+</button>';
    update(group);
    group.onclick=e=>{
      const i=Array.from(group.children).indexOf(e.target);
      if(i<0)return;
      temporary=i===1?100:steps[steps.indexOf(value)+i-1];
      try{localStorage.setItem(key,String(temporary));temporary=null;}catch{}
      apply();
      if(e.target.disabled)group.children[1].focus({preventScroll:true});
    };
    return group;
  };
  window.addEventListener('storage',e=>{if(!e.key||e.key===key){temporary=null;apply();}});
  window.addEventListener('pageshow',apply);
  apply();
})();
