/* IT'S MY DAY · home: Año Nuevo (se oculta solo el 1 de enero), galería de invitaciones, redes y soporte */
(() => {
  const IG = '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="hig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".35" stop-color="#fa7e1e"/><stop offset=".6" stop-color="#d62976"/><stop offset=".8" stop-color="#962fbf"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="url(#hig)"/><rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="#fff" stroke-width="3.2"/><circle cx="24" cy="24" r="6.2" fill="none" stroke="#fff" stroke-width="3.2"/><circle cx="31.6" cy="16.4" r="2" fill="#fff"/></svg>';
  const TT = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#000"/><path d="M27.5 10h4.6c.4 3.6 2.6 6 6 6.4v4.8c-2.3 0-4.3-.7-6-1.9v9.6c0 5.3-4.1 9.1-9.1 9.1-5 0-9-3.9-9-8.9 0-5.4 4.6-9.6 10.3-8.8v5c-2.6-.7-5.3 1.1-5.3 3.8 0 2.2 1.7 3.9 3.9 3.9 2.3 0 4.1-1.8 4.1-4.3V10z" fill="#25F4EE" transform="translate(-1 -1)"/><path d="M27.5 10h4.6c.4 3.6 2.6 6 6 6.4v4.8c-2.3 0-4.3-.7-6-1.9v9.6c0 5.3-4.1 9.1-9.1 9.1-5 0-9-3.9-9-8.9 0-5.4 4.6-9.6 10.3-8.8v5c-2.6-.7-5.3 1.1-5.3 3.8 0 2.2 1.7 3.9 3.9 3.9 2.3 0 4.1-1.8 4.1-4.3V10z" fill="#FE2C55" transform="translate(1 1)"/><path d="M27.5 10h4.6c.4 3.6 2.6 6 6 6.4v4.8c-2.3 0-4.3-.7-6-1.9v9.6c0 5.3-4.1 9.1-9.1 9.1-5 0-9-3.9-9-8.9 0-5.4 4.6-9.6 10.3-8.8v5c-2.6-.7-5.3 1.1-5.3 3.8 0 2.2 1.7 3.9 3.9 3.9 2.3 0 4.1-1.8 4.1-4.3V10z" fill="#fff"/></svg>';
  const AX = '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="26" fill="#000"/><g transform="translate(26,26) scale(.68)"><path d="M0,4 L36.63,50 L0,96" fill="none" stroke="#fff" stroke-width="17"/><path d="M100,4 L63.37,50 L100,96" fill="none" stroke="#35D6E8" stroke-width="17"/></g></svg>';
  const MAIL = "itsmypartydotapp@gmail.com";
  const T = {
    es: { free: "🎁 Gratis para todas las familias", b2: "Ver un ejemplo",
      rt: "Seguinos en nuestras redes", rp: "Somos una empresa nueva y cada seguidor nos ayuda un montón a crecer 💛", ig: "Seguir en Instagram", tt: "Seguir en TikTok", help: "¿Necesitás ayuda? Escribinos a", by: "Creado por", nav: "Invitaciones", it: "Tu invitación, lista para mandar", ip: "Elegí un diseño, cambiá los datos y descargala gratis para WhatsApp o Instagram. Con tu foto o tus colores, US$5.", ib: "Armar mi invitación", ia: "Usar el diseño" },
    en: { free: "🎁 Free for every family", b2: "See an example",
      rt: "Follow us", rp: "We’re a brand-new company and every follow helps us grow 💛", ig: "Follow on Instagram", tt: "Follow on TikTok", help: "Need help? Email us at", by: "Made by", nav: "Invitations", it: "Your invitation, ready to send", ip: "Pick a design, change the details and download it free for WhatsApp or Instagram. With your photo or colors, US$5.", ib: "Make my invitation", ia: "Use the design" },
  };
  const NY = {
    es: { k: "🥂 Nuevo · Año Nuevo 2027", t: "Arrancá el 2027 <em>en familia</em>", p: "Amigo invisible con regalos que cada uno sí quiere, la canasta para repartir la cena, todos sentados a la mesa, las 12 uvas y la cuenta regresiva para el brindis.", b: "Armar la de mi familia 🥂", v: "Video: recorrido por una página de Año Nuevo de ejemplo", pl: "Pausar animación", pp: "Ver animación", s: "¡Salud!", c: ["días", "horas", "min", "seg"], ct: "Falta para el brindis" },
    en: { k: "🥂 New · New Year 2027", t: "Start 2027 <em>together</em>", p: "Secret Friend with gifts people actually want, a potluck list for dinner, everyone seated at the table, the 12 grapes and a countdown to the toast.", b: "Make my family’s 🥂", v: "Video: tour of a sample New Year page", pl: "Pause animation", pp: "Play animation", s: "Cheers!", c: ["days", "hours", "min", "sec"], ct: "Until the toast" },
  };
  const ANIO = Date.now() < new Date(2027, 0, 1);
  // San Valentín: primero en la portada hasta el 14 de febrero de 2027
  const VAL = Date.now() < new Date(2027, 1, 15);
  const SV = {
    es: { t: "Una carta para San Valentín", p: "Escribila, mandá el link y esperá el sí. El botón de «No» se escapa.", b: "Escribir mi carta gratis", q: "¿Querés ser mi San Valentín?", f: "Yo digo que lo más bello es aquello que cada quien ama.", fa: "Safo, poeta de Lesbos, siglo VI a. C.", n: ["Amor es amor", "Lesbianas", "Gays", "Bisexuales", "Trans", "No binaries", "Pansexuales", "Asexuales", "Intersex"] },
    en: { t: "A letter for Valentine’s Day", p: "Write it, send the link and wait for the yes. The “No” button runs away.", b: "Write my free letter", q: "Will you be my Valentine?", f: "I say the most beautiful thing is whatever one loves.", fa: "Sappho, poet of Lesbos, 6th century BC", n: ["Love is love", "Lesbian", "Gay", "Bisexual", "Trans", "Non-binary", "Pansexual", "Asexual", "Intersex"] } };
  // frase: Safo, fragmento 16 (dominio público), traducción propia
  const sv = document.createElement("section"); sv.id = "sanvalentin";
  // los enamorados en 3D se cargan recién al acercarse al banner; el mismo dibujo se conserva al cambiar de idioma
  const duo = document.createElement("div"); duo.className = "sv-3d"; duo.setAttribute("aria-hidden", "true");
  const ban = document.createElement("div"); ban.className = "sv-b"; ban.setAttribute("role", "img"); ban.innerHTML = '<img src="assets/site/bandera.svg" alt="" width="200" height="120">';
  let cual = 0; const nombre = document.createElement("div"); nombre.className = "sv-n"; const nombra = (i = cual) => { cual = i; nombre.textContent = SV[lang()].n[i]; };
  if (VAL) { const io = new IntersectionObserver((es) => { if (!es.some((e) => e.isIntersecting)) return; io.disconnect(); if (!matchMedia("(prefers-reduced-motion:reduce)").matches) mountBandera(ban).catch((x) => console.warn("bandera", x)); mountLove(duo, { parejas: PAREJAS, alCambiar: nombra, calm: matchMedia("(prefers-reduced-motion:reduce)").matches }).catch((x) => { console.warn("3D", x); duo.innerHTML = '<img src="assets/site/ramo-valentin.webp" alt="" width="300" height="300">'; }); }, { rootMargin: "300px" }); io.observe(sv); }
  // amigo invisible: juego gratis en /amigoinvisible/ (sirve todo el año)
  const AI = {
    es: { t: "Amigo invisible", p: "Cargá los nombres, sorteá y mandale a cada persona su link secreto. Nadie ve el resultado, ni siquiera vos.", b: "Jugar gratis" },
    en: { t: "Secret Friend", p: "Add the names, draw, and send each person their secret link. Nobody sees the result, not even you.", b: "Play for free" } };
  const ai = document.createElement("section"); ai.id = "amigo"; const cajita = document.createElement("div"), lugar = document.createElement("div"); cajita.className = "ai-f"; lugar.className = "ai-3d"; cajita.setAttribute("aria-hidden", "true");   // la escena 3D ocupa todo el banner; "lugar" marca dónde va la caja
  { const io = new IntersectionObserver((es) => { if (!es.some((e) => e.isIntersecting)) return; io.disconnect(); mountRegalo(cajita, { fondo: true, marco: lugar, calm: matchMedia("(prefers-reduced-motion:reduce)").matches }).catch((x) => { console.warn("3D", x); cajita.remove(); }); }, { rootMargin: "300px" }); io.observe(ai); }
  const INV = [["boda", "Casamiento floral", "Floral wedding"], ["nena", "Baby shower nena", "Baby girl shower"], ["sirenas", "Sirenas y mar", "Mermaids & sea"], ["quince", "Quince", "Quinceañera"], ["dinos", "Dinosaurios", "Dinosaurs"], ["nene", "Baby shower nene", "Baby boy shower"], ["disco", "Bola disco", "Disco ball"], ["peluches", "Bosque de peluches", "Plush forest"], ["globos", "Globos y confeti", "Balloons & confetti"], ...(ANIO ? [["anio", "Año Nuevo 2027", "New Year 2027"]] : [])];
  const lang = () => (document.documentElement.lang || "es").startsWith("es") ? "es" : "en";
  const sec = document.createElement("section"); sec.id = "invitaciones";
  const ny = document.createElement("section"); ny.id = "anionuevo";
  let quiet = matchMedia("(prefers-reduced-motion:reduce)").matches, seen = false;
  // escena 3D de medianoche (brindis3d.js): ocupa todo el banner y el video se ve dentro del celular gigante. Si el 3D no anda, queda el video como antes
  const nyF = document.createElement("div"), nyV = document.createElement("div"); let brindis = null; nyF.className = "ny-f"; nyF.setAttribute("aria-hidden", "true"); nyV.className = "ny-v"; nyV.innerHTML = `<video src="assets/site/v/anio-phone.mp4" poster="assets/site/v/anio-phone.jpg" muted loop playsinline preload="none"></video><button class="ny-p" type="button"></button>`;
  if (ANIO) { const io = new IntersectionObserver((es) => { if (!es.some((e) => e.isIntersecting)) return; io.disconnect(); ny.classList.add("en3d"); mountBrindis(nyF, { calm: quiet, marco: nyV, video: nyV.querySelector("video"), poster: "assets/site/v/anio-phone.jpg", salud: NY[lang()].s }).then((m) => { brindis = m; m.texto(NY[lang()].s); play(); }).catch((x) => { console.warn("3D", x); nyF.replaceChildren(); ny.classList.remove("en3d"); }); }, { rootMargin: "300px" }); setTimeout(() => io.observe(ny)); }
  // cuenta regresiva hasta la medianoche de quien mira
  const cuenta = () => { const c = ny.querySelector(".ny-c"); if (!c) return; let s = Math.max(0, Math.floor((new Date(2027, 0, 1) - Date.now()) / 1000)); const n = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]; c.querySelectorAll("b").forEach((b, i) => { const v = i ? String(n[i]).padStart(2, "0") : String(n[i]); if (b.textContent !== v) { b.textContent = v; if (!quiet) b.animate([{ transform: "translateY(-45%) rotateX(70deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.2,.9,.3,1.3)" }); } }); };
  if (ANIO) setInterval(() => { if (seen && !document.hidden) cuenta(); }, 1000);
  const play = () => { const v = ny.querySelector("video"), b = ny.querySelector(".ny-p"); if (!v) return; v.muted = true; seen && !quiet ? v.play().catch(() => {}) : v.pause(); const x = NY[lang()]; b.textContent = quiet ? "▶" : "❚❚"; b.setAttribute("aria-label", quiet ? x.pp : x.pl); v.setAttribute("aria-label", x.v); brindis?.pausa(quiet); ny.classList.toggle("quieto", quiet); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); }, { threshold: .25 }).observe(ny);
  ny.addEventListener("click", (e) => { if (e.target.closest(".ny-p")) { quiet = !quiet; play(); } });
  const red = document.createElement("section"); red.id = "redes";
  function draw() {
    const x = T[lang()], y = NY[lang()];
    if (ANIO) ny.innerHTML = `<div class="ny-t"><p class="xm-k">${y.k}</p><h2>${y.t}</h2><p class="lead">${y.p}</p><div class="ny-c" role="group" aria-label="${y.ct}">${y.c.map((u) => `<span><b>0</b><small>${u}</small></span>`).join("")}</div><p class="xm-free">${x.free}</p><div class="xm-b"><a class="btn" href="/newyear2027/anfitrion.html?src=home">${y.b}</a><a class="btn ghost" href="/newyear2027/fiesta.html?src=home">${x.b2}</a></div></div>`; if (ANIO) { ny.prepend(nyF); ny.append(nyV); brindis?.texto(y.s); cuenta(); play(); }
    const v = SV[lang()]; if (VAL) sv.innerHTML = `<div class="sv-h" aria-hidden="true">${'<svg viewBox="0 0 24 24"><path d="M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z"/></svg>'.repeat(12)}</div><div class="sv-t"><h2>${v.t}</h2><p class="lead">${v.p}</p><a class="btn" href="/sanvalentin/?src=home">${v.b}</a></div><div class="sv-c"><p>${v.q}</p></div><figure class="sv-f"><blockquote>${lang() === "es" ? `«${v.f}»` : `“${v.f}”`}</blockquote><figcaption>${v.fa}</figcaption></figure>`; if (VAL) { sv.querySelector(".sv-c").append(duo, nombre); nombra(); ban.setAttribute("aria-label", lang() === "es" ? "Bandera LGBTIQ+" : "LGBTIQ+ flag"); sv.querySelector(".sv-t").prepend(ban); }
    const a = AI[lang()]; ai.innerHTML = `<div class="ai-t"><h2>${a.t}</h2><p class="lead">${a.p}</p><a class="btn ai-b" href="/amigoinvisible/?src=home"><i><svg viewBox="0 0 64 48" aria-hidden="true"><defs><linearGradient id="aib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a6b"/><stop offset=".5" stop-color="#ee4a2b"/><stop offset="1" stop-color="#b3240e"/></linearGradient></defs><path d="M28 26L17 46l8-3 4 5 6-20zM36 26l11 20-8-3-4 5-6-20z" fill="#b3240e"/><g class="al iz"><path d="M32 22C24 6 8 1 4 9s4 22 28 15z" fill="url(#aib)"/><path d="M29 21C22 12 13 9 11 13s5 10 18 8z" fill="#8f1a08"/></g><g class="al de"><path d="M32 22C40 6 56 1 60 9s-4 22-28 15z" fill="url(#aib)"/><path d="M35 21c7-9 16-12 18-8s-5 10-18 8z" fill="#8f1a08"/></g><rect x="25" y="14" width="14" height="16" rx="6" fill="url(#aib)"/><path d="M29 17.500q3-1.500 6 0" stroke="#ffd0c0" stroke-width="2" stroke-linecap="round" fill="none"/></svg></i><span>${a.b}</span></a></div>`; ai.prepend(cajita); ai.append(lugar);
    ai.querySelector(".ai-b").onpointerenter = (e) => { if (e.pointerType === "mouse") cajita.querySelector("canvas")?.click(); };   // al pasar el mouse, la caja 3D se abre
    sec.innerHTML = `<div class="in-h"><div><h2>${x.it}</h2><p class="lead">${x.ip}</p></div><a class="btn" href="/invitacion/?src=home">${x.ib}</a></div>
      <ul class="in-l" tabindex="0" aria-label="${x.nav}">${INV.map(([k, a, b]) => { const n = lang() === "es" ? a : b; return `<li><a href="/invitacion/?d=${k}&src=home" aria-label="${x.ia}: ${n}"><img src="assets/site/inv/${k}-${lang()}.jpg" alt="" width="400" height="711" loading="lazy"><span>${n}</span></a></li>`; }).join("")}</ul>`;
    red.innerHTML = `<h2>${x.rt}</h2><p class="lead">${x.rp}</p>
      <div class="rd-l"><a target="_blank" rel="noopener" href="https://www.instagram.com/itsmyday.app/">${IG}<span><b>@itsmyday.app</b><small>${x.ig}</small></span></a>
      <a target="_blank" rel="noopener" href="https://www.tiktok.com/@itsmyday.app">${TT}<span><b>@itsmyday.app</b><small>${x.tt}</small></span></a></div>
      <p class="rd-s">✉️ ${x.help} <a href="mailto:${MAIL}?subject=Ayuda%20IT%E2%80%99S%20MY%20DAY">${MAIL}</a></p>
      <p class="rd-c">${x.by} <a target="_blank" rel="noopener" href="https://www.instagram.com/auralix.studio/">${AX}<b>Auralix Studio</b> <span>@auralix.studio</span></a></p>`;
    const nav = document.getElementById("nav");
    if (nav && !nav.querySelector(".xm-nav")) { const a = document.createElement("a"); a.className = "xm-nav"; a.href = "#invitaciones"; a.textContent = x.nav; nav.prepend(a); }
    else if (nav) nav.querySelector(".xm-nav").textContent = x.nav;
  }
  function mount() {
    const hero = document.querySelector("main .hero"), main = document.querySelector("main");
    if (!hero || !main) return;
    (document.getElementById("webs") || hero).after(...[ai, ANIO && ny, VAL && sv].filter(Boolean)); (document.getElementById("parties") || hero).after(sec);   // las fiestas van antes de las invitaciones
    main.append(red); draw();
    // site.js vuelve a dibujar el menú y los textos al cambiar de idioma
    const foot = document.getElementById("foot");
    if (foot) new MutationObserver(draw).observe(foot, { childList: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
