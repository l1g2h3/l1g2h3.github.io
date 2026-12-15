/* Each room occupies one quadrant of a 2 × 2 atlas. Coordinates use
   the same 1672 × 941 design grid as the outdoor map. */
const RoomMap = (() => {
  const sheets = [
    ['english','modeling','rl','study'],
    ['lab','dsa','car','projects'],
    ['essay','embodied','research','profile']
  ];
  const rooms = {
    english: ['英语书屋','book',[
      ['生词本','journal','vocab/#/notebook'],
      ['短文阅读','book','vocab/'],
      ['翻牌复习','star','vocab/#/review']]],
    modeling: ['数学建模','math',[
      ['建模手记','math','work/?m=modeling'],
      ['论文架','book','shelf'],
      ['论文摘要','journal','work/?m=modeling#files']]],
    rl: ['强化学习','planet',[
      ['比赛录像','star','work/?m=rl#videos'],
      ['Pong 智能体','planet','work/?m=rl'],
      ['软件说明','journal','work/?m=rl#files']]],
    study: ['学习笔记','journal',[
      ['扩散模型','planet','notes/?id=diffusion'],
      ['笔记书架','book','notes/'],
      ['文献汇报','journal','work/?m=course']]],
    lab: ['造物工坊','flask',[
      ['3D 打印','flask','work/?m=lab#photo-1'],
      ['实验相册','journal','work/?m=lab'],
      ['激光雕刻','star','work/?m=lab#photo-3']]],
    dsa: ['医学工程','heart',[
      ['仿真演示','research','work/?m=dsa#videos'],
      ['路径规划','heart','work/?m=dsa'],
      ['论文与证书','journal','work/?m=dsa#files']]],
    car: ['智能车库','car',[
      ['循迹视频','star','work/?m=car#videos'],
      ['智能车','car','work/?m=car'],
      ['调试相册','journal','work/?m=car#photos']]],
    essay: ['随笔','cup',[
      ['关于我','cat','about'],
      ['随笔本','journal','work/?m=essay'],
      ['点杯咖啡','cup','coffee']]],
    embodied: ['具身实验室','robot',[
      ['机器人操作','flask','notes/?id=diffusion-robot'],
      ['具身智能','robot','work/?m=embodied'],
      ['模仿学习','book','notes/?id=imitation']]],
    research: ['研究院','research',[
      ['医学影像','heart','work/?m=dsa'],
      ['研究课题','research','work/?m=research'],
      ['智能决策','planet','work/?m=rl']]],
    projects: ['项目档案馆','map'],
    profile: ['LGH 的家','cat']
  };
  const aliases={surgery:'dsa',course:'study'};
  function details(id) {
    const key=aliases[id] || id;
    return Object.hasOwn(rooms,key)?rooms[key]:rooms.projects;
  }
  function paint(el,id) {
    const key=aliases[id]||id;
    const index=sheets.findIndex(a=>a.includes(key));
    const sheet=index<0?1:index, frame=index<0?3:sheets[sheet].indexOf(key);
    el.className='room-picture atlas-'+sheet;
    el.style.backgroundPosition=(frame%2?'99.6%':'0.4%')+' '+(frame>1?'99.6%':'0.4%');
  }
  function stations(id) {
    const coords=layout[id]||[[300,310,635],[836,338,650],[1360,310,635]];
    return details(id)[2].map(([title,icon,action],i)=>{
      const [u,v,feet]=coords[i];
      return {id:'station-'+i,title,icon,action,marker:[u,v],zone:[u-165,v-40,330,feet-v-12],door:[u,feet]};
    });
  }
  function floor(points) {
    const lo=Math.min(...points.map(p=>p.door[1]));
    const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
    // Straight paths across the rug, then approach the selected piece of furniture.
    function edge(x) {
      const p=points.find(a=>Math.abs(a.door[0]-x)<124);
      return p?p.door[1]:Math.max(660,lo);
    }
    function canWalk(x,y) {return x>=162 && x<=1510 && y>=edge(x) && y<=853;}
    function route(x,y,u,v) {
      u=clamp(u,162,1510); v=clamp(v,edge(u),853);
      const safe=Math.max(660,lo);
      if(Math.abs(u-x)<110 && edge(x)===edge(u))return [[u,v]];
      return [[x,Math.max(y,safe)],[u,Math.max(v,safe)],[u,v]];
    }
    return {canWalk,route};
  }
  const layout={
    english: [[283,247,641],[886,342,645],[1430,310,659]],
    modeling:[[289,178,650],[858,379,672],[1430,237,651]],
    rl:      [[226,242,689],[859,172,658],[1461,318,681]],
    study:   [[255,282,655],[844,362,682],[1393,277,651]],
    lab:     [[269,203,674],[884,344,681],[1453,213,667]],
    dsa:     [[314,285,681],[842,212,697],[1378,260,660]],
    car:     [[294,298,678],[860,352,661],[1410,279,642]],
    essay:   [[387,320,648],[857,345,642],[1425,309,675]],
    embodied:[[229,210,658],[835,222,646],[1435,281,666]],
    research:[[270,324,664],[837,219,618],[1390,220,644]]
  };
  return {paint,details,stations,floor};
})();
