/* Diseño “Gamer y ciber” (plantilla elegible en /pedir) y ajustes a medida por código de pedido (con los gatos de Panda).
   Envuelve FD.armar (fiesta-datos.js). Demo: /f/?ejemplo=cumple-grandes&d=gamer */
(() => {
  const BASE = document.currentScript.src;
  const M = "https://http2.mlstatic.com/D_NQ_NP_", D = "assets/especial/panda/";
  const ml = (x) => M + x + "-O.webp";
  // tarjeta dibujada para los regalos sin producto (planes, comida)
  const card = (e, t) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="#24382a"/><circle cx="400" cy="340" r="220" fill="#efe6d2"/><text x="400" y="420" font-size="230" text-anchor="middle">${e}</text><text x="400" y="680" font-size="54" font-family="monospace" fill="#c9a574" text-anchor="middle">&gt; ${t}</text></svg>`);
  const PANDA = {
    fotos: [ml("991959-MLA117989265910_102026"), ml("827415-MLA102159781499_122025"), ml("952192-MLA96094072599_102025"), ml("691970-MLU78001936278_082024"), ml("687766-MLA43622513770_092020"), ml("903073-MLA113160247047_062026"), ml("654092-MLA100129444785_122025"), ml("656150-MLA115735725349_082026"), ml("923907-MLA106671559069_022026"), card("🧉", "yuyo.mate"), card("🍫", "dulce.exe"), ml("693338-MLA79976302126_102024"), ml("695575-MLU32034169194_092019"), card("🏊", "pile_o_rio"), card("🎮", "co-op"), card("🎬", "cine"), card("🍺", "ipa"), card("🍕", "pizza_o_burger"), ml("780108-MLA120039644186_112026")],
    nombres: { r1: "Teclado para PC (opción 1)" },
    extra: { id: "r1b", photo: ml("966378-MLA99535870652_122025"), es: "Teclado para PC (opción 2)", en: "PC keyboard (option 2)", link: "https://meli.la/1o2BNaT", q: null },
    chiikawa: { id: "r99", photo: ml("721840-MLA124797953265_122026"), es: "Figura sorpresa de Chiikawa (si sale Rakko, sos leyenda)", en: "Chiikawa blind box figure (pull Rakko and you're a legend)", link: "https://meli.la/22Sbemf", q: null },
  };
  const ESP = { da9beb78: PANDA };
  const armar = FD.armar;
  let tema = null;
  FD.armar = (o) => {
    const E = armar(o), P = ESP[o.code];
    if (!P && !/gamer|ciber|cyber/i.test(o.host?.datos?.["Diseño"] || "")) return E;
    const demo = o.code === "ejemplo", nombre = demo ? "Tomi" : E.babies.uno.name;
    E.babies.uno.color = "sage"; E.especial = "gamer"; tema = { panda: !!P, nombre, edad: E.age || "" };
    if (demo) { E.babies.uno.name = E.mark = nombre; for (const l of ["es", "en"]) { const t = E.text[l]; t.name = nombre; for (const k of ["title", "foot", "letterTitle"]) t[k] = t[k].replace("Martina", nombre); } }
    if (P) {
      E.mark = "Panda_30";
      E.gifts.forEach((g) => { const i = +g.id.slice(1); if (P.fotos[i]) g.photo = P.fotos[i]; if (P.nombres[g.id]) g.es = g.en = P.nombres[g.id]; });
      const k = E.gifts.findIndex((g) => g.id === "r1"); if (k >= 0) E.gifts.splice(k + 1, 0, { ...P.extra });
      E.gifts.push({ ...P.chiikawa });
      Object.assign(E.text.es, { intro: "Salem y Lili avisan: Panda sube de nivel. Quizás no haya fiesta, pero los 30 se festejan igual. Dejale una carta, una canción o sumate a la vaquita.", giftsIntro: "El inventario de Panda. Reservá acá para que no se repita." });
    }
    decorar(); return E;
  };

  const CSS = `
  [data-color=sage]{--ink:#1f2a1e;--dark:36 56 42;--soft:#5d5a48;--mist:#f1ead9;--line:#d8cdb2;--accent:#6b4a2b;--h1:#cbd9b5;--h2:#dcc3a0;--h3:#f7f0df}
  .pd-panda .hero .art .stage{position:absolute;inset:0;opacity:0;pointer-events:none}.pd-panda .hero .art .tap{display:none}
  .pd-panda .hero .art{position:relative;display:grid;place-items:center;align-content:center;min-height:min(560px,100vw)}
  .pd-gatos{width:min(520px,92%);height:auto;filter:drop-shadow(0 24px 30px rgb(36 56 42/.35));animation:pd 5s ease-in-out infinite}
  @keyframes pd{50%{transform:translateY(-12px) rotate(1.2deg)}}
  .pd-hud{font:500 .95rem/1.7 ui-monospace,Menlo,monospace;background:#16241a;color:#a9d18e;border-radius:16px;padding:14px 18px;margin-top:14px;width:min(440px,100%);box-sizing:border-box}
  .pd-hud b{color:#e0b97e;font-weight:600}.pd-hud i{display:block;height:10px;margin-top:8px;border-radius:2px;background:repeating-linear-gradient(90deg,#a9d18e 0 14px,transparent 14px 18px)}
  section.pd-sec{text-align:center;background:var(--mist)}
  .pd-fila{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:18px 0 28px}
  .pd-fila img{width:min(220px,44vw);height:auto;transition:transform .3s}.pd-fila img:nth-child(odd){rotate:-4deg}.pd-fila img:nth-child(even){rotate:4deg}.pd-fila img:hover{transform:scale(1.07)}
  .pd-sec blockquote{margin:0 auto;max-width:26em;font-size:1.35rem;font-style:italic}.pd-sec cite{display:block;font-size:.95rem;color:var(--soft);margin-top:6px}

  /* modo oscuro ciberseguridad */
  [data-color=sage],body.night{--ink:#dfeadb;--dark:120 160 110;--fg:#e6efe2;--soft:#9fb59a;--bg:#08100b;--mist:#0c1710;--line:#2b4330;--accent:#c9a574;--btn:#a9d18e;--btnfg:#0b140d;--h1:#12301d;--h2:#2a1f12;--h3:#0f2417;--ev:#6b4a2b}
  body.night [data-night],body.night #proj{display:none}
  body.night footer{background-color:#08100b;color:#9fb59a}body.night footer a{color:#e6efe2}
  body.night section,body.night footer{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240' fill='none' stroke='%23a9d18e' stroke-opacity='.13'%3E%3Cpath d='M0 40h70l20 20h60M150 60v50l25 25h65M30 240v-60l30-30h50M110 150v40h40l20 20v30M200 0v30l-20 20'/%3E%3Cg fill='%23a9d18e' fill-opacity='.22' stroke='none'%3E%3Ccircle cx='150' cy='60' r='3'/%3E%3Ccircle cx='110' cy='150' r='3'/%3E%3Ccircle cx='180' cy='50' r='3'/%3E%3Ccircle cx='70' cy='40' r='3'/%3E%3C/g%3E%3C/svg%3E"),radial-gradient(60vw 40vw at 85% 10%,#14331f,transparent 70%),radial-gradient(50vw 36vw at 0 90%,#2a1f12,transparent 70%)}
  .pd-lluvia{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;opacity:.13;mix-blend-mode:screen}
  /* hoja de papel */
  .paper,.night .paper,.sheet,.night .sheet{--ink:#3a2b1a;color:#3a2b1a;background-color:#efe4c8;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .1 0 0 0 .22 0'/%3E%3C/filter%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.012' numOctaves='5' stitchTiles='stitch'/%3E%3CfeDiffuseLighting surfaceScale='3' lighting-color='white'%3E%3CfeDistantLight azimuth='45' elevation='55'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='600' height='600' filter='url(%23a)' opacity='.35'/%3E%3Crect width='600' height='600' filter='url(%23g)'/%3E%3C/svg%3E"),radial-gradient(120% 100% at 50% 40%,transparent 55%,rgb(130 90 35/.35));background-blend-mode:multiply;border-radius:4px 7px 3px 6px}
  .paper{box-shadow:inset 0 0 40px rgb(120 80 30/.25),0 2px 3px #0008,0 26px 50px #0009!important}
  .paper label,.paper textarea,.paper input{color:#3a2b1a!important;font-family:"Caveat",cursive;font-size:1.45rem}
  .paper textarea{background:repeating-linear-gradient(transparent 0 35px,rgb(90 60 30/.28) 35px 36px) local!important}
  .paper input{border-bottom-color:rgb(90 60 30/.45)!important}.paper ::placeholder{color:#3a2b1a}
  /* vaquita con Mercado Pago */
  .pd-mp{width:min(190px,100%);background:#fff;border-radius:22px;padding:26px 18px;display:grid;place-items:center;justify-self:center}.pd-mp img{width:100%;height:auto}
  .pd-pagar{background:#009ee3!important;color:#fff!important;margin:6px 0 14px}
  /* título en letras plateadas 3D, como el logo de IT’S MY DAY */
  .hero h1 .nm,.hero h1 .age{font-family:"Bagel Fat One",var(--title);font-weight:400;letter-spacing:0;color:transparent;background:linear-gradient(176deg,#fff 8%,#c9ced6 30%,#6f7682 48%,#f7f9fc 56%,#aab1bc 72%,#5c636e 86%,#e9edf2);-webkit-background-clip:text;background-clip:text;text-shadow:none;padding:.04em .08em .1em;
    filter:drop-shadow(0 1px 0 #aeb4bd) drop-shadow(0 1px 0 #8d949f) drop-shadow(0 2px 0 #737a85) drop-shadow(0 2px 0 #565d67) drop-shadow(0 2px 0 #3a404a) drop-shadow(0 12px 14px rgb(0 0 0/.6))}
  .hero h1 .age{rotate:-5deg;line-height:1.1;vertical-align:baseline}
  /* Panda en 3D */
  .pd-3d{width:min(760px,100%);margin:0 auto}.night .pd-ops [aria-pressed=true]{background:#a9d18e;color:#0b140d}.pd-3d canvas{display:block;width:100%;height:clamp(380px,62svh,560px);touch-action:pan-y;cursor:grab}
  .pd-3d p{min-height:1.6em;color:var(--soft);margin:6px 0 16px}.pd-ops{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
  @media(prefers-reduced-motion:reduce){.pd-gatos{animation:none}.pd-lluvia{display:none}}`;
  const MP = "https://http2.mlstatic.com/frontend-assets/mp-web-navigation/ui-navigation/6.7.45/mercadopago/logo__large@2x.png";
  function lluvia() {
    const c = document.createElement("canvas"), x = c.getContext("2d"); c.className = "pd-lluvia"; c.setAttribute("aria-hidden", "true"); document.body.append(c);
    let y = []; const medir = () => { c.width = innerWidth; c.height = innerHeight; y = Array.from({ length: Math.ceil(c.width / 18) }, () => Math.random() * c.height); }; medir(); addEventListener("resize", medir);
    setInterval(() => { x.fillStyle = "rgb(0 0 0/.09)"; x.fillRect(0, 0, c.width, c.height); x.fillStyle = "#8fdc7a"; x.font = "15px ui-monospace,monospace"; y.forEach((v, i) => { x.fillText("01{}<>$#/\\"[Math.random() * 10 | 0], i * 18, v); y[i] = v > c.height && Math.random() > .97 ? 0 : v + 18; }); }, 90);
  }
  function vaquita() {
    const v = document.querySelector("#vaquita"); if (!v) return;
    const cerdo = v.querySelector(".cerdo"); if (cerdo) cerdo.outerHTML = `<div class="pd-mp"><img src="${MP}" alt="Mercado Pago"></div>`;
    const al = v.querySelector(".alias"); if (!al || v.querySelector(".pd-pagar")) return;
    al.insertAdjacentHTML("afterend", `<a class="btn pd-pagar" href="https://www.mercadopago.com.ar/" target="_blank" rel="noopener">Copiar alias y abrir Mercado Pago</a>`);
    v.querySelector(".pd-pagar").addEventListener("click", () => navigator.clipboard?.writeText(al.querySelector("b").textContent).catch(() => {}));
  }
  const ESCENAS = [["codigo", "Programar", "Modo hacker: rompiendo nada, aprendiendo todo."], ["leer", "Leer", "Filosofía y un poco de Dostoyevski."], ["foto", "Sacar fotos", "¡Quietos! Esa luz está perfecta."], ["jugar", "Jugar", "Una partida más y listo."], ["pucho", "Un pucho", "Pausa para pensar en el sentido de la vida."]];
  function escenas3d(tras) {
    const lista = ESCENAS.filter((e) => tema.panda || e[0] !== "pucho");
    tras.insertAdjacentHTML("afterend", `<section class="pd-sec pd-dia"><h2>Un día de ${tema.nombre}</h2><div class="pd-3d"><p aria-live="polite">${lista[0][2]}</p><div class="pd-ops">${lista.map(([k, n], i) => `<button type="button" class="btn ${i ? "line" : ""} sm" data-e="${k}" aria-pressed="${!i}">${n}</button>`).join("")}</div></div></section>`);
    const sec = document.querySelector(".pd-dia"), box = sec.querySelector(".pd-3d"), nota = box.querySelector("p");
    import(new URL("panda3d.js", BASE)).then((m) => {
      const poner = m.panda3d(box); let tocado = 0, i = 0;
      const ver = (k) => { i = lista.findIndex((e) => e[0] === k); poner(k); nota.textContent = lista[i][2]; box.querySelectorAll("[data-e]").forEach((b) => { b.classList.toggle("line", b.dataset.e !== k); b.setAttribute("aria-pressed", b.dataset.e === k); }); };
      box.addEventListener("click", (e) => { const b = e.target.closest("[data-e]"); if (b) { tocado = Date.now(); ver(b.dataset.e); } });
      setInterval(() => { if (Date.now() - tocado > 15000) ver(lista[(i + 1) % lista.length][0]); }, 6000);
    }).catch((e) => { console.warn("panda3d", e); sec.remove(); });
  }
  let listo = false;
  function decorar() {
    if (listo) return; listo = true;
    document.head.insertAdjacentHTML("beforeend", `<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Bagel+Fat+One&display=swap" rel="stylesheet"><style>${CSS}</style>`);
    lluvia();
    const pon = () => {
      document.body.classList.add("night"); document.body.classList.toggle("pd-panda", tema.panda); vaquita();
      const art = document.querySelector(".hero .art"), copy = document.querySelector(".hero .copy"), main = document.querySelector("main"), hero = document.querySelector(".hero");
      if (tema.panda && art && !art.querySelector(".pd-gatos")) art.insertAdjacentHTML("beforeend", `<img class="pd-gatos" src="${D}juntos.png?2" alt="Los gatos Salem y Lili abrazados">`);
      if (copy && !copy.querySelector(".pd-hud")) copy.insertAdjacentHTML("beforeend", `<div class="pd-hud">$ sudo level_up --jugador ${tema.nombre.toLowerCase()}<br>[ok] acceso concedido<br><b>NIVEL ${tema.edad || "nuevo"} desbloqueado</b><i></i></div>`);
      if (tema.panda && main && hero && !main.querySelector(".pd-sec")) hero.insertAdjacentHTML("afterend", `<section class="pd-sec"><h2>Player 2 y Player 3</h2><div class="pd-fila">${[1, 2, 3, 4].map((n) => `<img src="${D}gato${n}.png?2" alt="${n === 4 ? "Salem" : "Lili"}" loading="lazy">`).join("")}</div><blockquote>“La belleza salvará al mundo.”<cite>Dostoyevski, El idiota</cite></blockquote></section>`);
      const sec = document.querySelector(".pd-sec") || hero; if (sec && !document.querySelector(".pd-dia")) escenas3d(sec);
    };
    new MutationObserver(pon).observe(document.getElementById("app"), { childList: true, subtree: true }); pon();
  }
})();
