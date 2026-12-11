/* sheet helpers: draw an angle on a puzzle sheet canvas (y down) */
function sAngle(x, v, a0, m, L, o = {}){ const p = (a, r) => ({ x:v.x + Math.cos(rad(a)) * r, y:v.y - Math.sin(rad(a)) * r });
  x.save(); x.lineCap = "round"; x.strokeStyle = o.color || "#1f4e8c"; x.lineWidth = o.w || 5; const A = p(a0, L), B = p(a0 + m, L);
  x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(v.x, v.y); x.lineTo(B.x, B.y); x.stroke();
  if (o.fill){ x.fillStyle = o.fill; x.beginPath(); x.moveTo(v.x, v.y); x.arc(v.x, v.y, o.arcR || 34, -rad(a0), -rad(a0 + m), true); x.closePath(); x.fill(); }
  if (o.arc !== false){ x.lineWidth = 2.5; x.beginPath(); x.arc(v.x, v.y, o.arcR || 34, -rad(a0), -rad(a0 + m), true); x.stroke(); }
  if (o.sq){ const s = 16, u = p(a0, s), n = p(a0 + 90, s); x.lineWidth = 2.5; x.beginPath(); x.moveTo(u.x, u.y); x.lineTo(u.x + n.x - v.x, u.y + n.y - v.y); x.lineTo(n.x, n.y); x.stroke(); }
  x.fillStyle = "#3a2412"; x.beginPath(); x.arc(v.x, v.y, 5, 0, 7); x.fill(); x.restore(); return { A, B }; }
const tbox = (x, b, t, st) => { x.fillStyle = st === "ok" ? "#cfe8c0" : st === "bad" ? "#f3c9bd" : st === "sel" ? "#ffe6b8" : "#fff4dc"; x.strokeStyle = st === "ok" ? "#2f8f4e" : st === "bad" ? "#b5422e" : st === "sel" ? "#e08e2e" : "#c9a364"; x.lineWidth = 3;
  x.beginPath(); x.roundRect ? x.roundRect(b.x, b.y, b.w, b.h, 10) : x.rect(b.x, b.y, b.w, b.h); x.fill(); x.stroke(); x.fillStyle = "#3a2412"; x.font = `800 ${b.fs || 22}px 'Baloo 2', sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, b.x + b.w / 2, b.y + b.h / 2 + 1); x.textBaseline = "alphabetic"; };
const inBox = (p, b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;

/* ---------- wedge pieces: drag the right stone / chock into a gap (no number boxes) ---------- */
function wedgeSheet(cfg){ return new Promise(res => {
  const U = puzzleBox(cfg.title, cfg.text); const { cv, ctx:x, info, row } = U; const O = cfg.O, RW = cfg.R || 150;
  let scene = 0, drag = null, ghost = null; const S = () => cfg.scenes[scene];
  const H = hinter(cfg.scenes.map(s => s.hints || []));
  const sect = (a0, m, r, fill, stroke, lw = 3) => { x.beginPath(); x.moveTo(O.x, O.y); x.arc(O.x, O.y, r, -rad(a0), -rad(a0 + m), true); x.closePath(); if (fill){ x.fillStyle = fill; x.fill(); } if (stroke){ x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); } };
  const lbl = (a0, m, r, t, c = "#3a2412", f = 24) => { const mid = rad(a0 + m / 2); x.fillStyle = c; x.font = `800 ${f}px 'Baloo 2', sans-serif`; x.textAlign = "center"; x.fillText(t, O.x + Math.cos(mid) * r, O.y - Math.sin(mid) * r + 8); };
  const trayPos = i => ({ x:560, y:120 + i * 110 });
  const drawPiece = (cx, cy, m, r, col) => { x.save(); x.translate(cx, cy); x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r, -rad(90 - m / 2), -rad(90 + m / 2), true); x.closePath(); x.fillStyle = col; x.fill(); x.strokeStyle = "#5a3418"; x.lineWidth = 2.5; x.stroke();
    x.fillStyle = "#2a1a0e"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(m + "°", 0, -r * .55); x.restore(); };
  const draw = () => { paperFill(x, 720, 460); const sc = S(); if (sc.bg) sc.bg(x, O, sect, lbl);
    (sc.slots || []).forEach(sl => { if (sl.filled){ sect(sl.a0, sl.m, RW, sl.col || "rgba(233,196,106,.85)", "#5a3418"); lbl(sl.a0, sl.m, RW * .62, sl.m + "°"); }
      else if (sl.fixed){ sect(sl.a0, sl.m, RW, sl.col || "rgba(127,179,165,.85)", "#5a3418"); lbl(sl.a0, sl.m, RW * .62, sl.lab || (sl.m + "°")); }
      else { x.save(); x.setLineDash([8, 7]); sect(sl.a0, sl.m, RW, "rgba(90,60,30,.10)", "rgba(90,60,30,.7)", 2.5); x.restore(); lbl(sl.a0, sl.m, RW * .62, "?", "#7a4e2a", 30); } });
    if (ghost){ const sl = ghost.sl, m = ghost.m; sect(sl.a0, Math.min(m, sl.m), RW, "rgba(233,196,106,.75)", "#5a3418");
      if (m > sl.m) sect(sl.a0 + sl.m, m - sl.m, RW, "rgba(179,38,30,.55)", "#b3261e"); if (m < sl.m) sect(sl.a0 + m, sl.m - m, RW, "rgba(30,20,10,.45)", "#3a2412"); }
    if (sc.after) sc.after(x, O, sect, lbl);
    x.fillStyle = "#3a2412"; x.beginPath(); x.arc(O.x, O.y, 6, 0, 7); x.fill();
    x.fillStyle = "#6b5440"; x.font = "700 18px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(cfg.trayName || "Taşlar", 560, 70);
    sc.tray.forEach((m, i) => { const p = trayPos(i); if (!(drag && drag.i === i)) drawPiece(p.x, p.y + 40, m, 70, "#e9c46a"); });
    if (drag) drawPiece(drag.x, drag.y + 40, drag.m, 70, "rgba(233,196,106,.85)");
    info.textContent = sc.say || ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); S().tray.forEach((m, i) => { const q = trayPos(i); if (Math.abs(p.x - q.x) < 60 && p.y > q.y - 40 && p.y < q.y + 60){ drag = { i, m, x:p.x, y:p.y - 40 }; SFX.pop(); } }); draw(); };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y - 40; draw(); };
  cv.onpointerup = async e => { if (!drag) return; const d = drag; drag = null; const p = cvPos(cv, e); const sc = S(); const sl = (sc.slots || []).find(s => !s.fixed && !s.filled);
    if (!sl || Math.hypot(p.x - O.x, p.y - O.y) > RW + 40){ draw(); return; }
    const ang = norm360(deg(Math.atan2(-(p.y - O.y), p.x - O.x))); const onFilled = (sc.slots || []).find(s => (s.fixed || s.filled) && norm360(ang - s.a0) < s.m);
    if (onFilled){ SFX.bad(); H.fail(); toast(cfg.overlap || "Taşlar üst üste binemez! Yeni taş, yanındakiyle yalnızca bir kenarı paylaşmalı.", "bad", 3200); draw(); return; }
    if (d.m === sl.m){ sl.filled = true; ghost = null; SFX.good(); draw(); if (sc.onFit) await sc.onFit(sl); if ((sc.slots || []).every(s => s.fixed || s.filled)){ await sleep(500); H.next(); scene++; if (scene >= cfg.scenes.length){ SFX.win(); await sleep(600); U.close(); res(); return; } if (S().intro) await S().intro(); draw(); } return; }
    ghost = { sl, m:d.m }; SFX.bad(); H.fail(); draw(); toast(d.m > sl.m ? (cfg.tooBig || "Bu taş büyük geldi, kenarından taştı!") : (cfg.tooSmall || "Bu taş küçük kaldı, arada boşluk var."), "bad", 2600); await sleep(1300 / (window.__speed || 1)); ghost = null; draw(); };
  H.redraw = draw; row.append(H.btn); (async () => { if (S().intro) await S().intro(); draw(); })(); window.__pz = { fit:m => { const sl = (S().slots || []).find(s => !s.fixed && !s.filled); const a = rad(sl.a0 + sl.m / 2); return { m, x:O.x + Math.cos(a) * RW * .5, y:O.y - Math.sin(a) * RW * .5, tray:S().tray.indexOf(m), tp:trayPos(S().tray.indexOf(m)) }; } }; }); }


/* ---------- shared: number format, text wrap, formula lock ---------- */
const nfmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const txtL = (x, t, px, py, w, lh = 26) => { let line = "", yy = py; for (const wd of t.split(" ")){ if (x.measureText(line + wd).width > w){ x.fillText(line, px, yy); yy += lh; line = ""; } line += wd + " "; } x.fillText(line, px, yy); return yy; };

/* ---------- formula lock: arrange number and operation tiles ---------- */
function evalTiles(ts){ const s = ts.map(t => t === "×" ? "*" : t === "÷" ? "/" : t === "−" ? "-" : String(t).replace(/\s/g, "")).join(" "); if (!/^[\d\s+\-*/()]+$/.test(s)) return null; try { const v = Function("return (" + s + ")")(); return Number.isFinite(v) ? v : null; } catch(e){ return null; } }
function lockSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox(cfg.title, cfg.text); const { cv, ctx:x, info, row } = U; let li = 0, strip = [], drag = null, flash = "", ok = false;
  const H = hinter(cfg.locks.map(l => l.hints || []));
  const L = () => cfg.locks[li]; const tileW = t => Math.max(46, String(t).length * 13 + 22);
  const trayPos = () => { let px = 40, py = 330; return L().tiles.map(t => { const w = tileW(t); if (px + w > 690){ px = 40; py += 56; } const r = [px, py, w]; px += w + 12; return r; }); };
  const stripPos = () => { let px = 60; return strip.map(t => { const w = tileW(t); const r = [px, 236, w]; px += w + 8; return r; }); };
  const tileD = (t, px, py, w, hl) => { x.fillStyle = hl ? "#ffe9a8" : /[+−×÷()]/.test(String(t)) && String(t).length === 1 ? "#d9e6f2" : "#f7ecd2"; x.strokeStyle = "#7a5a3a"; x.lineWidth = 2.5; x.beginPath(); x.roundRect(px, py, w, 44, 8); x.fill(); x.stroke(); x.fillStyle = "#3a2412"; x.font = "800 22px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(nfmt(t), px + w / 2, py + 30); };
  const draw = () => { paperFill(x, 720, 460); const l = L(); x.fillStyle = "#fbf3df"; x.fillRect(30, 20, 660, 190); x.strokeStyle = "#c9b48a"; x.lineWidth = 2; x.strokeRect(30, 20, 660, 190);
    x.fillStyle = "#3a2412"; x.font = "700 21px 'Baloo 2', sans-serif"; x.textAlign = "left"; let yy = 54; for (const ln of l.lines){ const parts = ln.split("?"); let px = 52; parts.forEach((pt, k) => { x.fillStyle = "#3a2412"; x.fillText(pt, px, yy); px += x.measureText(pt).width; if (k < parts.length - 1){ x.fillStyle = ok ? "#2f8f4e" : "#3a2412"; if (ok){ x.font = "800 22px 'Baloo 2', sans-serif"; x.fillText(nfmt(l.ans), px + 4, yy); px += x.measureText(nfmt(l.ans)).width + 10; x.font = "700 21px 'Baloo 2', sans-serif"; } else { x.fillStyle = "#5a4636"; x.beginPath(); x.ellipse(px + 30, yy - 7, 30, 15, 0, 0, 7); x.fill(); px += 64; } } }); yy += 34; }
    x.fillStyle = "#7a5a3a"; x.fillRect(40, 226, 560, 64); x.fillStyle = "#e8d9b8"; x.fillRect(44, 230, 552, 56);
    stripPos().forEach(([px, py, w], k) => tileD(strip[k], px, py, w)); if (!strip.length){ x.fillStyle = "rgba(90,52,24,.55)"; x.font = "700 18px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText("Kilidin hesabını buraya diz", 60, 264); }
    x.fillStyle = ok ? "#2f8f4e" : "#b8893a"; x.beginPath(); x.arc(645, 258, 34, 0, 7); x.fill(); x.fillStyle = "#fff"; x.font = "800 15px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(ok ? "AÇIK" : "ÇEVİR", 645, 264);
    trayPos().forEach(([px, py, w], k) => { if (!(drag && drag.k === k)) tileD(L().tiles[k], px, py, w); }); if (drag) tileD(L().tiles[drag.k], drag.x - 24, drag.y - 22, tileW(L().tiles[drag.k]), true);
    if (flash){ x.fillStyle = "#b3261e"; x.font = "800 18px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText(flash, 52, 312); } info.textContent = ""; };
  let onOk = null;
  cv.onpointerdown = async e => { const p = cvPos(cv, e); if (ok) return;
    const tk = trayPos().findIndex(([px, py, w]) => p.x > px && p.x < px + w && p.y > py && p.y < py + 44); if (tk >= 0){ drag = { k:tk, x:p.x, y:p.y }; SFX.pop(); return; }
    const sk = stripPos().findIndex(([px, py, w]) => p.x > px && p.x < px + w && p.y > py && p.y < py + 44); if (sk >= 0){ strip.splice(sk, 1); flash = ""; SFX.pop(); draw(); return; }
    if (Math.hypot(p.x - 645, p.y - 258) < 38){ const v = evalTiles(strip); if (v === null){ SFX.bad(); H.fail(); flash = "Bu dizilişle hesap yapılamıyor."; draw(); return; }
      if (Math.abs(v - L().ans) > 1e-9 || (L().must && !L().must(strip))){ SFX.bad(); H.fail(); flash = Number.isInteger(v) ? `Bu hesap ${nfmt(v)} veriyor; kilit açılmadı.` : "Bu hesap tam çıkmıyor; kilit açılmadı."; draw(); return; }
      ok = true; flash = ""; SFX.good(); tone(330, .25, "square", .05); draw(); if (onOk) onOk(); } };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = () => { if (!drag) return; const d = drag; drag = null; if (d.y > 210 && d.y < 300){ strip.push(L().tiles[d.k]); flash = ""; SFX.chalk(); } draw(); };
  H.redraw = draw; row.append(H.btn); window.__pz = { strip, lock:() => L(), set:a => { strip.length = 0; strip.push(...a); draw(); }, turn:() => cv.onpointerdown({ pzx:645, pzy:258 }) };
  for (li = 0; li < cfg.locks.length; li++){ ok = false; strip.length = 0; flash = ""; draw(); await new Promise(r => onOk = r); onOk = null; await sleep(700); if (L().after) await L().after(); H.next(); }
  U.close(); res(); }); }


function bagD(x, cx, cy, s = 1, col = "#a07448"){ x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = col; x.beginPath(); x.moveTo(-22, 22); x.quadraticCurveTo(-30, -6, -10, -14); x.lineTo(10, -14); x.quadraticCurveTo(30, -6, 22, 22); x.closePath(); x.fill(); x.fillStyle = "#6b4a2b"; x.fillRect(-12, -20, 24, 7); x.restore(); }
