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
