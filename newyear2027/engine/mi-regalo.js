/* Link personal de cada participante (mi-regalo.html?e=CODIGO&k=CLAVE).
   Antes de que se active la página: elige hasta 5 regalos que le gustarían (es sorpresa: nadie ve quién los pidió).
   Cuando está activa: abre su regalo 3D, descubre a quién le regala y elige uno de los 5 que pidió esa persona. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const P = new URLSearchParams(location.search), code = P.get("e") || "", invite = P.get("k") || "", q = SUPA.test ? "&prueba=1" : "";
const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 3200); };
const money = (n) => n ? new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n) : "";
const shop = (u) => /mercadoli[bv]re|meli\.la/i.test(u) ? "Mercado Libre" : /amazon\./i.test(u) ? "Amazon" : "la tienda";
const ml = (label) => "https://listado.mercadolibre.com.ar/" + encodeURIComponent(String(label).trim().toLowerCase().replace(/\s+/g, "-"));
/* otra fiesta (Año Nuevo): window.FIESTA = { icon, night, paper, confetti, pages: { código: dirección } } */
const F = window.FIESTA || {}, ICON = F.icon || "🎄";
const page = () => F.pages?.[code] || `${F.page || "navidad.html"}?e=${encodeURIComponent(code)}${q}`;

const cv = $("#sky"), cx = cv.getContext("2d"); let bits = [];
function size() { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); } size(); addEventListener("resize", size);
function confetti(el) { const r = el ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 3, width: 0, height: 0 }, x = r.left + r.width / 2, y = r.top + r.height / 2, c = F.confetti || ["#c2353b", "#f0c66e", "#2f6b4f", "#fffaf0", "#f3c4c0"];
  for (let i = 0; i < 130; i++) { const a = Math.random() * 6.28, v = 4 + Math.random() * 10; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: Math.random() * 6, c: c[i % 5], t: 0 }); } }
(function loop() { cx.clearRect(0, 0, innerWidth, innerHeight); bits = bits.filter((b) => b.t < 160); for (const b of bits) { b.t++; b.vy += .24; b.x += b.vx; b.y += b.vy; b.r += .15; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.globalAlpha = 1 - b.t / 160; cx.fillStyle = b.c; cx.fillRect(-5, -3, 10, 6); cx.restore(); } requestAnimationFrame(loop); })();

let d = null;
const top = `<header class="top"><span class="mark">IT’S MY DAY</span>${SUPA.test ? '<span class="small">🧪 Modo prueba</span>' : ""}</header>`;
async function boot() {
  let dev = null; try { dev = localStorage.getItem("imd_dev"); if (!dev) { dev = crypto.randomUUID(); localStorage.setItem("imd_dev", dev); } } catch {}
  try { d = await SUPA.rpc("person_get", { p_code: code, p_invite: invite, p_device: dev }); } catch (e) { console.warn(e); }
  if (!d) { app.innerHTML = `${top}<main class="pn"><div class="wrap card done-big"><div class="em">🎁</div><h2>Este link no funciona</h2><p class="lead" style="margin:10px auto 0">Pedile a quien organiza que te lo mande de nuevo.</p></div></main>`; return; }
  if (d.locked) { app.innerHTML = `${top}<main class="pn"><div class="wrap card done-big"><div class="em">🔒</div><h2>Este link ya se abrió en otro celular</h2><p class="lead" style="margin:10px auto 0">Para que el amigo invisible sea secreto, cada link funciona en un solo celular: el primero que lo abrió.</p><p class="small" style="margin-top:14px">¿Sos ${esc(d.me.name)} y cambiaste de celu o de navegador? Pedile a quien organiza que te lo libere.</p></div></main>`; return; }
  d.status === "active" && d.santa ? reveal() : choose();
}

/* ---------- elegir mis 5 regalos ---------- */
function choose() {
  const w = d.me.wishes, slots = Array.from({ length: 5 }, (_, i) => w[i] || { label: "", link: "", price: "" });
  app.innerHTML = `${top}<main class="pn"><div class="wrap">
    <p class="kicker">${ICON} ${esc(F.titles?.[code] || d.title)}</p><h1>¡Hola, <i>${esc(d.me.name)}</i>!</h1>
    <p class="lead">Elegí hasta <b>5 regalos</b> que te encantaría recibir. Es sorpresa: nadie sabe quién los pidió, y al que le toque regalarte elige uno de estos 5.${d.budget ? `<br><span class="pill" style="margin-top:12px">💸 Tope sugerido: ${esc(d.budget.replace(/^Hasta/, "hasta").replace(" (sugerido)", ""))}</span>` : ""}</p>
    <p class="ruleta">🎡 <b>Cuando todos hayan elegido sus regalos, activamos la ruleta del amigo invisible.</b> Con este mismo link vas a descubrir a quién le regalás.</p>
    <form class="card" id="wf" style="margin-top:28px"><h2>Mis 5 regalos 🎁</h2><p class="small">Si tenés el link (de Mercado Libre o de cualquier tienda), pegalo así no hay confusiones. Si no, con el nombre alcanza.</p>
      <div class="slots">${slots.map((s, i) => `<div class="slot" style="--i:${i}"><span class="n">${i + 1}</span><div class="f">
        <input class="lb" maxlength="80" placeholder="${["Ej.: Auriculares inalámbricos", "Ej.: Un libro de cocina", "Ej.: Perfume", "Ej.: Zapatillas talle 38", "Ej.: Una planta"][i]}" value="${esc(s.label)}" aria-label="Regalo ${i + 1}">
        <div class="f2"><input class="lk" type="url" inputmode="url" maxlength="500" placeholder="Link (opcional)" value="${esc(s.link)}" aria-label="Link ${i + 1}"><input class="pr" inputmode="numeric" maxlength="11" placeholder="Precio aprox." value="${esc(s.price ?? "")}" aria-label="Precio ${i + 1}"></div></div></div>`).join("")}</div>
      <div class="nav-btns"><span class="small">${w.length ? `Guardaste ${w.length}. Podés cambiarlos hasta que se active la página.` : "Podés volver a este link para cambiarlos."}</span><button class="btn red">Guardar mis regalos ✨</button></div></form>
    ${window.Redes ? Redes("es", false) : ""}
  </div></main>`;
}
async function saveWishes() {
  const ws = $$(".slot").map((s) => ({ label: $(".lb", s).value.trim(), link: $(".lk", s).value.trim(), price: $(".pr", s).value.replace(/\D/g, "") })).filter((w) => w.label);
  if (!ws.length) return toast("Escribí al menos un regalo ✍️");
  const bad = ws.find((w) => w.link && !/^https:\/\/\S+$/i.test(w.link)); if (bad) return toast("El link tiene que empezar con https://");
  const max = +String(d.budget || "").replace(/\D/g, ""); if (max && ws.some((w) => +w.price > max * 1.15) && !saveWishes.ok) { saveWishes.ok = 1; return toast(`Alguno se pasa del tope sugerido (${d.budget.replace(" (sugerido)", "")}). Si igual lo querés, tocá Guardar de nuevo 🙂`); }
  try { await SUPA.rpc("person_wishes", { p_code: code, p_invite: invite, p_wishes: ws.map((w) => ({ ...w, price: w.price || null })) }); }
  catch (e) { return toast(/locked/.test(e.message) ? `La página ya se activó: ya no se pueden cambiar ${ICON}` : "No se pudo guardar. Probá de nuevo 🙏"); }
  d.me.wishes = ws; confetti($("#wf .btn")); toast("¡Guardado! Ahora es secreto 🤫");
  $("#wf .nav-btns .small").textContent = `Guardaste ${ws.length}. Podés cambiarlos hasta que se active la página.`;
}

/* ---------- descubrir a quién le regalo ---------- */
let g3d = null;
function reveal() {
  const s = d.santa, ch = d.me.chosen;
  app.innerHTML = `${top}<main class="rv">
    <h1>¡Hola, ${esc(d.me.name)}!</h1><p class="sub">Tu amigo invisible es…</p>
    <div class="stage"><canvas aria-label="Tocá el regalo para abrirlo"></canvas><p class="tap">Tocá el regalo para abrirlo</p></div>
    <div class="name" aria-live="polite"></div>
    <div class="after"><p class="sub">Shh, es secreto 🤫</p>
      <div class="facts" style="justify-content:center">${d.budget ? `<span class="pill">💸 ${esc(d.budget)}</span>` : ""}</div>
      ${s.wishes.length ? `<h2 style="margin-top:46px;font-size:clamp(1.8rem,4vw,2.6rem)">${esc(s.name)} pidió estos ${s.wishes.length}</h2><p class="sub">Elegí uno para regalarle</p>
        <div class="wishes" id="ws">${s.wishes.map((w, i) => card(w, i, ch === i)).join("")}</div>${s.wishes.some((w) => /meli\.la|mercadoli/.test(w.link || window.linkDe?.(w.label) || "")) ? `<p class="small" style="margin-top:18px;opacity:.75">Algunos links son de afiliado de Mercado Libre: si comprás, IT’S MY DAY puede recibir una comisión, sin costo extra para vos.</p>` : ""}`
      : `<p class="lead" style="margin:30px auto 0">${esc(s.name)} todavía no eligió sus regalos. Volvé a este link más tarde.</p>`}
      <p style="margin-top:40px"><a class="btn" href="${esc(page())}">Ver la página de la fiesta ${ICON}</a></p>
    ${window.Redes ? Redes("es", false) : ""}</div></main><footer>Hecho con <b>IT’S MY DAY</b></footer>`;
  const open = () => { const rv = $(".rv"); if (rv.classList.contains("shown")) return; $(".name").textContent = s.name; rv.classList.add("shown"); confetti($(".name")); setTimeout(() => confetti($(".name")), 500); navigator.vibrate?.([30, 40, 70]); };
  if (ch != null) open();
  (async () => { const c = $(".stage canvas"); try { g3d = await Gifts3D(c, { mode: "single", night: !!F.night, paper: F.paper, onOpen: open }); if (ch != null) g3d.open(); } catch (e) { console.warn(e); $(".stage").addEventListener("click", open); } })();
}
const card = (w, i, on) => { const link = w.link || window.linkDe?.(w.label) || ml(w.label);
  return `<article class="wish${on ? " chosen" : ""}" style="--i:${i}"><figure>${window.fotoDe?.(w.label, i) ? `<img src="assets/gifts/${fotoDe(w.label, i)}.jpg" alt="" loading="lazy">` : `<div class="noimg">${["🎁", "🎀", "✨", "💝", "🌟"][i % 5]}</div>`}</figure>${on ? `<span class="ribbon mine">Lo regalás vos ✨</span>` : ""}
    <div class="b"><h4>${esc(w.label)}</h4><span class="price">${[money(w.price), w.link ? "en " + shop(w.link) : "buscar en Mercado Libre"].filter(Boolean).join(" · ")}</span>
    <div class="acts">${on ? `<a class="btn red" target="_blank" rel="noopener" href="${esc(link)}">Comprar ↗</a><button class="btn sm" data-pick="-1">Cambiar</button>`
      : `<button class="btn red" data-pick="${i}">Elijo este 🎁</button><a class="btn sm" target="_blank" rel="noopener" href="${esc(link)}">Ver ↗</a>`}</div></div></article>`; };

app.addEventListener("submit", (e) => { e.preventDefault(); if (e.target.id === "wf") saveWishes(); });
app.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-pick]"); if (!b) return;
  const i = +b.dataset.pick; await SUPA.rpc("person_choose", { p_code: code, p_invite: invite, p_idx: i }); d.me.chosen = i < 0 ? null : i;
  $("#ws").innerHTML = d.santa.wishes.map((w, j) => card(w, j, d.me.chosen === j)).join("");
  if (i >= 0) { toast("¡Elegido! Ya podés comprarlo 🛍️"); confetti($("#ws .wish.chosen")); }
});
boot();
})();
