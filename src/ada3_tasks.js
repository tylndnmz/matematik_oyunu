/* ===================================================================================
   ISLAND 3 · KULE ADASI (ÇOKGENLER) — story and tasks
   =================================================================================== */
PEOPLE.kerem = { n:"Mimar Kerem", rl:"Kule Adası’nın baş mimarı", av:"📐", pitch:.85, rate:.97 };
PEOPLE.tolga = { n:"Muhafız Tolga", rl:"Kale kapısının muhafızı", av:"🛡️", pitch:.75, rate:1 };
PEOPLE.nermin = { n:"Bayrakçı Nermin", rl:"Kule bayraklarının terzisi", av:"🚩", pitch:1.15, rate:1.05 };
const pathPoly = (x, pts, close = true) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); if (close) x.closePath(); };
const regPoly = (n, r, rot = -90) => Array.from({ length:n }, (_, i) => [Math.cos(rad(rot + i * 360 / n)) * r, Math.sin(rad(rot + i * 360 / n)) * r]);
const segX = (p1, p2, p3, p4) => { const d = (p2.x - p1.x) * (p4.y - p3.y) - (p2.y - p1.y) * (p4.x - p3.x); if (Math.abs(d) < 1e-9) return null; const t = ((p3.x - p1.x) * (p4.y - p3.y) - (p3.y - p1.y) * (p4.x - p3.x)) / d, u = ((p3.x - p1.x) * (p2.y - p1.y) - (p3.y - p1.y) * (p2.x - p1.x)) / d; return t > 0 && t < 1 && u > 0 && u < 1 ? { x:p1.x + t * (p2.x - p1.x), y:p1.y + t * (p2.y - p1.y) } : null; };

/* ---------- 1. the gate's stones: only polygons fit ---------- */
function gateSheet(){ return new Promise(res => {
  const U = puzzleBox("Kapının taşları", "Kale kapısının kilidi dört taş istiyor. Taşları yuvalara sürükle; kilit her taşı kabul etmiyor."); const { cv, ctx:x, info, row } = U;
  const ST = [{ k:"ok", pts:regPoly(3, 44, -90) }, { k:"open", pts:[[-38, 32], [-38, -30], [38, -30], [38, 32]] }, { k:"ok", pts:[[-40, -24], [34, -36], [42, 30], [-30, 36]] }, { k:"curve" }, { k:"ok", pts:regPoly(5, 42) }, { k:"bow", pts:[[-38, -30], [38, 30], [38, -30], [-38, 30]] }, { k:"ok", pts:regPoly(6, 40, 0) }];
  const TP = [[440, 115], [545, 115], [650, 115], [440, 230], [545, 230], [650, 230], [545, 345]]; ST.forEach((s, i) => { s.home = TP[i]; s.at = null; });
  const SL = [[110, 150], [270, 150], [110, 320], [270, 320]].map(p => ({ p, st:null })); let drag = null, flash = null;
  const H = hinter([[{ t:"Kilit yalnızca düz kenarlı, kapalı ve kenarları birbirini kesmeyen taşları kabul ediyor." }]]);
  const drawStone = (s, cx, cy, hl) => { x.save(); x.translate(cx, cy); x.lineJoin = "round"; x.lineWidth = 4; x.strokeStyle = "#5a5148"; x.fillStyle = s.at ? "#c9b48a" : "#d8ccb2";
    if (s.k === "curve"){ x.beginPath(); x.moveTo(-34, -34); x.lineTo(-34, 34); x.arc(-34, 0, 34, Math.PI / 2, -Math.PI / 2, true); x.closePath(); x.beginPath(); x.moveTo(-30, -36); x.lineTo(10, -36); x.bezierCurveTo(52, -36, 52, 36, 10, 36); x.lineTo(-30, 36); x.closePath(); x.fill(); x.stroke(); }
    else if (s.k === "open"){ pathPoly(x, s.pts, false); x.stroke(); }
    else { pathPoly(x, s.pts); x.fill(); x.stroke(); }
    if (hl){ x.strokeStyle = "#b3261e"; x.lineWidth = 4; x.fillStyle = "rgba(179,38,30,.85)"; if (s.k === "open"){ for (const q of [s.pts[0], s.pts[3]]){ x.beginPath(); x.arc(q[0], q[1], 9, 0, 7); x.fill(); } } if (s.k === "bow"){ x.beginPath(); x.arc(0, 0, 10, 0, 7); x.fill(); } if (s.k === "curve"){ x.beginPath(); x.arc(30, 0, 30, -Math.PI / 2.4, Math.PI / 2.4); x.stroke(); } }
    x.restore(); };
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#8a7a66"; x.fillRect(20, 40, 340, 400); x.fillStyle = "#6f6152"; for (let k = 0; k < 8; k++) x.fillRect(20, 40 + k * 50, 340, 3);
    SL.forEach(sl => { x.fillStyle = "#3f362d"; x.beginPath(); x.arc(sl.p[0], sl.p[1], 62, 0, 7); x.fill(); x.strokeStyle = "#b8893a"; x.lineWidth = 5; x.stroke(); });
    ST.forEach(s => { if (drag && drag.s === s) return; const p = s.at ? s.at : s.home; drawStone(s, p[0], p[1], flash === s); });
    if (drag) drawStone(drag.s, drag.x, drag.y, false);
    x.fillStyle = "#6b5440"; x.font = "700 18px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText("Taşlar", 545, 62); info.textContent = ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); const s = ST.find(s => !s.at && Math.hypot(p.x - s.home[0], p.y - s.home[1]) < 48); if (s){ drag = { s, x:p.x, y:p.y }; SFX.pop(); draw(); } };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = async () => { if (!drag) return; const d = drag; drag = null; const sl = SL.find(sl => !sl.st && Math.hypot(d.x - sl.p[0], d.y - sl.p[1]) < 75); if (!sl){ draw(); return; }
    if (d.s.k === "ok"){ sl.st = d.s; d.s.at = sl.p; SFX.good(); tone(220, .2, "square", .05); draw(); if (SL.every(q => q.st)){ SFX.win(); info.textContent = "Kilit açıldı!"; await sleep(900); await pageCard("Çokgen", "En az üç doğru parçasının yalnız uç noktalarında birleşerek oluşturduğu, kendini kesmeyen kapalı şekil."); U.close(); res(); } return; }
    SFX.bad(); H.fail(); flash = d.s; draw(); toast(d.s.k === "open" ? "Bu taşın iki ucu birleşmiyor: şekil kapalı değil." : d.s.k === "bow" ? "Bu taşın kenarları ortada birbirini kesiyor." : "Bu taşın bir kenarı eğri: doğru parçalarından yapılmamış.", "bad", 3200); await sleep(1300 / (window.__speed || 1)); flash = null; draw(); };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { ST, SL }; }); }

/* ---------- 2. walls from lines: successive intersections make the polygon ---------- */
function wallsTask(){
  clearBoard(); const S0 = { x:P.S.x, y:P.S.y }; let n = 3, lines = [], objs = [], vtx = [];
  const NAMES = "ABCDEFGH";
  book("Surların planı", ["Üç doğruyla kaba planı çiz.", "Beş doğruyla gerçek surları çiz."], 0, "Her yeni doğru bir öncekini kesmeli. Son doğru ilk doğruyu kesince sur kapanır. Doğrular adaya değmemeli.");
  setObj("Üç doğruyla adanın çevresine plan çiz"); allow(["ruler"], ["line"], "ruler"); TOOLS.mode = "line"; selectTool("ruler");
  const lineDistS = (a, b) => Math.abs((b.x - a.x) * (a.y - S0.y) - (a.x - S0.x) * (b.y - a.y)) / Math.hypot(b.x - a.x, b.y - a.y);
  const reset = async msg => { SFX.bad(); toast(msg, "bad", 3800); await sleep(1400); objs.forEach(o => fadeInk(o, 400)); objs = []; lines = []; vtx = []; };
  const inside = (poly, p) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++){ const a = poly[i], b = poly[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) c = !c; } return c; };
  const convex = poly => { let sg = 0; for (let i = 0; i < poly.length; i++){ const a = poly[i], b = poly[(i + 1) % poly.length], c = poly[(i + 2) % poly.length]; const cr = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x); const s = Math.sign(cr); if (!s) continue; if (sg && s !== sg) return false; sg = s; } return true; };
  let lock = false;
  return setTask({
    async onSeg(a, b, kind){ if (lock) return; if (kind !== "line"){ SFX.bad(); toast("Sur hattı iki yana uzanan bir doğru olmalı: cetveli doğru ayarına al.", "bad"); return; }
      const d = lineDistS(a, b); if (d < 1.35){ SFX.bad(); toast("Bu doğru adanın üstünden geçiyor! Sur adanın dışından dolaşmalı.", "bad"); return; } if (d > 4.3){ SFX.bad(); toast("Bu doğru adadan çok uzak. Surlar adayı yakından sarmalı.", "bad"); return; }
      if (lines.length){ const L = lines[lines.length - 1]; const X = lineX(L.a, L.b, a, b); if (!X || dist(X, S0) > 5.5){ SFX.bad(); toast("Yeni doğru, bir öncekini adanın yakınında kesmeli.", "bad", 3200); return; } }
      const o = seg(a, b, COL.blue, "line", { w:3 }); objs.push(o); lines.push({ a, b }); SFX.chalk();
      if (lines.length > 1){ const L = lines[lines.length - 2]; const X = lineX(L.a, L.b, a, b); vtx.push(X); objs.push(dotI(X.x, X.y, COL.red, 10)); objs.push(txt(NAMES[vtx.length - 1], X.x + .2, X.y + .45, { size:42, italic:false, color:COL.red })); }
      if (lines.length < n) return;
      lock = true; try {
      const X = lineX(a, b, lines[0].a, lines[0].b); if (!X || dist(X, S0) > 5.5){ await reset("Son doğru ilk doğruyu adanın yakınında kesmiyor: sur kapanmadı. Baştan dene."); return; }
      vtx.push(X); const poly = vtx.slice(); if (!inside(poly, S0) || !convex(poly)){ await reset("Sur kapandı ama ada içinde kalmadı. Baştan dene."); return; }
      objs.push(dotI(X.x, X.y, COL.red, 10)); objs.push(txt(NAMES[vtx.length - 1], X.x + .2, X.y + .45, { size:42, italic:false, color:COL.red }));
      for (let i = 0; i < poly.length; i++) objs.push(seg(poly[i], poly[(i + 1) % poly.length], COL.red, "seg", { w:7, noDots:true }));
      objs.forEach(o => temp(o)); SFX.good();
      if (n === 3){ lock = true; bookNow(1); await talk("kerem", "İşte kaba planımız! Doğruların kesiştiği noktalar köşe oldu, iki köşe arasında kalan parçalar da kenar."); await pageCard("Köşe ve kenar", "Çokgeni oluşturan doğruların ardışık kesişim noktaları çokgenin köşeleridir. Bir doğrunun ardışık iki köşe arasında kalan parçası kenardır.");
        await talk("kerem", "Şimdi asıl iş: beş doğruyla gerçek surlar. Kale beşgen olacak!"); setObj("Beş doğruyla surları çiz"); objs.forEach(o => fadeInk(o, 600)); objs = []; lines = []; vtx = []; n = 5; lock = false; return; }
      bookNow(2); allow([]); const wallPoly = poly.slice(); WALLS3 = wallPoly;
      await seaScene(() => { buildWalls(wallPoly); shot(Wv(S0.x - 4, S0.y - 7.5, 8), Wv(S0.x, S0.y, 1)); }, async () => { SFX.bell(); await talk("tolga", "Surlar yükseldi! Beş kenar, beş köşe, beş kule."); }, 400);
      await pageCard("Doğru, kenar, köşe", "Bir çokgeni oluşturan doğruların sayısı kenar sayısına eşittir. Köşe sayısı da kenar sayısına eşittir. Bu sur dış bükey bir beşgen.");
      this.finish(); } finally { lock = false; } } });
}
let WALLS3 = null;
function buildWalls(poly){ if (SEA.walls) return; const g = new THREE.Group(); sScene.add(g); SEA.walls = g;
  for (let i = 0; i < poly.length; i++){ const a = W(poly[i].x, poly[i].y), b = W(poly[(i + 1) % poly.length].x, poly[(i + 1) % poly.length].y); const len = a.distanceTo(b), nSeg = Math.max(1, Math.round(len / 3.2)); const ang = Math.atan2(b.x - a.x, b.z - a.z);
    for (let k = 0; k < nSeg; k++){ const m = model("ck/wall", { h:2.4 }); if (!m) continue; const t = (k + .5) / nSeg; m.position.set(a.x + (b.x - a.x) * t, -.2, a.z + (b.z - a.z) * t); m.rotation.y = ang + Math.PI / 2; const bb = new THREE.Box3().setFromObject(m); const w = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z); m.scale.multiplyScalar(len / nSeg / Math.max(.1, w) * 1.02); m.scale.y = m.scale.x; g.add(m); }
    const t = castleTower(a.x, a.z, i % 2 ? "hex" : "square", -.2, .7); g.add(t); } }

/* ---------- 3. tower base: inner corners, then the balcony (dış açı) ---------- */
function baseSheet(){ return new Promise(res => {
  const U = puzzleBox("Kule tabanları", "Kulenin taş planı. Her köşeye, duvarların içine bir köşe taşı koy."); const { cv, ctx:x, info, row } = U;
  const V = [[250, 90], [400, 110], [470, 230], [400, 370], [230, 360], [160, 220]]; const n = V.length; const got = new Set(); let stage = 0, ext = null, dragE = false;
  const H = hinter([[{ t:"Köşe taşı, iki duvarın birleştiği köşenin içine konur, duvarların dışına değil." }], [{ t:"C köşesindeki duvarı, B’den C’ye giden yönde C’nin ötesine uzat." }]]);
  const ang = i => { const p = V[(i + n - 1) % n], c = V[i], q = V[(i + 1) % n]; return [Math.atan2(-(p[1] - c[1]), p[0] - c[0]), Math.atan2(-(q[1] - c[1]), q[0] - c[0])]; };
  const inPoly = (px, py) => { let c = false; for (let i = 0, j = n - 1; i < n; j = i++){ const a = V[i], b = V[j]; if ((a[1] > py) !== (b[1] > py) && px < (b[0] - a[0]) * (py - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#e7dcc0"; pathPoly(x, V); x.fill(); x.lineJoin = "round"; x.strokeStyle = "#5a5148"; x.lineWidth = 10; pathPoly(x, V); x.stroke();
    V.forEach((v, i) => { x.fillStyle = "#3a2412"; x.font = "800 24px 'Baloo 2', sans-serif"; x.textAlign = "center"; const cx = 315, cy = 230; const dx = v[0] - cx, dy = v[1] - cy, L = Math.hypot(dx, dy); x.fillText("ABCDEF"[i], v[0] + dx / L * 26, v[1] + dy / L * 26 + 8);
      if (got.has(i)){ const [a1, a2] = ang(i); x.fillStyle = "rgba(179,131,58,.85)"; x.beginPath(); x.moveTo(v[0], v[1]); let s = a1, e = a2; x.arc(v[0], v[1], 26, -s, -e, (e - s + 4 * Math.PI) % (2 * Math.PI) < Math.PI); x.closePath(); x.fill(); } });
    if (stage === 1 || stage === 2){ const C = V[2], B = V[1]; const d = [C[0] - B[0], C[1] - B[1]], L = Math.hypot(...d); if (ext){ x.save(); x.setLineDash(stage === 2 ? [] : [10, 8]); x.strokeStyle = stage === 2 ? "#1f4e8c" : "#7a4e2a"; x.lineWidth = 5; x.beginPath(); x.moveTo(C[0], C[1]); x.lineTo(ext[0], ext[1]); x.stroke(); x.restore(); }
      if (stage === 2){ const a1 = Math.atan2(-d[1], d[0]), D = V[3], a2 = Math.atan2(-(D[1] - C[1]), D[0] - C[0]); x.fillStyle = "rgba(31,78,140,.35)"; x.beginPath(); x.moveTo(C[0], C[1]); x.arc(C[0], C[1], 60, -a1, -a2, false); x.closePath(); x.fill(); x.fillStyle = "#1f4e8c"; x.font = "800 20px 'Baloo 2', sans-serif"; x.fillText("balkon", C[0] + 70, C[1] + 34); }
      x.fillStyle = "#b8893a"; x.beginPath(); x.arc(C[0], C[1], 9, 0, 7); x.fill(); }
    x.textAlign = "left"; x.fillStyle = "#5a3418"; x.font = "800 22px 'Baloo 2', sans-serif"; x.fillText(stage === 0 ? `Köşe taşları: ${got.size}` : "Balkon: C köşesinden", 520, 120); if (stage === 0){ x.font = "700 18px 'Baloo 2', sans-serif"; x.fillText(`Duvar sayısı: ${n}`, 520, 152); } info.textContent = ""; };
  cv.onpointerdown = async e => { const p = cvPos(cv, e);
    if (stage === 0){ let best = -1, bd = 70; V.forEach((v, i) => { const d = Math.hypot(p.x - v[0], p.y - v[1]); if (d < bd){ bd = d; best = i; } }); if (best < 0 || got.has(best)) return;
      if (!inPoly(p.x, p.y)){ SFX.bad(); H.fail(); toast("Bu taş duvarların dışına düştü. Köşe taşı köşenin içine konur.", "bad", 2800); return; } got.add(best); SFX.pop(); draw();
      if (got.size === n){ SFX.good(); await sleep(500); await pageCard("İç açı", "Bir köşede birleşen iki kenarın çokgenin içinde oluşturduğu açı. Altı kenarlı bu tabanın altı iç açısı var: iç açı sayısı kenar sayısına eşittir.");
        await talk("kerem", "Şimdi balkon. C köşesindeki duvarı B’den gelen yönde dışarı doğru uzat; balkon oraya kurulacak."); H.next(); stage = 1; ext = null; draw(); }
      return; }
    if (stage === 1 && Math.hypot(p.x - V[2][0], p.y - V[2][1]) < 40){ dragE = true; ext = [p.x, p.y]; } };
  cv.onpointermove = e => { if (!dragE) return; const p = cvPos(cv, e); ext = [p.x, p.y]; draw(); };
  cv.onpointerup = async () => { if (!dragE) return; dragE = false; const C = V[2], B = V[1]; const want = Math.atan2(C[1] - B[1], C[0] - B[0]), got2 = Math.atan2(ext[1] - C[1], ext[0] - C[0]); const dd = Math.abs(((got2 - want) * 180 / Math.PI + 540) % 360 - 180); const L = Math.hypot(ext[0] - C[0], ext[1] - C[1]);
    if (dd < 7 && L > 50){ stage = 2; const u = [Math.cos(want), Math.sin(want)]; ext = [C[0] + u[0] * 150, C[1] + u[1] * 150]; SFX.good(); draw(); await sleep(600); await pageCard("Dış açı", "Bir köşede bir kenarla komşu kenarın uzantısı arasında kalan açı."); U.close(); res(); }
    else { SFX.bad(); H.fail(); toast("Uzantı, B’den C’ye giden duvarın tam devamı olmalı.", "bad", 2600); ext = null; draw(); } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { V }; }); }

/* ---------- 4. bunting ropes between corners: köşegen ---------- */
function diagSheet(){ return new Promise(res => {
  const U = puzzleBox("Bayrak ipleri", "Bayram için kulenin tepesine bayrak ipleri gerilecek. İpleri köşeden köşeye sürükle."); const { cv, ctx:x, info, row } = U;
  const C0 = { x:300, y:240 }, V = regPoly(5, 175).map(p => [C0.x + p[0], C0.y + p[1]]); const done = new Set(); let drag = null;
  const H = hinter([[{ t:"Yan yana iki köşe arasında zaten duvar var. İp, yan yana olmayan köşeleri birleştirmeli." }]]);
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#e7dcc0"; pathPoly(x, V); x.fill(); x.strokeStyle = "#5a5148"; x.lineWidth = 10; x.lineJoin = "round"; pathPoly(x, V); x.stroke();
    for (const k of done){ const [i, j] = k.split("-").map(Number); const a = V[i], b = V[j]; x.strokeStyle = "#7a4e2a"; x.lineWidth = 2.5; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
      for (let t = .1; t < .95; t += .1){ const px = a[0] + (b[0] - a[0]) * t, py = a[1] + (b[1] - a[1]) * t; x.fillStyle = ["#b3261e", "#e9c46a", "#1f4e8c", "#2f8f4e"][Math.round(t * 10) % 4]; x.beginPath(); x.moveTo(px - 7, py); x.lineTo(px + 7, py); x.lineTo(px, py + 14); x.closePath(); x.fill(); } }
    if (drag){ x.save(); x.setLineDash([8, 6]); x.strokeStyle = "#7a4e2a"; x.lineWidth = 3; x.beginPath(); x.moveTo(V[drag.i][0], V[drag.i][1]); x.lineTo(drag.x, drag.y); x.stroke(); x.restore(); }
    V.forEach((v, i) => { x.fillStyle = "#b8893a"; x.beginPath(); x.arc(v[0], v[1], 12, 0, 7); x.fill(); x.fillStyle = "#3a2412"; x.font = "800 24px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText("ABCDE"[i], C0.x + (v[0] - C0.x) * 1.17, C0.y + (v[1] - C0.y) * 1.17 + 8); });
    x.textAlign = "left"; x.fillStyle = "#5a3418"; x.font = "800 22px 'Baloo 2', sans-serif"; x.fillText(`Gerilen ip: ${done.size}`, 520, 140); info.textContent = ""; };
  const near = p => V.findIndex(v => Math.hypot(p.x - v[0], p.y - v[1]) < 34);
  cv.onpointerdown = e => { const p = cvPos(cv, e); const i = near(p); if (i >= 0){ drag = { i, x:p.x, y:p.y }; SFX.pop(); } };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = async e => { if (!drag) return; const p = cvPos(cv, e); const i = drag.i, j = near(p); drag = null; draw(); if (j < 0 || j === i) return; const k = [Math.min(i, j), Math.max(i, j)].join("-");
    if ((j - i + 5) % 5 === 1 || (i - j + 5) % 5 === 1){ SFX.bad(); H.fail(); toast("Bu iki köşe yan yana: aralarında zaten duvar, yani bir kenar var. İp duvara yapıştı!", "bad", 3200); return; }
    if (done.has(k)) return; done.add(k); SFX.chalk(); draw();
    if (done.size === 5){ SFX.win(); await sleep(700); await talk("nermin", "Beş ip, beş köşe… Ama ipler birbirini ortada kesiyor; tam bir yıldız oldu!"); await pageCard("Köşegen", "Bir çokgenin ardışık olmayan iki köşesini birleştiren doğru parçası."); U.close(); res(); } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { V }; }); }

/* ---------- 5. the master's mould: regular polygon (hinged frame, then sliding frame) ---------- */
function regularSheet(){ return new Promise(async res => {
  const U = puzzleBox("Ustanın kalıbı", "Kule kalıpları çarpılmış. Bir köşeyi tutup çekerek kalıbı düzelt."); const { cv, ctx:x, info, row } = U;
  const cx = 330, cy = 235, s0 = 160; let stage = 0, top = 64, w = 320, h = 160, drag = false, onRel = null;
  const H = hinter([[{ t:"Bu kalıbın kenarları menteşeli: boyları değişmez. Köşeyi çekip kalıbı aç, açılar eşitlensin." }], [{ t:"Bu kalıbın köşeleri hep dik. Uzun kenarı kısalt, kısa kenarı uzat." }]]);
  const verts = () => { if (stage === 0){ const t = rad(top / 2); return [[cx, cy - s0 * Math.cos(t)], [cx + s0 * Math.sin(t), cy], [cx, cy + s0 * Math.cos(t)], [cx - s0 * Math.sin(t), cy]]; } return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; };
  const info4 = () => stage === 0 ? { sd:[16, 16, 16, 16], an:[top, 180 - top, top, 180 - top] } : { sd:[w / 20, h / 20, w / 20, h / 20], an:[90, 90, 90, 90] };
  const regular = () => stage === 0 ? top === 90 : w === h;
  const draw = () => { const V = verts(), { sd, an } = info4(), ok = regular(); paperFill(x, 720, 460); x.fillStyle = ok ? "#cfe8c0" : "#e7dcc0"; pathPoly(x, V); x.fill(); x.strokeStyle = "#5a5148"; x.lineWidth = 9; x.lineJoin = "round"; pathPoly(x, V); x.stroke();
    V.forEach((v, i) => { const q = V[(i + 1) % 4]; const mx = (v[0] + q[0]) / 2, my = (v[1] + q[1]) / 2, ox = mx - cx, oy = my - cy, L = Math.hypot(ox, oy) || 1; x.fillStyle = "#1f4e8c"; x.font = "800 22px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(String(Math.round(sd[i])), mx + ox / L * 24, my + oy / L * 24 + 7);
      const dx = v[0] - cx, dy = v[1] - cy, D = Math.hypot(dx, dy) || 1; x.fillStyle = "#b3261e"; x.fillText(Math.round(an[i]) + "°", v[0] + dx / D * 34, v[1] + dy / D * 34 + 8); x.fillStyle = "#b8893a"; x.beginPath(); x.arc(v[0], v[1], 13, 0, 7); x.fill(); });
    x.textAlign = "left"; x.font = "800 20px 'Baloo 2', sans-serif"; x.fillStyle = "#1f4e8c"; x.fillText("Mavi: kenar uzunluğu", 520, 120); x.fillStyle = "#b3261e"; x.fillText("Kırmızı: iç açı", 520, 150);
    x.fillStyle = "#5a3418"; x.font = "700 18px 'Baloo 2', sans-serif"; x.fillText(stage === 0 ? "Menteşeli kalıp" : "Sürgülü kalıp", 520, 200); info.textContent = ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); drag = verts().some(v => Math.hypot(p.x - v[0], p.y - v[1]) < 34); };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); const dx = Math.abs(p.x - cx), dy = Math.abs(p.y - cy);
    if (stage === 0){ const t = dx > dy ? Math.asin(Math.min(1, dx / s0)) : Math.acos(Math.min(1, dy / s0)); top = Math.max(40, Math.min(140, Math.round(deg(2 * t) / 2) * 2)); if (Math.abs(top - 90) <= 6) top = 90; }
    else { w = Math.max(100, Math.min(360, Math.round(dx * 2 / 20) * 20)); h = Math.max(100, Math.min(360, Math.round(dy * 2 / 20) * 20)); }
    draw(); };
  cv.onpointerup = () => { if (!drag) return; drag = false; if (onRel) onRel(); };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { verts, C:[cx, cy], st:() => [stage, top, w, h] };
  await new Promise(r => onRel = () => { if (regular()){ onRel = null; r(); } }); SFX.good(); await talk("kerem", "Kenarlar baştan beri eşitti ama açılar değildi; kalıp eğri duruyordu. Şimdi oldu!");
  H.next(); stage = 1; draw(); await talk("kerem", "Bu kalıbın açıları dimdik ama kenarları eşit değil. Bunu da düzelt.");
  await new Promise(r => onRel = () => { if (regular()){ onRel = null; r(); } }); SFX.win(); await talk("kerem", "İşte düzgün kalıp! Meydandaki altıgen taşlar da böyle: kenarları da açıları da eşit.");
  await pageCard("Düzgün çokgen", "Bütün kenar uzunlukları eşit ve bütün iç açılarının ölçüleri eşit olan çokgen. Yalnızca biri yetmez."); U.close(); res(); }); }

/* ---------- 6 & 8c. the flag bench: two rays from the ends of the base ---------- */
function flagBench(cfg){ return new Promise(async res => {
  const U = puzzleBox("Bayrak tezgâhı", cfg.text); const { cv, ctx:x, info, row } = U;
  const A = { x:130, y:380 }, B = { x:420, y:380 }; let al = cfg.al || 70, be = cfg.be || 60, drag = null; const sym = !!cfg.sym;
  const H = hinter(cfg.goals.map(g => g.hints || []));
  const apex = () => { if (al + be >= 179.9) return null; const da = { x:Math.cos(rad(al)), y:-Math.sin(rad(al)) }, db = { x:-Math.cos(rad(be)), y:-Math.sin(rad(be)) }; const X = lineX(A, { x:A.x + da.x, y:A.y + da.y }, B, { x:B.x + db.x, y:B.y + db.y }); return X; };
  const kind = () => { const c = 180 - al - be; const all = [al, be, c]; if (all.some(v => Math.abs(v - 90) < .1)) return "dik"; if (all.some(v => v > 90)) return "geniş"; return "dar"; };
  const draw = () => { paperFill(x, 720, 460); x.strokeStyle = "#7a4e2a"; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(B.x, B.y); x.stroke(); const C = apex();
    const ha = { x:A.x + Math.cos(rad(al)) * 230, y:A.y - Math.sin(rad(al)) * 230 }, hb = { x:B.x - Math.cos(rad(be)) * 230, y:B.y - Math.sin(rad(be)) * 230 };
    if (C && C.y > 30){ x.fillStyle = cfg.color || "rgba(179,38,30,.75)"; pathPoly(x, [[A.x, A.y], [B.x, B.y], [C.x, C.y]]); x.fill(); x.strokeStyle = "#5a3418"; x.lineWidth = 4; x.stroke();
      const c = 180 - al - be; x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(Math.round(al) + "°", A.x + 44, A.y - 14); x.fillText(Math.round(be) + "°", B.x - 44, B.y - 14); x.fillText(Math.round(c) + "°", C.x, C.y + 34);
      if (sym){ const m1 = { x:(A.x + C.x) / 2, y:(A.y + C.y) / 2 }, m2 = { x:(B.x + C.x) / 2, y:(B.y + C.y) / 2 }; x.strokeStyle = "#fff"; x.lineWidth = 3; for (const m of [m1, m2]){ x.beginPath(); x.moveTo(m.x - 8, m.y - 5); x.lineTo(m.x + 8, m.y + 5); x.stroke(); } } }
    x.save(); x.setLineDash([10, 8]); x.strokeStyle = "#1f4e8c"; x.lineWidth = 3; for (const [p, h] of [[A, ha], [B, hb]]){ const d = { x:h.x - p.x, y:h.y - p.y }; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x + d.x * 2, p.y + d.y * 2); x.stroke(); } x.restore();
    for (const h of [ha, hb]){ x.fillStyle = "#e08e2e"; x.beginPath(); x.arc(h.x, h.y, 14, 0, 7); x.fill(); }
    x.textAlign = "left"; x.fillStyle = "#5a3418"; x.font = "800 22px 'Baloo 2', sans-serif"; const g = cfg.goals[gi]; const words = (g ? g.t : "Bayraklar hazır!").split(" "); let line = "", yy = 110; for (const w of words){ if (x.measureText(line + w).width > 230){ x.fillText(line, 470, yy); yy += 30; line = ""; } line += w + " "; } x.fillText(line, 470, yy);
    x.font = "700 18px 'Baloo 2', sans-serif"; x.fillStyle = C ? "#2f8f4e" : "#b3261e"; if (C) x.fillText(kind() === "dar" ? "Dar açılı bayrak" : kind() === "dik" ? "Dik bayrak" : "Geniş açılı bayrak", 470, yy + 50); else { x.fillText("Kollar buluşmuyor:", 470, yy + 50); x.fillText("bayrak kapanmadı!", 470, yy + 74); } info.textContent = ""; };
  let gi = 0, onRel = null;
  cv.onpointerdown = e => { const p = cvPos(cv, e); const ha = { x:A.x + Math.cos(rad(al)) * 230, y:A.y - Math.sin(rad(al)) * 230 }, hb = { x:B.x - Math.cos(rad(be)) * 230, y:B.y - Math.sin(rad(be)) * 230 }; if (Math.hypot(p.x - ha.x, p.y - ha.y) < 32) drag = "a"; else if (Math.hypot(p.x - hb.x, p.y - hb.y) < 32) drag = "b"; };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); let v = drag === "a" ? deg(Math.atan2(-(p.y - A.y), p.x - A.x)) : deg(Math.atan2(-(p.y - B.y), -(p.x - B.x))); v = Math.max(5, Math.min(175, Math.round(v / 5) * 5)); if (sym){ v = Math.min(v, 175); al = be = v; } else if (drag === "a") al = v; else be = v; draw(); };
  cv.onpointerup = () => { if (!drag) return; drag = null; if (onRel) onRel(); };
  H.redraw = draw; row.append(H.btn); draw();
  for (gi = 0; gi < cfg.goals.length; gi++){ draw(); const g = cfg.goals[gi]; await new Promise(r => onRel = () => { if (g.ok({ al, be, C:apex(), kind:kind() })){ onRel = null; r(); } else if (apex() && g.miss){ const m = g.miss({ al, be, kind:kind() }); if (m){ SFX.bad(); H.fail(); toast(m, "bad", 3000); } } }); SFX.good(); draw(); if (g.after) await g.after(); H.next(); }
  SFX.win(); await sleep(500); U.close(); res(); }); }

/* ---------- 7 & 8b. torn corners and broken windows: wedge scenes ---------- */
const triBg = (angles, labels, opt = {}) => (x, O) => { const [a, b] = angles; const A = { x:60, y:200 }, B = { x:300, y:200 }; const da = { x:Math.cos(rad(a)), y:-Math.sin(rad(a)) }, db = { x:-Math.cos(rad(b)), y:-Math.sin(rad(b)) }; const C = lineX(A, { x:A.x + da.x, y:A.y + da.y }, B, { x:B.x + db.x, y:B.y + db.y });
  x.fillStyle = opt.fill || "rgba(143,180,217,.55)"; pathPoly(x, [[A.x, A.y], [B.x, B.y], [C.x, C.y]]); x.fill(); x.strokeStyle = "#5a3418"; x.lineWidth = 6; x.stroke();
  x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(labels[0], A.x + 36, A.y - 10); x.fillText(labels[1], B.x - 36, B.y - 10); x.fillText(labels[2], C.x, C.y + 32);
  if (opt.ticks){ for (const [p, q] of [[A, C], [B, C]]){ const m = { x:(p.x + q.x) / 2, y:(p.y + q.y) / 2 }; x.strokeStyle = "#b3261e"; x.lineWidth = 3; x.beginPath(); x.moveTo(m.x - 8, m.y - 6); x.lineTo(m.x + 8, m.y + 6); x.stroke(); } }
  x.strokeStyle = "#7a4e2a"; x.lineWidth = 6; x.beginPath(); x.moveTo(O.x - 200, O.y); x.lineTo(O.x + 200, O.y); x.stroke(); };
function windowSheet(){ return wedgeSheet({ title:"Kırık pencere", text:"Üçgen pencerenin köşelerini kopar ve düz pervazın üstüne yan yana diz.", O:{ x:230, y:410 }, R:120, trayName:"Köşeler",
  tooBig:"Bu köşe büyük geldi, sığmadı!", tooSmall:"Bu köşe küçük, arada boşluk kaldı.",
  scenes:[
    { tray:[50, 60, 70], slots:[{ a0:0, m:50 }, { a0:50, m:60 }, { a0:110, m:70 }], bg:triBg([50, 60], ["50°", "60°", "70°"], { fill:"rgba(233,196,106,.7)" }), say:"Köşeleri pervazın üstünde yan yana diz.",
      hints:[{ t:"Köşeleri sağdan başlayarak sırayla diz: önce 50°, sonra 60°, sonra 70°." }],
      onFit:async () => { }, },
    { tray:[60, 70, 80], slots:[{ a0:0, m:65, fixed:true }, { a0:65, m:45, fixed:true, col:"rgba(233,196,106,.85)" }, { a0:110, m:70 }], bg:triBg([65, 45], ["65°", "45°", "?"]), say:"Bu pencerenin bir köşesi kırık.",
      intro:async () => { await talk("algo", "Üç köşe yan yana gelince dümdüz bir pervaz oldu: doğru açı! Hep böyle mi oluyor?"); await pageCard("Üçgenin iç açıları", "Bir üçgenin iç açılarının ölçüleri toplamı 180°’dir. Köşeler yan yana gelince doğru açı oluşur.");
        await talk("kerem", "Hep! İşte bu yüzden kırık pencereye hangi köşe taşının gerektiğini hesaplayabiliriz."); }, hints:[{ t:"Bilinen iki köşe birlikte kaç derece? 180’den çıkar." }] },
    { tray:[45, 55, 65], slots:[{ a0:0, m:90, fixed:true }, { a0:90, m:35, fixed:true, col:"rgba(233,196,106,.85)" }, { a0:125, m:55 }], bg:triBg([90, 35], ["90°", "35°", "?"]), say:"Dik köşeli bir pencere.",
      intro:async () => { await talk("kerem", "Bu pencerenin bir köşesi dik açı. Eksik köşe hangisi?"); } }] }); }
function roofSheet(){ return wedgeSheet({ title:"İkizkenar çatılar", text:"Çatıların iki kenarı eşit. Eksik köşe parçalarını yerine oturt.", O:{ x:230, y:410 }, R:120, trayName:"Köşeler",
  tooBig:"Bu parça büyük geldi!", tooSmall:"Bu parça küçük, arada boşluk kaldı.",
  scenes:[
    { tray:[60, 70, 80], slots:[{ a0:0, m:40, fixed:true }, { a0:40, m:70 }, { a0:110, m:70 }], bg:triBg([70, 70], ["?", "?", "40°"], { ticks:true, fill:"rgba(217,139,106,.6)" }), say:"Tepe açısı 40°; eşit kenarlar işaretli.",
      hints:[{ t:"Eşit kenarların karşısındaki açılar eşit. 180’den 40’ı çıkar, kalanı ikiye böl." }],
      onFit:async sl => { }, },
    { tray:[70, 80, 90], slots:[{ a0:0, m:50, fixed:true }, { a0:50, m:50, fixed:true, col:"rgba(233,196,106,.85)" }, { a0:100, m:80 }], bg:triBg([50, 50], ["50°", "50°", "?"], { ticks:true, fill:"rgba(217,139,106,.6)" }), say:"Taban açıları 50°.",
      intro:async () => { await pageCard("İkizkenar üçgen", "Eşit uzunluktaki kenarların karşısındaki açılar eşittir. Eş açılardan birinin iki katı ile diğer açının toplamı 180°’dir."); await talk("kerem", "Bu çatıda taban açılarını biliyoruz. Tepe parçası hangisi?"); } },
    { tray:[50, 60, 70], slots:[{ a0:0, m:60 }, { a0:60, m:60 }, { a0:120, m:60 }], bg:triBg([60, 60], ["?", "?", "?"], { ticks:true, fill:"rgba(163,184,108,.6)" }), say:"Üç kenarı da eşit bir çatı.",
      intro:async () => { await talk("kerem", "Son çatının üç kenarı da eşit: eşkenar. Üç köşesi de aynı parçadan."); },
      onFit:async () => { } }] }); }
function oppSheet(){ return new Promise(res => {
  const U = puzzleBox("Karşı köşe", "Çatı kirişlerini ustaya göster: önce bir kenara, sonra o kenarın karşısındaki köşeye dokun."); const { cv, ctx:x, info, row } = U;
  const T = { A:[110, 380], B:[470, 380], C:[300, 90] }; const SIDES = [["BC", "A"], ["AC", "B"], ["AB", "C"]]; const done = new Set(); let sel = null;
  const H = hinter([[{ t:"Bir kenarın karşısındaki köşe, o kenarın üstünde olmayan köşedir." }]]); const COLS = { BC:"#1f4e8c", AC:"#2f8f4e", AB:"#b3261e" };
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#efe2c2"; pathPoly(x, [T.A, T.B, T.C]); x.fill();
    for (const [s, v] of SIDES){ const [p, q] = [T[s[0]], T[s[1]]]; x.strokeStyle = COLS[s]; x.lineWidth = sel === s ? 14 : 9; x.lineCap = "round"; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke();
      if (done.has(s)){ const c = T[v]; x.fillStyle = COLS[s]; x.globalAlpha = .55; x.beginPath(); x.arc(c[0], c[1], 34, 0, 7); x.fill(); x.globalAlpha = 1; } }
    for (const [n, p] of Object.entries(T)){ x.fillStyle = "#3a2412"; x.beginPath(); x.arc(p[0], p[1], 10, 0, 7); x.fill(); x.font = "800 28px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(n, p[0] + (n === "A" ? -26 : n === "B" ? 26 : 0), p[1] + (n === "C" ? -18 : 34)); }
    info.textContent = ""; };
  const sideAt = p => { for (const [s] of SIDES){ const a = T[s[0]], b = T[s[1]]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const t = ((p.x - a[0]) * (b[0] - a[0]) + (p.y - a[1]) * (b[1] - a[1])) / (L * L); if (t < .1 || t > .9) continue; const px = a[0] + t * (b[0] - a[0]), py = a[1] + t * (b[1] - a[1]); if (Math.hypot(p.x - px, p.y - py) < 26) return s; } return null; };
  cv.onpointerdown = async e => { const p = cvPos(cv, e); const s = sideAt(p); if (s && !done.has(s)){ sel = s; SFX.pop(); draw(); return; } if (!sel) return;
    const v = Object.keys(T).find(n => Math.hypot(p.x - T[n][0], p.y - T[n][1]) < 40); if (!v) return; const want = SIDES.find(q => q[0] === sel)[1];
    if (v !== want){ SFX.bad(); H.fail(); toast(`${v} köşesi ${sel} kenarının üstünde duruyor. Karşısındaki köşe kenara değmez.`, "bad", 3000); return; }
    done.add(sel); sel = null; SFX.good(); draw(); if (done.size === 3){ await sleep(500); await pageCard("Kenarın karşısındaki açı", "Üçgende bir kenarın karşısındaki açı, o kenarın üzerinde bulunmayan köşedeki iç açıdır."); U.close(); res(); } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { T }; }); }

/* ---------- 9. honeycomb puzzle ---------- */
function honeySheet(){ return new Promise(res => {
  const U = puzzleBox("Petek bulmacası", "Meydanın ortasındaki altıgen taş kırılmış. Üçgen parçaları yerine yerleştir."); const { cv, ctx:x, info, row } = U;
  const C0 = { x:250, y:235 }, R0 = 150; const slots = Array.from({ length:6 }, (_, k) => ({ a:k * 60, full:false }));
  const pieces = [...Array.from({ length:6 }, (_, k) => ({ k:"eq", home:[480 + (k % 3) * 85, 110 + Math.floor(k / 3) * 110] })), { k:"rt", home:[565, 350] }]; let drag = null;
  const H = hinter([[{ t:"Altıgenin ortasında altı köşe buluşuyor. Oraya ancak açıları 60° olan üçgenler sığar." }]]);
  const triPts = (cx, cy, a, r, k) => k === "eq" ? [[cx, cy], [cx + Math.cos(rad(a)) * r, cy - Math.sin(rad(a)) * r], [cx + Math.cos(rad(a + 60)) * r, cy - Math.sin(rad(a + 60)) * r]] : [[cx, cy], [cx + Math.cos(rad(a)) * r, cy - Math.sin(rad(a)) * r], [cx + Math.cos(rad(a + 90)) * r * .7, cy - Math.sin(rad(a + 90)) * r * .7]];
  const draw = () => { paperFill(x, 720, 460); const hx = regPoly(6, R0, 0).map(p => [C0.x + p[0], C0.y + p[1]]); x.fillStyle = "rgba(90,60,30,.12)"; pathPoly(x, hx); x.fill(); x.strokeStyle = "#5a3418"; x.lineWidth = 5; x.stroke();
    slots.forEach(s => { const t = triPts(C0.x, C0.y, s.a, R0, "eq"); if (s.full){ x.fillStyle = "#e9c46a"; pathPoly(x, t); x.fill(); x.strokeStyle = "#7a4e2a"; x.lineWidth = 3; x.stroke(); } else { x.save(); x.setLineDash([6, 6]); x.strokeStyle = "rgba(90,60,30,.5)"; x.lineWidth = 2; pathPoly(x, t); x.stroke(); x.restore(); } });
    pieces.forEach(p => { if (p.used || (drag && drag.p === p)) return; const t = triPts(p.home[0] - 30, p.home[1] + 30, 0, 70, p.k); x.fillStyle = p.k === "eq" ? "#e9c46a" : "#d98b6a"; pathPoly(x, t); x.fill(); x.strokeStyle = "#7a4e2a"; x.lineWidth = 2.5; x.stroke(); });
    if (drag){ const t = triPts(drag.x - 30, drag.y + 30, 0, 70, drag.p.k); x.fillStyle = drag.p.k === "eq" ? "#e9c46a" : "#d98b6a"; pathPoly(x, t); x.fill(); x.stroke(); } info.textContent = ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); const pc = pieces.find(q => !q.used && Math.hypot(p.x - q.home[0], p.y - q.home[1]) < 50); if (pc){ drag = { p:pc, x:p.x, y:p.y }; SFX.pop(); } };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = async e => { if (!drag) return; const d = drag; drag = null; if (Math.hypot(d.x - C0.x, d.y - C0.y) > R0 + 20){ draw(); return; } const a = norm360(deg(Math.atan2(-(d.y - C0.y), d.x - C0.x)));
    const s = slots.find(q => !q.full && norm360(a - q.a) < 60) || slots.find(q => !q.full); if (!s){ draw(); return; }
    if (d.p.k !== "eq"){ SFX.bad(); H.fail(); toast("Bu üçgenin köşeleri 60° değil: petekte boşluk kalıyor.", "bad", 3000); draw(); return; }
    s.full = true; d.p.used = true; SFX.chalk(); draw(); if (slots.every(q => q.full)){ SFX.win(); await sleep(600); await talk("algo", "Altı üçgen, ortada altı tane altmış derece: tam üç yüz altmış! Arılar bunu benden önce mi buldu?"); await pageCard("Eşkenar üçgen", "Eşkenar üçgenin her iç açısı 60°’dir. Altı eşkenar üçgen yan yana gelince düzgün bir altıgen oluşur."); U.close(); res(); } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { slots, pieces, C0 }; }); }

/* ---------- 11. the rope bridge: two circles make a triangle ---------- */
function ropeTask(){
  clearBoard(); const A = { x:P.K1.x, y:P.K1.y, key:"K1" }, B = { x:P.K2.x, y:P.K2.y, key:"K2" }; const D = dist(A, B);
  temp(seg(A, B, COL.ink, "seg", { w:4, dash:[12, 8] })); temp(txt("6 kare", (A.x + B.x) / 2 - .5, A.y - .5, { size:36 }));
  const goals = [{ k:"ikiz", t:"İki ipi eşit yap: ikizkenar bir sütun üçgeni." }, { k:"eş", t:"Üç uzunluk da eşit olsun: eşkenar üçgen." }, { k:"çeşit", t:"Üç uzunluk da farklı olsun: çeşitkenar üçgen." }];
  book("İp köprüsü", goals.map(g => g.t), 0, "Pergelin açıklığı ipin uzunluğu. İki kuleden çizilen çemberlerin kesiştiği yer taş sütunun yeri.");
  setObj(goals[0].t); allow(["compass"], null, "compass"); let gi = 0, c1 = null, objs = [];
  const classify = (r1, r2) => { const s = [r1, r2, D]; const eq = (a, b) => Math.abs(a - b) < .01; if (eq(r1, r2) && eq(r1, D)) return "eş"; if (eq(r1, r2) || eq(r1, D) || eq(r2, D)) return "ikiz"; return "çeşit"; };
  const NM = { "eş":"eşkenar", "ikiz":"ikizkenar", "çeşit":"çeşitkenar" };
  return setTask({ snaps:() => [A, B],
    async onCircle(c, r){ const atA = dist(c, A) < .1, atB = dist(c, B) < .1; if (!atA && !atB){ SFX.bad(); toast("Pergelin sivri ucu kulelerden birinde olmalı.", "bad"); return; }
      const o = circ(c, r, atA ? COL.red : COL.blue, .04); objs.push(o); SFX.chalk();
      if (!c1 || (c1.atA === atA)){ if (c1) fadeInk(c1.o, 300); c1 = { atA, r, o }; return; }
      const r1 = atA ? r : c1.r, r2 = atA ? c1.r : r; const xA = (r1 * r1 - r2 * r2 + D * D) / (2 * D), h2 = r1 * r1 - xA * xA;
      if (h2 <= 0){ SFX.bad(); toast("İpler buluşmuyor! İki ipin toplamı kuleler arasındaki uzaklıktan uzun olmalı.", "bad", 3600); await sleep(1300); objs.forEach(q => fadeInk(q, 400)); objs = []; c1 = null; return; }
      const C = { x:A.x + xA * (B.x - A.x) / D, y:A.y + Math.sqrt(h2) }; const k = classify(r1, r2);
      const tri = [seg(A, C, COL.red, "seg", { w:5 }), seg(B, C, COL.blue, "seg", { w:5 }), dotI(C.x, C.y, COL.ink, 10), txt(fmt(r1), (A.x + C.x) / 2 - .9, (A.y + C.y) / 2, { size:38, color:COL.red, italic:false }), txt(fmt(r2), (B.x + C.x) / 2 + .3, (B.y + C.y) / 2, { size:38, color:COL.blue, italic:false })];
      if (k !== goals[gi].k){ SFX.bad(); toast(`Kenarlar ${fmt(r1)}, ${fmt(r2)} ve 6: bu ${NM[k]} bir üçgen oldu. İstenen: ${NM[goals[gi].k]}.`, "bad", 4200); await sleep(1800); [...objs, ...tri].forEach(q => fadeInk(q, 400)); objs = []; c1 = null; return; }
      SFX.good(); temp(txt(NM[k], C.x - .8, C.y + .7, { size:40, italic:false, color:COL.green })); objs.forEach(q => fadeInk(q, 500)); tri.forEach(q => temp(q)); objs = []; c1 = null; gi++; bookNow(gi);
      if (gi === 1) await pageCard("Çemberlerle üçgen", "İki çemberin merkezleri ve bir kesişim noktası bir üçgen oluşturur. Kenarları iki yarıçap ve merkezler arasındaki uzaklıktır.");
      if (gi < 3){ await sleep(800); clearBoard(); temp(seg(A, B, COL.ink, "seg", { w:4, dash:[12, 8] })); temp(txt("6 kare", (A.x + B.x) / 2 - .5, A.y - .5, { size:36 })); setObj(goals[gi].t); return; }
      allow([]); await pageCard("Çeşitkenar, ikizkenar, eşkenar", "Üç uzunluk da farklıysa üçgen çeşitkenardır. En az ikisi eşitse ikizkenardır. Üçü de eşitse eşkenardır."); this.finish(); } });
}

/* ---------- 12. final: build the triangle with compass and straightedge ---------- */
function buildTriTask(){
  clearBoard(); const A = { x:P.K3.x, y:P.K3.y, key:"A", letter:"A" }, B = { x:P.K4.x, y:P.K4.y, key:"B", letter:"B" }, C = { x:A.x + 3.75, y:A.y + Math.sqrt(25 - 3.75 * 3.75), key:"C", letter:"C" };
  temp(seg(A, B, COL.ink, "seg", { w:5 })); temp(txt("A", A.x - .6, A.y - .3, { size:48, italic:false, color:COL.red })); temp(txt("B", B.x + .25, B.y - .3, { size:48, italic:false, color:COL.red })); temp(txt("|AB| = 6", (A.x + B.x) / 2 - .9, A.y - .55, { size:36, italic:false }));
  temp(txt("|AC| = 5, |BC| = 4", 11.6, 13.6, { size:38, italic:false, color:COL.red, align:"left" }));
  book("Hırsızın köşesi", ["A merkezli, 5 kare yarıçaplı çemberi çiz.", "B merkezli, 4 kare yarıçaplı çemberi çiz.", "Çemberlerin kuzeydeki kesişimini işaretle.", "[AC] ve [BC] kenarlarını çizgeçle çiz."], 0, "C köşesi hem A’dan 5, hem B’den 4 kare uzakta: iki çemberin kesişim noktası.");
  setObj("A merkezli 5 karelik çemberi çiz"); allow(["compass"], null, "compass"); let st = 0, sides = new Set(); MUSIC.play("night");
  return setTask({ snaps:() => st >= 3 ? [A, B, C] : [A, B],
    async onCircle(c, r){ if (st === 0){ if (dist(c, A) > .1 || r !== 5){ SFX.bad(); toast("Sivri uç A’da, açıklık 5 kare olmalı.", "bad"); return; } temp(circ(c, r, COL.red, .03)); st = 1; bookNow(1); setObj("B merkezli 4 karelik çemberi çiz"); SFX.chalk(); return; }
      if (st === 1){ if (dist(c, B) > .1 || r !== 4){ SFX.bad(); toast("Sivri uç B’de, açıklık 4 kare olmalı.", "bad"); return; } temp(circ(c, r, COL.blue, .03)); st = 2; bookNow(2); setObj("Çemberlerin kuzeydeki kesişimini işaretle"); allow(["point"], null, "point"); SFX.chalk(); } },
    async onPoint(p){ if (st !== 2) return; if (dist(p, C) > .45){ SFX.bad(); const m = ink({ t:"cross", p, color:COL.red, s:10 }); toast("Bu nokta iki çemberin ikisinin de üstünde değil.", "bad"); await sleep(900); fadeInk(m, 300); return; }
      temp(dotI(C.x, C.y, COL.ink, 11)); temp(txt("C", C.x + .25, C.y + .45, { size:48, italic:false, color:COL.red })); st = 3; bookNow(3); SFX.good(); setObj("Çizgeçle [AC] ve [BC] kenarlarını çiz"); allow(["ruler"], ["seg"], "ruler"); TOOLS.mode = "seg"; selectTool("ruler"); },
    async onSeg(a, b, kind, k1, k2){ if (st !== 3) return; const k = [k1, k2].sort().join(); if (kind !== "seg" || (k !== "A,C" && k !== "B,C")){ SFX.bad(); toast("C’yi A’ya ve B’ye doğru parçalarıyla birleştir.", "bad"); return; } if (sides.has(k)) return; sides.add(k); temp(seg(a, b, COL.green, "seg", { w:6 })); SFX.chalk();
      if (sides.size < 2) return; st = 4; bookNow(4); allow([]); SFX.win();
      await pageCard("Üçgen inşası", "[AB] kenarı çizilmiş ABC üçgeninde C köşesi, A merkezli |AC| yarıçaplı çemberle B merkezli |BC| yarıçaplı çemberin kesişim noktalarından biridir.");
      let th; await seaScene(() => { nightTarget = .7; th = boatObj("pk/ship-pirate-small", 7, "#1d1a2e", true); th.position.copy(W(C.x, C.y)); th.rotation.y = .5; shot(Wv(C.x - 3, C.y - 7, 7), Wv(C.x, C.y, 1)); },
        async () => { SFX.bell(); await talk("tolga", "İşte orada! Tam A’dan beş, B’den dört kare ötede!"); const s = sail(th, [{ x:C.x, y:C.y }, { x:C.x - 1, y:C.y + 3 }, { x:C.x - 3, y:C.y + 7 }], 9); await talk("narr", "Kara yelkenli yine kaçtı. Ama arkasında suda yüzen bir şişe bıraktı; içinde bir fener çizimi ve bir sayı tablosu vardı."); await s; }, 400);
      if (th) sScene.remove(th); nightTarget = 0; MUSIC.play("table"); this.finish(); } });
}

/* ---------- walk, run, boot ---------- */
const WALK3 = { start:[10, .2], npcs:[
  { id:"kerem", n:"mc/character-male-a", at:[8.5, -.45], face:0, lines:[["kerem", "Hoş geldin! Ben Kerem, bu şehrin baş mimarıyım. Burada her taş, her kule, her bayrak bir şekilden yapılır."], ["kerem", "Hırsız gece planlarımı karıştırdı. Kulelerin taşlarını yerinden oynattı. Senin keskin gözlerine ihtiyacım var."]] },
  { id:"tolga", n:"mc/character-worker", at:[5.8, -.2], face:.6, lines:[["tolga", "Ben kapının muhafızıyım. Kara yelkenliyi iki kulenin arasından geçerken gördüm."], ["tolga", "Batı Kulesi’nden de Doğu Kulesi’nden de aynı anda görünüyordu. Uzaklıkları ölçebilsek yerini bulurduk."]] },
  { id:"nermin", n:"mc/character-female-a", at:[12.4, -1.5], face:-.5, lines:[["nermin", "Ben Nermin, kule bayraklarını ben dikerim. Fırıncı Nesrin benim ikiz kardeşim, onu tanıyor musun?"], ["nermin", "Hırsız bütün üçgen bayraklarımı çalmış! Yenilerini yapmam lazım ama her biri başka biçimde olmalı."]] }],
  obj:"Kale şehrinde dolaş", book:["Kale şehrinde", ["Mimar Kerem (meydanda)", "Muhafız Tolga (batı kulesinde)", "Bayrakçı Nermin (doğuda)"]],
  intro:[["yusuf", "Ben tekneyi bağlarım. Sen şehre gir, kimler ne görmüş öğren."], ["algo", "Bu şehirde her yer kule! Boynum ağrıdı bakmaktan."]],
  outro:[["algo", "Karışık planlar, çalınan bayraklar, iki kulenin arasındaki gemi… Hırsız yine bir şeyler çeviriyor!"], ["kerem", "Önce bayrakları yenileyelim, sonra o kara yelkenliyi bulalım."]] };
async function arrival3(){ await seaScene(() => { const b = boatObj("pk/ship-medium", 8.5, "#2F7DD1", true); SEA.arr = b; b.position.copy(W(9, 15)); shot(Wv(6, 2.5, 8), Wv(9, 7, 4)); },
    async () => { const s = sail(SEA.arr, dockPath([{ x:9, y:15 }, { x:13, y:12 }, { x:13, y:7 }, { x:10, y:2 }]), 8); await talkAll([["narr", "Kule Adası’na sabah sisi dağılırken vardık. Adanın üstünde kare, altıgen, sivri çatılı yüzlerce kule yükseliyordu."], ["yusuf", "Bu şehrin ustaları cetvelsiz tek taş koymaz derler. Bakalım bizi içeri alacaklar mı."]]); await s; }, 500);
  if (SEA.arr) sScene.remove(SEA.arr); }
async function run3(){
  const start = window.__startAt || window.__resume || 0; ACTIVE = "table"; await fade(false, 300);
  const steps = [
    async () => { if (!start) await arrival3(); await talkAll([["tolga", "Dur! Kapı kilitli. Hırsız kilidin taşlarını söküp karıştırdı. Kilit yalnızca doğru taşları kabul eder."]]); setObj("Kapının kilidini aç"); await gateSheet(); await talk("tolga", "Kilit açıldı! Buyur, Kule Adası’na hoş geldin."); },
    () => walkScene(WALK3),
    async () => { await talkAll([["kerem", "Yeni Kale Adası’na surlar yapacağız ama planı hırsız yırttı. Surları doğrularla planlarız: her doğru bir öncekini keser."]]); return wallsTask(); },
    async () => { await talkAll([["kerem", "Gözcü kulesinin tabanını hazırlayalım. Her köşeye bir köşe taşı gerek."]]); setObj("Kulenin köşe taşlarını yerleştir"); return baseSheet(); },
    async () => { await talkAll([["nermin", "Bu akşam kule bayramı! Kulenin tepesine köşeden köşeye bayrak ipi gereceğiz."]]); setObj("Bayrak iplerini ger"); return diagSheet(); },
    async () => { await talkAll([["kerem", "Hırsız taş kalıplarımı da eğip bükmüş. Kalıp düzgün değilse kule eğri yükselir."]]); setObj("Kalıpları düzelt"); return regularSheet(); },
    async () => { await talkAll([["nermin", "Şimdi yeni bayraklar. Tezgâhta tabanın iki ucundan çıkan çubukları çevir; buluştukları yer bayrağın ucu olur."]]); setObj("Bayrakları dik");
      await flagBench({ text:"Tabanın iki ucundaki turuncu tutamakları çevir. Çubuklar buluşunca bayrak oluşur.", goals:[
        { t:"Kızıl Kule için: bütün köşeleri dar bir bayrak.", ok:s => s.C && s.kind === "dar", miss:s => `Bu ${s.kind === "dik" ? "dik" : "geniş açılı"} bir bayrak oldu. Kızıl Kule’ninkinin bütün köşeleri dar olmalı.`, after:async () => pageCard("Dar açılı üçgen", "Bütün iç açıları dar açı olan üçgen.") },
        { t:"Mavi Kule için: bir köşesi dik açı olan bayrak.", ok:s => s.C && s.kind === "dik", miss:s => "Bir köşe tam 90° olmalı.", after:async () => pageCard("Dik üçgen", "Bir iç açısı dik açı olan üçgen.") },
        { t:"Batı Kulesi için: bir köşesi geniş açı olan bayrak.", ok:s => s.C && s.kind === "geniş", miss:s => "Bir köşe 90°’den büyük olmalı.", after:async () => pageCard("Geniş açılı üçgen", "Bir iç açısı geniş açı olan üçgen.") },
        { t:"Algo iki köşesi birden dik olan bayrak istiyor. Dene bakalım!", ok:s => s.al === 90 && s.be === 90, after:async () => { await talk("algo", "Çubuklar dimdik yukarı gidiyor ama hiç buluşmuyor! Paralel kaldılar."); await pageCard("İki dik açı olmaz", "Bir üçgenin iki iç açısı birden dik olamaz: kollar paralel kalır, buluşmaz."); } },
        { t:"Peki iki köşesi birden geniş olan bayrak?", ok:s => s.al > 90 && s.be > 90, after:async () => { await talk("algo", "Bu sefer çubuklar birbirinden kaçıyor! Hiç kapanmıyor."); await pageCard("İki geniş açı olmaz", "Bir üçgenin iki iç açısı birden geniş olamaz."); } }] }); },
    async () => { await talkAll([["kerem", "Fırtına kuzeydeki pencerelerin camlarını kırmış. Önce sana ustaların sırrını göstereyim."]]); setObj("Kırık pencereleri onar"); return windowSheet(); },
    () => parts([
      async () => { await talkAll([["kerem", "Çatı kirişlerini kurmadan önce bir ustanın bilmesi gereken bir şey var: her kenarın karşısında bir köşe durur."]]); setObj("Çatı kirişleri"); await oppSheet(); },
      async () => { await talkAll([["kerem", "Şehrin çatılarının iki kenarı eşittir: ikizkenar. Eksik köşe parçalarını yerine oturt."]]); setObj("Çatıları tamamla"); await roofSheet(); await pageCard("Eşkenar üçgen", "Eşkenar üçgenin her iç açısı 60°’dir."); },
      async () => { await talkAll([["nermin", "Son bayraklar ikizkenar olacak. Tezgâha ikiz kol ayarı taktım: bir çubuğu çevirince öbürü de aynı açıyla döner."]]); setObj("İkizkenar bayraklar");
        await flagBench({ sym:true, al:50, be:50, color:"rgba(31,78,140,.7)", text:"İkiz kol ayarı açık: iki çubuk aynı açıyla döner.", goals:[
          { t:"İkizkenar ve bütün köşeleri dar bir bayrak.", ok:s => s.C && s.kind === "dar" },
          { t:"İkizkenar ve bir köşesi dik bir bayrak.", ok:s => s.C && s.kind === "dik", miss:s => "Tepe köşesi tam 90° olmalı." },
          { t:"İkizkenar ve bir köşesi geniş bir bayrak.", ok:s => s.C && s.kind === "geniş" }] });
        await pageCard("İkizkenarın üç hâli", "Bir ikizkenar üçgen dar açılı, dik ya da geniş açılı olabilir."); } ]),
    async () => { await talkAll([["tolga", "Meydanın ortasındaki dev altıgen taş kırılmış. Muhafızların bilmecesi: altıgeni sadece üçgenlerle onar!"]]); setObj("Petek bulmacası"); return honeySheet(); },
    async () => { await talkAll([["kerem", "Kızıl Kule ile Mavi Kule arasına ip köprüsü kuracağız. İki kuleden atılan ipler bir taş sütunda buluşacak."]]); return ropeTask(); },
    async () => { await talkAll([["narr", "Gece yarısı iki gözcü kulesinden haber geldi."], ["tolga", "Kara yelkenli görüldü! Batı Kulesi’ne tam 5 kare, Doğu Kulesi’ne tam 4 kare uzakta."], ["kerem", "Pergelini al. A’dan 5, B’den 4 kare uzaktaki nokta, üçgenin üçüncü köşesi; hırsız orada."]]); return buildTriTask(); }
  ];
  for (let i = start; i < steps.length; i++){ $("#hintslot").innerHTML = "";
    if (i === start && window.__resumeSub){ RESUME_SUB = window.__resumeSub; window.__resumeSub = 0; } else SAVE.sub = 0;
    SAVE.step = i; TOTAL_STEPS = steps.length; if (!window.__startAt) saveGame(i > 0);
    TELE.start(i); await steps[i](); TELE.end(); }
  await finale3(); }
async function finale3(){ setObj("Kule Adası tamam!");
  await talkAll([["kerem", "Şişedeki çizime bak: bir fener ve sayılarla dolu bir tablo. Bu Fener Limanı’nın işareti!"], ["yusuf", "Fener Limanı, sayıların limanıdır. Orada her şey basamak basamak hesaplanır."], ["narr", "Kâğıdın köşesinde yine o iki harf: S. H. Altında da bir not: “Köşeleri saydın, telsizci. Bakalım sayıları sayabilecek misin?”"]]);
  SAVE.step = TOTAL_STEPS; saveGame(false); try { const s1 = JSON.parse(localStorage.getItem("hs_save") || "{}"); s1.done = [...new Set([...(s1.done || []), 1, 2, 3])]; localStorage.setItem("hs_save", JSON.stringify(s1)); localStorage.setItem("hs_cur", "4"); } catch(e){}
  MUSIC.play("title"); SFX.win(); const m = $("#modal"); m.innerHTML = ""; const box = el("div", { cls:"box" });
  box.append(el("h1", {}, (PLAYER.name ? PLAYER.name + ", " : "") + "Kule Adası tamamlandı!"), el("h2", {}, "Artık çokgenleri ve üçgenleri tanıyor, kurabiliyorsun."),
    el("ul", {}, el("li", {}, "Çokgen: kapalı, kendini kesmeyen, doğru parçalarından bir şekil."), el("li", {}, "Kenar, köşe ve iç açı sayıları eşittir."), el("li", {}, "Üçgenin iç açıları toplamı 180°."), el("li", {}, "İkizkenarda eşit kenarların karşısındaki açılar eşit; eşkenarda her açı 60°."), el("li", {}, "İki çemberle kenarları verilen üçgen kurulur.")),
    el("div", { cls:"row" }, el("button", { cls:"btn", type:"button", on:{ click:() => FE.report() } }, "Oyun raporu"), el("button", { cls:"btn go", type:"button", on:{ click:() => { location.href = "ada4.html"; } } }, "4. Ada: Fener Limanı"), el("button", { cls:"btn", type:"button", on:{ click:() => { location.href = "ada1.html"; } } }, "Ana menü")));
  m.append(box); m.hidden = false; }
async function boot3(){
  FE.splash(); try { await Promise.race([Promise.all([document.fonts.load("700 40px Caveat"), document.fonts.load("800 20px 'Baloo 2'")]), sleep(3000)]); } catch(e){}
  await loadModels(f => FE.progress(f * .92)); drawBase(); redraw(); buildProps(); buildTools(); buildBook3D(); buildSea(); FE.progress(.96); renderAvatars(); setHero(PLAYER.h);
  if (PLAYER.name) PEOPLE.ben.n = PLAYER.name;
  document.querySelector("#chapter .c1").innerHTML = "<i></i>3. ADA<i></i>"; document.querySelector("#chapter .c2").textContent = "Kule Adası"; document.querySelector("#chapter .c3").textContent = "Çokgenler";
  $("#intro").hidden = true; document.body.classList.remove("inintro"); ACTIVE = "table"; onResize(); applySettings(); requestAnimationFrame(tick);
  book("", ["“Her kule bir şekille başlar.”"], -1, "Harezmi");
  const q = new URLSearchParams(location.search); const g = q.get("gorev"); if (g !== null){ window.__resume = +g; window.__resumeSub = 0; } else if (q.has("devam") && SAVE.step >= 0){ window.__resume = Math.min(SAVE.step, TASKS_3.length - 1); window.__resumeSub = SAVE.sub || 0; }
  if (window.__auto || window.__startAt){ $("#loading").hidden = true; $("#fade").style.opacity = 0; run(); return; }
  await FE.hideSplash(); $("#fade").style.opacity = 0; audio(); MUSIC.play("table"); await FE.chapter(); run(); }
