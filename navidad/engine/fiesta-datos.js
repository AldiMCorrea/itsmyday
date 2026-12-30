/* De las respuestas del formulario (pedido.js) a los datos de la página de la fiesta. Lo usan itsmyday.app/f/ y el panel.
   FD.armar(pedido) → EVENT para engine/app.js (kind "auto") · FD.regalos(pedido) → lista de regalos.
   Todo lo que escribe el anfitrión pasa por limpia(): el motor arma HTML con estos textos. */
window.FD = (() => {
  const limpia = (v) => typeof v === "string" ? v.replace(/[<>"'`]/g, (c) => ({ "<": "‹", ">": "›", '"': "”", "'": "’", "`": "’" })[c]).replace(/&(?=[\w#])/g, "& ").replace(/[{}]/g, "")
    : Array.isArray(v) ? v.map(limpia) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k.replace(/[^\wáéíóúñü ¿?]/gi, ""), limpia(x)])) : v;
  const lineas = (t) => String(t || "").split(/\n+/).map((l) => l.replace(/^\s*[-•*]\s*/, "").trim()).filter(Boolean);
  const link = (u) => { try { const x = new URL(String(u).trim()); return /^https?:$/.test(x.protocol) && x.hostname.includes(".") ? x.href.replace(/'/g, "%27") : ""; } catch { return ""; } };
  const mayus = (s) => s.charAt(0).toUpperCase() + s.slice(1), y = (l) => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " y " + l.at(-1);

  /* ---------- regalos ---------- */
  // foto según lo que escribieron; si nada coincide, un paquete
  const FOTOS = [[/cochecito|stroller/, "stroller.jpg"], [/cuna|crib/, "crib.jpg"], [/manta|blanket/, "blanket.jpg"], [/oso|peluche|teddy|plush/, "bear.jpg"], [/libro|cuento|book/, "k-stories.jpg"], [/body|bodies|ropita/, "outfit.jpg"], [/perfume|fragancia/, "a-perfume.jpg"], [/planta|plant/, "a-planta.jpg"], [/zapatilla|sneaker/, "a-zapas.jpg"], [/remera|t-?shirt/, "a-remera.jpg"], [/gorra|\bcap\b/, "a-gorra.jpg"], [/cartera|bolso|\bbag\b/, "a-cartera.jpg"], [/mochila|backpack/, "k-backpack.jpg"], [/chocolate|bombon/, "a-choco.jpg"], [/whisky|whiskey/, "a-whisky.jpg"], [/guitarra|guitar/, "a-guitarra.jpg"], [/skin|crema/, "a-skincare.jpg"], [/juego de mesa|monopoly|board game/, "a-monopoly.jpg"], [/yoga/, "a-yoga.jpg"], [/p[aá]del/, "a-padel.jpg"], [/camara|cámara|camera/, "camera.jpg"], [/valija|suitcase/, "w-suitcase.jpg"], [/copa|glasses/, "w-glasses.jpg"], [/plato|vajilla|plates/, "w-plates.jpg"], [/sabana|sábana|bedding/, "w-linen.jpg"], [/toalla|towel/, "w-towels.jpg"], [/cafetera|espresso|coffee/, "w-espresso.jpg"], [/olla|oven/, "w-oven.jpg"], [/tocadisco|vinilo|record/, "w-turntable.jpg"], [/patin|patín|skates/, "k-skates.jpg"], [/dinosaur/, "k-longneck.jpg"], [/pelota|ball\b/, "k-soccer.jpg"], [/muñeca|doll/, "k-dollhouse.jpg"], [/lego|ladrillito|brick/, "k-bricks.jpg"], [/tren|train/, "k-train.jpg"], [/acuarela|pintura|paint/, "k-paints.jpg"], [/plastilina|masa|clay/, "k-clay.jpg"], [/ukelele|ukulele/, "k-ukulele.jpg"], [/burbuj|bubble/, "k-bubbles.jpg"]];
  const foto = (l, i) => (FOTOS.find(([re]) => re.test(l.toLowerCase())) || [0, `a-paquete-${i % 8 + 1}.jpg`])[1];
  const tema = (h) => h.tipo !== "cumple-infantil" ? h.tipo : /dino/i.test(h.datos?.["Diseño"] || "") || (/eleg|choose|elijan/i.test(h.datos?.["Diseño"] || "") && /dino|jur[aá]s/i.test(h.det?.gustos || "")) ? "dino" : "sea";
  function regalos(h, items) {
    const txt = String(h.det?.regalos || "").trim();
    const guard = Array.isArray(items) ? items.filter((g) => g && g.id) : [];
    let base;
    if (!txt) base = (window.REGALOS?.[tema(h)] || window.REGALOS?.otra || []).map((g) => ({ ...g }));
    else base = (/\n/.test(txt) ? lineas(txt) : txt.split(/,\s+|;\s*/)).slice(0, 24).map((l, i) => {
      const u = l.match(/https?:\/\/\S+/)?.[0], href = u ? link(u.replace(/[),.;]+$/, "")) : "", t = l.replace(/https?:\/\/\S+/, "").replace(/^\s*[-•*]\s*|^\d+[.)]\s+|[\s:–-]+$/g, "").trim();
      const label = limpia(mayus(t || (href ? new URL(href).hostname.replace(/^(www|articulo|m)\./, "") : ""))).slice(0, 70);
      return label && { id: "r" + i, photo: foto(l, i), en: label, es: label, link: href, q: href ? null : { en: label, es: label, pt: label } };
    }).filter(Boolean);
    for (const g of base) { const s = guard.find((x) => x.id === g.id); if (s && s.link !== undefined) g.link = link(s.link); if (s?.off) g.off = true; }
    return base;
  }

  /* ---------- fecha local → instante ---------- */
  function instante(date, time, tz) {
    const ut = Date.parse(`${date}T${time}:00Z`), f = (t) => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(t)).map((x) => [x.type, x.value])); return Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`); };
    let t = ut - (f(ut) - ut); t = ut - (f(t) - t); return new Date(t).toISOString();
  }
  const zona = (z) => { try { new Intl.DateTimeFormat("en", { timeZone: z }); return z || "America/Argentina/Cordoba"; } catch { return "America/Argentina/Cordoba"; } };

  /* ---------- textos con formato libre ---------- */
  const horarios = (t) => lineas(t).slice(0, 14).map((l) => { const m = l.match(/^(\d{1,2}(?:[:.]\d{2})?\s*(?:hs?\.?|am|pm)?)\s*[-–:,]?\s*(.+)$/i); return m ? { h: m[1].trim().replace(".", ":").replace(/^(\d{1,2})$/, "$1:00"), t: mayus(m[2]) } : { h: "", t: mayus(l) }; });
  const mesas = (t) => lineas(t).slice(0, 60).map((l, i) => { const m = l.match(/^([^:]{1,30}):\s*(.+)$/); return { id: m ? mayus(m[1].trim()) : `Mesa ${i + 1}`, gente: (m ? m[2] : l).split(/,|;| y (?=[^,;]+$)/).map((n) => n.trim()).filter(Boolean) }; });
  const platos = (t) => String(t || "").split(/[,;\n/]+/).map((p) => mayus(p.trim())).filter(Boolean).slice(0, 8);
  const quiz = (t) => lineas(t).slice(0, 15).map((l) => { const i = l.lastIndexOf("?"), q = i > 0 ? l.slice(0, i + 1) : l.split(":")[0], r = (i > 0 ? l.slice(i + 1) : l.slice(q.length + 1)).split(/[,;/|]+/).map((o) => mayus(o.trim().replace(/^[:.\-–\s]+/, ""))).filter(Boolean).slice(0, 4); return r.length > 1 ? { q: mayus(q), r } : null; }).filter(Boolean);
  const velas = (t) => lineas(t).slice(0, 15).map((l) => { const m = l.match(/^([^:]{1,40}):\s*(.+)$/); return m ? [mayus(m[1].trim()), m[2]] : [l, ""]; });

  const COLOR = [[/rosa|pink|fucsia/i, "rose"], [/celeste|azul|blue/i, "blue"], [/lila|violeta|lavanda|lilac|purple/i, "lilac"], [/verde|green|salvia/i, "sage"], [/amarill|dorad|yellow|gold|miel/i, "honey"]];
  const DINOS = {
    sea: [["mermaid", ["Mermaid", "Sings in the bathtub. Refuses to get out."], ["sirena", "Canta en la bañera y no quiere salir.", "una"]], ["turtle", ["Sea Turtle", "Never in a hurry, always on time for cake."], ["tortuga marina", "Nunca se apura, pero llega justo para la torta.", "una"]], ["octopus", ["Octopus", "Eight arms, so eight slices. It’s only fair."], ["pulpo", "Ocho brazos, ocho porciones. Es lo justo."]], ["seahorse", ["Seahorse", "Small, elegant and the best at hide-and-seek."], ["caballito de mar", "Chiquito, elegante y el mejor para las escondidas."]], ["narwhal", ["Narwhal", "The unicorn of the sea. Please keep away from the balloons."], ["narval", "El unicornio del mar. Mejor lejos de los globos."]], ["crab", ["Crab", "Walks sideways, dances even better."], ["cangrejo", "Camina de costado y baila todavía mejor."]]],
    dino: [["rex", ["T. rex", "Big roar, short arms. Will need help with the piñata."], ["T. rex", "Ruge fuerte y tiene brazos cortos. Va a necesitar ayuda con la piñata."]], ["trike", ["Triceratops", "Three horns and excellent manners. First in line for cake."], ["Triceratops", "Tres cuernos y muy buenos modales. Primero en la fila de la torta."]], ["stego", ["Stegosaurus", "A back full of plates, so please bring snacks."], ["Stegosaurus", "Tiene la espalda llena de placas y la panza llena de torta."]], ["bronto", ["Brontosaurus", "Can reach every balloon stuck on the ceiling."], ["Brontosaurus", "Alcanza todos los globos que se escapan al techo."]], ["ankylo", ["Ankylosaurus", "Built like a tank. Undefeated at musical chairs."], ["Ankylosaurus", "Fuerte como un tanque. Nadie le gana al juego de la silla."]], ["ptero", ["Pterodactyl", "Technically not a dinosaur. We won’t tell anyone."], ["Pterodáctilo", "Técnicamente no es un dinosaurio. No le vamos a contar a nadie."]]],
  };

  function armar(o) {
    const crudo = o.host, h = limpia(crudo), d = h.det || {}, tp = h.tipo, tm = tema(crudo), nene = tp === "cumple-infantil", boda = tp === "casamiento", bebe = tp === "baby-shower";
    const fn = new Set(h.fn || []), tz = zona(crudo.tz), hora = /^\d{2}:\d{2}$/.test(h.time || "") ? h.time : "", start = instante(h.date, hora || "12:00", tz), end = new Date(Date.parse(start) + 4 * 36e5).toISOString();
    const padres = d.padres || h.first, n = boda ? [d.uno, d.dos] : null, conBebe = !!d.bebe, nombre = boda ? `${d.uno} y ${d.dos}` : bebe ? d.bebe || padres : d.quien || h.first, nomEn = boda ? `${d.uno} & ${d.dos}` : nombre;
    const edad = +d.edad > 0 && +d.edad < 121 ? +d.edad : 0, que = d.que || "Nuestra fiesta", anf = boda ? nombre : bebe ? padres : h.first;
    const lugar = [h.venue, h.address].filter(Boolean).join(", "), gen = COLOR.find(([re]) => re.test(d.gustos || ""))?.[1];
    const color = boda ? "wine" : nene ? tm : tp === "cumple-grandes" ? "disco" : gen || (tp === "quince" ? "rose" : bebe ? "sage" : "honey");
    const T = {
      casamiento: { es: [`Casamiento de ${nombre}`, "Nos casamos", `${nombre} te invitan a festejar con ellos.`], en: [`${nomEn}’s wedding`, "We’re getting married", `${nomEn} would love to celebrate with you.`] },
      "cumple-infantil": { es: [`${nombre} cumple ${edad || "años"}`, tm === "dino" ? "Una fiesta de dinosaurios para" : "Una fiesta de sirenas para", `Te esperamos para festejar los ${edad} de ${nombre}, con torta y muchos juegos.`], en: [`${nombre} is turning ${edad}`, tm === "dino" ? "A dinosaur party for" : "A mermaid party for", `Join us to celebrate ${nombre} turning ${edad}, with cake and plenty of games.`] },
      "baby-shower": { es: [conBebe ? `Baby shower de ${nombre}` : `Baby shower · ${padres}`, conBebe ? "Baby shower de" : "El baby shower de", conBebe ? `${padres} te ${/ y |,|familia/i.test(padres) ? "invitan" : "invita"} a festejar la llegada de ${nombre}.` : "Estamos esperando un bebé y queremos festejarlo con vos."], en: [conBebe ? `Baby ${nombre}’s shower` : `Baby shower · ${padres}`, conBebe ? "A baby shower for" : "The baby shower of", conBebe ? `Celebrate with ${padres} before ${nombre} arrives.` : "We’re expecting a baby and we’d love to celebrate with you."] },
      "cumple-grandes": { es: [edad ? `${nombre} cumple ${edad}` : `El cumple de ${nombre}`, edad ? "Cumple años" : "El cumple de", `Te espero para festejar. Traé ganas de bailar.`], en: [edad ? `${nombre} turns ${edad}` : `${nombre}’s birthday`, "It’s the birthday of", "Come celebrate with me. Bring your dancing shoes."] },
      quince: { es: [`Los quince de ${nombre}`, "Mis quince", "Quiero que estés conmigo esa noche."], en: [`${nombre}’s quinceañera`, "My quinceañera", "I’d love to have you there that night."] },
      otra: { es: [`${que} · ${nombre}`, que, `Queremos festejar con vos.`], en: [`${que} · ${nombre}`, que, "We’d love to celebrate with you."] },
    }[tp] || {};
    const txt = (l) => { const [title, kicker, intro] = T[l], en = l === "en", nm = en ? nomEn : nombre; return { title, kicker, intro, name: nm, ...(bebe && !conBebe ? { corto: en ? "the baby" : "el bebé" } : {}), foot: title, giftsIntro: en ? "Having you there is plenty. If you’d like to bring something, reserve it here so nothing is repeated." : "Con que vengas alcanza. Si querés regalar algo, reservalo acá para que no se repita.", song: en ? "That’s the whole song!" : "¡La canción completa!",
      letterTitle: en ? `A letter for ${nm}` : `Una carta para ${nm}`, letterIntro: en ? "A wish, a memory or a good story. Only the hosts will read it." : "Un deseo, un recuerdo o una buena historia. La leen solo los anfitriones.", letterSample: en ? { text: `Dear ${nm},\nThank you for having me on this day. I’ll always remember when…`, sign: "With love" } : { text: `${nm}:\nGracias por compartir este día conmigo. Siempre me voy a acordar de cuando…`, sign: "Con cariño" },
      thankYou: en ? { to: "Dear friends and family,", hi: "Dear {guest},", text: "Thank you for being part of this day. It means a lot to have you with us.", gift: "Thank you for your gift: {gift}. It means a lot to us.", fund: "Thank you for chipping in. It means a lot to us.", sign: `With love, ${nomEn === nombre ? anf : nomEn}` } : { to: "Querida familia, queridos amigos:", hi: "Hola, {guest}:", text: "Gracias por ser parte de este día. Nos hace muy felices que estés.", gift: "Gracias por tu regalo: {gift}. Significa mucho para nosotros.", fund: "Gracias por sumarte a la vaquita. Significa mucho para nosotros.", sign: `Con cariño, ${anf}` },
      thankMsg: en ? `Hi {guest}! Thank you so much for your gift ({gift}). We loved having you there. ${anf}` : `¡Hola, {guest}! Muchas gracias por tu regalo ({gift}). Nos encantó que estuvieras. ${anf}` }; };
    // {guest} y {gift} los reemplaza el motor: limpia() sacó las llaves de lo que escribió la gente, no las de acá
    const L = [["es"], ["en"], ["es", "en"]][+d.lng || 0];
    return { slug: "f-" + o.code, kind: "auto", tipo: tp, theme: nene ? tm : "", country: /^America\/Argentina|Buenos_Aires/.test(tz) ? "AR" : "US", detectCountry: true, amazonTags: window.AMAZON_TAGS || {}, langs: L,
      start, end, noEnd: true, noTime: !hora, timeZone: tz, rsvpBy: "", venue: { name: h.venue || h.address || "", address: h.venue ? h.address || "" : "", map: lugar },
      babies: { uno: { name: nombre, color } }, baby: "uno", names: n, age: tp === "cumple-grandes" || nene ? edad || "" : "", mark: boda ? `${d.uno[0] || ""} & ${d.dos[0] || ""}` : nene && edad ? `${nombre} · ${edad}` : nombre, font: tp === "quince" ? "playfair" : "outfit",
      due: /^\d{4}-\d{2}-\d{2}$/.test(d.parto || "") ? d.parto : "", hosts: { es: anf, en: boda ? nomEn : anf }, album: [], photo: [900, .62],
      mobile: ["moon", "bunny", "starPink", "whale", "balloon", "cloud", "starBlue"], poster: { casamiento: "assets/toys/heart.webp", "baby-shower": "assets/toys/moon.webp", quince: "assets/quince/corona.webp", "cumple-grandes": "assets/quince/disco.webp", otra: "assets/toys/balloon.webp" }[tp] || (tm === "dino" ? "assets/dinos/rex.webp" : "assets/sea/mermaid.webp"),
      fly: nene ? `assets/${tm === "dino" ? "dinos" : "sea"}/fly.webp` : boda ? "assets/wedding/fly.webp" : bebe ? `assets/baby-${color === "blue" ? "boy" : "girl"}.webp` : "", around: tm === "dino" ? ["rex", "trike", "bronto", "stego", "ankylo"] : ["mermaid", "turtle", "octopus", "seahorse", "crab"], dinos: DINOS[tm]?.map(([id, en, es]) => ({ id, en, es })) || [],
      quiz: { options: ["Mamá", "Papá"] }, gifts: regalos(crudo, o.items).filter((g) => !g.off), text: { es: txt("es"), en: txt("en") },
      f: { fn: [...fn], historia: boda ? d.historia || "" : "", gustos: d.gustos || "", horarios: horarios(d.horarios), mesas: mesas(d.mesa), platos: platos(d.menu), quiz: quiz(d.quiz), velas: velas(d.velas), vaquita: d.vaquita || "", alias: d.alias || "", first: h.first } };
  }
  // lo que pidieron y no aparece porque falta el dato
  const falta = (h) => { const d = h.det || {}, f = h.fn || []; return [["horarios", !horarios(d.horarios).length], ["mesa", !mesas(d.mesa).length], ["menu", !platos(d.menu).length], ["quiz", !quiz(d.quiz).length], ["historia", !d.historia], ["apuestas", !d.parto]].filter(([k, no]) => no && f.includes(k)).map(([k]) => k); };
  const codigo = (c) => "IMD-" + c.toUpperCase().replace(/^(.{4})(.{4})$/, "$1-$2"), leeCodigo = (t) => (String(t).toLowerCase().replace(/^\s*imd/, "").replace(/[^0-9a-f]/g, "").match(/^[0-9a-f]{8}$/) || [""])[0];
  /* Borrador: completa lo que falta con un ejemplo. Devuelve { host, ej }: ej = qué partes son de ejemplo */
  const TODO = { casamiento: "historia mesa menu horarios", "cumple-infantil": "velas sorpresa carrera ruleta", "baby-shower": "apuestas ruleta", "cumple-grandes": "after", quince: "quincevelas modofiesta horarios", otra: "juegos horarios" };
  const sabado = (n) => { const f = new Date(Date.now() + n * 864e5); f.setDate(f.getDate() + 6 - f.getDay()); return [f.getFullYear(), f.getMonth() + 1, f.getDate()].map((x) => String(x).padStart(2, "0")).join("-"); };
  function muestra(h0) {
    const h = JSON.parse(JSON.stringify(h0 || {})), en = h.lang === "en", L = (a, b) => (en ? b : a), d = h.det = h.det || {}, ej = [], tp = h.tipo; h.datos = h.datos || {};
    if (!h.fn) h.fn = ("rsvp regalos cartas musica fotos gracias mapa cuenta " + (TODO[tp] || "")).trim().split(" "); if (d.lng === undefined) d.lng = en ? 1 : 0;
    const pon = (k, v, e) => { if (!String(d[k] || "").trim()) { d[k] = v; if (e) ej.push(e); } }, on = (k) => h.fn.includes(k);
    if (tp === "casamiento") { const n = !d.uno && !d.dos; pon("uno", "Clara"); pon("dos", L("Tomás", "Thomas")); if (n) ej.push("nombre"); if (on("historia")) pon("historia", L("Nos conocimos en una fiesta, los dos buscando hielo. Seguimos hablando hasta que se hizo de día.", "We met at a party, both looking for ice. We kept talking until sunrise."), "historia"); }
    else if (tp === "baby-shower") { if (!d.padres && !d.bebe) d.bebe = L("Benjamín", "Benjamin"); if (!d.padres) ej.push("nombre"); pon("padres", L("Carla y Leo", "Carla and Leo")); if (on("apuestas") && !/^\d{4}-\d{2}-\d{2}$/.test(d.parto || "")) { d.parto = sabado(150); ej.push("apuestas"); } }
    else { const [n, e] = { "cumple-infantil": ["Ellie", "6"], "cumple-grandes": ["Martina", "30"], quince: ["Valentina"], otra: [L("Lucía", "Lucy")] }[tp] || ["Lucía"]; if (e && (!d.quien || tp === "cumple-infantil")) pon("edad", e); pon("quien", n, "nombre"); if (tp === "otra") pon("que", L("Graduación", "Graduation")); }
    if (!h.first) h.first = "Ana"; if (!/^\d{4}-\d{2}-\d{2}$/.test(h.date || "")) { h.date = sabado(100); ej.push("fecha"); } if (!h.venue && !h.address) { h.venue = L("Salón Versalles", "Versailles Ballroom"); ej.push("lugar"); }
    if (on("horarios")) pon("horarios", L("20:00 Recepción\n21:30 Cena\n23:00 Baile", "7:00 Welcome\n8:30 Dinner\n10:00 Dancing"), "horarios"); if (on("mesa")) pon("mesa", L("Mesa 1: Ana, Juan, Sofi\nMesa 2: Pedro, Luz, Tomi\nMesa 3: Caro, Leo", "Table 1: Anna, John, Sophie\nTable 2: Peter, Lucy, Tom\nTable 3: Carol, Leo"), "mesa");
    if (on("menu")) pon("menu", L("Pasta, carne, vegetariano", "Pasta, beef, vegetarian")); if (on("quiz")) pon("quiz", L("¿Cuál es su comida preferida? Milanesas, pizza, sushi", "What’s their favorite food? Tacos, pizza, sushi"), "quiz");
    return { host: h, ej };
  }
  return { armar, muestra, regalos, falta, limpia, codigo, leeCodigo, link, y };
})();
