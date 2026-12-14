/* 个人主页 — 渲染逻辑
   ─────────────────────────────────────────────
   只改下面的 PROFILE 就够了，其余不用动。
   ───────────────────────────────────────────── */

const PROFILE = {
  name: 'LGH',
  kicker: '海港来信',
  sub: '学医学电子，也造小车、做模型。',
  note: '这里收着我的项目、实验和学习笔记。',
  links: [
    { label:'回到小城', href:'../' },
    { label:'GitHub', sub:'@l1g2h3', href:'https://github.com/l1g2h3' },
    { label:'邮件', href:'mailto:298137856@qq.com' }
  ],
  modules: [
    { title:'随笔', tag:'东岸', desc:'记下建站、学习和生活里的片段。', href:'../work/?m=essay' },
    { title:'具身', tag:'东岸', desc:'机器人如何感知环境、学习动作。', href:'../work/?m=embodied' },
    { title:'研究', tag:'东岸', desc:'研究课题、论文和文献汇报。', href:'../work/?m=research' },
    { title:'英语阅读', tag:'阅读', desc:'读短文、查词义、复习生词。', href:'../vocab/' },
    { title:'学习笔记', tag:'笔记', desc:'扩散模型、注意力和模仿学习。', href:'../notes/' },
    { title:'数学建模', tag:'论文', desc:'国赛、美赛与校赛的六篇论文。', href:'../work/?m=modeling' },
    { title:'类脑强化学习', tag:'软著', desc:'用 PPO 和自注意力训练 Pong 智能体。', href:'../work/?m=rl' },
    { title:'CT-DSA 路径规划', tag:'医学工程', desc:'模拟介入路径，优化成像角度。', href:'../work/?m=dsa' },
    { title:'智能车', tag:'作品', desc:'用摄像头和 PID 控制履带车循迹。', href:'../work/?m=car' },
    { title:'造物工坊', tag:'实验', desc:'3D 打印、激光雕刻与光固化。', href:'../work/?m=lab' },
    { title:'文献汇报', tag:'笔记', desc:'视觉与触觉如何映射到身体。', href:'../work/?m=course' },
    { title:'手术机器人', tag:'整理中', tagKind:'soon', desc:'机构设计、控制和精度验证。', href:'../work/?m=surgery' },
    { title:'读书笔记', tag:'整理中', tagKind:'soon', desc:'书摘和读后感。', href:'' }
  ],

  /* 成果清单：href 指向项目页；没有 href 就显示「待上传」 */
  papers: [
    {
      title: '数学建模竞赛 · 六篇论文',
      project: '数学建模竞赛',
      year: '2025 — 2026',
      kind: 'PDF',
      href: '../work/?m=modeling',
      note: '国赛 / 美赛 / 校赛'
    },
    {
      title: '基于 PPO 与自注意力机制的 Pong 智能体',
      project: '类脑强化学习',
      year: '2026',
      kind: '软著',
      href: '../work/?m=rl',
      note: '登记号 2026SR0601239'
    },
    {
      title: 'CT-DSA 虚实联动路径仿真与智能寻角控制',
      project: 'CT 路径规划',
      year: '2026',
      kind: '论文',
      href: '../work/?m=dsa',
      note: '论文 · 获奖证书 · 仿真视频'
    },
    {
      title: '摄像头循迹智能车',
      project: '智能车',
      year: '2026',
      kind: '作品',
      href: '../work/?m=car',
      note: '整车照片与运行视频'
    },
    {
      title: '3D 打印与激光雕刻记录',
      project: '造物工坊',
      year: '2025 — 2026',
      kind: '记录',
      href: '../work/?m=lab',
      note: '十张照片'
    }
  ],

  // 关于：数组每项一段，**加粗** 会生效
  about: [
    '最初，我给自己做了一本英语阅读本。后来，项目和笔记也搬了进来，慢慢长成了这座小城。',
    '我喜欢把复杂的问题拆开，做出能运行的东西，再把过程写下来。'
  ],
  contacts: [
    { label: 'GitHub', value: 'github.com/l1g2h3', href: 'https://github.com/l1g2h3' },
    { label: '邮箱', value: '298137856@qq.com', href: 'mailto:298137856@qq.com' },
    { label: '英语阅读', value: 'l1g2h3.github.io/vocab/', href: '../vocab/' }
  ]
};

/* ───────────── 以下不用改 ───────────── */

/* ───────────── 以下不用改 ───────────── */

(function () {
  'use strict';

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const $ = (s) => document.querySelector(s);

  /* 与词汇页共用 cet6.prefs.v1 的 theme 字段，两边切换互相同步 */
  const PREF_KEY = 'cet6.prefs.v1';
  const readPrefs = () => {
    try { return JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {}; } catch (e) { return {}; }
  };
  const writeTheme = (theme) => {
    try {
      const p = readPrefs();
      p.theme = theme;
      localStorage.setItem(PREF_KEY, JSON.stringify(p));
    } catch (e) { /* 无痕模式忽略 */ }
  };

  function applyTheme() {
    const theme = readPrefs().theme || 'auto';
    const dark = theme === 'dark' || (theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    return theme;
  }

  function render() {
    document.title = PROFILE.name;
    $('#brandName').textContent = PROFILE.name;
    $('#heroKicker').textContent = PROFILE.kicker;
    $('#heroTitle').textContent = PROFILE.name;
    $('#heroSub').textContent = PROFILE.sub;
    $('#heroNote').textContent = PROFILE.note || '';
    $('#footName').textContent = PROFILE.name;
    $('#year').textContent = new Date().getFullYear();

    $('#heroLinks').innerHTML = (PROFILE.links || []).map((l) =>
      '<a class="chip" href="' + esc(l.href) + '"' + (l.href.startsWith('http') ? ' target="_blank" rel="noopener"' : '') + '>' +
      esc(l.label) + (l.sub ? '<span class="k">' + esc(l.sub) + '</span>' : '') + '</a>'
    ).join('');

    $('#modules').innerHTML = (PROFILE.modules || []).map((m) => {
      const inner =
        '<div class="card-top"><h3 class="card-title">' + esc(m.title) + '</h3>' +
        '<span class="card-tag ' + (m.tagKind === 'soon' ? 'soon' : '') + '">' + esc(m.tag || '') + '</span></div>' +
        '<p class="card-desc">' + esc(m.desc) + '</p>' +
        (m.foot ? '<div class="card-foot">' + esc(m.foot) + '</div>' : '');
      return m.href
        ? '<a class="card" href="' + esc(m.href) + '">' + inner + '</a>'
        : '<div class="card">' + inner + '</div>';
    }).join('');

    $('#aboutText').innerHTML = (PROFILE.about || []).map((p) => '<p>' + bold(p) + '</p>').join('');

    $('#paperList').innerHTML = (PROFILE.papers || []).map((p) => {
      const meta = [p.project, p.year, p.kind].filter(Boolean).join(' · ');
      const body =
        '<div class="paper-main">' +
        '<div class="paper-title">' + esc(p.title) + '</div>' +
        '<div class="paper-meta">' + esc(meta) + (p.note ? ' — ' + esc(p.note) : '') + '</div>' +
        '</div>';
      const href = p.href || (p.file ? 'assets/files/' + p.file : '');
      const badge = href
        ? '<span class="paper-badge">' + esc(p.kind || '查看') + ' ↗</span>'
        : '<span class="paper-badge pending">待上传</span>';
      return href
        ? '<li><a class="paper" href="' + esc(href) + '">' + body + badge + '</a></li>'
        : '<li><div class="paper">' + body + badge + '</div></li>';
    }).join('');

    $('#contactList').innerHTML = (PROFILE.contacts || []).map((c) =>
      '<li><a href="' + esc(c.href) + '"' + (c.href.startsWith('http') ? ' target="_blank" rel="noopener"' : '') + '>' +
      esc(c.label) + '<span class="val">' + esc(c.value) + '</span></a></li>'
    ).join('');
  }

  $('#themeBtn').addEventListener('click', () => {
    const now = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    writeTheme(now);
    document.documentElement.dataset.theme = now;
  });

  applyTheme();
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => { if ((readPrefs().theme || 'auto') === 'auto') applyTheme(); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
  render();
})();
