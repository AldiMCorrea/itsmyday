/* Base de datos real (Supabase). Se usa solo si el evento tiene live: true.
   La clave es la pública: los permisos están en tools/supabase/schema.sql. */
window.makeLive = function (slug) {
  const URL_ = "https://muutvosgknyxttciovjx.supabase.co", KEY = "sb_publishable_YQ30xp-chR8Hxfhzszr1Qw_VCxrnWX8", SK = "imd_host_" + slug;
  let guest = null; try { guest = localStorage.getItem("imd_guest"); } catch {}
  if (!guest) { guest = crypto.randomUUID(); try { localStorage.setItem("imd_guest", guest); } catch {} }
  let ses = null; try { ses = JSON.parse(sessionStorage.getItem(SK)); } catch {}
  const keep = (s) => { ses = s; try { s ? sessionStorage.setItem(SK, JSON.stringify(s)) : sessionStorage.removeItem(SK); } catch {} };
  async function call(path, { method = "GET", body, host } = {}) {
    const r = await fetch(URL_ + path, { method, headers: { apikey: KEY, "Content-Type": "application/json", ...(host ? { Authorization: "Bearer " + ses.token } : {}) }, body: body && JSON.stringify(body) });
    if (host && r.status === 401) { keep(null); throw Object.assign(new Error("session"), { session: true }); }
    if (!r.ok) throw new Error("db " + r.status); const t = await r.text(); return t ? JSON.parse(t) : null;
  }
  const rpc = (fn, body) => call("/rest/v1/rpc/" + fn, { method: "POST", body: { p_event: slug, ...body } });
  const ev = "event=eq." + slug;
  return {
    guest: {
      async list(type) { try { return await rpc("guest_list", { p_type: type, p_guest: guest }); } catch (e) { console.warn(e); return []; } },
      add: (type, row) => rpc("guest_add", { p_type: type, p_data: row, p_guest: guest }),
      async remove() { return { ok: true }; },          // la base reemplaza la apuesta anterior del mismo invitado
      async release(id) { await rpc("guest_release", { p_gift: id, p_guest: guest }); return { ok: true }; },
    },
    host: {
      in: () => !!ses, out: () => keep(null),
      async login(email, password) { const r = await call("/auth/v1/token?grant_type=password", { method: "POST", body: { email, password } }); keep({ token: r.access_token }); },
      allowed: async () => (await call(`/rest/v1/event_hosts?select=event&${ev}`, { host: true })).length > 0,
      async list(type) {
        if (type === "thanks") return call(`/rest/v1/thanks?select=k&${ev}`, { host: true });
        const all = []; for (let i = 0; ; i += 1000) { const p = await call(`/rest/v1/entries?select=gift,data,created_at&${ev}&type=eq.${type}&order=created_at,id&limit=1000&offset=${i}`, { host: true }); all.push(...p); if (p.length < 1000) break; }
        return all.map((r) => ({ ...r.data, id: r.gift, at: r.created_at }));
      },
      add: (type, row) => call("/rest/v1/thanks", { method: "POST", body: { event: slug, k: row.k }, host: true }),
      async remove(type, test) { for (const r of (await this.list("thanks")).filter(test)) await call(`/rest/v1/thanks?${ev}&k=eq.${encodeURIComponent(r.k)}`, { method: "DELETE", host: true }); },
    },
  };
};
