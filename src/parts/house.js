  /* ---- grandpa's summer house: stone base, timber-framed plaster, steep shingle roof, cross gable with the attic window ---- */
  const grassT = cvTex(1024, 1024, (x, W, H) => { x.fillStyle = "#6fae45"; x.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++){ const r = 20 + Math.random() * 80, cx = Math.random() * W, cy = Math.random() * H; x.fillStyle = `rgba(${Math.random() < .5 ? "150,200,90" : "70,130,50"},${.15 + Math.random() * .2})`; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
    for (let i = 0; i < 14000; i++){ x.strokeStyle = `rgba(${Math.random() < .5 ? "40,100,30" : "170,215,110"},${.25 + Math.random() * .3})`; x.lineWidth = 1.2; const gx = Math.random() * W, gy = Math.random() * H; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + (Math.random() - .5) * 4, gy - 6 - Math.random() * 6); x.stroke(); } });
  grassT.wrapS = grassT.wrapT = THREE.RepeatWrapping; grassT.repeat.set(8, 8);
  const ground = put(new THREE.CylinderGeometry(40, 46, 4, 48), new THREE.MeshStandardMaterial({ map:grassT, roughness:1 }), 0, -2, 0, D); ground.receiveShadow = true;
  put(new THREE.PlaneGeometry(500, 500), new THREE.MeshBasicMaterial({ color:C("#4fb8cf") }), 0, -3.5, 0, D, false).rotation.x = -Math.PI / 2;
  const H = new THREE.Group(); D.add(H); IS.houseD = H;
  const plaster = cvTex(512, 512, (x, W, Hh) => { x.fillStyle = "#f1e2c4"; x.fillRect(0, 0, W, Hh); for (let i = 0; i < 4000; i++){ x.fillStyle = `rgba(${Math.random() < .5 ? "190,160,120" : "255,250,235"},${Math.random() * .18})`; x.beginPath(); x.arc(Math.random() * W, Math.random() * Hh, 1 + Math.random() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 6; i++){ x.fillStyle = "rgba(170,140,100,.18)"; x.beginPath(); x.ellipse(Math.random() * W, Math.random() * Hh, 30 + Math.random() * 50, 10 + Math.random() * 20, Math.random(), 0, 7); x.fill(); } });
  plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping; plaster.repeat.set(2, 1.5);
  const stoneT = cvTex(512, 256, (x, W, Hh) => { x.fillStyle = "#6a6460"; x.fillRect(0, 0, W, Hh); let y = 0; while (y < Hh){ const rh = 40 + Math.random() * 30; let xx = -Math.random() * 40; while (xx < W){ const rw = 50 + Math.random() * 70; const c = 130 + Math.random() * 50 | 0; x.fillStyle = `rgb(${c},${c - 6},${c - 14})`; x.beginPath(); x.roundRect ? x.roundRect(xx + 3, y + 3, rw - 6, rh - 6, 14) : x.rect(xx + 3, y + 3, rw - 6, rh - 6); x.fill(); x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(xx + 8, y + 6, rw - 20, 5); xx += rw; } y += rh; } });
  stoneT.wrapS = stoneT.wrapT = THREE.RepeatWrapping; stoneT.repeat.set(3, 1);
  const shingle = cvTex(512, 512, (x, W, Hh) => { x.fillStyle = "#6a2a18"; x.fillRect(0, 0, W, Hh); const rows = 12, rh = Hh / rows; for (let r = 0; r < rows; r++){ const off = r % 2 ? 22 : 0; for (let c = -1; c < 12; c++){ const sx = c * 44 + off, k = Math.random();
      x.fillStyle = `rgb(${190 + k * 40 | 0},${70 + k * 30 | 0},${40 + k * 15 | 0})`; x.beginPath(); x.moveTo(sx + 2, r * rh); x.lineTo(sx + 42, r * rh); x.lineTo(sx + 42, r * rh + rh - 6); x.quadraticCurveTo(sx + 22, r * rh + rh + 4, sx + 2, r * rh + rh - 6); x.closePath(); x.fill();
      x.fillStyle = "rgba(255,220,180,.18)"; x.fillRect(sx + 4, r * rh + 2, 36, 4); x.strokeStyle = "rgba(60,20,10,.6)"; x.lineWidth = 2; x.stroke(); }
      if (Math.random() < .5){ x.fillStyle = "rgba(120,160,70,.35)"; x.beginPath(); x.ellipse(Math.random() * W, r * rh + rh / 2, 30, 10, 0, 0, 7); x.fill(); } } });
  shingle.wrapS = shingle.wrapT = THREE.RepeatWrapping;
  const plM = new THREE.MeshStandardMaterial({ map:plaster, roughness:.95 }), stM = new THREE.MeshStandardMaterial({ map:stoneT, roughness:.95 }), tim = mat("#5a3520"), trim = mat("#4a2a16");
  const shM = (rx, ry) => { const t = shingle.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map:t, roughness:.85 }); };
  const HW = 3.2, HD = 2.5, F1 = 2.4, F2 = 2.1, B0 = .7, RIDGE = 3.4;           /* half width, half depth, floor heights, base, roof rise */
  const top = B0 + F1 + F2;
  put(new THREE.BoxGeometry(HW * 2 + .3, B0, HD * 2 + .3), stM, 0, B0 / 2, 0, H);
  put(new THREE.BoxGeometry(HW * 2, F1 + F2, HD * 2), plM, 0, B0 + (F1 + F2) / 2, 0, H);
  /* timber frame */
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(new THREE.BoxGeometry(.22, F1 + F2, .22), tim, sx * HW, B0 + (F1 + F2) / 2, sz * HD, H);
  for (const y of [B0 + .05, B0 + F1, top - .05]){ put(new THREE.BoxGeometry(HW * 2 + .1, .18, .1), tim, 0, y, HD + .02, H); put(new THREE.BoxGeometry(HW * 2 + .1, .18, .1), tim, 0, y, -HD - .02, H); put(new THREE.BoxGeometry(.1, .18, HD * 2 + .1), tim, HW + .02, y, 0, H); put(new THREE.BoxGeometry(.1, .18, HD * 2 + .1), tim, -HW - .02, y, 0, H); }
  for (const x of [-2.2, 2.2]) for (const sg of [-1, 1]){ const b = put(new THREE.BoxGeometry(.12, 1.9, .08), tim, x + sg * .55, B0 + F1 + F2 / 2, HD + .03, H); b.rotation.z = sg * .55; }
  /* gable end walls (left/right) */
  const gable = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(0, h); s.lineTo(-w, 0); return new THREE.ShapeGeometry(s); };
  for (const sx of [-1, 1]){ const g = put(gable(HD, RIDGE), new THREE.MeshStandardMaterial({ map:plaster, roughness:.95, side:THREE.DoubleSide }), sx * HW, top, 0, H); g.rotation.y = Math.PI / 2;
    const win = put(new THREE.CircleGeometry(.32, 20), new THREE.MeshStandardMaterial({ color:C("#ffd98a"), emissive:C("#ffb050"), emissiveIntensity:.35 }), sx * (HW + .02), top + 1.1, 0, H, false); win.rotation.y = sx * Math.PI / 2; put(new THREE.TorusGeometry(.34, .06, 6, 20), trim, sx * (HW + .03), top + 1.1, 0, H).rotation.y = Math.PI / 2; }
  /* main roof: two thick shingle slabs, slight sag, chunky ridge and eaves */
  const slope = Math.atan2(RIDGE, HD), sl = Math.hypot(RIDGE, HD) + .7;
  for (const sz of [-1, 1]){ const g = new THREE.BoxGeometry(HW * 2 + 1.0, .22, sl, 12, 1, 8); const p = g.attributes.position; for (let i = 0; i < p.count; i++){ const xx = p.getX(i) / (HW + .5); p.setY(i, p.getY(i) - (1 - xx * xx) * .08); } g.computeVertexNormals();
    const r = put(g, [trim, trim, shM(5, 3), trim, trim, trim], 0, top + RIDGE / 2 + .05, sz * (HD / 2 + .12), H); r.rotation.x = sz * slope; }
  { const rb = put(new THREE.CylinderGeometry(.16, .16, HW * 2 + 1.1, 10), trim, 0, top + RIDGE + .12, 0, H); rb.rotation.z = Math.PI / 2; for (const sx of [-1, 1]) put(new THREE.CylinderGeometry(.2, .2, .12, 10), mat("#8a5a30"), sx * (HW + .58), top + RIDGE + .12, 0, H).rotation.z = Math.PI / 2; }
  /* the cross gable on the front with the attic window (the one we will look out of) */
  const CW = 1.5, CR = 2.2, CZ = HD + .5; const cg = new THREE.Group(); cg.position.set(0, top - .2, 0); H.add(cg);
  { const s = new THREE.Shape(); s.moveTo(-CW, 0); s.lineTo(CW, 0); s.lineTo(CW, .2); s.lineTo(0, CR + .2); s.lineTo(-CW, .2); s.lineTo(-CW, 0); const hw = new THREE.Path(); hw.moveTo(-.55, .7); hw.lineTo(.55, .7); hw.lineTo(.55, 1.6); hw.lineTo(-.55, 1.6); hw.lineTo(-.55, .7); s.holes.push(hw);
    put(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ map:plaster, roughness:.95, side:THREE.DoubleSide }), 0, 0, CZ, cg); put(new THREE.BoxGeometry(CW * 2, CR * .55, CZ), plM, 0, CR * .27 + .1, CZ / 2, cg);
    const cs = Math.atan2(CR, CW), csl = Math.hypot(CR, CW) + .5; for (const sx of [-1, 1]){ const r = put(new THREE.BoxGeometry(csl, .2, CZ + .6), [trim, trim, shM(2, 3), trim, trim, trim], sx * (CW / 2 + .1), CR / 2 + .3, CZ / 2 + .25, cg); r.rotation.z = -sx * cs; }
    put(new THREE.BoxGeometry(.24, .24, CZ + .6), trim, 0, CR + .35, CZ / 2 + .25, cg);
    for (const sx of [-1, 1]){ const b = put(new THREE.BoxGeometry(csl - .3, .14, .14), tim, sx * (CW / 2), CR / 2 + .15, CZ + .32, cg); b.rotation.z = -sx * cs; }
    /* the attic window: frame, glass with a warm glow, red curtains inside, a flower box */
    const wz = CZ + .04; for (const [x, y, w, h] of [[0, .7, 1.26, .12], [0, 1.6, 1.26, .12], [-.6, 1.15, .12, 1.0], [.6, 1.15, .12, 1.0], [0, 1.15, .06, .9], [0, 1.15, 1.1, .06]]) put(new THREE.BoxGeometry(w, h, .12), trim, x, y, wz, cg);
    put(new THREE.PlaneGeometry(1.1, .9), new THREE.MeshStandardMaterial({ color:C("#3a2a24"), emissive:C("#ffb060"), emissiveIntensity:.25, roughness:.1, metalness:.3 }), 0, 1.15, CZ - .06, cg, false);
    for (const sx of [-1, 1]) put(new THREE.PlaneGeometry(.32, .88), mat("#b0482e", { side:THREE.DoubleSide }), sx * .36, 1.15, CZ - .03, cg, false);
    IS.atticWinD = cg.localToWorld ? null : null; IS.atticWinPos = [0, top - .2 + 1.15, CZ]; }
  /* chimney with smoke */
  { const br = cvTex(256, 256, (x, W, Hh) => { x.fillStyle = "#6a3a2a"; x.fillRect(0, 0, W, Hh); for (let r = 0; r < 10; r++) for (let c = 0; c < 5; c++){ const off = r % 2 ? 26 : 0; x.fillStyle = shade("#b05a3a", -15 + ((r * 7 + c * 5) % 7) * 6); x.fillRect(c * 52 - off + 2, r * 26 + 2, 48, 22); } });
    put(new THREE.BoxGeometry(.8, 3.2, .8), new THREE.MeshStandardMaterial({ map:br }), 1.9, top + 2.2, -.9, H); put(new THREE.BoxGeometry(1.0, .2, 1.0), mat("#5a5550"), 1.9, top + 3.85, -.9, H); IS.chimneyTop = [1.9, top + 4.0, -.9]; }
  /* windows with shutters and flower boxes */
  const glass = new THREE.MeshStandardMaterial({ color:C("#3e5a6a"), roughness:.08, metalness:.4, emissive:C("#ffc070"), emissiveIntensity:.08 });
  const window1 = (x, y, z, ry, w = .9, h = 1.1, box = true) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; H.add(g);
    put(new THREE.PlaneGeometry(w, h), glass, 0, 0, .02, g, false); put(new THREE.CylinderGeometry(w / 2, w / 2, .1, 16, 1, false, 0, Math.PI), trim, 0, h / 2, .05, g).rotation.set(Math.PI / 2, 0, 0);
    const ar = put(new THREE.CircleGeometry(w / 2 - .06, 16, 0, Math.PI), glass, 0, h / 2, .03, g, false);
    for (const [fx, fy, fw, fh] of [[0, -h / 2, w + .1, .1], [-w / 2, 0, .1, h], [w / 2, 0, .1, h], [0, 0, .05, h + w / 2 - .1]]) put(new THREE.BoxGeometry(fw, fh, .1), trim, fx, fy, .05, g);
    for (const sx of [-1, 1]){ const sh = put(new THREE.BoxGeometry(w * .5, h + .1, .06), mat("#3f7fa8"), sx * (w * .78), 0, .06, g); for (let k = -2; k <= 2; k++) put(new THREE.BoxGeometry(w * .45, .03, .02), mat("#2f5f80"), sx * (w * .78), k * .2, .1, g, false); }
    if (box){ put(new THREE.BoxGeometry(w + .2, .2, .24), mat("#6a4026"), 0, -h / 2 - .14, .14, g); for (let k = 0; k < 7; k++) put(new THREE.SphereGeometry(.07 + Math.random() * .03, 8, 6), mat(["#e84a5f", "#ffcc4d", "#f4f1ff", "#c86bfa", "#3e8a3a"][k % 5]), -w / 2 + .05 + k * w / 6.5, -h / 2 + .02, .14, g, false); } };
  window1(-1.9, B0 + 1.3, HD + .04, 0); window1(1.9, B0 + 1.3, HD + .04, 0); window1(-2.0, B0 + F1 + 1.0, HD + .04, 0, .8, .9); window1(2.0, B0 + F1 + 1.0, HD + .04, 0, .8, .9);
  window1(HW + .04, B0 + 1.3, -1.0, Math.PI / 2); window1(HW + .04, B0 + 1.3, 1.2, Math.PI / 2); window1(-HW - .04, B0 + 1.3, .2, -Math.PI / 2); window1(-HW - .04, B0 + F1 + 1.0, .2, -Math.PI / 2, .8, .9);
  /* the front door, its little roof, steps and lanterns */
  { const g = new THREE.Group(); g.position.set(0, B0, HD + .04); H.add(g); const dm = new THREE.MeshStandardMaterial({ color:C("#2f6a9a"), roughness:.6 });
    put(new THREE.BoxGeometry(1.0, 1.7, .1), dm, 0, .85, .02, g); const arch = put(new THREE.CylinderGeometry(.5, .5, .1, 16, 1, false, 0, Math.PI), dm, 0, 1.7, .02, g); arch.rotation.set(Math.PI / 2, 0, 0);
    for (let k = -1; k <= 1; k++) put(new THREE.BoxGeometry(.04, 1.9, .02), mat("#244e74"), k * .3, 1.0, .08, g, false); put(new THREE.SphereGeometry(.05, 8, 6), brass(), .35, .9, .12, g);
    put(new THREE.TorusGeometry(.56, .07, 6, 20, Math.PI), trim, 0, 1.7, .08, g); for (const sx of [-1, 1]) put(new THREE.BoxGeometry(.12, 1.7, .14), trim, sx * .56, .85, .08, g);
    const ar = new THREE.Group(); ar.position.set(0, 2.45, .5); g.add(ar); for (const sx of [-1, 1]){ const r = put(new THREE.BoxGeometry(.95, .12, 1.1), [trim, trim, shM(1, 1), trim, trim, trim], sx * .42, 0, 0, ar); r.rotation.z = -sx * .55; }
    for (const sx of [-1, 1]){ const br = put(new THREE.BoxGeometry(.1, .6, .1), tim, sx * .8, -.35, -.25, ar); br.rotation.x = .7; }
    for (let i = 0; i < 4; i++) put(new THREE.BoxGeometry(1.5 - i * .05, .18, .45), stM, 0, -B0 + .09 + i * .175, .35 + (3 - i) * .4, g);
    for (const sx of [-1, 1]){ put(new THREE.BoxGeometry(.18, .3, .18), mat("#2a2a2a"), sx * .85, 1.7, .2, g); const lb = put(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color:0xffd28a, toneMapped:false }), sx * .85, 1.7, .3, g, false); } }
  /* garden: picket fence with a gate, stepping-stone path, round trees, bushes, flowers, mailbox */
  { const pk = mat("#8a5a34"), pk2 = mat("#6a4024"); const R = 10.5;
    for (let a = 0; a < Math.PI * 2; a += .085){ const x = Math.cos(a) * R, z = Math.sin(a) * R * .85 + .5; if (z > 8 && Math.abs(x) < 1.2) continue; const p = put(new THREE.BoxGeometry(.16, .95 + Math.sin(a * 7) * .05, .07), pk, x, .48, z, D); p.rotation.y = -a + Math.PI / 2; p.rotation.z = Math.sin(a * 13) * .05;
      const tip = put(new THREE.ConeGeometry(.1, .18, 4), pk, x, 1.0, z, D); tip.rotation.y = -a + Math.PI / 4; }
    for (const y of [.35, .75]){ const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .03, 4, 120), pk2); ring.scale.set(R, R * .85, 1); ring.rotation.x = Math.PI / 2; ring.position.set(0, y, .5); D.add(ring); }
    const gate = new THREE.Group(); gate.position.set(-.95, 0, R * .85 + .5); gate.rotation.y = -.6; D.add(gate); for (let k = 0; k < 5; k++) put(new THREE.BoxGeometry(.14, .9, .06), pk, .15 + k * .19, .45, 0, gate); put(new THREE.BoxGeometry(1.0, .1, .06), pk2, .5, .3, .04, gate); put(new THREE.BoxGeometry(1.0, .1, .06), pk2, .5, .7, .04, gate);
    for (const sx of [-1, 1]) put(new THREE.BoxGeometry(.2, 1.3, .2), pk2, sx * 1.05, .65, R * .85 + .5, D);
    for (let i = 0; i < 9; i++){ const z = HD + 1.9 + i * .78, x = Math.sin(i * .9) * .25; put(new THREE.CylinderGeometry(.32 + (i % 3) * .04, .34, .08, 10), mat("#b9b2a6"), x, .02, z, D).scale.z = .8; }
    const tree = (x, z, s, c) => { const g = new THREE.Group(); g.position.set(x, 0, z); D.add(g); const tr = put(new THREE.CylinderGeometry(.16 * s, .26 * s, 2.4 * s, 7), mat("#6a4026"), 0, 1.2 * s, 0, g); tr.rotation.z = .06;
      for (const [dx, dy, dz, r] of [[0, 3.0, 0, 1.25], [.8, 2.6, .2, .85], [-.75, 2.7, -.1, .9], [.1, 3.6, .3, .8], [-.2, 2.5, .7, .7]]){ const b = put(new THREE.IcosahedronGeometry(r * s, 1), mat(c, { flatShading:true }), dx * s, dy * s, dz * s, g); b.castShadow = true; } IS.dTrees = (IS.dTrees || []).concat(g); };
    tree(-6.2, -1.5, 1.15, "#7cbf4a"); tree(6.4, -2.4, 1.0, "#94c95a"); tree(-8.8, 5.0, .8, "#6aae40"); tree(8.6, 4.2, .9, "#7cbf4a"); tree(-3.5, -6.5, 1.2, "#5e9e3a"); tree(4.0, -7.0, 1.1, "#6aae40");
    for (const [x, z, s] of [[-2.2, HD + .9, .55], [2.3, HD + .9, .6], [-3.6, HD + .5, .5], [3.7, HD + .6, .5], [-HW - .7, 1.5, .6], [HW + .7, -1.2, .65], [1.4, HD + 4.5, .45], [-1.5, HD + 5.5, .5]]){ const b = put(new THREE.IcosahedronGeometry(s, 1), mat("#4f8f3a"), x, s * .7, z, D); b.scale.y = .8; }
    for (let i = 0; i < 160; i++){ const a = Math.random() * Math.PI * 2, r = 4.5 + Math.random() * 5; const x = Math.cos(a) * r, z = Math.sin(a) * r * .85 + .5; if (z > HD + 1 && Math.abs(x) < 1.2) continue; put(new THREE.SphereGeometry(.07, 6, 5), mat(["#e84a5f", "#ffcc4d", "#f4f1ff", "#c86bfa", "#ff8a3a"][i % 5]), x, .12, z, D, false); }
    for (let i = 0; i < 220; i++){ const a = Math.random() * Math.PI * 2, r = 3.6 + Math.random() * 7; const x = Math.cos(a) * r, z = Math.sin(a) * r * .85 + .5; const bl = put(new THREE.ConeGeometry(.05, .35 + Math.random() * .25, 3), mat(Math.random() < .5 ? "#5a9a35" : "#7ab84a"), x, .15, z, D, false); bl.rotation.z = (Math.random() - .5) * .5; }
    { const mb = new THREE.Group(); mb.position.set(1.5, 0, R * .85 + .9); D.add(mb); put(new THREE.BoxGeometry(.1, 1.1, .1), pk2, 0, .55, 0, mb); put(new THREE.BoxGeometry(.32, .3, .5), mat("#c0392b"), 0, 1.2, 0, mb); put(new THREE.BoxGeometry(.03, .14, .1), mat("#f2c14e"), .18, 1.32, -.1, mb); } }
  /* chimney smoke */
  IS.smokeD = []; { const st = cvTex(64, 64, (x, W, Hh) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,.8)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, W, Hh); });
    for (let i = 0; i < 8; i++){ const s = new THREE.Sprite(new THREE.SpriteMaterial({ map:st, transparent:true, depthWrite:false, opacity:.6 })); s.userData.ph = i / 8; H.add(s); IS.smokeD.push(s); } }
