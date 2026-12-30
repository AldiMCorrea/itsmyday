/* IT'S MY DAY · contador de visitas (alcance). Anónimo: un id al azar por navegador, sin nombres ni IP.
   Una visita por día, página y navegador. src = de dónde vino: ?src=ig en el link o la web que lo trajo.
   Funciona solo (sin supa.js): <script src="/engine/visitas.js" data-page="inicio" defer></script>
   Página: data-page del script o del <body>; si no, la primera carpeta de la dirección (itsmyday.app/wedding → wedding). */
(() => {
  const me = document.currentScript, q = new URLSearchParams(location.search), host = location.hostname;
  if (q.has("prueba") || q.has("borrador") || q.has("ejemplo") || host === "localhost" || /^127\./.test(host)) return;
  try { if (localStorage.getItem("imd_no_track")) return; } catch {} // para no contarnos a nosotras: localStorage.imd_no_track = 1
  const seg = location.pathname.split("/").filter(Boolean)[0] || "";
  let page = me?.dataset.page || document.body?.dataset.page || (/^navidad/i.test(seg) ? (q.has("e") || seg !== "navidad" ? "fiesta" : "navidad") : seg.toLowerCase() || "inicio");
  page = page.toLowerCase().replace(/[^a-z-]/g, "").slice(0, 30) || "inicio";
  let vid; try { vid = localStorage.getItem("imd_vid"); if (!vid) localStorage.setItem("imd_vid", vid = crypto.randomUUID()); } catch { vid = crypto.randomUUID(); }
  let src = q.get("src") || q.get("utm_source") || "";
  if (!src && document.referrer) {
    const r = (() => { try { return new URL(document.referrer).hostname; } catch { return ""; } })();
    if (r && r !== host) src = /instagram/.test(r) ? "instagram" : /tiktok/.test(r) ? "tiktok" : /whatsapp|wa\.me/.test(r) ? "whatsapp" : /facebook|fb\./.test(r) ? "facebook" : /google/.test(r) ? "google" : r.replace(/^www\./, "");
  }
  const ua = navigator.userAgent;
  if (!src) src = /Instagram/.test(ua) ? "instagram" : /musical_ly|TikTok|BytedanceWebview/i.test(ua) ? "tiktok" : /FBAN|FBAV/.test(ua) ? "facebook" : "directo";
  fetch("https://muutvosgknyxttciovjx.supabase.co/rest/v1/rpc/track_visit", {
    method: "POST", keepalive: true,
    headers: { apikey: "sb_publishable_YQ30xp-chR8Hxfhzszr1Qw_VCxrnWX8", "Content-Type": "application/json" },
    body: JSON.stringify({ p_page: page, p_visitor: vid, p_src: src.toLowerCase().slice(0, 40), p_tz: (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch { return null; } })() }),
  }).catch(() => {});
})();
