/* 项目内容页 — 用 ?m=<id> 切换模块
   新增模块只要在 work-data.js 里加一条，页面不用改。 */

(function () {
  'use strict';

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const id = params.get('m');
  const main = $('#main');

  /* 主题跟主页共用 */
  const PREF_KEY = 'cet6.prefs.v1';
  function applyTheme() {
    let theme = 'auto';
    try { theme = (JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {}).theme || 'auto'; } catch (e) { /* ignore */ }
    const dark = theme === 'dark' || (theme === 'auto' && window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }

  /* 页面在 /work/ 下，素材放在站点根目录的 media/，统一补一层 ../ */
  function asset(src) {
    return /^(https?:|data:|\.\.\/|\/)/.test(src) ? src : '../' + src;
  }

  function sizeText(n) {
    if (!n) return '';
    return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.round(n / 1024) + ' KB';
  }

  function renderIndex() {
    const cards = Object.keys(WORK).map((k) => {
      const m = WORK[k];
      const n = (m.pages || m.entries || m.items || []).length;
      return '<a class="card" href="?m=' + esc(k) + '">' +
        '<div class="card-top"><h2>' + esc(m.title) + '</h2>' +
        '<span class="tag ' + (n ? '' : 'soon') + '">' + esc(m.tag) + '</span></div>' +
        '<p>' + esc(m.lead) + '</p>' +
        '<div class="foot">' + (n ? n + (m.entries ? ' 篇随笔' : ' 项') : '整理中') + '</div></a>';
    }).join('');
    document.title = '项目 · LGH';
    main.innerHTML =
      '<div class="head"><p class="eyebrow">WORK</p><h1>项目</h1>' +
      '<p class="sub">论文、作品、实验与随笔。</p></div>' +
      '<div class="grid">' + cards + '</div>' +
      '<p class="back"><a href="../">← 回到城市</a></p>';
  }

  function renderModule(key) {
    const m = WORK[key];
    if (!m) { renderIndex(); return; }
    document.title = m.title + ' · LGH';

    document.body.dataset.project = key;
    if (m.pages || m.entries) {
      document.querySelector('.top-in > a:last-child').href = '../?area=east';
      document.querySelector('.top-in > a:last-child').textContent = '← 回到东岸';
    }
    const items = m.items || [];
    const images = items.filter((i) => i.type === 'image');
    const videos = items.filter((i) => i.type === 'video');
    const figures = items.filter((i) => i.type === 'figure');
    const files = items.filter((i) => i.type === 'file' || i.type === 'link');

    const figureBlock = figures.length
      ? '<section class="block"><h2>图</h2>' + figures.map((it) =>
          '<figure class="fig"><img src="' + esc(asset(it.src)) + '" alt="' + esc(it.title || '') + '" loading="lazy">' +
          '<figcaption><b>' + esc(it.title || '') + '</b>' +
          (it.note ? '<span>' + esc(it.note) + '</span>' : '') + '</figcaption></figure>').join('') + '</section>'
      : '';

    const gallery = images.length
      ? '<section id="photos" class="block"><h2>照片</h2><div class="gallery">' + images.map((it, i) =>
          '<button class="shot" data-i="' + i + '" type="button">' +
          '<img src="' + esc(asset(it.src)) + '" alt="' + esc(it.title || '') + '" loading="lazy">' +
          (it.note ? '<span>' + esc(it.note) + '</span>' : '') + '</button>').join('') + '</div></section>'
      : '';

    const videoBlock = videos.length
      ? '<section id="videos" class="block"><h2>视频</h2><div class="videos">' + videos.map((it) =>
          '<figure><video controls preload="none" playsinline src="' + esc(asset(it.src)) + '"' +
          (it.poster ? ' poster="' + esc(asset(it.poster)) + '"' : '') + '></video>' +
          '<figcaption>' + esc(it.title) +
          (it.note ? '<em>' + esc(it.note) + '</em>' : '') + '</figcaption></figure>').join('') + '</div></section>'
      : '';

    const fileBlock = files.length
      ? '<section id="files" class="block"><h2>文件</h2><ul class="files">' + files.map((it) =>
          '<li><a href="' + esc(it.href || asset(it.src)) + '" target="_blank" rel="noopener">' +
          '<span class="fbody"><span class="fname">' + esc(it.title) + '</span>' +
          (it.desc ? '<span class="fdesc">' + esc(it.desc) + '</span>' : '') + '</span>' +
          '<span class="fmeta">' + esc(it.note || 'PDF') + (it.size ? ' · ' + sizeText(it.size) : '') + '</span></a></li>').join('') + '</ul></section>'
      : '';

    const collection = (m.pages || []).map(([name,desc,href]) =>
      '<a class="entry" href="'+esc(href)+'"><div><h2>'+esc(name)+'</h2><p>'+esc(desc)+'</p></div><span>→</span></a>'
    ).join('');
    const essays = (m.entries || []).map(entry =>
      '<article class="essay"><h2>'+esc(entry.title)+'</h2>'+
        entry.paragraphs.map(text=>'<p>'+esc(text)+'</p>').join('')+'</article>'
    ).join('');
    const empty = !items.length && !collection && !essays
      ? '<p class="empty">资料整理中。</p>' : '';

    const keys = Object.keys(WORK);
    const idx = keys.indexOf(key);
    const prev = keys[(idx - 1 + keys.length) % keys.length];
    const next = keys[(idx + 1) % keys.length];
    const nav = '<nav class="pager">' +
      '<a href="?m=' + esc(prev) + '">← ' + esc(WORK[prev].title) + '</a>' +
      '<a href="?m=' + esc(next) + '">' + esc(WORK[next].title) + ' →</a></nav>';

    main.innerHTML =
      '<div class="head">' +
      '<a class="up" href="./">← 全部项目</a>' +
      '<p class="eyebrow">' + esc(m.tag) + (m.year ? ' · ' + esc(m.year) : '') + '</p>' +
      '<h1>' + esc(m.title) + '</h1>' +
      '<p class="sub">' + esc(m.lead) + '</p>' +
      (m.meta && m.meta.length ? '<dl class="meta">' + m.meta.map((x) =>
        '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>').join('') + '</dl>' : '') +
      '</div>' +
      (m.body && m.body.length ? '<section class="block prose">' + m.body.map((p) => '<p>' + esc(p) + '</p>').join('') + '</section>' : '') +
      collection + essays + figureBlock + gallery + videoBlock + fileBlock + empty + nav +
      (m.pages || m.entries ? '<p class="back"><a href="../?area=east">← 回到东岸</a></p>' : '<p class="back"><a href="../">← 回到城市</a></p>');

    /* 灯箱 */
    if (images.length) {
      const box = document.createElement('div');
      box.className = 'lightbox';
      box.hidden = true;
      box.innerHTML = '<button class="close" aria-label="关闭">×</button><img alt=""><p></p>';
      document.body.appendChild(box);
      const img = box.querySelector('img');
      const cap = box.querySelector('p');
      box.addEventListener('click', (e) => {
        if (e.target === box || e.target.classList.contains('close')) box.hidden = true;
      });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') box.hidden = true; });
      main.addEventListener('click', (e) => {
        const b = e.target.closest('.shot');
        if (!b) return;
        const it = images[Number(b.dataset.i)];
        img.src = asset(it.src);
        cap.textContent = it.note || it.title || '';
        box.hidden = false;
      });
      const requested = /^#photo-(\d+)$/.exec(location.hash);
      if(requested) main.querySelectorAll('.shot')[Number(requested[1])-1]?.click();
    }
    if (['#photos','#videos','#files'].includes(location.hash)) {
      document.fonts.ready.then(()=>document.querySelector(location.hash)?.scrollIntoView());
    }
  }

  applyTheme();
  if (typeof WORK === 'undefined') {
    main.innerHTML = '<p style="padding:40px">数据没加载成功。</p>';
    return;
  }
  if (id) renderModule(id);
  else renderIndex();
})();
