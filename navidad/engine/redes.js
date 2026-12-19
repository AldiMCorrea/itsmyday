/* IT'S MY DAY · "Seguinos en nuestras redes" con logos. window.Redes(lang, big) → HTML */
(() => {
  const IG = '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="igg" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".05" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285AEB"/></radialGradient></defs><rect width="24" height="24" rx="6.5" fill="url(#igg)"/><rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.4" cy="7.6" r="1.05" fill="#fff"/></svg>';
  const TT = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6.5" fill="#111"/><g transform="translate(5.2 4.2) scale(.62)"><path d="M16.6 0h-4.1v15.2a3.6 3.6 0 1 1-3.6-3.6c.35 0 .7.05 1 .14V7.6a7.7 7.7 0 1 0 6.7 7.6V7.4a9.6 9.6 0 0 0 5.6 1.8V5.1A5.6 5.6 0 0 1 16.6 0z" fill="#25F4EE" transform="translate(-.9 -.7)"/><path d="M16.6 0h-4.1v15.2a3.6 3.6 0 1 1-3.6-3.6c.35 0 .7.05 1 .14V7.6a7.7 7.7 0 1 0 6.7 7.6V7.4a9.6 9.6 0 0 0 5.6 1.8V5.1A5.6 5.6 0 0 1 16.6 0z" fill="#FE2C55" transform="translate(.9 .7)"/><path d="M16.6 0h-4.1v15.2a3.6 3.6 0 1 1-3.6-3.6c.35 0 .7.05 1 .14V7.6a7.7 7.7 0 1 0 6.7 7.6V7.4a9.6 9.6 0 0 0 5.6 1.8V5.1A5.6 5.6 0 0 1 16.6 0z" fill="#fff"/></g></svg>';
  const T = {
    es: { t: "Seguinos en nuestras <i>redes</i>", p: "Somos una empresa nueva y cada seguidor nos ayuda un montón a crecer 💛 Si te gustó la página, seguinos y compartila.", ig: "Seguir en Instagram", tt: "Seguir en TikTok", help: "¿Necesitás ayuda? Escribinos a", by: "Creado por" },
    en: { t: "Follow us on <i>social</i>", p: "We're a brand-new company and every follow helps us grow 💛 If you liked this page, follow us and share it.", ig: "Follow on Instagram", tt: "Follow on TikTok", help: "Need help? Email us at", by: "Made by" },
  };
  window.Credito = (lang = "es") => `${(T[lang] || T.es).by} <a class="auralix" target="_blank" rel="noopener" href="https://www.instagram.com/auralix.studio/">Auralix Studio</a>`;
  window.Redes = (lang = "es", big = true) => { const x = T[lang] || T.es;
    const links = `<div class="redes-links"><a class="red ig" target="_blank" rel="noopener" href="https://www.instagram.com/itsmyday.app/">${IG}<span><b>@itsmyday.app</b><small>${x.ig}</small></span></a>
      <a class="red tt" target="_blank" rel="noopener" href="https://www.tiktok.com/@itsmyday.app">${TT}<span><b>@itsmyday.app</b><small>${x.tt}</small></span></a></div>
      <p class="soporte">✉️ ${x.help} <a href="mailto:itsmypartydotapp@gmail.com?subject=Ayuda%20IT%E2%80%99S%20MY%20DAY">itsmypartydotapp@gmail.com</a></p>
      <p class="credito">${x.by} <a target="_blank" rel="noopener" href="https://www.instagram.com/auralix.studio/">${IG}<b>Auralix Studio</b> <span>@auralix.studio</span></a></p>`;
    return big ? `<section class="redes"><div class="reveal"><h2>${x.t}</h2><p class="lead">${x.p}</p>${links}</div></section>` : `<div class="redes mini"><p>${x.p}</p>${links}</div>`; };
})();
