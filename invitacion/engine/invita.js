/* Invitaciones virtuales: dibuja la invitación de cada diseño en un canvas (historia 1080x1920 o post 1080x1350).
   Uso: INVITA.draw(canvas, datos) · INVITA.text(datos) · INVITA.fromOrder(host). Los diseños están en TH. Nada sale del navegador. */
window.INVITA = (() => {
  const W = 1080, base = window.INVITA_BASE ?? "", cache = {};
  const img = (s) => (cache[s] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { delete cache[s]; no(new Error("imagen " + s)); }; i.src = /^(blob|data|https?):/.test(s) ? s : base + "assets/" + s; }));
  const FAT = "'Bagel Fat One', sans-serif", OUT = "Outfit, sans-serif", PLAY = "'Playfair Display', serif", CAL = "'Great Vibes', cursive";
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, k) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
  const lum = (h) => { const [r, g, b] = hex(h).map((v) => ((v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const legible = (c, on, min) => { const to = lum(on) > .3 ? "#000000" : "#ffffff"; let k = 0; while (contrast(mix(c, to, k), on) < min && k < 1) k += .05; return mix(c, to, Math.min(1, k)); };
  const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

  /* ---- diseños: bg [arriba, abajo], ink (texto), ac (acento y botón), name (tipografía del nombre) ---- */
  const TH = {
    sirenas: { es: "Sirenas y mar", en: "Mermaids & sea", ic: "🧜‍♀️", bg: ["#f1e8ff", "#b9a2ec"], ink: "#34264f", ac: "#6d4bb5", name: [FAT, 400], hero: "sea/mermaid.webp", t: "kid" },
    dinos: { es: "Dinosaurios", en: "Dinosaurs", ic: "🦖", bg: ["#fff0c9", "#f6cf8c"], ink: "#24382c", ac: "#a8421c", name: [FAT, 400], hero: "dinos/rex.webp", t: "kid" },
    peluches: { es: "Bosque de peluches", en: "Plush forest", ic: "🍼", bg: ["#f7f6ec", "#cfe2d3"], ink: "#22332b", ac: "#2f6b4c", name: [FAT, 400], t: "baby" },
    nena: { es: "Baby shower nena", en: "Baby girl shower", ic: "🎀", bg: ["#fff7f5", "#fbe0e0"], ink: "#5c3a40", ac: "#a94f66", name: [CAL, 400], t: "baby" },
    nene: { es: "Baby shower nene", en: "Baby boy shower", ic: "🦒", bg: ["#fbfaf3", "#dfe9da"], ink: "#33443a", ac: "#557058", name: [CAL, 400], t: "baby" },
    boda: { es: "Casamiento floral", en: "Floral wedding", ic: "💍", bg: ["#fffdf9", "#f8efe5"], ink: "#4b3a33", ac: "#96603f", name: [CAL, 400], t: "wed" },
    disco: { es: "Bola disco", en: "Disco ball", ic: "🪩", bg: ["#2c0f3a", "#0d0514"], ink: "#fff2f8", ac: "#ff8fbd", name: [FAT, 400], hero: "invita/disco.webp", t: "big" },
    quince: { es: "Quince", en: "Quinceañera", ic: "👑", bg: ["#fff3f3", "#f5c3cf"], ink: "#4f1a30", ac: "#a83262", name: [PLAY, 500, "italic"], hero: "invita/corona.webp", t: "xv" },
    anio: { es: "Año Nuevo 2027", en: "New Year 2027", ic: "🥂", bg: ["#101a36", "#070a14"], ink: "#fbf6ea", ac: "#f0c870", name: [PLAY, 500, "italic"], hero: "invita/2027.webp", t: "ny" },
    globos: { es: "Globos y confeti", en: "Balloons & confetti", ic: "🎉", bg: ["#fff6e6", "#ffd3c0"], ink: "#4a2233", ac: "#b93a55", name: [FAT, 400], hero: "toys/balloon.webp", t: "any" },
  };
  const KICK = { es: { kid: "Te invito a mi cumple", baby: "Te invitamos al baby shower de", wed: "Nos casamos", big: "Te invito a mi cumple", xv: "Te invito a mis quince", ny: "Brindá con nosotros", any: "Te invitamos a festejar" }, en: { kid: "Come to my birthday party", baby: "Join us for the baby shower of", wed: "We’re getting married", big: "Come to my birthday", xv: "Join me for my quinceañera", ny: "Ring in the new year with us", any: "Come celebrate with us" } };
  const DEMO = { sirenas: ["Ellie", "6"], dinos: ["Theo", "5"], peluches: ["Madox", ""], nena: ["Olivia", ""], nene: ["Benjamín", ""], boda: ["Claire & Owen", ""], disco: ["Aldi", "27"], quince: ["Valentina", "15"], anio: ["Familia García", ""], globos: ["Graduación de Sofi", ""] };

  const fecha = (d) => { if (!d.date) return ""; const l = d.lang === "en" ? "en-US" : "es-AR", s = new Date(d.date + "T12:00:00").toLocaleDateString(l, { weekday: "long", day: "numeric", month: "long" }).replace(d.lang === "en" ? /$^/ : ",", ""); return s[0].toUpperCase() + s.slice(1); };
  const hora = (d) => { if (!d.time) return ""; const [h, m] = d.time.split(":").map(Number); return d.lang === "en" ? `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}` : `${h}${m ? ":" + String(m).padStart(2, "0") : ""} h`; };
  const kick = (d) => (d.kick || "").trim() || KICK[d.lang === "en" ? "en" : "es"][TH[d.th].t];
  const edad = (d) => (!d.age || !["kid", "big", "any"].includes(TH[d.th].t) ? "" : d.lang === "en" ? `turning ${d.age}` : d.age === "1" ? "cumplo 1 año" : `cumplo ${d.age} años`);
  const link = (d) => (d.link || "").trim().replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  async function draw(cv, d) {
    cv._n = d;   // si llega otro dibujo mientras cargan las imágenes, gana el último
    const th = TH[d.th], H = d.size === "post" ? 1350 : 1920, tall = H === 1920;
    let { bg, ink, ac } = th; const dark = lum(bg[1]) < .2;
    if (d.color) { bg = dark ? [mix(d.color, "#000000", .72), mix(d.color, "#000000", .92)] : [mix(d.color, "#ffffff", .88), mix(d.color, "#ffffff", .52)]; ink = dark ? "#ffffff" : mix(d.color, "#140a14", .78); ac = d.color; }
    ac = legible(ac, bg[1], 4.5);
    await Promise.all([[FAT, 400], [OUT, 500], [OUT, 600], [PLAY, 500], [PLAY, 500, "italic"], [CAL, 400]].map(([f, w, s = ""]) => document.fonts.load(`${s} ${w} 60px ${f}`, "Áñ1&")));
    const buf = document.createElement("canvas"); buf.width = W; buf.height = H; const x = buf.getContext("2d"), r = rng(77);
    const put = async (s, cx, cy, w, rot = 0, a = 1) => { const i = await img(s), h = w * i.height / i.width; x.save(); x.globalAlpha = a; x.translate(cx, cy); x.rotate(rot); x.drawImage(i, -w / 2, -h / 2, w, h); x.restore(); };
    const circle = (cx, cy, q) => { x.beginPath(); x.arc(cx, cy, q, 0, 7); };
    const glow = (cx, cy, q, c) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, q); g.addColorStop(0, c); g.addColorStop(1, c.slice(0, 7) + "00"); x.fillStyle = g; x.fillRect(cx - q, cy - q, q * 2, q * 2); };
    const cover = (i, X, Y, w, h) => { const k = Math.max(w / i.width, h / i.height), a = w / k, b = h / k; x.drawImage(i, (i.width - a) / 2, (i.height - b) / 2, a, b, X, Y, w, h); };
    const photo = async (cx, cy, q) => { const i = await img(d.photo); x.save(); x.shadowColor = "#0004"; x.shadowBlur = 50; x.shadowOffsetY = 18; x.fillStyle = "#fff"; circle(cx, cy, q); x.fill(); x.restore(); x.save(); circle(cx, cy, q - 14); x.clip(); cover(i, cx - q, cy - q, q * 2, q * 2); x.restore(); };
    const hill = (y, amp, ph, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 20) x.lineTo(i, y + Math.sin(i / W * 4.4 + ph) * amp); x.lineTo(W, H); x.fill(); };
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); x.fillStyle = g; x.fillRect(0, 0, W, H);

    /* acuarela: papel, ramas de eucalipto, flores en capas, nubes y moño */
    const papel = () => { for (let i = 0; i < 2600; i++) { x.fillStyle = i % 2 ? "#ffffff30" : "#a0805a0f"; x.fillRect(r() * W, r() * H, 1 + r() * 3, 1 + r() * 3); } for (let i = 0; i < 7; i++) glow(r() * W, r() * H, 260 + r() * 260, "#ffffff55"); };
    const hojita = (l, w, c) => { const g = x.createLinearGradient(0, -w, l, w); g.addColorStop(0, mix(c, "#ffffff", .38)); g.addColorStop(1, mix(c, "#4a5f4c", .16)); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(l * .2, -w, l * .8, -w * .95, l, 0); x.bezierCurveTo(l * .8, w * .95, l * .2, w, 0, 0); x.fill(); x.strokeStyle = "#ffffff70"; x.lineWidth = 1.4; x.beginPath(); x.moveTo(l * .06, 0); x.lineTo(l * .9, 0); x.stroke(); };
    const rama = (cx, cy, a, l, c, e = 1) => { x.save(); x.translate(cx, cy); x.rotate(a); const n = Math.round(l / (34 * e)), cv = (r() - .5) * .5, pt = (t) => [t * l, Math.sin(t * 2.4) * l * cv * .5]; x.strokeStyle = mix(c, "#5b4a35", .3); x.lineWidth = 3 * e; x.lineCap = "round"; x.beginPath(); x.moveTo(0, 0); for (let i = 1; i <= 16; i++) x.lineTo(...pt(i / 16)); x.stroke();
      for (let i = 1; i <= n; i++) { const t = i / n, [px, py] = pt(t), q = (62 - 30 * t) * e * (.85 + r() * .3); for (const s of i === n ? [0] : [-1, 1]) { x.save(); x.translate(px, py); x.rotate(s * (.75 + r() * .3)); x.globalAlpha = .86; hojita(q, q * .36, mix(c, r() > .5 ? "#cfd8b8" : "#7f9c8c", r() * .4)); x.restore(); } } x.restore(); };
    const gypso = (cx, cy, a, l) => { x.save(); x.translate(cx, cy); x.rotate(a); for (let i = 0; i < 16; i++) { const t = .35 + r() * .65, b = (r() - .5) * .5, X = Math.cos(b) * l * t, Y = Math.sin(b) * l * t; x.strokeStyle = "#a9a88a99"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(l * .15, 0); x.quadraticCurveTo(X * .6, Y * .2, X, Y); x.stroke(); for (let k = 0; k < 5; k++) { x.fillStyle = k ? "#fffdf8" : "#ecd9b4"; circle(X + (k ? Math.cos(k * 1.57) * 6 : 0), Y + (k ? Math.sin(k * 1.57) * 6 : 0), k ? 5.5 : 3); x.fill(); } } x.restore(); };
    /* flor tipo peonía: pétalos con borde claro y base más oscura, de afuera hacia el centro */
    const flor = (cx, cy, R, [cl, md, os]) => { x.save(); x.translate(cx, cy); x.rotate(r() * 6); x.shadowColor = "#5a40303d"; x.shadowBlur = R * .3; x.shadowOffsetY = R * .08; x.fillStyle = md; circle(0, 0, R * .72); x.fill(); x.shadowBlur = R * .09; x.shadowColor = os + "66"; x.shadowOffsetY = 0;
      const an = 6; for (let c = 0; c < an; c++) { const q = R * (1 - c * .155), n = [8, 8, 7, 6, 5, 4][c]; for (let i = 0; i < n; i++) { x.save(); x.rotate((i + (c % 2) * .5 + (r() - .5) * .3) / n * 6.283); const w = q * (.5 + r() * .1), l = q * (.95 + r() * .1), g = x.createRadialGradient(l * .15, 0, 0, l * .2, 0, l * .85); g.addColorStop(0, mix(os, md, c < 3 ? .35 : .1)); g.addColorStop(.55, md); g.addColorStop(1, cl); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(l * .25, -w * 1.05, l * .95, -w, l, -w * .16); x.quadraticCurveTo(l * .93, 0, l, w * .16); x.bezierCurveTo(l * .95, w, l * .25, w * 1.05, 0, 0); x.fill(); x.restore(); } }
      x.shadowBlur = 0; for (let i = 0; i < 12; i++) { const a = r() * 6.3, q = r() * R * .1; x.fillStyle = i % 3 ? "#d9ae68" : "#f3dca8"; circle(Math.cos(a) * q, Math.sin(a) * q, R * .026); x.fill(); } x.restore(); };
    const nube = (cx, cy, R, c) => { x.save(); x.shadowColor = "#7a5a4a26"; x.shadowBlur = R * .25; x.shadowOffsetY = R * .05; x.fillStyle = c; x.beginPath(); for (const [a, b, q] of [[-.85, .1, .42], [-.4, -.18, .55], [.2, -.28, .62], [.75, 0, .48], [0, .15, .6]]) { x.moveTo(cx + a * R + q * R, cy + b * R); x.arc(cx + a * R, cy + b * R, q * R, 0, 7); } x.fill(); x.restore(); };
    const mono = (cx, cy, e, [cl, md, os]) => { x.save(); x.translate(cx, cy); x.rotate(-.2); x.scale(e, e); x.shadowColor = "#8a505040"; x.shadowBlur = 16; for (const s of [-1, 1]) { x.save(); x.scale(s, 1); let g = x.createLinearGradient(0, 0, 60, 120); g.addColorStop(0, os); g.addColorStop(1, md); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(20, 60, 34, 128); x.lineTo(52, 104); x.lineTo(76, 116); x.quadraticCurveTo(52, 44, 8, -4); x.fill(); g = x.createLinearGradient(0, 0, 110, 0); g.addColorStop(0, os); g.addColorStop(.45, md); g.addColorStop(1, cl); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(28, -62, 112, -72, 112, -8); x.bezierCurveTo(112, 52, 34, 40, 0, 0); x.fill(); x.restore(); } x.fillStyle = md; x.beginPath(); x.roundRect(-16, -19, 32, 38, 12); x.fill(); x.restore(); };
    const enTexto = (cx, cy, y) => cx > 120 && cx < 960 && cy > y && cy < H - (tall ? 200 : 40);
    /* escena de cada diseño; box = espacio libre para el texto [arriba, abajo] */
    let box; const hy = tall ? 560 : 300, hw = tall ? 620 : 440;   // centro y ancho del personaje
    const hero = (s, cx, cy, w, rot) => (d.photo ? photo(cx, cy, w * .46) : put(s, cx, cy, w, rot));
    if (d.th === "sirenas") {
      x.save(); x.globalAlpha = .4; x.fillStyle = "#fff"; for (const [a, b, c, e] of [[120, 250, -120, 160], [420, 540, 330, 620], [760, 930, 830, 1180]]) { const q = x.createLinearGradient(0, 0, 0, H * .6); q.addColorStop(0, "#ffffff"); q.addColorStop(1, "#ffffff00"); x.fillStyle = q; x.beginPath(); x.moveTo(a, 0); x.lineTo(b, 0); x.lineTo(e, H * .6); x.lineTo(c, H * .6); x.fill(); } x.restore();
      for (let i = 0; i < 26; i++) { const cx = r() * W, cy = r() * H * .82, q = 8 + r() * 26; if (cx > 170 && cx < 910 && cy > hy) continue; x.fillStyle = "#ffffff55"; circle(cx, cy, q); x.fill(); x.strokeStyle = "#ffffffcc"; x.lineWidth = 3; x.stroke(); x.fillStyle = "#fff"; circle(cx - q * .35, cy - q * .35, q * .2); x.fill(); }
      const f = tall ? 1700 : 1215; hill(f - 20, 26, 1, "#f3d9b8"); hill(f + 45, 20, 3.2, "#ecc99f");
      const k = tall ? 1 : .72; await put("sea/coral.webp", 125, f - 60 * k, 270 * k); await put("sea/crab.webp", 940, f + 36 * k, 210 * k, .06); await put("sea/chest.webp", 330 * (tall ? 1 : .86), f + 82 * k, 170 * k, -.08);
      await put("sea/seahorse.webp", tall ? 160 : 175, tall ? 420 : 225, tall ? 210 : 180, -.1); await put("sea/turtle.webp", tall ? 915 : 895, tall ? 690 : 330, tall ? 230 : 210, .1);
      await hero(th.hero, 540, hy, hw); box = [tall ? 880 : 520, f - (tall ? 70 : 45)];
    } else if (d.th === "dinos") {
      x.fillStyle = "#ffffff88"; circle(540, hy, hw * .62); x.fill(); x.fillStyle = "#ffe08a"; circle(540, hy, hw * .52); x.fill();
      const f = tall ? 1700 : 1215; hill(f - 40, 34, .4, "#b9d6a4"); hill(f + 50, 28, 2.6, "#8fbd86"); hill(f + 130, 20, 5, "#6fa56c");
      const k = tall ? 1 : .74; await put("dinos/ptero.webp", tall ? 180 : 170, tall ? 330 : 170, 230 * (tall ? 1 : .85), -.12); await put("dinos/trike.webp", 190, f + 20 * k, 300 * k); await put("dinos/bronto.webp", 880, f - 24 * k, 340 * k); await put("dinos/egg.webp", 540, f + 105 * k, 120 * k, .15);
      await hero(th.hero, 540, hy, hw); box = [tall ? 895 : 530, f - (tall ? 200 : 150)];
    } else if (d.th === "peluches") {
      x.fillStyle = "#ffffffaa"; circle(540, tall ? 180 : 40, tall ? 620 : 470); x.fill();
      const k = tall ? 1 : .68, top = tall ? 200 : 60; x.strokeStyle = "#c79b6b"; x.lineWidth = 16 * k; x.lineCap = "round"; x.beginPath(); x.moveTo(180, top); x.quadraticCurveTo(540, top - 60 * k, 900, top); x.stroke(); x.strokeStyle = "#8a6a4a"; x.lineWidth = 3;
      const toys = d.photo ? [["star", 195, 330, 190], ["moon", 885, 300, 190]] : [["star", 195, 350, 200], ["bunny", 385, 480, 260], ["cloud", 560, 290, 230], ["giraffe", 725, 470, 250], ["moon", 895, 330, 190]];
      x.beginPath(); x.moveTo(540, 0); x.lineTo(540, top - 30 * k); x.stroke(); for (const [, cx, y, w] of toys) { x.beginPath(); x.moveTo(cx, top - 25 * k * (1 - Math.abs(cx - 540) / 360)); x.lineTo(cx, top + (y - w * .42) * k); x.stroke(); } for (const [n, cx, y, w] of toys) await put(`toys/${n}.webp`, cx, top + y * k, w * k, (cx - 540) / 9000);
      if (d.photo) await photo(540, top + 350 * k, 250 * k);
      const f = tall ? 1760 : 1270; hill(f, 26, 1.4, "#a9c9ae"); hill(f + 60, 18, 4, "#8db595"); await put("toys/stroller.webp", 890, f - 30 * k, 250 * k); await put("toys/swaddle.webp", 170, f - 5 * k, 190 * k); box = [tall ? 900 : 520, f - (tall ? 110 : 75)];
    } else if (d.th === "boda") {
      const P = d.color ? [mix(d.color, "#ffffff", .9), mix(d.color, "#ffffff", .62), mix(d.color, "#ffffff", .25)] : ["#fffaf4", "#f3d9cc", "#cf9d8c"], B = ["#fffdf8", "#f4e9da", "#cdb48f"];
      papel(); const k = tall ? 1 : .74, X = 96, y0 = tall ? 120 : 56, y1 = H - (tall ? 120 : 56), w = W - X * 2;
      for (const [o, l] of [[0, 3], [14, 1.4]]) { x.strokeStyle = "#c9a063"; x.lineWidth = l; x.beginPath(); x.moveTo(X + o, y1 - o); x.lineTo(X + o, y0 + w / 2); x.arc(540, y0 + w / 2, w / 2 - o, Math.PI, 0); x.lineTo(X + w - o, y1 - o); x.closePath(); x.stroke(); }
      const ramo = (cx, cy, e, giro) => { x.save(); x.translate(cx, cy); x.rotate(giro); x.scale(e, e);
        for (const [a, l] of [[-.15, 430], [.32, 370], [1.3, 380], [1.78, 450], [.8, 260], [-.55, 260], [2.2, 270]]) rama(0, 0, a, l, a > .5 && a < 1.5 ? "#a9b79b" : "#8fa58c");
        for (const [a, l] of [[.08, 400], [1.55, 410]]) gypso(0, 0, a, l);
        flor(205, -20, 82, B); flor(-20, 215, 86, B); flor(150, 135, 78, P); flor(62, 52, 132, P); flor(-70, 90, 62, P); flor(100, -75, 58, B); flor(268, 62, 46, P); flor(62, 268, 44, P); x.restore(); };
      ramo(tall ? 105 : 85, tall ? 150 : 95, .92 * k, 0); ramo(W - (tall ? 105 : 85), H - (tall ? 150 : 95), .92 * k, Math.PI);
      if (d.photo) await photo(540, tall ? 500 : 290, tall ? 235 : 165); box = d.photo ? [tall ? 770 : 475, y1 - (tall ? 190 : 100)] : [tall ? 440 : 250, y1 - (tall ? 330 : 190)];
    } else if (d.th === "nena" || d.th === "nene") {
      const nena = d.th === "nena", F = d.color ? [mix(d.color, "#ffffff", .85), mix(d.color, "#ffffff", .5), mix(d.color, "#ffffff", .1)] : nena ? ["#fff1f0", "#f6c6cb", "#d98a98"] : ["#ffffff", "#e6ecdf", "#aebfa4"], G = nena ? ["#fffdf8", "#f7e6d8", "#d8b596"] : ["#fffaf0", "#f3dfc0", "#cfa877"], hoja = nena ? "#a7b89d" : "#8ba68d";
      papel(); const k = tall ? 1 : .66, cy = tall ? 510 : 288, R0 = 300 * k; glow(540, cy, R0 * 1.6, "#ffffffee"); x.fillStyle = "#ffffffb8"; circle(540, cy, R0 * .96); x.fill(); x.strokeStyle = "#cfa566"; x.lineWidth = 3; circle(540, cy, R0); x.stroke();
      if (d.photo) await photo(540, cy, R0 * .9); else { nube(540, cy + R0 * .6, R0 * .6, "#ffffff"); await put(nena ? "toys/bunny.webp" : "toys/giraffe.webp", 540, cy - R0 * .04, R0 * 1.5); nube(540, cy + R0 * .74, R0 * .5, "#ffffff"); }
      const en2 = (a, q = R0) => [540 + Math.cos(a) * q, cy + Math.sin(a) * q];
      for (let i = 0; i < 9; i++) { const a = .75 + i * .2; rama(...en2(a), a + 1.75, 175 * k, hoja, .62 * k); rama(...en2(Math.PI - a), Math.PI - a - 1.75, 175 * k, hoja, .62 * k); }
      for (const [a, q, c] of [[2.62, 62, G], [2.32, 84, F], [1.98, 60, F], [1.72, 46, G], [.52, 62, G], [.82, 84, F], [1.16, 60, F], [1.42, 46, G], [-.62, 50, F], [-.88, 36, G], [-.4, 34, G]]) flor(...en2(a), q * k, c);
      if (nena) mono(...en2(Math.PI * 1.25, R0 * (d.photo ? 1.08 : 1)), (d.photo ? .8 : 1.15) * k, F);
      const f = H - (tall ? 175 : 95); for (const [cx, dy, q, c] of [[60, 0, 210, "#ffffffcc"], [350, 60, 180, "#ffffff"], [700, 70, 200, "#ffffff"], [1010, 0, 220, "#ffffffcc"], [540, 110, 230, "#ffffff"]]) nube(cx, f + dy * k, q * k, c);
      for (const [cx, y, q] of [[120, .16, 16], [960, .13, 20], [80, .4, 14], [1000, .42, 16], [215, .055, 12], [850, .05, 13]]) { x.fillStyle = "#d9ae68"; x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, e = i % 2 ? q * .45 : q; x.lineTo(cx + Math.cos(a) * e, H * y + Math.sin(a) * e); } x.fill(); }
      box = [tall ? 905 : 520, f - (tall ? 130 : 88)];
    } else if (d.th === "disco") {
      const cy = tall ? 520 : 280, q = tall ? 300 : 200; for (const [a, c] of [[-1.05, "#ff4fa3"], [-.5, "#7a5cff"], [.08, "#59d8ff"], [.62, "#ffb45e"], [1.12, "#ff4fa3"]]) { x.save(); x.translate(540, cy); x.rotate(a); const b = x.createLinearGradient(0, 0, 0, H * .8); b.addColorStop(0, c + "66"); b.addColorStop(1, c + "00"); x.fillStyle = b; x.beginPath(); x.moveTo(-20, 0); x.lineTo(-170, H * .8); x.lineTo(170, H * .8); x.lineTo(20, 0); x.fill(); x.restore(); }
      glow(540, cy, q * 2.1, "#ff8fbd66"); for (let i = 0; i < 90; i++) { x.fillStyle = ["#ffffff", "#ff8fbd", "#8fe0ff", "#ffd27a"][i % 4] + ["88", "44", "bb"][i % 3]; const cx = r() * W, cy2 = r() * H; if (enTexto(cx, cy2, cy + q)) continue; x.save(); x.translate(cx, cy2); x.rotate(r()); const s = 4 + r() * 11; x.fillRect(0, 0, s, s); x.restore(); }
      x.strokeStyle = "#d9c9e8"; x.lineWidth = 5; x.beginPath(); x.moveTo(540, 0); x.lineTo(540, cy - q * 1.02); x.stroke(); await hero(th.hero, 540, cy, q * 2); box = [cy + q + (tall ? 60 : 30), H - (tall ? 230 : 60)];
    } else if (d.th === "quince") {
      glow(540, hy, tall ? 640 : 460, "#ffffffee"); for (let i = 0; i < 60; i++) { const cx = r() * W, cy = r() * H, s = 5 + r() * 15; if (enTexto(cx, cy, tall ? 830 : 470)) continue; x.fillStyle = i % 3 ? "#ffffffdd" : "#d99b52cc"; x.beginPath(); for (let k = 0; k < 8; k++) { const q = k % 2 ? s * .22 : s, a = k * Math.PI / 4; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.fill(); }
      x.strokeStyle = "#d3a05e"; x.lineWidth = 3; x.strokeRect(44, 44, W - 88, H - 88); x.lineWidth = 1.5; x.strokeRect(58, 58, W - 116, H - 116); await hero(th.hero, 540, tall ? 540 : 290, d.photo ? hw : tall ? 660 : 450); box = [tall ? 850 : 490, H - (tall ? 260 : 95)];
    } else if (d.th === "anio") {
      glow(160, 260, 620, "#3c5cb03d"); glow(960, H * .75, 620, "#8a35503d"); glow(540, hy, tall ? 640 : 430, "#e6b34d33"); for (let i = 0; i < 80; i++) { x.fillStyle = "#f3d58c" + ["99", "55", "dd"][i % 3]; const cx = r() * W, cy = r() * H; if (enTexto(cx, cy, tall ? 900 : 530)) continue; circle(cx, cy, 1.5 + r() * 4); x.fill(); }
      await hero(th.hero, 540, tall ? 500 : 285, d.photo ? hw : tall ? 610 : 365); box = [tall ? 950 : 548, H - (tall ? 240 : 60)];
    } else {
      const C = ["#ef6f7f", "#f4b740", "#6fb7c9", "#b59ee2", "#7fb37a"]; for (let i = 0; i < 110; i++) { const cx = r() * W, cy = r() * H; if (cx > 75 && cx < 1005 && cy > (tall ? 860 : 500) && cy < H - 150) continue; x.save(); x.translate(cx, cy); x.rotate(r() * 6); x.fillStyle = C[i % 5]; i % 3 ? x.fillRect(-7, -12, 14, 24) : (circle(0, 0, 9), x.fill()); x.restore(); }
      const k = tall ? 1 : .68, cy = tall ? 500 : 270; await put("toys/balloon.webp", 210, cy + 60 * k, 330 * k, -.12); await put("toys/balloon.webp", 870, cy + 20 * k, 360 * k, .12); await hero(th.hero, 540, cy, 560 * k); const f = tall ? 1720 : 1250; await put("dinos/present.webp", 165, f, 250 * k, -.05); await put("dinos/cupcake.webp", 915, f, 240 * k, .06); box = [tall ? 850 : 490, f - (tall ? 60 : 50)];
    }

    /* texto: se mide y se achica hasta entrar en el espacio libre */
    const [ff, fw, fs = ""] = th.name, L = [], maxW = 900, en = d.lang === "en", nm = (d.name || "").trim() || DEMO[d.th][0], lk = link(d);
    const font = (k, s) => (x.font = `${k[2] || ""} ${k[1]} ${s}px ${k[0]}`);
    const lines = (t, k, s, max, w = maxW) => { t = t.trim().replace(/ (&|y|and|e|de|del|la|·) /g, " $1\u00a0"); if (max > 1 && k[0] !== OUT || max > 1 && k[1] === 500 && s > 60) { const u = lines(t, k, s, 1, w); if (u[1] >= s * .64) return u; } for (;; s -= 2) { font(k, s); const words = t.split(/ +/), out = [""]; for (const q of words) { const c = (out.at(-1) + " " + q).trim(); if (x.measureText(c).width <= w || !out.at(-1)) out[out.length - 1] = c; else out.push(q); } if ((out.length <= max && out.every((o) => x.measureText(o).width <= w)) || s <= 20) return [out, s]; } };
    const add = (t, k, s, c, { max = 1, lh = 1.2, gap = 0, w = ANCHO } = {}) => { if (t) L.push({ t, k, s, c, max, lh, gap, w }); };
    const wed = th.t === "wed", ANCHO = wed ? 690 : maxW, aire = (t) => t.toUpperCase().split(" ").map((q) => [...q].join("\u200a")).join(" \u2002"); const top = ["wed", "ny", "xv"].includes(th.t);
    add(wed ? aire(kick(d)) : kick(d), [OUT, 500], wed ? 42 : 46, top ? ac : ink, { max: 2, gap: 6 });
    const novios = wed && nm.match(/^(.+?)\s+(&|y|and|e)\s+(.+)$/i);
    if (novios) { add(novios[1], [ff, fw], tall ? 184 : 138, ink, { lh: .98, gap: 26 }); add("&", [ff, fw], tall ? 92 : 70, "#b98c4a", { lh: .95 }); add(novios[3], [ff, fw], tall ? 184 : 138, ink, { lh: .98 }); }
    else add(nm, [ff, fw, fs], ff === CAL ? (tall ? 216 : 180) : nm.length > 16 ? 128 : tall ? 190 : 168, th.t === "wed" || th.t === "ny" ? ink : ac, { max: 2, lh: 1.04, gap: 4 });
    add(edad(d), [ff, fw, fs], 68, ink, { gap: 4 });
    if (wed && d.date) { const l = en ? "en-US" : "es-AR", D = new Date(d.date + "T12:00:00"), f = (o) => D.toLocaleDateString(l, o); L.push({ tri: [aire(f({ weekday: "long" })), String(D.getDate()), hora(d) || String(D.getFullYear())], mes: aire(f({ month: "long" })), s: 38, gap: tall ? 46 : 26 }); }
    else add([fecha(d), hora(d)].filter(Boolean).join(" · "), [OUT, 600], 54, ink, { gap: 34, max: 2 });
    add(d.place, [OUT, 500], 46, ink, { gap: 10, max: 2 }); add(d.addr, [OUT, 500], 38, ink, { gap: 4, max: 2 });
    if (lk) L.push({ pill: [en ? "RSVP at " : "Confirmá en ", lk], s: 40, gap: 40 });
    // botón: un renglón si el link entra legible; si no, "Confirmá en" arriba y el link abajo, siempre completo
    const ancho = ["sirenas", "globos"].includes(d.th) ? 600 : wed ? 590 : 790, mide = (t) => { font([OUT, 600], 100); return x.measureText(t).width / 100; };
    const boton = ([a, b], s) => { const uno = ancho / mide(a + b); return uno >= 31 ? [[a + b], Math.min(s, uno)] : [[a.trim(), b], Math.min(s, ancho / mide(b))]; };
    let k = 1, M, tot; const [y0, y1] = box; do { tot = 0; M = L.map((i) => { const q = i.tri ? [[""], i.s * k] : i.pill ? boton(i.pill, i.s * k) : lines(i.t, i.k, i.s * k, i.max, i.w); const h = i.tri ? q[1] * 5.1 : i.pill ? q[1] * (1.1 + 1.2 * q[0].length) : q[0].length * q[1] * i.lh; tot += h + i.gap * k; return { ...i, o: q[0], q: q[1], h }; }); k -= .03; } while (tot > y1 - y0 && k > .3);
    k += .03; let y = y0 + Math.max(0, (y1 - y0 - tot) / 2) ; x.textAlign = "center"; x.textBaseline = "alphabetic";
    for (const i of M) { y += i.gap * k; if (i.tri) { const q = i.q, m = y + q * 2.85; x.fillStyle = ac; font([OUT, 500], q); x.fillText(i.mes, 540, y + q); x.fillStyle = ink; font([PLAY, 500], q * 2.7); x.fillText(i.tri[1], 540, m + q * .95); font([OUT, 500], q); x.fillText(i.tri[0], 540 - q * 6, m + q * .35); x.fillText(i.tri[2], 540 + q * 6, m + q * .35); x.strokeStyle = "#c9a063"; x.lineWidth = 2.5; for (const s of [-1, 1]) for (const e of [-.85, .95]) { x.beginPath(); x.moveTo(540 + s * q * 3, m + e * q); x.lineTo(540 + s * q * 9, m + e * q); x.stroke(); } }
      else if (i.pill) { font([OUT, 600], i.q); const w = Math.max(...i.o.map((o) => x.measureText(o).width)) + i.q * 2.2; x.fillStyle = ac; x.beginPath(); x.roundRect(540 - w / 2, y, w, i.h, Math.min(i.h / 2, i.q * 1.3)); x.fill(); x.fillStyle = contrast("#ffffff", ac) >= 4.5 ? "#ffffff" : "#160a18"; i.o.forEach((o, n) => x.fillText(o, 540, y + i.q * (.55 + 1.2 * n + .6 + .35))); }
      else { font(i.k, i.q); i.o.forEach((o, n) => { const yy = y + n * i.q * i.lh + i.q * (.5 * i.lh + .34);
        x.fillStyle = i.c; x.fillText(o, 540, yy); }); } y += i.h; }
    if (d.marca) { // muestra sin pagar: texto repetido en diagonal, claro con borde oscuro para que se lea en cualquier fondo
      x.save(); x.translate(W / 2, H / 2); x.rotate(-.5); font([OUT, 600], 50); x.textAlign = "center"; x.lineWidth = 3; x.lineJoin = "round"; const m = (en ? "SAMPLE" : "MUESTRA") + " · IT’S MY DAY", paso = x.measureText(m).width + 90;
      for (let f = -9; f <= 9; f++) for (let c = -2; c <= 2; c++) { const X = c * paso + (f % 2 ? paso / 2 : 0), Y = f * 165; x.strokeStyle = "#00000052"; x.strokeText(m, X, Y); x.fillStyle = "#ffffff8c"; x.fillText(m, X, Y); } x.restore(); }
    if (cv._n !== d) return cv; cv.width = W; cv.height = H; cv.getContext("2d").drawImage(buf, 0, 0); cv.setAttribute("aria-label", text(d)); return cv;
  }
  const text = (d) => { const en = d.lang === "en", nm = (d.name || "").trim() || DEMO[d.th][0], ed = edad(d), lk = link(d); return [`${TH[d.th].ic} ${kick(d)}`, `${nm}${ed ? ", " + ed : ""}`, "", [fecha(d), hora(d)].filter(Boolean).join(" · "), [d.place, d.addr].filter(Boolean).join(", "), lk && `\n${en ? "RSVP here" : "Confirmá acá"}: https://${lk}`].filter((s, i) => s || i === 2).join("\n"); };
  /* pedido del formulario -> datos de la invitación */
  function fromOrder(h, page = "") {
    const D = h.datos || {}, g = (k) => D[Object.keys(D).find((n) => n.startsWith(k))] || "", lang = D.Idioma === "Inglés" ? "en" : D.Idioma === "Español" ? "es" : h.lang === "en" ? "en" : "es";
    const txt = Object.values(D).join(" "), pista = /\b(nena|niña|girl|rosa|pink)\b/i.test(txt) ? "nena" : /\b(nene|varón|niño|boy)\b/i.test(txt) ? "nene" : "baby-shower";
    const th = h.fiesta === "anio" ? "anio" : { casamiento: "boda", nena: "nena", nene: "nene", "baby-shower": "peluches", "cumple-grandes": "disco", quince: "quince", "cumple-infantil": /dino/i.test(D["Diseño"]) ? "dinos" : "sirenas" }[h.tipo === "baby-shower" ? pista : h.tipo] || "globos";
    const uno = g("Nombre de una persona"), dos = g("Nombre de la otra"), quien = g("¿Quién cumple"), bebe = g("Nombre del bebé"), tit = (h.title || "").split(" · ").slice(1).join(" · ");
    const name = th === "anio" ? h.title || "" : uno ? `${uno} ${lang === "en" ? "&" : "y"} ${dos}` : quien || bebe || g("Mamá, papá") || (g("¿Qué festejan") ? `${g("¿Qué festejan")} · ${g("¿Para quién")}` : tit);
    return { th, lang, name, age: g("¿Cuántos cumple"), date: h.date || "", time: h.time || "", place: h.venue || "", addr: h.address || "", link: page, size: "story", kick: "" };
  }
  return { TH, KICK, DEMO, draw, text, fromOrder };
})();
