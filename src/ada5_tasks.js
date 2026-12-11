/* ===================================================================================
   ISLAND 5 · PAZAR ADASI (İŞLEMLER) — story and tasks
   =================================================================================== */
PEOPLE.bekir = { n:"Sarraf Bekir", rl:"Büyük Pazar’ın sarrafı", av:"🪙", pitch:.8, rate:.96 };
PEOPLE.selma = { n:"Kâhya Selma", rl:"Pazarın kâhyası", av:"📒", pitch:1.1, rate:1.02 };
PEOPLE.cemil = { n:"Kayıkçı Cemil", rl:"İskelenin kayıkçısı", av:"🛶", pitch:.85, rate:1.04 };
const DEN = [1000, 100, 10, 1], DNM = ["altın", "gümüş", "bakır", "pul"], DCL = [["#c8921a", "#f4d061"], ["#8f979f", "#e3e8ec"], ["#a5582a", "#e39a62"], ["#6d5238", "#a88a66"]];
const cVal = c => c.reduce((s, k, i) => s + k * DEN[i], 0), cOf = n => DEN.map(d => Math.floor(n / d) % 10);
function coinD(x, cx, cy, i, r = 15){ x.fillStyle = DCL[i][0]; x.beginPath(); x.ellipse(cx, cy + 2, r, r * .45, 0, 0, 7); x.fill(); x.fillStyle = DCL[i][1]; x.beginPath(); x.ellipse(cx, cy, r, r * .45, 0, 0, 7); x.fill(); x.strokeStyle = "rgba(60,35,10,.55)"; x.lineWidth = 1.2; x.stroke(); }
function stackD(x, cx, base, i, n, maxH = 230, r = 17){ const step = n ? Math.min(6, maxH / n) : 6; for (let k = 0; k < n; k++) coinD(x, cx, base - k * step, i, r); return base - n * step; }

/* ---------- dealing coins into bags: long division with the money changer ---------- */
function divSheet(cfg){ return new Promise(res => {
  const U = puzzleBox(cfg.title || "Sarrafın keseleri", cfg.text); const { cv, ctx:x, info, row } = U; const N = cfg.n;
  const tray = cOf(cfg.total), bags = Array.from({ length:N }, () => [0, 0, 0, 0]); let drag = null, dealt = false, done = false, msg = "";
  const H = hinter(cfg.hints || [[{ t:"Önce en büyük sikkelerden başla. Her torbaya birer düşmüyorsa o sikkeyi sarrafa götür, bozdur." }]]);
  const colX = i => 40 + i * 64, base = 420, SAR = { x:220, y:70 };
  const per = N > 15 ? 8 : N > 10 ? 5 : N > 6 ? 4 : 3, rowH = Math.min(95, 290 / Math.ceil(N / per)), bsc = N > 15 ? .62 : N > 10 ? .85 : 1; const bagPos = k => { const r = Math.floor(k / per), c = k % per; return [330 + c * (380 / per) + 380 / per / 2, 150 + r * rowH]; };
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "rgba(122,78,42,.12)"; x.fillRect(16, 130, 270, 316); x.fillStyle = "#5a3418"; x.font = "800 19px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText("Sarrafın masası", 150, 124);
    tray.forEach((n, i) => { const top = stackD(x, colX(i), base, i, n, 250); x.fillStyle = "#3a2412"; x.font = "800 16px 'Baloo 2', sans-serif"; x.fillText(DNM[i], colX(i), 444); x.font = "800 18px 'Baloo 2', sans-serif"; if (n) x.fillText(String(n), colX(i), top - 14); });
    x.fillStyle = "#e9d7b0"; x.beginPath(); x.arc(SAR.x, SAR.y, 44, 0, 7); x.fill(); x.strokeStyle = "#7a4e2a"; x.lineWidth = 4; x.stroke(); x.fillStyle = "#5a3418"; x.font = "800 17px 'Baloo 2', sans-serif"; x.fillText("Sarraf", SAR.x, SAR.y - 4); x.font = "700 13px 'Baloo 2', sans-serif"; x.fillText("bozdurur", SAR.x, SAR.y + 15);
    for (let k = 0; k < N; k++){ const [bx, by] = bagPos(k); bagD(x, bx, by, bsc); const v = cVal(bags[k]); if (v){ x.fillStyle = "#fff8e6"; x.font = (N > 15 ? "800 12px" : "800 15px") + " 'Baloo 2', sans-serif"; x.fillText(nfmt(v), bx, by + 12); } }
    x.fillStyle = "#5a3418"; x.font = "800 18px 'Baloo 2', sans-serif"; x.fillText(`${N} ${cfg.bagName || "torba"}`, 520, 115);
    if (msg){ x.fillStyle = "#2f6d3a"; x.font = "800 17px 'Baloo 2', sans-serif"; txtL(x, msg, 520, 40, 360, 22); }
    if (drag){ coinD(x, drag.x, drag.y, drag.i, 18); x.fillStyle = "#3a2412"; x.font = "800 14px 'Baloo 2', sans-serif"; x.fillText("×" + tray[drag.i], drag.x + 26, drag.y - 8); } info.textContent = ""; };
  const finish = async () => { done = true; const q = cVal(bags[0]), r = tray[3]; msg = `Her ${cfg.bagUnit || "torbada"} ${nfmt(q)}, ${r ? "masada " + r + " pul arttı" : "hiç artmadı"}.`; draw(); SFX.win(); await sleep(900); U.close(); res({ q, r }); };
  cv.onpointerdown = e => { if (done) return; const p = cvPos(cv, e); const i = DEN.findIndex((_, i) => Math.abs(p.x - colX(i)) < 30 && p.y > 140 && p.y < 450); if (i >= 0 && tray[i]){ drag = { i, x:p.x, y:p.y }; SFX.pop(); draw(); } };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = async () => { if (!drag) return; const { i, x:px, y:py } = drag; drag = null;
    if (Math.hypot(px - SAR.x, py - SAR.y) < 60){ if (i === 3){ SFX.bad(); toast("Pul en küçük sikke, bozulmaz.", "bad"); draw(); return; } const n = tray[i]; tray[i] = 0; tray[i + 1] += n * 10; SFX.good(); tone(520, .12, "triangle", .05); msg = `${n} ${DNM[i]} bozduruldu: ${n * 10} ${DNM[i + 1]} oldu.`; draw(); return; }
    if (px > 300){ const k = Math.floor(tray[i] / N); if (!k){ SFX.bad(); H.fail(); toast(`${tray[i]} ${DNM[i]} ${N} ${cfg.bagName || "torba"}ya birer bile yetmiyor. Sarrafa götür, bozdur!`, "bad", 3200); draw(); return; }
      bags.forEach(b => b[i] += k); tray[i] -= k * N; dealt = true; SFX.chalk(); msg = `Her ${cfg.bagUnit || "torbaya"} ${k} ${DNM[i]}: ${k * N} ${DNM[i]} dağıtıldı${tray[i] ? ", " + tray[i] + " arttı" : ""}.`; draw();
      if (dealt && tray[0] + tray[1] + tray[2] === 0 && tray[3] < N) await finish(); return; }
    draw(); };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { tray, bags, deal:i => { const k = Math.floor(tray[i] / N); return k; }, colX, SAR, bagPos }; }); }

/* ---------- 3. jar shelves: multiplication by splitting both factors ---------- */
function mulSheet(cfg){ return new Promise(res => {
  const U = puzzleBox("Kavanoz rafları", cfg.text); const { cv, ctx:x, info, row } = U; const A = cfg.a, B = cfg.b; let cx = [], cy = [], drag = null, filled = new Set(), stage = 0, total = 0;
  const R0 = { x:60, y:70, w:420, h:300 }; const H = hinter([[{ t:"Kolay parça: tek rakamlı bir sayı ya da sonu sıfırlı bir yuvarlak sayı. 136’yı 100, 30 ve 6 diye kesebilirsin." }]]);
  const easy = v => /^[1-9]0*$/.test(String(v));
  const segs = (cuts, L) => { const c = [0, ...cuts.slice().sort((a, b) => a - b), L]; return c.slice(1).map((v, i) => v - c[i]); };
  const lay = (vals, len) => { const raw = vals.map(v => Math.max(.12, v / vals.reduce((p, q) => p + q))); const s = raw.reduce((p, q) => p + q); return raw.map(r => r / s * len); };
  const geo = () => { const sx = segs(cx, A), sy = segs(cy, B); const wx = lay(sx, R0.w), wy = lay(sy, R0.h); const X = [R0.x], Y = [R0.y]; wx.forEach(w => X.push(X[X.length - 1] + w)); wy.forEach(h => Y.push(Y[Y.length - 1] + h)); return { sx, sy, X, Y }; };
  const draw = () => { paperFill(x, 720, 460); const { sx, sy, X, Y } = geo();
    for (let j = 0; j < sy.length; j++) for (let i = 0; i < sx.length; i++){ const k = i + "," + j, ez = easy(sx[i]) && easy(sy[j]); x.fillStyle = filled.has(k) ? "#e9c46a" : ez ? "#efe2c2" : "#e2d2b0"; x.fillRect(X[i], Y[j], X[i + 1] - X[i], Y[j + 1] - Y[j]); x.strokeStyle = "#7a4e2a"; x.lineWidth = 3; x.strokeRect(X[i], Y[j], X[i + 1] - X[i], Y[j + 1] - Y[j]);
      if (filled.has(k) && X[i + 1] - X[i] > 40 && Y[j + 1] - Y[j] > 26){ x.fillStyle = "#3a2412"; x.font = "800 15px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(nfmt(sx[i] * sy[j]), (X[i] + X[i + 1]) / 2, (Y[j] + Y[j + 1]) / 2 + 5); } }
    x.fillStyle = "#1f4e8c"; x.font = "800 18px 'Baloo 2', sans-serif"; x.textAlign = "center"; sx.forEach((v, i) => x.fillText(String(v), (X[i] + X[i + 1]) / 2, R0.y - 14)); x.fillStyle = "#b3261e"; sy.forEach((v, j) => { x.textAlign = "right"; x.fillText(String(v), R0.x - 10, (Y[j] + Y[j + 1]) / 2 + 6); });
    if (stage === 0){ x.fillStyle = "#7a4e2a"; x.beginPath(); x.moveTo(R0.x + R0.w + 16, R0.y - 30); x.lineTo(R0.x + R0.w + 36, R0.y - 40); x.lineTo(R0.x + R0.w + 36, R0.y - 20); x.fill(); x.font = "700 14px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText("üst kenardan ya da sol kenardan", 500, 120); x.fillText("çizgi çekerek kes;", 500, 140); x.fillText("kesiği yeniden tutup kaydırabilirsin", 500, 160); }
    x.textAlign = "left"; x.fillStyle = "#5a3418"; x.font = "800 19px 'Baloo 2', sans-serif"; x.fillText(`${A} sıra × ${B} raf`, 500, 80); if (stage === 1){ x.fillText("Ambara: " + nfmt(total), 500, 200); x.font = "700 15px 'Baloo 2', sans-serif"; x.fillText("Parçalara dokun, ambara say.", 500, 226); }
    if (drag && drag.v != null){ x.strokeStyle = "#b3261e"; x.lineWidth = 3; x.setLineDash([8, 6]); x.beginPath(); if (drag.ax === "x"){ x.moveTo(drag.px, R0.y); x.lineTo(drag.px, R0.y + R0.h); } else { x.moveTo(R0.x, drag.py); x.lineTo(R0.x + R0.w, drag.py); } x.stroke(); x.setLineDash([]); x.fillStyle = "#b3261e"; x.font = "800 18px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(drag.ax === "x" ? `${drag.v} | ${A - drag.v}` : `${drag.v} / ${B - drag.v}`, drag.ax === "x" ? drag.px : R0.x + R0.w / 2, drag.ax === "x" ? R0.y + R0.h + 26 : drag.py - 8); }
    info.textContent = ""; };
  const valAt = (ax, p) => { const L = ax === "x" ? A : B, t = ax === "x" ? (p.x - R0.x) / R0.w : (p.y - R0.y) / R0.h; let v = Math.round(t * L); const n10 = Math.round(v / 10) * 10; if (L > 40 && Math.abs(v - n10) <= 3) v = n10; const n100 = Math.round(v / 100) * 100; if (L > 150 && Math.abs(v - n100) <= 6) v = n100; return Math.max(1, Math.min(L - 1, v)); };
  cv.onpointerdown = async e => { const p = cvPos(cv, e);
    if (stage === 0){ const { X, Y } = geo(); if (p.y < R0.y && p.y > R0.y - 50 && p.x > R0.x && p.x < R0.x + R0.w){ drag = { ax:"x" }; const k = X.slice(1, -1).findIndex(q => Math.abs(q - p.x) < 12); if (k >= 0){ cx.sort((a, b) => a - b).splice(k, 1); draw(); } } else if (p.x < R0.x && p.x > R0.x - 50 && p.y > R0.y && p.y < R0.y + R0.h){ drag = { ax:"y" }; const k = Y.slice(1, -1).findIndex(q => Math.abs(q - p.y) < 12); if (k >= 0){ cy.sort((a, b) => a - b).splice(k, 1); draw(); } } return; }
    const { sx, sy, X, Y } = geo(); for (let j = 0; j < sy.length; j++) for (let i = 0; i < sx.length; i++){ const k = i + "," + j; if (!filled.has(k) && p.x > X[i] && p.x < X[i + 1] && p.y > Y[j] && p.y < Y[j + 1]){ filled.add(k); total += sx[i] * sy[j]; SFX.chalk(); draw();
      if (filled.size === sx.length * sy.length){ SFX.win(); await sleep(700); U.close(); res(total); } return; } } };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.v = valAt(drag.ax, p); drag.px = R0.x + drag.v / A * R0.w; drag.py = R0.y + drag.v / B * R0.h; draw(); };
  cv.onpointerup = async () => { if (!drag) return; const d = drag; drag = null; if (d.v == null){ draw(); return; }
    const cuts = d.ax === "x" ? cx : cy; const L = d.ax === "x" ? A : B; const cand = [...cuts, d.v]; const sg = segs(cand, L);
    if (cuts.includes(d.v)){ draw(); return; } if (sg.some(v => v <= 0)){ draw(); return; }
    cuts.push(d.v); SFX.pop(); const { sx, sy } = geo(); draw();
    if (sx.every(easy) && sy.every(easy)){ stage = 1; SFX.good(); draw(); await talk("selma", "Bütün parçalar kolay oldu! Şimdi her parçadaki kavanozları say, ambara yaz."); }
    else if (cuts.length > 6){ cx.length = 0; cy.length = 0; SFX.bad(); H.fail(); toast("Çok fazla kesik oldu. Baştan, daha az ama doğru yerlerden kes.", "bad", 3000); draw(); } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { R0, A, B, cuts:() => [cx.slice(), cy.slice()], reset:() => { cx.length = 0; cy.length = 0; draw(); }, cut:(ax, v) => { (ax === "x" ? cx : cy).push(v); const { sx, sy } = geo(); if (sx.every(easy) && sy.every(easy)) stage = 1; draw(); return stage; }, geo, fillAll:() => { const { sx, sy, X, Y } = geo(); return { sx, sy, X, Y }; } }; }); }

/* ---------- 4. the scale: dividend = divisor × quotient + remainder ---------- */
function scaleSheet(cfg){ return new Promise(res => {
  const U = puzzleBox("Makbuzun sırrı", cfg.text); const { cv, ctx:x, info, row } = U; const N = cfg.n, Q = cfg.q, Rm = cfg.r, T = N * Q + Rm; let onPan = 0, remOn = false, drag = null;
  const H = hinter([[{ t:"Torbaların hepsini ve artan pulları kefeye koymazsan terazi dengelenmez." }]]);
  const bagP = k => [470 + (k % 4) * 58, 150 + Math.floor(k / 4) * 70];
  const draw = () => { paperFill(x, 720, 460); const left = onPan * Q + (remOn ? Rm : 0), tilt = Math.max(-.22, Math.min(.22, (T - left) / T * .6));
    x.save(); x.translate(230, 140); x.fillStyle = "#7a4e2a"; x.fillRect(-6, 0, 12, 230); x.rotate(-tilt); x.fillRect(-170, -6, 340, 12); [[-150, 1], [150, -1]].forEach(([px]) => { x.strokeStyle = "#7a4e2a"; x.lineWidth = 2; x.beginPath(); x.moveTo(px, 0); x.lineTo(px - 50, 90); x.moveTo(px, 0); x.lineTo(px + 50, 90); x.stroke(); x.fillStyle = "#b8893a"; x.beginPath(); x.ellipse(px, 92, 62, 14, 0, 0, 7); x.fill(); });
    for (let k = 0; k < Math.min(onPan, 12); k++) bagD(x, -190 + (k % 4) * 26, 70 - Math.floor(k / 4) * 22, .55); if (remOn) for (let k = 0; k < Math.min(Rm, 8); k++) coinD(x, -110 + (k % 4) * 10, 82 - Math.floor(k / 4) * 6, 3, 9);
    bagD(x, 150, 62, 1.2, "#8a5a33"); x.fillStyle = "#fff8e6"; x.font = "800 16px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(nfmt(T), 150, 78); x.restore();
    for (let k = onPan; k < N; k++){ const [bx, by] = bagP(k); bagD(x, bx, by, .8); x.fillStyle = "#fff8e6"; x.font = "800 13px 'Baloo 2', sans-serif"; x.fillText(String(Q), bx, by + 10); }
    if (!remOn && Rm){ for (let k = 0; k < Math.min(Rm, 10); k++) coinD(x, 480 + k * 12, 420, 3, 10); x.fillStyle = "#3a2412"; x.font = "700 15px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText(`artan ${Rm} pul`, 480, 448); }
    x.fillStyle = "#5a3418"; x.font = "800 19px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText(`Kefede: ${onPan} torba × ${Q}${remOn ? " + " + Rm : ""}`, 40, 420); info.textContent = ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); for (let k = onPan; k < N; k++){ const [bx, by] = bagP(k); if (Math.hypot(p.x - bx, p.y - by) < 28){ drag = { k:"bag", x:p.x, y:p.y }; return; } } if (!remOn && Rm && p.y > 400 && p.x > 470 && p.x < 600) drag = { k:"rem", x:p.x, y:p.y }; };
  cv.onpointermove = e => { if (drag){ const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; } };
  cv.onpointerup = async () => { if (!drag) return; const d = drag; drag = null; if (d.x > 360){ draw(); return; } if (d.k === "bag") onPan++; else remOn = true; SFX.pop(); draw();
    if (onPan === N && (remOn || !Rm)){ SFX.win(); await sleep(900); U.close(); res(); } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { bagP, N }; }); }

/* ---------- 6. the boatman: how many containers? ---------- */
async function boatSheet(cfg){ for (let i = 0; i < cfg.length; i++){ if (cfg[i].before) await cfg[i].before(); await boatOne(cfg[i]); } }
function boatOne(sc){ return new Promise(async res => { const cfg = [sc];
  const U = puzzleBox("Kayıkçının sorusu", "İskeleye kayık yanaştır. Herkes gitmeli, ama boş kayık da gönderme!"); const { cv, ctx:x, info, row } = U; let si = 0, boats = 0, sent = false, onGo = null;
  const H = hinter(cfg.map(c => c.hints || [])); const S = () => cfg[si];
  const draw = () => { paperFill(x, 720, 460); const s = S(); x.fillStyle = "#8fb4d9"; x.fillRect(0, 250, 720, 210); x.fillStyle = "#a57a4f"; x.fillRect(0, 200, 260, 60);
    x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "left"; txtL(x, s.t, 30, 40, 660, 26);
    const left = sent ? Math.max(0, s.total - boats * s.cap) : s.total; const shown = Math.min(left, 24); for (let k = 0; k < shown; k++){ x.fillStyle = s.col || "#c25b3a"; x.beginPath(); x.arc(30 + (k % 12) * 18, 190 - Math.floor(k / 12) * 22, 7, 0, 7); x.fill(); }
    if (left){ x.fillStyle = "#3a2412"; x.font = "800 16px 'Baloo 2', sans-serif"; x.fillText(`${nfmt(left)} ${s.unit}`, 30, 150 - (shown > 12 ? 22 : 0)); }
    for (let k = 0; k < boats; k++){ const bx = 290 + (k % 10) * 42, by = 290 + Math.floor(k / 10) * 46; x.fillStyle = "#7a4e2a"; x.beginPath(); x.moveTo(bx - 18, by); x.lineTo(bx + 18, by); x.lineTo(bx + 12, by + 12); x.lineTo(bx - 12, by + 12); x.closePath(); x.fill();
      const load = sent ? Math.min(s.cap, Math.max(0, s.total - k * s.cap)) : 0; if (sent){ x.fillStyle = load ? (s.col || "#c25b3a") : "#fff"; x.fillRect(bx - 8, by - 10, 16, 10); } }
    x.fillStyle = "#5a3418"; x.font = "800 19px 'Baloo 2', sans-serif"; x.fillText(`${s.vessel}: ${boats}`, 290, 270); x.fillStyle = "#e9d7b0"; x.beginPath(); x.roundRect(560, 380, 130, 50, 10); x.fill(); x.strokeStyle = "#7a4e2a"; x.lineWidth = 3; x.stroke(); x.fillStyle = "#3a2412"; x.textAlign = "center"; x.fillText("Gönder", 625, 412);
    x.fillStyle = "#7a4e2a"; x.beginPath(); x.roundRect(560, 300, 130, 50, 10); x.fill(); x.fillStyle = "#fff"; x.fillText(`+ ${s.vessel}`, 625, 332); x.fillStyle = "#e9d7b0"; x.beginPath(); x.roundRect(560, 240, 130, 40, 10); x.fill(); x.fillStyle = "#3a2412"; x.font = "700 16px 'Baloo 2', sans-serif"; x.fillText("− geri al", 625, 266); info.textContent = ""; };
  cv.onpointerdown = async e => { const p = cvPos(cv, e); if (sent) return; if (p.x > 560 && p.x < 690 && p.y > 300 && p.y < 350){ boats++; SFX.pop(); draw(); } else if (p.x > 560 && p.x < 690 && p.y > 240 && p.y < 280){ boats = Math.max(0, boats - 1); draw(); }
    else if (p.x > 560 && p.x < 690 && p.y > 380 && p.y < 430 && boats){ const need = Math.ceil(S().total / S().cap); sent = true; draw(); await sleep(900);
      if (boats < need){ SFX.bad(); H.fail(); toast(S().few, "bad", 3800); await sleep(1400); sent = false; draw(); } else if (boats > need){ SFX.bad(); H.fail(); toast(S().many, "bad", 3400); await sleep(1400); sent = false; draw(); } else { SFX.good(); if (onGo) onGo(); } } };
  H.redraw = draw; row.append(H.btn); window.__pz = { add:n => { boats = n; draw(); }, go:() => cv.onpointerdown({ pzx:625, pzy:405 }), need:() => Math.ceil(S().total / S().cap) };
  for (si = 0; si < cfg.length; si++){ boats = 0; sent = false; draw(); await new Promise(r => onGo = r); onGo = null; await sleep(600); if (S().after) await S().after(); H.next(); }
  U.close(); res(); }); }

/* ---------- 7. hourglasses: converting a duration to the bigger unit ---------- */
function glassSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox("Kum saatleri", "Yığından kabı doldur: her dolu kap büyük birimden bir tane. Kabı dolduramayınca kalan küçük birimdir."); const { cv, ctx:x, info, row } = U; let si = 0, left = 0, full = 0, drag = false, onDone = null;
  const H = hinter(cfg.map(c => c.hints || [])); const S = () => cfg[si];
  const draw = () => { paperFill(x, 720, 460); const s = S(); x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "left"; txtL(x, s.t, 30, 40, 660, 26);
    const h = Math.max(6, Math.sqrt(left / s.total) * 150); x.fillStyle = s.col || "#e3c37a"; x.beginPath(); x.moveTo(60, 400); x.quadraticCurveTo(160, 400 - h * 2, 260, 400); x.closePath(); x.fill(); x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(`${left} ${s.small}`, 160, 430);
    for (let k = 0; k < full; k++){ const gx = 330 + (k % 8) * 44, gy = 200 + Math.floor(k / 8) * 80; x.fillStyle = s.col || "#e3c37a"; x.beginPath(); x.moveTo(gx - 14, gy); x.lineTo(gx + 14, gy); x.lineTo(gx, gy + 24); x.closePath(); x.fill(); x.beginPath(); x.moveTo(gx, gy + 24); x.lineTo(gx - 14, gy + 48); x.lineTo(gx + 14, gy + 48); x.closePath(); x.fill(); x.strokeStyle = "#7a4e2a"; x.lineWidth = 2; x.strokeRect(gx - 16, gy - 4, 32, 56); }
    x.fillStyle = "#5a3418"; x.font = "800 19px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText(`Dolu ${s.glass}: ${full}  (her biri ${s.per} ${s.small})`, 330, 170);
    const ex = drag ? drag.x : 620, ey = drag ? drag.y : 110; x.strokeStyle = "#7a4e2a"; x.lineWidth = 3; x.strokeRect(ex - 18, ey - 30, 36, 60); x.fillStyle = "#fff8e6"; x.fillRect(ex - 16, ey - 28, 32, 56); x.fillStyle = "#3a2412"; x.font = "700 14px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText("boş", ex, ey + 48); info.textContent = ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); if (Math.hypot(p.x - 620, p.y - 110) < 40) drag = { x:p.x, y:p.y }; };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = async () => { if (!drag) return; const d = drag; drag = false; if (d.x < 290 && d.y > 250){ if (left < S().per){ SFX.bad(); H.fail(); toast(`Yığında ${left} ${S().small} kaldı: bir kap dolmuyor. Kalan bu!`, "bad", 3000); draw(); if (onDone) onDone(); return; } left -= S().per; full++; SFX.pop(); tone(660, .08, "triangle", .04); } draw(); };
  H.redraw = draw; row.append(H.btn); window.__pz = { fill:() => { drag = { x:150, y:350 }; return cv.onpointerup(); }, st:() => [left, full] };
  for (si = 0; si < cfg.length; si++){ left = S().total; full = 0; draw(); await new Promise(r => onDone = r); onDone = null; await sleep(500); await talk(S().who || "bekir", S().done(full, left)); H.next(); }
  U.close(); res(); }); }

/* ---------- 8. ferry timetable: elapsed time on the same day ---------- */
function clockSheet5(cfg){ return new Promise(async res => {
  const U = puzzleBox("Vapur tarifesi", "Saatin yelkovanını tut ve vapur yanaşana kadar ileri çevir."); const { cv, ctx:x, info, row } = U; const C0 = { x:200, y:250 }, R = 150; let t = cfg.from, drag = false;
  const H = hinter([[{ t:"Yelkovanı saat yönünde çevir. Her tam turda bir saat geçer." }]]);
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#fbf3df"; x.beginPath(); x.arc(C0.x, C0.y, R, 0, 7); x.fill(); x.strokeStyle = "#5a3418"; x.lineWidth = 6; x.stroke();
    for (let k = 1; k <= 12; k++){ const a = rad(90 - k * 30); x.fillStyle = "#3a2412"; x.font = "800 22px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(String(k), C0.x + Math.cos(a) * (R - 26), C0.y - Math.sin(a) * (R - 26) + 8); }
    const el0 = t - cfg.from; if (el0 > 0){ x.fillStyle = "rgba(31,78,140,.18)"; x.beginPath(); x.moveTo(C0.x, C0.y); const a0 = rad(cfg.from % 60 * 6 - 90), a1 = rad(t % 60 * 6 - 90); if (el0 >= 60) x.arc(C0.x, C0.y, R - 8, 0, 7); else x.arc(C0.x, C0.y, R - 8, a0, a1); x.closePath(); x.fill(); }
    const hA = rad((t / 60 % 12) * 30 - 90), mA = rad(t % 60 * 6 - 90); x.strokeStyle = "#3a2412"; x.lineCap = "round"; x.lineWidth = 9; x.beginPath(); x.moveTo(C0.x, C0.y); x.lineTo(C0.x + Math.cos(hA) * 80, C0.y + Math.sin(hA) * 80); x.stroke(); x.lineWidth = 5; x.strokeStyle = "#b3261e"; x.beginPath(); x.moveTo(C0.x, C0.y); x.lineTo(C0.x + Math.cos(mA) * 125, C0.y + Math.sin(mA) * 125); x.stroke(); x.fillStyle = "#b3261e"; x.beginPath(); x.arc(C0.x + Math.cos(mA) * 125, C0.y + Math.sin(mA) * 125, 12, 0, 7); x.fill();
    const hh = Math.floor(t / 60), mm = t % 60, eh = Math.floor(el0 / 60), em = el0 % 60; x.textAlign = "left"; x.fillStyle = "#5a3418"; x.font = "800 22px 'Baloo 2', sans-serif"; x.fillText(`Kalkış: ${cfg.fromS}`, 420, 120); x.fillText(`Saat şimdi: ${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`, 420, 160);
    x.fillStyle = "#1f4e8c"; x.fillText(`Geçen: ${eh} saat ${em} dakika`, 420, 210); const pr = Math.min(1, el0 / (cfg.to - cfg.from)); x.fillStyle = "#8fb4d9"; x.fillRect(420, 280, 260, 30); x.fillStyle = "#7a4e2a"; x.beginPath(); x.moveTo(420 + pr * 240, 270); x.lineTo(450 + pr * 240, 270); x.lineTo(444 + pr * 240, 290); x.lineTo(426 + pr * 240, 290); x.fill(); x.fillStyle = "#3a2412"; x.font = "700 16px 'Baloo 2', sans-serif"; x.fillText(cfg.port, 600, 335); info.textContent = ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); const mA = rad(t % 60 * 6 - 90); if (Math.hypot(p.x - (C0.x + Math.cos(mA) * 125), p.y - (C0.y + Math.sin(mA) * 125)) < 34) drag = true; };
  let onArr = null;
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); let m = Math.round(((deg(Math.atan2(p.y - C0.y, p.x - C0.x)) + 90 + 360) % 360) / 6) % 60; const cur = t % 60; let d = m - cur; if (d < -30) d += 60; if (d > 30) d -= 60; t = Math.max(cfg.from, Math.min(cfg.to, t + d)); draw(); if (t === cfg.to && onArr){ drag = false; onArr(); } };
  cv.onpointerup = () => { drag = false; };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { set:v => { t = v; draw(); if (t === cfg.to && onArr) onArr(); } };
  await new Promise(r => onArr = r); onArr = null; SFX.bell(); await sleep(700); U.close(); res(); }); }
function subTimeSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox("Tarife defteri", "Bitiş saatinden başlangıç saatini çıkar. Dakikalar yetmezse bir saati 60 dakikaya boz."); const { cv, ctx:x, info, row } = U; let si = 0, E, S, drag = false, onDone = null, done = false;
  const H = hinter(cfg.map(() => [{ t:"Üstteki dakika alttakinden küçükse, saat sütunundan bir saati dakika sütununa sürükle: 1 saat = 60 dakika." }]));
  const draw = () => { paperFill(x, 720, 460); const c = cfg[si]; x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "left"; txtL(x, c.t, 30, 40, 660, 26);
    const cx = [300, 440]; x.font = "800 18px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillStyle = "#5a3418"; x.fillText("saat", cx[0], 140); x.fillText("dakika", cx[1], 140);
    x.font = "800 40px 'Baloo 2', sans-serif"; x.fillStyle = "#3a2412"; x.fillText(String(E[0]), cx[0], 200); x.fillText(String(E[1]), cx[1], 200); x.fillText(String(S[0]), cx[0], 260); x.fillText(String(S[1]), cx[1], 260); x.fillText("−", 220, 260);
    x.font = "700 16px 'Baloo 2', sans-serif"; x.fillStyle = "#7a5a3a"; x.textAlign = "right"; x.fillText("bitiş", 200, 195); x.fillText("başlangıç", 200, 255); x.strokeStyle = "#3a2412"; x.lineWidth = 4; x.beginPath(); x.moveTo(230, 280); x.lineTo(500, 280); x.stroke();
    if (done){ x.font = "800 40px 'Baloo 2', sans-serif"; x.fillStyle = "#2f8f4e"; x.textAlign = "center"; x.fillText(String(E[0] - S[0]), cx[0], 330); x.fillText(String(E[1] - S[1]), cx[1], 330); x.font = "800 20px 'Baloo 2', sans-serif"; x.fillText(`${E[0] - S[0]} saat ${E[1] - S[1]} dakika`, 370, 380); }
    if (E[1] < S[1] && !done){ x.fillStyle = "#b3261e"; x.font = "700 16px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(`${E[1]} dakikadan ${S[1]} dakika çıkmaz!`, 440, 120); }
    const tx = drag ? drag.x : cx[0] + 60, ty = drag ? drag.y : 186; x.fillStyle = "#e9c46a"; x.beginPath(); x.arc(tx, ty, 18, 0, 7); x.fill(); x.fillStyle = "#3a2412"; x.font = "800 13px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText("1 sa", tx, ty + 5); info.textContent = ""; };
  const check = async () => { if (E[1] >= S[1] && !done){ done = true; SFX.good(); draw(); await sleep(900); if (onDone) onDone(); } };
  cv.onpointerdown = e => { const p = cvPos(cv, e); if (Math.hypot(p.x - 360, p.y - 186) < 26) drag = { x:p.x, y:p.y }; };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = async () => { if (!drag) return; const d = drag; drag = false; if (Math.abs(d.x - 440) < 60 && d.y < 230){ if (E[1] >= S[1]){ SFX.bad(); toast("Dakikalar zaten yetiyor, bozmana gerek yok.", "bad"); draw(); return; } E[0]--; E[1] += 60; SFX.pop(); draw(); await check(); return; } draw(); };
  H.redraw = draw; row.append(H.btn); window.__pz = { borrow:() => { drag = { x:440, y:200 }; return cv.onpointerup(); } };
  for (si = 0; si < cfg.length; si++){ E = cfg[si].e.slice(); S = cfg[si].s.slice(); done = false; draw(); await sleep(300); if (E[1] >= S[1]){ await sleep(900); await check(); } else await new Promise(r => onDone = r); onDone = null; await sleep(400); if (cfg[si].after) await cfg[si].after(); H.next(); }
  U.close(); res(); }); }

/* ---------- 9. the night ferry: through midnight ---------- */
function nightSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox("Gece vapuru", "Zaman şeridinde işareti sürükle: önce gece yarısına kadar, sonra varışa kadar."); const { cv, ctx:x, info, row } = U; let si = 0, stage = 0, mk = 0, drag = false, onDone = null, pieces = [], merged = false;
  const H = hinter(cfg.map(() => [{ t:"Gece yarısı saat 24:00, yani yeni günün 00:00’ı. Süreyi orada ikiye böl." }]));
  const X0 = 40, X1 = 680, span = 12 * 60; const C = () => cfg[si]; const startM = () => C().s[0] * 60 + C().s[1], endM = () => 24 * 60 + C().e[0] * 60 + C().e[1]; const base = () => 18 * 60; const toX = m => X0 + (m - base()) / span * (X1 - X0);
  const hm = m => `${Math.floor(m / 60)} saat ${m % 60} dakika`;
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "left"; txtL(x, C().t, 30, 40, 660, 26);
    x.fillStyle = "#2a3550"; x.fillRect(X0, 170, X1 - X0, 50); for (let h = 18; h <= 30; h++){ const px = toX(h * 60); x.fillStyle = "#3a2412"; x.fillRect(px - 1, 162, 2, h % 3 ? 8 : 14); x.font = "800 15px 'Baloo 2', sans-serif"; x.textAlign = "center"; if (h % 2 === 0) x.fillText(String(h % 24).padStart(2, "0") + ":00", px, 150); }
    const mx = toX(24 * 60); x.fillStyle = "#e9c46a"; x.fillRect(mx - 2, 160, 4, 70); x.fillStyle = "#7a4e2a"; x.font = "800 15px 'Baloo 2', sans-serif"; x.fillText("gece yarısı", mx, 250);
    const sx = toX(startM()); x.fillStyle = "#b3261e"; x.beginPath(); x.arc(sx, 195, 9, 0, 7); x.fill(); const ex = toX(endM()); x.strokeStyle = "#2f8f4e"; x.lineWidth = 3; x.beginPath(); x.arc(ex, 195, 10, 0, 7); x.stroke();
    if (mk > startM()){ x.fillStyle = "rgba(233,196,106,.55)"; x.fillRect(sx, 176, toX(mk) - sx, 38); } x.fillStyle = "#fff"; x.beginPath(); x.moveTo(toX(mk) - 12, 230); x.lineTo(toX(mk) + 12, 230); x.lineTo(toX(mk), 214); x.fill();
    x.textAlign = "left"; x.font = "800 20px 'Baloo 2', sans-serif"; pieces.forEach((p, k) => { x.fillStyle = "#1f4e8c"; x.fillText(`${k ? "Gece yarısından sonra" : "Gece yarısına kadar"}: ${hm(p)}`, 60, 300 + k * 34); });
    if (pieces.length === 2){ const sh = Math.floor(pieces[0] / 60) + Math.floor(pieces[1] / 60), sm = pieces[0] % 60 + pieces[1] % 60; x.fillStyle = "#2f8f4e"; x.fillText(`Toplam: ${merged ? hm(sh * 60 + sm) : sh + " saat " + sm + " dakika"}`, 60, 380); if (sm >= 60 && !merged){ x.fillStyle = "#b3261e"; x.font = "700 16px 'Baloo 2', sans-serif"; x.fillText("60 dakika bir saat eder: dakika yazısına dokun, saate çevir.", 60, 410); } }
    info.textContent = ""; };
  const total = () => { const sh = Math.floor(pieces[0] / 60) + Math.floor(pieces[1] / 60), sm = pieces[0] % 60 + pieces[1] % 60; return [sh, sm]; };
  const fin = async () => { SFX.good(); draw(); await sleep(1000); if (onDone) onDone(); };
  cv.onpointerdown = async e => { const p = cvPos(cv, e); if (Math.abs(p.x - toX(mk)) < 26 && p.y > 160 && p.y < 245) drag = true;
    if (pieces.length === 2 && !merged && p.y > 355 && p.y < 395 && total()[1] >= 60){ merged = true; SFX.pop(); draw(); await fin(); } };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); let m = Math.round((base() + (p.x - X0) / (X1 - X0) * span) / 5) * 5; const lim = stage === 0 ? 24 * 60 : endM(); m = Math.max(startM(), Math.min(lim, m)); if (Math.abs(m - 24 * 60) <= 10 && stage === 0) m = 24 * 60; if (stage === 1 && Math.abs(m - endM()) <= 10) m = endM(); mk = m; draw(); };
  cv.onpointerup = async () => { if (!drag) return; drag = false; if (stage === 0 && mk === 24 * 60){ pieces.push(24 * 60 - startM()); stage = 1; SFX.chalk(); draw(); } else if (stage === 1 && mk === endM()){ pieces.push(endM() - 24 * 60); stage = 2; SFX.chalk(); draw(); if (total()[1] < 60){ merged = true; await fin(); } } else if (stage < 2){ SFX.bad(); toast(stage === 0 ? "İşareti tam gece yarısına götür." : "İşareti varış saatine kadar götür.", "bad"); } };
  H.redraw = draw; row.append(H.btn); window.__pz = { go:async m => { mk = m; drag = true; await cv.onpointerup(); }, merge:() => cv.onpointerdown({ pzx:120, pzy:378 }), mid:() => 24 * 60, end:endM };
  for (si = 0; si < cfg.length; si++){ stage = 0; pieces = []; merged = false; mk = startM(); draw(); await new Promise(r => onDone = r); onDone = null; if (C().after) await C().after(); H.next(); }
  U.close(); res(); }); }

/* ---------- 10. festival calendar: days between two dates ---------- */
const MON = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], MLEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function calSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox("Panayır takvimi", "İpi başlangıç gününden ileri doğru ay sonlarına bağla, en son bitiş gününe kadar uzat."); const { cv, ctx:x, info, row } = U; let si = 0, ties = [], onDone = null;
  const H = hinter(cfg.map(() => [{ t:"Önce başladığın ayın son gününe dokun. Sonra aradaki ayların sonlarına, en son bitiş gününe." }]));
  const C = () => cfg[si]; const months = () => { const a = []; for (let m = C().s[1]; m <= C().e[1]; m++) a.push(m); return a; };
  const cell = (k, d) => { const n = months().length, w = (660 - (n - 1) * 14) / n, ox = 30 + k * (w + 14), cw = w / 7; return [ox + ((d - 1) % 7) * cw, 150 + Math.floor((d - 1) / 7) * 42, cw, ox, w]; };
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "left"; txtL(x, C().t, 30, 40, 660, 26);
    months().forEach((m, k) => { const [, , cw, ox, w] = cell(k, 1); x.fillStyle = "#5a3418"; x.font = "800 18px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(MON[m], ox + w / 2, 138);
      for (let d = 1; d <= MLEN[m]; d++){ const [cx, cy] = cell(k, d); const isS = k === 0 && d === C().s[0], isE = k === months().length - 1 && d === C().e[0], tied = ties.some(t => t[0] === k && t[1] === d); x.fillStyle = isS ? "#f2b8a8" : isE ? "#bfe0b8" : tied ? "#e9c46a" : "#fbf3df"; x.fillRect(cx + 1, cy + 1, cw - 2, 40); x.fillStyle = "#3a2412"; x.font = "700 13px 'Baloo 2', sans-serif"; x.fillText(String(d), cx + cw / 2, cy + 26); } });
    let prev = [0, C().s[0]]; ties.forEach((t, i) => { const a = cell(prev[0], prev[1]), b = cell(t[0], t[1]); x.strokeStyle = "#b3261e"; x.lineWidth = 3; x.beginPath(); x.moveTo(a[0] + a[2] / 2, a[1] + 20); x.lineTo(b[0] + b[2] / 2, b[1] + 20); x.stroke(); prev = t; });
    x.textAlign = "left"; x.font = "800 18px 'Baloo 2', sans-serif"; x.fillStyle = "#1f4e8c"; let tot = 0; ties.forEach((t, i) => { const days = t[2]; tot += days; x.fillText(`${MON[months()[t[0]]]}: ${days} gün`, 40 + i * 170, 420); }); if (ties.length) { x.fillStyle = "#2f8f4e"; x.fillText(`Toplam: ${tot} gün`, 560, 450); } info.textContent = ""; };
  cv.onpointerdown = async e => { const p = cvPos(cv, e); const ms = months(); for (let k = 0; k < ms.length; k++) for (let d = 1; d <= MLEN[ms[k]]; d++){ const [cx, cy, cw] = cell(k, d); if (p.x > cx && p.x < cx + cw && p.y > cy && p.y < cy + 42){
      const n = ties.length, last = k === ms.length - 1; const wantK = n, wantD = wantK === ms.length - 1 ? C().e[0] : MLEN[ms[wantK]];
      if (k !== wantK || d !== wantD){ SFX.bad(); H.fail(); toast(k === wantK && !last ? `İpi ${MON[ms[k]]} ayının son gününe bağla.` : "Ay sırasını izle: önce bu ayın sonu.", "bad", 2800); return; }
      const days = n === 0 ? MLEN[ms[0]] - C().s[0] : last ? C().e[0] : MLEN[ms[k]]; ties.push([k, d, days]); SFX.chalk(); draw();
      if (last){ SFX.good(); await sleep(1000); if (onDone) onDone(); } return; } } };
  H.redraw = draw; row.append(H.btn); window.__pz = { tap:(k, d) => { const [cx, cy, cw] = cell(k, d); return cv.onpointerdown({ pzx:cx + cw / 2, pzy:cy + 20 }); }, months, len:m => MLEN[m] };
  for (si = 0; si < cfg.length; si++){ ties = []; draw(); await new Promise(r => onDone = r); onDone = null; if (C().after) await C().after(); H.next(); }
  U.close(); res(); }); }

/* ---------- 11. the inn's age: years, months, days ---------- */
function ageSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox("Hanın yaşı", "Kurbağa başlangıç tarihinden zıplıyor. Bitiş tarihini geçmeden önce yıl, sonra ay, sonra gün zıpla."); const { cv, ctx:x, info, row } = U; let si = 0, cur, cnt, onDone = null;
  const H = hinter(cfg.map(() => [{ t:"Bitişi geçmediği sürece önce yıl zıpla. Yıl geçerse ay, ay da geçerse gün zıpla." }]));
  const C = () => cfg[si]; const val = d => d[2] * 372 + d[1] * 31 + d[0];
  const addY = d => [d[0], d[1], d[2] + 1], addM = d => d[1] === 11 ? [d[0], 0, d[2] + 1] : [d[0], d[1] + 1, d[2]], addD = d => d[0] + 1 > MLEN[d[1]] ? (d[1] === 11 ? [1, 0, d[2] + 1] : [1, d[1] + 1, d[2]]) : [d[0] + 1, d[1], d[2]];
  const ds = d => `${d[0]} ${MON[d[1]]} ${d[2]}`; const BT = [["+1 yıl", 0], ["+1 ay", 1], ["+1 gün", 2]];
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "left"; txtL(x, C().t, 30, 40, 660, 26);
    const a = val(C().s), b = val(C().e), t = (val(cur) - a) / (b - a); x.fillStyle = "#8fb4d9"; x.fillRect(60, 190, 600, 16); x.fillStyle = "#b3261e"; x.beginPath(); x.arc(60, 198, 10, 0, 7); x.fill(); x.fillStyle = "#2f8f4e"; x.beginPath(); x.arc(660, 198, 10, 0, 7); x.fill();
    x.fillStyle = "#3a2412"; x.font = "700 15px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(ds(C().s), 80, 235); x.fillText(ds(C().e), 640, 235); const fx = 60 + t * 600; x.fillStyle = "#4f8f3a"; x.beginPath(); x.ellipse(fx, 175, 16, 12, 0, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(fx - 6, 168, 4, 0, 7); x.arc(fx + 6, 168, 4, 0, 7); x.fill();
    x.font = "800 22px 'Baloo 2', sans-serif"; x.fillStyle = "#5a3418"; x.fillText(`Kurbağa: ${ds(cur)}`, 360, 150); x.fillStyle = "#1f4e8c"; x.fillText(`${cnt[0]} yıl  ${cnt[1]} ay  ${cnt[2]} gün`, 360, 290);
    BT.forEach(([l], k) => { x.fillStyle = ["#7a4e2a", "#a5582a", "#c8921a"][k]; x.beginPath(); x.roundRect(130 + k * 170, 330, 140, 56, 12); x.fill(); x.fillStyle = "#fff"; x.font = "800 22px 'Baloo 2', sans-serif"; x.fillText(l, 200 + k * 170, 366); }); info.textContent = ""; };
  const hop = async k => { const nx = [addY, addM, addD][k](cur); if (val(nx) > val(C().e)){ SFX.bad(); H.fail(); toast(["Bir yıl daha zıplarsa bitişi geçer! Şimdi ay zıpla.", "Bir ay daha zıplarsa bitişi geçer! Şimdi gün zıpla.", "Bitişi geçer!"][k], "bad", 2800); return; }
    if (k > 0 && val(addY(cur)) <= val(C().e)){ SFX.bad(); H.fail(); toast("Daha tam bir yıl sığıyor. Önce yılları bitir!", "bad", 2800); return; }
    if (k > 1 && val(addM(cur)) <= val(C().e)){ SFX.bad(); H.fail(); toast("Daha tam bir ay sığıyor. Önce ayları bitir!", "bad", 2800); return; }
    cur = nx; cnt[k]++; SFX.pop(); draw(); if (val(cur) === val(C().e)){ SFX.good(); await sleep(900); if (onDone) onDone(); } };
  cv.onpointerdown = e => { const p = cvPos(cv, e); BT.forEach((_, k) => { if (p.x > 130 + k * 170 && p.x < 270 + k * 170 && p.y > 330 && p.y < 386) hop(k); }); };
  H.redraw = draw; row.append(H.btn); window.__pz = { hop, st:() => [cur, cnt, C().e], val, addY, addM };
  for (si = 0; si < cfg.length; si++){ cur = C().s.slice(); cnt = [0, 0, 0]; draw(); await new Promise(r => onDone = r); onDone = null; if (C().after) await C().after(); H.next(); }
  U.close(); res(); }); }

/* ---------- 12. olive oil stalls: unit price ---------- */
async function oilSheet(cfg){ const ST = cfg.stalls; let H = null, fails = 0;
  while (true){ const k = await new Promise(res => {
      const U = puzzleBox("Zeytinyağı tezgâhları", "Üç tezgâh aynı zeytinyağını farklı paketlerle satıyor. En hesaplısını bul ve oradan al."); const { cv, ctx:x, info, row } = U;
      H = hinter([[{ t:"Bir şişenin fiyatına bak: birim fiyatı en düşük olan tezgâh en hesaplısı." }]]); for (let i = 0; i < fails; i++) H.fail();
      const draw = () => { paperFill(x, 720, 460); ST.forEach((s, k) => { const ox = 40 + k * 225; x.fillStyle = ["#c25b3a", "#2f8f4e", "#1f4e8c"][k]; x.fillRect(ox, 60, 200, 40); x.fillStyle = "#fff"; x.font = "800 18px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(s.n, ox + 100, 87);
        x.fillStyle = "#efe2c2"; x.fillRect(ox, 100, 200, 220); for (let b = 0; b < s.q; b++){ const bx = ox + 30 + (b % 5) * 34, by = 140 + Math.floor(b / 5) * 70; x.fillStyle = "#c8b23a"; x.fillRect(bx - 9, by, 18, 46); x.fillStyle = "#3d5a2a"; x.fillRect(bx - 4, by - 12, 8, 12); }
        x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.fillText(`${s.q} şişe · ${s.p} sikke`, ox + 100, 300); if (s.unit != null){ x.fillStyle = "#1f4e8c"; x.fillText(`Bir şişe: ${s.unit} sikke`, ox + 100, 350); }
        x.fillStyle = "#e9d7b0"; x.beginPath(); x.roundRect(ox + 20, 380, 160, 46, 10); x.fill(); x.strokeStyle = "#7a4e2a"; x.lineWidth = 3; x.stroke(); x.fillStyle = "#3a2412"; x.font = "800 17px 'Baloo 2', sans-serif"; x.fillText(s.unit == null ? "Böl: bir şişe?" : "Buradan al", ox + 100, 409); }); info.textContent = ""; };
      let busy = false;
      cv.onpointerdown = async e => { if (busy) return; const p = cvPos(cv, e); for (let k = 0; k < 3; k++){ const ox = 40 + k * 225; if (p.x > ox + 20 && p.x < ox + 180 && p.y > 380 && p.y < 426){ const s = ST[k];
          if (s.unit == null){ busy = true; U.close(); res(k); return; }
          if (!ST.every(q => q.unit != null)){ SFX.bad(); toast("Önce bütün tezgâhlarda bir şişenin fiyatını bul.", "bad", 2600); return; }
          const min = Math.min(...ST.map(q => q.unit)); if (s.unit !== min){ SFX.bad(); H.fail(); fails++; toast(`Burada bir şişe ${s.unit} sikke; daha ucuzu var.`, "bad", 2800); return; }
          busy = true; SFX.win(); await sleep(600); U.close(); res(-1 - k); return; } } };
      H.redraw = draw; row.append(H.btn); draw(); window.__pz = { pick:k => cv.onpointerdown({ pzx:140 + k * 225, pzy:400 }), ST }; });
    if (k < 0) return -1 - k; const s = ST[k];
    const r = await divSheet({ title:s.n, text:`${s.p} sikkeyi ${s.q} şişeye eşit paylaştır: bir şişe kaç sikke?`, total:s.p, n:s.q, bagName:"şişe", bagUnit:"şişeye" }); s.unit = r.q;
    if (ST.every(q => q.unit != null)) await pageCard("Birim fiyat", "Bir ürünün bir birimlik miktarının fiyatı. Toplam fiyat miktara bölünerek bulunur."); } }

/* ---------- 13. the fake ledger ---------- */
function ledgerSheet(){ return lockSheet({ title:"Sahte defter", text:"Hırsızın defterindeki satırları bölme bağıntısıyla sına: bölen × bölüm + kalan, bölüneni vermeli.", locks:[
  { lines:["“1 250 sikke 15 kese: her kesede 83, artan 5.”", "Sına: 15 × 83 + 5 = ?"], tiles:[15, 83, 5, "×", "+", "÷", 1250], ans:1250, must:s => !s.includes(1250), hints:[{ t:"Bölen × bölüm + kalan: 15 × 83 + 5." }], after:async () => { await talk("bekir", "Tutuyor. Bu satır doğru." ); } },
  { lines:["“2 000 sikke 24 kese: her kesede 82, artan 32.”", "Sına: 24 × 82 + 32 = ?"], tiles:[24, 82, 32, "×", "+", "−", 2000], ans:2000, must:s => !s.includes(2000), hints:[{ t:"24 × 82 + 32 hesabını diz." }], after:async () => { await talk("algo", "Tutuyor ama… kalan 32, bölen 24! Kalan bölenden büyük olur mu hiç?"); await talk("bekir", "Olmaz! 32 pulla her keseye bir tane daha düşerdi. Kesede 83, artan 8 olmalıydı. Hırsız sekiz sikkeyi cebine atmış!"); } }] }); }

/* ---------- walk, run, boot ---------- */
const WALK5 = { start:[10, .2], npcs:[
  { id:"bekir", n:"mc/character-male-e", at:[7.6, -.95], face:.2, lines:[["bekir", "Ben Bekir, bu pazarın sarrafıyım. Bütün paralar elimden geçer; altın, gümüş, bakır, pul."], ["bekir", "Dün gece biri defterlerimi karıştırmış. Kâğıtlarda sayılar tutmuyor."]] },
  { id:"selma", n:"mc/character-female-b", at:[11.6, -1.25], face:-.4, lines:[["selma", "Ben Selma, pazarın kâhyası. Kim ne satar, ne zaman gelir, hepsi defterimde."], ["selma", "Vapurlar, panayır günleri, kavanoz rafları… Bugün işim başımdan aşkın. Yardım eder misin?"]] },
  { id:"cemil", n:"mc/character-male-f", at:[4.6, -1.4], face:.5, lines:[["cemil", "Ben Cemil, iskelenin kayıkçısı. Kara yelkenliyi ben de gördüm."], ["cemil", "Kayığıma binmek isteyen bir adam “bana tam kese lazım, kalan pullar sizin olsun” dedi. Garip adam."]] }],
  obj:"Büyük Pazar’da dolaş", book:["Büyük Pazar’da", ["Sarraf Bekir (hanın önünde)", "Kâhya Selma (doğu tezgâhları)", "Kayıkçı Cemil (batıda)"]],
  intro:[["yusuf", "Ben mallarımızı indireyim. Sen pazara dal, kulağını dört aç."], ["algo", "Kavun, peynir, balık… Burnum çıldırdı! Ama önce iş."]],
  outro:[["algo", "Karışan defterler, kayıkta tuhaf bir adam… Hırsız buradan da geçmiş!"], ["selma", "Önce pazarın işlerini yoluna koyalım. Bir şey kaçırdıysa, sayılar ele verir."]] };
async function arrival5(){ await seaScene(() => { const b = boatObj("pk/ship-medium", 8.5, "#2F7DD1", true); SEA.arr = b; b.position.copy(W(9, 15)); shot(Wv(6, 2.5, 8), Wv(9, 7, 4)); },
    async () => { const s = sail(SEA.arr, dockPath([{ x:9, y:15 }, { x:12, y:11 }, { x:12, y:6 }, { x:10, y:2 }]), 8); await talkAll([["narr", "Fener Limanı’ndan iki gün sonra Pazar Adası göründü. Daha iskeleye varmadan baharat kokusu burnumuza doldu."], ["yusuf", "Burada her şey alınır, satılır, sayılır. Hesabını bilmeyen pazardan eli boş döner."]]); await s; }, 500);
  if (SEA.arr) sScene.remove(SEA.arr); }
async function run5(){
  const start = window.__startAt || window.__resume || 0; ACTIVE = "table"; await fade(false, 300);
  const steps = [
    async () => { if (!start) await arrival5(); await talkAll([["bekir", "Hoş geldiniz! Liman ücretini alayım… Dur, önce şu işi bitireyim: tayfalara haftalık ödenecek."], ["bekir", "1 248 sikkeyi on iki tayfaya eşit paylaştıracağım. Sen dağıt, ben bozarım."]]); setObj("Sikkeleri tayfalara paylaştır");
      await divSheet({ text:"1 248 sikkeyi 12 keseye eşit dağıt. Her keseye birer düşmeyen sikkeyi sarrafa bozdur.", total:1248, n:12, bagName:"kese", bagUnit:"keseye", hints:[[{ t:"1 altın 12 keseye yetmez: sarrafa götür, 10 gümüş olsun. 12 gümüş her keseye birer düşer." }]] });
      await talk("bekir", "Her keseye 104 sikke. Hiç artmadı!");
      await divSheet({ text:"Şimdi kaptanların payı: 2 375 sikkeyi 15 keseye eşit dağıt.", total:2375, n:15, bagName:"kese", bagUnit:"keseye", hints:[[{ t:"2 altın 15 keseye yetmez: boz. 23 gümüşten her keseye 1 düşer, 8 artar; onları da boz." }]] });
      await talk("bekir", "Her keseye 158; masada 5 pul kaldı. Kalan pullar bölenden azsa, dağıtım bitti demektir."); },
    () => walkScene(WALK5),
    async () => { await talkAll([["selma", "Ambara yeni kavanozlar geldi: 136 sıra, her sırada 24 kavanoz. Sayarak bitmez; rafı akıllıca keselim."]]); setObj("Kavanozları say");
      const t1 = await mulSheet({ a:136, b:24, text:"Rafın üst ya da sol kenarından çizgi çekerek kes. Her parça kolay sayılır olunca parçalara dokun." }); await talk("selma", `${nfmt(t1)} kavanoz! Parçalar küçülünce hesap kolaylaştı.`);
      await talkAll([["selma", "Bir de baharat rafı var: 245 sıra, her sırada 132 küp. Bu sefer iki kenar da üç basamaklı."]]); const t2 = await mulSheet({ a:245, b:132, text:"İki kenarı da kolay parçalara kes, sonra her parçayı say." }); await talk("selma", `${nfmt(t2)} baharat küpü. En çok üç basamaklı iki sayıyı da böyle çarparız.`); },
    async () => { await talkAll([["bekir", "Sabahki paylaştırmayı makbuza yazacağım. Ama makbuz doğru mu? Teraziye koyalım."]]); setObj("Teraziyi dengele");
      await scaleSheet({ n:15, q:158, r:5, text:"15 keseyi ve artan 5 pulu sol kefeye koy. Sağdaki ilk kese 2 375 sikke." });
      await pageCard("Bölme bağıntısı", "Bölünen = bölen × bölüm + kalan. 2 375 = 15 × 158 + 5. Kalan her zaman bölenden küçüktür."); },
    async () => { await talkAll([["bekir", "Fareler eski makbuzları kemirmiş! Kilitli sandıklar ancak doğru hesapla açılıyor."]]); setObj("Makbuzları tamamla");
      await lockSheet({ title:"Yırtık makbuzlar", text:"Taşları sıraya dizip kilidi çevir. Kilit, kemirilen sayıyı bulan hesabı bekliyor.", locks:[
        { lines:["“? sikke 12 keseye bölündü.”", "“Her kesede 34 sikke var, 5 sikke arttı.”"], tiles:[12, 34, 5, "×", "+", "−", "÷"], ans:413, hints:[{ t:"Bölünen = bölen × bölüm + kalan." }] },
        { lines:["“437 sikke ? keseye bölündü.”", "“Her kesede 36 sikke var, 5 sikke arttı.”"], tiles:[437, 36, 5, "×", "+", "−", "÷", "(", ")"], ans:12, hints:[{ t:"Önce artanı çıkar: (437 − 5). Kalanı her kesedeki sayıya böl." }] },
        { lines:["“1 000 sikke 24 keseye bölündü.”", "“Her kesede ? sikke var, 16 sikke arttı.”"], tiles:[1000, 24, 16, "×", "+", "−", "÷", "(", ")"], ans:41, hints:[{ t:"(1 000 − 16) ÷ 24." }] },
        { lines:["“850 sikke 32 keseye bölündü.”", "“Her kesede 26 sikke var, ? sikke arttı.”"], tiles:[850, 32, 26, "×", "+", "−", "÷", "(", ")"], ans:18, hints:[{ t:"Dağıtılanı bul: 32 × 26. Sonra 850’den çıkar." }] }] });
      await talk("bekir", "Dördü de açıldı! Bağıntıyı bilen, kemirilmiş sayıyı da bulur."); },
    async () => { await talkAll([["cemil", "Panayır için karşı adaya yolcu taşıyacağım. Kayığım on iki kişilik. Kaç sefer yapmalıyım?"]]); setObj("Kayıkları ayarla");
      await boatSheet([
        { t:"230 yolcu var, her kayık 12 kişi alıyor. Cemil hesapladı: 230 ÷ 12 = 19, kalan 2.", total:230, cap:12, unit:"yolcu", vessel:"Kayık", few:"İki yolcu iskelede kaldı! Kalan varsa onlar için de bir kayık gerekir.", many:"Bir kayık bomboş gitti. Cemil boşuna kürek çekti!", hints:[{ t:"19 kayık dolu gider, kalan 2 kişi için bir kayık daha: 19 + 1." }], after:async () => { await pageCard("Kalan varsa bir kap daha", "Nesnelerin hepsi eş kaplara yerleştirilirken kalan varsa gereken en az kap sayısı bölümden bir fazladır."); } },
        { t:"1 000 balık 45’lik sepetlere konacak. 1 000 ÷ 45 = 22, kalan 10. Kaç sepet gerekir?", total:1000, cap:45, unit:"balık", vessel:"Sepet", col:"#7aa7c7", few:"On balık açıkta kaldı, güneşte bozulacak!", many:"Bir sepet boş kaldı.", hints:[{ t:"22 sepet dolar, 10 balık için bir sepet daha." }] },
        { t:"746 kavun 32’lik kasalara konacak. Bu sefer bölmeyi sen yap!", total:746, cap:32, unit:"kavun", vessel:"Kasa", col:"#b5c75a", few:"Bazı kavunlar yerde kaldı!", many:"Bir kasa boş gitti.", before:async () => { const r = await divSheet({ title:"Kavunlar", text:"746 kavunu 32 kasaya eşit dağıt: her kasaya kaç düşer, kaç artar?", total:746, n:32, bagName:"kasa", bagUnit:"kasaya" }); await talk("cemil", `Her kasaya ${r.q} kavun, ${r.r} kavun artıyor. Peki kaç kasa lazım?`); } }]); },
    async () => { await talkAll([["bekir", "Saatim bozuk, sadece dakika sayıyor! Kum saatleriyle süreleri saate, güne, haftaya çevirelim."]]); setObj("Süreleri çevir");
      await glassSheet([
        { t:"Pazar kurulumu 200 dakika sürdü. Her kum saati 60 dakika akıtır.", total:200, per:60, small:"dakika", glass:"kum saati", done:(f, l) => `${f} kum saati doldu, ${l} dakika arttı: 200 dakika = ${f} saat ${l} dakika.`, hints:[{ t:"Kum saati dolduramayana kadar doldur." }] },
        { t:"Gemi 150 saat yol aldı. Her güneş kabı 24 saat.", total:150, per:24, small:"saat", glass:"gün", col:"#f0c25a", done:(f, l) => `150 saat = ${f} gün ${l} saat. Bölüm büyük birimi, kalan küçük birimi gösterdi!` },
        { t:"Panayıra 100 gün var. Her takvim yaprağı 7 gün.", total:100, per:7, small:"gün", glass:"hafta", col:"#c9a9e0", done:(f, l) => `100 gün = ${f} hafta ${l} gün.`, who:"selma" }]);
      await pageCard("Süreyi büyük birime çevirme", "Bölme yapılırken bölüm büyük birimi, kalan küçük birimi gösterir. 200 ÷ 60 = 3, kalan 20: 3 saat 20 dakika."); },
    async () => { await talkAll([["selma", "Sabah vapuru 09:45’te kalktı. Zeytinlik’e varınca çan çalacak. Saati sen çevir."]]); setObj("Vapurun yolculuğu");
      await clockSheet5({ from:9 * 60 + 45, to:13 * 60 + 20, fromS:"09:45", port:"Zeytinlik" }); await talk("selma", "3 saat 35 dakika! Ama her seferde saat mi çevireceğiz?");
      await subTimeSheet([{ t:"Vapur 09:45’te kalktı, 13:20’de vardı.", e:[13, 20], s:[9, 45], after:async () => { await pageCard("Aynı gün geçen süre", "Aynı gün içinde geçen süre, bitiş saatinden başlangıç saati çıkarılarak bulunur."); } },
        { t:"Öğle vapuru 11:30’da kalkıp 16:10’da İncir Adacığı’na vardı.", e:[16, 10], s:[11, 30] }, { t:"Akşam teknesi 14:05’te kalkıp 18:50’de döndü.", e:[18, 50], s:[14, 5] }]); },
    async () => { await talkAll([["cemil", "Gece vapuru akşam kalkıyor, sabah varıyor. Saat tersine dönüyor gibi; nasıl hesaplarız?"]]); setObj("Gece vapuru");
      await nightSheet([{ t:"Gece vapuru 21:40’ta kalktı, ertesi sabah 05:15’te vardı.", s:[21, 40], e:[5, 15], after:async () => { await pageCard("Ertesi gün biten süre", "Bir gün başlayıp ertesi gün biten olayın süresi: gece yarısına kadar geçen süre + gece yarısından sonra geçen süre."); } },
        { t:"Balıkçılar 23:35’te açıldı, 04:50’de döndü.", s:[23, 35], e:[4, 50] }]); },
    async () => { await talkAll([["selma", "Büyük panayır 18 Mart’ta başlıyor, 7 Mayıs’ta bitiyor. Kaç gün sürüyor, bilmem lazım."]]); setObj("Panayır takvimi");
      await calSheet([{ t:"Panayır 18 Mart’tan 7 Mayıs’a kadar sürüyor. Kaç gün geçer?", s:[18, 2], e:[7, 4], after:async () => { await pageCard("İki tarih arası", "Farklı aylardaki iki tarih arasındaki gün sayısı, aralık ay sonlarında parçalanıp parçalardaki günler toplanarak bulunur."); } },
        { t:"Gemi 25 Haziran’da yola çıktı, 9 Eylül’de döndü. Kaç gün yolda kaldı?", s:[25, 5], e:[9, 8] }]); },
    async () => { await talkAll([["bekir", "Bu han benim dedemden kalma. Kapısında kuruluş tarihi yazıyor. Kaç yaşında, merak ettin mi?"]]); setObj("Hanın yaşı");
      await ageSheet([{ t:"Han 14 Mart 2019’da yeniden açıldı. Bugün 9 Haziran 2026.", s:[14, 2, 2019], e:[9, 5, 2026], after:async () => { await pageCard("Yıl, ay, gün", "İki tarih arasındaki süre: başlangıç tarihine, bitişi geçmeden sırayla tam yıllar, tam aylar ve kalan günler eklenerek bulunur."); } },
        { t:"Kayıkçı Cemil’in kayığı 20 Ekim 2023’te suya indi. Bugün 9 Haziran 2026.", s:[20, 9, 2023], e:[9, 5, 2026] }]); },
    async () => { await talkAll([["selma", "Gemimize zeytinyağı lazım. Üç tezgâh var, üçü de “en ucuz bende” diyor."]]); setObj("En hesaplı zeytinyağı");
      await oilSheet({ stalls:[{ n:"Ayşe Hanım", q:3, p:84 }, { n:"Hasan Usta", q:5, p:135 }, { n:"Nuri Efendi", q:4, p:104 }] });
      await pageCard("Hesaplı paket", "Aynı ürünün farklı paketlerinden birim fiyatı düşük olan, fiyat bakımından daha ekonomiktir.");
      await lockSheet({ title:"Nuri Efendi’nin kasası", text:"Kasanın kilitleri toplam fiyat, miktar ve birim fiyat arasındaki hesabı istiyor.", locks:[
        { lines:["Bir şişe 26 sikke. 7 şişe aldık.", "Toplam fiyat: ? sikke"], tiles:[26, 7, "×", "÷", "+"], ans:182, hints:[{ t:"Toplam fiyat = miktar × birim fiyat." }] },
        { lines:["Bir müşteri 312 sikke ödedi. Bir şişe 26 sikke.", "Kaç şişe aldı? ? şişe"], tiles:[312, 26, "×", "÷", "−"], ans:12, hints:[{ t:"Miktar = toplam fiyat ÷ birim fiyat." }] },
        { lines:["Peynir tezgâhı: 15 kalıp peynir 975 sikke.", "Bir kalıp: ? sikke"], tiles:[975, 15, "×", "÷", "+"], ans:65, hints:[{ t:"Birim fiyat = toplam fiyat ÷ miktar." }] }] }); },
    async () => { await talkAll([["narr", "Akşamüstü Bekir’in tezgâhının altında yabancı bir defter bulundu. Kapağında yine o iki harf: S. H."], ["bekir", "Bu hırsızın hesap defteri! Satırlardan biri sahte, eminim."]]); setObj("Sahte satırı bul"); await ledgerSheet();
      let th; await seaScene(() => { nightTarget = .5; th = boatObj("pk/ship-pirate-small", 7, "#1d1a2e", true); th.position.copy(W(12, 4)); th.rotation.y = .5; shot(Wv(9, -1, 7), Wv(12, 4, 1)); },
        async () => { await talk("cemil", "İşte kara yelkenli! Liman ağzından süzülüyor."); const s = sail(th, [{ x:12, y:4 }, { x:14, y:8 }, { x:16, y:13 }], 9); await talk("narr", "Rüzgâr kara yelkenliyi kuzeye taşıdı. Arkasında suyun üstünde beyaz bir iz bıraktı: tuz."); await s; }, 400);
      if (th) sScene.remove(th); nightTarget = 0; }
  ];
  for (let i = start; i < steps.length; i++){ $("#hintslot").innerHTML = "";
    if (i === start && window.__resumeSub){ RESUME_SUB = window.__resumeSub; window.__resumeSub = 0; } else SAVE.sub = 0;
    SAVE.step = i; TOTAL_STEPS = steps.length; if (!window.__startAt) saveGame(i > 0);
    TELE.start(i); await steps[i](); TELE.end(); }
  await finale5(); }
async function finale5(){ setObj("Pazar Adası tamam!");
  await talkAll([["bekir", "Tuz izi kuzeydeki Tuzla Adası’na gider. Orada tuz havuzları dikdörtgen dikdörtgen uzanır."], ["yusuf", "Tuzlacılar her havuzun çevresini de alanını da ezbere bilir. Hırsız orada bir şey arıyor olmalı."], ["narr", "Defterin son sayfasında bir not vardı: “Sayıları bölüştün, telsizci. Bakalım tuzu da ölçebilecek misin?”"]]);
  SAVE.step = TOTAL_STEPS; saveGame(false); try { const s1 = JSON.parse(localStorage.getItem("hs_save") || "{}"); s1.done = [...new Set([...(s1.done || []), 1, 2, 3, 5])]; localStorage.setItem("hs_save", JSON.stringify(s1)); localStorage.setItem("hs_cur", "6"); } catch(e){}
  MUSIC.play("title"); SFX.win(); const m = $("#modal"); m.innerHTML = ""; const box = el("div", { cls:"box" });
  box.append(el("h1", {}, (PLAYER.name ? PLAYER.name + ", " : "") + "Pazar Adası tamamlandı!"), el("h2", {}, "Artık pazarın bütün hesaplarını yapabiliyorsun."),
    el("ul", {}, el("li", {}, "Bölünen = bölen × bölüm + kalan; kalan bölenden küçüktür."), el("li", {}, "Kalan varsa gereken kap sayısı bölümden bir fazladır."), el("li", {}, "Süre: bitişten başlangıcı çıkar; gece yarısında ikiye böl."), el("li", {}, "Tarihler arası: ay sonlarında parçala; yıl, ay, gün sırayla ekle."), el("li", {}, "Birim fiyat = toplam fiyat ÷ miktar; düşük olan hesaplıdır.")),
    el("div", { cls:"row" }, el("button", { cls:"btn", type:"button", on:{ click:() => FE.report() } }, "Oyun raporu"), el("button", { cls:"btn go", type:"button", on:{ click:() => { location.href = "ada6.html"; } } }, "6. Ada: Tuzla Adası"), el("button", { cls:"btn", type:"button", on:{ click:() => { location.href = "ada1.html"; } } }, "Ana menü")));
  m.append(box); m.hidden = false; }
async function boot5(){
  FE.splash(); try { await Promise.race([Promise.all([document.fonts.load("700 40px Caveat"), document.fonts.load("800 20px 'Baloo 2'")]), sleep(3000)]); } catch(e){}
  await loadModels(f => FE.progress(f * .92)); drawBase(); redraw(); buildProps(); buildTools(); buildBook3D(); buildSea(); FE.progress(.96); renderAvatars(); setHero(PLAYER.h);
  if (PLAYER.name) PEOPLE.ben.n = PLAYER.name; try { localStorage.setItem("hs_cur", "5"); } catch(e){}
  document.querySelector("#chapter .c1").innerHTML = "<i></i>5. ADA<i></i>"; document.querySelector("#chapter .c2").textContent = "Pazar Adası"; document.querySelector("#chapter .c3").textContent = "Doğal sayılarla işlemler";
  $("#intro").hidden = true; document.body.classList.remove("inintro"); ACTIVE = "table"; onResize(); applySettings(); requestAnimationFrame(tick);
  book("", ["“Hesabını bilen pazardan eli boş dönmez.”"], -1, "Harezmi");
  const q = new URLSearchParams(location.search); const g = q.get("gorev"); if (g !== null){ window.__resume = +g; window.__resumeSub = 0; } else if (q.has("devam") && SAVE.step >= 0){ window.__resume = Math.min(SAVE.step, TASKS_5.length - 1); window.__resumeSub = SAVE.sub || 0; }
  if (window.__auto || window.__startAt){ $("#loading").hidden = true; $("#fade").style.opacity = 0; run(); return; }
  await FE.hideSplash(); $("#fade").style.opacity = 0; audio(); MUSIC.play("table"); await FE.chapter(); run(); }
