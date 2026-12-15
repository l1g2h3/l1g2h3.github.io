/* A reading window stays in the room that opened it. */
(() => {
  const $=s=>document.querySelector(s);
  const {section,project}=document.body.dataset;
  const from=new URLSearchParams(location.search).get('from');
  const original=({work:project||'projects',notes:'study',vocab:'english',home:'profile'})[section];
  const room=['embodied','research'].includes(from) ? from :
    ({surgery:'dsa',course:'study'})[original]||original;
  const [name,icon,objects]=RoomMap.details(room);
  const back=objects?'../?room='+room:'../';
  const scene=document.createElement('div');
  scene.className='library-view';
  scene.setAttribute('aria-hidden','true');
  RoomMap.paint(scene.appendChild(document.createElement('div')),room);
  try {scene.classList.toggle('evening',localStorage.getItem('harbor.night')==='true');} catch {}
  document.body.prepend(scene);
  const badge=$('.brand');
  const bar=$('.top-in, .topbar-inner');
  const exit=$('.top-in > a:not(.brand),.back-home') || document.createElement('a');
  exit.removeAttribute('style');
  exit.className='return-room';
  exit.href=back;
  exit.title=(objects?'返回'+name:'返回海港')+' (Esc)';
  exit.innerHTML=Pixels('map')+(objects?'回房间':'回海港');
  bar.appendChild(exit);
  badge.innerHTML=Pixels(icon)+name;
  badge.href=back;
  const paper=$('.layout,body > main');
  const ribbon=document.createElement('span');
  ribbon.className='bookmark';
  ribbon.setAttribute('aria-hidden','true');
  ribbon.innerHTML=Pixels('star');
  const desk=document.createElement('div');
  desk.className='reading-desk';
  paper.before(desk);
  desk.append(paper,ribbon);
  paper.classList.add('reading-sheet');
  if(section==='home') paper.appendChild($('footer.foot'));
  if(room==='research'||room==='embodied') {
    for (const a of document.querySelectorAll('a.entry, a.item')) {
      const url=new URL(a.href);
      if(url.origin===location.origin && /\/(work|notes)\/$/.test(url.pathname)) {
        url.searchParams.set('from',room);
        a.href=url.href;
      }
    }
  }
  // Capture before a lightbox or dictionary consumes Escape.
  window.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||e.defaultPrevented||e.repeat||document.fullscreenElement||
       e.target.closest('input, textarea, select, [contenteditable]')||
       $('.lightbox:not([hidden]),#panel:not([hidden]),#searchPanel:not([hidden]),#selPop:not([hidden]),dialog[open]')) return;
    location.assign(exit.href);
  },true);
})();
