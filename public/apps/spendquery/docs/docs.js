{
if (window.matchMedia('(max-width: 1039px)').matches) { for (const d of document.querySelectorAll('.side details')) d.open = false; }
for (const b of document.querySelectorAll('button.copy')) {
  b.addEventListener('click', async () => {
    const t = b.closest('.code').querySelector('code').innerText;
    try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; }
    catch (e) { b.textContent = 'Select and copy'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 1600);
  });
}
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}
}

(() => {
  const figs = [...document.querySelectorAll('figure.dia')].filter((f) => f.querySelector('svg'));
  if (!figs.length) return;
  const dlg = document.createElement('dialog');
  dlg.className = 'viewer';
  dlg.setAttribute('aria-label', 'Diagram');
  dlg.innerHTML = '<div class="vbar"><span class="vtitle"></span>' +
    '<button type="button" class="vbtn" data-mode="fit">Fit to screen</button>' +
    '<button type="button" class="vbtn" data-mode="actual">Actual size</button>' +
    '<button type="button" class="vbtn" data-close>Close</button></div><div class="vbody"></div>';
  document.body.appendChild(dlg);
  const body = dlg.querySelector('.vbody');
  const title = dlg.querySelector('.vtitle');
  const modeBtns = [...dlg.querySelectorAll('[data-mode]')];
  let svg = null, mode = 'fit', opener = null;
  const layout = () => {
    if (!svg) return;
    const vb = svg.viewBox.baseVal;
    const fit = Math.min((body.clientWidth - 32) / vb.width, (body.clientHeight - 32) / vb.height);
    svg.style.width = (mode === 'fit' ? vb.width * fit : vb.width) + 'px';
    modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  };
  const setMode = (m) => { mode = m; layout(); body.scrollTo(0, 0); };
  const heading = (fig) => {
    let el = fig.previousElementSibling;
    while (el && !/^H[23]$/.test(el.tagName)) el = el.previousElementSibling;
    return (el && el.textContent) || document.querySelector('h1')?.textContent || 'Diagram';
  };
  const open = (fig, btn) => {
    opener = btn;
    svg = fig.querySelector('svg').cloneNode(true);
    svg.removeAttribute('style');
    body.replaceChildren(svg);
    title.textContent = heading(fig);
    dlg.showModal();
    setMode(body.clientWidth < svg.viewBox.baseVal.width * 0.7 ? 'actual' : 'fit');
  };
  modeBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { body.replaceChildren(); svg = null; opener?.focus(); });
  addEventListener('resize', layout);
  figs.forEach((fig) => {
    const tools = document.createElement('div');
    tools.className = 'dtools';
    tools.innerHTML = '<span class="dhint">Swipe sideways to see the whole diagram, or turn your phone sideways.</span>' +
      '<button type="button" class="vbtn">Enlarge</button>';
    const btn = tools.querySelector('button');
    btn.setAttribute('aria-label', 'Enlarge diagram: ' + heading(fig));
    btn.addEventListener('click', () => open(fig, btn));
    fig.before(tools);
    fig._tools = tools;
  });
  const markScroll = () => figs.forEach((f) => f._tools.classList.toggle('scrolls', f.scrollWidth > f.clientWidth + 4));
  markScroll();
  addEventListener('resize', markScroll);
})();
