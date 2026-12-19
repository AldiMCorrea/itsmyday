/* IT'S MY DAY · contador de visitas (alcance). Anónimo: un id al azar por navegador, sin nombres ni IP.
   Una visita por día, página y navegador. src = de dónde vino: ?src=ig en el link o la web que lo trajo. */
(() => {
  const q = new URLSearchParams(location.search), host = location.hostname;
  if (q.has("prueba") || host === "localhost" || /^127\./.test(host) || !window.SUPA) return;
  const page = document.body.dataset.page || (q.has("e") ? "fiesta" : "navidad");
  let vid; try { vid = localStorage.getItem("imd_vid"); if (!vid) localStorage.setItem("imd_vid", vid = crypto.randomUUID()); } catch { vid = crypto.randomUUID(); }
  let src = q.get("src") || q.get("utm_source") || "";
  if (!src && document.referrer) {
    const r = (() => { try { return new URL(document.referrer).hostname; } catch { return ""; } })();
    if (r && r !== host) src = /instagram/.test(r) ? "instagram" : /tiktok/.test(r) ? "tiktok" : /whatsapp|wa\.me/.test(r) ? "whatsapp" : /facebook|fb\./.test(r) ? "facebook" : /google/.test(r) ? "google" : r.replace(/^www\./, "");
  }
  if (!src) src = /Instagram/.test(navigator.userAgent) ? "instagram" : /musical_ly|TikTok|BytedanceWebview/i.test(navigator.userAgent) ? "tiktok" : /FBAN|FBAV/.test(navigator.userAgent) ? "facebook" : "directo";
  SUPA.rpc("track_visit", { p_page: page, p_visitor: vid, p_src: src }).catch(() => {});
})();
