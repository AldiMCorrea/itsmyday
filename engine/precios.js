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
  // w = por qué cuesta eso
  const PLANES = [
    { id: "personal",
      es: { n: "Personalizada", d: "La adaptamos a mano para tu fiesta.", b: "Personalizar la mía", w: "Diseñamos, retocamos y escribimos para vos sobre una base que ya existe.", l: [
        ["Todo lo de la página gratis", "Confirmaciones, regalos, juegos, música, fotos y cartas."], ["Tu paleta de colores", "Hasta 5 colores sacados de tu invitación, tu vestido o tu decoración, en toda la página."], ["10 fotos retocadas", "Recorte, luz y tono parejo, para la portada y la galería."], ["Textos escritos por nosotros", "Bienvenida, historia, código de vestimenta y agradecimiento."], ["Invitación con tu foto", "En dos formatos: historia y publicación."], ["Una ronda de cambios", "La ves terminada y nos decís qué ajustar."]] },
      en: { n: "Personalized", d: "We adapt it by hand for your party.", b: "Personalize mine", w: "We design, retouch and write for you on a base that already exists.", l: [
        ["Everything in the free page", "RSVPs, gifts, games, music, photos and letters."], ["Your color palette", "Up to 5 colors taken from your invitation, dress or decor, across the whole page."], ["10 retouched photos", "Cropping, light and even tone, for the cover and the gallery."], ["Wording written by us", "Welcome, story, dress code and thank-you."], ["Invitation with your photo", "In two formats: story and post."], ["One round of changes", "You see it finished and tell us what to adjust."]] } },
    { id: "extras",
      es: { n: "Con extras", d: "Creamos piezas nuevas con ustedes de protagonistas.", b: "Sumar extras", w: "Modelamos los personajes, programamos el juego y animamos el video solo para tu fiesta.", l: [
        ["Todo lo de Personalizada", "Colores, fotos, textos e invitación con tu foto."], ["2 personajes 3D de ustedes", "Hechos a partir de sus fotos: pelo, ropa y accesorios."], ["Un juego con su historia", "10 preguntas o desafíos propios y tabla de puntajes."], ["Invitación en video", "De 20 a 30 segundos, con sus personajes y música."], ["Dos rondas de cambios", "Una con el borrador y otra con la página terminada."]] },
      en: { n: "With extras", d: "We create new pieces with you as the stars.", b: "Add extras", w: "We model the characters, code the game and animate the video just for your party.", l: [
        ["Everything in Personalized", "Colors, photos, wording and the invitation with your photo."], ["2 3D characters of you", "Made from your photos: hair, clothes and accessories."], ["A game with your story", "10 questions or challenges of your own and a scoreboard."], ["Video invitation", "20 to 30 seconds, with your characters and music."], ["Two rounds of changes", "One on the draft and one on the finished page."]] } },
    { id: "cero", desde: 1,
      es: { n: "Desde cero", d: "Un diseño que es solo tuyo.", b: "Contar mi idea", w: "No reutilizamos ningún diseño. El precio sube según las escenas, los personajes y las funciones que pidas.", l: [
        ["Charla y propuesta visual", "La aprobás antes de que empecemos a construir."], ["Un mundo 3D propio", "Escenario, objetos y hasta 4 personajes."], ["Hasta 2 funciones a pedido", "Un juego, un plano de mesas o lo que necesite tu fiesta."], ["Invitación y video", "Con el mismo diseño de la página."], ["Borrador privado", "Lo tocás y lo probás antes de compartirlo."], ["Tres rondas de cambios", "Durante el armado y con la página terminada."]] },
      en: { n: "From scratch", d: "A design that is only yours.", b: "Tell us my idea", w: "We don’t reuse any design. The price goes up with the scenes, characters and features you ask for.", l: [
        ["Call and visual proposal", "You approve it before we start building."], ["A 3D world of your own", "Setting, objects and up to 4 characters."], ["Up to 2 features on request", "A game, a seating map or whatever your party needs."], ["Invitation and video", "In the same design as the page."], ["Private draft", "Tap it and try it before you share it."], ["Three rounds of changes", "While we build it and once it’s finished."]] } },
  ];
  // tabla para comparar: [fila, gratis, personalizada, con extras, desde cero] · "" = no incluye
  const TABLA = {
    es: { t: "Compará los planes", g: "Gratis", no: "No incluye", f: [
      ["Diseño", "Plantilla", "Plantilla adaptada a mano", "Plantilla adaptada a mano", "Único, solo tuyo"], ["Colores", "Los de la plantilla", "Hasta 5 tuyos", "Hasta 5 tuyos", "Paleta propia"], ["Fotos retocadas", "", "10", "10", "Según presupuesto"], ["Textos", "Con los datos que cargás", "Escritos por nosotros", "Escritos por nosotros", "Según presupuesto"],
      ["Personajes de ustedes", "", "", "2 en 3D", "Hasta 4 en 3D"], ["Juegos", "Los de la plantilla", "Los de la plantilla", "Uno propio, con puntajes", "A pedido"], ["Invitación", "Con tus datos", "Con tu foto", "Con tu foto y en video", "Propia y en video"], ["Rondas de cambios", "", "1", "2", "3"], ["Entrega", "30 minutos", "7 a 10 días", "7 a 10 días", "7 a 10 días"]] },
    en: { t: "Compare the plans", g: "Free", no: "Not included", f: [
      ["Design", "Template", "Template adapted by hand", "Template adapted by hand", "Unique, only yours"], ["Colors", "The template’s", "Up to 5 of yours", "Up to 5 of yours", "Your own palette"], ["Retouched photos", "", "10", "10", "As quoted"], ["Wording", "With the details you enter", "Written by us", "Written by us", "As quoted"],
      ["Characters of you", "", "", "2 in 3D", "Up to 4 in 3D"], ["Games", "The template’s", "The template’s", "Your own, with scores", "On request"], ["Invitation", "With your details", "With your photo", "With your photo and on video", "Your own and on video"], ["Rounds of changes", "", "1", "2", "3"], ["Delivery", "30 minutes", "7 to 10 days", "7 to 10 days", "7 to 10 days"]] } };
  const T = { es: { pq: "Por qué cuesta eso", precio: "Precio", pais: "¿En qué país estás?", desde: "Desde", una: "pago único por fiesta", pres: "te pasamos el presupuesto antes de empezar", sena: (m) => `Empezás con el 50%: ${m}`, sena0: "Empezás con el 50% del presupuesto", resto: "El otro 50% cuando la aprobás, antes de compartirla." },
    en: { pq: "What you’re paying for", precio: "Price", pais: "Which country are you in?", desde: "From", una: "one payment per party", pres: "we send you the quote before we start", sena: (m) => `Start with 50%: ${m}`, sena0: "Start with 50% of the quote", resto: "The other 50% when you approve it, before you share it." } };
  const adivina = () => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; if (/Argentina|Buenos_Aires|Cordoba|Rosario|Catamarca|Jujuy|Mendoza/.test(z)) return "ar"; if (/^Europe|Canary|Madeira|Azores/.test(z)) return "eu"; if (/^US\/|New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Anchorage|Honolulu|Boise|Indiana|Kentucky|North_Dakota/.test(z)) return "us"; } catch {} return "ot"; };
  let id = ""; try { id = localStorage.getItem("imd_pais") || ""; } catch {} if (!PAISES.some((p) => p.id === id)) id = adivina();
  const pais = (k = id) => PAISES.find((p) => p.id === k) || PAISES[3], plan = (k) => PLANES.find((p) => p.id === k) || PLANES[0];
  const plata = (n, p = pais()) => p.pesos ? "$" + String(n).replace(/\B(?=(\d{3})+$)/g, ".") : "US$" + (n % 1 ? n.toFixed(2) : n);
  const precio = (k, l = "es", p = pais()) => (plan(k).desde ? T[l].desde + " " : "") + plata(p[k], p), sena = (k, p = pais()) => plata(p[k] / 2, p);
  const selector = (l) => `<div class="paises" role="group" aria-label="${T[l].pais}"><span>${T[l].pais}</span><div>${PAISES.map((p) => `<button type="button" data-pais="${p.id}" aria-pressed="${p.id === id}">${p[l]}</button>`).join("")}</div></div>`;
  const incluye = (k, l) => `<ul class="ft">${plan(k)[l].l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ul>`;
  const porque = (k, l) => `<p class="pq"><b>${T[l].pq}</b>${plan(k)[l].w}</p>`;
  const tabla = (l) => { const x = TABLA[l], cab = [x.g, ...PLANES.map((p) => p[l].n)], fila = ([f, ...c]) => `<tr><th scope="row">${f}</th>${c.map((v, i) => `<td data-l="${cab[i]}"${v ? "" : ' class="nada"'}>${v || `<span aria-hidden="true">–</span><span class="oculto">${x.no}</span>`}</td>`).join("")}</tr>`;
    return `<h3 class="cmpT" id="comparar">${x.t}</h3><table class="cmp" aria-labelledby="comparar"><thead><tr><td></td>${cab.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${[[T[l].precio, x.g, ...PLANES.map((p) => precio(p.id, l))], ...x.f].map(fila).join("")}</tbody></table>`; };
  const comoPaga = (k, l) => `<p class="sena"><b>${plan(k).desde ? T[l].sena0 : T[l].sena(sena(k))}</b>${T[l].resto}</p>`;
  document.addEventListener("click", (e) => { const b = e.target.closest?.("[data-pais]"); if (!b) return; id = b.dataset.pais; try { localStorage.setItem("imd_pais", id); } catch {} const caja = b.closest("[data-pp]")?.dataset.pp; dispatchEvent(new CustomEvent("pais", { detail: { id, caja } })); });
  return { PAISES, PLANES, T, pais, plan, plata, precio, sena, selector, incluye, porque, tabla, comoPaga };
})();
