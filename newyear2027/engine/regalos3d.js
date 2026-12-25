/* Regalos 3D hechos con código (Three.js, sin modelos externos).
   Gifts3D(canvas, { mode: "pile" | "single", night, onOpen(i) }) → { open(), setNight(b), destroy() }
   pile: arbolito + pila de regalos; se gira arrastrando y cada regalo se abre al tocarlo.
   single: un regalo grande para el amigo invisible; open() lo desata y lo abre. */
window.Gifts3D = async function (canvas, opts = {}) {
  const T = await import("three");
  const { RoundedBoxGeometry } = await import("three/addons/geometries/RoundedBoxGeometry.js");
  const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
  const single = opts.mode === "single";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches; let night = !!opts.night;

  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  const pmrem = new T.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  const camera = new T.PerspectiveCamera(single ? 30 : 32, 1, .1, 60);

  // luces
  const hemi = new T.HemisphereLight("#fff6e8", "#d8c2a8", .55); scene.add(hemi);
  const key = new T.DirectionalLight("#fff0da", 2.4); key.position.set(3.5, 6.5, 4.5); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 }); key.shadow.bias = -.0004; key.shadow.normalBias = .02;
  scene.add(key);
  const rim = new T.DirectionalLight("#bcd2ff", .9); rim.position.set(-4, 3, -5); scene.add(rim);
  const ground = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ opacity: .2 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  // texturas de papel hechas en un canvas
  const tex = (draw, s = 512) => { const c = document.createElement("canvas"); c.width = c.height = s; const x = c.getContext("2d"); draw(x, s); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; };
  const noise = (() => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), im = x.createImageData(256, 256);
    for (let i = 0; i < im.data.length; i += 4) { const v = 110 + Math.random() * 60; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    x.putImageData(im, 0, 0); x.globalAlpha = .25; x.strokeStyle = "#fff"; for (let i = 0; i < 40; i++) { x.beginPath(); x.moveTo(Math.random() * 256, Math.random() * 256); x.lineTo(Math.random() * 256, Math.random() * 256); x.stroke(); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; })();
  const P = {
    stripes: (a, b) => tex((x, s) => { x.fillStyle = a; x.fillRect(0, 0, s, s); x.fillStyle = b; for (let i = -s; i < s * 2; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 26, 0); x.lineTo(i + 26 - s, s); x.lineTo(i - s, s); x.fill(); } }),
    dots: (a, b) => tex((x, s) => { x.fillStyle = a; x.fillRect(0, 0, s, s); x.fillStyle = b; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(i * 64 + (j % 2) * 32 + 16, j * 64 + 32, 9, 0, 6.29); x.fill(); } }),
    stars: (a, b) => tex((x, s) => { x.fillStyle = a; x.fillRect(0, 0, s, s); x.fillStyle = b;
      const star = (cx, cy, r) => { x.beginPath(); for (let k = 0; k < 10; k++) { const q = k % 2 ? r * .45 : r, t = k * Math.PI / 5 - Math.PI / 2; x.lineTo(cx + Math.cos(t) * q, cy + Math.sin(t) * q); } x.closePath(); x.fill(); };
      for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) star(i * 85 + (j % 2) * 42 + 20, j * 85 + 30, j % 3 ? 12 : 18); }),
    plaid: (a, b, c) => tex((x, s) => { x.fillStyle = a; x.fillRect(0, 0, s, s); x.globalAlpha = .55; x.fillStyle = b; for (let i = 0; i < s; i += 128) { x.fillRect(i, 0, 48, s); x.fillRect(0, i, s, 48); } x.globalAlpha = .8; x.fillStyle = c; for (let i = 60; i < s; i += 128) { x.fillRect(i, 0, 6, s); x.fillRect(0, i, s, 6); } }),
    plain: (a) => tex((x, s) => { x.fillStyle = a; x.fillRect(0, 0, s, s); }, 4),
  };
  const paper = (t, rep = 1) => { const m = t.clone(); m.needsUpdate = true; m.repeat.set(rep, rep); return new T.MeshPhysicalMaterial({ map: m, roughness: .5, clearcoat: .45, clearcoatRoughness: .35, bumpMap: noise, bumpScale: .35 }); };
  const foil = (c) => new T.MeshPhysicalMaterial({ color: c, metalness: 1, roughness: .26, bumpMap: noise, bumpScale: 1.4 });
  const satin = (c) => new T.MeshPhysicalMaterial({ color: c, roughness: .34, sheen: 1, sheenRoughness: .28, sheenColor: new T.Color(c).lerp(new T.Color("#fff"), .6), clearcoat: .5, clearcoatRoughness: .2 });
  const shade = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
  const rbox = (w, h, d, m, r = .03) => new T.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m);

  function bow(s, mat) {
    const g = new T.Group();
    for (const side of [-1, 1]) {
      const loop = new T.Mesh(new T.TorusGeometry(.17, .045, 14, 48), mat);
      loop.scale.set(1.25, .75, .42); loop.position.set(side * .17, .09, 0); loop.rotation.set(0, side * .55, side * .42); g.add(loop);
      const tail = rbox(.085, .018, .34, mat, .008); tail.position.set(side * .1, .01, .17); tail.rotation.set(-.08, side * -.5, 0); g.add(tail);
    }
    const knot = new T.Mesh(new T.SphereGeometry(.075, 24, 18), mat); knot.scale.set(1.15, .85, 1); knot.position.y = .06; g.add(knot);
    g.scale.setScalar(s); return g;
  }
  function gift({ w, h, d, mat, rib }) {
    const g = new T.Group(), lidH = Math.min(.26, h * .26), bodyH = h - lidH * .55, rw = Math.min(w, d) * .13, rm = satin(rib);
    const body = rbox(w, bodyH, d, mat, .025); body.position.y = bodyH / 2; g.add(body);
    const bands = new T.Group(); bands.position.y = bodyH / 2;
    bands.add(rbox(rw, bodyH + .004, d + .014, rm, .006), rbox(w + .014, bodyH + .004, rw, rm, .006)); g.add(bands);
    const lid = new T.Group(); lid.position.y = bodyH - lidH * .4;
    const lm = rbox(w * 1.04, lidH, d * 1.04, mat, .03); lm.position.y = lidH / 2; lid.add(lm);
    const lb1 = rbox(rw, lidH + .006, d * 1.04 + .016, rm, .006), lb2 = rbox(w * 1.04 + .016, lidH + .006, rw, rm, .006); lb1.position.y = lb2.position.y = lidH / 2; lid.add(lb1, lb2);
    const b = bow(Math.min(w, d) * .95, rm); b.position.y = lidH + .005; lid.add(b);
    const glow = new T.PointLight("#ffcf6a", 0, 4, 2); glow.position.y = bodyH * .8; g.add(glow);
    // adentro: hueco oscuro y papel de seda arrugado que asoma al abrir
    const hole = new T.Mesh(new T.PlaneGeometry(w * .92, d * .92), new T.MeshStandardMaterial({ color: "#3b2418", roughness: 1 })); hole.rotation.x = -Math.PI / 2; hole.position.y = bodyH + .003; g.add(hole);
    const tissue = new T.Group(); tissue.position.y = bodyH; tissue.scale.setScalar(.001); g.add(tissue);
    const tcol = ["#fff7ea", "#f7dca0", "#fff7ea", "#f4c9c4", "#fff7ea"];
    for (let k = 0; k < 5; k++) {
      const geo = new T.IcosahedronGeometry(Math.min(w, d) * .26, 2), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const f = .75 + Math.random() * .5; p.setXYZ(i, p.getX(i) * f, p.getY(i) * f * .55, p.getZ(i) * f); }
      geo.computeVertexNormals();
      const s = new T.Mesh(geo, new T.MeshPhysicalMaterial({ color: tcol[k], roughness: .75, sheen: .6, sheenColor: new T.Color("#ffffff"), transmission: .15, thickness: .1, side: T.DoubleSide }));
      const a = k / 5 * 6.28; s.position.set(Math.cos(a) * w * .2, .05 + (k % 2) * .06, Math.sin(a) * d * .2); s.rotation.set(Math.random(), Math.random() * 6, Math.random() * .6); tissue.add(s);
    }
    g.add(lid); shade(g);
    return { g, lid, bow: b, bands, glow, tissue, h, lidY: lid.position.y, open: 0 };
  }

  // chispas doradas
  const spr = tex((x, s) => { const gr = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.25, "rgba(255,224,140,.9)"); gr.addColorStop(1, "rgba(255,200,90,0)"); x.fillStyle = gr; x.fillRect(0, 0, s, s); }, 64);
  const N = 260, pg = new T.BufferGeometry(), pos = new Float32Array(N * 3), vel = new Float32Array(N * 3), life = new Float32Array(N);
  pg.setAttribute("position", new T.BufferAttribute(pos, 3));
  const sparks = new T.Points(pg, new T.PointsMaterial({ size: .12, map: spr, transparent: true, depthWrite: false, blending: T.AdditiveBlending, color: "#ffe2a0" }));
  sparks.frustumCulled = false; scene.add(sparks); pos.fill(999);
  function burst(at, n = 120, up = 3.2) {
    let k = 0; for (let i = 0; i < N && k < n; i++) if (life[i] <= 0) { k++; life[i] = 1 + Math.random() * .8;
      pos[i * 3] = at.x + (Math.random() - .5) * .3; pos[i * 3 + 1] = at.y; pos[i * 3 + 2] = at.z + (Math.random() - .5) * .3;
      const a = Math.random() * 6.28, r = Math.random() * 1.4; vel[i * 3] = Math.cos(a) * r; vel[i * 3 + 1] = up * (.6 + Math.random() * .7); vel[i * 3 + 2] = Math.sin(a) * r; }
  }

  // escena
  const world = new T.Group(); scene.add(world);
  const gifts = [], blinkers = [];
  const PAL = { red: "#c62f36", cream: "#f6efe2", gold: "#d8a842", green: "#1f6b4a", navy: "#1d2f5c", blush: "#f3c4c0" };
  if (single) {
    const one = gift({ w: 1.5, h: 1.35, d: 1.5, mat: paper(P.stars(opts.paper || PAL.red, "#f3d58a"), 1.2), rib: PAL.gold });
    world.add(one.g); gifts.push(one);
  } else {
    // arbolito
    const tree = new T.Group(); tree.position.set(-.2, 0, -2.1);
    const needle = new T.MeshPhysicalMaterial({ color: "#16492f", roughness: .85, bumpMap: noise, bumpScale: 3, sheen: .35, sheenColor: new T.Color("#4f9a6c"), flatShading: false });
    const trunk = new T.Mesh(new T.CylinderGeometry(.16, .2, .6, 20), new T.MeshStandardMaterial({ color: "#6b4528", roughness: .9 })); trunk.position.y = .3; tree.add(trunk);
    // cada piso es un cono con ramas: crestas alrededor y puntas caídas en el borde
    const tier = (r, hh) => { const geo = new T.ConeGeometry(r, hh, 96, 8, true), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), k = (hh / 2 - y) / hh;
        const ridge = 1 + .09 * Math.sin(a * 16) * k + .05 * Math.sin(a * 37 + y * 9) * k, droop = k > .92 ? -.07 * Math.abs(Math.sin(a * 8)) : 0;
        p.setXYZ(i, x * ridge, y + droop, z * ridge); }
      geo.computeVertexNormals(); return geo; };
    [[1.5, 1.3, .55], [1.22, 1.15, 1.25], [.94, 1, 1.9], [.62, .85, 2.5]].forEach(([r, hh, y]) => { const c = new T.Mesh(tier(r, hh), needle); c.position.y = y + hh / 2 - .05; tree.add(c);
      const cap = new T.Mesh(new T.CircleGeometry(r * .98, 48), needle); cap.rotation.x = Math.PI / 2; cap.position.y = y - .05; tree.add(cap); });
    // guirnalda de luces: cable en espiral, foquitos con halo y luz cálida real adentro del árbol
    const halo = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.25, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
    const bulbCols = ["#ffb347", "#ff5b5b", "#fff1c1", "#7fd1ff", "#ff9ecb", "#9dff9a"];
    const spiral = (t) => { const y = .62 + t * 2.55, r = 1.42 * (1 - t * .84) + .07, a = t * 6.28 * 5.2; return new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); };
    const wirePts = Array.from({ length: 260 }, (_, i) => spiral(i / 259));
    tree.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(wirePts), 520, .008, 6), new T.MeshStandardMaterial({ color: "#1c2a1f", roughness: .6 })));
    const NB = 78;
    for (let i = 0; i < NB; i++) {
      const t = (i + .5) / NB, pos = spiral(t), col = bulbCols[i % bulbCols.length];
      const m = new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 2.4, roughness: .25 });
      const b = new T.Mesh(new T.SphereGeometry(.034, 12, 10), m); b.scale.y = 1.35; b.position.copy(pos); tree.add(b);
      const sp = new T.Sprite(new T.SpriteMaterial({ map: halo, color: col, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: .9 }));
      sp.scale.setScalar(.34); sp.position.copy(pos); tree.add(sp);
      blinkers.push({ m, sp, ph: i * .55, i });
    }
    [[0, 1.1, 0, "#ffb15c"], [0, 2.1, 0, "#ffd08a"]].forEach(([x, y, z, c]) => { const l = new T.PointLight(c, 1.2, 3.2, 2); l.position.set(x, y, z); tree.add(l); blinkers.push({ light: l, ph: y }); });
    // estrella que brilla
    const starHalo = new T.Sprite(new T.SpriteMaterial({ map: halo, color: "#ffd66b", blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: .9 })); starHalo.scale.setScalar(1.1); starHalo.position.y = 3.55; tree.add(starHalo); blinkers.push({ sp: starHalo, star: true, ph: 0 });
    [[.95, 1, .5, PAL.red], [-.8, 1.4, .55, PAL.gold], [.4, 2.1, .62, "#d9dde4"], [-.45, 2.45, .4, PAL.red], [.75, 1.6, -.4, PAL.gold]].forEach(([x, y, z, c]) => {
      const o = new T.Mesh(new T.SphereGeometry(.1, 24, 18), new T.MeshPhysicalMaterial({ color: c, metalness: .9, roughness: .15, clearcoat: 1 })); o.position.set(x, y, z); tree.add(o); });
    const sh = new T.Shape(); for (let k = 0; k < 10; k++) { const q = k % 2 ? .1 : .24, t = k * Math.PI / 5 + Math.PI / 2; k ? sh.lineTo(Math.cos(t) * q, Math.sin(t) * q) : sh.moveTo(Math.cos(t) * q, Math.sin(t) * q); }
    const star = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: .06, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 3 }), new T.MeshPhysicalMaterial({ color: "#f2c552", metalness: 1, roughness: .2, emissive: "#ffb733", emissiveIntensity: .5 }));
    star.position.set(0, 3.42, -.03); tree.add(star); tree.userData.star = star;
    shade(tree); world.add(tree);
    const conf = [
      { w: 1.25, h: .95, d: 1.05, x: -1.05, z: .2, ry: .35, mat: paper(P.stripes(PAL.cream, PAL.red), 1.3), rib: PAL.gold },
      { w: .62, h: .5, d: .62, x: -1.0, z: .22, y: .95, ry: .95, mat: foil("#e0b04a"), rib: PAL.red },
      { w: .9, h: .72, d: .9, x: .45, z: .75, ry: -.45, mat: foil("#2f7a55"), rib: PAL.cream },
      { w: .78, h: 1.22, d: .78, x: 1.35, z: -.25, ry: .25, mat: paper(P.dots(PAL.navy, "#f2d08a"), 1), rib: "#f5ead6" },
      { w: .7, h: .52, d: .7, x: -.15, z: 1.35, ry: .8, mat: paper(P.plaid("#b9282f", "#1f5e40", "#f3d58a"), .9), rib: PAL.gold },
      { w: 1.0, h: .78, d: .95, x: .2, z: -.55, ry: -.15, mat: paper(P.stars(PAL.blush, "#ffffff"), 1.1), rib: PAL.red },
    ];
    conf.forEach((c) => { const o = gift(c); o.g.position.set(c.x, c.y || 0, c.z); o.g.rotation.y = c.ry; world.add(o.g); gifts.push(o); });
  }

  // cámara según el tamaño
  let W = 1, H = 1;
  function fit() {
    const r = canvas.parentElement.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false); camera.aspect = W / H;
    const far = camera.aspect < .9 ? 1.35 : 1;
    if (single) { camera.position.set(0, 2.2 * far, 5.6 * far); camera.lookAt(0, .75, 0); }
    else { camera.position.set(0, 2.6, 8.6 * far); camera.lookAt(0, 1.15, 0); }
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(fit); ro.observe(canvas.parentElement); fit();

  // animaciones
  const tweens = [];
  const tw = (dur, fn, delay = 0) => new Promise((res) => tweens.push({ t: -delay, dur, fn, res }));
  const ease = { out: (x) => 1 - Math.pow(1 - x, 3), back: (x) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }, io: (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2 };
  const wpos = (o) => o.g.localToWorld(new T.Vector3(0, o.h * .9, 0));
  async function popOpen(o, i) {
    if (o.busy) return; o.busy = true; opts.onOpen?.(i);
    const ly = o.lidY, b0 = o.bow.rotation.y;
    burst(wpos(o), 70, 2.6);
    await tw(.55, (p) => { const e = ease.back(p); o.lid.position.y = ly + e * .85; o.lid.rotation.z = Math.sin(p * 3.1) * .25; o.bow.rotation.y = b0 + e * 3.2; o.glow.intensity = e * 5; o.tissue.scale.setScalar(Math.max(.001, e)); });
    await tw(1.2, () => {});
    await tw(.6, (p) => { const e = ease.io(p); o.lid.position.y = ly + (1 - e) * .85; o.lid.rotation.z = (1 - e) * .1; o.glow.intensity = (1 - e) * 5; o.tissue.scale.setScalar(Math.max(.001, 1 - e)); });
    o.busy = false;
  }
  async function bigOpen() {
    const o = gifts[0]; if (o.busy || o.open) return; o.busy = true; o.open = 1;
    tw(.45, (p) => { const e = ease.out(p); o.bands.scale.set(1 - e, 1, 1 - e); o.lid.children.slice(1, 3).forEach((m) => m.scale.set(1, 1 - e, 1)); });
    await tw(.5, (p) => { const e = ease.back(p); o.bow.scale.setScalar(o.bow.userData.s0 * (1 + e * .5)); o.bow.position.y = .25 + e * .5; o.bow.rotation.y = e * 4; });
    tw(.5, (p) => { o.bow.position.y = .75 + p * 2; o.bow.scale.setScalar(o.bow.userData.s0 * 1.5 * (1 - p)); });
    burst(wpos(o), 160, 4.2);
    setTimeout(() => opts.onOpen?.(0), 650);
    await tw(1.1, (p) => { const e = ease.out(p); o.lid.position.y = o.lidY + e * 3.2; o.lid.position.x = e * 1.4; o.lid.rotation.z = -e * 1.1; o.lid.rotation.x = e * .5; o.glow.intensity = e * 9; o.tissue.scale.setScalar(Math.max(.001, ease.back(Math.min(1, p * 1.4)) * 1.15)); o.tissue.position.y = o.lidY + .02 + e * .12; });
    for (let k = 0; k < 4; k++) setTimeout(() => burst(wpos(o), 50, 3.5), k * 380);
    o.busy = false;
  }
  if (single) gifts[0].bow.userData.s0 = gifts[0].bow.scale.x;

  // arrastrar para girar, tocar para abrir
  let rotY = single ? .5 : -.25, velY = 0, drag = null, auto = true;
  const ray = new T.Raycaster(), ndc = new T.Vector2();
  canvas.style.touchAction = "pan-y";
  canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, r: rotY, moved: 0, id: e.pointerId }; auto = false; });
  addEventListener("pointermove", (e) => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(e.clientY - drag.y)); if (Math.abs(dx) > 6) { const n = drag.r + dx * .008; velY = n - rotY; rotY = n; } });
  addEventListener("pointerup", (e) => {
    if (!drag || e.pointerId !== drag.id) return; const tap = drag.moved < 8; drag = null; setTimeout(() => (auto = true), 2500);
    if (!tap) return;
    const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(gifts.map((o) => o.g), true)[0]; if (!hit) return;
    const i = gifts.findIndex((o) => { let p = hit.object; while (p) { if (p === o.g) return true; p = p.parent; } return false; });
    if (i >= 0) single ? bigOpen() : popOpen(gifts[i], i);
  });

  // bucle
  let visible = true, last = performance.now(), run = true;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }); io.observe(canvas);
  function loop(now) {
    if (!run) return; requestAnimationFrame(loop);
    const dt = Math.min(.05, (now - last) / 1000); last = now; if (!visible) return;
    if (!drag) { velY *= .92; rotY += velY;
      if (auto && !still) { if (single) rotY += dt * .25;
        /* la pila (árbol + regalos) no gira entera: se mece de frente y, si la arrastraron, vuelve sola a su lugar */
        else { const home = -.25 + Math.sin(now / 1000 * .35) * .32, d = Math.atan2(Math.sin(home - rotY), Math.cos(home - rotY)); rotY += d * Math.min(1, dt * 1.6); } } }
    world.rotation.y += (rotY - world.rotation.y) * .12;
    const t = now / 1000;
    for (const b of blinkers) {
      if (b.light) { b.light.intensity = (night ? 2 : 1) * (.85 + .15 * Math.sin(t * 3 + b.ph)); continue; }
      if (b.star) { b.sp.material.opacity = .6 + .35 * Math.sin(t * 2); b.sp.scale.setScalar(1 + .12 * Math.sin(t * 2)); continue; }
      // ola que recorre la guirnalda + titileo suave
      const k = .5 + .5 * Math.sin(t * 2.6 - b.i * .35), f = .25 + .75 * k * (.85 + .15 * Math.sin(t * 17 + b.ph));
      b.m.emissiveIntensity = .6 + 2.6 * f; b.sp.material.opacity = (night ? .35 : .18) + (night ? .65 : .5) * f; b.sp.scale.setScalar((night ? .3 : .22) + .14 * f);
    }
    const tree = world.children.find((c) => c.userData.star); if (tree) tree.userData.star.rotation.y = Math.sin(t * .8) * .5;
    if (single) { const o = gifts[0]; if (!o.open && !still) { const k = (t % 3.2); o.g.rotation.z = k < .6 ? Math.sin(k * 26) * .05 * (1 - k / .6) : 0; o.g.position.y = Math.abs(Math.sin(t * 1.4)) * .04; } }
    for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += dt; if (w.t < 0) continue; const p = Math.min(1, w.t / w.dur); w.fn(p); if (p >= 1) { tweens.splice(i, 1); w.res(); } }
    let any = false;
    for (let i = 0; i < N; i++) if (life[i] > 0) { any = true; life[i] -= dt * .7; vel[i * 3 + 1] -= dt * 3.2;
      pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] += vel[i * 3 + 1] * dt; pos[i * 3 + 2] += vel[i * 3 + 2] * dt; if (life[i] <= 0 || pos[i * 3 + 1] < 0) { life[i] = 0; pos[i * 3 + 1] = 999; } }
    if (any) pg.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(loop);

  function setNight(n) { night = n; hemi.intensity = n ? .3 : .55; key.intensity = n ? 1.5 : 2.4; key.color.set(n ? "#ffe2b8" : "#fff0da"); renderer.toneMappingExposure = n ? .95 : 1.05; ground.material.opacity = n ? .35 : .2; }
  setNight(night);
  return { open: () => (single ? bigOpen() : popOpen(gifts[0], 0)), setNight, destroy() { run = false; ro.disconnect(); io.disconnect(); renderer.dispose(); } };
};
