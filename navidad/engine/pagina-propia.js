/* Páginas con nombre propio (itsmyday.app/navidadFamiliaCorrea): fija el código de la fiesta en la URL
   y hace que los links del menú (#regalos, #canasta…) se queden en esta página aunque haya <base href="/navidad/">. */
(() => {
  const code = document.currentScript.dataset.code, q = new URLSearchParams(location.search);
  if (!q.has("e")) { q.set("e", code); history.replaceState(null, "", location.pathname + "?" + q + location.hash); }
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute("href"), el = id.length > 1 && document.querySelector(id); e.preventDefault();
    if (el) { el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); history.replaceState(null, "", location.pathname + location.search + id); }
  }, true);
})();
