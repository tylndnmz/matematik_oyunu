/* =================== living faces for the Quaternius characters =================== */
const FACES = [];
const FACE_W = 512, FACE_H = 410;
const FACE_GEO = (() => { const g = new THREE.PlaneGeometry(.86, .69, 18, 12); const p = g.attributes.position; for (let i = 0; i < p.count; i++){ const x = p.getX(i); p.setZ(i, .503 - .78 * x * x); } g.translate(0, .385, 0); g.computeVertexNormals(); return g; })();
const FACE_STYLE = {
  "qc/Casual_Female":  { iris:"#6b4a2a", brow:"#4a2a14", lash:true,  blush:.9, freckles:true },
  "qc/Casual3_Female": { iris:"#2f6a5a", brow:"#1f1410", lash:true,  blush:.8 },
  "qc/Casual_Male":    { iris:"#4a6a8a", brow:"#5a3216", lash:false, blush:.5 },
  "qc/Casual3_Male":   { iris:"#5a3a1e", brow:"#20140c", lash:false, blush:.5, freckles:true },
  "qc/Doctor_Female_Old": { iris:"#4a5a6a", brow:"#d9d4cc", lash:true, blush:.35, old:true },
  "qc/OldClassy_Female":  { iris:"#5a4a3a", brow:"#cfc8bf", lash:true, blush:.35, old:true },
  "qc/OldClassy_Male":    { iris:"#4a4a4a", brow:"#d6d0c6", lash:false, blush:.25, old:true },
  "qc/Doctor_Male_Old":   { iris:"#3a3a3a", brow:"#e0dad0", lash:false, blush:.25, old:true },
  "qc/Pirate_Male":       { iris:"#2a1a10", brow:"#1a120c", lash:false, blush:.3 }
};
const EXPR = { neutral:{ smile:.35, brow:0, tilt:0, open:1 }, happy:{ smile:1, brow:.4, tilt:0, open:.9 }, surprise:{ smile:-.1, brow:1, tilt:0, open:1.25, o:true },
  worried:{ smile:-.4, brow:.5, tilt:.6, open:1.05 }, smug:{ smile:.8, brow:-.2, tilt:-.3, open:.55 }, think:{ smile:0, brow:.3, tilt:.3, open:.9, side:.3 }, wink:{ smile:1, brow:.3, tilt:0, open:1, wink:true } };
function addFace(o, n){ let head = null; o.traverse(c => { if (c.isBone && c.name === "Head") head = c; }); if (!head || o.userData.face) return null;
  o.traverse(c => { if (c.isSkinnedMesh) c.skeleton.pose(); }); o.updateMatrixWorld(true); const hp = o.worldToLocal(head.getWorldPosition(new THREE.Vector3()));
  let skin = "#e8b88e"; o.traverse(c => { if (c.isMesh) for (const m of [].concat(c.material)) if (m.name === "Skin") skin = "#" + m.color.clone().convertLinearToSRGB().getHexString(); });
  const cv = document.createElement("canvas"); cv.width = FACE_W; cv.height = FACE_H; const tex = new THREE.CanvasTexture(cv); tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 4;
  const geo = FACE_GEO.clone(); { const meshes = []; o.traverse(c => { if (c.isMesh && c.geometry !== FACE_GEO) meshes.push(c); }); const rc = new THREE.Raycaster(), P = geo.attributes.position, dir = new THREE.Vector3(0, 0, -1).transformDirection(o.matrixWorld).normalize();
    for (let i = 0; i < P.count; i++){ const v = new THREE.Vector3(hp.x + P.getX(i), hp.y + P.getY(i), hp.z + 2.5); const from = o.localToWorld(v.clone()); rc.set(from, dir); rc.far = 5; const hits = rc.intersectObjects(meshes, false);
      const h = hits.find(k => { const mm = Array.isArray(k.object.material) ? k.object.material[k.face.materialIndex] : k.object.material; return mm && mm.name === "Skin"; });
      if (h){ const lp = o.worldToLocal(h.point.clone()); const z = lp.z - hp.z + .012; if (z > .25 && z < .75) P.setZ(i, Math.max(P.getZ(i), z)); } } P.needsUpdate = true; geo.computeVertexNormals(); }
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map:tex, transparent:true, roughness:.6, metalness:0, polygonOffset:true, polygonOffsetFactor:-4, polygonOffsetUnits:-4, depthWrite:false }));
  m.position.copy(hp); m.renderOrder = 2; o.add(m); o.updateMatrixWorld(true); head.attach(m); m.frustumCulled = false;
  const F = { o, m, cv, ctx:cv.getContext("2d"), tex, skin, sty:Object.assign({ iris:"#4a3020", brow:"#3a2414", lash:false, blush:.5 }, FACE_STYLE[n] || {}),
    st:{ blink:0, mouth:0, lx:0, ly:0 }, ex:Object.assign({}, EXPR.neutral), exT:null, next:1 + Math.random() * 3, bt:-1, lt:0, talk:false, ta:0, dirty:true };
  o.userData.face = F; FACES.push(F); drawFace(F); return F; }
function faceExpr(o, name, hold){ const F = o && o.userData.face; if (!F) return; F.ex = Object.assign({}, EXPR[name] || EXPR.neutral); F.dirty = true; clearTimeout(F.exT); if (hold) F.exT = setTimeout(() => { F.ex = Object.assign({}, EXPR.neutral); F.dirty = true; }, hold); }
function faceTalk(o, on){ const F = o && o.userData.face; if (F){ F.talk = on; F.dirty = true; } }
function faceLook(o, x, y){ const F = o && o.userData.face; if (F){ F.st.lx = x; F.st.ly = y; F.lt = 2.5; F.dirty = true; } }
function shownChain(o){ while (o){ if (!o.visible) return false; o = o.parent; } return true; }
function faceTick(dt){ for (const F of FACES){ if (!F.o.parent || !shownChain(F.o)) continue;
    F.next -= dt; if (F.next < 0 && F.bt < 0){ F.bt = 0; F.next = 1.8 + Math.random() * 3.5; if (Math.random() < .15) F.next = .25; }
    if (F.bt >= 0){ F.bt += dt; const k = F.bt / .07; F.st.blink = k < 1 ? k : k < 2.2 ? 1 : k < 3.2 ? 3.2 - k : 0; if (k >= 3.2){ F.bt = -1; F.st.blink = 0; } F.dirty = true; }
    if (F.talk){ F.ta += dt; F.st.mouth = Math.max(0, Math.sin(F.ta * 13) * .55 + Math.sin(F.ta * 7.3 + 1) * .35 + .15); F.dirty = true; } else if (F.st.mouth){ F.st.mouth = 0; F.dirty = true; }
    F.lt -= dt; if (F.lt < 0){ F.lt = .8 + Math.random() * 2.6; F.st.lx = (Math.random() - .5) * .7; F.st.ly = (Math.random() - .5) * .35; F.dirty = true; }
    if (F.dirty){ drawFace(F); F.dirty = false; } } }
function drawFace(F){ const x = F.ctx, W = FACE_W, H = FACE_H, s = F.sty, e = F.ex, st = F.st;
  const U = v => (v + .43) / .86 * W, V = v => (1 - (v - .04) / .69) * H; x.clearRect(0, 0, W, H); x.lineCap = "round"; x.lineJoin = "round";
  /* blush and freckles */
  if (s.blush){ for (const sx of [-1, 1]){ const g = x.createRadialGradient(U(sx * .27), V(.2), 2, U(sx * .27), V(.2), 46); g.addColorStop(0, `rgba(240,110,110,${.38 * s.blush})`); g.addColorStop(1, "rgba(240,110,110,0)"); x.fillStyle = g; x.beginPath(); x.ellipse(U(sx * .27), V(.2), 52, 34, 0, 0, 7); x.fill(); } }
  if (s.freckles){ x.fillStyle = "rgba(150,80,40,.45)"; for (const [a, b] of [[-.28, .24], [-.24, .21], [-.31, .2], [.28, .24], [.24, .21], [.31, .2]]){ x.beginPath(); x.arc(U(a), V(b), 3.2, 0, 7); x.fill(); } }
  /* eyes */
  const ey = .32, ex = .165, rx = 56, ry = 70 * (e.open || 1);
  for (const sx of [-1, 1]){ const cx = U(sx * ex), cy = V(ey); const shut = (e.wink && sx > 0) ? 1 : st.blink;
    x.save(); x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.clip();
    x.fillStyle = "#fffdf8"; x.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
    const ix = cx + (st.lx + (e.side || 0)) * 26, iy = cy + st.ly * 22 + 6, ir = e.o ? 33 : 40;
    const g = x.createRadialGradient(ix, iy - 6, 4, ix, iy, ir); g.addColorStop(0, shade(s.iris, 40)); g.addColorStop(.75, s.iris); g.addColorStop(1, shade(s.iris, -40)); x.fillStyle = g; x.beginPath(); x.arc(ix, iy, ir, 0, 7); x.fill();
    x.fillStyle = "#120a06"; x.beginPath(); x.arc(ix, iy + 1, ir * .5, 0, 7); x.fill();
    x.fillStyle = "#fff"; x.beginPath(); x.arc(ix - ir * .35, iy - ir * .42, ir * .3, 0, 7); x.fill(); x.beginPath(); x.arc(ix + ir * .35, iy + ir * .3, ir * .13, 0, 7); x.fill();
    x.fillStyle = "rgba(60,30,20,.18)"; x.fillRect(cx - rx, cy - ry, rx * 2, ry * .35);
    if (shut > 0){ x.fillStyle = F.skin; x.fillRect(cx - rx - 2, cy - ry - 2, rx * 2 + 4, (ry * 2 + 4) * shut); }
    x.restore();
    x.strokeStyle = "#2a160c"; x.lineWidth = s.lash ? 9 : 6;
    if (shut > .85){ x.beginPath(); x.ellipse(cx, cy + ry * .2, rx * .9, ry * .35, 0, .15 * Math.PI, .85 * Math.PI); x.stroke(); }
    else { const top = cy - ry + (ry * 2) * shut; x.beginPath(); if (shut > .05){ x.moveTo(cx - rx * Math.sqrt(Math.max(0, 1 - Math.pow((top - cy) / ry, 2))), top); x.lineTo(cx + rx * Math.sqrt(Math.max(0, 1 - Math.pow((top - cy) / ry, 2))), top); } else x.ellipse(cx, cy, rx, ry, 0, 1.08 * Math.PI, 1.92 * Math.PI); x.stroke();
      x.lineWidth = 3; x.strokeStyle = "rgba(42,22,12,.45)"; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, .1 * Math.PI, .9 * Math.PI); x.stroke();
      if (s.lash){ x.strokeStyle = "#2a160c"; x.lineWidth = 6; const ox = cx + sx * rx * .92, oy = cy - ry * .45 + (ry * 2) * shut * .5; x.beginPath(); x.moveTo(ox, oy); x.lineTo(ox + sx * 16, oy - 14); x.moveTo(ox - sx * 8, oy - 12); x.lineTo(ox + sx * 4, oy - 26); x.stroke(); } }
    /* brows */
    const by = V(.5 + (e.brow || 0) * .045), tilt = (e.tilt || 0) * 14 * -1;
    x.strokeStyle = s.brow; x.lineWidth = s.old ? 15 : 12; x.beginPath(); x.moveTo(cx - sx * 34, by + tilt); x.quadraticCurveTo(cx, by - 12, cx + sx * 38, by + 4); x.stroke(); }
  /* nose */
  x.strokeStyle = "rgba(120,60,40,.35)"; x.lineWidth = 5; x.beginPath(); x.arc(U(0), V(.25), 10, .15 * Math.PI, .85 * Math.PI); x.stroke();
  /* mouth */
  const mx = U(0), my = V(.155), m = st.mouth;
  if (m > .08 || e.o){ const mo = Math.max(m, e.o ? .55 : 0), w = 26 + 12 * mo, h = 8 + 26 * mo;
    x.fillStyle = "#5a1e16"; x.beginPath(); x.ellipse(mx, my + 2, w, h, 0, 0, 7); x.fill(); x.fillStyle = "#e07a78"; x.beginPath(); x.ellipse(mx, my + h * .55, w * .62, h * .38, 0, 0, 7); x.fill();
    x.fillStyle = "#fffaf0"; x.fillRect(mx - w * .6, my + 2 - h, w * 1.2, Math.min(8, h * .35)); x.strokeStyle = "#3a160e"; x.lineWidth = 5; x.beginPath(); x.ellipse(mx, my + 2, w, h, 0, 0, 7); x.stroke(); }
  else { const sm = e.smile; x.strokeStyle = "#4a1c12"; x.lineWidth = 7; x.beginPath(); x.moveTo(mx - 30, my - sm * 6); x.quadraticCurveTo(mx, my + sm * 22, mx + 30, my - sm * 6 - (e.tilt < 0 ? 8 : 0)); x.stroke(); }
  F.tex.needsUpdate = true; }
function shade(hex, a){ const c = new THREE.Color(hex); const k = 1 + a / 100; c.r = Math.min(1, c.r * k); c.g = Math.min(1, c.g * k); c.b = Math.min(1, c.b * k); return "#" + c.getHexString(); }
/* =================== hero outfits: colours + explorer gear =================== */
const HERO_LOOK = {
  "qc/Casual_Female":  { Shirt:"#2f9e9a", Pants:"#c9a46a", Belt:"#6b3a1e", Hair:"#8a3f1c", gear:["pack", "scarf"], pack:"#b0743a", scarf:"#d64a3a" },
  "qc/Casual3_Female": { Shirt:"#f07b5e", Pants:"#3e5c8a", Belt:"#4a2a14", Hair:"#2a1b14", gear:["pack", "band"], pack:"#4f8a4a", band:"#f2c14e" },
  "qc/Casual_Male":    { Shirt:"#e8b04a", Pants:"#5f6f3a", Belt:"#4a2a14", Hair:"#7a4422", gear:["pack", "hat"], pack:"#8a5a30", hat:"#cdb68a" },
  "qc/Casual3_Male":   { Shirt:"#4aa3df", Pants:"#7a5230", Belt:"#3a2414", Hair:"#2f1d12", gear:["satchel", "scarf"], pack:"#a0522d", scarf:"#3f9a5a" }
};
function lookColor(o, n){ const L = HERO_LOOK[n]; if (!L) return; o.traverse(c => { if (c.isMesh) for (const m of [].concat(c.material)) if (L[m.name]) m.color.set(L[m.name]).convertSRGBToLinear(); }); }
function dressHero(o, n){ const L = HERO_LOOK[n]; if (!L || o.userData.dressed) return; o.userData.dressed = 1; o.traverse(c => { if (c.isSkinnedMesh) c.skeleton.pose(); }); o.updateMatrixWorld(true);
  const M = (c, o2 = {}) => new THREE.MeshStandardMaterial(Object.assign({ color:new THREE.Color(c).convertSRGBToLinear(), roughness:.8, flatShading:true }, o2));
  const bone = nm => { let b = null; o.traverse(c => { if (c.isBone && c.name === nm) b = c; }); return b; }; const at = (nm, build) => { const b = bone(nm); if (!b) return; const g = new THREE.Group(); build(g); o.add(g); o.updateMatrixWorld(true); b.attach(g); g.traverse(c => { if (c.isMesh){ c.castShadow = true; c.frustumCulled = false; } }); };
  const box = (g, w, h, d, m, x, y, z, rx = 0, rz = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.rotation.set(rx, 0, rz); g.add(b); return b; };
  const strap = M("#4a2a14"), buckle = M("#d6a640", { metalness:.6, roughness:.4 });
  if (L.gear.includes("pack")) at("Torso", g => { const pm = M(L.pack), dk = M(shade(L.pack, -35));
    box(g, .5, .56, .24, pm, 0, 1.5, -.35); box(g, .52, .2, .27, dk, 0, 1.72, -.35); box(g, .3, .22, .1, dk, 0, 1.38, -.5); box(g, .06, .06, .02, buckle, 0, 1.66, -.49);
    for (const sx of [-1, 1]){ box(g, .07, .58, .04, strap, sx * .17, 1.53, .225); box(g, .07, .04, .46, strap, sx * .17, 1.83, .0); box(g, .1, .2, .14, dk, sx * .29, 1.42, -.35); }
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .6, 10), M("#c0392b")); roll.rotation.z = Math.PI / 2; roll.position.set(0, 1.86, -.36); g.add(roll); });
  if (L.gear.includes("satchel")) at("Torso", g => { const pm = M(L.pack); const s = box(g, .09, .9, .04, strap, 0, 1.55, .225, 0, .78); box(g, .09, .9, .04, strap, 0, 1.55, -.225, 0, -.78);
    const bag = box(g, .38, .3, .14, pm, -.3, 1.15, .12, 0, 0); box(g, .4, .14, .16, M(shade(L.pack, -30)), -.3, 1.26, .12); box(g, .05, .05, .02, buckle, -.3, 1.22, .21); });
  if (L.gear.includes("scarf")) at("Neck", g => { const sm = M(L.scarf); const t = new THREE.Mesh(new THREE.TorusGeometry(.2, .075, 8, 16), sm); t.rotation.x = Math.PI / 2; t.position.set(0, 2.03, .01); t.scale.set(1.05, 1, 1); g.add(t);
    box(g, .11, .32, .05, sm, .1, 1.86, .2, .1, .15); box(g, .11, .26, .05, sm, .02, 1.88, .21, .1, -.1); });
  if (L.gear.includes("hat")){
    /* the hair is pressed flat under the hat: everything above the brim is squashed down and pulled inside the crown */
    const v = new THREE.Vector3(), inv = new THREE.Matrix4(); o.traverse(c => { if (!c.isMesh || ![].concat(c.material).some(m => m && m.name === "Hair")) return; c.geometry = c.geometry.clone(); const P = c.geometry.attributes.position; inv.copy(c.matrixWorld).invert();
      for (let i = 0; i < P.count; i++){ v.fromBufferAttribute(P, i).applyMatrix4(c.matrixWorld); o.worldToLocal(v); if (v.y <= 2.94) continue;
        v.y = 2.94 + (v.y - 2.94) * .3; const R = v.y > 2.99 ? .46 : .56, zc = v.z + .02, r = Math.hypot(v.x, zc); if (r > R){ v.x *= R / r; v.z = zc * R / r - .02; }
        o.localToWorld(v); v.applyMatrix4(inv); P.setXYZ(i, v.x, v.y, v.z); } P.needsUpdate = true; c.geometry.computeVertexNormals(); c.geometry.computeBoundingSphere(); });
    at("Head", g => { const hm = M(L.hat), bm = M("#6b4a2a");
      const br = new THREE.Mesh(new THREE.CylinderGeometry(.74, .76, .045, 24), hm); br.position.set(0, 2.99, 0); br.rotation.x = -.06; g.add(br);
      const cr = new THREE.Mesh(new THREE.CylinderGeometry(.44, .52, .38, 18), hm); cr.position.set(0, 3.2, -.02); g.add(cr);
      const top = new THREE.Mesh(new THREE.SphereGeometry(.44, 18, 6, 0, Math.PI * 2, 0, Math.PI / 2), hm); top.scale.y = .22; top.position.set(0, 3.39, -.02); g.add(top);
      const bd = new THREE.Mesh(new THREE.CylinderGeometry(.525, .53, .09, 18), bm); bd.position.set(0, 3.06, -.02); g.add(bd); }); }
  if (L.gear.includes("band")) at("Head", g => { const t = new THREE.Mesh(new THREE.TorusGeometry(.5, .045, 6, 20), M(L.band)); t.rotation.x = Math.PI / 2 - .25; t.position.set(0, 2.17 + .66, -.03); t.scale.set(1.12, 1.18, 1); g.add(t); });
}
