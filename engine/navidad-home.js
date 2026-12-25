/* IT'S MY DAY · home: sección de Navidad con Papá Noel caminando + redes y soporte */
(() => {
  const SANTA = `<svg viewBox="0 0 220 260" role="img">
  <ellipse cx="110" cy="250" rx="70" ry="8" fill="#000" opacity=".14"/>
  <g class="pierna p1"><rect x="80" y="178" width="26" height="52" rx="10" fill="#b8232b"/><path d="M74 226 h40 a10 10 0 0 1 10 10 v6 h-56 v-8 a8 8 0 0 1 6 -8z" fill="#1d1416"/></g>
  <g class="pierna p2"><rect x="114" y="178" width="26" height="52" rx="10" fill="#a51e26"/><path d="M110 226 h40 a10 10 0 0 1 10 10 v6 h-56 v-8 a8 8 0 0 1 6 -8z" fill="#1d1416"/></g>
  <g class="cuerpo">
    <g class="bolsa"><path d="M150 60 c40 -10 62 30 54 70 c-6 30 -40 40 -62 30 c-20 -10 -28 -40 -22 -66 c3 -14 14 -30 30 -34z" fill="#8a5a33"/><path d="M152 64 c-6 -8 -2 -16 8 -14" stroke="#6b4426" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M170 92 c8 10 6 26 -4 34" stroke="#a7744a" stroke-width="4" fill="none" opacity=".6"/><rect x="160" y="40" width="22" height="18" rx="3" fill="#2f6b4f" transform="rotate(14 171 49)"/><path d="M171 40 v18 M160 49 h22" stroke="#f0c66e" stroke-width="3" transform="rotate(14 171 49)"/><rect x="138" y="44" width="18" height="16" rx="3" fill="#f0c66e" transform="rotate(-10 147 52)"/></g>
    <ellipse cx="108" cy="140" rx="68" ry="62" fill="#c62f36"/><ellipse cx="96" cy="124" rx="34" ry="26" fill="#e04a4f" opacity=".55"/>
    <path d="M42 160 q66 36 132 0 v12 q-66 36 -132 0z" fill="#fffaf0"/><rect x="44" y="138" width="128" height="16" rx="6" fill="#1d1416"/><rect x="96" y="134" width="26" height="24" rx="4" fill="none" stroke="#f0c66e" stroke-width="5"/>
    <path d="M108 80 v54" stroke="#fffaf0" stroke-width="12" stroke-linecap="round"/>
    <g class="brazo"><path d="M54 104 c-18 10 -24 34 -16 52" stroke="#c62f36" stroke-width="24" stroke-linecap="round" fill="none"/><circle cx="38" cy="162" r="13" fill="#fffaf0"/><circle cx="36" cy="172" r="11" fill="#1d1416"/></g>
    <path d="M150 96 c14 -6 20 -26 10 -40" stroke="#c62f36" stroke-width="24" stroke-linecap="round" fill="none"/><circle cx="158" cy="54" r="11" fill="#1d1416"/>
    <g class="cabeza">
      <circle cx="108" cy="58" r="30" fill="#5a3420"/><circle cx="84" cy="62" r="8" fill="#5a3420"/>
      <path d="M74 66 c-4 28 14 48 34 48 s38 -20 34 -48 c-10 10 -24 12 -34 12 s-24 -2 -34 -12z" fill="#fffaf0"/>
      <path d="M90 72 c6 -6 12 -4 18 0 c6 -4 12 -6 18 0 c-6 6 -12 6 -18 2 c-6 4 -12 4 -18 -2z" fill="#f4efe6"/>
      <circle cx="108" cy="66" r="6.5" fill="#3e2214"/><ellipse cx="92" cy="64" rx="6" ry="4" fill="#c26a5a" opacity=".7"/><ellipse cx="124" cy="64" rx="6" ry="4" fill="#c26a5a" opacity=".7"/>
      <path d="M95 54 q5 -5 10 0 M113 54 q5 -5 10 0" stroke="#1d1416" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M92 44 q6 -4 12 -1 M114 43 q6 -3 12 1" stroke="#fffaf0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M76 40 c2 -26 40 -40 62 -20 c12 10 18 24 34 30" fill="#c62f36"/><g class="pompon"><circle cx="174" cy="52" r="10" fill="#fffaf0"/></g>
      <rect x="72" y="34" width="72" height="14" rx="7" fill="#fffaf0"/>
    </g>
  </g></svg>`;
  const IG = '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="hig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".35" stop-color="#fa7e1e"/><stop offset=".6" stop-color="#d62976"/><stop offset=".8" stop-color="#962fbf"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="url(#hig)"/><rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="#fff" stroke-width="3.2"/><circle cx="24" cy="24" r="6.2" fill="none" stroke="#fff" stroke-width="3.2"/><circle cx="31.6" cy="16.4" r="2" fill="#fff"/></svg>';
  const TT = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#000"/><path d="M27.5 10h4.6c.4 3.6 2.6 6 6 6.4v4.8c-2.3 0-4.3-.7-6-1.9v9.6c0 5.3-4.1 9.1-9.1 9.1-5 0-9-3.9-9-8.9 0-5.4 4.6-9.6 10.3-8.8v5c-2.6-.7-5.3 1.1-5.3 3.8 0 2.2 1.7 3.9 3.9 3.9 2.3 0 4.1-1.8 4.1-4.3V10z" fill="#25F4EE" transform="translate(-1 -1)"/><path d="M27.5 10h4.6c.4 3.6 2.6 6 6 6.4v4.8c-2.3 0-4.3-.7-6-1.9v9.6c0 5.3-4.1 9.1-9.1 9.1-5 0-9-3.9-9-8.9 0-5.4 4.6-9.6 10.3-8.8v5c-2.6-.7-5.3 1.1-5.3 3.8 0 2.2 1.7 3.9 3.9 3.9 2.3 0 4.1-1.8 4.1-4.3V10z" fill="#FE2C55" transform="translate(1 1)"/><path d="M27.5 10h4.6c.4 3.6 2.6 6 6 6.4v4.8c-2.3 0-4.3-.7-6-1.9v9.6c0 5.3-4.1 9.1-9.1 9.1-5 0-9-3.9-9-8.9 0-5.4 4.6-9.6 10.3-8.8v5c-2.6-.7-5.3 1.1-5.3 3.8 0 2.2 1.7 3.9 3.9 3.9 2.3 0 4.1-1.8 4.1-4.3V10z" fill="#fff"/></svg>';
  const AX = '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="26" fill="#000"/><g transform="translate(26,26) scale(.68)"><path d="M0,4 L36.63,50 L0,96" fill="none" stroke="#fff" stroke-width="17"/><path d="M100,4 L63.37,50 L100,96" fill="none" stroke="#35D6E8" stroke-width="17"/></g></svg>';
  const MAIL = "itsmypartydotapp@gmail.com";
  const T = {
    es: { k: "🎄 Nuevo · Navidad 2026", t: "Este año, <em>cero medias</em>", p: "Armá la página de Navidad de tu familia: amigo invisible donde cada uno pide 5 regalos que de verdad quiere (y nadie sabe de quién son), cena a la canasta, la mesa con todos y una carta a Papá Noel.", free: "🎁 Gratis para todas las familias", b1: "Armar la de mi familia 🎄", b2: "Ver un ejemplo", ho: "¡Jo jo jo!",
      rt: "Seguinos en nuestras redes", rp: "Somos una empresa nueva y cada seguidor nos ayuda un montón a crecer 💛", ig: "Seguir en Instagram", tt: "Seguir en TikTok", help: "¿Necesitás ayuda? Escribinos a", by: "Creado por", nav: "Navidad 🎄" },
    en: { k: "🎄 New · Christmas 2026", t: "This year, <em>no more socks</em>", p: "Make your family’s Christmas page: Secret Santa where everyone asks for 5 gifts they actually want (and nobody knows whose they are), potluck dinner, a table with everyone and a letter to Santa.", free: "🎁 Free for every family", b1: "Make my family’s 🎄", b2: "See an example", ho: "Ho ho ho!",
      rt: "Follow us", rp: "We’re a brand-new company and every follow helps us grow 💛", ig: "Follow on Instagram", tt: "Follow on TikTok", help: "Need help? Email us at", by: "Made by", nav: "Christmas 🎄" },
  };
  const NY = {
    es: { k: "🥂 Nuevo · Año Nuevo 2027", t: "Arrancá el 2027 <em>en familia</em>", p: "Amigo invisible con regalos que cada uno sí quiere, la canasta para repartir la cena, todos sentados a la mesa, las 12 uvas y la cuenta regresiva para el brindis.", b: "Armar la de mi familia 🥂", v: "Video: recorrido por una página de Año Nuevo de ejemplo", pl: "Pausar video", pp: "Ver video" },
    en: { k: "🥂 New · New Year 2027", t: "Start 2027 <em>together</em>", p: "Secret Santa with gifts people actually want, a potluck list for dinner, everyone seated at the table, the 12 grapes and a countdown to the toast.", b: "Make my family’s 🥂", v: "Video: tour of a sample New Year page", pl: "Pause video", pp: "Play video" },
  };
  const lang = () => (localStorage.getItem("imd_site") || document.documentElement.lang || "es").startsWith("es") ? "es" : "en";
  const sec = document.createElement("section"); sec.id = "navidad";
  const ny = document.createElement("section"); ny.id = "anionuevo";
  let quiet = matchMedia("(prefers-reduced-motion:reduce)").matches, seen = false;
  const play = () => { const v = ny.querySelector("video"), b = ny.querySelector(".ny-p"); if (!v) return; v.muted = true; seen && !quiet ? v.play().catch(() => {}) : v.pause(); const x = NY[lang()]; b.textContent = quiet ? "▶" : "❚❚"; b.setAttribute("aria-label", quiet ? x.pp : x.pl); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); }, { threshold: .25 }).observe(ny);
  ny.addEventListener("click", (e) => { if (e.target.closest(".ny-p")) { quiet = !quiet; play(); } });
  const red = document.createElement("section"); red.id = "redes";
  function draw() {
    const x = T[lang()], y = NY[lang()];
    ny.innerHTML = `<div class="ny-t"><p class="xm-k">${y.k}</p><h2>${y.t}</h2><p class="lead">${y.p}</p><p class="xm-free">${x.free}</p><div class="xm-b"><a class="btn" href="/newyear2027/anfitrion.html?src=home">${y.b}</a><a class="btn ghost" href="/newyear2027/fiesta.html?src=home">${x.b2}</a></div></div>
      <div class="ny-v"><video src="assets/site/v/anio-phone.mp4" poster="assets/site/v/anio-phone.jpg" muted loop playsinline preload="none" aria-label="${y.v}"></video><button class="ny-p" type="button"></button></div>`; play();
    sec.innerHTML = `<div class="xm-in"><p class="xm-k">${x.k}</p><h2>${x.t}</h2><p class="lead">${x.p}</p><p class="xm-free">${x.free}</p>
      <div class="xm-b"><a class="btn" href="/navidad/anfitrion.html?src=home">${x.b1}</a><a class="btn ghost" href="/navidad/?src=home">${x.b2}</a></div></div>
      <div class="camino" aria-hidden="true"><div class="santa"><span class="bubble">${x.ho}</span>${SANTA}</div></div>`;
    red.innerHTML = `<h2>${x.rt}</h2><p class="lead">${x.rp}</p>
      <div class="rd-l"><a target="_blank" rel="noopener" href="https://www.instagram.com/itsmyday.app/">${IG}<span><b>@itsmyday.app</b><small>${x.ig}</small></span></a>
      <a target="_blank" rel="noopener" href="https://www.tiktok.com/@itsmyday.app">${TT}<span><b>@itsmyday.app</b><small>${x.tt}</small></span></a></div>
      <p class="rd-s">✉️ ${x.help} <a href="mailto:${MAIL}?subject=Ayuda%20IT%E2%80%99S%20MY%20DAY">${MAIL}</a></p>
      <p class="rd-c">${x.by} <a target="_blank" rel="noopener" href="https://www.instagram.com/auralix.studio/">${AX}<b>Auralix Studio</b> <span>@auralix.studio</span></a></p>`;
    const nav = document.getElementById("nav");
    if (nav && !nav.querySelector(".xm-nav")) { const a = document.createElement("a"); a.className = "xm-nav"; a.href = "#navidad"; a.textContent = x.nav; nav.prepend(a); }
    else if (nav) nav.querySelector(".xm-nav").textContent = x.nav;
  }
  function mount() {
    const hero = document.querySelector("main .hero"), main = document.querySelector("main");
    if (!hero || !main) return;
    hero.after(ny, sec); main.append(red); draw();
    // site.js vuelve a dibujar el menú y los textos al cambiar de idioma
    const foot = document.getElementById("foot");
    if (foot) new MutationObserver(draw).observe(foot, { childList: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
