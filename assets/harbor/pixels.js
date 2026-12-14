/* Shared, hand-pixelled graphics. A dot is transparent. */
const Pixels = (() => {
  const colors = {
    X:'#362535', K:'#19182a', N:'#242439', B:'#393853', b:'#595578',
    w:'#fffdf2', W:'#fff5cb', p:'#ffdaac', P:'#eba579', c:'#fa8264',
    R:'#9c3337', r:'#e54732', o:'#ff8734', a:'#b65c2b', g:'#ffbf25', y:'#ffea65',
    t:'#744034', m:'#cf8b4c', n:'#f4bc68', e:'#158273', l:'#51c781', L:'#bde961',
    D:'#2e436c', d:'#2970ae', v:'#53bbec', V:'#a5e9fa', u:'#885cc5', U:'#d5acfc'
  };
  const drawings = {
    cup: [
      '.....X..X......','....X..X.......','.....X..X......','..XXXXXXXXXX...',
      '..XttaaaaatXXX.','..XwwwwwwwwXwX.','..XwwrrwrrwX.X.','..XWwrrrrrwXXX.',
      '..XpwwrrrwwX...','...XppWrwwX....','.XXXXXXXXXXXXX.','..XwwwwwwwwwX..','...XXXXXXXXX...'],
    robot: [
      '......XX......','.....XggX.....','......XX......','..XXXXXXXXXX..',
      '.XwwwwwwwwwwX.','.XwNNNNNNNNwX.','XvwNvVNNvVNwvX','XvwNvVNNvVNwvX',
      'XdwNNNNNNNNwdX','.XwwwwwwwwwwX.','..XvvvvvvvvX..','...XXXXXXXX...'],
    research: [
      '....XXXX......','..XXVwwvXX....','.XVwwwwwVvX...','.XwwVvvvvvX...',
      'XwwVvvvvvVdX..','XwVvvvvvVVdX..','XVvvvvVVVvdX..','XvvvvVVvvvdX..',
      '.XvvvVvvvdX...','.XdddddddXX...','..XXdddXXmoX..','....XXX..XmoX.',
      '..........XmoX','...........XX.'],
    ferry: [
      '......XX........','......XrrX......','......X.........','....XXXXXXX.....',
      '...XwwwwwwwX....','...XvXvvXvvX....','..XwwwwwwwwwX...','..XdddddddddX...',
      '.XXXXXXXXXXXXXXX','..XwwwwwwwwwwwX.','...XrrrrrrrrrX..','....XXXXXXXXX...','vvvVvvvVVvvvvvVV'],
    book: [
      '...XXXXXXXXX..','..XwwwwwwwwX..','.XpppppppppXX.',
      '.XXXXXXXXXXXrX','.XcXrrrrrrrXRX','.XrXrWWWWWrXRX',
      '.XrXrrrrrrrXRX','.XrXrWWWWrrXRX','.XrXrrrrrrrXRX',
      '.XrXrrrrrrrXRX','.XrXRRRRRRRXRX','.XXXXXXXXXXXX.'],
    math: [
      '.XXXXXXXXXX.','.XnnnnnnnnX.','.XwwwwwwnwX.','.XwwwwwwnwX.',
      '.XwwwwwwnwX.','.XVVVVVVVVX.','.XddddddddX.','.XdWWdWWdRX.',
      '.XddddddddX.','.XdWWdWWdRX.','.XddddddddX.','.XdWWdWWdRX.',
      '.XDDDDDDDDX.','.XXXXXXXXXX.'],
    planet: [
      '......XXXX......','....XXUUUUXX.XX.','...XUwwwUUUXXygX',
      '...XUwUUUuuXgygX','..XUUUUuuuuugX..','..XUUuuuuuygXuX.',
      '.XXuuuuyygXXuuX.','XnnnyygXXuuuubX.','XyygXXXuuuubbX..',
      '.XX.XuubbbbbX...','.....XXbbbXX....','.......XXX......'],
    journal: [
      '.XXXXX..XXXXX.','XwwwWpXXpWwwwX','XwpppwXXwpppwX','XwwwwwXXwwwwwX',
      'XwpppwXXwpppwX','XwwwwwXXwwwwwX','XwppwwXXwwppwX','XwwwwwXXwwwwwX',
      'XpppppXXpppppX','XeeeeeXXeeeeeX','.XXXXXrrXXXXX.','......XX......'],
    flask: [
      '....XXXXXX....','....XwVVVX....','.....XwvX.....','.....XwvX.....',
      '.....XwvX.....','....XwwVvX....','...XwwWwVVX...','..XllllllllX..',
      '..XlLllwlleX..','.XllwlleleeX..','.XlelllleeeX..','.XeeeeeeeeeX..',
      '..XXXXXXXXX...'],
    heart: [
      '..XXXX..XXXX..','.XcccrXXrrrrX.','XcwccrrrrrrrrX','XcwwrrrrrrrrrX',
      'XrrrrrrrrrrrRX','XrrrrrrrrrrRRX','.XrrrrrrrrRRX.','..XrrrrrrRRX..',
      '...XrrrrRRX...','....XrrRRX....','.....XRRX.....','......XX......'],
    car: [
      '....XXXXXXXX....','...XrrccrrrrX...','..XrXwwVXVVXrX..',
      '..XrXwVVXVvXrX..','.XrrXXXXXXXXrrX.','XcrrrrrrrrrrrrcX',
      'XyyrrrRRRRrrryyX','XwwrRXXXXXXRrwwX','XRRRRRwwwwRRRRRX',
      '.XXXXXXXXXXXXXX.','.XBBX......XBBX.','..XX........XX..'],
    star: [
      '......X......','.....XyX.....','.....XyX.....','....XyyyX....','XXXXywwwyXXXX',
      'XgyyyyyyyyygX','.XgyyyyyyygX.','..XgyyyyygX..','...XgyyygX...','..XgyyyyygX..',
      '..XgggXgggX..','..XgXX.XXgX..','..XX.....XX..'],
    map: [
      '.....XX.........','...XXylXX....XX.','.XXWyllllXXXXgX.','XWWyylLLlXXyygX.',
      'XLLyyXLLlXWWygX.','XLyWyXllyXyyyyX.','XyywyXyywXyLLyX.','XryyyXywwXlLLyX.',
      'XyrWrXrwyXLLyyX.','XwyrwXyywXLLygX.','XyywwXwywXyygXX.',
      'XWWyyXyyyXgXX...','XyyXX.XggXX.....','XXX....XX.......'],
    sun: [
      '.......a.......','..a....a....a..','...a.......a...','......aaa......','....aayggaa....',
      '....aywygga....','...aywyyggga...','aa.ayyygggoa.aa','...aygggggoa...',
      '....aggggoa....','....aaogoaa....','......aaa......','...a.......a...',
      '..a....a....a..','.......a.......'],
    moon: [
      '.....XXX......','...XXggX...a..','..XyygX...aya.','.XywgX.....a..','.XyygX........',
      'XywgX.........','XyygX.....a...','XyyggX........','XyygggXX....XX',
      '.XyyggggXXXXgX','.XgyyyggggggX.','..XggyyggggX..','...XXggggXX...','.....XXXX.....'],
    music: [
      '.........XXXX.','.....XXXXoooX.','...XXoooooggX.','...XggggXXXXX.','...XXXXX...X..',
      '...X.......X..','...X.......X..','...X.....XXX..','...X....XooX..',
      '.XXX....XggX..','XooX.....XX...','XggX..........','.XX...........'],
    mute: [
      '.........XXXX.','.....XXXXXXXX.','...XXXXXXXXXX.','...XXXXXXXXXX.','...XXXXX...X..',
      '...X.......X..','...X.......X..','...X.....XXX..','...X....X..r..',
      '.XXX....rr.rr.','XXXX.....rrr..','XXXX.....rrr..','.XX.....rr.rr.'],
    plus: ['....XX....','....XX....','....XX....','....XX....','XXXXXXXXXX','XXXXXXXXXX','....XX....','....XX....','....XX....','....XX....'],
    minus: ['XXXXXXXXXX','XXXXXXXXXX'],
    close: ['XX......XX','XXX....XXX','.XXX..XXX.','..XXXXXX..','...XXXX...','...XXXX...','..XXXXXX..','.XXX..XXX.','XXX....XXX','XX......XX'],
    focus: ['.....XX.....','...XXXXXX...','..X..XX..X..','.X........X.','.X...XX...X.','XXX.XXXX.XXX','XXX.XXXX.XXX','.X...XX...X.','.X........X.','..X..XX..X..','...XXXXXX...','.....XX.....'],
    pointer: ['XXXXXXXXXXX','XyyyyyyyyyX','.XywwwwwgX.','.XggggggoX.','..XggggoX..','...XggoX...','....XoX....','.....X.....'],
    mouse: ['..wwwww..','.www.wwww','wwww.wwww','wwww.wwww','wwww.wwww','w.......w','w.......w','w.......w','w.......w','w.......w','.w.....w.','..wwwww..'],
    hand: ['..ww.......','..ww.......','..ww.......','..ww.ww....','..ww.ww.ww.','..ww.ww.ww.','w.ww.ww.www','wwwwwwwwwww','.wwwwwwwwww','..wwwwwwww.','...wwwwwww.','...wwwwww..'],
    cat: [
      '..XX......XX..','..XoX....XoX..','..XooXXXXooX..','..XogoaoagoX..',
      '.XogggaggggoX.','.XggXggggXggX.','.XgwXwwwwXwgX.','.XwwwXwwXwwwX.',
      '..XwwwwwwwwX..','...XooooooX..X','..XoowwwwX..Xo','..XaoowwwoXXoX',
      '..XoogwwgoogX.','..XowXwwXoXX..','...XXXXXXX....']
  };

  const head = [
    '..........KK....KK....',
    '.......KKKBBKKKKK.....',
    '.....KKBBBBBBBBNKK....',
    '....KBBbbBBBBBBBBNK...',
    '...KBBbbBBBBNBBBBNNK..',
    '..KBBbBBBNBBNBBBNNNK..',
    '..KBBBBBNBBNNBNNNNNNK.',
    '.KNNBBBNNBNNNNNNNNNNK.',
    '.KNNBBNNNKNPNNKNNNNNK.',
    '..KNNNKNPpppKNppKNNK..',
    '..KNNKpppppppppppKNK..',
    '..KPKpppKKppppKKppKX..',
    '..KPKpppKKppppKKpppX..',
    '...XKpccppppppppccX...',
    '....XppppppXXpppppX...',
    '.....XXPPppppppPXX....',
    '....XaoXXXXXXXXrrX....',
    '...XgXrrrrrooorRRX....',
    '..XggXRRrrrrrRRXogX...',
    '..XggXddXRRRXddXggX...'
  ];
  const torso = [
    '..XaaXddvdWdVddXagX...',
    '..XaaXddvdWdvddXagX...',
    '...XXdddvgggvdddXX....',
    '....XpXDDDDDDDXpX.....',
    '.....XXNNNNNNNXX......'
  ];
  const back = head.slice(0,8).concat([
    '.KNNBBNNNNNNNNNNNNNNK.',
    '..KNNNNNNNNNNNNNNNNK..',
    '..KNNNNNNNNNNNNNNNNK..',
    '..KPKNNNNNNNNNNNNKPX..',
    '..KPKNNNNNNNNNNNNKPX..',
    '...XKNNNNNNNNNNNNKX...',
    '....XNNNNNNNNNNNNX....',
    '.....XXNNNNNNNNXX.....',
    '....XaoXXXXXXXXrrX....',
    '...XgXrrroooooorrX....',
    '..XggXaaaXXXXaaaXgX...',
    '..XggXaggWyygggaXgX...',
    '..XaaXaggggggggaXaX...',
    '..XaaXammmtWmmmaXaX...',
    '...XXaagggtggggaXX....',
    '....XpXaaaaaaaXpX.....',
    '.....XXNNNNNNNXX......'
  ]);
  const feet = [
    ['......KNNKKNNNK.......','......XttXXtttX.......','......XXXX.XXXX.......'],
    ['......KNNKKNNNK.......','.....XtttX.KKK........','.....XXXXX............'],
    ['......KNNKKNNNK.......','.......KKK.XtttX......','...........XXXXX......']
  ];
  drawings.face = head;
  feet.forEach((legs, i) => {
    drawings['hero'+i] = head.concat(torso, legs);
    drawings['back'+i] = back.concat(legs);
  });

  const cache = {};
  function icon(name) {
    if (cache[name]) return cache[name];
    const rows = drawings[name];
    const w = Math.max(...rows.map(r => r.length));
    const paths = {};
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length;) {
        const key = row[x];
        let end = x+1;
        while (row[end] === key) end++;
        if (key !== '.') (paths[key] ??= []).push('M'+x+' '+y+'h'+(end-x)+'v1H'+x+'z');
        x = end;
      }
    });
    return cache[name] = '<svg aria-hidden="true" viewBox="0 0 '+w+' '+rows.length+'" shape-rendering="crispEdges">'+
      Object.entries(paths).map(([key, path]) => '<path fill="'+colors[key]+'" d="'+path.join('')+'"/>').join('')+'</svg>';
  }
  return icon;
})();
