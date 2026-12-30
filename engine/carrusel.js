/* Portada: carrusel de celulares con videos cortos de las webs ya hechas. Clips: assets/site/c (se cortan con tools/clip.swift).
   Avanza solo hasta que alguien lo toca. Solo se reproducen el del centro y sus vecinos. */
(() => {
  const W = [ // id del clip, tipo del formulario, link, color de la luz, español, inglés
    ["wed", "casamiento", "/wedding/", "#c98a5e", "Casamiento", "Wedding"],
    ["quince", "quince", "/quince/?src=home", "#d9718e", "Quinceañera", "Quinceañera"],
    ["sea", "cumple-infantil", "/birthdaygirl/", "#7f6bea", "Cumple de sirenas", "Mermaid birthday"],
    ["valentin", "", "/sanvalentin/?src=home", "#d3203f", "Carta de San Valentín", "Valentine’s letter"],
    ["aldi", "cumple-grandes", "/birthday/", "#a24fd0", "Cumple disco", "Disco birthday"],
    ["baby", "baby-shower", "/babyshower/", "#6fae93", "Baby shower", "Baby shower"],
    ["dino", "cumple-infantil", "/birthdayboy/", "#e0a13c", "Cumple de dinosaurios", "Dinosaur birthday"]];
  const T = { es: { t: "Webs que ya hicimos", p: "Deslizá, abrí la que te guste y jugá un rato. Después pedí la tuya gratis.", ab: "Abrir la web", q: "Quiero una así", cr: "Escribir mi carta", ant: "Anterior", sig: "Siguiente", pa: "Pausar", se: "Seguir", g: "Webs hechas" }, en: { t: "Websites we’ve made", p: "Swipe, open the one you like and play around. Then get yours for free.", ab: "Open the website", q: "I want one like this", cr: "Write my letter", ant: "Previous", sig: "Next", pa: "Pause", se: "Resume", g: "Finished websites" } };
  const sec = document.getElementById("webs"), foot = document.getElementById("foot"); if (!sec) return;
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, $ = (s) => sec.querySelector(s); let n = 0, solo = !calm, pausa = calm, vis = false, cerca = false, tira, cards, h = 0;
  const lang = () => (document.documentElement.lang === "es" ? "es" : "en"), nombre = (w) => w[lang() === "es" ? 4 : 5];
  const icono = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  function draw() { const x = T[lang()], w = W[n];
    if (!tira) { sec.innerHTML = `<div class="wb-h"><h2></h2><p class="lead"></p></div><div class="wb-t" role="group">${W.map((k, i) => `<button type="button" class="wb-c" data-w="${i}"><span class="wb-f"><video muted loop playsinline preload="none"></video></span></button>`).join("")}</div><div class="wb-p"><h3></h3><div class="acts"><a class="btn" data-ab></a><a class="btn glass" data-q></a></div><div class="wb-n"><button type="button" data-ir="-1">${icono("M15 5l-7 7 7 7")}</button><button type="button" data-pa></button><button type="button" data-ir="1">${icono("M9 5l7 7-7 7")}</button></div></div>`; tira = $(".wb-t"); cards = [...sec.querySelectorAll(".wb-c")]; tira.addEventListener("scroll", mira, { passive: true }); ["pointerdown", "wheel", "touchstart"].forEach((e) => tira.addEventListener(e, (v) => { if (e !== "wheel" || Math.abs(v.deltaX) > Math.abs(v.deltaY)) solo = false; }, { passive: true })); new ResizeObserver(() => { ir(n, false); mira(); }).observe(tira); }
    $("h2").textContent = x.t; $(".lead").textContent = x.p; tira.setAttribute("aria-label", x.g); cards.forEach((c, i) => c.setAttribute("aria-label", nombre(W[i]))); $('[data-ir="-1"]').setAttribute("aria-label", x.ant); $('[data-ir="1"]').setAttribute("aria-label", x.sig); $("[data-pa]").setAttribute("aria-label", pausa ? x.se : x.pa); $("[data-pa]").innerHTML = icono(pausa ? "M8 5l11 7-11 7z" : "M9 5v14M15 5v14"); pie(); }
  const pie = () => { const x = T[lang()], w = W[n]; sec.style.setProperty("--luz", w[3]); $("h3").textContent = nombre(w); const a = $("[data-ab]"), q = $("[data-q]"); a.href = w[2]; a.textContent = w[1] ? x.ab : x.cr; q.hidden = !w[1]; q.href = `/pedir/?tipo=${w[1]}&src=carrusel`; q.textContent = x.q; cards.forEach((c, i) => { c.setAttribute("aria-current", i === n); c.tabIndex = i === n ? 0 : -1; }); corre(); };
  const corre = () => cards.forEach((c, i) => { const v = c.querySelector("video"), va = cerca && Math.abs(i - n) < 3; if (va && !v.poster) v.poster = `assets/site/c/${W[i][0]}.jpg`; if (vis && !pausa && Math.abs(i - n) < 2) { if (!v.src) v.src = `assets/site/c/${W[i][0]}.mp4`; v.muted = true; v.play().catch(() => {}); } else v.pause(); });
  // el del centro queda de frente; los otros giran y se achican según la distancia
  function mira() { const m = tira.scrollLeft + tira.clientWidth / 2; let mejor = 0, md = 1e9; cards.forEach((c, i) => { const d = (c.offsetLeft + c.offsetWidth / 2 - m) / c.offsetWidth; c.style.setProperty("--d", Math.max(-2, Math.min(2, d)).toFixed(3)); c.style.setProperty("--a", Math.min(2, Math.abs(d)).toFixed(3)); if (Math.abs(d) < md) { md = Math.abs(d); mejor = i; } }); clearTimeout(h); h = setTimeout(() => { if (mejor !== n) { n = mejor; pie(); } }, 90); }
  function ir(i, suave = true) { const c = cards[(i + W.length) % W.length]; tira.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - tira.clientWidth / 2, behavior: suave && !calm ? "smooth" : "instant" }); }
  sec.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.ir) { solo = false; ir(n + +b.dataset.ir); } else if ("pa" in b.dataset) { pausa = !pausa; solo = !pausa && !calm; draw(); } else if (b.dataset.w) { solo = false; if (+b.dataset.w === n) location.href = W[n][2]; else ir(+b.dataset.w); } });
  sec.addEventListener("keydown", (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k && e.target.closest(".wb-t")) { e.preventDefault(); solo = false; const i = (n + k + W.length) % W.length; ir(i); cards[i].focus({ preventScroll: true }); } });
  new IntersectionObserver((es) => { cerca = es.at(-1).isIntersecting; corre(); }, { rootMargin: "500px" }).observe(sec); draw();
  new IntersectionObserver((es) => { vis = es.at(-1).isIntersecting; corre(); }, { threshold: .25 }).observe(tira);
  setInterval(() => { if (solo && vis && !pausa && !document.hidden) ir(n + 1); }, 5200);
  new MutationObserver(draw).observe(foot, { childList: true });   // cambió el idioma
})();
