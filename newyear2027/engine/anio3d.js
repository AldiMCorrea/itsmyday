/* "2027" en globos dorados, champán y copas, hecho con código (Three.js). Reemplaza a Gifts3D en la portada de Año Nuevo.
   Tocar = descorchar. */
window.Gifts3D = async function (canvas, opts = {}) {
  const T = await import("three"), { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 60), world = new T.Group(); scene.add(world);
  scene.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), .02).texture;
  const key = new T.DirectionalLight("#fff0d0", 2.6); key.position.set(3, 5, 6); const rose = new T.PointLight("#ff8fa8", 14, 12), blue = new T.PointLight("#7aa8ff", 16, 12); rose.position.set(-3.2, 1, 3); blue.position.set(3.4, 4, 1.5); scene.add(key, rose, blue);

  // números inflados: tubos con puntas redondas
  const foil = new T.MeshPhysicalMaterial({ color: "#e6b34d", metalness: 1, roughness: .16, clearcoat: .6, clearcoatRoughness: .12 }), r = .215;
  const V = (p) => p.map(([x, y]) => new T.Vector3(x, y, 0));
  const tube = (g, pts, closed) => { const c = pts.length === 2 ? new T.LineCurve3(...V(pts)) : new T.CatmullRomCurve3(V(pts), closed, "centripetal"); g.add(new T.Mesh(new T.TubeGeometry(c, 90, r, 28, !!closed), foil)); if (!closed) for (const p of [pts[0], pts.at(-1)]) { const s = new T.Mesh(new T.SphereGeometry(r, 28, 20), foil); s.position.set(p[0], p[1], 0); g.add(s); } };
  const digit = (n) => { const g = new T.Group();
    if (n === 2) { tube(g, [[-.4, .45], [-.3, .7], [0, .8], [.33, .66], [.38, .32], [.1, -.15], [-.4, -.76]]); tube(g, [[-.4, -.76], [.44, -.76]]); }
    if (n === 0) tube(g, Array.from({ length: 16 }, (_, i) => [Math.cos(i / 16 * 6.283) * .42, Math.sin(i / 16 * 6.283) * .78]), true);
    if (n === 7) { tube(g, [[-.42, .76], [.42, .76]]); tube(g, [[.42, .76], [.12, .05], [-.1, -.78]]); }
    return g; };
  const digits = [[2, -.68, 3.35], [0, .68, 3.35], [2, -.68, 1.28], [7, .68, 1.28]].map(([n, x, y], i) => { const g = digit(n); g.position.set(x, y, i % 2 ? -.1 : .05); g.userData = { x, y, ph: i * 1.3 }; world.add(g); return g; });

  // botella
  const lathe = (p, m, s = 56) => new T.Mesh(new T.LatheGeometry(p.map(([x, y]) => new T.Vector2(x, y)), s), m);
  const bottle = new T.Group(); bottle.position.set(1.28, 0, 1.15); bottle.rotation.z = -.1; world.add(bottle);
  bottle.add(lathe([[0, 0], [.3, 0], [.34, .04], [.34, .95], [.31, 1.12], [.2, 1.34], [.13, 1.52], [.115, 1.8]], new T.MeshPhysicalMaterial({ color: "#12301f", roughness: .08, clearcoat: 1, metalness: .15 })));
  bottle.add(lathe([[.205, 1.33], [.14, 1.51], [.125, 1.78], [.14, 1.8], [.14, 1.86], [.11, 1.87]], foil));
  const lc = document.createElement("canvas"); lc.width = 1024; lc.height = 320; const lx = lc.getContext("2d"); lx.fillStyle = "#fbf3df"; lx.fillRect(0, 0, 1024, 320); lx.strokeStyle = "#b98a2e"; lx.lineWidth = 8; lx.strokeRect(-20, 16, 1064, 288); lx.fillStyle = "#2a2012"; lx.textAlign = "center"; lx.font = "italic 500 150px Playfair Display, Georgia, serif"; for (const x of [256, 768]) lx.fillText("2027", x, 185); lx.font = "600 40px Outfit, sans-serif"; for (const x of [256, 768]) lx.fillText("BRUT", x, 256);
  const lt = new T.CanvasTexture(lc); lt.colorSpace = T.SRGBColorSpace; lt.anisotropy = 8; const lab = new T.Mesh(new T.CylinderGeometry(.345, .345, .5, 56, 1, true), new T.MeshStandardMaterial({ map: lt, roughness: .7 })); lab.position.y = .52; lab.rotation.y = -Math.PI / 2 - .12; bottle.add(lab);
  const cork = lathe([[0, 0], [.085, 0], [.085, .12], [.13, .16], [.14, .25], [.1, .31], [0, .32]], new T.MeshStandardMaterial({ color: "#c99a62", roughness: .9 }), 32); cork.position.y = 1.8; bottle.add(cork);

  // copas con burbujas
  const glass = new T.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: .26, roughness: .03, clearcoat: 1, side: T.DoubleSide, depthWrite: false }), wine = new T.MeshPhysicalMaterial({ color: "#f0b850", transparent: true, opacity: .72, roughness: .1, emissive: "#8a5a10", emissiveIntensity: .35, depthWrite: false });
  const cups = [[-1.42, .95, .07], [-.98, 1.5, -.07]].map(([x, z, a]) => { const g = new T.Group(); g.add(lathe([[0, .02], [.27, .02], [.27, .04], [.03, .08], [.025, .55], [.09, .64], [.16, .85], [.175, 1.2], [.155, 1.45]], glass)); const w = lathe([[0, .64], [.08, .65], [.145, .85], [.16, 1.18], [0, 1.18]], wine); g.add(w); g.position.set(x, 0, z); g.rotation.z = a; world.add(g); return g; });
  const dot = (() => { const c = document.createElement("canvas"); c.width = c.height = 32; const x = c.getContext("2d"), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, "#fff"); g.addColorStop(.5, "#ffffffbb"); g.addColorStop(1, "#fff0"); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new T.CanvasTexture(c); })();
  const pts = (n, size, color) => { const g = new T.BufferGeometry(), a = new Float32Array(n * 3).fill(999); g.setAttribute("position", new T.BufferAttribute(a, 3)); const p = new T.Points(g, new T.PointsMaterial({ size, map: dot, color, transparent: true, depthWrite: false })); p.frustumCulled = false; return [p, a, g.attributes.position]; };
  const bub = cups.map((c) => { const [p, a, at] = pts(22, .035, "#fff6dc"); for (let i = 0; i < 22; i++) { const q = Math.random() * 6.3, d = Math.random() * .1; a.set([Math.cos(q) * d, .68 + Math.random() * .5, Math.sin(q) * d], i * 3); } c.add(p); return [a, at]; });
  const N = 900, [foam, fa, fat] = pts(N, .1, "#fffaf0"), fv = new Float32Array(N * 3), fl = new Float32Array(N); world.add(foam); let fi = 0;
  // espuma espesa: bolitas que asoman por el pico, se hinchan y chorrean pegadas a la botella
  const M = 260, crema = new T.InstancedMesh(new T.IcosahedronGeometry(1, 2), new T.MeshPhysicalMaterial({ color: "#fffdf6", roughness: .55, sheen: 1, sheenColor: new T.Color("#fff"), emissive: "#fff3dc", emissiveIntensity: .22 }), M); crema.frustumCulled = false; bottle.add(crema);
  const cr = Array.from({ length: M }, () => ({ t: 0 })), mx = new T.Matrix4(), q0 = new T.Quaternion(), vp = new T.Vector3(), vs = new T.Vector3(), PF = [[1.95, .05], [1.87, .13], [1.8, .135], [1.52, .14], [1.34, .21], [1.12, .32], [.95, .345], [0, .345]]; let ci = 0, debt = 0;
  const radio = (y) => { for (let i = 1; i < PF.length; i++) if (y >= PF[i][0]) { const [a, ra] = PF[i - 1], [b, rb] = PF[i], k = Math.min(1, (a - y) / (a - b)); return ra + (rb - ra) * Math.max(0, k); } return .345; };
  for (let i = 0; i < M; i++) crema.setMatrixAt(i, mx.makeScale(0, 0, 0));

  // descorchar
  let popT = -1; const tip = new T.Vector3();
  function pop() { if (popT >= 0) return; popT = 0; opts.onOpen?.(0); window.SKIN?.pop?.(); }
  let rot = 0, vel = 0, drag = null; canvas.style.touchAction = "pan-y";
  const ac = new AbortController(), on = (el, t, f) => el.addEventListener(t, f, { signal: ac.signal });
  on(canvas, "pointerdown", (e) => { drag = { x: e.clientX, r: rot, m: 0 }; }); on(window, "pointermove", (e) => { if (!drag) return; const d = e.clientX - drag.x; drag.m = Math.max(drag.m, Math.abs(d)); rot = drag.r + d * .007; }); on(window, "pointerup", () => { if (drag && drag.m < 8) pop(); drag = null; }); on(window, "pointercancel", () => { drag = null; });

  const ro = new ResizeObserver(size); function size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; const t = Math.tan(14 * Math.PI / 180), d = Math.max(4.75 / 2 / t, 3.9 / 2 / t / cam.aspect) + .7; cam.position.set(0, 2.5, d); cam.lookAt(0, 2.08, 0); cam.updateProjectionMatrix(); } ro.observe(canvas); size();
  let vis = true, run = true, last = performance.now(); const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(canvas);
  function loop(now) { if (!run) return; requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000), t = now / 1000; last = now; if (!vis) return;
    if (!drag) rot += (0 - rot) * Math.min(1, dt * 1.5); world.rotation.y = rot + (still ? -.12 : Math.sin(t * .5) * .2);
    if (!still) digits.forEach((g) => { const { x, y, ph } = g.userData; g.position.y = y + Math.sin(t * 1.1 + ph) * .05; g.rotation.set(Math.sin(t * .8 + ph) * .05, Math.sin(t * .7 + ph) * .16, Math.sin(t * .9 + ph) * .035); });
    if (!still) for (const [a, at] of bub) { for (let i = 1; i < a.length; i += 3) { a[i] += dt * .22; if (a[i] > 1.18) a[i] = .68; } at.needsUpdate = true; }
    if (popT >= 0) { popT += dt; const p = popT;
      if (p < .5) bottle.rotation.z = -.1 + Math.sin(p * 60) * .035;
      else { const k = p - .5; bottle.rotation.z = -.1; cork.position.y = 1.8 + k * 6 - k * k * 1.4; cork.rotation.z = k * 9; cork.visible = k < 1.6;
        if (k < 2.6) { tip.set(0, 1.9, 0); bottle.localToWorld(tip); world.worldToLocal(tip); const f = k < .9 ? 1 : 1 - (k - .9) / 1.7; // chorro fuerte que se va calmando
          debt += dt * (520 * f + 40); while (debt > 1) { debt--; const i = fi++ % N, w = .35 + .75 * f; fa.set([tip.x + (Math.random() - .5) * .1, tip.y, tip.z + (Math.random() - .5) * .1], i * 3); fv.set([(Math.random() - .5) * w * 1.5 + .12, (1 + 3.4 * f) * (.55 + Math.random() * .6), (Math.random() - .5) * w * 1.5], i * 3); fl[i] = 1; }
          for (let j = 0; j < 3; j++) if (Math.random() < dt * 60 * (.35 + .5 * f)) Object.assign(cr[ci++ % M], { t: .001, d: 2 + Math.random() * 1.5, a: Math.random() * 6.283, y: 1.9 + Math.random() * .1, v: .12 + Math.random() * .5, s: .045 + Math.random() * .055 }); } }
      if (p > 6) { popT = -1; cork.visible = true; cork.position.y = 1.8; cork.rotation.z = 0; } }
    for (let i = 0; i < M; i++) { const c = cr[i]; if (!c.t) continue; c.t += dt; c.y -= dt * c.v * Math.min(1, c.t * 1.6); const k = c.t / c.d, ra = radio(c.y) + c.s * .25, z = k >= 1 || c.y < .04 ? 0 : c.s * Math.min(1, c.t * 7) * (k > .7 ? (1 - k) / .3 : 1); if (!z) c.t = 0;
      crema.setMatrixAt(i, mx.compose(vp.set(Math.cos(c.a) * ra, c.y, Math.sin(c.a) * ra), q0, vs.setScalar(z))); } crema.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < N; i++) if (fl[i] > 0) { fl[i] -= dt * .8; fv[i * 3 + 1] -= dt * 5; for (let k = 0; k < 3; k++) fa[i * 3 + k] += fv[i * 3 + k] * dt; if (fl[i] <= 0) fa[i * 3 + 1] = 999; } fat.needsUpdate = true;
    R.render(scene, cam); }
  requestAnimationFrame(loop);
  const setNight = (n) => { R.toneMappingExposure = n ? 1.05 : 1.2; scene.environmentIntensity = n ? .85 : 1.15; key.intensity = n ? 2.2 : 3; }; setNight(!!opts.night);
  return { open: pop, setNight, destroy() { run = false; ac.abort(); ro.disconnect(); io.disconnect(); R.dispose(); } };
};
