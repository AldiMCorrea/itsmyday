/* Panel del anfitrión: 1) sus datos 2) la canasta 3) participantes y sus links para elegir regalos 4) enviar a IT'S MY DAY.
   Todo se guarda en Supabase (SUPA). El pedido se retoma con el link anfitrion.html#codigo.clave. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
/* window.ANFITRION (anfitrion-anio.html) cambia textos, colores y pasos para otra fiesta; sin eso, es Navidad */
const A = { kind: "", icon: "🎄", title: "Navidad en familia", ph: "Navidad en lo de la abuela", h1: "Armá tu <i>Navidad</i>", name: "la Navidad", date: "2026-12-24", pot: true, page: "navidad.html", confetti: ["#c2353b", "#f0c66e", "#2f6b4f", "#fffaf0", "#f3c4c0"], ...window.ANFITRION };
const KEYS = "imd_pedido" + (A.kind ? "_" + A.kind : "");
const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const col = (s) => `hsl(${hash(s) % 360} 65% 86%)`;
const rid = () => Math.random().toString(36).slice(2, 8);
const base = location.origin + location.pathname.replace(/[^/]*$/, ""), q = SUPA.test ? "&prueba=1" : "";
const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 3200); };
const digits = (p) => String(p || "").replace(/\D/g, "");

/* papel picado */
const cv = $("#sky"), cx = cv.getContext("2d"); let bits = [];
function size() { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); } size(); addEventListener("resize", size);
function confetti(x = innerWidth / 2, y = innerHeight / 3) { const c = A.confetti; for (let i = 0; i < 140; i++) { const a = Math.random() * 6.28, v = 4 + Math.random() * 10; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: Math.random() * 6, c: c[i % 5], t: 0 }); } }
(function loop() { cx.clearRect(0, 0, innerWidth, innerHeight); bits = bits.filter((b) => b.t < 160); for (const b of bits) { b.t++; b.vy += .24; b.x += b.vx; b.y += b.vy; b.r += .15; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.globalAlpha = 1 - b.t / 160; cx.fillStyle = b.c; cx.fillRect(-5, -3, 10, 6); cx.restore(); } requestAnimationFrame(loop); })();

/* sugerencias para la canasta */
const CATS = [["start", "Entradas"], ["main", "Principal"], ["side", "Guarniciones"], ["dessert", "Postres"], ["drink", "Bebidas"], ["deco", "Deco y cosas que faltan"]];
const SUG = {
  start: ["Vitel toné", "Ensalada rusa", "Matambre arrollado", "Pionono salado", "Empanadas", "Picada"],
  main: ["Lechón", "Pollo al horno", "Asado", "Pernil"],
  side: ["Papas al horno", "Ensalada verde", "Pan", "Ensalada de arroz"],
  dessert: ["Pan dulce", "Turrones y garrapiñadas", "Helado", "Budín", "Ensalada de frutas"],
  drink: ["Fernet", "Coca-Cola", "Sidra", "Vino", "Cerveza", "Agua", "Gaseosas", "Hielo"],
  deco: ["Luces", "Manteles", "Vasos y servilletas", "Platos y cubiertos", "Velas", "Sillas", "Parlante"],
};
const DEF = ["Vitel toné", "Ensalada rusa", "Lechón", "Papas al horno", "Pan", "Pan dulce", "Helado", "Fernet", "Coca-Cola", "Sidra", "Hielo", "Luces", "Manteles"];
const MANY = ["Pan dulce", "Sidra", "Fernet", "Coca-Cola", "Vino", "Cerveza", "Gaseosas", "Hielo"];

/* estado */
let st = { code: "", key: "", status: "draft", host: { ...(A.kind ? { fiesta: A.kind } : {}), title: A.title, date: A.date, time: "21:00", budget: "", avoid: "" }, items: [], people: [] }, step = 0;
const saved = (() => { const h = location.hash.slice(1).split("."); if (h.length === 2 && h[0] && h[1]) return { code: h[0], key: h[1] }; try { return JSON.parse(localStorage.getItem(KEYS)); } catch { return null; } })();

async function boot() {
  if (saved?.code) {
    try { const o = await SUPA.rpc("order_host", { p_code: saved.code, p_key: saved.key }); if (o) { st = { ...st, ...o, key: saved.key }; remember(); step = o.status === "draft" ? (o.people.length ? 2 : o.items.length || !A.pot ? 1 : 0) : 4; if (step === 1 && !A.pot) step = 2; } } catch (e) { console.warn(e); }
  }
  if (A.pot && !st.items.length) st.items = DEF.map((l) => ({ id: rid(), cat: Object.keys(SUG).find((c) => SUG[c].includes(l)), label: l, n: MANY.includes(l) ? 2 : 1 }));
  render();
}
function remember() { const v = { code: st.code, key: st.key }; try { localStorage.setItem(KEYS, JSON.stringify(v)); } catch {} history.replaceState(null, "", "#" + st.code + "." + st.key); }

const STEPS = ["Tus datos", "Canasta", "Participantes", "Enviar"];
function render() {
  const sent = st.status !== "draft";
  app.innerHTML = `<header class="top"><span class="mark">IT’S MY DAY</span><span class="small">${SUPA.test ? "🧪 Modo prueba" : "Panel del anfitrión"}</span></header>
  <main class="pn"><div class="wrap">
    <p class="kicker">${A.icon} ${esc(st.host.title || A.title)}</p>
    <p class="promo">🎁 Gratis. La armamos nosotros</p>
    <h1>${A.h1}</h1>
    <p class="lead">Completá estos pasos y nosotros armamos la página. Cuando nos llega todo, la activamos en <b>30 minutos</b> y te avisamos por mail.</p>
    ${sent ? "" : `<nav class="steps-bar" aria-label="Pasos">${STEPS.map((s, i) => !A.pot && i === 1 ? "" : `<button data-step="${i}" ${i === step ? 'aria-current="step"' : ""} class="${i < step ? "ok" : ""}" ${i > maxStep() ? "disabled" : ""}>${i < step ? "✓ " : `${i + 1 - (!A.pot && i > 1)}. `}${s}</button>`).join("")}</nav>`}
    <div id="body"></div>
  </div></main>`;
  [s1, s2, s3, s4, done][sent ? 4 : step]();
}
const maxStep = () => !st.code ? 0 : A.pot && !st.items.length ? 1 : !st.people.length ? 2 : 3;

/* 1. datos del anfitrión */
function s1() {
  const h = st.host, f = (id, label, type = "text", extra = "", cls = "") => `<label class="${cls}"><span>${label}</span><input id="${id}" type="${type}" value="${esc(h[id] || "")}" ${extra}></label>`;
  $("#body").innerHTML = `<form class="card form" id="f1"><h2>¿Quién organiza?</h2><p class="small">Tu celular aparece en la página como botón de WhatsApp, por si alguien necesita hablar con vos.</p>
    <div class="grid2" style="margin-top:20px">
      ${f("first", 'Nombre <span class="req">*</span>', "text", 'required maxlength="40" autocomplete="given-name"')}
      ${f("last", 'Apellido <span class="req">*</span>', "text", 'required maxlength="40" autocomplete="family-name"')}
      ${f("phone", 'Celular con WhatsApp <span class="req">*</span> <span class="hint">con código de país, ej. +54 9 11 2345 6789</span>', "tel", 'required maxlength="30" autocomplete="tel" inputmode="tel"')}
      ${f("email", 'Mail <span class="req">*</span> <span class="hint">te avisamos cuando esté lista</span>', "email", 'required maxlength="80" autocomplete="email"')}
      ${f("title", "Nombre de la fiesta", "text", 'maxlength="60" placeholder="' + A.ph + '"', "full")}
      ${f("date", 'Fecha <span class="req">*</span>', "date", "required")}
      ${f("time", 'Horario <span class="req">*</span>', "time", "required")}
      ${f("venue", 'Lugar <span class="req">*</span> <span class="hint">ej. Casa de la abuela Rosa</span>', "text", 'required maxlength="60"')}
      ${f("address", 'Dirección <span class="hint">opcional</span>', "text", 'maxlength="120" autocomplete="street-address"')}
      ${f("maps", 'Link de Google Maps <span class="hint">opcional: en Google Maps tocá Compartir → Copiar vínculo</span>', "url", 'maxlength="500" inputmode="url" placeholder="https://maps.app.goo.gl/…"', "full")}
    </div>
    <div class="nav-btns"><span></span><button class="btn red">Siguiente: ${A.pot ? "la canasta" : "participantes"} →</button></div></form>`;
}
async function save1() {
  for (const id of ["first", "last", "phone", "email", "title", "date", "time", "venue", "address", "maps"]) st.host[id] = $("#" + id).value.trim();
  if (st.host.maps && !/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)/i.test(st.host.maps)) { toast("Ese link no es de Google Maps 🗺️"); $("#maps").focus(); return; }
  if (digits(st.host.phone).length < 8) { toast("Revisá el celular 📱"); $("#phone").focus(); return; }
  if (!st.code) { const r = await SUPA.rpc("order_create", { p_host: st.host }); st.code = r.code; st.key = r.key; remember(); }
  await persist(); step = A.pot ? 1 : 2; render(); scrollTo({ top: 0, behavior: "smooth" });
}

/* 2. canasta */
function s2() {
  $("#body").innerHTML = `<div class="card"><h2>La cena a la canasta</h2><p class="small">Todo lo que hace falta llevar: comida, bebida, luces, manteles… Los invitados después eligen qué lleva cada uno. En “personas” poné cuántos pueden llevar lo mismo (ej. 2 pan dulces).</p>
    ${CATS.map(([c, name]) => { const its = st.items.filter((i) => i.cat === c);
      return `<div class="cat2"><h3>${name}</h3><div class="items">${its.map(item).join("")}</div>
        <div class="sugs">${SUG[c].map((s) => `<button type="button" class="sug" data-sug="${esc(s)}" data-cat="${c}" aria-pressed="${its.some((i) => i.label.toLowerCase() === s.toLowerCase())}">＋ ${esc(s)}</button>`).join("")}</div>
        <form class="addrow" data-add="${c}" style="margin-top:10px"><input maxlength="50" placeholder="Otra cosa…"><button class="btn sm">Agregar</button></form></div>`; }).join("")}
    <div class="nav-btns"><button class="btn sm" data-step="0">← Volver</button><button class="btn red" id="go2">Siguiente: participantes →</button></div></div>`;
}
const item = (i) => `<div class="item" data-id="${i.id}"><span class="art">${foodArt({ id: "", cat: i.cat, es: i.label })}</span><input class="lbl" value="${esc(i.label)}" maxlength="50" aria-label="Nombre">
  <span class="qty"><button type="button" data-q="-1" aria-label="Menos">−</button><b>${i.n}</b><button type="button" data-q="1" aria-label="Más">+</button> ${i.n === 1 ? "persona" : "personas"}</span><button type="button" class="x" data-del aria-label="Sacar">✕</button></div>`;

/* 3. participantes + links */
function s3() {
  const ppl = st.people.length ? st.people : [{ id: rid(), name: st.host.first || "", phone: st.host.phone || "" }];
  const hasLinks = st.people.some((p) => p.invite);
  $("#body").innerHTML = `<div class="card"><h2>¿Quiénes juegan al amigo invisible?</h2>
    <p class="small">Sumá a todos, vos también si jugás. Cada uno recibe un link para elegir <b>hasta 5 regalos</b> que le gustarían (con link de Mercado Libre o sin). Los regalos son sorpresa: nadie sabe quién pidió qué, y al que le toca elige uno de esos 5.</p>
    <form id="f3"><div class="people" id="people">${ppl.map(personRow).join("")}</div>
    <button type="button" class="btn sm" id="addP" style="margin-top:12px">＋ Sumar persona</button>
    <div class="grid2" style="margin-top:22px">
      <label><span>Tope de precio sugerido por regalo <span class="req">*</span> <span class="hint">es una sugerencia, para que todos gasten parecido</span></span>
        <span class="money"><b>$</b><input id="budgetMax" inputmode="numeric" required maxlength="11" placeholder="30.000" value="${st.host.budgetMax ? Number(st.host.budgetMax).toLocaleString("es-AR") : ""}"></span>
        <span class="sugs">${[15000, 20000, 30000, 50000].map((n) => `<button type="button" class="sug" data-max="${n}">$${n.toLocaleString("es-AR")}</button>`).join("")}</span></label>
      <label><span>¿Quiénes no se pueden tocar? <span class="hint">parejas, una por línea: Mamá - Papá</span></span><textarea id="avoid" rows="2">${esc(st.host.avoid || "")}</textarea></label>
    </div>
    <div class="nav-btns"><button type="button" class="btn sm" data-step="${A.pot ? 1 : 0}">← Volver</button><button class="btn red">${hasLinks ? "Guardar cambios" : "Guardar y crear los links ✨"}</button></div></form>
    ${hasLinks ? invites() : ""}</div>`;
}
const personRow = (p, i) => `<div class="person" data-id="${p.id}" style="--c:${col(p.name || p.id)}"><span class="av">${esc((p.name || "?")[0].toUpperCase())}</span>
  <input class="nm" required maxlength="60" placeholder="Nombre (ej. Tía Marta)" value="${esc(p.name)}" aria-label="Nombre"><input class="ph" type="tel" maxlength="30" placeholder="Celular (opcional)" value="${esc(p.phone || "")}" aria-label="Celular"><button type="button" class="x" data-delp aria-label="Sacar">✕</button></div>`;
const link = (p) => `${base}mi-regalo.html?e=${st.code}&k=${p.invite}${q}`;
function invites(nav = true) {
  const done = st.people.filter((p) => p.count > 0).length, n = st.people.length;
  return `<div style="margin-top:34px"><h3 style="font:500 1.4rem var(--title)">Mandale a cada uno su link</h3>
    <div class="prog"><div class="bar"><i style="width:${n ? done / n * 100 : 0}%"></i></div><span class="small">${done} de ${n} ya eligieron</span><button class="btn sm" id="refresh">↻ Actualizar</button></div>
    <div class="invites">${st.people.map((p) => { const msg = `🎁 ¡Hola ${p.name}! Para el amigo invisible de "${st.host.title}" elegí hasta 5 regalos que te gustarían. Es sorpresa: nadie va a saber que los pediste vos 🤫\n${link(p)}`;
      return `<div class="inv" style="--c:${col(p.name)}"><span class="av">${esc(p.name[0].toUpperCase())}</span><span class="who2"><b>${esc(p.name)}</b><span class="st ${p.count ? "done" : ""}">${p.count ? `✓ Eligió ${p.count}` : "Todavía no eligió"}</span></span>
        <button class="btn sm" data-copy="${esc(link(p))}">Copiar link</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${digits(p.phone)}?text=${encodeURIComponent(msg)}">WhatsApp</a></div>`; }).join("")}</div>
    ${groupBox()}
    ${nav ? `<div class="nav-btns"><span class="small">No hace falta esperar a que todos elijan para seguir.</span><button class="btn red" data-step="3">Siguiente: revisar y enviar →</button></div>` : ""}</div>`;
}
/* un solo mensaje para el grupo de la familia: cada uno toca SU link y elige sus regalos */
function groupMsg() {
  return `${A.icon} ¡Hola, familia! Armamos ${st.host.title ? `"${st.host.title}"` : A.name} con amigo invisible 🎁\n`
    + `Cada uno toque el link con SU nombre y elija hasta 5 regalos que le gustarían${st.host.budget ? ` (tope ${st.host.budget.replace(" (sugerido)", "")}, sugerido)` : ""}. Es sorpresa: nadie ve quién pidió qué 🤫\n🎡 Cuando estemos todos, se activa la ruleta del amigo invisible y cada uno descubre a quién le regala con su mismo link.\n\n`
    + st.people.map((p) => `${p.name} 👉 ${link(p)}`).join("\n");
}
function groupBox() {
  if (!st.people.length) return "";
  return `<div class="grupo"><div><b>📣 Mandalo al grupo de la familia</b><span class="small">Un solo mensaje con el link de cada uno. En WhatsApp elegí el grupo y listo.</span></div>
    <div class="row"><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(groupMsg())}">Enviar al grupo por WhatsApp</a><button class="btn sm" data-copy="${esc(groupMsg())}">Copiar mensaje</button></div></div>`;
}
async function save3() {
  const rows = $$("#people .person").map((r) => ({ id: r.dataset.id, name: $(".nm", r).value.trim(), phone: $(".ph", r).value.trim() })).filter((p) => p.name);
  const names = rows.map((p) => p.name.toLowerCase()); if (new Set(names).size !== names.length) return toast("Hay dos personas con el mismo nombre ✍️");
  if (rows.length < 3) return toast("Para el amigo invisible tienen que ser al menos 3");
  const max = +$("#budgetMax").value.replace(/\D/g, ""); if (!max) { toast("Poné un tope de precio sugerido 💸"); $("#budgetMax").focus(); return; }
  st.people = rows; st.host.budgetMax = max; st.host.budget = `Hasta $${max.toLocaleString("es-AR")} (sugerido)`; st.host.avoid = $("#avoid").value.trim();
  await persist(); toast("¡Links listos! Mandáselos por WhatsApp ✨"); render(); $(".invites")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* 4. revisar y enviar */
function s4() {
  const h = st.host, done = st.people.filter((p) => p.count > 0).length, when = h.date ? new Date(h.date + "T12:00").toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" }) : "";
  $("#body").innerHTML = `<div class="card"><h2>¿Está todo bien?</h2><p class="small">Cuando lo envíes lo revisamos y activamos tu página en 30 minutos. Te avisamos por mail a <b>${esc(h.email)}</b>.</p>
    <div class="summary">
      <div><b>Anfitrión</b>${esc(h.first)} ${esc(h.last)} · ${esc(h.phone)} · ${esc(h.email)}</div>
      <div><b>La fiesta</b>${esc(h.title)} · ${esc(when)} · ${esc(h.time)} h<br>${esc(h.venue)}${h.address ? " · " + esc(h.address) : ""}${h.maps ? ` · <a href="${esc(h.maps)}" target="_blank" rel="noopener">mapa ↗</a>` : ""}</div>
      ${A.pot ? `<div><b>Canasta (${st.items.length})</b>${st.items.map((i) => esc(i.label) + (i.n > 1 ? ` ×${i.n}` : "")).join(" · ")}</div>` : `<div><b>Cena</b>Cada invitado escribe en la página qué lleva, y todos ven la lista.</div>`}
      <div><b>Amigo invisible (${st.people.length})</b>${st.people.map((p) => esc(p.name) + (p.count ? " ✓" : "")).join(" · ")}<br><span class="small">${done} de ${st.people.length} ya eligieron sus regalos${done < st.people.length ? ". Los que falten pueden elegir hasta que activemos la página." : "."}${h.budget ? ` · Tope: ${esc(h.budget)}` : ""}</span></div>
    </div>
    <div class="nav-btns"><button class="btn sm" data-step="2">← Volver</button><button class="btn red" id="send">Enviar a IT’S MY DAY ${A.icon}</button></div></div>`;
}
function done() {
  const h = st.host, active = st.status === "active", page = A.kind ? `${base}${A.page}?e=${st.code}${q}` : `${base}navidad.html?e=${st.code}${q}`;
  $("#body").innerHTML = `<div class="card done-big"><div class="em">${active ? "🎉" : "🎁"}</div>
    <h2>${active ? "¡Tu página está lista!" : "¡Recibimos todo!"}</h2>
    <p class="lead" style="margin:10px auto 0">${active ? "Ya se sorteó el amigo invisible. Cada uno descubre a quién le regala desde su link personal." : `Estamos armando tu página. Va a estar lista en <b>30 minutos</b> y te llega un mail a <b>${esc(h.email)}</b>.`}</p>
    ${active ? `<p style="margin-top:22px"><a class="btn red" href="${esc(page)}">Ver la página ${A.icon}</a></p>` : `<span class="clockbig">⏳ Activación en 30 min</span>`}
    <div style="text-align:left;margin-top:34px">${invites(false)}</div>
    <p class="keep">Guardá este link para volver a tu panel: <b>${esc(location.href)}</b></p>${window.Redes ? Redes("es", false) : ""}</div>`;
}

/* guardar en la base */
async function persist() {
  try { const o = await SUPA.rpc("order_save", { p_code: st.code, p_key: st.key, p_host: st.host, p_items: st.items, p_people: st.people.map(({ id, name, phone }) => ({ id, name, phone })) }); if (o) Object.assign(st, o, { key: st.key }); }
  catch (e) { toast(/already_active/.test(e.message) ? "La página ya está activa: escribinos para cambios" : "No se pudo guardar. Revisá la conexión 🙏"); throw e; }
}
async function refresh() { const o = await SUPA.rpc("order_host", { p_code: st.code, p_key: st.key }); if (o) Object.assign(st, o, { key: st.key }); }

/* eventos */
app.addEventListener("submit", async (e) => {
  e.preventDefault(); const f = e.target;
  if (f.id === "f1") save1().catch(console.warn);
  else if (f.id === "f3") save3().catch(console.warn);
  else if (f.dataset.add) { const inp = $("input", f), l = inp.value.trim(); if (!l) return; st.items.push({ id: rid(), cat: f.dataset.add, label: l, n: 1 }); s2(); $(`form[data-add="${f.dataset.add}"] input`).focus(); }
});
app.addEventListener("click", async (e) => {
  const b = e.target.closest("button,a"); if (!b) return;
  if (b.dataset.step) { const s = +b.dataset.step; if (s > maxStep()) return; if (step === 1 && A.pot) await persist().catch(() => {}); step = s; render(); scrollTo({ top: 0, behavior: "smooth" }); }
  else if (b.dataset.sug) { st.items.push({ id: rid(), cat: b.dataset.cat, label: b.dataset.sug, n: MANY.includes(b.dataset.sug) ? 2 : 1 }); const box = b.closest(".cat2"); $(".items", box).insertAdjacentHTML("beforeend", item(st.items.at(-1))); b.setAttribute("aria-pressed", "true"); }
  else if (b.dataset.q) { const row = b.closest(".item"), it = st.items.find((i) => i.id === row.dataset.id); it.n = Math.max(1, Math.min(10, it.n + +b.dataset.q)); row.outerHTML = item(it); }
  else if (b.hasAttribute("data-del")) { const row = b.closest(".item"), it = st.items.find((i) => i.id === row.dataset.id); st.items = st.items.filter((i) => i !== it); row.remove(); const s = $(`.sug[data-sug="${CSS.escape(it.label)}"]`); s?.setAttribute("aria-pressed", "false"); }
  else if (b.id === "go2") { if (!st.items.length) return toast("Sumá al menos una cosa a la canasta"); await persist(); step = 2; render(); scrollTo({ top: 0, behavior: "smooth" }); }
  else if (b.id === "addP") { $("#people").insertAdjacentHTML("beforeend", personRow({ id: rid(), name: "", phone: "" })); $("#people .person:last-child .nm").focus(); }
  else if (b.hasAttribute("data-delp")) b.closest(".person").remove();
  else if (b.dataset.max) { $("#budgetMax").value = (+b.dataset.max).toLocaleString("es-AR"); }
  else if (b.id === "refresh") { await refresh(); st.status === "draft" ? s3() : done(); toast("Actualizado ✨"); }
  else if (b.dataset.copy) { try { await navigator.clipboard.writeText(b.dataset.copy); toast("Link copiado ✨"); } catch { toast(b.dataset.copy); } }
  else if (b.id === "send") { b.disabled = true; try { await SUPA.rpc("order_submit", { p_code: st.code, p_key: st.key }); st.status = "sent"; render(); confetti(); scrollTo({ top: 0, behavior: "smooth" }); } catch { b.disabled = false; toast("No se pudo enviar. Probá de nuevo 🙏"); } }
});
app.addEventListener("input", (e) => {
  const row = e.target.closest(".item"); if (row && e.target.classList.contains("lbl")) { const it = st.items.find((i) => i.id === row.dataset.id); if (it) it.label = e.target.value; }
  const pr = e.target.closest(".person"); if (pr && e.target.classList.contains("nm")) { $(".av", pr).textContent = (e.target.value || "?")[0].toUpperCase(); pr.style.setProperty("--c", col(e.target.value)); }
});
boot();
})();
