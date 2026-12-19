/* Panel de Aldi: pedidos que mandan los anfitriones. Revisar, cambiar links por los de afiliado, activar (sortea el
   amigo invisible) y avisarle al anfitrión por mail o WhatsApp. Entra con el usuario de Supabase que está en public.admins. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 3500); };
const base = location.origin + location.pathname.replace(/[^/]*$/, ""), q = SUPA.test ? "&prueba=1" : "";
const digits = (p) => String(p || "").replace(/\D/g, "");
const STATUS = { draft: "Completando", sent: "Para activar", active: "Activa" };
const ago = (t) => { if (!t) return ""; const m = Math.round((Date.now() - new Date(t)) / 60000); return m < 60 ? `hace ${m} min` : m < 1440 ? `hace ${Math.round(m / 60)} h` : `hace ${Math.round(m / 1440)} días`; };
const top = `<header class="top"><span class="mark">IT’S MY DAY</span><span class="small">${SUPA.test ? "🧪 Modo prueba" : "Pedidos"}</span>${SUPA.admin.in() && !SUPA.test ? '<button class="btn sm" id="out">Salir</button>' : ""}</header>`;
let orders = [], cur = null, people = [];

function login() {
  app.innerHTML = `${top}<main class="pn"><div class="wrap" style="max-width:460px"><form class="card form" id="lf"><h2>Entrar</h2>
    <label>Mail<input id="em" type="email" autocomplete="username" required></label><label>Contraseña<input id="pw" type="password" autocomplete="current-password" required></label>
    <button class="btn red">Entrar</button></form></div></main>`;
}
async function list() {
  try { orders = await SUPA.admin.list(); } catch (e) { if (e.status === 401) return login(); toast("No se pudieron leer los pedidos"); orders = []; }
  const rank = { sent: 0, draft: 1, active: 2 };
  orders.sort((a, b) => rank[a.status] - rank[b.status] || String(b.sent_at || b.created_at).localeCompare(String(a.sent_at || a.created_at)));
  const n = orders.filter((o) => o.status === "sent").length;
  reach();
  app.innerHTML = `${top}<main class="pn"><div class="wrap"><p class="kicker">Pedidos de páginas</p><h1>${n ? `<i>${n}</i> para activar` : "Todo al día ✨"}</h1>
    <p class="lead">Prometimos activarlas en 24 horas desde que el anfitrión las envía.</p>
    <div id="alcance"></div>
    <div class="orders">${orders.map((o) => { const late = o.status === "sent" && Date.now() - new Date(o.sent_at) > 24 * 3600e3;
      return `<button class="order" data-open="${esc(o.code)}"><span class="t"><b>${esc(o.host.title || "Navidad")}</b><span class="small">${esc(o.host.first)} ${esc(o.host.last)} · ${esc(o.host.date)} ${esc(o.host.time)} · ${esc(o.host.venue)}</span></span>
        <span class="st ${o.status}">${STATUS[o.status]}</span><span class="small">${o.status === "sent" ? (late ? "⚠️ " : "") + "enviado " + ago(o.sent_at) : o.status === "active" ? "activada " + ago(o.activated_at) : ""}</span></button>`; }).join("") || `<p class="small">Todavía no hay pedidos.</p>`}</div>
    <p class="small" style="margin-top:22px">Link para mandarle a un anfitrión nuevo: <b>${esc(base)}anfitrion.html</b></p></div></main>`;
}
/* alcance: visitas anónimas (una por día, página y navegador) y cuántos llegaron al formulario */
const PAGES = { inicio: "Inicio (itsmyday.app)", navidad: "Demo de Navidad", anfitrion: "Panel del anfitrión", "mi-regalo": "Elegir regalos", fiesta: "Fiestas de Navidad", babyshower: "Demo baby shower", birthdayboy: "Demo cumple Theo", birthdaygirl: "Demo cumple Ellie", wedding: "Demo casamiento", birthday: "Cumple de Aldi", "test-party": "Fiesta de prueba" };
const ZONAS = {
  "America/Argentina/Buenos_Aires": "🇦🇷 Buenos Aires y región", "America/Buenos_Aires": "🇦🇷 Buenos Aires y región",
  "America/Argentina/Cordoba": "🇦🇷 Córdoba (y otras provincias del centro/norte)", "America/Cordoba": "🇦🇷 Córdoba (y otras del centro/norte)",
  "America/Argentina/Salta": "🇦🇷 Salta", "America/Argentina/Jujuy": "🇦🇷 Jujuy", "America/Argentina/Tucuman": "🇦🇷 Tucumán",
  "America/Argentina/Catamarca": "🇦🇷 Catamarca", "America/Argentina/La_Rioja": "🇦🇷 La Rioja", "America/Argentina/San_Juan": "🇦🇷 San Juan",
  "America/Argentina/Mendoza": "🇦🇷 Mendoza", "America/Argentina/San_Luis": "🇦🇷 San Luis", "America/Argentina/Rio_Gallegos": "🇦🇷 Santa Cruz",
  "America/Argentina/Ushuaia": "🇦🇷 Tierra del Fuego",
  "America/Montevideo": "🇺🇾 Uruguay", "America/Santiago": "🇨🇱 Chile", "America/Asuncion": "🇵🇾 Paraguay", "America/La_Paz": "🇧🇴 Bolivia",
  "America/Sao_Paulo": "🇧🇷 Brasil", "America/Lima": "🇵🇪 Perú", "America/Bogota": "🇨🇴 Colombia", "America/Mexico_City": "🇲🇽 México",
  "America/Caracas": "🇻🇪 Venezuela", "America/Guayaquil": "🇪🇨 Ecuador",
  "America/New_York": "🇺🇸 EE. UU. (Este: NY, Florida…)", "America/Chicago": "🇺🇸 EE. UU. (Centro: Texas, Chicago…)",
  "America/Denver": "🇺🇸 EE. UU. (Montaña: Colorado…)", "America/Phoenix": "🇺🇸 EE. UU. (Arizona)", "America/Los_Angeles": "🇺🇸 EE. UU. (Oeste: California…)",
  "America/Toronto": "🇨🇦 Canadá (Este)", "America/Vancouver": "🇨🇦 Canadá (Oeste)",
  "Europe/Madrid": "🇪🇸 España", "Europe/London": "🇬🇧 Reino Unido", "Europe/Rome": "🇮🇹 Italia", "Europe/Paris": "🇫🇷 Francia", "Europe/Berlin": "🇩🇪 Alemania",
  "Australia/Sydney": "🇦🇺 Australia (Sídney)", "?": "Sin dato (visitas de antes)",
};
const zona = (tz) => ZONAS[tz] || tz.replace(/_/g, " ").split("/").slice(-1)[0] + " · " + tz.split("/")[0].replace("America", "América").replace("Europe", "Europa");
function placesHTML(list) {
  if (!list || !list.length) return '<p class="small">Todavía nada</p>';
  return list.map((x) => `<p><span>${esc(zona(x.tz))}</span><b>${x.n}</b></p>`).join("");
}
async function reach() {
  let s; try { s = await SUPA.rpc("visit_stats"); } catch { return; } if (!s || !$("#alcance")) return;
  const o = s.orders || {}, forms = (o.draft || 0) + (o.sent || 0) + (o.active || 0), sent = (o.sent || 0) + (o.active || 0);
  const max = Math.max(1, ...s.days.map((d) => d.n));
  $("#alcance").innerHTML = `<div class="card alcance"><h3>📈 Alcance</h3>
    <div class="kpis"><div><b>${s.people}</b><span>personas entraron</span></div><div><b>${s.today}</b><span>hoy</span></div>
      <div><b>${forms}</b><span>empezaron el formulario</span></div><div><b>${sent}</b><span>lo enviaron · quedan <b>${Math.max(0, 100 - sent)}</b> gratis</span></div></div>
    ${s.days.length ? `<div class="dias">${s.days.map((d) => `<i style="height:${Math.max(4, d.n / max * 100)}%" title="${esc(d.day)}: ${d.n}"><em>${d.n}</em></i>`).join("")}</div><p class="small">Personas por día (últimos 14 días)</p>` : ""}
    <div class="two"><div><b class="small">📍 Desde dónde entraron</b>${placesHTML(s.places)}</div></div>
    <div class="two"><div><b class="small">De dónde vinieron</b>${s.srcs.map((x) => `<p><span>${esc(x.src)}</span><b>${x.n}</b></p>`).join("") || '<p class="small">Todavía nada</p>'}</div>
      <div><b class="small">Qué páginas abrieron</b>${Object.entries(s.pages).map(([k, n]) => `<p><span>${esc(PAGES[k] || k)}</span><b>${n}</b></p>`).join("") || '<p class="small">Todavía nada</p>'}</div></div>
    <p class="small">Para saber de qué red vino cada uno, usá links con <b>?src=</b>: itsmyday.app/?src=instagram · itsmyday.app/navidad/?src=tiktok · ?src=whatsapp. Para que no te cuente a vos en este celu/compu: tocá <button class="btn sm" id="notrack">No contarme</button></p></div>`;
}
async function open(code) {
  cur = orders.find((o) => o.code === code); people = await SUPA.admin.people(code);
  const h = cur.host, page = `${base}?e=${cur.code}${q}`, names = Object.fromEntries(people.map((p) => [p.id, p.name]));
  const mail = `mailto:${encodeURIComponent(h.email)}?subject=${encodeURIComponent(`¡Tu página "${h.title}" está lista! 🎄`)}&body=${encodeURIComponent(`¡Hola ${h.first}!\n\nTu página ya está activa:\n${page}\n\nYa sorteamos el amigo invisible. Cada participante entra a su mismo link personal (el que usó para elegir sus regalos) y descubre a quién le regala.\nCompartí la página con los invitados para que elijan qué llevan a la canasta y confirmen si van.\n\n¡Felices fiestas!\nIT'S MY DAY`)}`;
  const wa = `https://wa.me/${digits(h.phone)}?text=${encodeURIComponent(`¡Hola ${h.first}! Tu página "${h.title}" ya está lista 🎄\n${page}\nCada uno descubre su amigo invisible desde su link personal.`)}`;
  app.innerHTML = `${top}<main class="pn"><div class="wrap"><button class="btn sm" id="back">← Pedidos</button>
    <p class="kicker" style="margin-top:22px"><span class="st ${cur.status}">${STATUS[cur.status]}</span> ${cur.sent_at ? "· enviado " + ago(cur.sent_at) : ""}</p><h1>${esc(h.title)}</h1>
    <div class="summary">
      <div><b>Anfitrión</b>${esc(h.first)} ${esc(h.last)} · <a href="https://wa.me/${digits(h.phone)}" target="_blank" rel="noopener">${esc(h.phone)}</a> · <a href="mailto:${esc(h.email)}">${esc(h.email)}</a></div>
      <div><b>La fiesta</b>${esc(h.date)} · ${esc(h.time)} h · ${esc(h.venue)}${h.address ? " · " + esc(h.address) : ""}${h.maps ? ` · <a href="${esc(h.maps)}" target="_blank" rel="noopener">Google Maps ↗</a>` : ""}${h.budget ? `<br>Presupuesto: ${esc(h.budget)}` : ""}${h.avoid ? `<br>No se tocan: ${esc(h.avoid).replace(/\n/g, " · ")}` : ""}</div>
      <div><b>Canasta (${cur.items.length})</b>${cur.items.map((i) => esc(i.label) + (i.n > 1 ? ` ×${i.n}` : "")).join(" · ")}</div>
    </div>
    <h2 style="margin-top:36px;font-size:1.8rem">Regalos <span class="small">· cambiá los links por los de afiliado antes de activar</span></h2>
    ${people.map((p) => `<div class="pcard" data-p="${esc(p.id)}"><b>${esc(p.name)}</b> <span class="small">${p.phone ? esc(p.phone) + " · " : ""}${p.wishes.length} regalos${p.santa ? ` · le regala a ${esc(names[p.santa])}${p.chosen != null ? ` (eligió el ${p.chosen + 1})` : ""}` : ""}</span>
      <div class="wl">${p.wishes.map((w, i) => `<div class="row"><input class="wl-l" value="${esc(w.label)}" aria-label="Regalo"><input class="wl-k" value="${esc(w.link)}" placeholder="Link de afiliado" aria-label="Link"><input class="wl-p" value="${esc(w.price ?? "")}" style="max-width:110px" aria-label="Precio"><a class="btn sm" target="_blank" rel="noopener" href="${esc(w.link || "https://listado.mercadolibre.com.ar/" + encodeURIComponent(w.label))}">↗</a></div>`).join("")}</div>
      ${p.wishes.length ? `<button class="btn sm" data-save="${esc(p.id)}" style="margin-top:8px">Guardar links</button>` : ""}</div>`).join("")}
    <div class="card" style="margin-top:30px">${cur.status === "active"
      ? `<h2>Activa ✨</h2><p class="lead">Página: <a href="${esc(page)}" target="_blank" rel="noopener">${esc(page)}</a></p><div class="cta" style="margin-top:18px"><a class="btn red" href="${esc(mail)}">✉️ Mail al anfitrión</a><a class="btn wa" target="_blank" rel="noopener" href="${esc(wa)}">WhatsApp</a></div>`
      : `<h2>Activar</h2><p class="lead">Sortea el amigo invisible y publica la página. Después ya no se pueden cambiar los regalos.${people.some((p) => !p.wishes.length) ? ` <b>Ojo:</b> ${people.filter((p) => !p.wishes.length).map((p) => esc(p.name)).join(", ")} todavía no eligió.` : ""}</p>
        <button class="btn red" id="act" style="margin-top:18px">🎩 Activar y sortear</button>`}</div>
  </div></main>`;
}

app.addEventListener("submit", async (e) => { e.preventDefault(); if (e.target.id === "lf") { try { await SUPA.admin.login($("#em").value.trim(), $("#pw").value); list(); } catch { toast("Mail o contraseña incorrectos"); } } });
app.addEventListener("click", async (e) => {
  const b = e.target.closest("button,a"); if (!b) return;
  if (b.dataset.open) open(b.dataset.open);
  else if (b.id === "back") list();
  else if (b.id === "out") { SUPA.admin.out(); login(); }
  else if (b.id === "notrack") { try { localStorage.setItem("imd_no_track", "1"); } catch {} b.textContent = "Listo ✓"; b.disabled = true; }
  else if (b.dataset.save) { const c = b.closest(".pcard"), ws = $$(".wl .row", c).map((r) => ({ label: $(".wl-l", r).value.trim(), link: $(".wl-k", r).value.trim(), price: +$(".wl-p", r).value.replace(/\D/g, "") || null }));
    if (ws.some((w) => w.link && !/^https:\/\/\S+$/i.test(w.link))) return toast("Los links tienen que empezar con https://");
    try { await SUPA.admin.setWishes(cur.code, b.dataset.save, ws); toast("Guardado ✨"); } catch { toast("No se pudo guardar"); } }
  else if (b.id === "act") {
    if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "¿Seguro? Tocá de nuevo para sortear"; return; }
    b.disabled = true; try { await SUPA.rpc("order_activate", { p_code: cur.code }); toast("¡Activada! Avisale al anfitrión 🎉"); orders = await SUPA.admin.list(); open(cur.code); }
    catch (err) { b.disabled = false; toast(/cannot_draw/.test(err.message) ? "Con esas parejas no se puede sortear" : /need_3/.test(err.message) ? "Hacen falta al menos 3 participantes" : "No se pudo activar: " + err.message); }
  }
});
SUPA.admin.in() ? list() : login();
})();
