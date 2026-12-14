/* A quiet, local Web Audio loop. No audio context before opt-in. */
const HarborMusic = (() => {
  const chords = [[48,55,60,64],[43,55,59,62],[45,52,55,60],[41,48,55,57],
                  [40,52,55,59],[45,52,57,60],[41,48,55,57],[43,50,55,59]];
  const tune = [76,79,83,81,79,74,71,74,72,76,79,83,81,76,72,0,
                71,74,79,76,72,76,81,0,77,81,84,76,74,71,67,0];
  let context, bus, timer, beat = 0, next = 0;
  function tone(note, start, volume, duration, type='sine') {
    if (!note) return;
    const osc = context.createOscillator(), gain = context.createGain();
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((note-69)/12);
    osc.connect(gain).connect(bus);
    gain.gain.setValueAtTime(0,start);
    gain.gain.linearRampToValueAtTime(volume,start+0.028);
    gain.gain.exponentialRampToValueAtTime(0.0001,start+duration);
    osc.start(start);
    osc.stop(start+duration+0.01);
  }
  function schedule() {
    next = Math.max(next,context.currentTime);
    while (next < context.currentTime+0.18) {
      const triad = chords[Math.floor(beat / 8)];
      const degree = [0,1,2,1,3,2,1,2][beat%8];
      tone(triad[degree],next,degree===0 ? 0.08 : 0.035,1.2);
      if (beat%2===0) tone(tune[beat/2],next,0.038,1.45,'triangle');
      beat = (beat+1)%64;
      next += 0.255;
    }
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    if (context) context.suspend();
  }
  function start() {
    if (!context) {
      context = new AudioContext();
      bus = context.createGain();
      bus.connect(context.destination);
    }
    context.resume();
    schedule();
    timer = setInterval(schedule,100);
  }
  function chime() {
    if (!timer) return;
    [76,79,84].forEach((note,i) => tone(note,context.currentTime+i*0.08,0.05,0.5));
  }
  return { start,pause,chime };
})();
