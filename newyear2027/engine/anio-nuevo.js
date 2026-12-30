/* IT'S MY DAY · Año Nuevo. Se carga antes de navidad.js y le cambia textos, cielo, 3D y secciones (window.SKIN).
   Lo propio: fuegos artificiales, "2027" en globos dorados con champán que se descorcha, las 12 uvas con sus
   predicciones, el deseo que explota en el cielo y la cuenta de los últimos 10 segundos.
   Probar la cuenta: ?cuenta=1 (arranca a 13 segundos de la medianoche). */
(() => {
const $ = (s) => document.querySelector(s), YEAR = 2027, esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const GOLD = ["#f3d58c", "#e2b04a", "#fff4d6", "#f2a0ae", "#9fc4ff"];
let api = null, lang = "es", still = false;

/* Auld Lang Syne (tradicional, dominio público) */
const mel = [["G4", 1],
  ["C5", 1.5], ["C5", .5], ["C5", 1], ["E5", 1], ["D5", 1.5], ["C5", .5], ["D5", 1], ["E5", 1], ["C5", 1.5], ["C5", .5], ["E5", 1], ["G5", 1], ["A5", 3], ["A5", 1],
  ["G5", 1.5], ["E5", .5], ["E5", 1], ["C5", 1], ["D5", 1.5], ["C5", .5], ["D5", 1], ["E5", 1], ["C5", 1.5], ["A4", .5], ["A4", 1], ["G4", 1], ["C5", 3], ["A5", 1],
  ["G5", 1.5], ["E5", .5], ["E5", 1], ["C5", 1], ["D5", 1.5], ["C5", .5], ["D5", 1], ["A5", 1], ["G5", 1.5], ["E5", .5], ["E5", 1], ["G5", 1], ["A5", 3], ["C6", 1],
  ["G5", 1.5], ["E5", .5], ["E5", 1], ["C5", 1], ["D5", 1.5], ["C5", .5], ["D5", 1], ["E5", 1], ["C5", 1.5], ["A4", .5], ["A4", 1], ["G4", 1], ["C5", 3]];
const bars = ["C", "G", "C", "F", "C", "G", "F", "C", "C", "G", "C", "F", "C", "G", "F", "C"];
window.CANCIONES = [{ bpm: 88, beats: 4, pickup: 1, mel, bars }, { bpm: 126, beats: 4, pickup: 1, bells: true, mel, bars }];

/* ---------- cielo: cohetes, estallidos y deseos escritos con chispas ---------- */
const rockets = [], sparks = []; let nextR = 0, show = 0, S = { W: innerWidth, H: innerHeight };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
function burst(x, y, big = 1) {
  const c = pick(GOLD), c2 = pick(GOLD), n = Math.round(64 * big), ring = Math.random() < .3;
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random() * .1, v = (ring ? 1 : .35 + Math.random() * .75) * 3.6 * big;
    sparks.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: i % 3 ? c : c2, t: 0, d: 70 + Math.random() * 40, w: 1.6 }); }
}
function launch(x = S.W * (.12 + Math.random() * .8), y = S.H * (.12 + Math.random() * .3), boom) {
  const v = Math.sqrt(2 * .09 * (S.H - y)); rockets.push({ x, y: S.H + 6, vx: 0, vy: -v, ty: y, boom: boom || (() => burst(x, y, .75 + Math.random() * .5)) });
}
/* el texto se dibuja en un canvas aparte y cada punto pasa a ser una chispa que vuela a su lugar */
function wordBurst(text) {
  const W = S.W, k = document.createElement("canvas"), x = k.getContext("2d"), max = Math.min(W * .88, 860); let fs = Math.min(84, W / 6.5), lines;
  const wrap = () => { x.font = `600 ${fs}px Outfit, sans-serif`; lines = []; let l = ""; for (const w of text.split(/\s+/)) { if (x.measureText(l + " " + w).width > max && l) { lines.push(l); l = w; } else l = l ? l + " " + w : w; } lines.push(l); };
  wrap(); while (fs > 20 && (lines.length > 4 || lines.some((l) => x.measureText(l).width > max))) { fs -= 4; wrap(); }
  k.width = W; k.height = Math.ceil(lines.length * fs * 1.2 + 20); x.font = `600 ${fs}px Outfit, sans-serif`; x.textAlign = "center"; x.textBaseline = "top"; lines.forEach((l, i) => x.fillText(l, W / 2, 8 + i * fs * 1.2));
  const d = x.getImageData(0, 0, k.width, k.height).data, cy = S.H * .36, y0 = cy - k.height / 2; let pts = []; const g = fs > 50 ? 4 : 3;
  for (let j = 0; j < k.height; j += g) for (let i = 0; i < k.width; i += g) if (d[(j * k.width + i) * 4 + 3] > 128) pts.push([i, y0 + j]);
  const cut = Math.max(1, pts.length / 3200); for (let q = 0; q < pts.length; q += cut) { const [tx, ty] = pts[Math.floor(q)]; sparks.push({ x: W / 2, y: cy, tx, ty, c: pick(GOLD.slice(0, 3)), t: -Math.random() * 8, d: 330 + Math.random() * 60, w: g * .5, ph: Math.random() * 6 }); }
  burst(W / 2, cy, 1.5);
  // oscurece la página un ratito para que el deseo se lea solo (tocar lo cierra)
  $("#cielo")?.remove(); const v = document.createElement("div"); v.id = "cielo"; document.body.append(v);
  const off = () => { v.classList.add("va"); setTimeout(() => v.remove(), 900); }; v.onclick = () => { for (const s of sparks) if (s.tx !== undefined) s.t = Math.max(s.t, s.d - 60); off(); }; setTimeout(off, 5600);
}
function sky(cx, W, H, night, noMove) {
  S = { W, H }; if (noMove) { rockets.length = 0; for (const s of sparks) if (s.tx) { cx.fillStyle = s.c; cx.fillRect(s.tx, s.ty, s.w * 2, s.w * 2); if (++s.t > s.d) s.t = 9999; } for (let i = sparks.length - 1; i >= 0; i--) if (!sparks[i].tx || sparks[i].t > 9000) sparks.splice(i, 1); return; }
  const now = performance.now(), hero = scrollY < H * .6;
  if (now > nextR && (hero || now < show)) { launch(); nextR = now + (now < show ? 170 + Math.random() * 260 : 1900 + Math.random() * 2200); }
  cx.lineCap = "round"; if (night) cx.globalCompositeOperation = "lighter";
  for (let i = rockets.length - 1; i >= 0; i--) { const r = rockets[i]; r.vy += .09; r.y += r.vy; cx.globalAlpha = .9; cx.strokeStyle = night ? "#ffe3a3" : "#c08a24"; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(r.x, r.y + 16); cx.lineTo(r.x, r.y); cx.stroke(); if (r.vy > -1.2 || r.y <= r.ty) { rockets.splice(i, 1); r.boom(); } }
  for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.t++; if (s.t > s.d) { sparks.splice(i, 1); continue; } if (s.t < 0) continue;
    if (s.tx !== undefined) { if (s.t < s.d - 70) { s.x += (s.tx - s.x) * .09; s.y += (s.ty - s.y) * .09; } else { s.y += (s.t - s.d + 70) * .05; }
      cx.globalAlpha = Math.min(1, (s.d - s.t) / 60) * (.72 + .28 * Math.sin(s.t * .2 + s.ph)); cx.fillStyle = s.c; cx.beginPath(); cx.arc(s.x, s.y, s.w, 0, 6.3); cx.fill(); continue; }
    s.px = s.x; s.py = s.y; s.vx *= .965; s.vy = s.vy * .965 + .035; s.x += s.vx; s.y += s.vy; const f = 1 - s.t / s.d;
    cx.globalAlpha = f * (night ? .95 : .8); cx.strokeStyle = night ? s.c : ({ "#fff4d6": "#b9842a", "#f3d58c": "#c8952f" })[s.c] || s.c; cx.lineWidth = s.w * (.5 + f * .7); cx.beginPath(); cx.moveTo(s.px - s.vx * 2, s.py - s.vy * 2); cx.lineTo(s.x, s.y); cx.stroke(); }
  cx.globalCompositeOperation = "source-over"; cx.globalAlpha = 1;
}
const party = (ms) => { show = performance.now() + ms; nextR = 0; };

/* ---------- campanada (Web Audio) ---------- */
let ac = null;
function bell(f = 523) { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const t = ac.currentTime; [[1, .16, 1.8], [2.01, .07, 1.2], [2.76, .05, .8], [5.4, .02, .4]].forEach(([k, v, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); }); } catch {} }

/* ---------- las 12 uvas ---------- */
const GRAPES = {
  es: [["Enero", "Vas a decir “el lunes arranco”. No se aclara qué lunes."], ["Febrero", "Alguien de esta mesa se gana unos días extra de descanso."], ["Marzo", "Encontrás plata en un pantalón que no usabas."], ["Abril", "Un mensaje inesperado te alegra la semana."], ["Mayo", "Asado improvisado. Sale mejor que los planeados."], ["Junio", "Te animás a eso que venís pateando."], ["Julio", "Sobremesa récord: arranca al mediodía y termina de noche."], ["Agosto", "Una buena noticia llega un martes cualquiera."], ["Septiembre", "Flores, sol y ganas de salir a todos lados."], ["Octubre", "Un viaje. Largo o cortito, pero con buena música."], ["Noviembre", "Mirás para atrás y ves todo lo que lograste."], ["Diciembre", "Otra vez todos juntos en esta mesa."]],
  en: [["January", "You'll say “I start on Monday”. Nobody knows which one."], ["February", "Someone at this table gets a few extra days off."], ["March", "You find money in pants you never wear."], ["April", "An unexpected text makes your week."], ["May", "A last-minute barbecue beats every planned one."], ["June", "You finally do that thing you keep putting off."], ["July", "Record-long lunch: it starts at noon and ends at night."], ["August", "Good news shows up on a random Tuesday."], ["September", "Sunshine, and you want to be everywhere."], ["October", "A trip. Long or short, but with great music."], ["November", "You look back and see how much you did."], ["December", "All of us together at this table again."]] };
const L = {
  es: { uT: "Las <i>12 uvas</i>", uP: "Una por cada campanada. Tocá una uva, pedí un deseo y mirá qué te trae ese mes.", uN: (n) => n === 12 ? "¡Las 12! Que se cumpla todo 🍇" : `${n} de 12`, uS: "Tocá la primera uva", uR: "Empezar de nuevo",
    wT: "Tu deseo, <i>al cielo</i>", wP: "Escribilo y miralo explotar entre los fuegos artificiales. No se guarda en ningún lado: queda entre vos y el cielo.", wL: "Mi deseo para el 2027", wH: ["Viajar más", "Salud para todos", "Animarme", "Más domingos así"], wB: "Lanzarlo 🎆", fin: "¡Feliz 2027!", x: "Cerrar" },
  en: { uT: "The <i>12 grapes</i>", uP: "One for each chime. Tap a grape, make a wish and see what that month brings you.", uN: (n) => n === 12 ? "All 12! May they all come true 🍇" : `${n} of 12`, uS: "Tap the first grape", uR: "Start again",
    wT: "Your wish, <i>in the sky</i>", wP: "Write it and watch it burst among the fireworks. It isn't saved anywhere: it stays between you and the sky.", wL: "My wish for 2027", wH: ["Travel more", "Health for everyone", "Be brave", "More Sundays like this"], wB: "Launch it 🎆", fin: "Happy 2027!", x: "Close" } };
const POS = [[22, 24], [42, 20], [62, 21], [81, 27], [30, 42], [51, 40], [71, 44], [37, 60], [58, 61], [77, 62], [47, 79], [66, 80]];
const eaten = new Set();
const extra = (l) => `<section id="uvas"><div class="split">
  <div class="reveal"><h2>${L[l].uT}</h2><p class="lead">${L[l].uP}</p><div class="pred" id="pred" aria-live="polite"><p>${L[l].uS}</p></div><p class="small" id="uvaN">${eaten.size ? L[l].uN(eaten.size) : ""}</p></div>
  <div class="racimo reveal"><svg viewBox="0 0 100 24" aria-hidden="true"><path d="M52 24C50 15 54 8 60 3" fill="none" stroke="#7a5a32" stroke-width="2.6" stroke-linecap="round"/><path d="M54 14C40 2 24 4 18 13c10-1 12 6 21 4 6-1 10-2 15-3Z" fill="#5f8a4c"/><path d="M53 15C44 11 34 11 22 12" fill="none" stroke="#466b38" stroke-width=".8"/></svg>
    ${POS.map(([x, y], i) => `<button class="uva${eaten.has(i) ? " no" : ""}" data-uva="${i}" style="left:${x}%;top:${y}%;--i:${i}" aria-label="${GRAPES[l][i][0]}"><span>${i + 1}</span></button>`).join("")}</div></div></section>`;
const wish = (l) => `<section id="deseo" class="alt"><div class="reveal"><h2>${L[l].wT}</h2><p class="lead">${L[l].wP}</p>
  <form id="deseoF"><label for="deseoI">${L[l].wL}</label><div class="lanza"><input id="deseoI" maxlength="60" required autocomplete="off" placeholder="${L[l].wH[0]}"><button class="btn red">${L[l].wB}</button></div></form>
  <div class="ideas">${L[l].wH.map((h) => `<button type="button" class="pill" data-idea="${esc(h)}">${h}</button>`).join("")}</div></div></section>`;
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-uva]"), d = e.target.closest("[data-idea]");
  if (d) { $("#deseoI").value = d.dataset.idea; $("#deseoF").requestSubmit(); return; }
  if (e.target.closest("[data-cerrar]")) { $("#final")?.remove(); return; }
  if (e.target.closest("[data-otra]")) { eaten.clear(); document.querySelectorAll(".uva").forEach((u) => u.classList.remove("no")); $("#pred").innerHTML = `<p>${L[lang].uS}</p>`; $("#uvaN").textContent = ""; return; }
  if (!g || g.classList.contains("no")) return;
  const i = +g.dataset.uva, [m, p] = GRAPES[lang][i]; eaten.add(i); g.classList.add("no"); bell(523 * Math.pow(2, (eaten.size % 5) / 12));
  $("#pred").innerHTML = `<b>${m}</b><p>${p}</p>`; $("#uvaN").innerHTML = L[lang].uN(eaten.size) + (eaten.size === 12 ? ` <button class="btn sm" data-otra>${L[lang].uR}</button>` : "");
  const r = g.getBoundingClientRect(); if (eaten.size === 12) { api?.confetti(S.W / 2, S.H / 2, 160); party(5000); } else burst(r.left + r.width / 2, r.top + r.height / 2, .55);
});
/* en captura: navidad.js también escucha submit */
document.addEventListener("submit", (e) => { if (e.target.id !== "deseoF") return; e.preventDefault(); e.stopPropagation(); const i = $("#deseoI"), v = i.value.trim(); if (!v) return; i.value = ""; i.blur(); bell(392);
  if (still) wordBurst(v); else launch(S.W / 2, S.H * .36, () => wordBurst(v)); }, true);

/* ---------- medianoche: los últimos 10 segundos en grande ---------- */
const midnight = () => new Date(window.XMAS?.count || `${YEAR}-01-01T00:00:00-03:00`) - Date.now(); let last = null, done = false;
setInterval(() => { const ms = midnight(), s = Math.ceil(ms / 1000);
  if (s > 10 || ms < -60000 || done) return; let f = $("#final");
  if (s > 0) { if (s === last) return; last = s; if (!f) { f = document.createElement("div"); f.id = "final"; document.body.append(f); } f.innerHTML = `<b>${s}</b>`; bell(440); }
  else { done = true; f ||= document.body.appendChild(Object.assign(document.createElement("div"), { id: "final" })); f.innerHTML = `<strong>${L[lang].fin}</strong><button class="btn" data-cerrar>${L[lang].x}</button>`; for (let i = 0; i < 6; i++) setTimeout(() => bell(523), i * 420); party(60000); api?.confetti(S.W / 2, S.H / 2, 220); }
}, 200);

window.SKIN = {
  themeKey: "imd_anio_theme", themeColor: ["#fbf6ea", "#07080f"], confetti: ["#e2b04a", "#f3d58c", "#fff4d6", "#d9d9e3", "#f2a0ae"], wraps: ["#1b1d2e", "#a87a24", "#6d2338", "#2a3a66", "#4a4a55"],
  host: "/newyear2027/anfitrion.html", icon: "🥂", navIcon: "🎆", nightIcon: "🌙", kicker: { es: "Año Nuevo 2027", en: "New Year 2027" }, sky, extra, wish,
  after(o) { api = o; lang = o.lang; still = o.still; },
  pop() { party(1600); },
  t: {
    es: { nav: ["Regalos", "Canasta", "La mesa", "Amigo invisible"], day: "Día", night: "Noche", merry: "¡Feliz 2027! 🥂", clockNote: "Para el brindis faltan", tap: "Tocá la botella para descorchar", music: "Música de Año Nuevo",
      potT: "Cena a la <i>canasta</i>", potP: "Escribí lo que vas a llevar y mirá qué trae cada uno.", freeL: "¿Qué llevás?", freePh: "Escribí tu plato o bebida", freeC: "Es para…", freeB: "Sumarlo a la mesa", freeE: "La mesa está vacía. ¡Arrancá vos! 🥂", freeN: (n) => n ? (n === 1 ? "Ya hay 1 cosa en la mesa" : `Ya hay ${n} cosas en la mesa`) : "", tableP: "Todos los que brindan juntos y lo que trae cada uno.", seated: (p) => `Somos ${p}`, rsvpP: "Así sabemos cuántas copas poner para el brindis.",
      steps: [["Pedí tu regalo", "Cada uno suma lo que le encantaría para empezar el año, con el link de la tienda."], ["Nadie sabe de quién es", "Todos los deseos van a la mesa misteriosa. Nadie ve quién pidió qué."], ["El amigo invisible lo revela", "Abrís tu link, descubrís a quién le regalás y qué pidió."]],
      ownB: "Panel del anfitrión 🥂", demoB: "Armar la mía 🥂" },
    en: { nav: ["Gifts", "Potluck", "The table", "Secret Friend"], day: "Day", night: "Night", merry: "Happy 2027! 🥂", clockNote: "Time left until the toast", tap: "Tap the bottle to pop it", music: "New Year music",
      potP: "Write what you're bringing and see what everyone else brings.", freeL: "What are you bringing?", freePh: "Write your dish or drink", freeC: "It's for…", freeB: "Add to the table", freeE: "The table is empty. You go first! 🥂", freeN: (n) => n ? (n === 1 ? "1 thing on the table so far" : `${n} things on the table so far`) : "", tableP: "Everyone toasting together, and what each one brings.", seated: (p) => `${p} of us`, rsvpP: "So we know how many glasses to set for the toast.",
      steps: [["Ask for your gift", "Each person adds what they'd love to start the year with, with the store link."], ["Nobody knows whose it is", "All the wishes go to the mystery table. Nobody sees who asked for what."], ["Secret Friend reveals it", "Open your link and find out who you got and what they want."]],
      ownB: "Host panel 🥂", demoB: "Make mine 🥂" } },
};
})();
