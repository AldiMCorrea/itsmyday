/* Musiquita de Navidad hecha en el navegador (Web Audio), sin archivos de audio.
   Villancicos tradicionales de dominio público: Jingle Bells (1857) y We Wish You a Merry Christmas (tradicional),
   tocados con cajita musical, bajo suave, colchón de acordes y cascabeles, con eco de sala.
   Villancicos.play() / stop() / toggle(); los navegadores solo dejan sonar después de un toque. */
(() => {
const N = (n) => { const m = /^([A-G])(#|b)?(\d)$/.exec(n); const s = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); return 440 * Math.pow(2, (s + (+m[3] + 1) * 12 - 69) / 12); };
// [nota, pulsos]; "-" = silencio
const JINGLE = { bpm: 150, beats: 4, bells: true, mel: [
  ["E5", 1], ["E5", 1], ["E5", 2], ["E5", 1], ["E5", 1], ["E5", 2], ["E5", 1], ["G5", 1], ["C5", 1.5], ["D5", .5], ["E5", 4],
  ["F5", 1], ["F5", 1], ["F5", 1.5], ["F5", .5], ["F5", 1], ["E5", 1], ["E5", 1], ["E5", .5], ["E5", .5], ["E5", 1], ["D5", 1], ["D5", 1], ["E5", 1], ["D5", 2], ["G5", 2],
  ["E5", 1], ["E5", 1], ["E5", 2], ["E5", 1], ["E5", 1], ["E5", 2], ["E5", 1], ["G5", 1], ["C5", 1.5], ["D5", .5], ["E5", 4],
  ["F5", 1], ["F5", 1], ["F5", 1.5], ["F5", .5], ["F5", 1], ["E5", 1], ["E5", 1], ["E5", .5], ["E5", .5], ["G5", 1], ["G5", 1], ["F5", 1], ["D5", 1], ["C5", 4]],
  bars: ["C", "C", "C", "C", "F", "C", "D", "G", "C", "C", "C", "C", "F", "C", "G", "C"] };
const WISH = { bpm: 112, beats: 3, pickup: 1, mel: [
  ["G4", 1], ["C5", 1], ["C5", .5], ["D5", .5], ["C5", .5], ["B4", .5], ["A4", 1], ["F4", 1], ["A4", 1], ["D5", 1], ["D5", .5], ["E5", .5], ["D5", .5], ["C5", .5], ["B4", 1], ["G4", 1], ["G4", 1],
  ["E5", 1], ["E5", .5], ["F5", .5], ["E5", .5], ["D5", .5], ["C5", 1], ["A4", 1], ["G4", .5], ["G4", .5], ["A4", 1], ["D5", 1], ["B4", 1], ["C5", 3]],
  bars: ["C", "F", "D", "G", "A", "F", "G", "C"] };
const CH = { C: ["C3", "E4", "G4"], F: ["F2", "A3", "C4"], G: ["G2", "B3", "D4"], D: ["D3", "F#4", "A4"], A: ["A2", "C4", "E4"] };
const SONGS = window.CANCIONES || [JINGLE, WISH, JINGLE]; // engine/anio-nuevo.js trae las suyas

let ctx = null, out = null, verb = null, timer = null, playing = false, song = 0, step = 0, nextT = 0, bar = 0;
function setup() {
  // iPhone: que suene aunque el celu esté en silencio (Safari 16.4+), como un video
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  // iPhone viejo: un sonido vacío dentro del toque "destraba" el audio
  try { const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0); } catch {}
  out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination);
  // eco de sala: respuesta al impulso hecha con ruido que se apaga
  verb = ctx.createConvolver(); const len = ctx.sampleRate * 2.6, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  verb.buffer = ir; const wet = ctx.createGain(); wet.gain.value = .32; verb.connect(wet).connect(out);
}
function voice(freq, t, dur, { type = "sine", vol = .2, attack = .005, decay = 1.4, detune = 0, send = .6 } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = freq; o.detune.value = detune;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(dur, decay));
  o.connect(g); g.connect(out); if (send) { const s = ctx.createGain(); s.gain.value = send; g.connect(s).connect(verb); }
  o.start(t); o.stop(t + Math.max(dur, decay) + .05);
}
function musicBox(freq, t) { // campanita: fundamental + parciales metálicos
  voice(freq, t, .1, { vol: .16, decay: 1.6 });
  voice(freq * 2, t, .1, { vol: .06, decay: .9, type: "triangle" });
  voice(freq * 4.2, t, .1, { vol: .025, decay: .35 });
  voice(freq * 2, t, .1, { vol: .03, decay: 1.2, detune: 7 });
}
let noise = null;
function bells(t, v = .05) { // cascabeles: ruido agudo muy corto
  if (!noise) { const b = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noise = b; }
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; f.type = "highpass"; f.frequency.value = 7000;
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .16); s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + .2);
}
function chord(name, t, len) { const [b, ...up] = CH[name]; voice(N(b), t, len * .9, { vol: .13, decay: len * .9, attack: .02, send: .2 }); up.forEach((n) => voice(N(n), t, len, { vol: .035, attack: .25, decay: len * 1.05, type: "triangle", send: .8 })); }

function schedule() {
  while (nextT < ctx.currentTime + .25) {
    const S = SONGS[song], spb = 60 / S.bpm;
    if (step === 0) { // arranca canción: armo la grilla de acordes por compás
      bar = 0; let t = nextT + (S.pickup ? S.pickup * spb : 0);
      S.bars.forEach((c, i) => { const bt = t + i * S.beats * spb; chord(c, bt, S.beats * spb); if (S.bells) for (let k = 0; k < S.beats * 2; k++) bells(bt + k * spb / 2, k % 2 ? .025 : .05); });
    }
    const [n, d] = S.mel[step]; if (n !== "-") musicBox(N(n), nextT);
    nextT += d * spb; step++;
    if (step >= S.mel.length) { step = 0; song = (song + 1) % SONGS.length; nextT += spb * 2; }
  }
}
window.Villancicos = {
  get playing() { return playing; },
  async play() {
    if (playing) return; if (!ctx) setup(); if (ctx.state !== "running") { const r = ctx.resume(); playing = true; try { await r; } catch {} playing = false; }
    playing = true; step = 0; nextT = ctx.currentTime + .15;
    out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(out.gain.value, ctx.currentTime); out.gain.linearRampToValueAtTime(.9, ctx.currentTime + 1.5);
    schedule(); timer = setInterval(schedule, 80);
  },
  stop() {
    if (!playing) return; playing = false; clearInterval(timer);
    out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(out.gain.value, ctx.currentTime); out.gain.linearRampToValueAtTime(0, ctx.currentTime + .6);
    setTimeout(() => { if (!playing) ctx.suspend(); }, 700);
  },
  toggle() { return playing ? (this.stop(), false) : (this.play(), true); },
};
})();
