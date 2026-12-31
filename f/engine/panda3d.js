/* Panda en 3D (diseño a medida): programa, lee, saca fotos, juega y fuma. Hecho con formas simples de Three.js. */
import * as THREE from "three";

export function panda3d(box) {
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; box.prepend(R.domElement);
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  S.add(new THREE.HemisphereLight(0xeaf5e4, 0x35291c, 1.5));
  const sol = new THREE.DirectionalLight(0xfff1dc, 2.2); sol.position.set(3, 6, 4); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); S.add(sol);
  const luz = new THREE.PointLight(0x8fdc7a, 3, 6); luz.position.set(-2, 1.5, 1); S.add(luz);
  const mats = {}, mat = (c, o = {}) => mats[c + JSON.stringify(o)] ||= new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, ...o });
  const PIEL = 0xdfa882, PELO = 0x15110f, REMERA = 0x4d6b47, PANT = 0x6b4a2b, OJOTA = 0x1c1c1c, TIRA = 0xc9a574;
  const malla = (g, c, p = S, o) => { const m = new THREE.Mesh(g, mat(c, o)); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; };
  const bola = (r, c, p, x = 0, y = 0, z = 0, e) => { const m = malla(new THREE.SphereGeometry(r, 24, 18), c, p); m.position.set(x, y, z); if (e) m.scale.set(...e); return m; };
  const caja = (w, h, d, c, p, x = 0, y = 0, z = 0, o) => { const m = malla(new THREE.BoxGeometry(w, h, d), c, p, o); m.position.set(x, y, z); return m; };
  const tubo = (r1, r2, h, c, p, x = 0, y = 0, z = 0) => { const m = malla(new THREE.CylinderGeometry(r1, r2, h, 24), c, p); m.position.set(x, y, z); return m; };
  const V = (a) => new THREE.Vector3(...a), UP = V([0, 1, 0]);
  // miembro: un tubo con puntas redondas entre dos puntos
  const miembro = (r1, r2, c) => { const g = new THREE.Group(); S.add(g); const t = tubo(r2, r1, 1, c, g), a = bola(r1, c, g), b = bola(r2, c, g);
    return (p, q) => { const d = q.clone().sub(p), l = d.length(); t.position.copy(p).addScaledVector(d, 0.5); t.scale.y = l; t.quaternion.setFromUnitVectors(UP, d.normalize()); a.position.copy(p); b.position.copy(q); }; };

  const piso = malla(new THREE.CylinderGeometry(1.7, 1.8, 0.12, 64), 0x16261b); piso.position.y = -0.06;
  const aro = malla(new THREE.TorusGeometry(1.72, 0.015, 8, 90), 0xa9d18e, S, { emissive: 0x6fae52 }); aro.rotation.x = Math.PI / 2;
  const puff = bola(0.55, 0x3a2a1c, S, 0, 0.22, -0.18, [1.15, 0.62, 1]);

  /* torso y cabeza (se mueven juntos) */
  const torso = new THREE.Group(); S.add(torso);
  tubo(0.34, 0.5, 0.82, REMERA, torso, 0, 0.4, 0).scale.z = 0.72;
  bola(0.34, REMERA, torso, 0, 0.8, 0, [1.12, 0.55, 0.75]);
  bola(0.5, REMERA, torso, 0, 0.02, 0, [1, 0.16, 0.72]);
  tubo(0.12, 0.13, 0.2, PIEL, torso, 0, 0.98, 0);
  const cabeza = new THREE.Group(); cabeza.position.set(0, 1.4, 0); torso.add(cabeza);
  bola(0.4, PIEL, cabeza, 0, 0, 0, [1, 1.04, 0.96]);
  for (const s of [-1, 1]) {
    bola(0.085, PIEL, cabeza, s * 0.4, -0.03, 0);
    bola(0.043, 0x17120f, cabeza, s * 0.14, 0.01, 0.37, [1, 1.25, 0.6]); bola(0.013, 0xffffff, cabeza, s * 0.14 + 0.014, 0.03, 0.398);
    caja(0.13, 0.026, 0.02, PELO, cabeza, s * 0.14, 0.11, 0.375).rotation.z = -s * 0.08;
    bola(0.06, 0xd98b72, cabeza, s * 0.23, -0.1, 0.31, [1, 0.6, 0.35]);
  }
  bola(0.05, 0xd49a75, cabeza, 0, -0.07, 0.39);
  const boca = malla(new THREE.TorusGeometry(0.085, 0.015, 8, 20, Math.PI), 0x7a3b32, cabeza); boca.position.set(0, -0.15, 0.36); boca.rotation.z = Math.PI;
  // pelo negro corto con ondas: casquete + mechones enrulados
  const casco = malla(new THREE.SphereGeometry(0.425, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.46), PELO, cabeza); casco.rotation.x = -0.38;
  const rulo = new THREE.TorusGeometry(0.072, 0.042, 10, 18, Math.PI * 1.5);
  for (let i = 0; i < 135; i++) {
    const y = 1 - (i + 0.5) / 135 * 1.75, rad = y > 0 ? Math.sqrt(1 - y * y) : 1 + y * 0.1, a = i * 2.39996, x = Math.cos(a) * rad, z = Math.sin(a) * rad;
    if (z > 0.45 && y < 0.66 || z > 0.12 && y < 0.15) continue;   // deja la cara libre
    const m = malla(rulo, PELO, cabeza, { roughness: 0.45 }); m.position.set(x * 0.44, y * 0.46, z * 0.43); m.lookAt(cabeza.localToWorld(V([x, y, z]))); m.rotateZ(i * 1.7);
  }

  /* brazos, piernas y ojotas */
  const brazos = [-1, 1].map(() => ({ manga: miembro(0.17, 0.14, REMERA), ante: miembro(0.085, 0.065, PIEL), mano: bola(0.085, PIEL, S) }));
  const piernas = [-1, 1].map(() => { const pie = new THREE.Group(); S.add(pie);
    caja(0.24, 0.06, 0.44, OJOTA, pie, 0, 0.03, 0.06); bola(0.1, PIEL, pie, 0, 0.11, 0.08, [1, 0.6, 1.7]);
    const t = malla(new THREE.TorusGeometry(0.095, 0.017, 8, 20, Math.PI), TIRA, pie); t.position.set(0, 0.1, 0.16);
    return { muslo: miembro(0.22, 0.19, PANT), pant: miembro(0.19, 0.17, PANT), pie }; });

  /* objetos de cada escena */
  const obj = () => { const g = new THREE.Group(); S.add(g); return g; };
  const lienzo = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return [c.getContext("2d"), t]; };
  const laptop = obj(); caja(0.82, 0.04, 0.5, 0xb9bfc7, laptop, 0, 0, 0, { metalness: 0.6, roughness: 0.35 });
  const tapa = new THREE.Group(); tapa.position.set(0, 0.02, 0.25); tapa.rotation.x = 0.28; laptop.add(tapa);
  caja(0.82, 0.52, 0.03, 0xb9bfc7, tapa, 0, 0.26, 0, { metalness: 0.6, roughness: 0.35 });
  const [px, ptex] = lienzo(256, 160), pant = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.47), new THREE.MeshBasicMaterial({ map: ptex })); pant.position.set(0, 0.26, -0.017); pant.rotation.y = Math.PI; tapa.add(pant);
  // logo gatito en la tapa
  bola(0.06, 0x8fdc7a, tapa, 0, 0.27, 0.02, [1, 0.9, 0.2]); for (const s of [-1, 1]) { const o = malla(new THREE.ConeGeometry(0.025, 0.055, 4), 0x8fdc7a, tapa); o.position.set(s * 0.038, 0.325, 0.025); }
  const libro = obj(); for (const s of [-1, 1]) { const h = new THREE.Group(); h.rotation.y = -s * 0.32; libro.add(h); caja(0.36, 0.48, 0.025, 0x7a2f2a, h, s * 0.18, 0, 0.022); caja(0.33, 0.45, 0.03, 0xf0e6cc, h, s * 0.175, 0, -0.005); for (let i = 0; i < 7; i++) caja(0.23, 0.012, 0.004, 0x8b7b60, h, s * 0.175, 0.15 - i * 0.05, -0.022); }
  const cam = obj(); caja(0.52, 0.3, 0.2, 0x1b1b1f, cam); caja(0.52, 0.08, 0.21, 0xc9ced6, cam, 0, 0.14, 0, { metalness: 0.8, roughness: 0.3 }); tubo(0.11, 0.12, 0.17, 0x24242a, cam, 0, -0.01, 0.17).rotation.x = Math.PI / 2; bola(0.08, 0x3b6f9e, cam, 0, -0.01, 0.24, [1, 1, 0.35]); tubo(0.035, 0.035, 0.05, 0xd4662f, cam, 0.17, 0.2, 0);
  const flash = new THREE.PointLight(0xffffff, 0, 5); flash.position.set(0.1, 0.2, 0.3); cam.add(flash);
  const joy = obj(); caja(0.4, 0.17, 0.1, 0x2b2b31, joy); for (const s of [-1, 1]) bola(0.11, 0x2b2b31, joy, s * 0.2, -0.04, 0, [1, 1.15, 0.6]); bola(0.028, 0xff6b6b, joy, 0.13, 0.02, -0.07); bola(0.028, 0x8fdc7a, joy, 0.19, -0.03, -0.07); caja(0.09, 0.03, 0.03, 0xc9ced6, joy, -0.15, 0, -0.06); caja(0.03, 0.09, 0.03, 0xc9ced6, joy, -0.15, 0, -0.06);
  const pucho = obj(); tubo(0.022, 0.022, 0.24, 0xf4f1ea, pucho); tubo(0.023, 0.023, 0.08, 0xc98a45, pucho, 0, -0.14, 0); const brasa = malla(new THREE.SphereGeometry(0.024, 10, 8), 0xff7a2a, pucho, { emissive: 0xff5a00 }); brasa.position.y = 0.125;
  const humos = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ color: 0xdddddd, transparent: true, depthWrite: false })); m.userData.f = i / 14; S.add(m); return m; });

  /* poses: h = altura de cadera; codo/mano/rodilla/pie = [izquierda, derecha] */
  const SENT = { h: 0.55, rod: [[-0.34, 0.6, 0.55], [0.34, 0.6, 0.55]], pie: [[-0.36, 0, 0.72], [0.36, 0, 0.72]] };
  const PARA = { h: 0.98, rod: [[-0.22, 0.55, 0.03], [0.22, 0.55, 0.03]], pie: [[-0.26, 0, 0], [0.26, 0, 0.04]] };
  const P = {
    codigo: { ...SENT, cab: [0.3, 0], codo: [[-0.56, 0.93, 0.16], [0.56, 0.93, 0.16]], mano: [[-0.2, 0.84, 0.55], [0.2, 0.84, 0.55]], o: laptop, pos: [0, 0.78, 0.58] },
    leer: { ...SENT, cab: [0.24, 0], codo: [[-0.6, 0.93, 0.1], [0.6, 0.93, 0.1]], mano: [[-0.34, 1.08, 0.55], [0.34, 1.08, 0.55]], o: libro, pos: [0, 1.2, 0.6] },
    foto: { ...PARA, cab: [0, 0], codo: [[-0.66, 1.65, 0.3], [0.66, 1.65, 0.3]], mano: [[-0.3, 2.2, 0.55], [0.3, 2.2, 0.55]], o: cam, pos: [0, 2.27, 0.6] },
    jugar: { ...SENT, cab: [0.1, 0], codo: [[-0.58, 0.92, 0.18], [0.58, 0.92, 0.18]], mano: [[-0.22, 1.04, 0.58], [0.22, 1.04, 0.58]], o: joy, pos: [0, 1.06, 0.62] },
    pucho: { ...PARA, cab: [-0.1, -0.2], codo: [[-0.6, 1.33, 0], [0.62, 1.5, 0.32]], mano: [[-0.55, 0.98, 0.1], [0.27, 2.02, 0.52]], o: pucho, pos: [0.17, 2.1, 0.52] },
  };
  const est = { h: 0.98, cab: [0, 0], codo: PARA.rod.map(V), mano: PARA.rod.map(V), rod: PARA.rod.map(V), pie: PARA.pie.map(V) };
  let cual = "codigo", cambio = 0, giro = 0, x0 = null, visible = true;
  const poner = (k) => { cual = k; cambio = performance.now(); };
  R.domElement.addEventListener("pointerdown", (e) => { x0 = e.clientX; R.domElement.setPointerCapture(e.pointerId); });
  R.domElement.addEventListener("pointermove", (e) => { if (x0 !== null) { giro = Math.max(-1.4, Math.min(1.4, giro + (e.clientX - x0) * 0.01)); x0 = e.clientX; } });
  R.domElement.addEventListener("pointerup", () => { x0 = null; });
  const medir = () => { const w = box.clientWidth, h = R.domElement.clientHeight || 440; R.setSize(w, h, false); C.aspect = w / h; const d = 6.5 / Math.min(1, C.aspect * 1.1); C.position.set(0, 2.2, d); C.lookAt(0, 1.12, 0); C.updateProjectionMatrix(); };
  new ResizeObserver(medir).observe(box); medir();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(box);

  const escena = new THREE.Vector3(), quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
  R.setAnimationLoop((ms) => {
    if (!visible) return;
    const t = quieto ? 0 : ms / 1000, p = P[cual], k = quieto ? 1 : 0.09;
    est.h += (p.h - est.h) * k; est.cab[0] += (p.cab[0] - est.cab[0]) * k; est.cab[1] += (p.cab[1] - est.cab[1]) * k;
    for (const n of ["codo", "mano", "rod", "pie"]) est[n].forEach((v, i) => v.lerp(escena.set(...p[n][i]), k));
    const resp = Math.sin(t * 2) * 0.012;
    torso.position.set(0, est.h + resp, 0); cabeza.rotation.set(est.cab[0] + Math.sin(t * 1.3) * 0.025, est.cab[1] + Math.sin(t * 0.6) * 0.09, Math.sin(t * 0.9) * 0.03);
    brazos.forEach((b, i) => { const s = i ? 1 : -1, hombro = V([s * 0.38, est.h + 0.74 + resp, 0]), m = est.mano[i].clone();
      if (cual === "codigo") m.y += Math.max(0, Math.sin(t * 13 + i * 2.6)) * 0.04;
      if (cual === "jugar") m.y += Math.sin(t * 7 + i) * 0.015;
      const codo = est.codo[i], fin = hombro.clone().lerp(codo, 0.8);
      b.manga(hombro, fin); b.ante(fin, m); b.mano.position.copy(m); });
    piernas.forEach((l, i) => { const s = i ? 1 : -1, cad = V([s * 0.2, est.h, 0]); l.muslo(cad, est.rod[i]); l.pant(est.rod[i], est.pie[i].clone().add(V([0, 0.2, 0]))); l.pie.position.copy(est.pie[i]); l.pie.rotation.y = s * 0.12; });
    puff.visible = p.h < 0.8;
    for (const n in P) P[n].o.visible = n === cual;
    const crece = quieto ? 1 : Math.min(1, (performance.now() - cambio) / 350); p.o.scale.setScalar(crece); p.o.position.set(...p.pos); p.o.position.y += resp;
    if (cual === "foto") { flash.intensity = t % 2.6 < 0.1 ? 30 : 0; }
    if (cual === "pucho") pucho.rotation.set(1.1, 0, -0.9);
    if (cual === "codigo" && (ms / 250 | 0) !== ptex.userData.n) { const n = ptex.userData.n = ms / 250 | 0; px.fillStyle = "#08100b"; px.fillRect(0, 0, 256, 160); px.font = "13px monospace";
      ["$ nmap -sV panda.local", "PORT   STATE  SERVICE", "22/tcp open   ssh", "30/tcp open   level_up", "[+] hash verificado", "[+] firewall: ok", "$ ./filosofia.sh", "> pienso, luego compilo", "[ok] acceso concedido"].forEach((l, i, a) => { px.fillStyle = i % 3 ? "#8fdc7a" : "#e0b97e"; px.fillText(a[(i + n / 3 | 0) % a.length], 10, 18 + i * 16); }); ptex.needsUpdate = true; }
    humos.forEach((h) => { h.visible = cual === "pucho"; if (!h.visible) return; const f = (t * 0.22 + h.userData.f) % 1; h.position.set(0.3 + Math.sin(f * 9 + h.userData.f * 20) * 0.09 * f + f * 0.25, 2.12 + f * 1.1, 0.56); h.scale.setScalar(0.4 + f * 2); h.material.opacity = 0.35 * (1 - f); });
    S.rotation.y = giro + (cual === "codigo" ? 0.55 : cual === "foto" ? -0.35 : 0.2) + Math.sin(t * 0.35) * 0.18;
    R.render(S, C);
  });
  return poner;
}
