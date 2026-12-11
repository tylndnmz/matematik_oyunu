/* ---------------- set C: the guild hall interior (narration vistas) ---------------- */
const HX = -400;
function cvTex(w, h, draw){ const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; }
function buildHall(){
  const G = new THREE.Group(); G.position.set(HX, 0, 0); G.visible = false; iScene.add(G); IS.hall = G;
  const brass = new THREE.MeshStandardMaterial({ color:C("#d6a640"), metalness:.85, roughness:.3 }), darkW = mat("#5a3520", { flatShading:false }), midW = mat("#8a5530", { flatShading:false });
  /* floor, walls, wainscot, beams */
  const ft = woodTex(); ft.repeat.set(4, 3); put(new THREE.BoxGeometry(12, .2, 9), new THREE.MeshStandardMaterial({ map:ft, color:C("#e0aa70"), roughness:.8 }), 0, -.1, 0, G);
  const plaster = mat("#f2e2c4", { flatShading:false, roughness:.95 });
  const WALL_H = 4.4;
  /* back wall with three tall arched window openings */
  const wins = [-3, 0, 3], ww = 1.4, wh = 2.6, wy = .9;
  { const sh = new THREE.Shape(); sh.moveTo(-6, 0); sh.lineTo(6, 0); sh.lineTo(6, WALL_H); sh.lineTo(-6, WALL_H); sh.lineTo(-6, 0);
    for (const x of wins){ const h = new THREE.Path(); h.moveTo(x - ww / 2, wy); h.lineTo(x + ww / 2, wy); h.lineTo(x + ww / 2, wy + wh - ww / 2); h.absarc(x, wy + wh - ww / 2, ww / 2, 0, Math.PI, false); h.lineTo(x - ww / 2, wy); sh.holes.push(h); }
    const g = new THREE.ExtrudeGeometry(sh, { depth:.35, bevelEnabled:false }); put(g, plaster, 0, 0, -4.5 - .35, G); }
  put(new THREE.BoxGeometry(.3, WALL_H, 9), plaster, -6.15, WALL_H / 2, 0, G); put(new THREE.BoxGeometry(.3, WALL_H, 9), plaster, 6.15, WALL_H / 2, 0, G);
  for (const [x, z, w, d] of [[-5.98, 0, .06, 9], [5.98, 0, .06, 9], [0, -4.47, 12, .06]]) put(new THREE.BoxGeometry(w, .85, d), darkW, x, .43, z, G);
  put(new THREE.BoxGeometry(12.4, .2, 9.4), mat("#7a4a2a"), 0, WALL_H + .1, 0, G);
  for (let z = -3.6; z <= 3.6; z += 1.8) put(new THREE.BoxGeometry(12, .28, .24), darkW, 0, WALL_H - .14, z, G);
  /* window frames, mullions, sills */
  for (const x of wins){ put(new THREE.BoxGeometry(ww + .2, .12, .5), midW, x, wy - .02, -4.45, G);
    put(new THREE.BoxGeometry(.06, wh, .06), darkW, x, wy + wh / 2, -4.6, G, false); put(new THREE.BoxGeometry(ww, .06, .06), darkW, x, wy + wh * .45, -4.6, G, false); put(new THREE.BoxGeometry(ww, .06, .06), darkW, x, wy + wh * .78, -4.6, G, false); }
  /* the view outside: sky, sea, a far island, a tiny black sail */
  const view = cvTex(1024, 512, (x, w, h) => { let g = x.createLinearGradient(0, 0, 0, h * .62); g.addColorStop(0, "#8fd0f2"); g.addColorStop(1, "#fdf1d4"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++){ x.fillStyle = "rgba(255,255,255,.75)"; const cx = Math.random() * w, cy = 40 + Math.random() * 140; for (let k = 0; k < 5; k++){ x.beginPath(); x.ellipse(cx + k * 22, cy + Math.sin(k) * 6, 34, 16, 0, 0, 7); x.fill(); } }
    g = x.createLinearGradient(0, h * .62, 0, h); g.addColorStop(0, "#3fb6c8"); g.addColorStop(1, "#1f7f9c"); x.fillStyle = g; x.fillRect(0, h * .62, w, h * .38);
    x.fillStyle = "#4e8a5a"; x.beginPath(); x.moveTo(90, h * .63); x.quadraticCurveTo(220, h * .5, 360, h * .63); x.fill(); x.fillStyle = "#6fa86a"; x.beginPath(); x.moveTo(700, h * .63); x.quadraticCurveTo(800, h * .55, 930, h * .63); x.fill();
    for (let i = 0; i < 260; i++){ x.fillStyle = `rgba(255,255,255,${.2 + Math.random() * .5})`; x.fillRect(Math.random() * w, h * .64 + Math.random() * h * .36, 6 + Math.random() * 14, 2); }
    x.fillStyle = "#1d1a2e"; x.beginPath(); x.moveTo(560, h * .615); x.lineTo(574, h * .55); x.lineTo(586, h * .615); x.fill(); x.fillRect(552, h * .612, 40, 5); });
  { const v = put(new THREE.PlaneGeometry(14, 7), new THREE.MeshBasicMaterial({ map:view }), 0, 2.4, -7.5, G, false); v.material.toneMapped = false; }
  /* sunlight through the windows, god rays, dust */
  const sun = new THREE.DirectionalLight(0xfff0d0, 1.7); sun.position.set(HX + 1.5, 6, -9); sun.target.position.set(HX, 0, -1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left:-7, right:7, top:7, bottom:-7, near:1, far:25 }); sun.shadow.bias = -.0008; iScene.add(sun); iScene.add(sun.target); IS.hallLights = [sun];
  const warm = new THREE.PointLight(0xffc488, .9, 14, 1.5); warm.position.set(HX, 3.6, .8); iScene.add(warm); IS.hallLights.push(warm);
  const fill = new THREE.PointLight(0xbfe4ff, .5, 12, 1.5); fill.position.set(HX, 2.2, -3.6); iScene.add(fill); IS.hallLights.push(fill);
  const rayM = new THREE.MeshBasicMaterial({ color:0xfff1c8, transparent:true, opacity:.09, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide });
  for (const x of wins){ const r = new THREE.Mesh(new THREE.CylinderGeometry(.6, 1.1, 5.4, 4, 1, true), rayM); r.rotation.set(-1.05, 0, Math.PI / 4); r.position.set(x + .1, 1.7, -2.4); G.add(r); }
  { const n = 160, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3); for (let i = 0; i < n; i++){ a[i * 3] = (Math.random() - .5) * 8; a[i * 3 + 1] = .4 + Math.random() * 3.2; a[i * 3 + 2] = -4 + Math.random() * 4; }
    g.setAttribute("position", new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color:0xfff3d0, size:.035, transparent:true, opacity:.8, depthWrite:false, blending:THREE.AdditiveBlending })); p.userData.base = a.slice(); G.add(p); IS.hallDust = p; }
  /* the big table with the live map on it */
  const T = new THREE.Group(); T.position.set(0, 0, -2.6); G.add(T); IS.hallTable = T;
  put(new THREE.BoxGeometry(3.6, .12, 1.8), midW, 0, .66, 0, T); put(new THREE.BoxGeometry(3.4, .1, 1.6), darkW, 0, .56, 0, T);
  for (const [x, z] of [[-1.6, -.7], [1.6, -.7], [-1.6, .7], [1.6, .7]]){ put(new THREE.CylinderGeometry(.07, .09, .56, 10), darkW, x, .28, z, T); put(new THREE.SphereGeometry(.1, 10, 8), darkW, x, .2, z, T); }
  { const mw = 2.6, mh = mw * CH / CW; const mp = put(new THREE.PlaneGeometry(mw, mh), new THREE.MeshStandardMaterial({ map:paperTex, roughness:.9, transparent:true, alphaTest:.05 }), -.15, .725, .05, T); mp.rotation.x = -Math.PI / 2; mp.rotation.z = .03; IS.hallMap = mp; }
  /* dividers (pergel) */
  const divider = (open = .5) => { const g = new THREE.Group(); put(new THREE.CylinderGeometry(.03, .03, .06, 10), brass, 0, .36, 0, g); put(new THREE.SphereGeometry(.025, 8, 6), brass, 0, .4, 0, g);
    for (const s of [-1, 1]){ const leg = new THREE.Group(); leg.position.y = .35; leg.rotation.z = s * open * .5; g.add(leg); put(new THREE.CylinderGeometry(.012, .004, .36, 6), brass, 0, -.18, 0, leg); } return g; };
  { const d = divider(.6); d.position.set(.95, .72, .35); d.rotation.set(0, .4, 0); T.add(d); const d2 = divider(.3); d2.rotation.set(Math.PI / 2, 0, .9); d2.position.set(-1.2, .745, -.55); T.add(d2); }
  /* rulers */
  const rulerTex = cvTex(512, 48, (x, w, h) => { x.fillStyle = "#e9cf94"; x.fillRect(0, 0, w, h); x.strokeStyle = "#4a2e14"; x.lineWidth = 2; for (let i = 0; i <= 50; i++){ const X = 6 + i * (w - 12) / 50; x.beginPath(); x.moveTo(X, 0); x.lineTo(X, i % 5 ? 12 : 22); x.stroke(); } });
  const ruler = (len = 1) => { const m = [mat("#c9a66a"), mat("#c9a66a"), new THREE.MeshStandardMaterial({ map:rulerTex, roughness:.7 }), mat("#c9a66a"), mat("#c9a66a"), mat("#c9a66a")]; return new THREE.Mesh(new THREE.BoxGeometry(len, .015, .09), m); };
  { const r = ruler(1.1); r.position.set(.6, .74, -.5); r.rotation.y = -.25; T.add(r); const r2 = ruler(.8); r2.position.set(-1.35, .74, .55); r2.rotation.y = 1.2; T.add(r2); }
  /* ink pots, quills, candle, scrolls, globe, magnifier */
  const glass = new THREE.MeshStandardMaterial({ color:C("#1d2a3a"), roughness:.15, metalness:.2 });
  const quillM = new THREE.MeshStandardMaterial({ color:C("#fbf6ea"), side:THREE.DoubleSide, roughness:.8 });
  for (const [x, z] of [[1.3, -.55], [1.45, -.35], [-.9, .62]]){ put(new THREE.CylinderGeometry(.06, .075, .1, 12), glass, x, .77, z, T); put(new THREE.CylinderGeometry(.03, .03, .03, 10), brass, x, .835, z, T);
    const q = new THREE.Mesh(new THREE.PlaneGeometry(.06, .42), quillM); q.geometry.translate(0, .21, 0); q.position.set(x, .8, z); q.rotation.set(.3, x, -.35); T.add(q); }
  { const c = put(new THREE.CylinderGeometry(.04, .04, .22, 10), mat("#fff3da", { flatShading:false }), 1.5, .83, .55, T); put(new THREE.CylinderGeometry(.09, .1, .03, 12), brass, 1.5, .72, .55, T);
    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ color:0xffc060, transparent:true, opacity:.95, blending:THREE.AdditiveBlending, depthWrite:false })); fl.scale.set(.05, .1, 1); fl.position.set(1.5, .98, .55); T.add(fl); IS.hallFlame = fl;
    const cl = new THREE.PointLight(0xffb060, .6, 3, 2); cl.position.set(1.5, 1.05, .55); T.add(cl); IS.hallCandle = cl; }
  const scrollM = mat("#efdfb4", { flatShading:false }), ribbon = mat("#b5422e");
  for (const [x, z, ry, l] of [[-1.55, -.2, .2, .7], [-1.45, -.05, .5, .55], [1.1, .1, 1.4, .6]]){ const s = put(new THREE.CylinderGeometry(.05, .05, l, 12), scrollM, x, .77, z, T); s.rotation.set(0, ry, Math.PI / 2); put(new THREE.TorusGeometry(.052, .012, 6, 12), ribbon, x, .77, z, T).rotation.set(0, ry + Math.PI / 2, 0); }
  { const g = new THREE.Group(); g.position.set(-1.45, .72, -.6); T.add(g); put(new THREE.CylinderGeometry(.1, .14, .04, 14), darkW, 0, .02, 0, g); put(new THREE.CylinderGeometry(.015, .015, .25, 6), brass, 0, .14, 0, g);
    const gt = cvTex(512, 256, (x, w, h) => { x.fillStyle = "#4aa6b8"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9c27a"; for (let i = 0; i < 14; i++){ x.beginPath(); x.ellipse(Math.random() * w, 40 + Math.random() * (h - 80), 20 + Math.random() * 50, 10 + Math.random() * 30, Math.random() * 3, 0, 7); x.fill(); } x.strokeStyle = "rgba(255,255,255,.35)"; for (let i = 1; i < 8; i++){ x.beginPath(); x.moveTo(i * w / 8, 0); x.lineTo(i * w / 8, h); x.stroke(); } });
    const gl = put(new THREE.SphereGeometry(.16, 24, 16), new THREE.MeshStandardMaterial({ map:gt, roughness:.5 }), 0, .34, 0, g); gl.rotation.z = .4; IS.hallGlobe = gl; put(new THREE.TorusGeometry(.18, .008, 6, 32), brass, 0, .34, 0, g).rotation.y = Math.PI / 2; }
  { const g = new THREE.Group(); g.position.set(.3, .735, .45); g.rotation.y = .7; T.add(g); put(new THREE.TorusGeometry(.08, .012, 8, 24), brass, 0, 0, 0, g).rotation.x = Math.PI / 2; const ln = put(new THREE.CircleGeometry(.075, 24), new THREE.MeshStandardMaterial({ color:0xddeeff, transparent:true, opacity:.25, roughness:0 }), 0, .002, 0, g, false); ln.rotation.x = -Math.PI / 2; put(new THREE.CylinderGeometry(.014, .018, .18, 8), darkW, .17, 0, 0, g).rotation.z = Math.PI / 2; }
  /* chairs */
  for (const [x, z, r] of [[-1.1, -3.8, 0], [1.1, -3.8, 0]]){ const c = iprop("hi/Chair_2", .95, x, z, r, G); }
  /* chandelier */
  { const g = new THREE.Group(); g.position.set(0, 3.2, -2.6); G.add(g); put(new THREE.TorusGeometry(.7, .03, 8, 32), brass, 0, 0, 0, g).rotation.x = Math.PI / 2; put(new THREE.CylinderGeometry(.01, .01, 1.2, 4), darkW, 0, .6, 0, g, false);
    for (let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2; put(new THREE.CylinderGeometry(.025, .025, .12, 8), mat("#fff3da"), Math.cos(a) * .7, .08, Math.sin(a) * .7, g, false); const f = new THREE.Sprite(new THREE.SpriteMaterial({ color:0xffc060, transparent:true, opacity:.9, blending:THREE.AdditiveBlending, depthWrite:false })); f.scale.set(.05, .09, 1); f.position.set(Math.cos(a) * .7, .19, Math.sin(a) * .7); g.add(f); } }
  /* the wall map */
  const wmap = cvTex(1024, 680, (x, w, h) => { x.fillStyle = "#ead7a6"; x.fillRect(0, 0, w, h); const g = x.createRadialGradient(w / 2, h / 2, 100, w / 2, h / 2, 620); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(90,50,10,.45)"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const isl = [[180, 200, 70], [430, 140, 50], [640, 260, 80], [860, 170, 45], [300, 470, 60], [560, 500, 55], [820, 470, 70], [120, 560, 35], [700, 90, 30], [470, 330, 40], [950, 560, 30], [60, 350, 30], [380, 600, 30]];
    x.strokeStyle = "rgba(80,50,20,.5)"; x.setLineDash([10, 10]); x.lineWidth = 3; x.beginPath(); isl.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); x.setLineDash([]);
    for (const [a, b, r] of isl){ x.fillStyle = "#9cc48a"; x.strokeStyle = "#5a3a1a"; x.lineWidth = 3; x.beginPath(); for (let k = 0; k <= 16; k++){ const an = k / 16 * Math.PI * 2, rr = r * (.75 + .35 * Math.sin(k * 2.3 + a)); x.lineTo(a + Math.cos(an) * rr, b + Math.sin(an) * rr * .7); } x.fill(); x.stroke(); }
    x.save(); x.translate(900, 360); x.strokeStyle = "#7a2a14"; x.fillStyle = "#7a2a14"; for (let k = 0; k < 8; k++){ x.rotate(Math.PI / 4); x.beginPath(); x.moveTo(0, 0); x.lineTo(8, 0); x.lineTo(0, k % 2 ? -40 : -70); x.lineTo(-8, 0); x.fill(); } x.restore();
    x.strokeStyle = "#5a3a1a"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); });
  { const m = put(new THREE.PlaneGeometry(3.4, 2.25), new THREE.MeshStandardMaterial({ map:wmap, roughness:.95 }), -5.97, 2.5, -.2, G, false); m.rotation.y = Math.PI / 2; put(new THREE.BoxGeometry(.06, 2.45, 3.6), darkW, -6.0, 2.5, -.2, G); }
  /* banners with the compass rose */
  const ban = cvTex(256, 512, (x, w, h) => { x.fillStyle = "#1f5f6e"; x.fillRect(0, 0, w, h - 60); x.beginPath(); x.moveTo(0, h - 60); x.lineTo(w / 2, h); x.lineTo(w, h - 60); x.fill(); x.strokeStyle = "#e6b84a"; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 100);
    x.save(); x.translate(w / 2, 230); x.fillStyle = "#e6b84a"; for (let k = 0; k < 8; k++){ x.rotate(Math.PI / 4); x.beginPath(); x.moveTo(0, 0); x.lineTo(10, 0); x.lineTo(0, k % 2 ? -50 : -90); x.lineTo(-10, 0); x.fill(); } x.beginPath(); x.arc(0, 0, 18, 0, 7); x.fill(); x.restore(); });
  for (const x of [-1.5, 1.5]){ const b = put(new THREE.PlaneGeometry(.75, 1.5), new THREE.MeshStandardMaterial({ map:ban, side:THREE.DoubleSide, roughness:.9 }), x, 3.15, -4.44, G, false); IS.hallBanners = (IS.hallBanners || []).concat(b); }
  /* shelves full of scrolls + the ruler rack on the right wall */
  for (const z of [-2.6, .4]){ const s = iprop("hi/Bookshelf", 2.3, 5.55, z, -Math.PI / 2, G); }
  for (let i = 0; i < 26; i++){ const s = put(new THREE.CylinderGeometry(.045, .045, .5, 10), scrollM, 5.65 - Math.random() * .2, .55 + (i % 4) * .52, -3.2 + Math.floor(i / 4) * .45 + (i % 2) * .12, G); s.rotation.x = Math.PI / 2; }
  { const rk = new THREE.Group(); rk.position.set(-5.9, 0, 2.6); G.add(rk); put(new THREE.BoxGeometry(.12, .12, 1.8), darkW, 0, 1.9, 0, rk); put(new THREE.BoxGeometry(.12, .12, 1.8), darkW, 0, 1.0, 0, rk);
    IS.hallRulers = []; for (let i = 0; i < 4; i++){ const r = ruler(1.1); r.rotation.set(0, Math.PI / 2, Math.PI / 2); r.position.set(.1, 1.45, -.6 + i * .4); rk.add(r); IS.hallRulers.push(r); } }
  /* carpet, plants, couch, door */
  iprop("hi/Carpet_1", .04, 0, 1.4, Math.PI / 2, G); iprop("hi/Houseplant_3", 1.0, -5.4, -3.9, 0, G); iprop("hi/Houseplant_3", 1.0, 5.4, 3.9, 0, G); iprop("hi/Light_Floor2", 1.6, -5.3, 1.0, 0, G);
  { const d = put(new THREE.BoxGeometry(1.2, 2.4, .1), midW, 0, 1.2, 4.45, G); for (let k = -1; k <= 1; k += 2) put(new THREE.BoxGeometry(.5, 1, .02), darkW, k * .27, 1.6, 4.39, G, false); }
  /* people: Meryem at the table, Yusuf by the shelves, Algo on a brass perch */
  const mk = (n, x, z, ry) => { const o = ichar(n, 1.22); if (!o) return null; withMixer(o, n); o.position.set(x, 0, z); o.rotation.y = ry; G.add(o); anim(o, "idle"); return o; };
  IS.hallMeryem = mk("mc/character-female-d", .9, -3.65, -.15); IS.hallYusuf = mk("mc/character-male-b", 3.1, -1.4, -1.2);
  { const st = new THREE.Group(); st.position.set(-2.3, 0, -2.0); G.add(st); put(new THREE.CylinderGeometry(.03, .04, 1.1, 8), brass, 0, .55, 0, st); put(new THREE.CylinderGeometry(.14, .18, .04, 12), darkW, 0, .02, 0, st); put(new THREE.CylinderGeometry(.012, .012, .3, 6), brass, 0, 1.1, 0, st).rotation.z = Math.PI / 2;
    const al = makeAlgo(); al.scale.setScalar(.22); al.position.set(0, 1.12, 0); al.rotation.y = .5; st.add(al); IS.hallAlgo = al; }
  IS.hallHero = {}; for (const [k, n] of Object.entries(HEROES).map(([id, H]) => [id, H.n])){ const g = ichar(n, 1.25); if (g){ withMixer(g, n); g.position.set(-.6, 0, -.9); g.rotation.y = Math.PI; g.visible = false; G.add(g); IS.hallHero[k] = g; anim(g, "idle"); } }
}
const hc = (p) => [p[0] + HX, p[1], p[2]];
function hallUpdate(dt, t){ if (!IS.hall || !IS.hall.visible) return;
  if (IS.hallDust){ const a = IS.hallDust.geometry.attributes.position, b0 = IS.hallDust.userData.base; for (let i = 0; i < a.count; i++){ a.setX(i, b0[i * 3] + Math.sin(t * .2 + i) * .12); a.setY(i, b0[i * 3 + 1] + Math.sin(t * .15 + i * 1.3) * .15); } a.needsUpdate = true; }
  if (IS.hallFlame){ const f = 1 + Math.sin(t * 11) * .08; IS.hallFlame.scale.set(.05 * f, .1 * (2 - f), 1); IS.hallCandle.intensity = .55 + Math.sin(t * 13) * .06; }
  if (IS.hallGlobe) IS.hallGlobe.rotation.y += dt * .25; if (IS.hallBanners) IS.hallBanners.forEach((b, i) => b.rotation.y = Math.sin(t * .8 + i) * .05);
  if (IS.hallAlgo) IS.hallAlgo.rotation.y = .5 + Math.sin(t * .6) * .25;
}
/* play narration while showing the place it describes */
async function vista(set, lines, opt = {}){
  await fade(true); const bk = $("#book").hidden; $("#book").hidden = true; const wasSea = document.body.classList.contains("atsea"); document.body.classList.remove("atsea"); const prev = ACTIVE; ACTIVE = "intro"; setIntroSet(set);
  if (set === "C") for (const k in IS.hallHero) IS.hallHero[k].visible = k === PLAYER.h;
  if (opt.setup) opt.setup();
  let first = true;
  for (const L of lines){ const [who, text, cam, act] = L; if (cam) icam(set === "C" ? hc(cam[0]) : cam[0], set === "C" ? hc(cam[1]) : cam[1], first || !!cam[2], cam[3] || .5); if (first){ await fade(false); first = false; } if (act) await act(); if (text) await talk(who, text); }
  if (opt.hold) await sleep(opt.hold);
  await fade(true); if (opt.after) opt.after(); setIntroSet("B"); ACTIVE = prev === "intro" ? "table" : prev; if (wasSea && ACTIVE === "sea") document.body.classList.add("atsea"); $("#book").hidden = bk; await fade(false);
}
