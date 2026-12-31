/* Panel de Aldi: pedidos que mandan los anfitriones. Revisar, cambiar links por los de afiliado, activar (sortea el
   amigo invisible) y avisarle al anfitrión por mail o WhatsApp. Entra con el usuario de Supabase que está en public.admins. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], app = $("#app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 3500); };
let LANG = (() => { try { return localStorage.getItem("imd_admin_lang") || "en"; } catch { return "en"; } })();
const t = (es, en) => (LANG === "en" ? en : es);
let view = "login";
const base = location.origin + location.pathname.replace(/[^/]*$/, ""), q = SUPA.test ? "&prueba=1" : "";
const digits = (p) => String(p || "").replace(/\D/g, "");
const STATUS = () => t({ draft: "Completando", sent: "Para activar", active: "Activa" }, { draft: "Filling in", sent: "To activate", active: "Active" });
const ago = (d) => { if (!d) return ""; const m = Math.round((Date.now() - new Date(d)) / 60000), v = m < 60 ? `${m} min` : m < 1440 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} ${t("días", "days")}`; return t(`hace ${v}`, `${v} ago`); };
const top = () => `<header class="top"><span class="mark logo3d" aria-label="IT’S MY DAY">IT<i>’</i>S MY DAY</span><span class="small">${SUPA.test ? t("🧪 Modo prueba", "🧪 Test mode") : t("Pedidos", "Orders")}</span><span class="langs"><button class="btn sm${LANG === "es" ? " on" : ""}" data-lang="es">ES</button><button class="btn sm${LANG === "en" ? " on" : ""}" data-lang="en">EN</button></span>${SUPA.admin.in() && !SUPA.test ? `<button class="btn sm" id="out">${t("Salir", "Log out")}</button>` : ""}</header>`;
let orders = [], cur = null, people = [], tab = "pedidos", filtro = "todos", pagos = null;
/* plantillas que se pueden mostrar o mandar a un cliente */
const PLANTILLAS = [["Casamiento", "Wedding", "/wedding/", "/assets/site/p/casamiento-pc-es.jpg"], ["Quinceañera", "Quinceañera", "/quince/", "/assets/site/p/quince-pc-es.jpg"], ["Cumple de dinosaurios", "Dinosaur birthday", "/birthdayboy/", "/birthdayboy/assets/dinos/og.jpg"], ["Cumple de sirenas", "Mermaid birthday", "/birthdaygirl/", "/birthdaygirl/assets/sea/og.jpg"], ["Cumple de grandes", "Grown-up birthday", "/birthday/", "/assets/site/p/cumple-grandes-pc-es.jpg"], ["Cumple gamer y ciber", "Gamer & cyber birthday", "/f/?ejemplo=cumple-grandes&d=gamer", "/assets/site/p/gamer.jpg"], ["Baby shower", "Baby shower", "/babyshower/", "/assets/site/p/baby-shower-pc-es.jpg"], ["Navidad", "Christmas", "/navidad/", ""], ["Año Nuevo", "New Year", "/newyear2027/", "/newyear2027/portada.jpg"], ["Amigo invisible", "Secret Santa", "/amigoinvisible/", "/assets/site/og-amigo.jpg"], ["Carta de San Valentín", "Valentine’s letter", "/sanvalentin/", "/assets/site/og-carta.jpg"]];
/* fechas y cobros */
const dias = (d) => { if (!d) return null; const h = new Date(); h.setHours(0, 0, 0, 0); const n = Math.round((new Date(d + "T00:00") - h) / 864e5); return Number.isNaN(n) ? null : n; };
const falta = (d) => { const n = dias(d); return n === null ? "" : n < 0 ? t("ya pasó", "past") : n === 0 ? t("¡es hoy!", "today!") : n === 1 ? t("es mañana", "tomorrow") : t(`faltan ${n} días`, `in ${n} days`); };
const plata = (n, m) => `${m === "USD" ? "US$" : "$"}${Number(n).toLocaleString("es-AR")}`;
const suma = (l) => ["ARS", "USD"].map((m) => [m, l.filter((p) => p.currency === m).reduce((a, p) => a + Number(p.amount), 0)]).filter(([, v]) => v).map(([m, v]) => plata(v, m)).join(" + ");
const cobro = (o) => { if (!pagos) return ""; const l = pagos.filter((p) => p.order_code === o.code); if (l.some((p) => p.kind === "saldo")) return `<span class="cob ok">${t("Pagado", "Paid")} · ${suma(l)}</span>`; if (l.length) return `<span class="cob ok">${t("Seña pagada", "Deposit paid")} · ${suma(l)}</span>`; return o.host.plan === "medida" ? `<span class="cob no">${t("Seña pendiente", "Deposit pending")}</span>` : ""; };
function cobrosHTML() {
  if (!pagos) return `<div class="card" style="margin-top:30px"><h2>💵 ${t("Cobros", "Payments")}</h2><p class="small">${t("No se pudieron leer los cobros.", "Couldn’t load the payments.")}</p></div>`;
  const l = pagos.filter((p) => p.order_code === cur.code), tipo = { sena: t("Seña", "Deposit"), saldo: t("Saldo", "Balance") };
  return `<div class="card cobros" style="margin-top:30px"><h2>💵 ${t("Cobros", "Payments")}</h2><div class="pot">${l.map((p) => `<p><span>${tipo[p.kind]} · ${esc(p.paid_on.split("-").reverse().join("/"))}</span><b>${plata(p.amount, p.currency)} <button class="btn sm" data-delpay="${p.id}">${t("Quitar", "Remove")}</button></b></p>`).join("") || `<p class="small">${t("Todavía no anotaste ningún cobro.", "No payments recorded yet.")}</p>`}</div>
    <div class="payf"><select id="payk" aria-label="${t("Tipo", "Type")}"><option value="sena">${tipo.sena}</option><option value="saldo"${l.length ? " selected" : ""}>${tipo.saldo}</option></select><input id="paya" type="number" min="1" inputmode="decimal" placeholder="${t("Monto", "Amount")}" aria-label="${t("Monto", "Amount")}"><select id="paym" aria-label="${t("Moneda", "Currency")}"><option>ARS</option><option>USD</option></select><button class="btn red sm" id="addpay">${t("Anotar cobro", "Add payment")}</button></div></div>`;
}
const leerPagos = async () => { try { pagos = await SUPA.admin.payments(); } catch { pagos = null; } };

function login() {
  view = "login";
  app.innerHTML = `${top()}<main class="pn"><div class="wrap" style="max-width:460px"><form class="card form" id="lf"><h2>${t("Entrar", "Log in")}</h2>
    <label>${t("Mail", "Email")}<input id="em" type="email" autocomplete="username" required></label><label>${t("Contraseña", "Password")}<input id="pw" type="password" autocomplete="current-password" required></label>
    <button class="btn red">${t("Entrar", "Log in")}</button></form></div></main>`;
}
async function list() {
  view = "list";
  try { orders = await SUPA.admin.list(); } catch (e) { if (e.status === 401) return login(); toast(t("No se pudieron leer los pedidos", "Couldn’t load the orders")); orders = []; }
  await leerPagos();
  /* primero lo que hay que atender; dentro de cada grupo, la fiesta más cercana (las pasadas al final) */
  const rank = { sent: 0, draft: 1, active: 2 }, cerca = (o) => { const d = dias(o.host.date); return d === null ? 1e5 : d < 0 ? 2e5 - d : d; };
  orders.sort((a, b) => rank[a.status] - rank[b.status] || cerca(a) - cerca(b));
  const n = orders.filter((o) => o.status === "sent").length;
  const tabs = `<nav class="pills">${[["pedidos", `📋 ${t("Pedidos", "Orders")}${n ? ` (${n})` : ""}`], ["plantillas", `🎨 ${t("Plantillas", "Templates")}`], ["visitas", `📈 ${t("Visitas", "Visits")}`]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}" aria-pressed="${tab === k}">${l}</button>`).join("")}</nav>`;
  if (tab === "visitas") { app.innerHTML = `${top()}<main class="pn"><div class="wrap">${tabs}<div id="alcance"><p class="small">${t("Cargando…", "Loading…")}</p></div></div></main>`; reach(); return; }
  if (tab === "plantillas") { app.innerHTML = `${top()}<main class="pn"><div class="wrap">${tabs}<div class="plant">${PLANTILLAS.map(([es, en, url, img]) => `<div class="card">${img ? `<img src="${img}" alt="" >` : `<div class="sinfoto">🎄</div>`}<b>${t(es, en)}</b><div class="cta"><a class="btn sm" target="_blank" rel="noopener" href="${url}">${t("Ver demo", "View demo")}</a><button class="btn sm" data-copia="${url}">${t("Copiar link", "Copy link")}</button></div></div>`).join("")}</div></div></main>`; return; }
  setTimeout(potSummaries, 0);
  const mes = new Date().toLocaleDateString("sv").slice(0, 7), delMes = pagos ? suma(pagos.filter((p) => p.paid_on.startsWith(mes))) || "$0" : "—";
  const por = (s) => orders.filter((o) => o.status === s).length, hoy = new Date().toLocaleDateString("sv"), vienen = orders.filter((o) => o.host.date >= hoy).length;
  const kpis = `<div class="pnk">${[[t("Para atender", "To handle"), n], [t("Activas", "Active"), por("active")], [t("Fiestas por venir", "Upcoming parties"), vienen], [t("Pedidos en total", "Total orders"), orders.length], [t("Cobrado este mes", "Collected this month"), delMes]].map(([a, b]) => `<div class="card"><small>${a}</small><b>${b}</b></div>`).join("")}</div>`;
  const chips = `<div class="pills chips">${[["todos", t("Todos", "All"), orders.length], ["sent", t("Para atender", "To handle"), n], ["active", t("Activas", "Active"), por("active")], ["draft", t("Completando", "Filling in"), por("draft")]].map(([k, l, c]) => `<button class="${filtro === k ? "on" : ""}" data-filtro="${k}" aria-pressed="${filtro === k}">${l}<span>${c}</span></button>`).join("")}</div>`;
  app.innerHTML = `${top()}<main class="pn"><div class="wrap">${tabs}<p class="kicker">${t("Pedidos de páginas", "Page orders")}</p><h1>${n ? `<i>${n}</i> ${t("para atender", "to handle")}` : t("Todo al día ✨", "All caught up ✨")}</h1>
    <p class="lead">${t("Las páginas con plantilla se arman solas: revisalas, poné los links de asociados y activalas en 30 minutos. Las de Año Nuevo, también en 30.", "Template pages build themselves: review them, add the affiliate links and activate them within 30 minutes. New Year pages, within 30 too.")}</p>
    <button class="btn sm" id="suelta" style="margin:18px 0">💌 ${t("Tarjeta suelta (US$5)", "Single card (US$5)")}</button>
    ${kpis}${chips}<div class="orders">${orders.filter((o) => filtro === "todos" || o.status === filtro).map((o) => { const late = o.status === "sent" && Date.now() - new Date(o.sent_at) > (o.host.fn ? .5 : 24) * 3600e3;
      const wa = digits(o.host.phone).length > 6 ? `<a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/${digits(o.host.phone)}">WhatsApp</a>` : ""; return `<div class="ocard"><button class="order" data-open="${esc(o.code)}"><span class="t"><b>${o.host.fiesta === "pedido" ? `${esc(o.host.icono)} ${o.host.plan === "medida" ? t("[A MEDIDA] ", "[CUSTOM] ") : ""}` : ""}${esc(o.host.title || "Navidad")}</b><span class="small">${esc(o.host.first)} ${esc(o.host.last)} · ${esc(o.host.date)} ${esc(o.host.time)} · ${esc(o.host.venue)}</span><span class="small cuenta">${falta(o.host.date)}</span>${cobro(o)}</span>
        <span class="st ${o.status}">${o.host.fiesta === "pedido" && o.status !== "draft" ? (o.host.fn ? STATUS()[o.status] : o.status === "sent" ? t("Para responder", "To answer") : t("Respondido", "Answered")) : STATUS()[o.status]}</span><span class="small">${o.status === "sent" ? (late ? "⚠️ " : "") + t("enviado ", "sent ") + ago(o.sent_at) : o.status === "active" ? t("activada ", "activated ") + ago(o.activated_at) : ""}</span></button>${wa}</div>`; }).join("") || `<p class="small">${t("No hay pedidos acá.", "No orders here.")}</p>`}</div>
    <p class="small" style="margin-top:22px">${t("Link para mandarle a un anfitrión nuevo:", "Link to send to a new host:")} <b>https://itsmyday.app/pedir</b> · ${t("Año Nuevo", "New Year")}: <b>https://itsmyday.app/newyear2027/anfitrion.html</b></p></div></main>`;
}
/* alcance: visitas anónimas (una por día, página y navegador) y cuántos llegaron al formulario */
const PAGES = () => t({ inicio: "Inicio (itsmyday.app)", navidad: "Demo de Navidad", anfitrion: "Panel del anfitrión", "mi-regalo": "Elegir regalos", fiesta: "Fiestas de Navidad", babyshower: "Demo baby shower", birthdayboy: "Demo cumple Theo", birthdaygirl: "Demo cumple Ellie", wedding: "Demo casamiento", birthday: "Cumple de Aldi", "test-party": "Fiesta de prueba", pedir: "Formulario de pedido", newyear: "Año Nuevo" },
  { inicio: "Home (itsmyday.app)", navidad: "Christmas demo", anfitrion: "Host panel", "mi-regalo": "Pick gifts", fiesta: "Christmas parties", babyshower: "Baby shower demo", birthdayboy: "Theo birthday demo", birthdaygirl: "Ellie birthday demo", wedding: "Wedding demo", birthday: "Aldi’s birthday", "test-party": "Test party", pedir: "Request form", newyear: "New Year" });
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
const EN_Z = [["Buenos Aires y región", "Buenos Aires area"], ["Córdoba (y otras provincias del centro/norte)", "Córdoba (and other central/northern provinces)"], ["Córdoba (y otras del centro/norte)", "Córdoba (and other central/northern provinces)"], ["EE. UU.", "USA"], ["Este: NY, Florida…", "East: NY, Florida…"], ["Centro: Texas, Chicago…", "Central: Texas, Chicago…"], ["Montaña: Colorado…", "Mountain: Colorado…"], ["Oeste: California…", "West: California…"], ["Canadá (Este)", "Canada (East)"], ["Canadá (Oeste)", "Canada (West)"], ["España", "Spain"], ["Reino Unido", "UK"], ["Italia", "Italy"], ["Francia", "France"], ["Alemania", "Germany"], ["Brasil", "Brazil"], ["Perú", "Peru"], ["México", "Mexico"], ["Sídney", "Sydney"], ["Sin dato (visitas de antes)", "No data (older visits)"], ["América", "Americas"], ["Europa", "Europe"]];
const zona = (tz) => { const z = zonaES(tz); return LANG === "en" ? EN_Z.reduce((a, [es, en]) => a.split(es).join(en), z) : z; };
const zonaES = (tz) => ZONAS[tz] || tz.replace(/_/g, " ").split("/").slice(-1)[0] + " · " + tz.split("/")[0].replace("America", "América").replace("Europe", "Europa");
function placesHTML(list) {
  if (!list || !list.length) return `<p class="small">${t("Todavía nada", "Nothing yet")}</p>`;
  return list.map((x) => `<p><span>${esc(zona(x.tz))}</span><b>${x.n}</b></p>`).join("");
}
async function reach() {
  let s; try { s = await SUPA.rpc("visit_stats"); } catch { if ($("#alcance")) $("#alcance").innerHTML = `<p class="small">${t("No se pudieron leer las visitas", "Couldn’t load the visits")}</p>`; return; } if (!s || !$("#alcance")) return;
  const o = s.orders || {}, forms = (o.draft || 0) + (o.sent || 0) + (o.active || 0), sent = (o.sent || 0) + (o.active || 0);
  const max = Math.max(1, ...s.days.map((d) => d.n));
  $("#alcance").innerHTML = `<div class="card alcance"><h3>📈 ${t("Alcance", "Reach")}</h3>
    <div class="kpis"><div><b>${s.people}</b><span>${t("personas entraron", "people visited")}</span></div><div><b>${s.today}</b><span>${t("hoy", "today")}</span></div>
      <div><b>${forms}</b><span>${t("empezaron el formulario", "started the form")}</span></div><div><b>${sent}</b><span>${t("lo enviaron", "sent it")}</span></div></div>
    ${s.days.length ? `<div class="dias">${s.days.map((d) => `<i style="height:${Math.max(4, d.n / max * 100)}%" title="${esc(d.day)}: ${d.n}"><em>${d.n}</em></i>`).join("")}</div><p class="small">${t("Personas por día (últimos 14 días)", "People per day (last 14 days)")}</p>` : ""}
    <div class="two"><div><b class="small">📍 ${t("Desde dónde entraron", "Where they visited from")}</b>${placesHTML(s.places)}</div></div>
    <div class="two"><div><b class="small">${t("De dónde vinieron", "Traffic source")}</b>${s.srcs.map((x) => `<p><span>${esc(x.src)}</span><b>${x.n}</b></p>`).join("") || `<p class="small">${t("Todavía nada", "Nothing yet")}</p>`}</div>
      <div><b class="small">${t("Qué páginas abrieron", "Pages opened")}</b>${Object.entries(s.pages).map(([k, n]) => `<p><span>${esc(PAGES()[k] || k)}</span><b>${n}</b></p>`).join("") || `<p class="small">${t("Todavía nada", "Nothing yet")}</p>`}</div></div>
    <p class="small">${t("Para saber de qué red vino cada uno, usá links con", "To see which network each visit came from, use links with")} <b>?src=</b>: itsmyday.app/?src=instagram · itsmyday.app/navidad/?src=tiktok · ?src=whatsapp. ${t("Para que no te cuente a vos en este celu/compu, tocá", "So your own visits on this device aren’t counted, tap")} <button class="btn sm" id="notrack">${t("No contarme", "Don’t count me")}</button></p></div>`;
}
const NOBODY = "00000000-0000-0000-0000-000000000000";
const evList = async (code, type) => { try { return (await SUPA.rpc("event_list", { p_code: code, p_type: type, p_guest: NOBODY })) || []; } catch { return []; } };
function potHTML(items, claims, extras, rsvp) {
  const all = [...items.map((i) => ({ id: i.id, label: i.label, n: i.n || 1 })), ...extras.map((x) => ({ id: x.id, label: x.label, n: 1, extra: true }))];
  const missing = all.reduce((a, d) => a + Math.max(0, d.n - claims.filter((c) => c.id === d.id).length), 0);
  const yes = rsvp.filter((x) => x.going === "yes"), no = rsvp.filter((x) => x.going !== "yes"), heads = yes.reduce((a, x) => a + (x.count || 1), 0);
  return `<div class="card" style="margin-top:30px"><h2 style="font-size:1.6rem">🧺 ${t("Canasta: quién lleva qué", "Potluck: who brings what")}</h2>
    <p class="small">${missing ? t(`Faltan ${missing} cosas`, `${missing} items still missing`) : t("¡Está todo cubierto! 🎉", "Everything is covered! 🎉")}</p>
    <div class="pot">${all.map((d) => { const who = claims.filter((c) => c.id === d.id).map((c) => esc(c.name)), left = Math.max(0, d.n - who.length);
      return `<p><span>${esc(d.label)}${d.n > 1 ? ` <span class="small">(${who.length}/${d.n})</span>` : ""}${d.extra ? ` <span class="small">· ${t("lo sumó un invitado", "added by a guest")}</span>` : ""}</span><b>${who.length ? `<span class="ok">${who.join(", ")}</span>` : ""}${left ? `${who.length ? " · " : ""}<span class="falta">${t("falta", "missing")}${left > 1 ? " ×" + left : ""}</span>` : ""}</b></p>`; }).join("")}</div>
    <h2 style="font-size:1.6rem;margin-top:26px">✋ ${t("Asistencia", "RSVPs")}</h2>
    <p class="small">${t(`${heads === 1 ? "Viene 1 persona" : `Vienen ${heads} personas`} · ${yes.length} ${yes.length === 1 ? "confirmó" : "confirmaron"}`, `${heads} ${heads === 1 ? "person" : "people"} coming · ${yes.length} confirmed`)}${no.length ? t(` · ${no.length} ${no.length === 1 ? "no va" : "no van"}`, ` · ${no.length} not coming`) : ""}</p>
    <div class="pot">${rsvp.map((x) => `<p><span>${esc(x.name)}</span><b><span class="${x.going === "yes" ? "ok" : "falta"}">${x.going === "yes" ? t("Va", "Coming") + ((x.count || 1) > 1 ? ` (${x.count})` : "") : t("No va", "Not coming")}</span></b></p>`).join("") || `<p class="small">${t("Todavía nadie respondió", "No replies yet")}</p>`}</div></div>`;
}
async function potSummaries() {
  for (const o of orders.filter((x) => x.status !== "draft" && x.host.fiesta !== "pedido")) {
    const [claims, rsvp] = await Promise.all([evList(o.code, "claim"), evList(o.code, "rsvp")]);
    const total = o.items.reduce((a, i) => a + (i.n || 1), 0), yes = rsvp.filter((x) => x.going === "yes").reduce((a, x) => a + (x.count || 1), 0);
    const b = $(`[data-open="${CSS.escape(o.code)}"] .t`); if (!b || b.querySelector(".potsum")) continue;
    b.insertAdjacentHTML("beforeend", `<span class="small potsum">🧺 ${t(`Canasta: ${claims.length} de ${total} elegidas`, `Potluck: ${claims.length} of ${total} claimed`)} · ✋ ${t(`${yes} confirmados`, `${yes} coming`)} · <u>${t("tocá para ver quién lleva qué", "tap to see who brings what")}</u></span>`);
  }
}
function drawHTML() {
  if (!people.some((p) => p.santa)) return "";
  const by = Object.fromEntries(people.map((p) => [p.id, p]));
  const rows = people.slice().sort((a, b) => a.name.localeCompare(b.name)).map((p) => { const r = by[p.santa], w = r && p.chosen != null ? r.wishes[p.chosen] : null;
    return `<p><span>${esc(p.name)} → <b>${esc(r ? r.name : "?")}</b></span><span class="small">${w ? "🎁 " + esc(w.label) : t("todavía no eligió regalo", "no gift picked yet")}</span></p>`; }).join("");
  return `<div class="card pot" style="margin-top:22px"><h2 style="font-size:1.6rem">🎡 ${t("Quién le regala a quién", "Who gives to whom")}</h2>
    <p class="small">${t("Ojo: si jugás vos también, esto es spoiler 🙈", "Careful: if you're playing too, this is a spoiler 🙈")}</p>
    <button class="btn sm" data-draw style="margin-top:10px">${t("Mostrar 👀", "Show 👀")}</button><div class="drawlist" hidden>${rows}</div></div>`;
}
/* páginas automáticas: se ve armada, se cambian los links de regalos y se activa (la base le manda el link por mail al cliente) */
const pag = () => `${location.origin}/f/?c=${cur.code}${q}`;
function autoHTML() {
  const h = cur.host, act = cur.status === "active", g = FD.regalos(h, cur.items), off = new Set((cur.items || []).filter((i) => i.off).map((i) => i.id)), lista = h.fn.includes("regalos") ? g.map((r) => ({ ...r, off: off.has(r.id) })) : [], falta = FD.falta(h);
  const nom = { horarios: t("horarios", "schedule"), mesa: t("mesas", "tables"), menu: t("menú", "menu"), quiz: "quiz", historia: t("historia", "story"), apuestas: t("fecha del parto", "due date") };
  const wa = h.lang === "en" ? `Hi ${h.first}! Your party page is live 🎉\n${pag()}\nYour private link to see your guests' answers (don't share it):\n${pag()}&host#k=${cur.host_key}\nCode: ${FD.codigo(cur.code)}` : `¡Hola ${h.first}! Tu página ya está activa 🎉\n${pag()}\nTu link privado para ver las respuestas (no lo compartas):\n${pag()}&host#k=${cur.host_key}\nCódigo: ${FD.codigo(cur.code)}`;
  return `<div class="card" style="margin-top:30px"><h2>${act ? t("Activa ✨", "Active ✨") : t("Revisar y activar", "Review and activate")}</h2><p class="small">${t("Código", "Code")}: <b>${FD.codigo(cur.code)}</b></p>
    <div class="auto2"><iframe class="telv" src="${pag()}&vista=1#k=${esc(cur.host_key)}" title="${t("Vista de la página", "Page view")}"></iframe><div>
    <h3>1. ${t("Mirá que cumpla las normas", "Check it follows our rules")}</h3><p class="small">${t("Nada ofensivo, datos de una fiesta real y links seguros.", "Nothing offensive, a real party, and safe links.")}${falta.length ? ` <b>${t("No aparece porque falta el dato:", "Hidden because details are missing:")}</b> ${falta.map((k) => nom[k]).join(", ")}.` : ""} <a target="_blank" rel="noopener" href="${pag()}#k=${esc(cur.host_key)}">${t("Abrir en grande", "Open full size")}</a></p>
    ${lista.length ? `<h3 style="margin-top:26px">2. ${t("Links de asociados", "Affiliate links")}</h3><p class="small">${t("Pegá tu link en cada regalo. Vacío: abre una búsqueda en la tienda. Sin tilde: no se muestra.", "Paste your link for each gift. Empty: opens a store search. Unticked: hidden.")}</p><div class="regs">${lista.map((r) => `<div class="reg" data-g="${esc(r.id)}"><input type="checkbox" ${r.off ? "" : "checked"} aria-label="${t("Mostrar", "Show")} ${esc(r.es)}"><b>${esc(r.es)}</b><input type="url" value="${esc(r.link || "")}" placeholder="https://" aria-label="Link ${esc(r.es)}"></div>`).join("")}</div><button class="btn sm" id="regs">${t("Guardar links", "Save links")}</button>` : ""}
    <h3 style="margin-top:26px">${lista.length ? 3 : 2}. ${act ? t("Avisar", "Tell the host") : t("Activar", "Activate")}</h3><p class="small">${act ? t("Al activarla le mandamos el link por mail. Si no le llegó, pasáselo por WhatsApp.", "We emailed the link when it was activated. If it didn’t arrive, send it by WhatsApp.") : t(`La página queda en línea y le llega el link a ${esc(h.email)}.`, `The page goes live and the link is emailed to ${esc(h.email)}.`)}</p>
    <div class="cta" style="margin-top:14px">${act ? "" : `<button class="btn red" id="done">${t("Activar y mandar el link", "Activate and send the link")}</button>`}${act && digits(h.phone).length > 6 ? `<a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${digits(h.phone)}?text=${encodeURIComponent(wa)}">WhatsApp</a>` : ""}</div></div></div></div>`;
}
/* pedidos del formulario general (cumples, casamientos…): solo datos, sin sorteo */
function pedidoHTML() {
  const h = cur.host, med = h.plan === "medida", en = h.lang === "en", ev = h.title.split(" · ")[0];
  const msg = en ? `Hi ${h.first}! This is IT'S MY DAY ${h.icono} We got your party request${h.date ? ` for ${h.date}` : ""}. ${med ? (h.nivel && h.nivel !== "cero" ? `Your plan: ${h.nivel === "extras" ? "With extras" : "Personalized"} (${h.datos?.Precio}). We start as soon as the 50% deposit arrives. Your code is IMD-${cur.code.toUpperCase().replace(/^(.{4})/, "$1-")}.` : "I'd love to hear a bit more so I can send you a quote.") : "I have a quick question before we set it up."}` : `¡Hola ${h.first}! Te escribo de IT'S MY DAY ${h.icono} Recibimos los datos de tu fiesta (${ev}${h.date ? `, ${h.date.split("-").reverse().join("/")}` : ""}). ${med ? (h.nivel && h.nivel !== "cero" ? `Tu plan: ${h.datos?.Plan} (${h.datos?.Precio}). Arrancamos apenas llega la seña del 50%. Tu código es IMD-${cur.code.toUpperCase().replace(/^(.{4})/, "$1-")}.` : "Contame un poco más y te paso un presupuesto.") : "Te hago una consulta rápida y la armamos."}`;
  const all = [[t("Contacto", "Contact"), [h.first, h.phone, h.email].filter(Boolean).join(" · ")], [t("Tipo", "Type"), `${ev} · ${med ? (h.nivel && h.nivel !== "cero" ? t("A MEDIDA (esperar la seña)", "CUSTOM (wait for deposit)") : t("A MEDIDA (presupuesto)", "CUSTOM (quote)")) : t("Plantilla gratis", "Free template")}`], [t("La fiesta", "The party"), [h.date, h.time, h.venue, h.address].filter(Boolean).join(" · ")], ...Object.entries(h.datos || {})];
  pedidoHTML.txt = `${h.title}\n` + all.map(([a, b]) => `${a}: ${b}`).join("\n");
  const auto = !med && Array.isArray(h.fn);
  return `${top()}<main class="pn"><div class="wrap"><button class="btn sm" id="back">← ${t("Pedidos", "Orders")}</button><p class="kicker" style="margin-top:22px"><span class="st ${cur.status}">${auto ? STATUS()[cur.status] : cur.status === "active" ? t("Respondido", "Answered") : cur.status === "sent" ? t("Para responder", "To answer") : STATUS().draft}</span> ${cur.sent_at ? t("· enviado ", "· sent ") + ago(cur.sent_at) : ""}</p><h1>${esc(h.icono)} ${esc(h.title)}</h1>${auto && cur.status !== "draft" ? autoHTML() : ""}
    <div class="summary">${all.map(([a, b]) => `<div><b>${esc(a)}</b><span style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(b)}</span></div>`).join("")}</div>
    ${med && ["extras", "cero"].includes(h.nivel) ? `<div class="card" style="margin-top:30px"><h2>📸 ${t("Fotos en vivo", "Live photos")}</h2><p class="small">${cur.status === "active" ? t("Ya funcionan. El link del anfitrión permite sacar fotos: va solo a quien organiza.", "They’re on. The host link can remove photos: only send it to the host.") : t("Se habilitan cuando marcás el pedido como respondido.", "They turn on when you mark the order as answered.")}</p><div class="cta" style="margin-top:14px">${[[t("Pantalla", "Screen"), `/fotos/pantalla/?c=${cur.code}${q}`], [t("Invitados", "Guests"), `/fotos/?c=${cur.code}${q}`], [t("Anfitrión", "Host"), `/fotos/?c=${cur.code}${q}#k=${cur.host_key}`]].map(([a, b]) => `<a class="btn sm" target="_blank" rel="noopener" href="${esc(b)}">${a}</a>`).join("")}</div></div>` : ""}
    ${med && h.nivel === "cero" ? `<div class="card" style="margin-top:30px"><h2>✨ Panel Premium</h2><p class="small">${cur.status === "active" ? t("Mandale este link solo a quien organiza: invitados, regalos, mesas, presupuesto y entrada con QR.", "Send this link only to the host: guests, gifts, tables, budget and QR entry.") : t("Se habilita cuando marcás el pedido como respondido.", "It turns on when you mark the order as answered.")}</p><div class="cta" style="margin-top:14px"><a class="btn sm" target="_blank" rel="noopener" href="${esc(`/panel/?c=${cur.code}${q}#k=${cur.host_key}`)}">${t("Abrir el panel", "Open the panel")}</a></div></div>` : ""}
    <div class="card" style="margin-top:30px"><h2>${t("Responder", "Reply")}</h2><div class="cta" style="margin-top:18px">${digits(h.phone).length > 6 ? `<a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${digits(h.phone)}?text=${encodeURIComponent(msg)}">WhatsApp</a>` : ""}${h.email ? `<a class="btn red" href="mailto:${encodeURIComponent(h.email)}?subject=${encodeURIComponent(`IT'S MY DAY · ${h.title}`)}&body=${encodeURIComponent(msg)}">✉️ Mail</a>` : ""}<button class="btn sm" id="invita">💌 ${t("Hacer la invitación", "Make the invitation")}</button><button class="btn sm" id="copyp">${t("Copiar todos los datos", "Copy all details")}</button>${cur.status === "sent" && !auto ? `<button class="btn sm" id="done">${t("Marcar como respondido ✓", "Mark as answered ✓")}</button>` : ""}</div></div></div></main>`;
}
async function open(code) {
  view = code;
  cur = orders.find((o) => o.code === code); await leerPagos(); if (cur.host.fiesta === "pedido") { app.innerHTML = pedidoHTML(); $(".wrap").insertAdjacentHTML("beforeend", cobrosHTML()); scrollTo(0, 0); return; } people = await SUPA.admin.people(code);
  const [claims, extras, rsvp] = await Promise.all([evList(code, "claim"), evList(code, "extra"), evList(code, "rsvp")]);
  const h = cur.host, anio = h.fiesta === "anio" || cur.code === "8ac85e75", ic = anio ? "🥂" : "🎄", page = cur.code === "8ac85e75" ? location.origin + "/newyear2027/FamiliaAvila" : anio ? `${location.origin}/newyear2027/fiesta.html?e=${cur.code}${q}` : `${base}?e=${cur.code}${q}`, names = Object.fromEntries(people.map((p) => [p.id, p.name]));
  const mail = `mailto:${encodeURIComponent(h.email)}?subject=${encodeURIComponent(`¡Tu página "${h.title}" está lista! ${ic}`)}&body=${encodeURIComponent(`¡Hola ${h.first}!\n\nTu página ya está activa:\n${page}\n\nYa sorteamos el amigo invisible. Cada participante entra a su mismo link personal (el que usó para elegir sus regalos) y descubre a quién le regala.\nCompartí la página con los invitados para que ${anio ? "anoten" : "elijan"} qué llevan a la canasta y confirmen si van.\n\n¡Felices fiestas!\nIT'S MY DAY`)}`;
  const wa = `https://wa.me/${digits(h.phone)}?text=${encodeURIComponent(`¡Hola ${h.first}! Tu página "${h.title}" ya está lista ${ic}\n${page}\nCada uno descubre su amigo invisible desde su link personal.`)}`;
  app.innerHTML = `${top()}<main class="pn"><div class="wrap"><button class="btn sm" id="back">← ${t("Pedidos", "Orders")}</button>
    <p class="kicker" style="margin-top:22px"><span class="st ${cur.status}">${STATUS()[cur.status]}</span> ${cur.sent_at ? t("· enviado ", "· sent ") + ago(cur.sent_at) : ""}</p><h1>${esc(h.title)}</h1>
    <div class="summary">
      <div><b>${t("Anfitrión", "Host")}</b>${esc(h.first)} ${esc(h.last)} · <a href="https://wa.me/${digits(h.phone)}" target="_blank" rel="noopener">${esc(h.phone)}</a> · <a href="mailto:${esc(h.email)}">${esc(h.email)}</a></div>
      <div><b>${t("La fiesta", "The party")}</b>${esc(h.date)} · ${esc(h.time)} h · ${esc(h.venue)}${h.address ? " · " + esc(h.address) : ""}${h.maps ? ` · <a href="${esc(h.maps)}" target="_blank" rel="noopener">Google Maps ↗</a>` : ""}${h.budget ? `<br>${t("Presupuesto", "Budget")}: ${esc(h.budget)}` : ""}${h.avoid ? `<br>${t("No se tocan", "Can’t draw each other")}: ${esc(h.avoid).replace(/\n/g, " · ")}` : ""}</div>
      <div><b>${t("Canasta", "Potluck")} (${cur.items.length})</b>${cur.items.map((i) => esc(i.label) + (i.n > 1 ? ` ×${i.n}` : "")).join(" · ")}</div>
    </div>
    ${potHTML(cur.items, claims, extras, rsvp)}
    ${drawHTML()}
    <h2 style="margin-top:36px;font-size:1.8rem">${t("Regalos", "Gifts")} <span class="small">· ${t("cambiá los links por los de afiliado antes de activar", "swap the links for affiliate links before activating")}</span></h2>
    ${people.map((p) => `<div class="pcard" data-p="${esc(p.id)}"><b>${esc(p.name)}</b> <span class="small">${p.phone ? esc(p.phone) + " · " : ""}${p.wishes.length} ${t("regalos", "gifts")}${p.santa ? ` · ${t("le regala a", "gives to")} ${esc(names[p.santa])}${p.chosen != null ? ` (${t("eligió el", "picked #")}${t(" ", "")}${p.chosen + 1})` : ""}` : ""}</span>
      <div class="wl">${p.wishes.map((w, i) => `<div class="row"><input class="wl-l" value="${esc(w.label)}" aria-label="${t("Regalo", "Gift")}"><input class="wl-k" value="${esc(w.link)}" placeholder="${t("Link de afiliado", "Affiliate link")}" aria-label="Link"><input class="wl-p" value="${esc(w.price ?? "")}" style="max-width:110px" aria-label="${t("Precio", "Price")}"><a class="btn sm" target="_blank" rel="noopener" href="${esc(w.link || "https://listado.mercadolibre.com.ar/" + encodeURIComponent(w.label))}">↗</a></div>`).join("")}</div>
      ${p.wishes.length ? `<button class="btn sm" data-save="${esc(p.id)}" style="margin-top:8px">${t("Guardar links", "Save links")}</button>` : ""}</div>`).join("")}
    <div class="card" style="margin-top:30px">${cur.status === "active"
      ? `<h2>${t("Activa ✨", "Active ✨")}</h2><p class="lead">${t("Página", "Page")}: <a href="${esc(page)}" target="_blank" rel="noopener">${esc(page)}</a></p><div class="cta" style="margin-top:18px"><a class="btn red" href="${esc(mail)}">✉️ ${t("Mail al anfitrión", "Email the host")}</a><a class="btn wa" target="_blank" rel="noopener" href="${esc(wa)}">WhatsApp</a>${anio ? `<button class="btn sm" id="invita" data-page="${esc(page)}">💌 ${t("Hacer la invitación", "Make the invitation")}</button>` : ""}</div>`
      : `<h2>${t("Activar", "Activate")}</h2><p class="lead">${t("Sortea el amigo invisible y publica la página. Después ya no se pueden cambiar los regalos.", "Runs the Secret Friend draw and publishes the page. Gifts can’t be changed after that.")}${people.some((p) => !p.wishes.length) ? ` <b>${t("Ojo:", "Heads up:")}</b> ${people.filter((p) => !p.wishes.length).map((p) => esc(p.name)).join(", ")} ${t("todavía no eligió.", "hasn’t picked yet.")}` : ""}</p>
        <button class="btn red" id="act" style="margin-top:18px">🎩 ${t("Activar y sortear", "Activate and draw")}</button>`}</div>
  </div></main>`;
  $(".wrap").insertAdjacentHTML("beforeend", cobrosHTML());
}

app.addEventListener("submit", async (e) => { e.preventDefault(); if (e.target.id === "lf") { try { await SUPA.admin.login($("#em").value.trim(), $("#pw").value); list(); } catch { toast(t("Mail o contraseña incorrectos", "Wrong email or password")); } } });
app.addEventListener("click", async (e) => {
  const dw = e.target.closest("[data-draw]"); if (dw) { const l = dw.nextElementSibling; l.hidden = !l.hidden; dw.textContent = l.hidden ? t("Mostrar 👀", "Show 👀") : t("Ocultar 🙈", "Hide 🙈"); return; }
  const b = e.target.closest("button,a"); if (!b) return;
  if (b.dataset.lang) { LANG = b.dataset.lang; try { localStorage.setItem("imd_admin_lang", LANG); } catch {} document.documentElement.lang = LANG; view === "login" ? login() : view === "list" ? list() : open(view); }
  else if (b.dataset.copia) { try { await navigator.clipboard.writeText(location.origin + b.dataset.copia); toast(t("Link copiado ✨", "Link copied ✨")); } catch { toast(t("No se pudo copiar", "Couldn’t copy")); } }
  else if (b.id === "addpay") { const amount = Number($("#paya").value); if (!(amount > 0)) { $("#paya").focus(); return toast(t("Poné el monto", "Enter the amount")); }
    b.disabled = true; try { await SUPA.admin.addPayment({ order_code: cur.code, kind: $("#payk").value, amount, currency: $("#paym").value, paid_on: new Date().toLocaleDateString("sv") }); await leerPagos(); $(".cobros").outerHTML = cobrosHTML(); toast(t("Cobro anotado ✓", "Payment saved ✓")); } catch { b.disabled = false; toast(t("No se pudo guardar", "Couldn’t save")); } }
  else if (b.dataset.delpay) { if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = t("¿Seguro?", "Sure?"); return; }
    b.disabled = true; try { await SUPA.admin.delPayment(b.dataset.delpay); await leerPagos(); $(".cobros").outerHTML = cobrosHTML(); } catch { b.disabled = false; toast(t("No se pudo quitar", "Couldn’t remove it")); } }
  else if (b.dataset.filtro) { filtro = b.dataset.filtro; list(); }
  else if (b.dataset.tab) { tab = b.dataset.tab; list(); }
  else if (b.dataset.open) open(b.dataset.open);
  else if (b.id === "back") list();
  else if (b.id === "suelta") { try { localStorage.setItem("imd_invita", JSON.stringify({ libre: 1 })); window.open(location.pathname.includes("/navidad/") ? "/invitacion/" : "invitacion.html", "_blank", "noopener"); } catch { toast(t("No se pudo abrir la invitación", "Couldn’t open the invitation")); } }
  else if (b.id === "invita") { // pasa los datos por este navegador (no por la dirección) y abre el generador
    try { localStorage.setItem("imd_invita", JSON.stringify(INVITA.fromOrder(cur.host, b.dataset.page || ""))); window.open(location.pathname.includes("/navidad/") ? "/invitacion/" : "invitacion.html", "_blank", "noopener"); } catch (e) { console.warn(e); toast(t("No se pudo abrir la invitación", "Couldn’t open the invitation")); } }
  else if (b.id === "copyp") { try { await navigator.clipboard.writeText(pedidoHTML.txt); toast(t("Copiado ✨", "Copied ✨")); } catch { toast(t("No se pudo copiar", "Couldn’t copy")); } }
  else if (b.id === "regs" || (b.id === "done" && $(".regs") && !b.dataset.ya)) { const items = $$(".reg").map((r) => ({ id: r.dataset.g, link: $("[type=url]", r).value.trim(), off: !$("[type=checkbox]", r).checked })), mal = items.find((i) => i.link && !FD.link(i.link)); if (mal) { $(`[data-g="${mal.id}"] [type=url]`).focus(); return toast(t("Ese link no es válido", "That link isn’t valid")); }
    b.disabled = true; try { await SUPA.admin.setItems(cur.code, items); cur.items = items; if (b.id === "regs") { const f = $(".telv"); f.src = f.src.replace(/(&r=\d+)?#/, "&r=" + Date.now() + "#"); toast(t("Links guardados ✓", "Links saved ✓")); } } catch { b.disabled = false; return toast(t("No se pudo guardar", "Couldn’t save")); } b.disabled = false; if (b.id === "done") { b.dataset.ya = 1; b.click(); } }
  else if (b.id === "done") { b.disabled = true; try { await SUPA.admin.done(cur.code); orders = await SUPA.admin.list(); open(cur.code); toast(t("Listo ✓", "Done ✓")); } catch { b.disabled = false; toast(t("No se pudo guardar", "Couldn’t save")); } }
  else if (b.id === "out") { SUPA.admin.out(); login(); }
  else if (b.id === "notrack") { try { localStorage.setItem("imd_no_track", "1"); } catch {} b.textContent = t("Listo ✓", "Done ✓"); b.disabled = true; }
  else if (b.dataset.save) { const c = b.closest(".pcard"), ws = $$(".wl .row", c).map((r) => ({ label: $(".wl-l", r).value.trim(), link: $(".wl-k", r).value.trim(), price: +$(".wl-p", r).value.replace(/\D/g, "") || null }));
    if (ws.some((w) => w.link && !/^https:\/\/\S+$/i.test(w.link))) return toast(t("Los links tienen que empezar con https://", "Links must start with https://"));
    try { await SUPA.admin.setWishes(cur.code, b.dataset.save, ws); toast(t("Guardado ✨", "Saved ✨")); } catch { toast(t("No se pudo guardar", "Couldn’t save")); } }
  else if (b.id === "act") {
    if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = t("¿Seguro? Tocá de nuevo para sortear", "Sure? Tap again to run the draw"); return; }
    b.disabled = true; try { await SUPA.rpc("order_activate", { p_code: cur.code }); toast(t("¡Activada! Avisale al anfitrión 🎉", "Activated! Let the host know 🎉")); orders = await SUPA.admin.list(); open(cur.code); }
    catch (err) { b.disabled = false; toast(/cannot_draw/.test(err.message) ? t("Con esas parejas no se puede sortear", "The draw isn’t possible with those pairs") : /need_3/.test(err.message) ? t("Hacen falta al menos 3 participantes", "At least 3 participants are needed") : t("No se pudo activar: ", "Couldn’t activate: ") + err.message); }
  }
});
document.documentElement.lang = LANG;
SUPA.admin.in() ? list() : login();
})();
