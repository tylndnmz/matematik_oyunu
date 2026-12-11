/* ===================================================================================
   ISLAND 6 · TUZLA ADASI (GEOMETRİK NİCELİKLER: ÇEVRE VE ALAN) — story and tasks
   =================================================================================== */
PEOPLE.hatice = { n:"Tuzcu Hatice", rl:"Tuz havuzlarının ustası", av:"🧂", pitch:1.05, rate:1 };
PEOPLE.necmi = { n:"Usta Necmi", rl:"Kiremitçi ve döşemeci", av:"🧱", pitch:.8, rate:.96 };
PEOPLE.defne = { n:"Ressam Defne", rl:"Köyün bayrak ressamı", av:"🎨", pitch:1.2, rate:1.06 };

/* ---------- the salt-pan board: a rectangle with a rope (perimeter) and/or tiles (area) ---------- */
function gridSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox(cfg.title, cfg.text); const { cv, ctx:x, info, row } = U; const c = cfg.cell || 26, O = { x:46, y:418 }, MW = cfg.maxW || 14, MH = cfg.maxH || 12;
  let w = cfg.w0 || 2, h = cfg.h0 || 2, drag = false, gi = 0, msg = "", flashOk = 0; const R = []; const un = cfg.unit || "m";
  const G = () => cfg.goals[gi] || {}; const H = hinter(cfg.goals.map(g => g.hints || []));
  const lockW = () => G().lockW ?? cfg.lockW, lockH = () => G().lockH ?? cfg.lockH, rope = () => G().rope ?? cfg.rope, tiles = () => G().tiles ?? cfg.tiles;
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#f6edd6"; x.fillRect(O.x, O.y - MH * c, MW * c, MH * c); x.strokeStyle = "rgba(90,60,30,.32)"; x.lineWidth = 1; for (let i = 0; i <= MW; i++){ x.beginPath(); x.moveTo(O.x + i * c, O.y); x.lineTo(O.x + i * c, O.y - MH * c); x.stroke(); } for (let j = 0; j <= MH; j++){ x.beginPath(); x.moveTo(O.x, O.y - j * c); x.lineTo(O.x + MW * c, O.y - j * c); x.stroke(); }
    const X1 = O.x + w * c, Y1 = O.y - h * c, P = 2 * (w + h), A = w * h, T = tiles(), Rp = rope();
    x.fillStyle = "#a9cfe0"; x.fillRect(O.x, Y1, w * c, h * c);
    if (T != null || cfg.showTiles){ let k = 0; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++){ const over = T != null && k >= T; x.fillStyle = over ? "rgba(179,38,30,.25)" : (i + j) % 2 ? "#d9b77a" : "#c99f5a"; x.fillRect(O.x + i * c + 1, O.y - (j + 1) * c + 1, c - 2, c - 2); if (over){ x.strokeStyle = "#b3261e"; x.setLineDash([4, 3]); x.strokeRect(O.x + i * c + 2, O.y - (j + 1) * c + 2, c - 4, c - 4); x.setLineDash([]); } k++; } }
    if (Rp != null){ const ok = P <= Rp; x.strokeStyle = "#8a5a2b"; x.lineWidth = 5; x.lineJoin = "round"; if (ok) x.strokeRect(O.x, Y1, w * c, h * c); else { const pts = [[O.x, O.y], [O.x, Y1], [X1, Y1], [X1, O.y], [O.x, O.y]]; let left = Rp * c; x.beginPath(); x.moveTo(O.x, O.y); for (let k = 1; k < pts.length && left > 0; k++){ const [ax, ay] = pts[k - 1], [bx, by] = pts[k]; const L = Math.hypot(bx - ax, by - ay); const t = Math.min(1, left / L); x.lineTo(ax + (bx - ax) * t, ay + (by - ay) * t); left -= L; } x.stroke(); x.strokeStyle = "#b3261e"; x.setLineDash([6, 5]); x.lineWidth = 3; x.strokeRect(O.x, Y1, w * c, h * c); x.setLineDash([]); }
      if (P < Rp){ x.strokeStyle = "#8a5a2b"; x.lineWidth = 4; for (let k = 0; k < 3; k++){ x.beginPath(); x.arc(O.x + 4, O.y + 22, 4 + k * 3, 0, 7); x.stroke(); } } }
    else { x.strokeStyle = "#5a3418"; x.lineWidth = 4; x.strokeRect(O.x, Y1, w * c, h * c); }
    x.fillStyle = "#1f4e8c"; x.font = "800 17px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(`${w} ${un}`, O.x + w * c / 2, Y1 - 8); x.textAlign = "right"; x.fillText(`${h} ${un}`, O.x - 8, O.y - h * c / 2 + 6);
    const lk = lockW() != null || lockH() != null; x.fillStyle = "#e08e2e"; x.beginPath(); x.arc(X1, Y1, 12, 0, 7); x.fill(); x.strokeStyle = "#7a4e2a"; x.lineWidth = 2; x.stroke();
    const px = 450; x.textAlign = "left"; x.fillStyle = "#5a3418"; x.font = "800 18px 'Baloo 2', sans-serif"; const g = G(); let yy = 40; if (g.t){ yy = txtL(x, g.t, px, yy, 255, 23) + 30; }
    x.font = "700 16px 'Baloo 2', sans-serif"; if (Rp != null){ x.fillStyle = P === Rp ? "#2f8f4e" : P < Rp ? "#7a4e2a" : "#b3261e"; x.fillText(P === Rp ? `İp tam yetti: ${Rp} ${un}` : P < Rp ? `İp artıyor (ip ${Rp} ${un})` : `İp yetmiyor! (ip ${Rp} ${un})`, px, yy); yy += 24; }
    if (T != null){ x.fillStyle = A === T ? "#2f8f4e" : A < T ? "#7a4e2a" : "#b3261e"; x.fillText(A === T ? `Kiremit tam yetti: ${T}` : A < T ? `Torbada kiremit kaldı (${T} kiremit)` : `Kiremit yetmiyor! (${T} kiremit)`, px, yy); yy += 24; }
    if (cfg.live){ x.fillStyle = "#1f4e8c"; x.fillText(`Çevre: ${P} ${un}`, px, yy); x.fillText(`Alan: ${A} ${un}²`, px + 130, yy); yy += 24; }
    if (cfg.cols && R.length){ yy += 6; x.fillStyle = "#3a2412"; x.font = "800 15px 'Baloo 2', sans-serif"; cfg.cols.forEach((cn, k) => x.fillText(cn, px + k * 84, yy)); yy += 6; x.fillRect(px, yy, cfg.cols.length * 84 - 10, 2); yy += 20; x.font = "700 15px 'Baloo 2', sans-serif";
      R.forEach((r, i) => { x.fillStyle = r.hl ? "#2f8f4e" : "#3a2412"; cfg.colv(r).forEach((v, k) => x.fillText(String(v), px + k * 84, yy)); yy += 21; }); }
    if (msg){ x.fillStyle = "#2f6d3a"; x.font = "800 15px 'Baloo 2', sans-serif"; txtL(x, msg, px, 445, 255, 18); } info.textContent = ""; };
  let onStep = null;
  const release = async () => { const g = G(); if (!g.test) return; const r = g.test(w, h, R); if (!r) return; if (r.msg){ msg = ""; if (r.bad){ SFX.bad(); H.fail(); toast(r.msg, "bad", 3200); } else { toast(r.msg, "", 2600); } }
    if (r.rec && !R.some(q => (q.w === w && q.h === h) || (q.w === h && q.h === w))){ R.push({ w, h }); SFX.chalk(); } else if (r.rec){ toast("Bu dikdörtgeni zaten buldun (yan yatırınca aynı).", "", 2400); }
    draw(); if (r.done){ SFX.good(); if (onStep) onStep(); } };
  cv.onpointerdown = e => { const p = cvPos(cv, e); if (Math.hypot(p.x - (O.x + w * c), p.y - (O.y - h * c)) < 30) drag = true; };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); const nw = Math.max(1, Math.min(MW, Math.round((p.x - O.x) / c))), nh = Math.max(1, Math.min(MH, Math.round((O.y - p.y) / c))); w = lockW() ?? nw; h = lockH() ?? nh; draw(); };
  cv.onpointerup = () => { if (!drag) return; drag = false; release(); };
  H.redraw = draw; row.append(H.btn); window.__pz = { set:async (a, b) => { w = lockW() ?? a; h = lockH() ?? b; draw(); await release(); }, R, st:() => [w, h, gi] };
  for (gi = 0; gi < cfg.goals.length; gi++){ const g = G(); if (g.w0) w = g.w0; if (g.h0) h = g.h0; if (lockW() != null) w = lockW(); if (lockH() != null) h = lockH(); if (g.clear) R.length = 0; msg = ""; draw(); if (g.before) await g.before(R); await new Promise(r => onStep = r); onStep = null; await sleep(600); if (g.after) await g.after(R); H.next(); }
  U.close(); res(R); }); }

/* ---------- 4. which stone measures area? ---------- */
function stoneSheet(){ return new Promise(res => {
  const U = puzzleBox("Hangi taşla ölçelim?", "Havuzun tabanını ölçmek için bir torba taşı havuza sürükle. Hangisi boşluksuz ve şaşmadan ölçer?"); const { cv, ctx:x, info, row } = U;
  const BAGS = [{ k:"round", n:"Çakıl taşları" }, { k:"mixed", n:"Karışık kiremitler" }, { k:"unit", n:"Kare kiremitler" }]; let fill = null, tried = new Set(), drag = null;
  const H = hinter([[{ t:"Ölçü birimi boşluk bırakmamalı ve hepsi aynı boyda olmalı." }]]); const P0 = { x:60, y:120, w:300, h:200 };
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#cfe3ea"; x.fillRect(P0.x, P0.y, P0.w, P0.h); x.strokeStyle = "#7a5a3a"; x.lineWidth = 6; x.strokeRect(P0.x, P0.y, P0.w, P0.h);
    if (fill === "round"){ for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++){ x.fillStyle = "#b9b2a4"; x.beginPath(); x.arc(P0.x + 25 + i * 50, P0.y + 25 + j * 50, 24, 0, 7); x.fill(); } }
    if (fill === "mixed"){ const sz = [[0, 0, 100], [100, 0, 50], [150, 0, 50], [200, 0, 100], [100, 50, 100], [0, 100, 50], [50, 100, 50], [0, 150, 50], [50, 150, 50], [100, 150, 50], [150, 150, 50], [200, 100, 100]]; sz.forEach(([a, b, s], k) => { x.fillStyle = k % 2 ? "#e8d3a6" : "#cfae73"; x.fillRect(P0.x + a + 1, P0.y + b + 1, s - 2, s - 2); }); }
    if (fill === "unit"){ for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++){ x.fillStyle = (i + j) % 2 ? "#e8d3a6" : "#dcc28c"; x.fillRect(P0.x + i * 50 + 1, P0.y + j * 50 + 1, 48, 48); } }
    BAGS.forEach((b, k) => { const bx = 470, by = 110 + k * 110; if (drag && drag.k === k) return; bagD(x, bx, by, 1.1, ["#8a8a80", "#b07a4a", "#c9a25e"][k]); x.fillStyle = "#3a2412"; x.font = "800 16px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText(b.n, bx + 40, by + 6); if (tried.has(k)){ x.fillStyle = "#b3261e"; x.fillText("✗", bx + 40, by + 28); } });
    if (drag) bagD(x, drag.x, drag.y, 1.1, "#c9a25e"); info.textContent = ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); BAGS.forEach((b, k) => { if (Math.hypot(p.x - 470, p.y - (110 + k * 110)) < 36) drag = { k, x:p.x, y:p.y }; }); };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = async () => { if (!drag) return; const d = drag; drag = null; if (d.x > P0.x + P0.w + 40){ draw(); return; } const k = BAGS[d.k].k; fill = k; SFX.pop(); draw(); await sleep(500);
    if (k === "round"){ tried.add(d.k); SFX.bad(); H.fail(); await talk("necmi", "Çakıllar arasında boşluk kaldı! Boşluklar ölçülmeden kalırsa alan eksik çıkar."); fill = null; draw(); return; }
    if (k === "mixed"){ tried.add(d.k); SFX.bad(); H.fail(); await talk("algo", "On iki kiremit saydım! Ama bazısı büyük, bazısı küçük. Başka biri başka sayar; bu ölçü şaşar."); fill = null; draw(); return; }
    SFX.good(); await talk("necmi", "Kare kiremitler boşluksuz oturdu, hepsi aynı boy: tam yirmi dört kiremit. Kim ölçerse ölçsün aynı sonuç!"); await sleep(400); U.close(); res(); };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { put:k => { drag = { k, x:200, y:220 }; return cv.onpointerup(); } }; }); }

/* ---------- 7. cut and rearrange: area is preserved ---------- */
function cutSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox("Kes ve birleştir", "Havuzun parçalarını sürükleyip yeni yerine oturt. Boşluk ve üst üste binme olmasın."); const { cv, ctx:x, info, row } = U; const c = 24; let si = 0, PC = [], drag = null, onDone = null;
  const H = hinter(cfg.map(() => [{ t:"Parçaları kesikli çizgili hedefin içine, köşeler ızgaraya oturacak şekilde yerleştir." }])); const S = () => cfg[si];
  const draw = () => { paperFill(x, 720, 460); const s = S(); x.fillStyle = "#3a2412"; x.font = "800 18px 'Baloo 2', sans-serif"; x.textAlign = "left"; txtL(x, s.t, 30, 34, 660, 22);
    const T = s.target; x.save(); x.setLineDash([7, 5]); x.strokeStyle = "#1f4e8c"; x.lineWidth = 3; x.strokeRect(T.x, T.y, T.w * c, T.h * c); x.restore(); x.strokeStyle = "rgba(31,78,140,.15)"; x.lineWidth = 1; for (let i = 0; i <= T.w; i++){ x.beginPath(); x.moveTo(T.x + i * c, T.y); x.lineTo(T.x + i * c, T.y + T.h * c); x.stroke(); } for (let j = 0; j <= T.h; j++){ x.beginPath(); x.moveTo(T.x, T.y + j * c); x.lineTo(T.x + T.w * c, T.y + j * c); x.stroke(); }
    PC.forEach((p, k) => { const px = drag && drag.k === k ? drag.x - drag.ox : p.x, py = drag && drag.k === k ? drag.y - drag.oy : p.y; for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++){ x.fillStyle = p.col; x.fillRect(px + i * c + 1, py + j * c + 1, c - 2, c - 2); } x.strokeStyle = "#5a3418"; x.lineWidth = 2.5; x.strokeRect(px, py, p.w * c, p.h * c); });
    x.fillStyle = "#5a3418"; x.font = "800 17px 'Baloo 2', sans-serif"; x.fillText(`Kiremit sayısı: ${PC.reduce((s, p) => s + p.w * p.h, 0)}`, 30, 440); info.textContent = ""; };
  const placed = () => { const T = S().target, cells = new Set(); for (const p of PC){ const gx = Math.round((p.x - T.x) / c), gy = Math.round((p.y - T.y) / c); if (Math.abs(p.x - (T.x + gx * c)) > 1 || Math.abs(p.y - (T.y + gy * c)) > 1) return false; for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++){ const cx = gx + i, cy = gy + j; if (cx < 0 || cy < 0 || cx >= T.w || cy >= T.h) return false; const key = cx + "," + cy; if (cells.has(key)) return false; cells.add(key); } } return cells.size === T.w * T.h; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); for (let k = PC.length - 1; k >= 0; k--){ const q = PC[k]; if (p.x > q.x && p.x < q.x + q.w * c && p.y > q.y && p.y < q.y + q.h * c){ drag = { k, x:p.x, y:p.y, ox:p.x - q.x, oy:p.y - q.y }; return; } } };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = async () => { if (!drag) return; const d = drag; drag = null; const q = PC[d.k], T = S().target; let nx = d.x - d.ox, ny = d.y - d.oy; const gx = Math.round((nx - T.x) / c), gy = Math.round((ny - T.y) / c); if (Math.abs(nx - (T.x + gx * c)) < c * .6 && Math.abs(ny - (T.y + gy * c)) < c * .6){ nx = T.x + gx * c; ny = T.y + gy * c; } q.x = nx; q.y = ny; SFX.pop(); draw(); if (placed() && onDone){ SFX.good(); onDone(); } };
  H.redraw = draw; row.append(H.btn); window.__pz = { place:(k, gx, gy) => { const T = S().target; PC[k].x = T.x + gx * c; PC[k].y = T.y + gy * c; draw(); if (placed() && onDone){ SFX.good(); onDone(); } }, PC:() => PC };
  for (si = 0; si < cfg.length; si++){ PC = S().pieces.map(p => ({ ...p })); draw(); await new Promise(r => onDone = r); onDone = null; await sleep(700); if (S().after) await S().after(); H.next(); }
  U.close(); res(); }); }

/* ---------- 12. pixel flag ---------- */
function pixelSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox("Piksel bayrak", cfg.text); const { cv, ctx:x, info, row } = U; const c = 30, O = { x:60, y:80 }, GW = 12, GH = 10; const placed = []; let a = null, b = null, hover = null, COLS = ["#b3261e", "#1f4e8c", "#d08a1a", "#2f8f4e"];
  const H = hinter([[{ t:`Alanı ${cfg.area} olan dikdörtgenler: kenarları çarpınca ${cfg.area} eden sayı çiftleri. Hepsi farklı biçimde olsun.` }]]); let onDone = null;
  const rectOf = (p, q) => ({ x0:Math.min(p[0], q[0]), y0:Math.min(p[1], q[1]), w:Math.abs(p[0] - q[0]) + 1, h:Math.abs(p[1] - q[1]) + 1 });
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#fbf3df"; x.fillRect(O.x, O.y, GW * c, GH * c); x.strokeStyle = "rgba(90,60,30,.2)"; x.lineWidth = 1; for (let i = 0; i <= GW; i++){ x.beginPath(); x.moveTo(O.x + i * c, O.y); x.lineTo(O.x + i * c, O.y + GH * c); x.stroke(); } for (let j = 0; j <= GH; j++){ x.beginPath(); x.moveTo(O.x, O.y + j * c); x.lineTo(O.x + GW * c, O.y + j * c); x.stroke(); }
    placed.forEach((r, k) => { x.fillStyle = COLS[k % 4]; x.fillRect(O.x + r.x0 * c, O.y + r.y0 * c, r.w * c, r.h * c); x.strokeStyle = "#3a2412"; x.lineWidth = 2; x.strokeRect(O.x + r.x0 * c, O.y + r.y0 * c, r.w * c, r.h * c); });
    if (a && hover){ const r = rectOf(a, hover); x.fillStyle = r.w * r.h === cfg.area ? "rgba(47,143,78,.45)" : "rgba(179,38,30,.3)"; x.fillRect(O.x + r.x0 * c, O.y + r.y0 * c, r.w * c, r.h * c); x.fillStyle = "#3a2412"; x.font = "800 16px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(`${r.w} × ${r.h} = ${r.w * r.h}`, O.x + (r.x0 + r.w / 2) * c, O.y + r.y0 * c - 6); }
    x.textAlign = "left"; x.fillStyle = "#5a3418"; x.font = "800 18px 'Baloo 2', sans-serif"; x.fillText(`Her parça ${cfg.area} piksel`, 460, 110); x.font = "700 16px 'Baloo 2', sans-serif"; placed.forEach((r, k) => { x.fillStyle = COLS[k % 4]; x.fillText(`${r.w} × ${r.h}`, 460, 150 + k * 26); }); x.fillStyle = "#3a2412"; x.fillText(`${placed.length} / ${cfg.need} parça`, 460, 150 + Math.max(placed.length, 1) * 26 + 20); info.textContent = ""; };
  const cellAt = p => { const i = Math.floor((p.x - O.x) / c), j = Math.floor((p.y - O.y) / c); return i >= 0 && j >= 0 && i < GW && j < GH ? [i, j] : null; };
  const tryPlace = async r => { if (r.w * r.h !== cfg.area){ SFX.bad(); H.fail(); toast(`Bu parça ${r.w} × ${r.h} = ${r.w * r.h} piksel; ${cfg.area} olmalı.`, "bad", 2600); return; }
    if (placed.some(q => !(r.x0 + r.w <= q.x0 || q.x0 + q.w <= r.x0 || r.y0 + r.h <= q.y0 || q.y0 + q.h <= r.y0))){ SFX.bad(); toast("Parçalar üst üste binmesin.", "bad"); return; }
    if (placed.some(q => q.w === r.w && q.h === r.h)){ SFX.bad(); H.fail(); toast("Bu biçimi zaten kullandın. Başka kenar uzunlukları dene!", "bad", 2600); return; }
    placed.push(r); SFX.chalk(); draw(); if (placed.length >= cfg.need && onDone) onDone(); };
  cv.onpointerdown = e => { const q = cellAt(cvPos(cv, e)); if (q){ a = q; hover = q; draw(); } };
  cv.onpointermove = e => { if (!a) return; const q = cellAt(cvPos(cv, e)); if (q){ hover = q; draw(); } };
  cv.onpointerup = async () => { if (!a) return; const r = rectOf(a, hover); a = null; hover = null; draw(); await tryPlace(r); };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { put:(x0, y0, w, h) => tryPlace({ x0, y0, w, h }) };
  await new Promise(r => onDone = r); SFX.win(); await sleep(900); U.close(); res(placed); }); }

/* ---------- walk, run, boot ---------- */
const PER = (w, h) => 2 * (w + h);
const WALK6 = { start:[10, .2], npcs:[
  { id:"hatice", n:"mc/character-female-c", at:[9.3, -1.05], face:-.3, lines:[["hatice", "Hoş geldin! Ben Hatice, bu havuzların tuzcusuyum. Her havuz bir dikdörtgen; çevresine ip gereriz, tabanına kiremit döşeriz."], ["hatice", "Dün gece biri havuzların iplerini kesmiş, planlarımı da yırtmış."]] },
  { id:"necmi", n:"mc/character-male-d", at:[6.6, -1.15], face:.3, lines:[["necmi", "Necmi derler bana, kiremitçiyim. Bir havuzun tabanına kaç kiremit gider, şıp diye söylerim."], ["necmi", "Ama hırsız kiremit torbalarımı karıştırmış. Hangi torba hangi havuzun, bilemiyorum."]] },
  { id:"defne", n:"mc/character-female-f", at:[4.6, -.9], face:.5, lines:[["defne", "Ben Defne, köyün bayraklarını ben çizerim. Hep kareli kâğıda, piksel piksel."], ["defne", "Kara yelkenlinin bayrağını gördüm: dikdörtgenlerden yapılmıştı. Hepsinin alanı aynıydı ama biçimleri başkaydı!"]] }],
  obj:"Tuzla köyünde dolaş", book:["Tuzla köyünde", ["Tuzcu Hatice (havuzların başında)", "Usta Necmi (köy meydanında)", "Ressam Defne (batıda)"]],
  intro:[["yusuf", "Ben tekneyi tuz çuvallarının yanına bağlarım. Sen köye bak."], ["algo", "Her yer bembeyaz! Gözlerim kamaştı. Tuz mu bu, kar mı?"]],
  outro:[["algo", "Kesilen ipler, yırtık planlar, aynı alanlı bayrak… Bu hırsız dikdörtgenlere takmış!"], ["hatice", "Önce havuzları onaralım. İpler ve kiremitler doğru olunca hırsızın izini de bulursun."]] };
async function arrival6(){ await seaScene(() => { const b = boatObj("pk/ship-medium", 8.5, "#2F7DD1", true); SEA.arr = b; b.position.copy(W(9, 15)); shot(Wv(6, 2.5, 8), Wv(9, 7, 4)); },
    async () => { const s = sail(SEA.arr, dockPath([{ x:9, y:15 }, { x:11, y:11.5 }, { x:11, y:6 }, { x:10, y:2 }]), 8); await talkAll([["narr", "Kara yelkenlinin bıraktığı tuz izi bizi bembeyaz bir kıyıya getirdi. Kıyı boyunca dikdörtgen havuzlar ayna gibi parlıyordu."], ["yusuf", "Tuzla Adası. Burada tuz, havuzun büyüklüğüyle ölçülür. Büyük havuz, çok tuz."]]); await s; }, 500);
  if (SEA.arr) sScene.remove(SEA.arr); }
async function run6(){
  const start = window.__startAt || window.__resume || 0; ACTIVE = "table"; await fade(false, 300);
  const steps = [
    async () => { if (!start) await arrival6(); await talkAll([["hatice", "Hoş geldin! Yeni havuzun çevresine bu ipi gereceğiz. İp 20 metre; ne eksik ne fazla, tam yetmeli."]]); setObj("Havuzun ipini ger");
      await gridSheet({ title:"Havuzun ipi", text:"Turuncu köşeyi sürükleyerek havuzu büyüt ya da küçült. İp tam yetince havuz hazır.", rope:20, unit:"m", cols:["kenar", "kenar", "çevre"], colv:r => [r.w + " m", r.h + " m", PER(r.w, r.h) + " m"], goals:[
        { t:"20 metrelik ip tam yetsin.", test:(w, h) => PER(w, h) === 20 ? { rec:true, done:true } : null, hints:[{ t:"Uzun kenarla kısa kenar birlikte ipin yarısı kadar olmalı: 10 metre." }],
          after:async () => { await talk("hatice", "İpi havuzun bir köşesinden başlayıp dolaştırdık: iki uzun, iki kısa kenar. Yani komşu iki kenarın toplamının iki katı!"); await pageCard("Dikdörtgenin çevresi", "Ç(ABCD) = 2 × (a + b). Aynı birimle ölçülen ardışık iki kenar uzunluğunun toplamının iki katıdır."); } },
        { t:"Bu havuzun bir kenarı 7 metre olacak. 20 metrelik ip tam yetsin.", lockW:7, h0:1, test:(w, h) => PER(w, h) === 20 ? { rec:true, done:true } : null, hints:[{ t:"İpin yarısı 10 metre. 10’dan 7’yi çıkar." }], after:async () => { await talk("hatice", "Çevre 20, bir kenar 7 ise ipin yarısı 10; öbür kenar 10 − 7 = 3 metre."); } }] }); },
    () => walkScene(WALK6),
    async () => { await talkAll([["hatice", "Hırsız 18 metrelik ipleri de kesmiş. 18 metrelik iple kaç farklı havuz yapılır, hepsini bulalım. Sırayla gidelim: önce kısa kenarı 1 metre olan."]]); setObj("Bütün havuzları bul");
      let nextA = 1; await gridSheet({ title:"Bütün dikdörtgenler", text:"18 metrelik iple bütün havuzları sırayla kur: kısa kenar 1, 2, 3…", rope:18, unit:"m", cols:["kısa", "uzun", "çevre"], colv:r => [Math.min(r.w, r.h) + " m", Math.max(r.w, r.h) + " m", PER(r.w, r.h) + " m"], goals:[
        { t:"18 metrelik ip: kısa kenarı 1 metreden başlayarak bütün havuzları sırayla bul.", w0:1, h0:1, test:(w, h, R) => { if (PER(w, h) !== 18) return null; const a = Math.min(w, h); if (R.some(q => Math.min(q.w, q.h) === a)) return { rec:true }; if (a !== nextA) return { bad:true, msg:`Sırayla gidelim: önce kısa kenarı ${nextA} metre olan havuz.` }; nextA++; return { rec:true, done:a === 4 }; },
          hints:[{ t:"Kısa kenar 1 ise uzun kenar 9 − 1 = 8. Kısa kenar her seferinde bir artar; uzun kenarı geçince dur." }],
          after:async () => { await talk("hatice", "Kısa kenar 5 olsa uzun kenar 4 olurdu; o zaman kısa kenar uzunu geçer, aynı havuzları tekrar buluruz. Dört havuz, hepsi bu!"); await pageCard("Bütün dikdörtgenler (çevre)", "Bir kenar 1’den başlar; çevrenin yarısından çıkarılarak öbür kenar bulunur. Kenar, öbür kenarı geçmediği sürece birer artırılır.");
            await pageCard("Aynı çevre, farklı dikdörtgen", "Kenar uzunlukları farklı olan dikdörtgenlerin çevre uzunlukları eşit olabilir."); } }] }); },
    async () => { await talkAll([["necmi", "Havuzun tabanını kiremitle ölçeceğiz. Ama hangi taşla? Torbalar karışmış."]]); setObj("Ölçü taşını seç"); await stoneSheet();
      await pageCard("Birim kare", "Kenarı 1 birim olan kare. Alanı 1 birimkare kabul edilir. Alan, birim karelerle ölçülür.");
      await pageCard("cm² ve m²", "Kenarı 1 cm olan karenin alanı 1 santimetrekaredir (1 cm²). Kenarı 1 m olan karenin alanı 1 metrekaredir (1 m²)."); },
    async () => { await talkAll([["necmi", "Şimdi asıl iş: büyük havuzun tabanı 9 metreye 6 metre. Tek tek saymak sabaha kadar sürer!"]]); setObj("Tabanı döşe");
      await gridSheet({ title:"Kiremit döşeme", text:"Havuzu istenen ölçüye getir. Kiremitler sıra sıra dizilir.", unit:"m", showTiles:true, live:false, cols:["sıra", "sırada", "kiremit"], colv:r => [r.h, r.w, r.w * r.h], goals:[
        { t:"Önce küçük havuz: 4 metreye 3 metre. Kiremitleri say.", w0:2, h0:2, test:(w, h) => w === 4 && h === 3 ? { rec:true, done:true } : null, after:async () => { await talk("algo", "Bir, iki, üç… on iki! Ama bak: üç sıra, her sırada dört kiremit. 3 × 4 = 12!"); } },
        { t:"Şimdi büyük havuz: 9 metreye 6 metre.", test:(w, h) => w === 9 && h === 6 ? { rec:true, done:true } : null, after:async () => { await talk("necmi", "Altı sıra, her sırada dokuz kiremit: 6 × 9 = 54 metrekare. Saymaya gerek kalmadı!"); await pageCard("Dikdörtgenin alanı", "A(ABCD) = a × b. Aynı birimle ölçülen ardışık iki kenar uzunluğunun çarpımıdır."); } },
        { t:"Torbada 36 kiremit var. Havuzun bir kenarı 4 metre; öbür kenarı ne olmalı ki kiremit tam yetsin?", tiles:36, lockW:4, h0:2, test:(w, h) => w * h === 36 ? { rec:true, done:true } : null, hints:[{ t:"4 × ? = 36. 36’yı 4’e böl." }], after:async () => { await talk("necmi", "36 ÷ 4 = 9. Alanı ve bir kenarı bilen, öbür kenarı bölerek bulur."); } }] }); },
    async () => { await talkAll([["hatice", "Şu havuzu uzatacağız. Eni 3 metre kalacak, boyunu uzatacağız. İp mi artar, kiremit mi?"]]); setObj("Havuzu uzat");
      await gridSheet({ title:"Uzayan havuz", text:"Havuzun eni sabit. Turuncu köşeyi sağa çekerek havuzu uzat; ip ve kiremit sayısını izle.", unit:"m", showTiles:true, live:true, lockH:3, w0:2, goals:[
        { t:"Havuzu 2 metreden 8 metreye uzat.", test:w => w >= 8 ? { done:true } : null, after:async () => { await talk("algo", "İp de arttı, kiremit de! Havuz uzadıkça ikisi birden büyüyor."); await pageCard("Kenar uzayınca", "Bir kenarı değişmeyen dikdörtgenin komşu kenarı uzadığında hem çevre uzunluğu hem alanı artar."); } }] }); },
    async () => { await talkAll([["necmi", "Eski havuzun kiremitlerini söktük. Bunları yeni havuza taşıyacağız; biçimi başka ama kiremit aynı."]]); setObj("Parçaları birleştir");
      await cutSheet([{ t:"6’ya 4’lük havuzu iki 6’ya 2’lik şeride ayırdık. Şeritleri 12’ye 2’lik havuza yan yana diz.", target:{ x:200, y:320, w:12, h:2 }, pieces:[{ x:60, y:110, w:6, h:2, col:"#d9a05a" }, { x:60, y:170, w:6, h:2, col:"#7fb0c9" }] },
        { t:"Şimdi 8’e 3’lük havuzun parçalarından 4’e 6’lık bir havuz yap.", target:{ x:420, y:150, w:4, h:6 }, pieces:[{ x:60, y:110, w:4, h:3, col:"#d9a05a" }, { x:60, y:200, w:4, h:3, col:"#7fb0c9" }],
          after:async () => { await talk("necmi", "İkisinde de 24 kiremit. Biçim değişti, alan değişmedi."); await pageCard("Alan korunur", "Bir dikdörtgenin bütün parçaları boşluk kalmadan ve üst üste gelmeden yeni bir dikdörtgen oluşturduğunda alan değişmez."); } }]); },
    async () => { await talkAll([["necmi", "On iki kiremitlik bir torba buldum. 12 kiremitle kaç farklı havuz tabanı döşenir? Bölerek bulalım: 1’e, 2’ye, 3’e…"]]); setObj("On iki kiremit");
      let nextW = 1; await gridSheet({ title:"On iki kiremit", text:"Havuzun kısa kenarı 1, 2, 3… olsun. Kiremitler tam yetiyorsa havuz olur, kiremit artıyorsa olmaz.", tiles:12, unit:"m", cols:["kısa", "uzun", "çevre"], colv:r => [Math.min(r.w, r.h) + " m", Math.max(r.w, r.h) + " m", PER(r.w, r.h) + " m"], goals:[
        { t:"12 kiremitle bütün havuzları bul. Kısa kenar 1’den başlasın.", w0:1, h0:1, test:(w, h, R) => { if (w * h !== 12) return null; const a = Math.min(w, h); if (R.some(q => Math.min(q.w, q.h) === a)) return { rec:true }; if (a !== nextW) return { bad:true, msg:`Sırayla: önce kısa kenarı ${nextW} metre olan havuz.` }; nextW = a + 1; return { rec:true, done:a === 3 }; },
          hints:[{ t:"12 ÷ 1 = 12, 12 ÷ 2 = 6, 12 ÷ 3 = 4. 12 ÷ 4 = 3: bölen bölümü geçti, dur." }],
          after:async R => { await talk("necmi", "12’yi 4’e bölünce 3 çıkar: bölen bölümü geçti. Aynı havuzları tekrar bulacaktık. Üç havuz, hepsi bu!"); await pageCard("Bütün dikdörtgenler (alan)", "Alan 1’den başlayarak sırayla sayılara bölünür, kalansız bölmeler alınır. Bölen bölümü geçince durulur.");
            await talk("hatice", "Hepsi 12 metrekare ama çevreleri 26, 16 ve 14 metre! Çitçiye en ucuz iş, en kısa ip."); await pageCard("Aynı alan, farklı çevre", "Alanları eşit olan dikdörtgenlerin çevre uzunlukları farklı olabilir. Olası çevreler, alana uygun kenar çiftleri bulunup her çiftin çevresi hesaplanarak bulunur."); } }] }); },
    async () => { await talkAll([["hatice", "Elimde 16 metrelik bir ip var. Ondan en çok tuz veren havuzu kurmak istiyorum. Tuz, havuzun alanı kadar çıkar."]]); setObj("En çok tuz");
      let nextA = 1; await gridSheet({ title:"İp mi, tuz mu?", text:"16 metrelik iple bütün havuzları kur, sonra en çok tuz verecek olanı seç.", rope:16, unit:"m", showTiles:true, cols:["kısa", "uzun", "alan"], colv:r => [Math.min(r.w, r.h) + " m", Math.max(r.w, r.h) + " m", r.w * r.h + " m²"], goals:[
        { t:"16 metrelik iple bütün havuzları sırayla bul.", w0:1, h0:1, test:(w, h, R) => { if (PER(w, h) !== 16) return null; const a = Math.min(w, h); if (R.some(q => Math.min(q.w, q.h) === a)) return { rec:true }; if (a !== nextA) return { bad:true, msg:`Sırayla: önce kısa kenarı ${nextA} metre olan.` }; nextA++; return { rec:true, done:a === 4 }; } },
        { t:"Şimdi en çok tuz verecek havuzu yeniden kur.", test:(w, h) => PER(w, h) !== 16 ? null : w * h === 16 ? { done:true } : { bad:true, msg:`Bu havuz ${w * h} metrekare. Tabloya bak: daha büyüğü var.` },
          after:async () => { await talk("hatice", "4’e 4’lük kare havuz 16 metrekare tuz verir! Aynı ip, bambaşka tuz."); await pageCard("Aynı çevre, farklı alan", "Çevre uzunlukları eşit olan dikdörtgenlerin alanları farklı olabilir. Olası alanlar, çevreye uygun kenar çiftleri bulunup her çiftin alanı hesaplanarak bulunur."); } }] }); },
    async () => { await talkAll([["hatice", "Yırtık planlarda bazı ölçüler kaybolmuş. Kilitli plan sandığı ancak doğru hesapla açılıyor."]]); setObj("Planları tamamla");
      await lockSheet({ title:"Yırtık planlar", text:"Taşları dizip kilidi çevir: kaybolan ölçüyü bulan hesap kilidi açar.", locks:[
        { lines:["Havuz ABCD: kenarları 8 m ve 5 m.", "Ç(ABCD) = ? m"], tiles:[8, 5, 2, "×", "+", "(", ")"], ans:26, hints:[{ t:"2 × (8 + 5)." }] },
        { lines:["Havuz ABCD: Ç(ABCD) = 30 m, bir kenarı 9 m.", "Öbür kenar: ? m"], tiles:[30, 9, 2, "÷", "−", "×", "(", ")"], ans:6, hints:[{ t:"Çevrenin yarısı: 30 ÷ 2. Ondan 9’u çıkar." }] },
        { lines:["Havuz KLMN: kenarları 7 m ve 6 m.", "A(KLMN) = ? m²"], tiles:[7, 6, 2, "×", "+"], ans:42, must:s => !s.includes(2), hints:[{ t:"Alan = iki kenarın çarpımı." }] },
        { lines:["Havuz KLMN: A(KLMN) = 56 m², bir kenarı 8 m.", "Öbür kenar: ? m"], tiles:[56, 8, 2, "÷", "×", "−"], ans:7, hints:[{ t:"56 ÷ 8." }] }] }); },
    async () => { await talkAll([["necmi", "Tuz deposunun zemini 12 metreye 7 metre. Her metrekareye bir tahta döşenecek, bir tahta 15 sikke. Etrafına da çit çekilecek, metresi 9 sikke."]]); setObj("Deponun hesabı");
      await lockSheet({ title:"Depo zemini", text:"Önce zemin, sonra çit. Kilitler doğru hesabı bekliyor.", locks:[
        { lines:["Zemin 12 m × 7 m. Kaç tahta? ? tahta"], tiles:[12, 7, 15, "×", "+"], ans:84, hints:[{ t:"Alan: 12 × 7." }] },
        { lines:["84 tahta, her biri 15 sikke. Tahtaların fiyatı: ? sikke"], tiles:[84, 15, "×", "+", "÷"], ans:1260, hints:[{ t:"84 × 15." }] },
        { lines:["Deponun çevresine çit: 12 m ve 7 m. Kaç metre? ? m"], tiles:[12, 7, 2, "×", "+", "(", ")"], ans:38, hints:[{ t:"2 × (12 + 7)." }] },
        { lines:["38 metre çit, metresi 9 sikke. Çitin fiyatı: ? sikke"], tiles:[38, 9, "×", "+"], ans:342, hints:[{ t:"38 × 9." }], after:async () => { await talk("necmi", "Zemin alanla, çit çevreyle hesaplanır. Karıştıran zarar eder!"); } }] }); },
    async () => { await talkAll([["defne", "Köyün yeni bayrağını yapalım! Her renk parçası 6 piksel olsun ama hepsinin biçimi başka."]]); setObj("Piksel bayrak");
      await pixelSheet({ area:6, need:4, text:"Kareli kâğıtta bir köşeden öbür köşeye sürükleyerek dikdörtgen çiz. Her parça 6 piksel, biçimleri farklı." });
      await talk("defne", "1’e 6, 6’ya 1, 2’ye 3, 3’e 2… Aynı alan, dört farklı biçim. Kara yelkenlinin bayrağı gibi!"); },
    async () => { await talkAll([["narr", "Gece yarısı havuzların birinde bir kürek sesi duyuldu."], ["hatice", "Hırsız bir havuza bir şey gömmüş! Yırtık kâğıtta “ipi 18 metre, tuzu 20 metrekare” yazıyor."]]); setObj("Hırsızın havuzu");
      await gridSheet({ title:"Hırsızın havuzu", text:"Hem ip hem kiremit tam yetmeli: çevre 18 metre, alan 20 metrekare.", rope:18, tiles:20, unit:"m", goals:[
        { t:"İp 18 metre, kiremit 20 tane: ikisi de tam yetsin.", w0:2, h0:2, test:(w, h) => PER(w, h) === 18 && w * h === 20 ? { done:true } : PER(w, h) === 18 ? { msg:`İp tam ama alan ${w * h} metrekare.` } : null, hints:[{ t:"18 metrelik iple kurulan havuzlar: 1×8, 2×7, 3×6, 4×5. Hangisinin alanı 20?" }] }] });
      let th; await seaScene(() => { nightTarget = .7; th = boatObj("pk/ship-pirate-small", 7, "#1d1a2e", true); th.position.copy(W(12.5, 3)); th.rotation.y = .5; shot(Wv(9, -1.5, 7), Wv(12, 2, 1)); },
        async () => { SFX.bell(); await talk("necmi", "4’e 5’lik havuz! Kürek izleri orada!"); const s = sail(th, [{ x:12.5, y:3 }, { x:14, y:7 }, { x:16, y:13 }], 9); await talk("narr", "Havuzun dibinden yarım bir harita parçası çıktı. Kara yelkenli ise gelgitle birlikte boğaza doğru kayboldu."); await s; }, 400);
      if (th) sScene.remove(th); nightTarget = 0; MUSIC.play("table"); }
  ];
  for (let i = start; i < steps.length; i++){ $("#hintslot").innerHTML = "";
    if (i === start && window.__resumeSub){ RESUME_SUB = window.__resumeSub; window.__resumeSub = 0; } else SAVE.sub = 0;
    SAVE.step = i; TOTAL_STEPS = steps.length; if (!window.__startAt) saveGame(i > 0);
    TELE.start(i); await steps[i](); TELE.end(); }
  await finale6(); }
async function finale6(){ setObj("Tuzla Adası tamam!");
  await talkAll([["hatice", "Bu harita parçası yarım. Öbür yarısı… Gelgit Boğazı’nda olmalı. Orada su her gün yarıya, çeyreğe iner."], ["yusuf", "Gelgit Boğazı, kesirlerin boğazı. Hırsız oraya kaçtıysa, bütünü parçalara bölmeyi bilmemiz gerek."], ["narr", "Kâğıdın kenarında yine o not: “Çevreni de alanını da ölçtün, telsizci. Bakalım bütünü parçalayabilecek misin?”"]]);
  SAVE.step = TOTAL_STEPS; saveGame(false); try { const s1 = JSON.parse(localStorage.getItem("hs_save") || "{}"); s1.done = [...new Set([...(s1.done || []), 1, 2, 3, 5, 6])]; localStorage.setItem("hs_save", JSON.stringify(s1)); } catch(e){}
  MUSIC.play("title"); SFX.win(); const m = $("#modal"); m.innerHTML = ""; const box = el("div", { cls:"box" });
  box.append(el("h1", {}, (PLAYER.name ? PLAYER.name + ", " : "") + "Tuzla Adası tamamlandı!"), el("h2", {}, "Artık bir dikdörtgenin çevresini de alanını da ölçebiliyorsun."),
    el("ul", {}, el("li", {}, "Ç(ABCD) = 2 × (a + b);  A(ABCD) = a × b."), el("li", {}, "Alan birim karelerle ölçülür: cm², m²."), el("li", {}, "Aynı çevrenin alanı, aynı alanın çevresi farklı olabilir."), el("li", {}, "Bütün dikdörtgenleri bulmak için sırayla dene, öbür kenarı geçince dur."), el("li", {}, "Parçaları yeniden birleştirince alan değişmez.")),
    el("div", { cls:"row" }, el("button", { cls:"btn", type:"button", on:{ click:() => FE.report() } }, "Oyun raporu"), el("button", { cls:"btn go", type:"button", on:{ click:() => { location.href = "ada1.html"; } } }, "Ana menü")));
  m.append(box); m.hidden = false; }
async function boot6(){
  FE.splash(); try { await Promise.race([Promise.all([document.fonts.load("700 40px Caveat"), document.fonts.load("800 20px 'Baloo 2'")]), sleep(3000)]); } catch(e){}
  await loadModels(f => FE.progress(f * .92)); drawBase(); redraw(); buildProps(); buildTools(); buildBook3D(); buildSea(); FE.progress(.96); renderAvatars(); setHero(PLAYER.h);
  if (PLAYER.name) PEOPLE.ben.n = PLAYER.name; try { localStorage.setItem("hs_cur", "6"); } catch(e){}
  document.querySelector("#chapter .c1").innerHTML = "<i></i>6. ADA<i></i>"; document.querySelector("#chapter .c2").textContent = "Tuzla Adası"; document.querySelector("#chapter .c3").textContent = "Çevre ve alan";
  $("#intro").hidden = true; document.body.classList.remove("inintro"); ACTIVE = "table"; onResize(); applySettings(); requestAnimationFrame(tick);
  book("", ["“Büyük havuz, çok tuz.”"], -1, "Harezmi");
  const q = new URLSearchParams(location.search); const g = q.get("gorev"); if (g !== null){ window.__resume = +g; window.__resumeSub = 0; } else if (q.has("devam") && SAVE.step >= 0){ window.__resume = Math.min(SAVE.step, TASKS_6.length - 1); window.__resumeSub = SAVE.sub || 0; }
  if (window.__auto || window.__startAt){ $("#loading").hidden = true; $("#fade").style.opacity = 0; run(); return; }
  await FE.hideSplash(); $("#fade").style.opacity = 0; audio(); MUSIC.play("table"); await FE.chapter(); run(); }
