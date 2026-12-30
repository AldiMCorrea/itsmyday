/* Precios de "A medida" por país, qué incluye cada plan y cómo se paga la seña. ES EL ÚNICO LUGAR DONDE SE CAMBIAN.
   Lo usan la portada (site.js), el formulario (pedido.js) y Disco (disco.js).
   pago: { n: nombre, url: link público } · null = todavía no hay medio cargado: se avisa que el link de pago llega por mail. */
window.PRECIOS = (() => {
  const PAISES = [
    { id: "ar", es: "Argentina", en: "Argentina", pesos: 1, personal: 35000, extras: 79000, cero: 249000, pago: { n: "Mercado Pago", url: "https://mpago.la/2dW8DKR" } },
    { id: "us", es: "Estados Unidos", en: "United States", personal: 39, extras: 99, cero: 290, pago: null },
    { id: "eu", es: "Europa", en: "Europe", personal: 39, extras: 99, cero: 290, pago: null },
    { id: "ot", es: "Otro país", en: "Another country", personal: 39, extras: 99, cero: 290, pago: null },
  ];
  // l = lo que incluye: [título, detalle]
  const PLANES = [
    { id: "personal",
      es: { n: "Personalizada", d: "Uno de nuestros diseños, con tus colores, tus fotos y tus palabras.", b: "Personalizar la mía", l: [
        ["Todo lo de la página gratis", "Confirmaciones, regalos, juegos, música, fotos y cartas."], ["Tus colores", "Cambiamos la paleta de toda la página: fondos, botones y detalles."], ["Tus fotos", "Hasta 10, en la portada y en una galería."], ["Tus textos", "Escribimos la bienvenida, la historia y el agradecimiento con lo que nos cuentes."], ["Invitación con tu foto", "Una para historias y otra para el feed, con los mismos colores."], ["Una ronda de cambios", "La ves terminada y nos decís qué ajustar."]] },
      en: { n: "Personalized", d: "One of our designs, with your colors, your photos and your words.", b: "Personalize mine", l: [
        ["Everything in the free page", "RSVPs, gifts, games, music, photos and letters."], ["Your colors", "We change the palette of the whole page: backgrounds, buttons and details."], ["Your photos", "Up to 10, on the cover and in a gallery."], ["Your wording", "We write the welcome, the story and the thank-you from what you tell us."], ["Invitation with your photo", "One for stories and one for the feed, in the same colors."], ["One round of changes", "You see it finished and tell us what to adjust."]] } },
    { id: "extras",
      es: { n: "Con extras", d: "La personalizada, con ustedes adentro: personajes, un juego y un video.", b: "Sumar extras", l: [
        ["Todo lo de Personalizada", "Colores, fotos, textos e invitación con tu foto."], ["Personajes parecidos a ustedes", "Hasta 2, con su pelo, su ropa y su estilo."], ["Un juego para tu fiesta", "Trivia, carrera, memotest o uno que inventemos juntos."], ["Invitación en video", "Animada y con música, lista para WhatsApp e historias."], ["Dos rondas de cambios", "Una con el borrador y otra con la página terminada."]] },
      en: { n: "With extras", d: "The personalized page with you inside it: characters, a game and a video.", b: "Add extras", l: [
        ["Everything in Personalized", "Colors, photos, wording and the invitation with your photo."], ["Characters that look like you", "Up to 2, with your hair, clothes and style."], ["A game for your party", "Trivia, a race, a memory game or one we invent together."], ["Video invitation", "Animated, with music, ready for WhatsApp and stories."], ["Two rounds of changes", "One on the draft and one on the finished page."]] } },
    { id: "cero", desde: 1,
      es: { n: "Desde cero", d: "Un diseño que no tiene nadie más, pensado para tu fiesta.", b: "Contar mi idea", l: [
        ["Diseño único", "No usamos plantilla y no se lo vendemos a otra persona."], ["Escenas 3D a tu gusto", "El tema, los objetos y los personajes que imagines."], ["Juegos y funciones a pedido", "Lo definimos juntos en el presupuesto."], ["Invitación exclusiva", "En imagen y en video, con el mismo diseño."], ["Borrador privado", "Lo tocás y lo probás antes de compartirlo."], ["Tres rondas de cambios", "Para que quede como la soñaste."]] },
      en: { n: "From scratch", d: "A design nobody else has, made for your party.", b: "Tell us my idea", l: [
        ["One-of-a-kind design", "No template, and we never sell it to anyone else."], ["3D scenes to your taste", "The theme, objects and characters you imagine."], ["Games and features on request", "We define them together in the quote."], ["Exclusive invitation", "As an image and as a video, in the same design."], ["Private draft", "Tap it and try it before you share it."], ["Three rounds of changes", "So it turns out the way you dreamed it."]] } },
  ];
  const T = { es: { pais: "¿En qué país estás?", desde: "Desde", una: "pago único por fiesta", pres: "te pasamos el presupuesto antes de empezar", sena: (m) => `Empezás con el 50%: ${m}`, sena0: "Empezás con el 50% del presupuesto", resto: "El otro 50% cuando la aprobás, antes de compartirla." },
    en: { pais: "Which country are you in?", desde: "From", una: "one payment per party", pres: "we send you the quote before we start", sena: (m) => `Start with 50%: ${m}`, sena0: "Start with 50% of the quote", resto: "The other 50% when you approve it, before you share it." } };
  const adivina = () => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; if (/Argentina|Buenos_Aires|Cordoba|Rosario|Catamarca|Jujuy|Mendoza/.test(z)) return "ar"; if (/^Europe|Canary|Madeira|Azores/.test(z)) return "eu"; if (/^US\/|New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Anchorage|Honolulu|Boise|Indiana|Kentucky|North_Dakota/.test(z)) return "us"; } catch {} return "ot"; };
  let id = ""; try { id = localStorage.getItem("imd_pais") || ""; } catch {} if (!PAISES.some((p) => p.id === id)) id = adivina();
  const pais = (k = id) => PAISES.find((p) => p.id === k) || PAISES[3], plan = (k) => PLANES.find((p) => p.id === k) || PLANES[0];
  const plata = (n, p = pais()) => p.pesos ? "$" + String(n).replace(/\B(?=(\d{3})+$)/g, ".") : "US$" + (n % 1 ? n.toFixed(2) : n);
  const precio = (k, l = "es", p = pais()) => (plan(k).desde ? T[l].desde + " " : "") + plata(p[k], p), sena = (k, p = pais()) => plata(p[k] / 2, p);
  const selector = (l) => `<div class="paises" role="group" aria-label="${T[l].pais}"><span>${T[l].pais}</span><div>${PAISES.map((p) => `<button type="button" data-pais="${p.id}" aria-pressed="${p.id === id}">${p[l]}</button>`).join("")}</div></div>`;
  const incluye = (k, l) => `<ul class="ft">${plan(k)[l].l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ul>`;
  const comoPaga = (k, l) => `<p class="sena"><b>${plan(k).desde ? T[l].sena0 : T[l].sena(sena(k))}</b>${T[l].resto}</p>`;
  document.addEventListener("click", (e) => { const b = e.target.closest?.("[data-pais]"); if (!b) return; id = b.dataset.pais; try { localStorage.setItem("imd_pais", id); } catch {} const caja = b.closest("[data-pp]")?.dataset.pp; dispatchEvent(new CustomEvent("pais", { detail: { id, caja } })); });
  return { PAISES, PLANES, T, pais, plan, plata, precio, sena, selector, incluye, comoPaga };
})();
