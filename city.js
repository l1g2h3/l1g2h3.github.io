/* LGH 的小城 · the location data binds each roof, doorway and interior to a page.
   marker = bottom tip of the sign, zone = clickable part of the building. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const W = 1672, H = 941;
  const harbor = [
    { id:'english', title:'英语书屋', icon:'book', marker:[265,207], zone:[120,148,275,220], door:[275,380],
      desc:'读短文，收藏生词，用闪卡复习。', links:[['开始阅读','vocab/'],['我的生词本','vocab/#/notebook']] },
    { id:'modeling', title:'数学建模', icon:'math', marker:[675,241], zone:[459,165,425,195], door:[675,390],
      desc:'国赛、美赛和校赛的六篇论文。', links:[['浏览论文','work/?m=modeling']] },
    { id:'rl', title:'强化学习', icon:'planet', marker:[1085,157], zone:[985,132,220,225], door:[1100,375],
      desc:'用自注意力筛选画面信息，训练会打乒乓球的智能体。', links:[['查看项目','work/?m=rl'],['软件说明书','media/rl/pong-manual.pdf']] },
    { id:'study', title:'学习笔记', icon:'journal', marker:[1418,219], zone:[1335,198,215,114], door:[1440,330],
      desc:'从扩散模型到机器人操作，记下我怎么理解它们。', links:[['阅读笔记','notes/'],['文献汇报 · 视觉与触觉','work/?m=course']], pending:'读书笔记 · 整理中' },
    { id:'lab', title:'造物工坊', icon:'flask', marker:[314,460], zone:[76,438,385,190], door:[365,640],
      desc:'从打印面具到雕刻木板，十张照片记录动手的过程。', links:[['翻看实验相册','work/?m=lab']] },
    { id:'dsa', title:'医学工程', icon:'heart', marker:[1120,463], zone:[981,449,292,167], door:[1120,645],
      desc:'在三维血管模型上模拟介入路径，寻找合适的成像角度。', links:[['CT-DSA 路径规划','work/?m=dsa']], pending:'手术机器人 · 整理中' },
    { id:'car', title:'智能车库', icon:'car', marker:[1490,488], zone:[1353,475,285,160], door:[1485,650],
      desc:'摄像头找线，PID 控制转向。看看履带车跑得怎么样。', links:[['查看照片与视频','work/?m=car']] }
  ];
  // Add a location to either district. Sign, directory, visit counter and
  // keyboard interaction are derived from these records.
  const east = [
    { id:'essay', title:'随笔', icon:'cup', marker:[330,264], zone:[165,257,299,232], door:[345,505],
      desc:'从一本英语阅读本，写到一座海边小城。', links:[['读随笔','work/?m=essay']] },
    { id:'embodied', title:'具身', icon:'robot', marker:[1330,274], zone:[1170,245,390,236], door:[1320,500],
      desc:'从感知到动作，机器人怎样学会跟世界打交道？', links:[['探索具身智能','work/?m=embodied']] },
    { id:'research', title:'研究', icon:'research', marker:[835,177], zone:[575,100,520,230], door:[835,360],
      desc:'医学影像、强化学习与数学建模的课题和论文。', links:[['查看研究','work/?m=research']] }
  ];
  const allPlaces = [...harbor,...east];
  const papers = [
    ['2025 国赛','无创产前检测时点','25-guosai'],
    ['2025 校赛 A','输尿管流量与压降','25-guosai-school-a'],
    ['2026 国赛','微网购电策略','26-guosai'],
    ['2026 校赛','电池快充与寿命','26-guosai-school'],
    ['2026 美赛 D','WNBA 球队经营','26-meisai'],
    ['2026 校赛 A','污染物跨尺度输运','26-meisai-school']
  ];
  const params = new URLSearchParams(location.search);
  const aliases={course:'study',notes:'study',neuro:'rl',ct:'dsa',surgery:'dsa'};
  const id=params.get('room');
  const initial=allPlaces.find(p => p.id===(aliases[id] || id));
  let onEast=initial ? east.includes(initial) : params.get('area')==='east';
  let inside=null;
  let places=onEast?east:harbor;
  let streets=createStreets(onEast);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const panel = $('panel'), town = $('town'), viewport = $('viewport');
  const player = $('player'), hero = $('hero'), target = $('target');
  const clamp = (n,lo,hi) => Math.max(lo, Math.min(hi,n));
  const percentX = x => x/W*100+'%', percentY = y => y/H*100+'%';
  const pos = (el,x,y) => { el.style.left=percentX(x); el.style.top=percentY(y); };
  function create(parent,tag,cls,x,y) {
    const el = document.createElement(tag);
    el.className = cls;
    pos(el,x,y);
    parent.append(el);
    return el;
  }
  function load(key) {
    try { return JSON.parse(localStorage.getItem('harbor.'+key)); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem('harbor.'+key, JSON.stringify(value)); } catch { /* private browsing */ }
  }
  const saved = load('visited');
  const visited = new Set(allPlaces.filter(p => Array.isArray(saved) && saved.includes(p.id)).map(p => p.id));
  function progress() {
    $('count').textContent = visited.size+'/'+allPlaces.length;
    $('gauge').innerHTML = allPlaces.map((_,i) => '<span class="'+(i<visited.size?'on':'')+'"></span>').join('');
    $('profile').ariaLabel = '关于 LGH，已探索 '+visited.size+' 个地点，共 '+allPlaces.length+' 个';
    places.forEach(p => p.pin.classList.toggle('visited',visited.has(p.id)));
  }
  let toastTimer;
  function say(text) {
    clearTimeout(toastTimer);
    $('notice').textContent = text;
    toastTimer = setTimeout(() => { $('notice').textContent=''; },2200);
  }
  document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = Pixels(el.dataset.icon));
  document.querySelector('.portrait').innerHTML = Pixels('face');
  const icon = key => '<i>'+Pixels(key)+'</i>';
  function sign(p) {
    const pin = create($('markers'),'button','pin',...p.marker);
    pin.innerHTML = '<span class="bubble"><span class="frame">'+icon(p.icon)+p.title+'</span></span>';
    pin.ariaLabel = (p.action?'打开':'进入')+p.title;
    p.pin = pin;
    function zone([x,y,w,h]) {
      const rect = create($('buildings'),'div','place',x,y);
      rect.style.width=percentX(w);
      rect.style.height=percentY(h);
      return rect;
    }
    const parts = [pin,zone(p.zone)];
    if (p.exterior) {
      // A freestanding building on a reserved lot can use its own transparent sprite.
      parts[1].classList.add('extension');
      parts[1].style.setProperty('--day-art','url("'+p.exterior+'")');
      parts[1].style.setProperty('--night-art','url("'+(p.nightExterior||p.exterior)+'")');
    }
    if (p.id==='research') parts.push(zone([775,22,120,95]));
    if (p.id==='modeling') parts.push(zone([625,38,100,130]));
    if (p.id==='study') parts.push(zone([1450,55,90,145]));
    for (const el of parts) {
      el.addEventListener('pointerenter',e => { if(e.pointerType==='mouse') pin.classList.add('hot'); });
      el.addEventListener('pointerleave',() => pin.classList.remove('hot'));
      el.addEventListener('click',() => visit(p));
    }
    pin.addEventListener('focus',() => {
      if (pin.matches(':focus-visible')) center(...p.marker);
    });
  }

  // The cat waits on the waterfront. Repeated visits give a different reply.
  const cat = create($('actors'),'button','actor',870,746);
  cat.id='cat';
  cat.innerHTML=Pixels('cat');
  cat.ariaLabel='和橘猫打招呼';
  let pets=0;
  cat.onclick=() => {
    HarborMusic.chime();
    say(['喵！','橘猫蹭了蹭你的手。','它望着码头，等一条鱼。'][pets++ % 3]);
  };
  function decorate() {
    const scene = $('scenery');
    scene.replaceChildren();
    const water = onEast
      ? [[283,124,285,42],[1098,125,240,35],[90,875,610,50],[975,865,614,72]]
      : [[278,121,310,32],[742,122,225,39],[1172,121,250,30],[45,889,575,52],[975,891,625,45],[1580,149,78,86],[669,526,95,23]];
    for (const [x,y,w,h] of water) {
      for (let i=0; i<Math.sqrt(w); i++) {
        const el = create(scene,'span','glint',x+w*Math.random(),y+h*Math.random());
        el.style.animationDelay=(-Math.random()*5)+'s';
        el.style.animationDuration=(2+Math.random()*4)+'s';
      }
    }
    for (let i=0;!onEast && i<18;i++) {
      const stream = create(scene,'span','drop',713+(i%3-1)*26,i%3===1?480:517);
      stream.style.setProperty('--dx',(Math.random()*20-10)+'px');
      stream.style.animationDelay=(-Math.random())+'s';
    }
    for (const [n,y] of [[0,53],[.6,74],[1,43]]) {
      const gull = create(scene,'span','gull',0,y);
      gull.style.width='9px';
      gull.style.animationDelay=(-13-n)+'s';
    }

  }

  // Dialog pages share a single focus trap. No untrusted URL input is rendered.
  const banner = (n) => {
    if (typeof n==='string') return '<div class="banner"><img alt="" src="'+n+'"></div>';
    if (n>=8) return '<div class="banner east"><div style="background-position:center '+[0.8,50,99.2][n-8]+'%"></div></div>';
    const row = Math.floor(n/2);
    const offset = [86,72,63,63,69,59,66,65][n]/100;
    const y = (row * 1.01 + offset * (1.01 - 1/2.12)) / (4.04 - 1/2.12);
    return '<div class="banner"><div style="background-position:'+(n%2 ? 99.6 : .4)+'% '+y*100+'%"></div></div>';
  };
  const title = (name,ico) => '<h2 id="panelTitle">'+(ico?icon(ico):'')+name+'</h2>';
  const link = (text,href,cls='action') => '<a class="'+cls+'" href="'+href+'"'+
    (href.endsWith('.pdf') || href.startsWith('https:') ? ' target="_blank" rel="noopener"' : '')+'>'+text+'<b>→</b></a>';
  function show(content, image=-1) {
    cancelWalk();
    keys.clear();
    $('content').innerHTML=(image!==-1 ? banner(image):'')+'<div class="copy">'+content+'</div>';
    $('content').scrollTop=0;
    if(!panel.open) panel.showModal();
    $('interact').hidden=true;
    $('close').focus({preventScroll:true});
  }
  function activate(p) {
    if (!p.action) return room(p);
    HarborMusic.chime();
    if(p.action==='shelf') return bookshelf();
    if(p.action==='about') return about();
    if(p.action==='coffee') return say('☕ 咖啡好了，坐下来读一会儿吧。');
    const url=new URL(p.action,location.href);
    if (inside.id==='research'||inside.id==='embodied') url.searchParams.set('from',inside.id);
    location.assign(url);
  }
  function updateRoomUrl(p, push) {
    if(location.protocol==='file:') return;
    const url=new URL(location.href);
    url.searchParams.delete('paper');
    if(onEast) url.searchParams.set('area','east'); else url.searchParams.delete('area');
    if(p) url.searchParams.set('room',p.id);
    else url.searchParams.delete('room');
    history[push?'pushState':'replaceState']({inside:!!p},'',url);
  }
  function room(p,record=true) {
    cancelWalk();
    keys.clear();
    const found=!visited.has(p.id);
    visited.add(p.id);
    save('visited',[...visited]);
    progress();
    HarborMusic.chime();
    if(!RoomMap.details(p.id)[2]) {
      show(title(p.title,p.icon)+'<p>'+p.desc+'</p><div class="actions">'+p.links.map(([t,url])=>link(t,url)).join('')+'</div>',p.interior ?? 7);
      return;
    }
    inside=p;
    if(record) updateRoomUrl(p,true);
    document.body.classList.add('indoors');
    document.title=p.title+' · LGH 的小城';
    viewport.ariaLabel=p.title;
    $('indoor').hidden=false;
    RoomMap.paint($('indoor'),p.id);
    $('markers').replaceChildren();
    $('buildings').replaceChildren();
    $('scenery').replaceChildren();
    document.querySelector('.identity strong').textContent=RoomMap.details(p.id)[0];
    $('ferry').querySelector('span').textContent=onEast?'回东岸':'回海港';
    $('ferry').title='离开房间 (Esc)';
    $('ferry').querySelector('i').innerHTML=Pixels('map');
    document.querySelector('.mouse').innerHTML=icon('mouse')+'点击物品';
    document.querySelector('.touch').innerHTML=icon('hand')+' 拖动房间 · 点击物品';
    places=RoomMap.stations(p.id);
    streets=RoomMap.floor(places);
    $('roomActions').replaceChildren();
    places.forEach(item=>{
      sign(item);
      const button=document.createElement('button');
      button.className='frame button';
      button.innerHTML=icon(item.icon)+item.title;
      button.onclick=()=>visit(item);
      $('roomActions').append(button);
    });
    x=W/2; y=785;
    resize();
    draw(false);
    nearDoor();
    if(found && visited.size===allPlaces.length) say('★ 小城的每个角落都留下了你的足迹！');
  }
  function leaveRoom(record=true) {
    if(!inside) return;
    const lastRoom=inside;
    inside=null;
    if(record) updateRoomUrl(null,false);
    document.title='LGH 的小城';
    document.body.classList.remove('indoors');
    viewport.ariaLabel='海港地图';
    $('indoor').hidden=true;
    $('indoor').className='';
    document.querySelector('.identity strong').textContent='LGH 的小城';
    document.querySelector('.mouse').innerHTML=icon('mouse')+'点击建筑';
    document.querySelector('.touch').innerHTML=icon('hand')+' 拖动地图 · 点击建筑';
    $('ferry').querySelector('i').innerHTML=Pixels('ferry');
    places=onEast?east:harbor;
    streets=createStreets(onEast);
    [x,y]=lastRoom.door;
    keys.clear();
    cancelWalk();
    setupDistrict();
    resize();
    follow(true);
  }
  window.addEventListener('popstate',()=>{
    if(panel.open)panel.close();
    const requested=new URLSearchParams(location.search).get('room');
    const next=allPlaces.find(p=>p.id===requested);
    leaveRoom(false);
    if(!next && onEast!==(new URLSearchParams(location.search).get('area')==='east')) switchDistrict(!onEast,false);
    if(next) {
      if(east.includes(next)!==onEast) switchDistrict(east.includes(next),false);
      room(next,false);
    }
  });
  function bookshelf(selected=-1) {
    let html = title('论文架','math');
    if (papers[selected]) {
      const [year,subject,file]=papers[selected];
      html+='<p>'+year+' · '+subject+'</p>'+link('打开论文 PDF','media/modeling/'+file+'.pdf');
    } else {
      html+='<div class="links">'+papers.map(([year,subject,file]) => link(subject+'<small>'+year+'</small>','media/modeling/'+file+'.pdf','link')).join('')+'</div>';
    }
    show(html+'<div class="line"><button id="returnShelf">← 返回'+(papers[selected]?'论文架':'房间')+'</button></div>',1);
    $('returnShelf').onclick=() => papers[selected]?bookshelf():panel.close();
  }
  function guide(viewEast = onEast) {
    const group=viewEast ? east : harbor;
    const list = group.flatMap(p => {
      const entries = [[p.title,p.links[0][1],p.icon,p.id]];
      if (p.id==='study') entries.push(['文献汇报',p.links[1][1],'research',p.id]);
      return entries;
    });
    const overview = '<div class="overview'+(viewEast?' east':'')+(dark?' after-dark':'')+'">'+group.map((p,i) =>
      '<button title="'+p.title+'" aria-label="前往'+p.title+'" data-destination="'+i+'" style="left:'+percentX(p.door[0])+';top:'+percentY(p.door[1]-78)+'">'+icon(p.icon)+'</button>').join('')+'</div>';
    const tabs='<div class="tabs"><button id="westTab" aria-pressed="'+!viewEast+'">海港</button><button id="eastTab" aria-pressed="'+viewEast+'">东岸</button></div>';
    show(title('地点目录','map')+tabs+overview+'<div class="directory">'+list.map(([label,href,key,id]) =>
      link(icon(key)+'<span>'+label+'</span>'+(visited.has(id)?'<em>已到访</em>':''),href,'link')).join('')+
      '</div><div class="line"><a href="home/">文字版主页</a><button id="about">关于我</button></div>');
    $('about').onclick=about;
    $('westTab').onclick=()=>guide(false);
    $('eastTab').onclick=()=>guide(true);
    document.querySelectorAll('[data-destination]').forEach(btn => btn.onclick=() => {
      panel.close();
      leaveRoom();
      if(viewEast!==onEast) switchDistrict(viewEast);
      visit(group[btn.dataset.destination]);
    });
  }
  function about() {
    show(title('你好，我是 LGH')+'<p>我在学医学电子，也喜欢造小车、做模型。这里收着我的项目、实验和学习笔记。</p>'+
      '<div class="actions">'+link('个人主页','home/')+'</div>'+
      '<div class="line"><a href="https://github.com/l1g2h3" target="_blank" rel="noopener">GitHub ↗</a><a href="mailto:298137856@qq.com">298137856@qq.com</a></div>',7);
  }
  function help() {
    if(inside) {show(title(inside.title,inside.icon)+'<p>'+inside.desc+'</p><div class="actions">'+places.map((item,i)=>'<button data-object="'+i+'" class="action">'+item.title+' →</button>').join('')+'</div>'+(inside.pending?'<p class="pending">'+inside.pending+'</p>':''));document.querySelectorAll('[data-object]').forEach(el=>el.onclick=()=>{panel.close();visit(places[el.dataset.object]);});return;}
    show(title('逛逛小城','map')+'<p>点建筑或招牌，角色会自动走到门口。点路面可以自由散步。</p>'+
      '<p>拖动平移地图，滚轮或双指缩放。点右下角的准星找回角色。</p>'+
      '<p>键盘用 WASD 或方向键移动，E 进入，M 看目录，F 坐船，Esc 返回。</p>'+
      '<p>每到一个新地点，左上角就会亮起一格。进度保存在这台设备上。</p>'+
      '<button class="action" id="continue">继续探索 →</button>');
    $('continue').onclick=() => panel.close();
  }
  $('guide').onclick=()=>guide();
  $('profile').onclick=about;
  $('help').onclick=help;
  $('close').onclick=() => panel.close();
  panel.addEventListener('click',e => { if (e.target===panel) panel.close(); });
  panel.addEventListener('close',nearDoor);

  // Lighting and audio are explicit switches; ?h=22 still opens the night map.
  let dark=false, audioOn=false;
  function lighting(on) {
    dark=on;
    const nightFile='assets/harbor/'+(onEast?'east-night':'night')+'.webp';
    if (on && $('night').getAttribute('src')!==nightFile) $('night').src=nightFile;
    document.body.classList.toggle('night',on);
    $('time').innerHTML=icon(on?'moon':'sun');
    $('time').title=$('time').ariaLabel=on?'切换白天':'切换夜景';
  }
  const h=Number(params.get('h'));
  lighting(params.has('h') && Number.isFinite(h) ? h<6 || h>=18 : load('night')===true);
  $('time').onclick=() => { lighting(!dark); save('night',dark); };
  $('night').onerror=() => { lighting(false); say('夜景暂时无法加载'); };
  $('day').onerror=()=>guide();
  $('music').onclick=() => {
    try {
      if (audioOn) HarborMusic.pause(); else HarborMusic.start();
      audioOn=!audioOn;
      $('music').ariaPressed=String(audioOn);
      $('music').title=$('music').ariaLabel=audioOn?'关闭音乐':'打开音乐';
      $('music').innerHTML=icon(audioOn?'music':'mute');
    } catch { say('当前浏览器不支持音乐'); }
  };
  document.addEventListener('visibilitychange',() => {
    if (!audioOn) return;
    if (document.hidden) HarborMusic.pause(); else HarborMusic.start();
  });

  let x=onEast?835:718, y=690, left=0, top=0, scale=1, sx=1, sy=1;
  let unitX=1, unitY=1, headSize, toolsLeft;
  const keys = new Set(), fingers=new Map();
  let path=[], goal=null, speed=0, step=0, direction='hero', flip=false, near=null;
  const size = () => [viewport.clientWidth,viewport.clientHeight];
  function setupDistrict() {
    document.body.classList.toggle('east-side',onEast);
    $('markers').replaceChildren();
    $('buildings').replaceChildren();
    const dayFile='assets/harbor/'+(onEast?'east':'day')+'.webp';
    if ($('day').getAttribute('src')!==dayFile) $('day').src=dayFile;
    $('day').alt=onEast?'东岸的咖啡馆、研究院和机器人实验室。':'海港的七栋建筑围着喷泉广场。';
    $('ferry').querySelector('span').textContent=onEast?'回海港':'去东岸';
    $('ferry').title=onEast?'返回海港':'东岸 · 随笔、具身、研究';
    pos(cat,onEast?995:870,746);
    places.forEach(sign);
    decorate();
    lighting(dark);
    progress();
  }
  function switchDistrict(toEast,record=true) {
    leaveRoom(record);
    cancelWalk();
    keys.clear();
    onEast=toEast;
    places=onEast?east:harbor;
    streets=createStreets(onEast);
    x=onEast?835:718;
    y=690;
    setupDistrict();
    resize();
    draw(false);
    nearDoor();
    HarborMusic.chime();
    if(record && location.protocol!=='file:') {
      const url=new URL(location.href);
      for(const key of ['room','paper','area']) url.searchParams.delete(key);
      if(onEast) url.searchParams.set('area','east');
      window.history.replaceState(null,'',url);
    }
  }
  $('ferry').onclick=()=>inside?leaveRoom():switchDistrict(!onEast);
  function layout() {
    sx=unitX*scale;
    sy=unitY*scale;
    const [w,h] = size(), width = W*sx, height = H*sy;
    left=clamp(left,w-width,0);
    top=clamp(top,h-height,0);
    town.style.width=width+'px';
    town.style.height=height+'px';
    town.style.transform='translate3d('+Math.round(left)+'px,'+Math.round(top)+'px,0)';
    town.style.setProperty('--hero',Math.round(clamp((inside?109:55)*sy,inside?65:36,inside?178:105))+'px');
    $('less').disabled=scale<=1.0001;
    $('more').disabled=scale>=2.1999;
    // Lower a sign only if the HUD would otherwise overlap its roof.
    for (const p of places) {
      const px=left+sx*p.marker[0], py=top+sy*p.marker[1];
      const guard=px-p.half<headSize.right ? headSize.bottom : px+p.half>toolsLeft.left ? toolsLeft.bottom : 0;
      const minY=guard+p.signHeight+9;
      const shift=clamp(minY-py,0,Math.max(0,(p.door[1]-p.marker[1]-29)*sy));
      const side=px<0 || px>w ? 0 : clamp(px,p.half+9,w-p.half-9)-px;
      p.pin.style.translate=Math.round(side)+'px '+Math.round(shift)+'px';
    }
    $('panLeft').hidden=left>=-2;
    $('panRight').hidden=left+width<=w+2;
  }
  function center(u,v) {
    const [w,h]=size();
    left=w*.5-u*sx;
    top=h*.5-v*sy;
    layout();
  }
  function resize() {
    const [w,h]=size();
    const cover=Math.max(w/W,h/H);
    unitX=Math.min(cover,Math.max(w/(W-140),cover*.86));
    unitY=Math.min(cover,Math.max(h/(H-32),cover*.86));
    if(w/h<1.2) unitX=cover;
    if(inside) {
      unitX=Math.max(w/W,h/H*.81);
      unitY=Math.max(h/H,w/W*.64);
      pos(cat,W/2+Math.min(244,w*.32/unitX),790);
    }
    scale=1;
    sx=unitX; sy=unitY;
    headSize=$('profile').getBoundingClientRect();
    toolsLeft=document.querySelector('.tools').getBoundingClientRect();
    for(const p of places) {
      p.signHeight=p.pin.offsetHeight;
      p.half=p.pin.offsetWidth/2;
    }
    center(w/h<1.2 ? x : W/2,H*.5);
  }
  function zoom(s,clientX,clientY) {
    const ratio=clamp(s,1,2.2)/scale;
    left=clientX-(clientX-left)*ratio;
    top=clientY-(clientY-top)*ratio;
    scale*=ratio;
    layout();
  }
  function follow(force=false) {
    const [w,h]=size();
    const px=x*sx+left, py=y*sy+top;
    const dx=clamp(px,w*.28,w*.72)-px;
    const dy=clamp(py,h*.35,h*.78)-py;
    if (dx||dy) {
      left+=dx*(force?1:.17);
      top+=dy*(force?1:.17);
      layout();
    }
  }
  $('less').onclick=() => zoom(scale/1.25,innerWidth/2,innerHeight/2);
  $('more').onclick=() => zoom(scale*1.25,innerWidth/2,innerHeight/2);
  $('focus').onclick=() => center(x,y-55);
  function panBy(direction) {
    left-=direction*viewport.clientWidth*.83;
    layout();
  }
  $('panLeft').onclick=()=>panBy(-1);
  $('panRight').onclick=()=>panBy(1);
  window.addEventListener('resize',resize);
  viewport.addEventListener('wheel',e => {
    e.preventDefault();
    zoom(scale*Math.exp(-e.deltaY*.0014),e.clientX,e.clientY);
  },{passive:false});
  let dragged=false, span=0;
  const distance = () => {
    const [a,b]=fingers.values();
    return Math.hypot(a.x-b.x,a.y-b.y);
  };
  viewport.addEventListener('pointerdown',e => {
    if(e.button!==0) return;
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    dragged=fingers.size>1;
    if (dragged) span=distance();
  });
  viewport.addEventListener('pointermove',e => {
    const last=fingers.get(e.pointerId);
    if(!last) return;
    const dx=e.clientX-last.x, dy=e.clientY-last.y;
    if(!dragged && Math.hypot(dx,dy)<6) return;
    dragged=true;
    viewport.setPointerCapture(e.pointerId);
    viewport.classList.add('dragging');
    last.x=e.clientX;
    last.y=e.clientY;
    if (fingers.size===2) {
      const [a,b]=fingers.values();
      const d=distance();
      if (span>0) zoom(scale*d/span,(a.x+b.x)/2,(a.y+b.y)/2);
      span=d;
    } else {
      left+=dx; top+=dy; layout();
    }
  });
  function release(e) {
    fingers.delete(e.pointerId);
    if (!fingers.size) viewport.classList.remove('dragging');
  }
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  viewport.addEventListener('click',e => {
    if(e.detail && dragged) { e.stopPropagation(); e.preventDefault(); return; }
    if(e.target.closest('button,.place')) return;
    const u=(e.clientX-left)/sx, v=(e.clientY-top)/sy;
    if(!inside && v>777 && v<888 && (onEast ? u>485 && u<735 : u>365 && u<610)) {
      switchDistrict(!onEast);
      return;
    }
    const road=streets.route(x,y,u,v);
    const stop=road.at(-1);
    if (stop && (inside || Math.hypot(stop[0]-u,stop[1]-v)<65)) walk(road);
  },true);

  function draw(moving) {
    pos(player,x,y);
    player.classList.toggle('walking',moving);
    const frame=direction+(moving&&!reduced.matches?(Math.floor(step/18)%2+1):0);
    if(hero.dataset.frame!==frame) {
      hero.innerHTML=Pixels(frame);
      hero.dataset.frame=frame;
    }
    hero.style.transform=flip?'scaleX(-1)':'';
  }
  function nearDoor() {
    near=places.find(p => Math.hypot(p.door[0]-x,p.door[1]-y)<(inside?115:58));
    const btn=$('interact');
    btn.hidden=!near || !!path.length || panel.open;
    if(!btn.hidden && btn.dataset.place!==near.id) {
      btn.dataset.place=near.id;
      btn.innerHTML=icon(near.icon)+(inside?'打开':'进入')+near.title;
    }
  }
  $('interact').onclick=() => { if(near) activate(near); };
  function cancelWalk() {
    path=[];
    goal=null;
    target.hidden=true;
    direction='hero';
    draw(false);
    nearDoor();
  }
  function visit(p) {
    const road=streets.route(x,y,...p.door);
    if (!road.length || reduced.matches) {
      [x,y]=p.door;
      follow(true);
      activate(p);
    } else walk(road,p);
  }
  function walk(road,p=null) {
    keys.clear();
    path=road;
    goal=p;
    const last=path.at(-1);
    pos(target,...last);
    target.hidden=false;
    let prev=[x,y], len=0;
    for (const next of path) {
      len+=Math.hypot(next[0]-prev[0],next[1]-prev[1]);
      prev=next;
    }
    speed=Math.max(360,len/(p ? 0.93 : 1.5));
    nearDoor();
  }
  const directions = {KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1],
    ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  window.addEventListener('keydown',e => {
    if(e.metaKey||e.ctrlKey||e.altKey||panel.open) return;
    if(directions[e.code]) {
      e.preventDefault();
      if(path.length) cancelWalk();
      keys.add(e.code);
    }
    if(e.repeat) return;
    if(e.code==='KeyE' && near && !path.length) activate(near);
    if(e.code==='KeyM') guide();
    if(e.code==='KeyF') switchDistrict(!onEast);
    if(e.code==='Escape') { if(inside&&!path.length) leaveRoom(); else cancelWalk(); }
  });
  window.addEventListener('keyup',e => keys.delete(e.code));
  window.addEventListener('blur',() => { keys.clear(); fingers.clear(); viewport.classList.remove('dragging'); });

  function advance(dt) {
    const oldX=x, oldY=y;
    if (path.length) {
      let budget=speed*dt;
      while(path.length && budget>0) {
        const [u,v]=path[0], distance=Math.hypot(u-x,v-y);
        if (distance<=budget) { x=u; y=v; budget-=distance; path.shift(); }
        else { x+=(u-x)*budget/distance; y+=(v-y)*budget/distance; break; }
      }
      if (!path.length) {
        const p=goal;
        cancelWalk();
        follow(true);
        if (p) activate(p);
        return;
      }
    } else {
      let ax=0, ay=0;
      for (const code of keys) { ax+=directions[code][0]; ay+=directions[code][1]; }
      const amount=dt*210/(Math.hypot(ax,ay)||1);
      const slices=Math.max(1,Math.ceil(amount/3));
      for(let i=0; i<slices; i++) {
        const u=x+ax*amount/slices, v=y+ay*amount/slices;
        if(streets.canWalk(u,y)) x=u;
        if(streets.canWalk(x,v)) y=v;
      }
    }
    const dx=x-oldX,dy=y-oldY;
    if(dx || dy) {
      flip=dx<0;
      direction=dy < -Math.abs(dx)*.7 ? 'back':'hero';
      step+=Math.min(320*dt,Math.hypot(dx,dy));
      draw(true);
      follow();
      nearDoor();
    } else draw(false);
  }
  let last=performance.now();
  function tick(now) {
    if(!panel.open && (keys.size || path.length)) advance(Math.min((now-last)/1000,.05));
    else if(player.classList.contains('walking')) draw(false);
    last=now;
    requestAnimationFrame(tick);
  }
  setupDistrict();
  resize();
  document.fonts.ready.then(resize);
  draw(false);
  requestAnimationFrame(tick);
  if(initial) {
    [x,y]=initial.door;
    follow(true);
    room(initial,false);
    if(id==='modeling' && params.has('paper')) bookshelf(Number(params.get('paper')));
  } else if ($('day').complete && !$('day').naturalWidth) guide();
})();
