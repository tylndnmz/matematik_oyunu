  /* ---------------- set A: the attic (v2: cosy, cluttered, dusty light) ---------------- */
  const A = new THREE.Group(); iScene.add(A); IS.attic = A;
  const AW = 5.5, AD = 6, KN = .75, RH = 3.7;                   /* half width, half depth, knee wall, ridge height */
  const slopeA = Math.atan2(RH - KN, AW), slopeL = Math.hypot(RH - KN, AW);
  const roofY = x => KN + (RH - KN) * (1 - Math.abs(x) / AW);
  const plank = (w, h, base, n = 7, gap = "rgba(30,15,6,.75)") => cvTex(1024, 1024, (x, W, H) => { const ph = H / n; for (let i = 0; i < n; i++){ const t = (i * 37 % 11) / 11; x.fillStyle = shade(base, -18 + t * 30); x.fillRect(0, i * ph, W, ph);
      for (let k = 0; k < 60; k++){ x.strokeStyle = `rgba(${k % 2 ? "40,20,8" : "255,220,170"},${.03 + Math.random() * .07})`; x.lineWidth = 1 + Math.random() * 2; const yy = i * ph + Math.random() * ph; x.beginPath(); for (let xx = 0; xx <= W; xx += 64) x.lineTo(xx, yy + Math.sin(xx * .01 + k) * 3); x.stroke(); }
      x.fillStyle = gap; x.fillRect(0, i * ph, W, 4); for (let c = 0; c < 3; c++){ const cx = (i * 311 + c * 400) % W; x.fillRect(cx, i * ph, 3, ph); x.fillStyle = "rgba(20,10,4,.6)"; x.beginPath(); x.arc(cx + 14, i * ph + 12, 4, 0, 7); x.arc(cx + 14, i * ph + ph - 12, 4, 0, 7); x.fill(); x.fillStyle = gap; } } });
  const ftex = plank(0, 0, "#9a6338", 8); ftex.wrapS = ftex.wrapT = THREE.RepeatWrapping; ftex.repeat.set(2.2, 2.4);
  const rtex = plank(0, 0, "#7a4a2a", 10); rtex.wrapS = rtex.wrapT = THREE.RepeatWrapping; rtex.repeat.set(1.5, 2);
  const floorM = new THREE.MeshStandardMaterial({ map:ftex, roughness:.75 }), roofM = new THREE.MeshStandardMaterial({ map:rtex, roughness:.9, side:THREE.DoubleSide }), beamM = mat("#4a2c18", { flatShading:false, roughness:.85 });
  put(new THREE.BoxGeometry(AW * 2, .2, AD * 2), floorM, 0, -.1, 0, A);
  /* hatch with its lid open and warm light from below */
  { const hx = -2.6, hz = 3.4; put(new THREE.BoxGeometry(1.2, .22, 1.2), new THREE.MeshBasicMaterial({ color:0x1a0c05 }), hx, -.09, hz, A, false);
    for (const [dx, dz, w, d] of [[0, -.65, 1.4, .12], [0, .65, 1.4, .12], [-.65, 0, .12, 1.4], [.65, 0, .12, 1.4]]) put(new THREE.BoxGeometry(w, .08, d), beamM, hx + dx, .02, hz + dz, A);
    const lid = new THREE.Group(); lid.position.set(hx - .62, .04, hz); lid.rotation.z = 1.75; A.add(lid); const lt = plank(0, 0, "#8a5530", 4); put(new THREE.BoxGeometry(1.2, .06, 1.2), new THREE.MeshStandardMaterial({ map:lt }), .6, 0, 0, lid);
    const hl = new THREE.PointLight(0xffb070, .9, 4, 2); hl.position.set(hx, -.4, hz); A.add(hl); IS.hatchLight = hl; IS.hatchPos = [hx, hz]; }
  /* roof boards, rafters, collar ties, ridge beam, knee walls */
  for (const sx of [-1, 1]){ const r = put(new THREE.PlaneGeometry(slopeL, AD * 2), roofM, sx * AW / 2, (RH + KN) / 2, 0, A); r.rotation.set(0, sx > 0 ? -Math.PI / 2 : Math.PI / 2, 0); r.rotateX(sx > 0 ? -(Math.PI / 2 - slopeA) : -(Math.PI / 2 - slopeA)); r.position.set(sx * AW / 2, (RH + KN) / 2 + .02, 0);
    const kw = put(new THREE.PlaneGeometry(AD * 2, KN), new THREE.MeshStandardMaterial({ map:rtex, roughness:.9 }), sx * AW, KN / 2, 0, A); kw.rotation.y = -sx * Math.PI / 2;
    for (let z = -AD + .6; z <= AD; z += 1.2){ const b = put(new THREE.BoxGeometry(slopeL + .2, .22, .16), beamM, sx * AW / 2, (RH + KN) / 2 - .12, z, A); b.rotation.z = sx > 0 ? -slopeA : slopeA; } }
  put(new THREE.BoxGeometry(.24, .26, AD * 2), beamM, 0, RH - .13, 0, A);
  for (const z of [-3.6, 0, 3.6]){ put(new THREE.BoxGeometry(AW * .9, .18, .14), beamM, 0, RH * .78, z, A); put(new THREE.BoxGeometry(.16, RH * .78, .16), beamM, 0, RH * .39, z === 0 ? 2.2 : z, A, true).visible = z !== 0; }
  /* back gable wall with a big curtained window */
  const WY = 2.05, WW = 1.7, WH = 1.35; IS.winA = [0, WY, -AD];
  { const gs = new THREE.Shape(); gs.moveTo(-AW, 0); gs.lineTo(AW, 0); gs.lineTo(AW, KN); gs.lineTo(0, RH); gs.lineTo(-AW, KN); gs.lineTo(-AW, 0); const h = new THREE.Path(); h.moveTo(-WW / 2, WY - WH / 2); h.lineTo(WW / 2, WY - WH / 2); h.lineTo(WW / 2, WY + WH / 2); h.lineTo(-WW / 2, WY + WH / 2); gs.holes.push(h);
    put(new THREE.ShapeGeometry(gs), new THREE.MeshStandardMaterial({ map:rtex, roughness:.9, side:THREE.DoubleSide }), 0, 0, -AD, A);
    const fs = new THREE.Shape(); fs.moveTo(-AW, 0); fs.lineTo(AW, 0); fs.lineTo(AW, KN); fs.lineTo(0, RH); fs.lineTo(-AW, KN); fs.lineTo(-AW, 0); put(new THREE.ShapeGeometry(fs), new THREE.MeshStandardMaterial({ map:rtex, roughness:.9, side:THREE.DoubleSide }), 0, 0, AD, A);
    const fr = mat("#3a2414"); for (const [x, y, w, h2] of [[0, WY - WH / 2, WW + .2, .12], [0, WY + WH / 2, WW + .2, .12], [-WW / 2, WY, .12, WH], [WW / 2, WY, .12, WH], [0, WY, .06, WH], [0, WY, WW, .06]]) put(new THREE.BoxGeometry(w, h2, .14), fr, x, y, -AD + .04, A);
    put(new THREE.BoxGeometry(WW + .4, .08, .3), mat("#5a3520"), 0, WY - WH / 2 - .06, -AD + .15, A);
    const sky = cvTex(512, 512, (x, W, H) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#ffd99a"); g.addColorStop(.6, "#ffb36a"); g.addColorStop(1, "#f08a52"); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = "rgba(90,120,80,.55)"; x.beginPath(); x.moveTo(0, H * .8); for (let i = 0; i <= 12; i++) x.lineTo(i * W / 12, H * (.72 + Math.sin(i * 1.7) * .05)); x.lineTo(W, H); x.lineTo(0, H); x.fill(); x.fillStyle = "rgba(255,250,220,.9)"; x.beginPath(); x.arc(W * .62, H * .42, 40, 0, 7); x.fill(); });
    const sv = put(new THREE.PlaneGeometry(WW, WH), new THREE.MeshBasicMaterial({ map:sky }), 0, WY, -AD - .05, A, false); sv.material.toneMapped = false;
    const cm = new THREE.MeshStandardMaterial({ color:C("#b0482e"), roughness:.95, side:THREE.DoubleSide }); IS.curtains = [];
    for (const sx of [-1, 1]){ const g = new THREE.PlaneGeometry(.6, WH + .7, 8, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 18) * .05); g.computeVertexNormals(); const c = put(g, cm, sx * (WW / 2 + .2), WY - .2, -AD + .2, A); IS.curtains.push(c); }
    put(new THREE.CylinderGeometry(.025, .025, WW + 1.4, 6), mat("#d6a640", { metalness:.6 }), 0, WY + WH / 2 + .22, -AD + .22, A).rotation.z = Math.PI / 2; }
  /* skylight on the left slope, light pattern on the rug */
  { const sx = -2.3, sy = roofY(sx), sz = .4; const sk = new THREE.Group(); sk.position.set(sx, sy + .03, sz); sk.rotation.z = slopeA; A.add(sk);
    put(new THREE.PlaneGeometry(1.1, 1.2), new THREE.MeshBasicMaterial({ color:0xffe2a8, toneMapped:false }), 0, -.005, 0, sk, false).rotation.x = Math.PI / 2;
    const fr = mat("#3a2414"); for (const [x, z, w, d] of [[0, -.6, 1.2, .1], [0, .6, 1.2, .1], [-.55, 0, .1, 1.3], [.55, 0, .1, 1.3], [0, 0, .05, 1.2], [0, 0, 1.1, .05]]) put(new THREE.BoxGeometry(w, .1, d), fr, x, -.05, z, sk);
    const patch = cvTex(512, 512, (x, W, H) => { x.fillStyle = "rgba(255,214,150,.0)"; x.fillRect(0, 0, W, H); const g = x.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 250); g.addColorStop(0, "rgba(255,220,160,.95)"); g.addColorStop(1, "rgba(255,220,160,0)"); x.fillStyle = g;
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]){ x.fillRect(40 + a * 220, 40 + b * 220, 205, 205); } });
    const lp = put(new THREE.PlaneGeometry(2.2, 2.4), new THREE.MeshBasicMaterial({ map:patch, transparent:true, opacity:.55, blending:THREE.AdditiveBlending, depthWrite:false }), -.9, .012, 1.1, A, false); lp.rotation.set(-Math.PI / 2, 0, .35); IS.sunPatch = lp;
    const sl = new THREE.SpotLight(0xffd29a, 2.2, 12, .5, .6, 1.4); sl.position.set(sx - 1.2, sy + 3, sz - .4); sl.target.position.set(-.9, 0, 1.1); sl.castShadow = true; sl.shadow.mapSize.set(1024, 1024); A.add(sl); A.add(sl.target); }
  /* light: warm low sun through the window, hemisphere, lamps */
  IS.hemiA = new THREE.HemisphereLight(0xffd7a8, 0x3a2414, .55); iScene.add(IS.hemiA);
  { const cl = new THREE.PointLight(0xffb070, .5, 9, 1.6); cl.position.set(.6, 2.2, -1); IS.attic_fill = cl; }
  const sunL = new THREE.SpotLight(0xffc27a, 3.4, 26, .55, .5, 1.1); sunL.position.set(.4, WY + .5, -AD - 4); sunL.target.position.set(.4, 0, -1.2); sunL.castShadow = true; sunL.shadow.mapSize.set(2048, 2048); sunL.shadow.bias = -.0006; A.add(sunL); A.add(sunL.target); A.add(IS.attic_fill);
  /* god-ray: soft volumetric shaft from the window plus a second from the skylight */
  const rayTex = cvTex(64, 256, (x, W, H) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(255,225,170,.9)"); g.addColorStop(1, "rgba(255,225,170,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); const s = x.createLinearGradient(0, 0, W, 0); s.addColorStop(0, "rgba(0,0,0,1)"); s.addColorStop(.5, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(0,0,0,1)"); x.globalCompositeOperation = "destination-out"; x.fillStyle = s; x.fillRect(0, 0, W, H); });
  const ray = (a, b, w0, w1, o) => { const d = b.clone().sub(a); const g = new THREE.CylinderGeometry(w0, w1, 1, 4, 1, true); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map:rayTex, transparent:true, opacity:o, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide }));
    m.scale.y = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize()); m.rotateY(Math.PI / 4); A.add(m); return m; };
  IS.beam = ray(new THREE.Vector3(0, WY, -AD + .1), new THREE.Vector3(.4, 0, -1.2), .85, 1.7, .22); IS.beam.material.uniforms = { o:{ value:.22 } };
  ray(new THREE.Vector3(-2.3, roofY(-2.3), .4), new THREE.Vector3(-.9, 0, 1.1), .6, 1.1, .16);
  /* dust motes drifting in the light */
  { const n = 380, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++){ const t = Math.random(); const inBeam = i % 3; if (inBeam){ pos[i * 3] = .2 * t + (Math.random() - .5) * (.6 + t * 1.6); pos[i * 3 + 1] = WY - t * WY + (Math.random() - .5) * .6; pos[i * 3 + 2] = -AD + t * (AD - 1.2) + (Math.random() - .5) * .8; } else { pos[i * 3] = (Math.random() - .5) * 9; pos[i * 3 + 1] = Math.random() * 3; pos[i * 3 + 2] = (Math.random() - .5) * 10; } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); const cv = document.createElement("canvas"); cv.width = cv.height = 32; const x = cv.getContext("2d"); const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, "rgba(255,240,200,1)"); gr.addColorStop(1, "rgba(255,240,200,0)"); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
    IS.dust = new THREE.Points(g, new THREE.PointsMaterial({ size:.03, map:new THREE.CanvasTexture(cv), transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, opacity:.85 })); IS.dust.userData.base = pos.slice(); A.add(IS.dust); }
  /* hanging lamps and a string of little bulbs along the ridge */
  IS.bulbs = [];
  for (const [x, z] of [[1.6, 2.2], [-1.2, -3.4]]){ put(new THREE.CylinderGeometry(.008, .008, RH - 2.4, 4), mat("#222"), x, (RH + 2.4) / 2, z, A, false); const sh = put(new THREE.ConeGeometry(.28, .22, 16, 1, true), mat("#2f3a34", { side:THREE.DoubleSide, flatShading:false }), x, 2.35, z, A); const bl = put(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshBasicMaterial({ color:0xffd28a, toneMapped:false }), x, 2.25, z, A, false);
    const pl = new THREE.PointLight(0xffb868, .8, 5, 2); pl.position.set(x, 2.15, z); A.add(pl); IS.bulbs.push(pl); }
  for (let i = 0; i <= 18; i++){ const z = -AD + .5 + i * (AD * 2 - 1) / 18, sag = .18 * Math.sin((i % 3) / 3 * Math.PI); const b = put(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshBasicMaterial({ color:i % 2 ? 0xffc870 : 0xffe0a0, toneMapped:false }), .9, RH - .45 - sag - .2 * Math.abs(Math.sin(i * .5)), z, A, false); }
  /* brick chimney through the right slope */
  { const br = cvTex(512, 512, (x, W, H) => { x.fillStyle = "#7a5a4a"; x.fillRect(0, 0, W, H); for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++){ const off = r % 2 ? 42 : 0; x.fillStyle = shade("#b06a50", -20 + ((r * 7 + c * 13) % 9) * 6); x.fillRect(c * 86 - off + 3, r * 32 + 3, 80, 26); } });
    br.wrapS = br.wrapT = THREE.RepeatWrapping; br.repeat.set(1, 3); put(new THREE.BoxGeometry(.9, RH + .5, .9), new THREE.MeshStandardMaterial({ map:br, roughness:.95 }), 3.6, (RH + .5) / 2, 2.4, A); }
  /* the rug with its pattern */
  { const rt = cvTex(1024, 768, (x, W, H) => { x.fillStyle = "#2f6b6a"; x.fillRect(0, 0, W, H); x.strokeStyle = "#e0b45a"; x.lineWidth = 10; x.strokeRect(30, 30, W - 60, H - 60); x.lineWidth = 4; x.strokeRect(54, 54, W - 108, H - 108);
      x.save(); x.translate(W / 2, H / 2); for (let k = 0; k < 12; k++){ x.rotate(Math.PI / 6); x.beginPath(); x.ellipse(120, 0, 90, 30, 0, 0, 7); x.stroke(); } x.beginPath(); x.arc(0, 0, 240, 0, 7); x.stroke(); x.beginPath(); x.arc(0, 0, 60, 0, 7); x.stroke(); x.restore();
      for (let i = 0; i < 3000; i++){ x.fillStyle = `rgba(0,0,0,${Math.random() * .08})`; x.fillRect(Math.random() * W, Math.random() * H, 3, 3); } });
    const rug = put(new THREE.BoxGeometry(3.4, .02, 2.5), new THREE.MeshStandardMaterial({ map:rt, roughness:1 }), -.8, .01, .9, A); rug.rotation.y = .12; }
  /* bookshelf along the right knee wall, full of books */
  { const g = new THREE.Group(); g.position.set(4.6, 0, -2.4); g.rotation.y = -Math.PI / 2; A.add(g); const wm = mat("#6a4026"); const W2 = 2.6, H2 = 1.5;
    put(new THREE.BoxGeometry(W2, H2, .05), mat("#4a2c18"), 0, H2 / 2, -.18, g); for (const x of [-W2 / 2, W2 / 2]) put(new THREE.BoxGeometry(.07, H2, .4), wm, x, H2 / 2, 0, g); for (let r = 0; r <= 3; r++) put(new THREE.BoxGeometry(W2, .06, .4), wm, 0, r * H2 / 3, 0, g);
    const cols = ["#8a2e2a", "#2e4a6a", "#3e6a3a", "#c9a14a", "#6a3a6a", "#a85a2a", "#3a3a3a", "#d6c6a0", "#5a7a8a"]; let s = 3;
    for (let r = 0; r < 3; r++){ let x = -W2 / 2 + .08; while (x < W2 / 2 - .12){ s = (s * 16807) % 2147483647; const w = .05 + (s % 7) * .012, h = .28 + (s % 11) * .018; if ((s % 13) === 0){ x += .15; continue; }
        const b = put(new THREE.BoxGeometry(w, h, .26), mat(cols[s % cols.length]), x + w / 2, r * H2 / 3 + .03 + h / 2, .02, g); if ((s % 17) === 0) { b.rotation.z = .35; b.position.x += .04; } x += w + .006; } } }
  /* stacked boxes, crates and sheet-covered furniture (ghostly lumps) */
  const card = cvTex(256, 256, (x, W, H) => { x.fillStyle = "#b8925a"; x.fillRect(0, 0, W, H); x.fillStyle = "rgba(230,210,160,.8)"; x.fillRect(W / 2 - 18, 0, 36, H); x.strokeStyle = "rgba(90,60,30,.5)"; x.strokeRect(4, 4, W - 8, H - 8); for (let i = 0; i < 800; i++){ x.fillStyle = `rgba(80,50,20,${Math.random() * .1})`; x.fillRect(Math.random() * W, Math.random() * H, 2, 2); } });
  const cardM = new THREE.MeshStandardMaterial({ map:card, roughness:.95 }), crateM = new THREE.MeshStandardMaterial({ map:plank(0, 0, "#a06a3a", 4), roughness:.9 });
  for (const [x, y, z, w, h, d, r, m] of [[-4.4, 0, -4.6, .8, .6, .7, .2, cardM], [-4.3, .6, -4.5, .7, .5, .6, -.1, cardM], [-3.4, 0, -5.2, .9, .7, .7, .1, crateM], [4.4, 0, 4.4, .9, .6, .8, -.3, cardM], [4.2, .6, 4.5, .6, .5, .6, .2, cardM], [-4.6, 0, 1.2, .7, .55, .6, .4, crateM], [2.8, 0, -5.3, .8, .5, .6, 0, cardM]])
    put(new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z, A).rotation.y = r;
  const sheetM = new THREE.MeshStandardMaterial({ color:C("#e8e0cf"), roughness:1 });
  const lump = (x, z, sx, sy, sz, ry) => { const g = new THREE.SphereGeometry(1, 20, 14); const p = g.attributes.position; for (let i = 0; i < p.count; i++){ let yy = p.getY(i); const xx = p.getX(i), zz = p.getZ(i); if (yy < 0) yy = -1 + (yy + 1) * .08; p.setXYZ(i, xx * (1 + Math.sin(yy * 9 + xx * 3) * .04) * (yy < -.6 ? 1.08 : 1), yy, zz * (1 + Math.cos(yy * 7 + zz * 4) * .04)); } g.computeVertexNormals();
    const m = put(g, sheetM, x, sy * .92, z, A); m.scale.set(sx, sy, sz); m.rotation.y = ry; return m; };
  lump(3.0, 4.6, .75, .95, .6, .3); lump(-3.9, -2.6, .6, .7, .9, -.2); lump(2.4, -4.6, .55, 1.15, .5, .5);
  /* an old bicycle leaning on the left knee wall */
  { const g = new THREE.Group(); g.position.set(-4.75, 0, -1.0); g.rotation.set(0, Math.PI / 2, -.12); A.add(g); const fm = mat("#8a2e2a", { metalness:.4, roughness:.5 }), tm = mat("#1a1a1a");
    for (const x of [-.55, .55]){ put(new THREE.TorusGeometry(.32, .03, 6, 24), tm, x, .34, 0, g); put(new THREE.TorusGeometry(.2, .006, 4, 16), mat("#999", { metalness:.8 }), x, .34, 0, g); }
    const bar = (ax, ay, bx, by) => { const l = Math.hypot(bx - ax, by - ay); const c = put(new THREE.CylinderGeometry(.022, .022, l, 6), fm, (ax + bx) / 2, (ay + by) / 2, 0, g); c.rotation.z = Math.atan2(bx - ax, by - ay) * -1; };
    bar(-.55, .34, -.05, .34); bar(-.05, .34, .3, .78); bar(-.55, .34, -.15, .78); bar(-.15, .78, .3, .78); bar(.55, .34, .3, .78); bar(.3, .78, .25, .95); put(new THREE.BoxGeometry(.22, .05, .1), tm, -.18, .84, 0, g); put(new THREE.CylinderGeometry(.015, .015, .4, 6), tm, .25, .95, 0, g).rotation.x = Math.PI / 2; }
  /* a rocking horse */
  { const g = new THREE.Group(); g.position.set(3.6, 0, -.6); g.rotation.y = -2.2; A.add(g); const hm = mat("#d8c8a8"), dm = mat("#8a3a2a"), rm = mat("#6a4026");
    const rk = put(new THREE.TorusGeometry(1.1, .035, 6, 30, 1.2), rm, 0, 1.18, .18, g); rk.rotation.z = -Math.PI / 2 - .6; const rk2 = rk.clone(); rk2.position.z = -.18; g.add(rk2);
    put(new THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(.16, .5, 4, 10) : new THREE.CylinderGeometry(.17, .17, .7, 10), hm, 0, .55, 0, g).rotation.z = Math.PI / 2;
    put(new THREE.CylinderGeometry(.08, .1, .35, 8), hm, .32, .78, 0, g).rotation.z = -.5; put(new THREE.BoxGeometry(.32, .16, .14), hm, .48, .92, 0, g); put(new THREE.BoxGeometry(.25, .04, .16), dm, -.02, .72, 0, g);
    for (const [x, z] of [[.22, .1], [.22, -.1], [-.22, .1], [-.22, -.1]]) put(new THREE.CylinderGeometry(.035, .03, .4, 6), hm, x, .25, z, g); put(new THREE.BoxGeometry(.05, .22, .06), mat("#3a2414"), .3, .92, 0, g); }
  /* picture frames leaning, a standing mirror, a little desk with a globe */
  for (const [x, z, w, h, r] of [[-4.2, -3.6, .6, .8, 1.3], [-4.25, -3.2, .5, .6, 1.4]]){ const f = new THREE.Group(); f.position.set(x, h / 2, z); f.rotation.set(0, r, -.12); A.add(f); put(new THREE.BoxGeometry(w, h, .05), mat("#c9a14a", { metalness:.3 }), 0, 0, 0, f); put(new THREE.PlaneGeometry(w * .8, h * .8), mat("#4a6a7a"), 0, 0, .03, f, false); }
  { const t = iprop("hi/Table_RoundSmall", .7, -2.9, -4.6, 0, A); const ch = iprop("hi/Chair_2", .9, -2.2, -4.2, .8, A);
    const g = new THREE.Group(); g.position.set(-2.9, .72, -4.6); A.add(g); const cv = document.createElement("canvas"); cv.width = 256; cv.height = 128; const x = cv.getContext("2d"); x.fillStyle = "#4f7f93"; x.fillRect(0, 0, 256, 128); x.fillStyle = "#c9b27a"; for (let i = 0; i < 14; i++){ x.beginPath(); x.ellipse(Math.random() * 256, 20 + Math.random() * 88, 10 + Math.random() * 24, 6 + Math.random() * 14, Math.random() * 3, 0, 7); x.fill(); }
    put(new THREE.CylinderGeometry(.09, .12, .06, 12), brass(), 0, .03, 0, g); put(new THREE.CylinderGeometry(.015, .015, .2, 6), brass(), 0, .12, 0, g); const sph = put(new THREE.SphereGeometry(.17, 24, 16), new THREE.MeshStandardMaterial({ map:new THREE.CanvasTexture(cv), roughness:.6 }), 0, .36, 0, g); sph.rotation.z = .4; IS.globe = sph; }
  iprop("hi/Houseplant_3", .9, -4.6, 4.8, 0, A); iprop("hi/Drawer_4", .9, 4.75, .9, -Math.PI / 2, A); iprop("hi/Light_Floor2", 1.4, 4.6, 3.3, 0, A);
  /* cobwebs in the corners */
  { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.strokeStyle = "rgba(240,240,240,.5)"; x.lineWidth = 1.4; for (let k = 0; k < 9; k++){ const a = k / 8 * Math.PI / 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 256, Math.sin(a) * 256); x.stroke(); }
    for (let r = 30; r < 256; r += 30){ x.beginPath(); for (let k = 0; k <= 8; k++){ const a = k / 8 * Math.PI / 2, rr = r * (1 + (k % 2) * .06); k ? x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : x.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.stroke(); }
    const tx = new THREE.CanvasTexture(cv); for (const [px, py, pz, ry, rz] of [[-1.2, 3.0, -5.9, 0, 0], [1.4, 3.0, -5.9, 0, Math.PI / 2], [-4.9, .95, -5.9, 0, -.4], [4.9, .95, 5.9, Math.PI, .4]]){ const m = put(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map:tx, transparent:true, depthWrite:false, side:THREE.DoubleSide }), px, py, pz, A, false); m.rotation.set(0, ry, rz); } }
  IS.atticFog = new THREE.FogExp2(0x4a3020, .045);
