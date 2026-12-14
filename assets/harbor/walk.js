/* Paths are in the 1672 × 941 map's natural coordinates, at the player's feet.
   Paint corridors onto a small navigation grid shared by clicks and keyboard. */
function createStreets(east) {
  const cell = 5, cols = 335, rows = 189;
  const land = new Uint8Array(rows * cols);
  const id = (x, y) => Math.round(y / cell) * cols + Math.round(x / cell);
  const xy = i => [i % cols * cell, Math.floor(i / cols) * cell];
  function road(radius, ...points) {
    for (let i = 2; i < points.length; i += 2) {
      const [x, y, u, v] = points.slice(i-2, i+2);
      const a = u-x, b = v-y;
      for (let j = Math.min(x,u)-radius; j <= Math.max(x,u)+radius; j+=cell) {
        for (let k = Math.min(y,v)-radius; k <= Math.max(y,v)+radius; k+=cell) {
          const f = Math.min(1, Math.max(0, ((j-x)*a + (k-y)*b)/(a*a+b*b)));
          if (Math.hypot(j-x-a*f, k-y-b*f) <= radius) land[id(j,k)] = 1;
        }
      }
    }
  }

  if (east) {
    // Two lawns on either side of the new campus are reserved for future doors.
    road(20, 60,745, 1605,745);
    road(38, 835,740, 835,605);
    road(32, 835,745, 835,850);
    road(16, 365,515, 460,550, 670,550, 740,590, 835,605, 935,590, 1010,550, 1200,550, 1310,510);
    road(17, 365,515, 345,495);
    road(18, 1310,510, 1320,490);
    road(16, 580,550, 560,500, 600,465, 690,420, 800,420);
    road(16, 1095,550, 1110,500, 1070,465, 960,420, 860,420);
    road(59, 835,405, 835,380);
    road(20, 610,740, 610,685, 535,630, 475,620, 290,620, 240,535);
    road(20, 1060,740, 1060,685, 1135,630, 1190,620, 1390,620, 1430,535);
    road(60, 200,635, 380,635);
    road(60, 1295,635, 1485,635);
  } else {
    // The seafront promenade, jetty and four sets of stairs.
    road(17, 70,765, 210,750, 360,745, 745,745, 1085,745, 1440,750, 1610,770);
    road(34, 790,760, 790,850);
    road(19, 205,750, 205,830);
    road(18, 1315,750, 1315,820);
    road(23, 355,740, 345,675, 330,650);
    road(14, 70,635, 300,650, 390,640, 435,630);
    road(24, 1100,745, 1100,680, 1120,635);
    road(25, 1420,745, 1440,660, 1490,645);
    road(12, 1350,635, 1420,645, 1570,645);
    // Plaza. Keep the fountain, flowerbeds and benches out of the walkable area.
    road(52, 720,710, 720,635);
    road(30, 610,625, 835,625);
    road(23, 610,625, 580,565, 580,495, 645,485);
    road(23, 830,625, 860,575, 860,480, 785,480);
    road(20, 630,480, 805,480);
    road(24, 675,480, 675,385);
    // Bookshop, upper terrace, observatory and the lighthouse path.
    road(14, 390,430, 335,430, 310,390, 275,380);
    road(12, 275,380, 175,370, 115,390, 80,460, 75,490, 20,545, 30,605, 80,635);
    road(15, 850,485, 915,430, 980,405, 1065,430, 1110,425, 1100,370);
    road(13, 1085,425, 1180,420, 1280,405, 1310,365, 1390,365, 1440,325, 1535,310);
    road(13, 1280,405, 1310,455, 1290,515, 1310,585, 1345,635);
    road(12, 1120,645, 1220,635, 1340,635);
  }

  const canWalk = (x,y) => land[id(x,y)] === 1;
  const cells = [];
  land.forEach((open, i) => { if (open) cells.push(i); });
  function nearest(x,y) {
    if (canWalk(x,y)) return id(x,y);
    let best, dist = Infinity;
    for (const i of cells) {
      const [a,b] = xy(i);
      const d = (x-a)**2+(y-b)**2;
      if (d < dist) { dist=d; best=i; }
    }
    return best;
  }
  function direct(i,j) {
    const [x,y] = xy(i), [a,b] = xy(j);
    const steps = Math.ceil(Math.hypot(a-x,b-y)/2);
    for (let n=1; n<steps; n++) {
      if (!canWalk(x+(a-x)*n/steps,y+(b-y)*n/steps)) return false;
    }
    return true;
  }
  function route(x,y,u,v) {
    const start = nearest(x,y), end = nearest(u,v);
    const prev = new Int32Array(land.length);
    const queue = [start];
    prev[start] = -1;
    for (let i=0; i<queue.length && !prev[end]; i++) {
      const p = queue[i];
      for (const n of [p-1,p+1,p-cols,p+cols,p-cols-1,p-cols+1,p+cols-1,p+cols+1]) {
        if (!land[n] || prev[n]) continue;
        prev[n] = p;
        queue.push(n);
      }
    }
    if (!prev[end]) return [];
    const reverse = [end];
    for (let i=end; i!==start; i=prev[i]) reverse.push(prev[i]);
    const result = [];
    for (let i=reverse.length-1; i>0;) {
      let k=0;
      while (k<i-1 && !direct(reverse[i], reverse[k])) k++;
      result.push(xy(reverse[k]));
      i=k;
    }
    return result;
  }
  return { route, canWalk };
}
