/* Los personajes de las fiestas de fin de año para la portada: Papá Noel y el 2027 en globos dorados */
window.santaDoll = (K) => {
  const { T, G, at, ball, caps, lathe, box, felt, gloss, eyes, blush, dark } = K, PI = Math.PI, S = Math.sin, Co = Math.cos, red = felt("#d3202c"), fur = felt("#fbf7f2"), skin = felt("#efbd9c"), black = gloss("#1c1a1d"), gold = new T.MeshStandardMaterial({ color: "#e3ae45", metalness: .9, roughness: .25 }), arms = [], legs = [], eye = eyes(.16, .03, .39, .055);
  const head = G(ball(skin, .43, 0, 0, 0, 1.05, .97, .96), eye, blush(.28, -.08, .33), ball(felt("#e79a80"), .07, 0, -.05, .43));
  // barba, bigote y cejas
  for (let i = 0; i < 13; i++) { const a = -1.5 + i * .25; head.add(ball(fur, .15, S(a) * .42, -.2 - Co(a) * .16, .06 + Co(a) * .24)); }
  for (let i = 0; i < 7; i++) { const a = -.9 + i * .3; head.add(ball(fur, .15, S(a) * .3, -.4 - Co(a) * .12, .16 + Co(a) * .16)); }
  head.add(ball(fur, .17, 0, -.6, .26), ball(felt("#8a2f3c"), .055, 0, -.215, .455, 1.3, .7, .5));
  for (const d of [-1, 1]) head.add(at(ball(fur, .11, 0, 0, 0, 1.4, .62, .6), d * .115, -.135, .445, 0, 0, d * -.25), at(ball(fur, .08, 0, 0, 0, 1.2, .42, .5), d * .17, .165, .385, 0, 0, d * .12));
  // gorro caído hacia un costado
  for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2; head.add(ball(fur, .115, S(a) * .4, .25, Co(a) * .37 - .02)); }
  const hat = new T.CatmullRomCurve3([[0, .22, -.02], [.02, .5, -.03], [.12, .72, -.03], [.32, .78, 0], [.48, .62, .04]].map((p) => new T.Vector3(...p))); for (let i = 0; i <= 26; i++) { const u = i / 26, p = hat.getPoint(u); head.add(ball(red, .4 * Math.pow(1 - u, .85) + .055, p.x, p.y, p.z)); } head.add(ball(fur, .12, .5, .55, .05)); head.position.y = 1.5;
  const body = G(lathe(red, [[.001, 1.18], [.17, 1.15], [.33, 1.02], [.45, .8], [.47, .6], [.42, .4], [.41, .34], [.001, .33]]), lathe(black, [[.44, .68], [.482, .66], [.485, .59], [.45, .56]]), box(gold, .19, .16, .05, 0, .62, .475, 0, .02), box(black, .11, .08, .055, 0, .62, .48, 0, .01));
  for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2; body.add(ball(fur, .085, S(a) * .4, .36, Co(a) * .4)); } for (const [y, z] of [[.98, .355], [.88, .41], [.78, .445], [.48, .45]]) body.add(ball(fur, .075, 0, y, z, 1, 1, .5));
  for (const d of [-1, 1]) { const l = G(caps(red, .13, .16, 0, -.14, 0), ball(fur, .14, 0, -.24, 0, 1, .5, 1), caps(black, .12, .06, 0, -.32, 0), ball(black, .135, 0, -.41, .07, .95, .68, 1.4)); at(l, d * .18, .48, 0); legs.push(l); const a = G(caps(red, .105, .26, 0, -.16, 0), ball(fur, .125, 0, -.34, 0, 1, .55, 1), ball(black, .11, 0, -.44, 0)); at(a, d * .38, 1.0, 0); arms.push(a); body.add(l, a); }
  // bolsa de regalos al hombro
  const sack = felt("#8a5a35"); body.add(at(G(ball(sack, .34, 0, 0, 0, 1, 1.1, .85), ball(sack, .13, 0, .38, 0, 1.1, .7, 1), lathe(gold, [[.09, .33], [.115, .32], [.115, .28], [.09, .27]])), -.36, .82, -.36, 0, 0, .3));
  const g = G(body, head); g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); return { g, head, arms, legs, eye };
};
window.yearDoll = (K) => {
  const { T, G, at, ball, caps, lathe, gloss, felt } = K, PI = Math.PI, foil = new T.MeshPhysicalMaterial({ color: "#ffc648", metalness: .82, roughness: .22, emissive: "#6b3f00", emissiveIntensity: .55, clearcoat: .6, clearcoatRoughness: .12, envMapIntensity: 2.2 }), R = .2, arms = [], legs = [], black = gloss("#1c1a1d"), white = gloss("#ffffff"), body = G();
  const tube = (g, pts, closed) => { const V = pts.map(([x, y]) => new T.Vector3(x, y, 0)), c = V.length === 2 ? new T.LineCurve3(...V) : new T.CatmullRomCurve3(V, !!closed, "centripetal"); g.add(new T.Mesh(new T.TubeGeometry(c, 56, R, 20, !!closed), foil)); if (!closed) for (const p of [pts[0], pts.at(-1)]) g.add(ball(foil, R, p[0], p[1], 0)); };
  const digit = (n, x, y, z) => { const g = G(); if (n === 2) { tube(g, [[-.38, .42], [-.29, .64], [0, .74], [.32, .61], [.36, .3], [.1, -.13], [-.38, -.7]]); tube(g, [[-.38, -.7], [.42, -.7]]); } if (n === 0) tube(g, Array.from({ length: 14 }, (_, i) => [Math.cos(i / 14 * PI * 2) * .4, Math.sin(i / 14 * PI * 2) * .72]), true); if (n === 7) { tube(g, [[-.4, .7], [.4, .7]]); tube(g, [[.4, .7], [.12, .05], [-.08, -.72]]); } g.position.set(x, y, z); body.add(g); };
  digit(2, -.64, 3.05, .04); digit(0, .64, 3.05, -.04); digit(2, -.64, 1.2, -.02); digit(7, .64, 1.2, .06);
  // cara: ojos sobre el 20 y sonrisa en el medio
  const eye = G(); for (const d of [-1, 1]) eye.add(ball(white, .25, d * .4, 0, 0, 1, 1.12, .55), ball(black, .14, d * .37, -.02, .1, 1, 1.12, .5), ball(white, .045, d * .37 + .05, .06, .17)); eye.position.set(0, 3.12, .3); body.add(eye, at(new T.Mesh(new T.TorusGeometry(.3, .075, 12, 32, PI), black), 0, 2.72, .4, 0, 0, PI)); for (const d of [-1, 1]) body.add(ball(gloss("#ff7f8a"), .11, d * .76, 2.66, .24, 1.2, .8, .4));
  // bonete, brazos con copa y piernas
  body.add(at(G(lathe(felt("#d3202c"), [[.001, .85], [.14, .5], [.36, 0], [.34, -.01]]), ball(white, .13, 0, .88, 0), ...[0, 1, 2, 3, 4].map((i) => ball(white, .05, Math.sin(i * 1.3 - 2.4) * (.27 - (i % 3) * .07), .12 + (i % 3) * .19, Math.abs(Math.cos(i * 1.3 - 2.4)) * (.27 - (i % 3) * .07)))), .64, 3.93, 0, 0, 0, -.2));
  for (const d of [-1, 1]) { const a = G(caps(black, .07, .62, 0, -.36, 0), ball(white, .17, 0, -.78, 0)); at(a, d * 1.12, 2.1, 0); arms.push(a); const l = G(caps(black, .085, .5, 0, -.3, 0), ball(gloss("#d3202c"), .2, 0, -.66, .1, .95, .62, 1.45)); at(l, d * .42, .34, 0); legs.push(l); body.add(a, l); }
  const glass = new T.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: .35, roughness: .05 }), wine = gloss("#f7cf6a"); arms[1].add(at(G(lathe(glass, [[.17, .72], [.19, .45], [.12, .2], [.03, .12]]), lathe(wine, [[.001, .58], [.165, .57], [.165, .42], [.1, .2], [.001, .16]]), caps(glass, .022, .2, 0, 0, 0), ball(glass, .15, 0, -.16, 0, 1, .12, 1)), 0, -1.0, .1, PI));
  body.position.y = .42; const g = G(body); g.traverse((o) => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = true; } }); return { g, arms, legs, eye };
};
/* San Valentín: dos enamorados de la mano y un corazón que late. Todo en un grupo, para que al bailar no se suelten */
window.loveDolls = (K) => {
  const { T, C, G, at, ball, caps, lathe, felt, gloss, eyes, blush, ring: tor, dark, rose } = K, PI = Math.PI, S = Math.sin, Co = Math.cos, red = felt("#cf2340"), pink = felt("#f7a8b8"), cream = felt("#fff4ea"), jean = felt("#41598a");
  const doll = (she) => {
    const skin = felt(she ? "#f0c3a2" : "#dba67e"), hair = felt(she ? "#5b3222" : "#2b1f1c"), arms = [], legs = [], eye = eyes(.17, .01, .385, .062);
    const head = G(ball(skin, .43, 0, 0, 0, 1.05, .98, .96), eye, blush(.28, -.11, .31), ball(skin, .045, 0, -.06, .42), tor(dark, .085, .018, 0, -.12, .4, 0, 0, PI, PI));
    for (const d of [-1, 1]) if (!she) head.add(ball(skin, .085, d * .44, -.02, 0, .6, 1, .9));
    head.add(ball(hair, .46, 0, .08, -.08, 1.05, 1, .96));
    if (she) { // melena larga con flequillo y moño
      for (const d of [-1, 1]) head.add(at(ball(hair, .25, 0, 0, 0, 1.1, .6, .6), d * .2, .31, .26, .3, 0, d * -.45), at(ball(hair, .17, 0, 0, 0, .8, 2.1, .9), d * .41, -.22, -.02, 0, 0, d * .12), at(ball(red, .13, 0, 0, 0, 1.2, .8, .55), d * .13 + .24, .47, .16, .2, 0, d * .35 - .35)); head.add(ball(hair, .36, 0, -.24, -.2, 1.05, 1.15, .7), ball(red, .06, .24, .47, .19));
    } else for (let i = 0; i < 6; i++) head.add(at(ball(hair, .14, 0, 0, 0, 1, .7, 1.2), (i - 2.5) * .125, .43 - Math.abs(i - 2.5) * .035, .2, .4, 0, (2.5 - i) * .25 - .3));
    head.position.y = 1.52; const body = G();
    if (she) { body.add(lathe(red, [[.001, 1.17], [.12, 1.16], [.22, 1.08], [.245, .94], [.2, .8], [.3, .62], [.44, .42], [.43, .39], [.001, .4]]), tor(cream, .2, .022, 0, .8, 0, PI / 2)); for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2; body.add(ball(cream, .055, S(a) * .43, .41, Co(a) * .43, 1, .7, 1)); } }
    else { body.add(lathe(pink, [[.001, 1.18], [.14, 1.17], [.27, 1.08], [.315, .9], [.31, .66], [.3, .56], [.001, .55]]), tor(cream, .3, .03, 0, .57, 0, PI / 2), tor(cream, .15, .035, 0, 1.13, 0, PI / 2), at(corazon(gloss("#cf2340"), .15), 0, .88, .31, -.06)); }
    for (const d of [-1, 1]) { const l = she ? G(caps(skin, .085, .24, 0, -.18, 0), ball(cream, .1, 0, -.31, 0, 1, .5, 1), ball(gloss("#7a1026"), .11, 0, -.41, .05, .95, .65, 1.4)) : G(caps(jean, .115, .28, 0, -.2, 0), ball(cream, .125, 0, -.44, .06, .95, .62, 1.45)); at(l, d * .14, she ? .48 : .52, 0); legs.push(l);
      const a = G(caps(she ? red : pink, .082, .16, 0, -.1, 0), caps(she ? skin : pink, .072, .2, 0, -.26, 0), ball(skin, .088, 0, -.45, 0)); at(a, d * (she ? .26 : .31), 1.05, 0); arms.push(a); body.add(l, a); }
    return { g: G(body, head), head, arms, legs, eye };
  };
  function corazon(m, s) { const h = new T.Shape(); h.moveTo(0, -.9); h.bezierCurveTo(-.5, -.45, -1.05, -.05, -1.05, .42); h.bezierCurveTo(-1.05, .95, -.35, 1.1, 0, .5); h.bezierCurveTo(.35, 1.1, 1.05, .95, 1.05, .42); h.bezierCurveTo(1.05, -.05, .5, -.45, 0, -.9); const g = new T.ExtrudeGeometry(h, { depth: .2, bevelEnabled: true, bevelThickness: .28, bevelSize: .2, bevelSegments: 8, curveSegments: 18 }); g.translate(0, 0, -.1); const o = new T.Mesh(g, m); o.scale.setScalar(s); return G(o); }
  const her = doll(true), him = doll(false), heart = corazon(gloss("#e8203f"), .17); her.g.position.x = -.43; him.g.position.x = .43; him.g.scale.setScalar(1.05); heart.position.set(0, 2.24, .1);
  him.arms[1].add(at(G(at(rose("#d21c3a", .6), 0, .16, 0, .5), caps(felt("#4d7a4f"), .014, .3, 0, 0, 0)), 0, -.46, .1, PI / 2 - .2));
  const g = G(her.g, him.g, heart); g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  // t = tiempo, B = compás de la música
  const pose = (t, B, calm) => { const s = calm ? 0 : S(B), w = calm ? 0 : S(B / 2), sw = calm ? 0 : S(B / 2) * .22;
    her.arms[1].rotation.set(sw, 0, .29); him.arms[0].rotation.set(sw, 0, -.25); her.arms[0].rotation.set(-.15, 0, -.55 - s * .15); him.arms[1].rotation.set(-1.15 + s * .08, 0, .35);
    her.head.rotation.set(0, .38, -.17 + w * .05); him.head.rotation.set(.04, -.38, .17 + w * .05); [her, him].forEach((p, n) => { p.legs.forEach((l, i) => { l.rotation.x = calm ? 0 : S(B + i * PI) * .22; }); p.eye.scale.y = !calm && (t + n * 1.3) % 3.6 < .12 ? .12 : 1; });
    const k = calm ? 1 : 1 + Math.pow(Math.max(0, S(B)), 6) * .22; heart.scale.setScalar(k); heart.position.y = 2.24 + (calm ? 0 : S(t * 1.6) * .04); heart.rotation.y = calm ? 0 : S(t * 1.1) * .5; };
  return { g, pose, corazon, her, him, heart };
};
/* Banner de San Valentín: los enamorados bailan, llega un sobre volando, se abre, sale la carta y saltan corazones. Al tocarlos saltan y tiran más corazones */
window.mountLove = async function (host, { calm = false } = {}) {
  const K = addWedding(await loadToys()), { T, G, at, box, felt, gloss } = K, S = Math.sin, PI = Math.PI, L = loveDolls(K), r = new T.WebGLRenderer({ alpha: true, antialias: true }); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.06; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(22, 1, .1, 60), { k, f } = K.lights(); sc.environment = K.env(r); sc.environmentIntensity = .7; k.position.set(-3, 7, 6); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); Object.assign(k.shadow.camera, { left: -3, right: 3, top: 4, bottom: -2 }); k.shadow.normalBias = .03; k.shadow.radius = 6; const floor = new T.Mesh(new T.PlaneGeometry(20, 10), new T.ShadowMaterial({ color: "#2a0008", opacity: .45 })); floor.rotation.x = -PI / 2; floor.receiveShadow = true; sc.add(k, f, floor, L.g);
  // sobre: fondo, carta, frente en V y solapa con lacre de corazón
  const plano = (pts, m, d = .02) => { const h = new T.Shape(pts.map(([x, y]) => new T.Vector2(x, y))), o = new T.Mesh(new T.ExtrudeGeometry(h, { depth: d, bevelEnabled: true, bevelThickness: .008, bevelSize: .012, bevelSegments: 3 }), m); return o; };
  const crema = felt("#ffe9d8"), clara = felt("#fff6ec"), w = .5, h = .33, sobre = G(), carta = G(box(felt("#ffffff"), .88, .56, .012, 0, 0, 0, 0, .01), at(L.corazon(gloss("#e8203f"), .1), 0, .1, .02)), solapa = G(plano([[-w, 0], [w, 0], [0, -.4]], clara), at(L.corazon(gloss("#c4162f"), .085), 0, -.33, .06));
  for (const [y, a] of [[-.1, .5], [-.18, .34]]) carta.add(box(felt("#e9b7bd"), a, .022, .01, 0, y, .012, 0, .004)); const fondo = plano([[-w, -h], [w, -h], [w, h], [-w, h]], crema), frente = plano([[-w, -h], [w, -h], [w, h], [0, -.06], [-w, h]], crema); fondo.position.z = -.05; frente.position.z = .03; solapa.position.set(0, h, .058); sobre.add(fondo, carta, frente, solapa); sobre.traverse((o) => { if (o.isMesh) o.castShadow = true; }); sc.add(sobre);
  // corazones: suben despacio por detrás y saltan de la carta
  const cols = ["#ff5d78", "#ffc2cc", "#e8203f", "#ff8fa3"].map((c) => gloss(c)), hs = Array.from({ length: calm ? 9 : 34 }, (_, i) => { const o = L.corazon(cols[i % 4], 1); o.visible = false; sc.add(o); return { o, v: 0 }; }); let turno = 0;
  const lanza = (x, y, z, vx, vy, s, vida) => { const p = hs[turno++ % hs.length]; Object.assign(p, { x, y, z, vx, vy, s, vida, v: vida, f: Math.random() * 6 }); }, rafaga = (x, y, n) => { for (let i = 0; i < n; i++) lanza(x + (Math.random() - .5) * .3, y, .35, (Math.random() - .3) * 1.5, 1.1 + Math.random() * 1.3, .05 + Math.random() * .06, 1.7 + Math.random()); };
  let vis = true, hop = 0, last = 0, ancho = 1.7, soplo = 0, ciclo = -1; const CX = .42, el = r.domElement, suave = (a, b, x) => { const q = Math.min(1, Math.max(0, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
  const mover = (t, dt) => { // vuelta de 8 segundos
    const q = calm ? 4 : t % 8, n = Math.floor(t / 8), ll = suave(0, 1.5, q), va = suave(6.7, 8, q), ab = suave(1.6, 2.2, q) - suave(5.6, 6.2, q), sa = suave(2.1, 2.9, q) - suave(4.9, 5.6, q), X = -ancho + .62;
    sobre.position.set(X - (1 - ll) * 2.2 + va * 1.2, 1.12 + S(ll * PI) * .7 + va * 2.6 + S(t * 2.2) * .05, .5 - va * 1.6); sobre.rotation.set(-.08, .22 + (1 - ll) * 2 - va * .8, .1 + S(t * 1.7) * .07 + (1 - ll) * .8 - va * .5); solapa.rotation.x = -ab * PI * .96; solapa.position.z = ab > .5 ? -.045 : .058; carta.position.set(0, sa * .5, -.005); sobre.scale.setScalar(.88 - va * .4);
    if (!calm && q > 2.5 && ciclo !== n) { ciclo = n; rafaga(X, 1.6, 12); hop = Math.max(hop, .55); }
    if (!calm && (soplo -= dt) < 0) { soplo = .42; lanza((Math.random() * 2 - 1) * ancho, -.1, -.7 - Math.random() * .5, 0, .55 + Math.random() * .3, .05 + Math.random() * .07, 5); }
    for (const p of hs) { if (!(p.v > 0)) { p.o.visible = false; continue; } p.v -= dt; p.x += (p.vx + S(p.f + t * 2) * .12) * dt; p.y += p.vy * dt; p.vx *= 1 - dt; if (p.vida < 4) p.vy -= dt * .35; const e = Math.min(1, (p.vida - p.v) * 4, p.v * 1.6); p.o.visible = e > .01; p.o.position.set(p.x, p.y, p.z); p.o.rotation.set(0, S(t * 1.4 + p.f) * .8, S(t + p.f) * .25); p.o.scale.setScalar(Math.max(.001, p.s * e)); } };
  const draw = (now, dt) => { const t = calm ? .6 : now / 1000, B = t * 4.1, b = calm ? 0 : Math.abs(S(B / 2)), sq = 1 - (1 - b) * (calm ? 0 : .05); L.pose(t, B, calm); L.g.position.set(CX, b * .12 + S(hop * PI) * .5, 0); L.g.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); L.g.rotation.set(0, calm ? 0 : S(B / 4) * .22, calm ? 0 : S(B / 2) * .04); mover(t, dt); r.render(sc, cam); };
  if (calm) hs.forEach((p, i) => lanza(-1.5 + i * .4, 1.9 + S(i * 2) * .5, -.7, 0, 0, .06 + (i % 3) * .02, 3)); 
  const size = () => { const W = host.clientWidth, H = host.clientHeight; if (!W || !H) return; r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(W, H, false); cam.aspect = W / H; const t = Math.tan(cam.fov * PI / 360), d = Math.max(1.5 / t, 1.66 / t / cam.aspect) + .6; ancho = Math.min(2.1, (d - .5) * t * cam.aspect); cam.position.set(0, 1.75, d); cam.lookAt(0, 1.3, 0); cam.updateProjectionMatrix(); if (calm) hs.forEach((p) => { p.v = 1.5; }); draw(performance.now(), 0); };
  host.replaceChildren(el); el.addEventListener("click", () => { hop = 1; if (!calm) rafaga(CX, 1.9, 14); }); new ResizeObserver(size).observe(host); new IntersectionObserver((es) => { vis = es.at(-1).isIntersecting; }).observe(host); size();
  if (!calm) requestAnimationFrame(function go(n) { requestAnimationFrame(go); const dt = Math.min(50, n - last) / 1000; last = n; if (!vis || document.hidden) return; hop = Math.max(0, hop - dt * 1.5); draw(n, dt); });
};
/* Página de la carta: cada uno entra caminando por su lado, se encuentran, se toman de la mano y aparece el corazón. Al tocarlos, caminan de nuevo */
window.mountEncuentro = async function (host, { calm = false } = {}) {
  const K = addWedding(await loadToys()), { T, felt, gloss } = K, S = Math.sin, PI = Math.PI, L = loveDolls(K), { her, him, heart } = L, r = new T.WebGLRenderer({ alpha: true, antialias: true }); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.06; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(20, 1, .1, 60), { k, f } = K.lights(); sc.environment = K.env(r); sc.environmentIntensity = .7; k.position.set(-3, 7, 6); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); Object.assign(k.shadow.camera, { left: -5, right: 5, top: 4, bottom: -2 }); k.shadow.normalBias = .03; k.shadow.radius = 6; const floor = new T.Mesh(new T.PlaneGeometry(24, 10), new T.ShadowMaterial({ color: "#2a0008", opacity: .45 })); floor.rotation.x = -PI / 2; floor.receiveShadow = true; sc.add(k, f, floor, L.g);
  const cols = ["#ff5d78", "#ffc2cc", "#e8203f", "#ff8fa3"].map((c) => gloss(c)), hs = Array.from({ length: 18 }, (_, i) => { const o = L.corazon(cols[i % 4], 1); o.visible = false; sc.add(o); return { o, v: 0 }; });
  const rampa = (a, b, x) => { const q = Math.min(1, Math.max(0, (x - a) / (b - a))); return q * q * (3 - 2 * q); }, IDA = 3.6, el = r.domElement; let ancho = 3, vis = true, t = 0, last = 0, salto = false;
  const draw = (dt) => {
    const lejos = ancho + .6, q = Math.min(1, t / IDA), an = 1 - (1 - q) * (1 - q * .25) * (1 - q * .1), camina = 1 - rampa(.86, 1, q), giro = rampa(IDA - .15, IDA + .55, t), junta = rampa(IDA + .3, IDA + .9, t), B = Math.max(0, t - IDA - 1) * 4.1, vida = rampa(IDA + 1, IDA + 1.8, t), paso = q * lejos * 6.2;
    L.pose(t, B, calm); // pose final: de la mano; se mezcla con la caminata
    [[her, -1, 1], [him, 1, 0]].forEach(([p, d, i]) => { p.g.position.set(d * (.43 + (lejos - .43) * (1 - an)), Math.abs(S(paso)) * .07 * camina, 0); p.g.rotation.y = -d * PI * .42 * (1 - giro); p.g.rotation.z = S(paso) * .04 * camina; const m = 1 - giro;
      p.legs.forEach((l, n) => { l.rotation.x = l.rotation.x * vida + S(paso + n * PI) * .75 * camina; });
      p.arms.forEach((a, n) => { const o = n ^ i ? 1 : junta, fx = a.rotation.x, fz = a.rotation.z; a.rotation.x = fx * (n === i ? o : 1 - m * (d < 0 ? 1 : .35)) - S(paso + n * PI) * .6 * camina * (d > 0 && n === 1 ? .15 : 1); a.rotation.z = n === i ? fz * o + (n ? 1 : -1) * .1 * (1 - o) : fz; });
      p.head.rotation.y *= giro; p.head.rotation.z *= giro; });
    const ap = rampa(IDA + .8, IDA + 1.25, t), re = ap < 1 ? ap * (1 + S(ap * PI) * .6) : 1; heart.visible = ap > .01; heart.scale.multiplyScalar(Math.max(.001, re)); heart.position.y -= (1 - ap) * .5; L.g.position.y = calm ? 0 : Math.abs(S(B / 2)) * .1 * vida; L.g.rotation.z = calm ? 0 : S(B / 2) * .035 * vida;
    if (ap > .5 && !salto) { salto = true; if (!calm) hs.forEach((p) => Object.assign(p, { x: (Math.random() - .5) * .4, y: 2.1, z: .2, vx: (Math.random() - .5) * 3, vy: .5 + Math.random() * 1.5, s: .05 + Math.random() * .07, v: 1.6 + Math.random(), f: Math.random() * 6 })); }
    for (const p of hs) { if (!(p.v > 0)) { p.o.visible = false; continue; } p.v -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - dt * 1.4; p.vy -= dt * .5; p.o.visible = true; p.o.position.set(p.x, p.y, p.z); p.o.rotation.set(0, S(t * 2 + p.f), S(t + p.f) * .3); p.o.scale.setScalar(Math.max(.001, p.s * Math.min(1, p.v * 1.6))); }
    r.render(sc, cam); };
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(w, h, false); cam.aspect = w / h; const n = Math.tan(cam.fov * PI / 360), d = Math.max(1.42 / n, 1.3 / n / cam.aspect) + .4; ancho = d * n * cam.aspect; cam.position.set(0, 1.7, d); cam.lookAt(0, 1.24, 0); cam.updateProjectionMatrix(); draw(0); }, otra = () => { if (!calm) { t = 0; salto = false; } };
  if (calm) t = IDA + 3; host.replaceChildren(el); el.addEventListener("click", otra); new ResizeObserver(size).observe(host); new IntersectionObserver((es) => { vis = es.at(-1).isIntersecting; }).observe(host); size();
  if (!calm) requestAnimationFrame(function go(n) { if (!el.isConnected) return r.dispose(); requestAnimationFrame(go); const dt = Math.min(50, n - last) / 1000; last = n; if (!vis || document.hidden) return; t += dt; if (t > 16) otra(); draw(dt); });
  return { otra };
};
