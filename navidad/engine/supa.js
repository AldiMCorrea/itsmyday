/* Conexión a Supabase para pedidos de páginas (tools/supabase/pedidos.sql).
   SUPA.rpc(nombre, datos) llama a una función de la base. Con ?prueba=1 en la URL usa una base falsa en este navegador
   (misma lógica que el SQL) para probar sin tocar la real. */
(() => {
const URL_ = "https://muutvosgknyxttciovjx.supabase.co", KEY = "sb_publishable_YQ30xp-chR8Hxfhzszr1Qw_VCxrnWX8";
const TEST = new URLSearchParams(location.search).has("prueba");
let token = null; try { token = sessionStorage.getItem("imd_admin"); } catch {}
async function call(path, { method = "GET", body, auth } = {}) {
  const r = await fetch(URL_ + path, { method, headers: { apikey: KEY, "Content-Type": "application/json", ...(auth && token ? { Authorization: "Bearer " + token } : {}), ...(method === "PATCH" ? { Prefer: "return=minimal" } : {}) }, body: body && JSON.stringify(body) });
  const t = await r.text(); const data = t ? JSON.parse(t) : null;
  if (!r.ok) { if (r.status === 401 && auth) { token = null; try { sessionStorage.removeItem("imd_admin"); } catch {} } throw Object.assign(new Error((data && (data.message || data.msg)) || "db " + r.status), { status: r.status }); }
  return data;
}

/* ---------- base de prueba (localStorage) con las mismas reglas que el SQL ---------- */
const MK = "imd_prueba_db", load = () => { try { return JSON.parse(localStorage.getItem(MK)) || { orders: {} }; } catch { return { orders: {} }; } };
const save = (d) => localStorage.setItem(MK, JSON.stringify(d)), uuid = () => crypto.randomUUID(), err = (m) => { throw new Error(m); };
const hostView = (o) => ({ code: o.code, status: o.status, host: o.host, items: o.items, people: o.people.map((p) => ({ id: p.id, name: p.name, phone: p.phone, invite: p.invite, count: p.wishes.length })) });
const fake = {
  track_visit() { return null; },
  visit_stats() { const o = Object.values(load().orders); const c = (st) => o.filter((x) => x.status === st).length;
    return { total: 0, people: 0, today: 0, pages: {}, srcs: [], days: [], orders: { draft: c("draft"), sent: c("sent"), active: c("active") } }; },
  order_create({ p_host }) { const d = load(), code = uuid().replace(/-/g, "").slice(0, 8), o = { code, key: uuid(), host: p_host, items: [], status: "draft", people: [], entries: [] }; d.orders[code] = o; save(d); return { code, key: o.key }; },
  order_host({ p_code, p_key }) { const o = load().orders[p_code]; return o && o.key === p_key ? hostView(o) : null; },
  order_save({ p_code, p_key, p_host, p_items, p_people }) { const d = load(), o = d.orders[p_code]; if (!o || o.key !== p_key) err("not_found"); if (o.status === "active") err("already_active");
    o.host = p_host; o.items = p_items; o.people = p_people.map((x) => { const old = o.people.find((p) => p.id === x.id); return { ...(old || { invite: uuid(), wishes: [] }), id: x.id, name: x.name.trim().slice(0, 60), phone: x.phone || "" }; }); save(d); return hostView(o); },
  order_submit({ p_code, p_key }) { const d = load(), o = d.orders[p_code]; if (o && o.key === p_key && o.status === "draft") { o.status = "sent"; o.sent_at = new Date().toISOString(); save(d); } },
  person_get({ p_code, p_invite }) { const o = load().orders[p_code], p = o?.people.find((x) => x.invite === p_invite); if (!p) return null; const r = o.status === "active" && o.people.find((x) => x.id === p.santa);
    return { status: o.status, title: o.host.title, host: o.host.first, budget: o.host.budget, date: o.host.date, me: { name: p.name, wishes: p.wishes, chosen: p.chosen ?? null }, santa: r ? { name: r.name, wishes: r.wishes } : null }; },
  person_wishes({ p_code, p_invite, p_wishes }) { const d = load(), o = d.orders[p_code], p = o?.people.find((x) => x.invite === p_invite); if (!p || o.status === "active") err("locked"); if (p_wishes.length > 5) err("max_5");
    p.wishes = p_wishes.map((w) => { if (w.link && !/^https:\/\/\S+$/i.test(w.link)) err("bad_link"); return { label: String(w.label).trim().slice(0, 80), link: w.link || "", price: /^\d{1,9}$/.test(String(w.price ?? "")) ? +w.price : null }; }); save(d); },
  person_choose({ p_code, p_invite, p_idx }) { const d = load(), p = d.orders[p_code]?.people.find((x) => x.invite === p_invite); if (p) { p.chosen = p_idx >= 0 && p_idx <= 4 ? p_idx : null; save(d); } },
  event_public({ p_code }) { const o = load().orders[p_code]; if (!o || !["sent", "active"].includes(o.status)) return null; const h = o.host;
    return { code: o.code, kind: "navidad", status: o.status, host: { first: h.first, phone: h.phone, title: h.title, date: h.date, time: h.time, venue: h.venue, address: h.address, maps: h.maps, budget: h.budget }, items: o.items,
      people: o.people.map((p) => ({ id: p.id, name: p.name, done: p.wishes.length > 0 })),
      mystery: o.people.flatMap((p) => p.wishes.map((w) => ({ label: w.label, price: w.price, k: p.id + w.label }))).sort((a, b) => (a.k < b.k ? -1 : 1)).map(({ k, ...w }) => w) }; },
  event_list({ p_code, p_type, p_guest }) { const o = load().orders[p_code]; return ["sent", "active"].includes(o?.status) && p_type !== "letter" ? o.entries.filter((e) => e.type === p_type).map((e) => ({ ...e.data, mine: e.guest === p_guest })) : []; },
  event_add({ p_code, p_type, p_data, p_guest }) { const d = load(), o = d.orders[p_code]; if (!["sent", "active"].includes(o?.status)) err("not_active");
    if (p_type === "rsvp") o.entries = o.entries.filter((e) => !(e.type === "rsvp" && e.guest === p_guest && e.data.name.toLowerCase() === p_data.name.toLowerCase()));
    if (p_type === "claim") { const it = o.items.find((i) => i.id === p_data.id), cap = it ? it.n || 1 : 1; if (o.entries.filter((e) => e.type === "claim" && e.data.id === p_data.id).length >= cap) return { ok: false }; }
    const { mine, ...data } = p_data; o.entries.push({ type: p_type, guest: p_guest, data }); save(d); return { ok: true }; },
  event_remove({ p_code, p_type, p_id, p_guest }) { const d = load(), o = d.orders[p_code]; if (o) { o.entries = o.entries.filter((e) => !(e.type === p_type && e.guest === p_guest && e.data.id === p_id)); save(d); } },
  /* páginas automáticas (tools/supabase/fiestas.sql) */
  fiesta_get({ p_code, p_key }) { const o = load().orders[p_code]; if (!o || o.host.fiesta !== "pedido" || o.host.plan !== "plantilla" || o.status === "draft") return null; const mia = !!p_key && o.key === p_key; if (o.status !== "active" && !mia) return { falta: true };
    const { phone, email, ...h } = o.host, { Notas, ...datos } = h.datos || {}; return { code: o.code, status: o.status, mia, host: { ...h, datos: { "Diseño": datos["Diseño"] } }, items: o.items }; },
  fiesta_list({ p_code, p_type, p_guest, p_key }) { const o = load().orders[p_code]; if (o?.status !== "active") return []; const host = !!p_key && o.key === p_key, solo = ["rsvp", "letters", "fund"].includes(p_type) && !host; if (p_type === "thanks" && !host) return [];
    return (o.fiesta || []).filter((e) => e.type === p_type && (!solo || p_type === "fund" || e.guest === p_guest)).map((e) => ({ ...(host || e.guest === p_guest ? e.data : p_type === "gifts" ? { id: e.data.id } : p_type === "fund" ? {} : e.data), _id: e.id, mine: e.guest === p_guest })); },
  fiesta_add({ p_code, p_type, p_data, p_guest, p_key }) { const d = load(), o = d.orders[p_code]; if (o?.status !== "active") err("not_active"); if (p_type === "thanks" && o.key !== p_key) err("forbidden"); const l = (o.fiesta ||= []); if (JSON.stringify(p_data).length > (p_type === "photos" ? 260000 : 4000)) err("bad");
    if (p_type === "gifts" && l.some((e) => e.type === "gifts" && e.data.id === p_data.id && !(p_data.group && e.data.group))) return { ok: false, error: "taken" };
    if (p_type === "votes" && l.some((e) => e.type === "votes" && e.guest === p_guest && e.data.k === p_data.k)) return { ok: true };
    if (p_type === "rsvp") o.fiesta = l.filter((e) => !(e.type === "rsvp" && e.guest === p_guest && e.data.name.toLowerCase() === p_data.name.toLowerCase()));
    const { mine, ...data } = p_data; o.fiesta.push({ id: Date.now() + Math.random(), type: p_type, guest: p_guest, data }); save(d); return { ok: true }; },
  fiesta_remove({ p_code, p_id, p_guest, p_key }) { const d = load(), o = d.orders[p_code]; if (o) { o.fiesta = (o.fiesta || []).filter((e) => !(e.id === p_id && (e.guest === p_guest || o.key === p_key))); save(d); } },
  /* fotos en vivo (tools/supabase/fotos-en-vivo.sql) */
  fotos_info({ p_code, p_key }) { const o = load().orders[p_code]; return o && o.status !== "draft" && o.host.plan === "medida" && ["extras", "cero"].includes(o.host.nivel) ? { title: o.host.title, tipo: o.host.tipo, lang: o.host.lang, activa: o.status === "active", mia: !!p_key && o.key === p_key } : null; },
  fotos_ver({ p_code, p_after, p_guest }) { const f = (load().orders[p_code]?.fiesta || []).filter((e) => e.type === "photos" && (!p_guest || e.guest === p_guest)); return { ids: f.map((e) => e.id), fotos: f.filter((e) => e.id > (p_after || 0)).slice(0, 4).map((e) => ({ id: e.id, src: e.data.src, n: e.data.n })) }; },
  fotos_subir({ p_code, p_src, p_nombre, p_guest }) { const d = load(), o = d.orders[p_code]; if (o?.status !== "active") err("not_active"); if (p_src.length > 260000) err("bad"); const l = (o.fiesta ||= []), id = Math.max(0, ...l.map((e) => Math.floor(e.id))) + 1; if (l.filter((e) => e.type === "photos").length >= 200) err("full"); l.push({ id, type: "photos", guest: p_guest, data: { src: p_src, n: p_nombre } }); save(d); return { id }; },
  /* entrada con QR y Panel Premium (tools/supabase/panel-premium.sql). En la prueba, la clave de la puerta es la del anfitrión sin guiones */
  pases_o(d, c, k, p) { const o = d.orders[c]; return o?.status === "active" && o.host.plan === "medida" && o.host.nivel === "cero" ? (k && o.key === k ? [o, "anfi"] : p && o.key.replace(/-/g, "") === p ? [o, "puerta"] : []) : []; },
  pases_lista({ p_code, p_door, p_v }) { const [o, rol] = fake.pases_o(load(), p_code, null, p_door); if (!rol) return null; const l = [...(o.pases || [])].sort((a, b) => a.n.localeCompare(b.n)), v = JSON.stringify(l); return { v, title: o.host.title, tipo: o.host.tipo, lang: o.host.lang, ...(v === p_v ? {} : { lista: l }) }; },
  panel_datos({ p_code, p_key, p_v }) { const [o, rol] = fake.pases_o(load(), p_code, p_key); if (rol !== "anfi") return null; const { phone, email, ...h } = o.host, f = o.fiesta || [], r = { host: h, items: o.items, puerta: o.key.replace(/-/g, ""), pases: [...(o.pases || [])].sort((a, b) => a.n.localeCompare(b.n)), resp: f.filter((e) => ["rsvp", "gifts", "letters", "fund", "songs", "votes"].includes(e.type)).map((e) => ({ ...e.data, _id: e.id, _t: e.type })), fotos: f.filter((e) => e.type === "photos").length, extra: o.panel || {}, ev: o.panelV || 0 }, v = JSON.stringify(r); return v === p_v ? { v } : { ...r, v }; },
  panel_guardar({ p_code, p_key, p_data, p_ev }) { const d = load(), [o, rol] = fake.pases_o(d, p_code, p_key); if (rol !== "anfi") err("forbidden"); if ((o.panelV || 0) !== p_ev) err("cambio"); o.panel = p_data; o.panelV = p_ev + 1; save(d); return o.panelV; },
  pases_guardar({ p_code, p_key, p_lista }) { const d = load(), [o, rol] = fake.pases_o(d, p_code, p_key); if (rol !== "anfi") err("forbidden"); const l = (o.pases ||= []); for (const x of p_lista) { const n = String(x.n || "").trim().slice(0, 80), y = { n, c: Math.min(50, Math.max(1, +x.c || 1)), m: String(x.m || "").trim().slice(0, 30) }; if (!n) continue; const v = x.id && l.find((g) => g.id === x.id); if (v) Object.assign(v, y); else if (!x.id) l.push({ id: uuid(), ...y, e: [] }); } if (l.length > 600) err("full"); save(d); },
  pases_quitar({ p_code, p_key, p_id }) { const d = load(), [o, rol] = fake.pases_o(d, p_code, p_key); if (rol !== "anfi") err("forbidden"); o.pases = o.pases.filter((g) => g.id !== p_id); save(d); },
  pase_ver({ p_code, p_id }) { const o = load().orders[p_code], g = o?.status === "active" && (o.pases || []).find((x) => x.id === p_id); return g ? { ...g, title: o.host.title, tipo: o.host.tipo, lang: o.host.lang, date: o.host.date, time: o.host.time, venue: o.host.venue } : null; },
  puerta_marcar({ p_code, p_door, p_id, p_n, p_ev }) { const d = load(), [o, rol] = fake.pases_o(d, p_code, null, p_door); if (!rol) err("forbidden"); const g = o.pases.find((x) => x.id === p_id); if (!g) err("not_found"); if (!g.e.some((e) => e.ev === p_ev)) { const s = g.e.reduce((a, e) => a + e.n, 0), n = Math.min(Math.max(p_n, -s), g.c - s); if (n) g.e.push({ ev: p_ev, n, at: new Date().toISOString() }); save(d); } return g; },
  order_activate({ p_code }) { const d = load(), o = d.orders[p_code], ids = o.people.map((p) => p.id), nm = o.people.map((p) => p.name.trim().toLowerCase());
    if (ids.length < 3) err("need_3");
    const bad = new Set((o.host.avoid || "").split("\n").filter((l) => l.includes(" - ")).flatMap((l) => { const [a, b] = l.split(" - ").map((x) => x.trim().toLowerCase()); return [a + "|" + b, b + "|" + a]; }));
    for (let t = 0; t < 5000; t++) { const perm = [...ids].sort(() => Math.random() - .5);
      if (ids.every((id, i) => perm[i] !== id && !bad.has(nm[i] + "|" + nm[ids.indexOf(perm[i])]))) { o.people.forEach((p, i) => { p.santa = perm[i]; p.chosen = null; }); o.status = "active"; o.activated_at = new Date().toISOString(); save(d); return; } }
    err("cannot_draw"); },
};
const fakeAdmin = {
  list: () => Object.values(load().orders).map((o) => ({ code: o.code, host_key: o.key, status: o.status, host: o.host, items: o.items, created_at: o.created_at, sent_at: o.sent_at, activated_at: o.activated_at })),
  people: (code) => load().orders[code].people.map(({ id, name, phone, invite, wishes, santa, chosen }) => ({ id, name, phone, invite, wishes, santa, chosen })),
  done(code) { const d = load(); Object.assign(d.orders[code], { status: "active", activated_at: new Date().toISOString() }); save(d); },
  setItems(code, items) { const d = load(); d.orders[code].items = items; save(d); },
  setWishes(code, id, wishes) { const d = load(); d.orders[code].people.find((p) => p.id === id).wishes = wishes; save(d); },
};

window.SUPA = {
  test: TEST, fake,
  async rpc(fn, body = {}) { if (TEST) { await new Promise((r) => setTimeout(r, 120)); return structuredClone(fake[fn](body) ?? null); } return call("/rest/v1/rpc/" + fn, { method: "POST", body, auth: fn === "order_activate" || fn === "visit_stats" }); },
  admin: {
    in: () => TEST || !!token,
    async login(email, password) { if (TEST) return; const r = await call("/auth/v1/token?grant_type=password", { method: "POST", body: { email, password } }); token = r.access_token; try { sessionStorage.setItem("imd_admin", token); } catch {} },
    out() { token = null; try { sessionStorage.removeItem("imd_admin"); } catch {} },
    list: () => TEST ? fakeAdmin.list() : call("/rest/v1/orders?select=code,host_key,status,host,items,created_at,sent_at,activated_at&order=created_at.desc", { auth: true }),
    payments: () => TEST ? [] : call("/rest/v1/order_payments?select=id,order_code,kind,amount,currency,paid_on&order=paid_on,id", { auth: true }),
    addPayment: (p) => TEST ? null : call("/rest/v1/order_payments", { method: "POST", body: p, auth: true }),
    delPayment: (id) => TEST ? null : call(`/rest/v1/order_payments?id=eq.${+id}`, { method: "DELETE", auth: true }),
    people: (code) => TEST ? fakeAdmin.people(code) : call(`/rest/v1/order_people?select=id,name,phone,invite,wishes,santa,chosen&order_code=eq.${encodeURIComponent(code)}&order=id`, { auth: true }),
    done: (code) => TEST ? fakeAdmin.done(code) : call(`/rest/v1/orders?code=eq.${encodeURIComponent(code)}`, { method: "PATCH", body: { status: "active", activated_at: new Date().toISOString() }, auth: true }),
    setItems: (code, items) => TEST ? fakeAdmin.setItems(code, items) : call(`/rest/v1/orders?code=eq.${encodeURIComponent(code)}`, { method: "PATCH", body: { items }, auth: true }),
    setWishes: (code, id, wishes) => TEST ? fakeAdmin.setWishes(code, id, wishes) : call(`/rest/v1/order_people?order_code=eq.${encodeURIComponent(code)}&id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: { wishes }, auth: true }),
  },
  /* para la página pública de la fiesta: misma forma que makeBackend (list/add/remove) */
  event(code) {
    let guest = null; try { guest = localStorage.getItem("imd_guest"); } catch {}
    if (!guest) { guest = crypto.randomUUID(); try { localStorage.setItem("imd_guest", guest); } catch {} }
    const T = { dishes: "claim", custom: "extra", rsvp: "rsvp", letters: "letter" };
    return {
      list: async (type) => T[type] ? (await SUPA.rpc("event_list", { p_code: code, p_type: T[type], p_guest: guest })) || [] : [],
      add: (type, row) => SUPA.rpc("event_add", { p_code: code, p_type: T[type], p_data: row, p_guest: guest }),
      async remove(type, test) { if (type === "rsvp") return { ok: true }; /* la base reemplaza la respuesta anterior */ const rows = (await this.list(type)).filter((r) => r.mine && test(r)); for (const r of rows) await SUPA.rpc("event_remove", { p_code: code, p_type: T[type], p_id: r.id ?? r.name, p_guest: guest }); return { ok: true }; },
    };
  },
};
})();
