/* Diseños a medida de una fiesta puntual, por código de pedido. Envuelve FD.armar (fiesta-datos.js). */
(() => {
  const M = "https://http2.mlstatic.com/D_NQ_NP_", D = "assets/especial/panda/";
  const ml = (x) => M + x + "-O.webp";
  // tarjeta dibujada para los regalos sin producto (planes, comida)
  const card = (e, t) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="#24382a"/><circle cx="400" cy="340" r="220" fill="#efe6d2"/><text x="400" y="420" font-size="230" text-anchor="middle">${e}</text><text x="400" y="680" font-size="54" font-family="monospace" fill="#c9a574" text-anchor="middle">&gt; ${t}</text></svg>`);
  const PANDA = {
    fotos: [ml("991959-MLA117989265910_102026"), ml("827415-MLA102159781499_122025"), ml("952192-MLA96094072599_102025"), ml("691970-MLU78001936278_082024"), ml("687766-MLA43622513770_092020"), ml("903073-MLA113160247047_062026"), ml("654092-MLA100129444785_122025"), ml("656150-MLA115735725349_082026"), ml("923907-MLA106671559069_022026"), card("🧉", "yuyo.mate"), card("🍫", "dulce.exe"), ml("693338-MLA79976302126_102024"), ml("695575-MLU32034169194_092019"), card("🏊", "pile_o_rio"), card("🎮", "co-op"), card("🎬", "cine"), card("🍺", "ipa"), card("🍕", "pizza_o_burger"), ml("780108-MLA120039644186_112026")],
    nombres: { r1: "Teclado para PC (opción 1)" },
    extra: { id: "r1b", photo: ml("966378-MLA99535870652_122025"), es: "Teclado para PC (opción 2)", en: "PC keyboard (option 2)", link: "https://meli.la/1o2BNaT", q: null },
  };
  const ESP = { da9beb78: PANDA };
  const armar = FD.armar;
  FD.armar = (o) => {
    const E = armar(o), P = ESP[o.code]; if (!P) return E;
    E.babies.uno.color = "sage"; E.mark = "Panda_30"; E.especial = "panda";
    E.gifts.forEach((g) => { const i = +g.id.slice(1); if (P.fotos[i]) g.photo = P.fotos[i]; if (P.nombres[g.id]) g.es = g.en = P.nombres[g.id]; });
    const k = E.gifts.findIndex((g) => g.id === "r1"); if (k >= 0) E.gifts.splice(k + 1, 0, { ...P.extra });
    Object.assign(E.text.es, { intro: "Salem y Lili avisan: Panda sube de nivel. Quizás no haya fiesta, pero los 30 se festejan igual. Dejale una carta, una canción o sumate a la vaquita.", giftsIntro: "El inventario de Panda. Reservá acá para que no se repita." });
    decorar(); return E;
  };

  const CSS = `
  [data-color=sage]{--ink:#1f2a1e;--dark:36 56 42;--soft:#5d5a48;--mist:#f1ead9;--line:#d8cdb2;--accent:#6b4a2b;--h1:#cbd9b5;--h2:#dcc3a0;--h3:#f7f0df}
  .hero .art .stage{position:absolute;inset:0;opacity:0;pointer-events:none}.hero .art .tap{display:none}
  .hero .art{position:relative;display:grid;place-items:center;align-content:center;min-height:min(560px,100vw)}
  .pd-gatos{width:min(520px,92%);height:auto;filter:drop-shadow(0 24px 30px rgb(36 56 42/.35));animation:pd 5s ease-in-out infinite}
  @keyframes pd{50%{transform:translateY(-12px) rotate(1.2deg)}}
  .pd-hud{font:500 .95rem/1.7 ui-monospace,Menlo,monospace;background:#16241a;color:#a9d18e;border-radius:16px;padding:14px 18px;margin-top:14px;width:min(440px,100%);box-sizing:border-box}
  .pd-hud b{color:#e0b97e;font-weight:600}.pd-hud i{display:block;height:10px;margin-top:8px;border-radius:2px;background:repeating-linear-gradient(90deg,#a9d18e 0 14px,transparent 14px 18px)}
  section.pd-sec{text-align:center;background:var(--mist)}
  .pd-fila{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:18px 0 28px}
  .pd-fila img{width:min(220px,44vw);height:auto;transition:transform .3s}.pd-fila img:nth-child(odd){rotate:-4deg}.pd-fila img:nth-child(even){rotate:4deg}.pd-fila img:hover{transform:scale(1.07)}
  .pd-sec blockquote{margin:0 auto;max-width:26em;font-size:1.35rem;font-style:italic}.pd-sec cite{display:block;font-size:.95rem;color:var(--soft);margin-top:6px}
  @media(prefers-reduced-motion:reduce){.pd-gatos{animation:none}}`;
  let listo = false;
  function decorar() {
    if (listo) return; listo = true;
    document.head.insertAdjacentHTML("beforeend", `<style>${CSS}</style>`);
    const pon = () => {
      const art = document.querySelector(".hero .art"), copy = document.querySelector(".hero .copy"), main = document.querySelector("main"), hero = document.querySelector(".hero");
      if (art && !art.querySelector(".pd-gatos")) art.insertAdjacentHTML("beforeend", `<img class="pd-gatos" src="${D}juntos.png" alt="Los gatos Salem y Lili abrazados">`);
      if (copy && !copy.querySelector(".pd-hud")) copy.insertAdjacentHTML("beforeend", `<div class="pd-hud">$ sudo level_up --jugador panda<br>[ok] acceso concedido<br><b>NIVEL 30 desbloqueado</b><i></i></div>`);
      if (main && hero && !main.querySelector(".pd-sec")) hero.insertAdjacentHTML("afterend", `<section class="pd-sec"><h2>Player 2 y Player 3</h2><div class="pd-fila">${[1, 2, 3, 4].map((n) => `<img src="${D}gato${n}.png" alt="${n === 4 ? "Salem" : "Lili"}" loading="lazy">`).join("")}</div><blockquote>“La belleza salvará al mundo.”<cite>Dostoyevski, El idiota</cite></blockquote></section>`);
    };
    new MutationObserver(pon).observe(document.getElementById("app"), { childList: true, subtree: true }); pon();
  }
})();
