/* IT'S MY DAY · Navidad: regalos secretos + amigo invisible, cena a la canasta, la mesa con los invitados y asistencia.
   Datos en window.XMAS (events/navidad-demo.js). En la demo todo queda en este navegador (backend.js).
   Regalos: cada uno carga lo que quiere, con su link. En la página nadie ve de quién es cada deseo.
   Amigo invisible sin servidor: el sorteo se hace acá y cada link ?ai=... trae adentro a quién le regala esa persona
   y lo que pidió (ofuscado, no cifrado: es para jugar en familia). */
(() => {
const X = window.XMAS, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const ls = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const params = new URLSearchParams(location.search);
let lang = params.get("lang") || ls.get("imd_lang") || "es"; // por defecto en español; EN con el botón o ?lang=en
if (!["en", "es"].includes(lang)) lang = "es";
let night = (params.get("theme") || ls.get(window.SKIN?.themeKey || "imd_xmas_theme") || (X.theme === "summer" ? "summer" : "snow")) === "snow";
const db = X.live ? SUPA.event(X.code) : makeBackend(X.slug, X.demo ? X.seed : {});
const country = X.detectCountry ? guessCountry(X.country) : X.country, store = STORES[country] || STORES.US;
const MAXW = 5;
let g3d = null;

const T = {
  en: { nav: ["Gifts", "Potluck", "The table", "Secret Santa"], day: "Summer", night: "Snow",
    days: "days", hours: "hours", min: "min", sec: "sec", merry: "Merry Christmas! 🎄",
    cta: "Ask for your gift 🎁", drawCta: "Secret Santa", tap: "Tap a gift · drag to spin",
    giftToast: (w) => `🎁 Someone asked for: ${w}. Whose could it be? 🤫`,
    howT: "This year, <i>no socks</i>", howP: "Everybody gets something they actually want, from grandma to the youngest.",
    steps: [["Ask for your gift", "Each person adds what they'd love, with the store link. The kids write it as a letter to Santa."], ["Nobody knows whose it is", "All the wishes go to the mystery table. Nobody sees who asked for what."], ["Secret Santa reveals it", "Open your link, find out who you got and what they want, and buy it in one tap."]],
    giftsT: "Ask for your <i>gift</i>", giftsP: "Tap your name and add what you'd love, with its link. Only you see your list here.",
    who: "Who are you?", done: (a, b) => `${a} of ${b} already asked for their gift`, myList: (n) => `Your list, ${n}`, letter: (n) => `Dear Santa: this year I was really good. Love, ${n} ✏️`,
    age: (a) => `${a} years old`, addName: "What would you love?", addLink: "Store link (Mercado Libre, Amazon…)", addPrice: "Approx. price (optional)", add: "Add to my list",
    added: "Added! It's a secret now 🤫", removed: "Removed", remove: "Remove", linkNeeded: "Paste the store link (it starts with https://)", full: `Up to ${MAXW} wishes each`, pickMe: "First tap your name ☝️", mine: "Yours",
    mysteryT: "The <i>mystery</i> table", mysteryP: "Everything the family asked for. Whose is each one? You'll find out with the Secret Santa.", whose: "Whose? 🤫",
    see: (s) => `Buy ↗`, at: (s) => `on ${s}`,
    affML: "Some links are Mercado Libre affiliate links: if you buy, IT'S MY DAY may earn a commission at no extra cost to you.",
    affAMZ: "As an Amazon Associate we earn from qualifying purchases.",
    potT: "Potluck <i>dinner</i>", potP: "Tap what you're bringing so we don't end up with four panettones.", left: (n) => n ? `${n} things still missing` : "Everything's covered! 🎉",
    cats: { start: "Starters", main: "Mains", side: "Sides", dessert: "Desserts", drink: "Drinks", deco: "Decor & things we need", extra: "Ice & extras" },
    bring: "I'll bring it", drop: "Not anymore", other: "+ Bring something else", otherPh: "What are you bringing?", brought: (d) => `Done! You're bringing ${d} 🙌`, dropped: "Removed",
    talk: (n) => `Talk to ${n}`, music: "Christmas music", whereT: "Where is <i>it?</i>", whereP: "See you there!", directions: "Get directions", openMap: "Open in Google Maps ↗", ownT: "Want one for <i>your family?</i>", ownP: "Fill in the host panel: party details, the potluck and who plays Secret Santa. Your page is ready within 24 hours and we let you know by email.", ownB: "Host panel 🎄", demoT: "✨ This is a sample page. <b>Make one for your family, free</b> for the first 100 families", demoB: "Make mine 🎄", promo: "🎁 Free for the first 100 families",
    letterT: "Write a letter to <i>Santa</i>", letterP: "Tell him how you behaved this year (or not 😅) and what you'd love. It goes straight to the North Pole.",
    letterL: "Your letter", signL: "Signed", sendL: "Send to the North Pole ✉️", sentL: "On its way to the North Pole 🛷", moreL: "Write another one", letterOk: "Santa got your letter 🎅",
    sample: { text: "Dear Santa,\nI know I behaved terribly this year and I probably deserve a lump of coal. But I'm SO tired of getting socks every single year, so let's make a deal: this year you give me something cool and I'll be good next year.\nLove you lots.", sign: "Valentina" }, ho: "Ho ho ho!", liveGiftsT: "The <i>gifts</i>", liveCta: "See the gifts 🎁", liveGifts: "Everyone picks up to 5 gifts from their personal link. Nobody knows who asked for what.", roulette: (n, f) => `🎡 <b>The Secret Santa wheel spins once all ${n} have picked their gifts.</b> ${f ? `${f} to go.` : "Everyone is in! Spinning soon."}`, liveWait: (k, n) => `The Secret Santa wheel spins once everyone has picked their gifts. <b>${k} of ${n} have picked</b> 🎁<br>Pick yours from your personal link (it came by WhatsApp).`, liveAI: "The names are already drawn 🎩 Open your personal link (the same one you used to pick your gifts) to find out who you're giving to and choose one of their 5 gifts.", yourName: "Your name", namePh: "e.g. Aunt Marta", needName: "Write your name first ✍️",
    tableT: "The <i>table</i>", tableP: "Everyone who's coming, and what each one brings.", seatMe: "Save me a seat", plusOne: (n) => `with ${n}`,
    rsvpT: "Are you <i>coming?</i>", rsvpP: "So grandma knows how many chairs to set.", yes: "Yes, I'm coming", no: "Can't make it", how: "How many of you?", send: "Send",
    thanks: "Got it! Your seat is ready 💛", sorry: "We'll miss you 💛", going: (p) => p === 1 ? "1 person coming" : `${p} people coming`,
    aiT: "Secret <i>Santa</i>", aiP: "Draw names here and send each person a private link. Nobody sees who got whom, not even you. Each link reveals who you're giving to and what they asked for.",
    names: "Who's playing?", namesS: "One name per line", avoid: "Who shouldn't get each other?", avoidS: "Couples or siblings, one pair per line: Mom - Dad",
    budget: "Budget", date: "Gift exchange", draw: "🎩 Draw names", redraw: "Draw again", drawing: "Mixing names…",
    need3: "You need at least 3 people", cant: "Can't draw with those rules. Remove a pair and try again.",
    ready: "Done! Send each person their link:", copy: "Copy", copied: "Link copied ✨", wa: "WhatsApp",
    noPeek: "Don't open other people's links 😉", waMsg: (n, t, l) => `🎁 ${n}, here's your Secret Santa for "${t}": ${l}\nDon't show it to anyone 🤫`,
    hi: (n) => `Hi, ${n}!`, yourSS: "Your Secret Santa is…", tapGift: "Tap the gift to open it", keep: "Shh, it's a secret 🤫",
    theyWant: (n) => `${n} asked for`, ideas: "They didn't ask for anything yet. Some ideas:", ideaQ: ["christmas gift for her", "christmas gift for him", "funny christmas gift", "cozy gift"],
    ideaL: ["For her", "For him", "Something funny", "Something cozy"], back: "Back to the family page", bad: "This link doesn't work. Ask the organizer for a new one.", made: "Made with" },
  es: { nav: ["Regalos", "Canasta", "La mesa", "Amigo invisible"], day: "Verano", night: "Nieve",
    days: "días", hours: "horas", min: "min", sec: "seg", merry: "¡Feliz Navidad! 🎄",
    cta: "Pedí tu regalo 🎁", drawCta: "Amigo invisible", tap: "Tocá un regalo · arrastrá para girar",
    giftToast: (w) => `🎁 Alguien pidió: ${w}. ¿De quién será? 🤫`,
    howT: "Este año, <i>cero medias</i>", howP: "Todos reciben algo que de verdad les gusta, de la abuela al más chico.",
    steps: [["Pedí tu regalo", "Cada uno suma lo que le encantaría, con el link de la tienda. Los chicos lo escriben como carta a Papá Noel."], ["Nadie sabe de quién es", "Todos los deseos van a la mesa misteriosa. Nadie ve quién pidió qué."], ["El amigo invisible lo revela", "Abrís tu link, descubrís a quién le regalás y qué pidió, y lo comprás en un toque."]],
    giftsT: "Pedí tu <i>regalo</i>", giftsP: "Tocá tu nombre y sumá lo que te encantaría, con su link. Acá tu lista la ves solo vos.",
    who: "¿Quién sos?", done: (a, b) => `${a} de ${b} ya pidieron su regalo`, myList: (n) => `Tu lista, ${n}`, letter: (n) => `Querido Papá Noel: este año me porté re bien. Te quiere, ${n} ✏️`,
    age: (a) => `${a} años`, addName: "¿Qué te encantaría?", addLink: "Link de la tienda (Mercado Libre, Amazon…)", addPrice: "Precio aproximado (opcional)", add: "Sumar a mi lista",
    added: "¡Sumado! Ahora es secreto 🤫", removed: "Lo sacamos", remove: "Sacar", linkNeeded: "Pegá el link de la tienda (empieza con https://)", full: `Hasta ${MAXW} deseos cada uno`, pickMe: "Primero tocá tu nombre ☝️", mine: "Tuyo",
    mysteryT: "La mesa <i>misteriosa</i>", mysteryP: "Todo lo que pidió la familia. ¿De quién es cada uno? Lo descubrís con el amigo invisible.", whose: "¿De quién será? 🤫",
    see: (s) => `Comprar ↗`, at: (s) => `en ${s}`,
    affML: "Algunos links son de Afiliados de Mercado Libre: si comprás, IT’S MY DAY puede recibir una comisión, sin costo extra para vos.",
    affAMZ: "Como Afiliados de Amazon, obtenemos ingresos por las compras adscritas.",
    potT: "Cena a la <i>canasta</i>", potP: "Tocá lo que vas a llevar así no terminamos con cuatro pan dulces.", left: (n) => n ? `Faltan ${n} cosas` : "¡Está todo cubierto! 🎉",
    cats: { start: "Entradas", main: "Principal", side: "Guarniciones", dessert: "Postres", drink: "Bebidas", deco: "Deco y cosas que faltan", extra: "Hielo y extras" },
    bring: "Lo llevo yo", drop: "Ya no", other: "+ Llevo otra cosa", otherPh: "¿Qué llevás?", brought: (d) => `¡Listo! Llevás ${d} 🙌`, dropped: "Lo sacamos",
    talk: (n) => `Hablar con ${n}`, music: "Música de Navidad", whereT: "¿Dónde <i>es?</i>", whereP: "¡Nos vemos ahí!", directions: "Cómo llegar", openMap: "Abrir en Google Maps ↗", ownT: "¿Querés una así para <i>tu familia?</i>", ownP: "Completá el panel del anfitrión: los datos de la fiesta, la canasta y quiénes juegan al amigo invisible. Tu página queda lista en 24 horas y te avisamos por mail.", ownB: "Panel del anfitrión 🎄", demoT: "✨ Esta es una página de ejemplo. <b>Armá la de tu familia gratis</b>: primeras 100 familias", demoB: "Armar la mía 🎄", promo: "🎁 Gratis para las primeras 100 familias",
    letterT: "Escribile una carta a <i>Papá Noel</i>", letterP: "Contale cómo te portaste este año (o no 😅) y qué te gustaría. Le llega directo al Polo Norte.",
    letterL: "Tu carta", signL: "Firma", sendL: "Mandar al Polo Norte ✉️", sentL: "Va camino al Polo Norte 🛷", moreL: "Escribir otra", letterOk: "Papá Noel recibió tu carta 🎅",
    sample: { text: "Hola, viejito pascuero:\nSé que me porté horrible este año y probablemente merezca un carbón. Pero sabés que estoy cansada de recibir medias todos los años, así que hagamos un trato: vos este año me regalás algo piola y yo me porto bien el próximo.\nTe quiero mucho.", sign: "Valentina" }, ho: "¡Jo jo jo!", liveGiftsT: "Los <i>regalos</i>", liveCta: "Ver los regalos 🎁", liveGifts: "Cada uno elige hasta 5 regalos desde su link personal. Nadie sabe quién pidió qué.", roulette: (n, f) => `🎡 <b>La ruleta del amigo invisible se activa cuando los ${n} hayan elegido sus regalos.</b> ${f ? `Faltan ${f}.` : "¡Ya están todos! Se activa en breve."}`, liveWait: (k, n) => `La ruleta del amigo invisible se activa cuando todos hayan elegido sus regalos. <b>Ya eligieron ${k} de ${n}</b> 🎁<br>Elegí los tuyos desde tu link personal (te llegó por WhatsApp).`, liveAI: "El sorteo ya está hecho 🎩 Abrí tu link personal (el mismo con el que elegiste tus regalos) para descubrir a quién le regalás y elegir uno de sus 5 regalos.", yourName: "Tu nombre", namePh: "Ej.: Tía Marta", needName: "Primero escribí tu nombre ✍️",
    tableT: "La <i>mesa</i>", tableP: "Todos los que vienen y lo que trae cada uno.", seatMe: "Guardame un lugar", plusOne: (n) => `con ${n}`,
    rsvpT: "¿<i>Venís?</i>", rsvpP: "Así la abuela sabe cuántas sillas poner.", yes: "Sí, voy", no: "No puedo", how: "¿Cuántos son?", send: "Enviar",
    thanks: "¡Anotado! Ya tenés tu lugar en la mesa 💛", sorry: "Te vamos a extrañar 💛", going: (p) => p === 1 ? "Viene 1 persona" : `Vienen ${p} personas`,
    aiT: "Amigo <i>invisible</i>", aiP: "Sorteá acá y mandale a cada uno su link secreto. Nadie ve a quién le tocó quién, ni vos. Cada link revela a quién le regalás y qué pidió.",
    names: "¿Quiénes juegan?", namesS: "Un nombre por línea", avoid: "¿Quiénes no se pueden tocar?", avoidS: "Parejas o hermanos, uno por línea: Mamá - Papá",
    budget: "Presupuesto", date: "Intercambio", draw: "🎩 Sortear", redraw: "Sortear de nuevo", drawing: "Mezclando papelitos…",
    need3: "Tienen que ser al menos 3", cant: "Con esas reglas no se puede sortear. Sacá alguna pareja y probá de nuevo.",
    ready: "¡Listo! Mandale a cada uno su link:", copy: "Copiar", copied: "Link copiado ✨", wa: "WhatsApp",
    noPeek: "No abras los links de los demás 😉", waMsg: (n, t, l) => `🎁 ${n}, acá está tu amigo invisible de "${t}": ${l}\nNo se lo muestres a nadie 🤫`,
    hi: (n) => `¡Hola, ${n}!`, yourSS: "Tu amigo invisible es…", tapGift: "Tocá el regalo para abrirlo", keep: "Shh, es secreto 🤫",
    theyWant: (n) => `${n} pidió`, ideas: "Todavía no pidió nada. Algunas ideas:", ideaQ: ["regalo navidad mujer", "regalo navidad hombre", "regalo divertido", "regalo para relajarse"],
    ideaL: ["Para ella", "Para él", "Algo divertido", "Algo para relajarse"], back: "Volver a la página de la familia", bad: "Este link no funciona. Pedile uno nuevo a quien organizó.", made: "Hecho con" },
};
/* otra fiesta con el mismo motor (ej. engine/anio-nuevo.js): window.SKIN cambia textos, colores, cielo y secciones */
const SK = window.SKIN || {}; for (const l of ["es", "en"]) Object.assign(T[l], SK.t?.[l]);
const HOST = SK.host || "anfitrion.html", THEME = SK.themeKey || "imd_xmas_theme";
const u = () => T[lang], tx = () => X.text[lang];
const money = (n) => country === "AR" && n ? new Intl.NumberFormat(lang === "es" ? "es-AR" : "en-US", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n) : "";
const wname = (w) => w[lang] || w.es || w.en || w.label;
const wlink = (w) => w.link || giftLink({ q: w.q || { es: w.label, en: w.label }, links: w.links }, country, X.amazonTags || {});
const sponsored = () => (store.amazon && X.amazonTags?.[country]) || (!store.amazon && X.affiliate?.ml);
const shopName = (url) => /mercadoli[bv]re|meli\.la/i.test(url) ? "Mercado Libre" : /amazon\./i.test(url) ? "Amazon" : (lang === "es" ? "la tienda" : "the store");
const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

/* ---------- cielo: nieve de noche, chispitas de día, y papel picado ---------- */
const cv = $("#sky"), cx = cv.getContext("2d"); let W, H, flakes = [], bits = [];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
function size() { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); }
function seedSky() { flakes = Array.from({ length: Math.round(Math.min(W, 1000) / (night ? 8 : 26)) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.6, s: .3 + Math.random() * .8, w: Math.random() * 6.28 })); }
function confetti(x = W / 2, y = H / 2, n = 110) {
  const c = SK.confetti || ["#c2353b", "#f0c66e", "#2f6b4f", "#fffaf0", "#f3c4c0"];
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 4 + Math.random() * 9; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: Math.random() * 6.28, c: c[i % 5], t: 0, w: 6 + Math.random() * 6 }); }
}
function frame() {
  cx.clearRect(0, 0, W, H);
  if (SK.sky) SK.sky(cx, W, H, night, still); else if (!still) for (const f of flakes) {
    if (night) { f.y += f.s; f.w += .01; f.x += Math.sin(f.w) * .4; if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; } cx.globalAlpha = .45 + f.r / 7; cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.28); cx.fill(); }
    else { f.y -= f.s * .2; f.w += .02; f.x += Math.sin(f.w) * .25; if (f.y < -5) { f.y = H + 5; f.x = Math.random() * W; } cx.globalAlpha = .25 + .45 * Math.abs(Math.sin(f.w * 1.6)); cx.fillStyle = "#e9b949";
      const r = f.r * 1.6; cx.beginPath(); cx.moveTo(f.x, f.y - r); cx.lineTo(f.x + r * .28, f.y - r * .28); cx.lineTo(f.x + r, f.y); cx.lineTo(f.x + r * .28, f.y + r * .28); cx.lineTo(f.x, f.y + r); cx.lineTo(f.x - r * .28, f.y + r * .28); cx.lineTo(f.x - r, f.y); cx.lineTo(f.x - r * .28, f.y - r * .28); cx.fill(); }
  }
  cx.globalAlpha = 1; bits = bits.filter((b) => b.t < 170);
  for (const b of bits) { b.t++; b.vy += .24; b.vx *= .99; b.x += b.vx; b.y += b.vy; b.r += .14; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.scale(1, Math.abs(Math.cos(b.r * 1.7))); cx.fillStyle = b.c; cx.globalAlpha = Math.max(0, 1 - b.t / 170); cx.fillRect(-b.w / 2, -3, b.w, 6); cx.restore(); }
  requestAnimationFrame(frame);
}
size(); seedSky(); addEventListener("resize", () => { size(); seedSky(); }); frame();
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 3200); }
function setNight(n) { night = n; ls.set(THEME, n ? "snow" : "summer"); document.body.classList.toggle("night", n); $('meta[name="theme-color"]').content = (SK.themeColor || ["#fff6ee", "#0f1a2e"])[+n]; seedSky(); g3d?.setNight(n); $$("[data-night]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.night === String(n)))); }
document.documentElement.lang = lang; setNight(night);
const boom = (el) => { const r = el.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2); };
async function start3D(mode, onOpen) {
  const c = $(".stage canvas"); if (!c || !window.Gifts3D) return;
  try { g3d?.destroy(); g3d = await Gifts3D(c, { mode, night, onOpen }); }
  catch (e) { console.warn("3D", e); c.replaceWith(Object.assign(document.createElement("div"), { textContent: "🎁", style: "font-size:9rem;display:grid;place-items:center;height:100%" })); }
}

/* ---------- amigo invisible: links ---------- */
const KEY = "itsmyday-xmas";
function pack(o) { const s = unescape(encodeURIComponent(JSON.stringify(o))); let x = ""; for (let i = 0; i < s.length; i++) x += String.fromCharCode(s.charCodeAt(i) ^ KEY.charCodeAt(i % KEY.length)); return btoa(x).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function unpack(t) { try { const s = atob(t.replace(/-/g, "+").replace(/_/g, "/")); let x = ""; for (let i = 0; i < s.length; i++) x += String.fromCharCode(s.charCodeAt(i) ^ KEY.charCodeAt(i % KEY.length)); return JSON.parse(decodeURIComponent(escape(x))); } catch { return null; } }
function drawNames(names, avoid) {
  const bad = new Set(); for (const [a, b] of avoid) { bad.add(a + "→" + b); bad.add(b + "→" + a); }
  for (let k = 0; k < 4000; k++) { const r = [...names]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    if (names.every((n, i) => n !== r[i] && !bad.has(n + "→" + r[i]))) return names.map((n, i) => [n, r[i]]); }
  return null;
}
const baseURL = () => location.origin + location.pathname;
const PER = (name) => window.PERSONAJES?.[X.code || new URLSearchParams(location.search).get("e")]?.[String(name).trim().toLowerCase()];
const member = (name) => X.members.find((m) => m.name.toLowerCase() === String(name).trim().toLowerCase());
/* deseos de una persona: los del archivo del evento + los que cargó desde la página */
async function wishesOf(m) { const custom = (await db.list("wishes")).filter((w) => w.member === m.id); return [...m.wish, ...custom.map((c) => ({ ...c, custom: true, es: c.label, en: c.label }))]; }
const topBar = (nav = true) => `<header class="top"><span class="mark">IT’S MY DAY</span>
  ${nav ? `<nav><a href="#regalos">${u().nav[0]}</a><a href="#canasta">${u().nav[1]}</a><a href="#mesa">${u().nav[2]}</a><a href="#ai">${u().nav[3]}</a><a href="#${SK.wish ? "deseo" : "carta"}">${SK.navIcon || "🎅"}</a></nav>` : ""}
  <div class="sw"><button data-music aria-pressed="${!!window.Villancicos?.playing}" title="${u().music}" aria-label="${u().music}">${window.Villancicos?.playing ? "🔊" : "🎵"}</button></div>
  <div class="sw"><button data-night="false" aria-pressed="${!night}" title="${u().day}">☀️</button><button data-night="true" aria-pressed="${night}" title="${u().night}">${SK.nightIcon || "❄️"}</button></div>
  <div class="sw"><button data-lang="es" aria-pressed="${lang === "es"}">ES</button><button data-lang="en" aria-pressed="${lang === "en"}">EN</button></div></header>`;
const pic = (img) => img ? `<img src="assets/gifts/${esc(img)}.jpg" alt="" loading="lazy">` : `<div class="noimg">🎁</div>`;

/* ---------- página del link del amigo invisible ---------- */
if (params.has("ai")) {
  const d = unpack(params.get("ai")); if (d?.l && T[d.l]) lang = d.l; document.documentElement.lang = lang;
  const U = u();
  if (!d?.f || !d?.t) { app.innerHTML = `${topBar(false)}<main class="rv"><h1>🎁</h1><p class="sub">${esc(U.bad)}</p><p style="margin-top:24px"><a class="btn" href="${esc(baseURL())}">${esc(U.back)}</a></p></main>`; bind(); return; }
  const m = member(d.t);
  // lo que pidió viaja dentro del link; si es un link viejo, se busca en la familia del evento
  const wishes = (d.w || (m ? m.wish.map((w) => [wname(w), wlink(w), w.img, w.price]) : [])).filter((w) => /^https:\/\//i.test(w[1] || ""));
  app.innerHTML = `${topBar(false)}<main class="rv">
    <h1>${esc(U.hi(d.f))}</h1><p class="sub">${esc(U.yourSS)}</p>
    <div class="stage"><canvas aria-label="${esc(U.tapGift)}"></canvas><p class="tap">${esc(U.tapGift)}</p></div>
    <div class="name" aria-live="polite"></div>
    <div class="after"><p class="sub">${esc(U.keep)}</p>
      <div class="facts">${d.b ? `<span class="pill">💸 ${esc(d.b)}</span>` : ""}${d.d ? `<span class="pill">📅 ${esc(d.d)}</span>` : ""}</div>
      ${wishes.length ? `<h2 style="margin-top:46px;font-size:clamp(1.8rem,4vw,2.6rem)">${esc(U.theyWant(d.t))}</h2>
        ${m?.kid ? `<p class="letter" style="margin:8px auto 0">${esc(U.letter(m.name))}</p>` : ""}
        <div class="wishes">${wishes.map(([n, l, img, price], i) => `<article class="wish" style="--i:${i}"><figure>${pic(img)}</figure><div class="b"><h4>${esc(n)}</h4><span class="price">${[money(price), esc(U.at(shopName(l)))].filter(Boolean).join(" · ")}</span>
          <div class="acts"><a class="btn red" target="_blank" rel="noopener${sponsored() ? " sponsored" : ""}" href="${esc(l)}">${esc(U.see(shopName(l)))}</a></div></div></article>`).join("")}</div>
        ${sponsored() ? `<p class="small aff">${esc(store.amazon ? U.affAMZ : U.affML)}</p>` : ""}`
      : `<p style="margin-top:30px;font-weight:500">${esc(U.ideas)}</p><div class="facts" style="justify-content:center">${U.ideaQ.map((q, i) => `<a class="btn sm" target="_blank" rel="noopener" href="${esc(store.url(q, store.amazon ? X.amazonTags?.[country] : ""))}">${esc(U.ideaL[i])}</a>`).join("")}</div>`}
      <p style="margin-top:40px"><a class="btn" href="${esc(baseURL())}">${esc(U.back)}</a></p></div></main>
    <footer>${esc(U.made)} <b>IT’S MY DAY</b></footer>`;
  const open = () => { const rv = $(".rv"); if (rv.classList.contains("shown")) return; $(".name").textContent = d.t; rv.classList.add("shown"); boom($(".name")); setTimeout(() => boom($(".name")), 500); navigator.vibrate?.([30, 40, 70]); };
  start3D("single", open).then(() => { if (!g3d) $(".stage").addEventListener("click", open); });
  bind(); return;
}


/* Papá Noel gordito caminando con su bolsa (SVG; las piernas, el brazo y la panza se mueven con CSS) */
const SANTA = `<svg viewBox="0 0 220 260" role="img">
  <ellipse cx="110" cy="250" rx="70" ry="8" fill="#000" opacity=".14"/>
  <g class="pierna p1"><rect x="80" y="178" width="26" height="52" rx="10" fill="#b8232b"/><path d="M74 226 h40 a10 10 0 0 1 10 10 v6 h-56 v-8 a8 8 0 0 1 6 -8z" fill="#1d1416"/></g>
  <g class="pierna p2"><rect x="114" y="178" width="26" height="52" rx="10" fill="#a51e26"/><path d="M110 226 h40 a10 10 0 0 1 10 10 v6 h-56 v-8 a8 8 0 0 1 6 -8z" fill="#1d1416"/></g>
  <g class="cuerpo">
    <g class="bolsa"><path d="M150 60 c40 -10 62 30 54 70 c-6 30 -40 40 -62 30 c-20 -10 -28 -40 -22 -66 c3 -14 14 -30 30 -34z" fill="#8a5a33"/><path d="M152 64 c-6 -8 -2 -16 8 -14" stroke="#6b4426" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M170 92 c8 10 6 26 -4 34" stroke="#a7744a" stroke-width="4" fill="none" opacity=".6"/><rect x="160" y="40" width="22" height="18" rx="3" fill="#2f6b4f" transform="rotate(14 171 49)"/><path d="M171 40 v18 M160 49 h22" stroke="#f0c66e" stroke-width="3" transform="rotate(14 171 49)"/><rect x="138" y="44" width="18" height="16" rx="3" fill="#f0c66e" transform="rotate(-10 147 52)"/></g>
    <ellipse cx="108" cy="140" rx="68" ry="62" fill="#c62f36"/><ellipse cx="96" cy="124" rx="34" ry="26" fill="#e04a4f" opacity=".55"/>
    <path d="M42 160 q66 36 132 0 v12 q-66 36 -132 0z" fill="#fffaf0"/><rect x="44" y="138" width="128" height="16" rx="6" fill="#1d1416"/><rect x="96" y="134" width="26" height="24" rx="4" fill="none" stroke="#f0c66e" stroke-width="5"/>
    <path d="M108 80 v54" stroke="#fffaf0" stroke-width="12" stroke-linecap="round"/>
    <g class="brazo"><path d="M54 104 c-18 10 -24 34 -16 52" stroke="#c62f36" stroke-width="24" stroke-linecap="round" fill="none"/><circle cx="38" cy="162" r="13" fill="#fffaf0"/><circle cx="36" cy="172" r="11" fill="#1d1416"/></g>
    <path d="M150 96 c14 -6 20 -26 10 -40" stroke="#c62f36" stroke-width="24" stroke-linecap="round" fill="none"/><circle cx="158" cy="54" r="11" fill="#1d1416"/>
    <g class="cabeza">
      <circle cx="108" cy="58" r="30" fill="#5a3420"/><circle cx="84" cy="62" r="8" fill="#5a3420"/>
      <path d="M74 66 c-4 28 14 48 34 48 s38 -20 34 -48 c-10 10 -24 12 -34 12 s-24 -2 -34 -12z" fill="#fffaf0"/>
      <path d="M90 72 c6 -6 12 -4 18 0 c6 -4 12 -6 18 0 c-6 6 -12 6 -18 2 c-6 4 -12 4 -18 -2z" fill="#f4efe6"/>
      <circle cx="108" cy="66" r="6.5" fill="#3e2214"/><ellipse cx="92" cy="64" rx="6" ry="4" fill="#c26a5a" opacity=".7"/><ellipse cx="124" cy="64" rx="6" ry="4" fill="#c26a5a" opacity=".7"/>
      <path d="M95 54 q5 -5 10 0 M113 54 q5 -5 10 0" stroke="#1d1416" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M92 44 q6 -4 12 -1 M114 43 q6 -3 12 1" stroke="#fffaf0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M76 40 c2 -26 40 -40 62 -20 c12 10 18 24 34 30" fill="#c62f36"/><g class="pompon"><circle cx="174" cy="52" r="10" fill="#fffaf0"/></g>
      <rect x="72" y="34" width="72" height="14" rx="7" fill="#fffaf0"/>
    </g>
  </g></svg>`;

/* ---------- página principal ---------- */
let me = ls.get("imd_xmas_name") || "", meId = ls.get("imd_xmas_me") || "";
if (!X.members.some((m) => m.id === meId)) meId = "";
/* el mapa sale de la dirección o del link de Google Maps (si trae coordenadas o el nombre del lugar) */
function mapQuery() {
  if (X.address) return X.address;
  const l = X.mapsLink || ""; let m = /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(l) || /[?&](?:q|query|ll|destination)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/.exec(l); if (m) return m[1] + "," + m[2];
  m = /[?&](?:q|query|destination)=([^&]+)/.exec(l) || /\/maps\/place\/([^/@?]+)/.exec(l); if (m) try { return decodeURIComponent(m[1].replace(/\+/g, " ")); } catch {}
  return ""; // link corto (maps.app.goo.gl): no se puede incrustar, queda el botón
}
/* título: la familia (o la última palabra) en rosita y cursiva, como los demás títulos */
function pinkTitle(tt) { const e = esc(tt); const m = /^(.*?)((?:la |the )?(?:familia|family)\s.+)$/i.exec(e) || /^(.*?)(abuela|Grandma's)$/.exec(e) || /^(.*\s)(\S+)$/.exec(e); return m ? `${m[1]}<i>${m[2]}</i>` : e; }
/* aclaración: la ruleta del amigo invisible se activa cuando todos eligieron sus regalos */
function rouletteNote() {
  if (!X.live || X.status === "active") return "";
  const n = X.members.length, k = X.members.filter((m) => m.done).length;
  return `<p class="ruleta">${u().roulette(n, n - k)}</p>`;
}
function render() {
  const t = tx(), U = u(), mapQ = mapQuery(), where = X.address || X.mapsLink ? (X.address || X.venue[lang]) : "", waHost = X.host?.phone ? `https://wa.me/${String(X.host.phone).replace(/\D/g, "")}` : "";
  app.innerHTML = `${topBar()}
  ${X.live ? "" : `<div class="demo-cinta"><span>${U.demoT}</span><a class="btn red sm" href="${HOST}">${U.demoB}</a>
    <a class="mini-red" target="_blank" rel="noopener" href="https://www.instagram.com/itsmyday.app/" aria-label="Instagram">IG</a><a class="mini-red" target="_blank" rel="noopener" href="https://www.tiktok.com/@itsmyday.app" aria-label="TikTok">TT</a></div>`}
  <section class="hero">
    <div><p class="kicker">${esc(t.family)} · ${SK.kicker ? SK.kicker[lang] : `${lang === "es" ? "Navidad" : "Christmas"} ${new Date(X.start).getFullYear()}`}</p>
      <h1>${pinkTitle(t.title)}</h1>
      <p class="intro">${esc(t.intro)}</p>${rouletteNote()}
      <div class="cta"><a class="btn red" href="#regalos">${X.live ? U.liveCta : U.cta}</a><a class="btn sm" href="#ai">${U.drawCta}</a></div>
      ${U.clockNote ? `<p class="clockn">${U.clockNote}</p>` : ""}<div class="clock" id="clock"></div>
      <div class="facts"><span class="pill">📅 ${esc(t.when)}</span><a class="pill" href="${esc(X.map)}" target="_blank" rel="noopener">📍 ${esc(X.venue[lang])}</a>${waHost ? `<a class="pill" href="${esc(waHost)}" target="_blank" rel="noopener">💬 ${esc(U.talk(X.host.first))}</a>` : ""}</div>
    </div>
    <div class="stage"><canvas aria-label="🎁"></canvas><p class="tap">${U.tap}</p></div>
  </section>

  <section class="how"><div class="reveal"><h2>${U.howT}</h2><p class="lead">${U.howP}</p></div>
    <div class="steps">${U.steps.map(([h, p], i) => `<div class="step reveal" style="transition-delay:${i * .12}s"><span class="n">${i + 1}</span><h3>${h}</h3><p>${p}</p></div>`).join("")}</div></section>

  <section id="regalos" class="alt"><div class="reveal"><h2>${X.live ? U.liveGiftsT : U.giftsT}</h2><p class="lead">${X.live ? U.liveGifts : U.giftsP}</p>${rouletteNote()}</div><p class="whoq">${X.live ? "" : U.who} <span class="small" id="done"></span></p>
    <div class="fam" role="tablist" id="fam"></div>
    <div id="mine"></div>
    <div class="reveal" style="margin-top:clamp(50px,7vw,90px)"><h2 style="font-size:clamp(1.8rem,3.6vw,2.6rem)">${U.mysteryT}</h2><p class="lead">${U.mysteryP}</p></div>
    <div class="wishes mystery" id="mystery"></div>
  </section>

  <section id="canasta"><div class="split">
    <div class="reveal"><h2>${U.potT}</h2><p class="lead">${U.potP}</p><div class="bar"${X.openPot ? " hidden" : ""}><i id="barI"></i></div><p class="small" id="left"></p>
      <label style="max-width:360px;margin-top:22px">${U.yourName}<input id="me" maxlength="40" autocomplete="name" placeholder="${esc(U.namePh)}" value="${esc(me)}"></label></div>
    <div class="panel reveal">${X.openPot ? `<form id="libreF" class="libre"><label>${U.freeL}<input id="libreI" maxlength="50" required autocomplete="off" placeholder="${esc(U.freePh)}"></label><label>${U.freeC}<select id="libreC">${Object.entries(U.cats).map(([k, v]) => `<option value="${k}"${k === "main" ? " selected" : ""}>${v}</option>`).join("")}</select></label><button class="btn red">${U.freeB}</button></form>` : ""}<div id="dishes"></div>
      <div style="margin-top:18px"${X.openPot ? " hidden" : ""}><button class="btn sm" id="otherB">${U.other}</button>
      <form id="otherF" class="row" hidden style="margin-top:12px"><input id="otherI" maxlength="50" placeholder="${esc(U.otherPh)}"><button class="btn" style="flex:0 0 auto">${esc(lang === "es" ? "Agregar" : "Add")}</button></form></div></div>
  </div></section>

  <section id="mesa" class="alt"><div class="reveal"><h2>${U.tableT}</h2><p class="lead">${U.tableP} <b id="tally"></b></p></div>
    <div class="mesa" id="mesaBox"></div>
  </section>

  ${SK.extra ? SK.extra(lang) : ""}
  ${where ? `<section id="donde"><div class="split">
    <div class="reveal"><h2>${U.whereT}</h2><p class="lead">${esc(X.venue[lang])}${X.address ? `<br>${esc(X.address)}` : ""}</p><p class="lead">${U.whereP}</p>
      <p style="margin-top:20px"><a class="btn red" target="_blank" rel="noopener" href="${esc(X.mapsLink || "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(where))}">📍 ${U.directions}</a></p></div>
    <div class="mapa reveal">${mapQ ? `<iframe title="${esc(where)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(mapQ)}&z=15&output=embed"></iframe>`
      : `<a class="pin" target="_blank" rel="noopener" href="${esc(X.mapsLink)}"><span>📍</span><b>${esc(X.venue[lang])}</b><small>${U.openMap}</small></a>`}</div>
  </div></section>` : ""}

  <section id="rsvp"><div class="split">
    <div class="reveal"><h2>${U.rsvpT}</h2><p class="lead">${U.rsvpP}</p></div>
    <form class="panel form reveal" id="rsvpF">
      <div class="seg"><button type="button" data-go="yes" aria-pressed="true">${U.yes} ${SK.icon || "🎄"}</button><button type="button" data-go="no" aria-pressed="false">${U.no}</button></div>
      <div id="howW"><p style="font-weight:500;margin-bottom:8px">${U.how}</p><div class="stepper"><button type="button" data-n="-1" aria-label="−">−</button><b id="howN">1</b><button type="button" data-n="1" aria-label="+">+</button></div></div>
      <button class="btn">${U.send}</button></form>
  </div></section>

  <section id="ai" class="alt"><div class="split">
    <div class="reveal"><h2>${U.aiT}</h2><p class="lead">${U.aiP}</p></div>
    <div class="panel reveal" id="aiBody"></div>
  </div></section>
  ${SK.wish ? SK.wish(lang) : `<section id="carta"><div class="split">
    <div class="reveal"><h2>${U.letterT}</h2><p class="lead">${U.letterP}</p></div>
    <div><form id="cartaF"><div class="desk"><div class="hoja"><label>${U.letterL}<textarea name="msg" required rows="7" maxlength="3000"></textarea></label>
      <label>${U.signL}<input name="name" required maxlength="60" autocomplete="name"></label></div><div class="pocket" aria-hidden="true"></div></div><button class="btn red">${U.sendL}</button></form>
      <div class="env" id="env" hidden><div class="puffs" aria-hidden="true">${"<i></i>".repeat(9)}</div><div class="envelope"><div class="sheet"></div><div class="front"></div><div class="flap"></div><span class="seal" aria-hidden="true">❄</span><p>${U.sentL}</p></div><button class="btn sm" data-more>${U.moreL}</button></div></div>
  </div>
  <div class="camino" aria-hidden="true"><div class="santa"><span class="bubble">${U.ho}</span>${SANTA}</div></div></section>`}
  ${window.Redes ? Redes(lang) : ""}
  <section class="armala"><div class="reveal"><p class="kicker">IT’S MY DAY</p><p class="promo">${U.promo}</p><h2>${U.ownT}</h2><p class="lead" style="margin-inline:auto">${U.ownP}</p>
    <p style="margin-top:26px"><a class="btn red" href="${HOST}">${U.ownB}</a></p></div></section>
  <footer>${esc(U.made)} <b>IT’S MY DAY</b> · itsmyday.app${window.Credito ? " · " + Credito(lang) : ""}</footer>
  ${waHost ? `<a class="btn wa hostwa" href="${esc(waHost)}" target="_blank" rel="noopener" aria-label="${esc(U.talk(X.host.first))}">💬 <span>${esc(U.talk(X.host.first))}</span></a>` : ""}`;
  SK.after?.({ lang, toast, confetti, boom, still, X });
  tick(); drawGifts(); drawDishes(); drawTable(); drawAI(); observe();
  start3D("pile", async () => { const all = (await Promise.all(X.members.map(wishesOf))).flat(), w = all[Math.floor(Math.random() * all.length)]; if (w) toast(U.giftToast(wname(w))); });
}
function observe() { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("go"); io.unobserve(e.target); } }), { threshold: .15 }); $$(".reveal, #carta").forEach((el) => io.observe(el)); }

/* cuenta regresiva */
function tick() {
  const el = $("#clock"); if (!el) return; const ms = new Date(X.count || X.start) - Date.now(), U = u();
  if (ms <= 0) { el.innerHTML = `<span><b>${U.merry}</b></span>`; return; }
  const s = Math.floor(ms / 1000), v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
  el.innerHTML = v.map((n, i) => `<span><b>${String(n).padStart(2, "0")}</b><small>${[U.days, U.hours, U.min, U.sec][i]}</small></span>`).join("");
}
setInterval(tick, 1000);
function needMe() { me = ($("#me")?.value || me || "").trim(); if (!me) { toast(u().needName); $("#me")?.focus(); return false; } ls.set("imd_xmas_name", me); return true; }

/* regalos: mi lista + la mesa misteriosa (sin dueño) */
async function drawGifts() {
  const U = u(), lists = await Promise.all(X.members.map(wishesOf)), has = (i) => X.live ? X.members[i].done : lists[i].length > 0, withW = X.members.filter((_, i) => has(i)).length;
  $("#done").textContent = (X.live ? "" : "· ") + U.done(withW, X.members.length);
  $("#fam").innerHTML = X.members.map((m, i) => `<button class="who" role="tab" data-me="${esc(m.id)}" aria-pressed="${m.id === meId}" style="--c:${esc(PER(m.name)?.c || m.color)}"><span class="av${PER(m.name) ? " per" : ""}">${PER(m.name)?.svg || esc(m.emoji)}${has(i) ? `<i class="ok" aria-hidden="true">✓</i>` : ""}</span><span>${esc(m.name)}${m.age ? `<small>${esc(U.age(m.age))}</small>` : ""}</span></button>`).join("");
  const m = X.members.find((x) => x.id === meId), mine = m ? lists[X.members.indexOf(m)] : [];
  $("#mine").innerHTML = !m ? "" : `<div class="listhead"><div><h3>${m.emoji} ${esc(U.myList(m.name))}</h3>${m.kid ? `<p class="letter">${esc(U.letter(m.name))}</p>` : ""}</div></div>
    <div class="wishes">${mine.map((w, i) => `<article class="wish" style="--i:${i}"><figure>${pic(w.img)}</figure><span class="ribbon mine">${U.mine} ✨</span>
      <div class="b"><h4>${esc(wname(w))}</h4><span class="price">${money(w.price)}</span>
      <div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="${esc(wlink(w))}">${esc(shopName(wlink(w)))} ↗</a>${w.custom ? `<button class="btn sm" data-delw="${esc(w.id)}">${U.remove}</button>` : ""}</div></div></article>`).join("")}
    ${mine.length < MAXW ? `<article class="wish ghost" style="--i:${mine.length}"><span class="big">✨</span><h4>${U.addName}</h4>
      <form class="addw" id="addF"><input id="addN" maxlength="60" placeholder="${esc(U.addName)}" required><input id="addL" type="url" inputmode="url" maxlength="500" placeholder="${esc(U.addLink)}" required><input id="addP" inputmode="numeric" maxlength="9" placeholder="${esc(U.addPrice)}"><button class="btn red">${U.add}</button></form></article>` : `<p class="small">${U.full}</p>`}</div>`;
  // mesa misteriosa: todos los deseos mezclados y sin nombre
  const all = X.live ? X.mystery.map((w, i) => ({ w: { ...w, img: window.fotoDe?.(w.label, i), es: w.label, en: w.label }, k: hash(w.label + i) }))
    : lists.flatMap((l, i) => l.map((w) => ({ w, k: hash(X.members[i].id + w.id) }))).sort((a, b) => a.k - b.k);
  $("#mystery").innerHTML = all.map(({ w, k }, i) => `<article class="wish wrapped" style="--i:${i % 12};--p:${(SK.wraps || ["#c2353b", "#2f6b4f", "#b98a2e", "#1d2f5c", "#d97c8a"])[k % 5]}">
    <figure>${pic(w.img)}<span class="paper" aria-hidden="true"></span></figure><div class="b"><h4>${esc(wname(w))}</h4><span class="price">${money(w.price)}</span><span class="whose">${U.whose}</span></div></article>`).join("");
  if (sponsored() && !$("#regalos .aff")) $("#mystery").insertAdjacentHTML("afterend", `<p class="small aff">${esc(store.amazon ? U.affAMZ : U.affML)}</p>`);
}

/* canasta */
const dishName = (d) => d[lang] || d.es || d.en;
async function allDishes() { const rows = await db.list("dishes"), custom = await db.list("custom"); return { rows, list: [...(X.openPot ? [] : X.dishes), ...custom.map((c) => ({ id: c.id, cat: T.es.cats[c.cat] ? c.cat : "extra", n: 1, en: c.label, es: c.label }))] }; }
async function drawDishes() {
  const { rows, list } = await allDishes(), U = u(); let missing = 0, total = 0;
  $("#dishes").innerHTML = Object.keys(U.cats).map((c) => { const items = list.filter((d) => d.cat === c); if (!items.length) return "";
    return `<div class="cat"><h3>${U.cats[c]}</h3>${items.map((d) => { const who = rows.filter((r) => r.id === d.id), mine = who.some((r) => r.mine), full = who.length >= d.n; total += d.n; missing += Math.max(0, d.n - who.length);
      return `<div class="dish${full ? " full" : ""}"><span class="art">${window.foodArt ? foodArt(d) : ""}</span><div class="n"><b>${esc(dishName(d))}</b>${d.n > 1 ? ` <small class="small">(${who.length}/${d.n})</small>` : ""}<div class="chips">${who.map((r) => `<span class="tag${r.mine ? " me" : ""}">${esc(r.name)}</span>`).join("")}</div></div>
        ${mine ? `<button class="btn sm" data-drop="${esc(d.id)}">${U.drop}</button>` : full ? `<span aria-hidden="true">✅</span>` : `<button class="btn sm" data-bring="${esc(d.id)}">${U.bring}</button>`}</div>`; }).join("")}</div>`; }).join("");
  $("#barI").style.width = (total ? (1 - missing / total) * 100 : 0) + "%"; $("#left").textContent = X.openPot ? U.freeN(list.length) : U.left(missing);
  if (X.openPot && !list.length) $("#dishes").innerHTML = `<p class="vacia">${U.freeE}</p>`;
}
async function bring(id, label) {
  if (!needMe()) return;
  const { rows, list } = await allDishes(), d = list.find((x) => x.id === id); if (!d || rows.filter((r) => r.id === id).length >= d.n) return drawDishes();
  await db.add("dishes", { id, name: me, mine: true }); toast(u().brought(label || dishName(d))); await drawDishes(); drawTable();
  const b = $(`[data-drop="${CSS.escape(id)}"]`); if (b) boom(b);
}

/* la mesa: los que vienen sentados alrededor, y lo que trae cada uno en el centro */
let going = "yes", howN = 1;
async function drawTable(pop) {
  const box = $("#mesaBox"); if (!box) return;
  const U = u(), all0 = await db.list("rsvp"), rsvp = all0.filter((r) => r.going === "yes"), { rows, list } = await allDishes(), low = (n) => String(n).trim().toLowerCase();
  // X.sitAll: los participantes ya tienen su silla; el que avisa que no va la libera
  const sit = X.sitAll ? X.members.filter((m) => !all0.some((r) => low(r.name) === low(m.name))).map((m) => ({ name: m.name, count: 1 })) : [];
  const seats = [...rsvp, ...sit].flatMap((r) => { const m = member(r.name), base = { name: r.name, per: PER(r.name), emoji: m?.emoji, c: m?.color, mine: !!me && r.name.toLowerCase() === me.toLowerCase() };
    return [base, ...Array.from({ length: Math.max(0, (r.count || 1) - 1) }, () => ({ name: "+1", sub: U.plusOne(r.name), emoji: "🙂", c: base.c, mine: base.mine }))]; });
  const people = seats.length; $("#tally").textContent = X.sitAll ? (U.seated ? "· " + U.seated(people) : "") : people ? "· " + U.going(people, rsvp.length) : "";
  const all = X.sitAll ? seats : [...seats, { empty: true }], n = all.length, wide = box.clientWidth >= 640;
  // lugares: una cabecera en cada punta y el resto repartido en los dos lados largos
  const ends = n >= 4 ? 2 : 0, side = Math.ceil((n - ends) / 2), pos = [], plates = [];
  for (let i = 0; i < n; i++) {
    let a, b;
    if (ends && i === 0) { a = 4; b = 50; } else if (ends && i === n - 1) { a = 96; b = 50; }
    else { const j = i - (ends ? 1 : 0), top = j < side, k = top ? j : j - side, cnt = top ? side : n - ends - side; a = 18 + (cnt > 1 ? k * 64 / (cnt - 1) : 32); b = top ? 10 : 90; }
    pos.push(wide ? [a, b] : [b, a]);
    const pa = b === 50 ? (a < 50 ? 16 : 84) : a, pb = b === 50 ? 50 : (b < 50 ? 33 : 67); // su plato, del lado de la mesa
    plates.push(wide ? [pa, pb] : [pb, pa]);
  }
  const claimed = [...new Set(rows.map((r) => r.id))].map((id) => list.find((d) => d.id === id)).filter(Boolean);
  const bringBy = (name) => rows.filter((r) => r.name.toLowerCase() === name.toLowerCase()).map((r) => list.find((d) => d.id === r.id)).filter(Boolean);
  box.className = "mesa " + (wide ? "h" : "v");
  const html = `<div class="tabla"><div class="runner"></div>
    <div class="centro">${claimed.map((d, i) => `<span class="plato" style="--i:${i}" title="${esc(dishName(d))}">${foodArt(d)}</span>`).join("")}
      ${[0, 1, 2].map((i) => `<span class="vela" style="--i:${i}"><i></i></span>`).join("")}</div></div>
    ${all.map((s, i) => s.empty ? "" : `<span class="cubierto" style="left:${plates[i][0]}%;top:${plates[i][1]}%;--i:${i}"><i></i></span>`).join("")}
    ${all.map((s, i) => { const [x, y] = pos[i];
      if (s.empty) return `<a class="seat empty" href="#rsvp" style="left:${x}%;top:${y}%;--i:${i}"><span class="av">＋</span><b>${U.seatMe}</b></a>`;
      const dish = s.name === "+1" ? [] : bringBy(s.name);
      return `<div class="seat${s.mine ? " me" : ""}" style="left:${x}%;top:${y}%;--i:${i};--c:${esc(s.per?.c || s.c || `hsl(${hash(s.sub || s.name) % 360} 60% 85%)`)}">
        <span class="av${s.per ? " per" : ""}">${s.per?.svg || s.emoji || esc(s.name[0].toUpperCase())}</span><b>${esc(s.name)}</b>${s.sub ? `<small>${esc(s.sub)}</small>` : ""}${dish.length ? `<small class="trae">🧺 ${dish.slice(0, 2).map((d) => esc(dishName(d))).join(" · ")}</small>` : ""}</div>`; }).join("")}`;
  if (box._h !== html || !box.firstChild) { box._h = html; box.innerHTML = html; } // sin cambios no se redibuja (cada 30 s parpadeaba)
  if (pop) { const el = $(".seat.me", box); if (el) setTimeout(() => boom(el), 700); }
}
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(drawTable, 200); });

/* amigo invisible: organizador */
function drawAI() {
  if (X.live) { const n = X.members.length, k = X.members.filter((m) => m.done).length, wait = X.status !== "active";
    $("#aiBody").innerHTML = `<div class="done-big" style="text-align:center"><div style="font-size:3.6rem">🎩</div><p class="lead" style="margin:10px auto 0">${wait ? u().liveWait(k, n) : u().liveAI}</p>
      ${wait ? `<div class="prog" style="max-width:420px;margin:18px auto 0"><div class="bar"><i style="width:${n ? k / n * 100 : 0}%"></i></div></div>` : ""}</div>`; return; }
  const U = u(), saved = JSON.parse(ls.get("imd_xmas_ai") || "null");
  const s = saved || { names: X.members.map((m) => m.name).join("\n"), avoid: X.santa.avoid, budget: tx().budget, date: lang === "es" ? "24/12" : "Dec 24" };
  $("#aiBody").innerHTML = `<form class="form" id="aiF">
    <label>${U.names} <small>${U.namesS}</small><textarea id="aiN" rows="7">${esc(s.names)}</textarea></label>
    <label>${U.avoid} <small>${U.avoidS}</small><textarea id="aiA" rows="2">${esc(s.avoid)}</textarea></label>
    <div class="row"><label>${U.budget}<input id="aiB" maxlength="40" value="${esc(s.budget)}"></label><label>${U.date}<input id="aiD" maxlength="40" value="${esc(s.date)}"></label></div>
    <div><button class="btn red">${saved?.pairs ? U.redraw : U.draw}</button></div></form><div id="aiOut"></div>`;
  if (saved?.pairs) showLinks(saved);
}
async function showLinks(s) {
  const U = u(), rows = [];
  for (const [f, t] of s.pairs) {
    // lo que pidió quien le toca viaja dentro del link, así se ve aunque cada uno lo haya cargado en su celular
    const m = member(t), w = m ? (await wishesOf(m)).slice(0, MAXW).map((x) => [wname(x), wlink(x), x.img || "", x.price || 0]) : undefined;
    const link = baseURL() + "?ai=" + pack({ f, t, b: s.budget, d: s.date, l: lang, w });
    rows.push(`<div class="link"><b>${esc(f)}</b><button class="btn sm" data-copy="${esc(link)}">${U.copy}</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(U.waMsg(f, tx().title, link))}">${U.wa}</a></div>`);
  }
  $("#aiOut").innerHTML = `<p style="font-weight:500;margin:26px 0 4px">${U.ready}</p><div class="links">${rows.join("")}</div><p class="small" style="margin-top:12px">${U.noPeek}</p>`;
}
function runDraw() {
  const U = u(), names = [...new Set($("#aiN").value.split("\n").map((x) => x.trim()).filter(Boolean))];
  const avoid = $("#aiA").value.split("\n").map((l) => l.split(/\s+[-–—]\s+|\s*,\s*/).map((x) => x.trim())).filter((p) => p.length === 2 && p[0] && p[1]);
  if (names.length < 3) return toast(U.need3);
  const pairs = drawNames(names, avoid); if (!pairs) return toast(U.cant);
  $("#aiOut").innerHTML = `<div class="hat">${names.slice(0, 8).map((n, i) => `<span class="slip" style="--x:${Math.round(Math.cos(i * .8) * 140)}px;--y:${-60 - (i % 3) * 30}px;--r:${(i % 2 ? 1 : -1) * 20}deg;animation-delay:${i * .18}s">${esc(n)}</span>`).join("")}
    <svg viewBox="0 0 160 120"><ellipse cx="80" cy="104" rx="76" ry="14" fill="#a92a30"/><path d="M28 104 C30 50 50 20 80 14 C110 20 130 50 132 104Z" fill="#c2353b"/><rect x="22" y="92" width="116" height="20" rx="10" fill="#fffaf0"/><circle cx="80" cy="12" r="11" fill="#fffaf0"/></svg></div><p style="text-align:center;font-weight:500">${U.drawing}</p>`;
  const s = { names: $("#aiN").value, avoid: $("#aiA").value, budget: $("#aiB").value.trim(), date: $("#aiD").value.trim(), pairs };
  ls.set("imd_xmas_ai", JSON.stringify(s));
  setTimeout(async () => { await showLinks(s); boom($("#aiOut")); $("#aiF .btn").textContent = U.redraw; }, still ? 0 : 2400);
}

/* eventos */
function bind() {
  app.addEventListener("click", async (e) => {
    const b = e.target.closest("button,a"); if (!b) return;
    if ("music" in b.dataset) { const on = Villancicos.toggle(); ls.set("imd_xmas_music", on ? "on" : "off"); $$("[data-music]").forEach((x) => { x.textContent = on ? "🔊" : "🎵"; x.setAttribute("aria-pressed", String(on)); }); }
    else if ("more" in b.dataset) { $("#env").hidden = true; $("#cartaF").hidden = false; $("#cartaF textarea").focus(); }
    else if (b.dataset.night) setNight(b.dataset.night === "true");
    else if (b.dataset.lang) { if (b.dataset.lang === lang) return; lang = b.dataset.lang; ls.set("imd_lang", lang); if (params.has("ai")) { params.set("lang", lang); location.search = params; } else { document.documentElement.lang = lang; render(); } }
    else if (b.dataset.me && !X.live) { meId = b.dataset.me; ls.set("imd_xmas_me", meId); const m = X.members.find((x) => x.id === meId); if (!me) { me = m.name; ls.set("imd_xmas_name", me); if ($("#me")) $("#me").value = me; } await drawGifts(); $("#mine").scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    else if (b.dataset.delw) { await db.remove("wishes", (r) => r.id === b.dataset.delw && r.member === meId); toast(u().removed); drawGifts(); }
    else if (b.dataset.bring) bring(b.dataset.bring);
    else if (b.dataset.drop) { await db.remove("dishes", (r) => r.id === b.dataset.drop && r.mine); if (X.openPot) await db.remove("custom", (r) => r.id === b.dataset.drop && r.mine); toast(u().dropped); drawDishes(); drawTable(); }
    else if (b.id === "otherB") { $("#otherF").hidden = false; $("#otherI").focus(); }
    else if (b.dataset.go) { going = b.dataset.go; $$("[data-go]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); $("#howW").hidden = going !== "yes"; }
    else if (b.dataset.n) { howN = Math.max(1, Math.min(10, howN + +b.dataset.n)); $("#howN").textContent = howN; }
    else if (b.dataset.copy) { try { await navigator.clipboard.writeText(b.dataset.copy); toast(u().copied); } catch { toast(b.dataset.copy); } }
  });
  app.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = e.target, U = u();
    if (f.id === "libreF") { const label = $("#libreI").value.trim(); if (!label || !needMe()) return; const id = "x" + Date.now().toString(36), cat = $("#libreC").value; await db.add("custom", { id, label, cat, mine: true }); $("#libreI").value = ""; bring(id, label); }
    else if (f.id === "otherF") { const label = $("#otherI").value.trim(); if (!label || !needMe()) return; const id = "x" + Date.now().toString(36); await db.add("custom", { id, label }); $("#otherI").value = ""; $("#otherF").hidden = true; bring(id, label); }
    else if (f.id === "addF") {
      if (!meId) return toast(U.pickMe);
      const label = $("#addN").value.trim(), link = $("#addL").value.trim(), price = +($("#addP").value.replace(/\D/g, "")) || 0;
      if (!label) return; if (!/^https:\/\/\S+$/i.test(link)) { toast(U.linkNeeded); $("#addL").focus(); return; }
      const m = X.members.find((x) => x.id === meId); if ((await wishesOf(m)).length >= MAXW) return toast(U.full);
      await db.add("wishes", { member: meId, id: "w" + Date.now().toString(36), label, link, price }); toast(U.added); await drawGifts();
      const card = $$("#mine .wish:not(.ghost)").pop(); if (card) boom(card);
    }
    else if (f.id === "rsvpF") { if (!needMe()) { $("#me").scrollIntoView({ block: "center" }); return; }
      await db.remove("rsvp", (r) => (r.name || "").toLowerCase() === me.toLowerCase()); await db.add("rsvp", { name: me, going, count: going === "yes" ? howN : 0 });
      toast(going === "yes" ? U.thanks : U.sorry); if (going === "yes") $("#mesa").scrollIntoView({ behavior: "smooth" }); await drawTable(going === "yes"); }
    else if (f.id === "aiF") runDraw();
    else if (f.id === "cartaF") { const v = { name: f.name.value.trim(), msg: f.msg.value.trim() }; if (!v.name || !v.msg) return;
      try { await db.add("letters", v); } catch (err) { console.warn(err); }
      $("#env .sheet").textContent = v.msg + "\n\n" + v.name; f.reset(); f.hidden = true; $("#env").hidden = false; toast(U.letterOk); }
  });
  app.addEventListener("change", (e) => { if (e.target.id === "me") { me = e.target.value.trim(); ls.set("imd_xmas_name", me); } });
}
/* carta de ejemplo: se escribe sola hasta que alguien toca la hoja */
let typed = 0;
setInterval(() => { const f = $("#cartaF textarea"), g = $("#cartaF [name=name]"); if (!f || still || f.value || g.value || f === document.activeElement || g === document.activeElement || !$("#carta .reveal.go")) return;
  const { text, sign } = u().sample, n = text.length, m = n + 10 + sign.length; typed = typed > m + 130 ? 0 : typed + 1; f.placeholder = text.slice(0, typed); g.placeholder = sign.slice(0, Math.max(0, typed - n - 10)); }, 45);
/* música: arranca sola con el primer toque (los navegadores no dejan antes), salvo que la hayan apagado */
function firstTouch(e) { ["pointerup", "touchend", "click", "keydown"].forEach((t) => window.removeEventListener(t, firstTouch, true)); if (ls.get("imd_xmas_music") === "off" || !window.Villancicos || e.target.closest?.("[data-music]")) return;
  Villancicos.play(); $$("[data-music]").forEach((x) => { x.textContent = "🔊"; x.setAttribute("aria-pressed", "true"); }); }
/* en iPhone el sonido solo se puede destrabar al soltar el dedo (touchend/click), no al apoyarlo */
["pointerup", "touchend", "click", "keydown"].forEach((t) => window.addEventListener(t, firstTouch, true));
/* fiesta real: cada 30 s trae lo nuevo de la base (quién eligió, mesa misteriosa, canasta, mesa), sin recargar la página */
async function refreshLive() {
  if (!X.live || document.hidden || params.has("ai")) return;
  let o; try { o = await SUPA.rpc("event_public", { p_code: X.code }); } catch { return; } if (!o) return;
  if (o.status !== X.status && o.status === "active") return location.reload(); // se hizo la ruleta
  const done = Object.fromEntries(o.people.map((p) => [p.id, p.done]));
  const was = JSON.stringify([X.members.map((m) => m.done), X.mystery.length]);
  X.members.forEach((m) => { if (m.id in done) m.done = done[m.id]; }); X.mystery = o.mystery;
  if (JSON.stringify([X.members.map((m) => m.done), X.mystery.length]) !== was) {
    $$(".ruleta").forEach((el) => { el.outerHTML = rouletteNote(); }); drawGifts(); drawAI();
  }
  drawDishes(); drawTable();
}
setInterval(refreshLive, 30000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshLive(); });
bind(); render();
})();
