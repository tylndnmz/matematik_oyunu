/* ===================================================================================
   ISLAND 4 · FENER LİMANI (DOĞAL SAYILAR) — story and tasks
   =================================================================================== */
PEOPLE.nazli = { n:"Nazlı Usta", rl:"Fener Limanı’nın ustası", av:"⚓", pitch:1.05, rate:1.04 };
PEOPLE.riza = { n:"Rıza Dede", rl:"Emekli telsizci", av:"📻", pitch:.72, rate:.92 };
PEOPLE.hasan = { n:"Boyacı Hasan", rl:"Tabela boyacısı", av:"🖌️", pitch:.9, rate:1.05 };
PEOPLE.saadet = { n:"Saadet Hanım", rl:"Martı Yuvası pansiyonu", av:"🏠", pitch:1.1, rate:.98 };
PEOPLE.ferit = { n:"Ferit Usta", rl:"Tersanenin sahibi", av:"🛠️", pitch:.8, rate:.95 };
PEOPLE.leyla = { n:"Telsizci Leyla", rl:"Limanın kayıp telsizcisi", av:"🎧", pitch:1.15, rate:1.02 };
PEOPLE.kaptan = { n:"Kaptan", rl:"telsizden", av:"🧑‍✈️", pitch:.85, rate:1 };

/* ---------- Turkish number words ---------- */
const TB = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"], TO = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"], BOL = ["birler", "binler", "milyonlar", "milyarlar"], BNAME = ["", "bin", "milyon", "milyar"];
const trW3 = n => { const y = Math.floor(n / 100), o = Math.floor(n / 10) % 10, b = n % 10; return [y ? (y === 1 ? "yüz" : TB[y] + " yüz") : "", TO[o], TB[b]].filter(Boolean).join(" "); };
function trWords(n){ if (n === 0) return "sıfır"; const parts = []; let i = 0; while (n > 0){ const g = n % 1000; if (g) parts.unshift([i === 1 && g === 1 ? "" : trW3(g), BNAME[i]].filter(Boolean).join(" ")); n = Math.floor(n / 1000); i++; } return parts.join(" "); }

/* ---------- the harbor board: dial wheels grouped by bölük ---------- */
function boardSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox(cfg.title || "Telsiz tahtası", cfg.text || "Telsizden gelen sayıyı tahtaya yaz: çarkların üstüne dokun artır, altına dokun azalt. Sonra kolu çek."); const { cv, ctx:x, info, row } = U;
  let C = cfg.cols || 6, D = Array(15).fill(0), mi = 0, paint = 0, labelOk = true, onSend = null, flash = "", ok = false; const H = hinter(cfg.msgs.map(m => m.hints || []));
  const M = () => cfg.msgs[mi]; const cw = () => Math.min(46, 560 / (C + (C / 3 - 1) * .4)), gap = () => cw() * .4;
  const colX = k => { const tot = C * cw() + (Math.ceil(C / 3) - 1) * gap(); const x0 = 360 - tot / 2; const fromRight = C - 1 - k; const g = Math.floor(fromRight / 3); return x0 + k * cw() + (Math.ceil(C / 3) - 1 - g) * gap(); };
  const val = () => { let v = 0; for (let k = 0; k < C; k++) v = v * 10 + D[k]; return v; };
  const draw = () => { paperFill(x, 720, 460); const m = M(); x.fillStyle = "#2a3550"; x.beginPath(); x.roundRect(30, 22, 660, 92, 14); x.fill(); x.fillStyle = "#e9e3d0"; x.font = "800 15px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText("📻 " + (m.from || "Telsiz"), 48, 46); x.font = "700 19px 'Baloo 2', sans-serif"; txtL(x, "“" + m.say + "”", 48, 72, 620, 24);
    x.fillStyle = "#5a3d24"; x.fillRect(colX(0) - 12, 140, colX(C - 1) + cw() + 12 - colX(0) + 12, 200);
    for (let k = 0; k < C; k++){ const px = colX(k), w = cw() - 6; const isNew = paint && k < paint; x.fillStyle = isNew ? "#f3e7c4" : "#fbf3df"; x.fillRect(px, 170, w, 120); x.fillStyle = "#3a2412"; x.font = `800 ${Math.round(w * .9)}px 'Baloo 2', sans-serif`; x.textAlign = "center"; x.fillText(String(D[k]), px + w / 2, 252); x.fillStyle = "rgba(90,52,24,.35)"; x.beginPath(); x.moveTo(px + w / 2, 176); x.lineTo(px + w / 2 - 8, 188); x.lineTo(px + w / 2 + 8, 188); x.fill(); x.beginPath(); x.moveTo(px + w / 2, 284); x.lineTo(px + w / 2 - 8, 272); x.lineTo(px + w / 2 + 8, 272); x.fill();
      const fromRight = C - 1 - k; x.fillStyle = "#e9d7b0"; x.font = "800 13px 'Baloo 2', sans-serif"; x.fillText(["B", "O", "Y"][fromRight % 3], px + w / 2, 162); }
    for (let g = 0; g < Math.ceil(C / 3); g++){ const k1 = C - 1 - g * 3, k0 = Math.max(0, k1 - 2); const cx = (colX(k0) + colX(k1) + cw() - 6) / 2; const unnamed = paint && g === Math.ceil(C / 3) - 1 && !labelOk; x.fillStyle = unnamed ? "#b3261e" : "#fbf3df"; x.font = "800 15px 'Baloo 2', sans-serif"; x.fillText(unnamed ? "?" : BOL[g], cx, 320); }
    if (cfg.paintTo && C < cfg.paintTo){ x.fillStyle = "#c25b3a"; x.beginPath(); x.roundRect(30, 190, 60, 80, 10); x.fill(); x.fillStyle = "#fff"; x.font = "800 14px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText("+ kutu", 60, 236); }
    if (paint && !labelOk){ (cfg.labels || []).forEach((l, i) => { x.fillStyle = "#e9d7b0"; x.beginPath(); x.roundRect(120 + i * 170, 360, 150, 40, 10); x.fill(); x.strokeStyle = "#7a4e2a"; x.lineWidth = 2; x.stroke(); x.fillStyle = "#3a2412"; x.font = "800 17px 'Baloo 2', sans-serif"; x.fillText(l, 195 + i * 170, 386); }); }
    x.fillStyle = ok ? "#2f8f4e" : "#b8893a"; x.beginPath(); x.arc(650, 400, 34, 0, 7); x.fill(); x.fillStyle = "#fff"; x.font = "800 15px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText("GÖNDER", 650, 405);
    if (flash){ x.fillStyle = "#b3261e"; x.font = "800 16px 'Baloo 2', sans-serif"; x.textAlign = "left"; txtL(x, flash, 40, 430, 560, 20); } info.textContent = ""; };
  cv.onpointerdown = async e => { const p = cvPos(cv, e); if (ok) return;
    if (cfg.paintTo && C < cfg.paintTo && p.x > 30 && p.x < 90 && p.y > 190 && p.y < 270){ D = [0, ...D]; C++; paint++; labelOk = false; SFX.pop(); flash = ""; draw(); return; }
    if (paint && !labelOk && p.y > 360 && p.y < 400){ const i = Math.floor((p.x - 120) / 170); const l = (cfg.labels || [])[i]; if (!l) return; if (paint % 3 !== 0){ SFX.bad(); H.fail(); flash = "Yeni sütunda kaç kutu olmalı? Ötekilerde kaçar kutu var, bir say."; draw(); return; }
      if (l !== BOL[Math.ceil(C / 3) - 1]){ SFX.bad(); H.fail(); flash = "Bu ad olmaz. Her üç kutuda bir yeni bölük başlar: bin, sonra…?"; draw(); return; } labelOk = true; SFX.good(); flash = ""; draw(); if (cfg.onPainted) await cfg.onPainted(); return; }
    for (let k = 0; k < C; k++){ const px = colX(k), w = cw() - 6; if (p.x > px && p.x < px + w && p.y > 165 && p.y < 295){ D[k] = (D[k] + (p.y < 230 ? 1 : 9)) % 10; tone(700 + k * 20, .04, "triangle", .03); flash = ""; draw(); return; } }
    if (Math.hypot(p.x - 650, p.y - 400) < 38){ if (paint && !labelOk){ SFX.bad(); flash = "Önce yeni bölüğe ad ver."; draw(); return; } const v = val(), want = M().n;
      if (want > Math.pow(10, C) - 1){ SFX.bad(); H.fail(); flash = "Bu sayı tahtaya sığmıyor!"; draw(); return; }
      if (v !== want){ SFX.bad(); H.fail(); flash = M().wrong ? M().wrong(v) : "Kaptan: “Tabelada öyle yazmıyor gibi. Bir daha baksana.”"; draw(); return; }
      ok = true; SFX.good(); tone(880, .15, "sine", .05); draw(); if (onSend) onSend(); } };
  H.redraw = draw; row.append(H.btn); window.__pz = { set:n => { const s = String(n).padStart(C, "0").slice(-C); for (let k = 0; k < C; k++) D[k] = +s[k]; draw(); }, send:() => cv.onpointerdown({ pzx:650, pzy:400 }), addCol:() => cv.onpointerdown({ pzx:60, pzy:230 }), label:i => cv.onpointerdown({ pzx:195 + i * 170, pzy:380 }), C:() => C, colX, cw };
  for (mi = 0; mi < cfg.msgs.length; mi++){ ok = false; flash = ""; if (!cfg.keep) D = Array(15).fill(0); if (M().pre != null){ const ps = String(M().pre).padStart(C, "0"); for (let k = 0; k < C; k++) D[k] = +ps[k]; } draw(); if (M().before) await M().before(); draw(); await new Promise(r => onSend = r); onSend = null; await sleep(600); if (M().after) await M().after(); H.next(); }
  U.close(); res(); }); }

/* ---------- ships to docks: comparing large numbers ---------- */
function dockSheet(cfg){ return new Promise(res => {
  const U = puzzleBox(cfg.title || "Rıhtımlar", cfg.text); const { cv, ctx:x, info, row } = U; const SH = cfg.ships.map(s => ({ ...s, dock:-1 })); let drag = null;
  const H = hinter([cfg.hints || [{ t:"Yük, rıhtımın tabelasındaki sayıdan büyük olmamalı. Önce basamak sayısına bak; eşitse en soldaki bölükten karşılaştır." }]]);
  const dockY = k => 120 + k * (300 / cfg.docks.length), shipHome = k => [70 + (k % 2) * 160, 120 + Math.floor(k / 2) * 90];
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#8fb4d9"; x.fillRect(380, 90, 320, 340);
    cfg.docks.forEach((d, k) => { const y = dockY(k); x.fillStyle = "#a57a4f"; x.fillRect(560, y, 140, 52); x.fillStyle = "#fbf3df"; x.fillRect(566, y + 6, 128, 40); x.fillStyle = "#3a2412"; x.font = "800 15px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(d.n, 630, y + 22); x.font = "800 14px 'Baloo 2', sans-serif"; x.fillText(nfmt(d.cap), 630, y + 40); });
    SH.forEach((s, k) => { if (drag && drag.k === k) return; const [px, py] = s.dock >= 0 ? [480, dockY(s.dock) + 26] : shipHome(k); shipD(s, px, py); });
    if (drag) shipD(SH[drag.k], drag.x, drag.y); x.fillStyle = "#5a3418"; x.font = "800 16px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText(cfg.unit ? "Yük: " + cfg.unit : "", 40, 440); info.textContent = ""; };
  const shipD = (s, px, py) => { x.fillStyle = s.col || "#7a4e2a"; x.beginPath(); x.moveTo(px - 60, py); x.lineTo(px + 60, py); x.lineTo(px + 48, py + 22); x.lineTo(px - 48, py + 22); x.closePath(); x.fill(); x.fillStyle = "#fbf3df"; x.fillRect(px - 54, py - 30, 108, 28); x.fillStyle = "#3a2412"; x.font = "800 14px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(nfmt(s.load), px, py - 11); x.font = "700 12px 'Baloo 2', sans-serif"; x.fillText(s.n, px, py + 16); };
  cv.onpointerdown = e => { const p = cvPos(cv, e); SH.forEach((s, k) => { const [px, py] = s.dock >= 0 ? [480, dockY(s.dock) + 26] : shipHome(k); if (Math.abs(p.x - px) < 60 && Math.abs(p.y - py + 8) < 30) drag = { k, x:p.x, y:p.y }; }); };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); drag.x = p.x; drag.y = p.y; draw(); };
  cv.onpointerup = async () => { if (!drag) return; const { k, x:px, y:py } = drag; drag = null; const s = SH[k]; if (px < 380){ s.dock = -1; draw(); return; }
    const d = cfg.docks.findIndex((_, j) => Math.abs(py - dockY(j) - 26) < 40); if (d < 0){ draw(); return; }
    if (SH.some(q => q !== s && q.dock === d)){ SFX.bad(); toast("Bu rıhtım dolu! Dolu rıhtıma gemi sokmak yok.", "bad", 2600); draw(); return; }
    if (s.load > cfg.docks[d].cap){ SFX.bad(); H.fail(); toast(`${s.n}: “Yükümüz ${nfmt(s.load)}, tabelada ${nfmt(cfg.docks[d].cap)} yazıyor. Sığmayız!”`, "bad", 3400); draw(); return; }
    if (cfg.exact && cfg.exact(s, cfg.docks[d], SH) === false){ SFX.bad(); H.fail(); toast(cfg.exactMsg || "Bu rıhtım bu gemi için boşa gider.", "bad", 3000); draw(); return; }
    s.dock = d; SFX.pop(); draw(); if (SH.every(q => q.dock >= 0)){ SFX.win(); await sleep(800); U.close(); res(); } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { dock:(k, d) => { drag = { k, x:480, y:dockY(d) + 26 }; return cv.onpointerup(); }, SH }; }); }

/* ---------- reading a number: arranging word tiles ---------- */
function readSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox(cfg.title || "Tabelayı oku", cfg.text || "Kaptanlara tabelayı okuyacaksın. Kelime taşlarını doğru sırayla diz, sonra mikrofona bas."); const { cv, ctx:x, info, row } = U; let ni = 0, strip = [], tiles = [], flash = "", ok = false, onOk = null;
  const H = hinter(cfg.nums.map(() => [{ t:"Soldaki bölükten başla: önce bölükteki sayıyı oku, sonra bölüğün adını söyle. Bomboş bölüğün adı okunmaz." }]));
  const N = () => cfg.nums[ni]; const tW = t => Math.max(44, t.length * 11 + 20);
  const lay = (arr, y0) => { let px = 40, py = y0; return arr.map(t => { const w = tW(t); if (px + w > 690){ px = 40; py += 50; } const r = [px, py, w]; px += w + 8; return r; }); };
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#fbf3df"; x.fillRect(150, 30, 420, 70); x.strokeStyle = "#7a4e2a"; x.lineWidth = 4; x.strokeRect(150, 30, 420, 70); x.fillStyle = "#3a2412"; x.font = "800 40px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(nfmt(N()), 360, 80);
    x.fillStyle = "#e8d9b8"; x.fillRect(30, 120, 600, 110); lay(strip, 130).forEach(([px, py, w], k) => tile(strip[k], px, py, w)); if (!strip.length){ x.fillStyle = "rgba(90,52,24,.55)"; x.font = "700 17px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText("Okunuşu buraya diz", 44, 180); }
    lay(tiles, 270).forEach(([px, py, w], k) => tile(tiles[k], px, py, w)); x.fillStyle = ok ? "#2f8f4e" : "#b8893a"; x.beginPath(); x.arc(670, 175, 32, 0, 7); x.fill(); x.fillStyle = "#fff"; x.font = "800 17px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText("OKU", 670, 181);
    if (flash){ x.fillStyle = "#b3261e"; x.font = "800 16px 'Baloo 2', sans-serif"; x.textAlign = "left"; txtL(x, flash, 40, 440, 600, 20); } info.textContent = ""; };
  const tile = (t, px, py, w) => { x.fillStyle = BNAME.includes(t) && t ? "#d9e6f2" : "#f7ecd2"; x.strokeStyle = "#7a5a3a"; x.lineWidth = 2; x.beginPath(); x.roundRect(px, py, w, 40, 8); x.fill(); x.stroke(); x.fillStyle = "#3a2412"; x.font = "800 18px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(t, px + w / 2, py + 27); };
  cv.onpointerdown = async e => { const p = cvPos(cv, e); if (ok) return; const L1 = lay(tiles, 270), L2 = lay(strip, 130);
    const a = L1.findIndex(([px, py, w]) => p.x > px && p.x < px + w && p.y > py && p.y < py + 40); if (a >= 0){ strip.push(tiles.splice(a, 1)[0]); SFX.pop(); flash = ""; draw(); return; }
    const b = L2.findIndex(([px, py, w]) => p.x > px && p.x < px + w && p.y > py && p.y < py + 40); if (b >= 0){ tiles.push(strip.splice(b, 1)[0]); flash = ""; draw(); return; }
    if (Math.hypot(p.x - 670, p.y - 175) < 36){ const said = strip.join(" "); if (said === trWords(N())){ ok = true; SFX.good(); draw(); if (onOk) onOk(); return; } SFX.bad(); H.fail(); flash = strip.length ? `Kaptan: “${said}” mi? Tabelada öyle yazmıyor.` : "Önce kelimeleri diz."; draw(); } };
  H.redraw = draw; row.append(H.btn); window.__pz = { say:arr => { strip = arr.slice(); draw(); return cv.onpointerdown({ pzx:670, pzy:175 }); }, words:n => trWords(n).split(" ") };
  for (ni = 0; ni < cfg.nums.length; ni++){ ok = false; strip = []; flash = ""; tiles = [...trWords(N()).split(" "), ...(cfg.extra ? cfg.extra[ni] : ["sıfır", "bin"])].sort(() => R() - .5); draw(); await new Promise(r => onOk = r); onOk = null; await sleep(500); if (cfg.after) await cfg.after(ni); H.next(); }
  U.close(); res(); }); }

/* ---------- canned cargo: place value with crates ---------- */
function crateSheet(cfg){ return new Promise(async res => {
  const U = puzzleBox("Konserve gemisi", "Ambar listesindeki sayıyı sandıklarla yükle: her sandık türünden kaç tane gerekir?"); const { cv, ctx:x, info, row } = U; const VAL = [1000000, 100000, 10000, 1000, 100, 10, 1], NM = ["milyonluk", "yüz binlik", "on binlik", "binlik", "yüzlük", "onluk", "birlik"]; let ni = 0, cnt, ok = false, onOk = null;
  const H = hinter(cfg.nums.map(() => [{ t:"Sayının her basamağındaki rakam, o sandıktan kaç tane gerektiğini söyler." }])); const N = () => cfg.nums[ni];
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#fbf3df"; x.fillRect(180, 26, 360, 56); x.strokeStyle = "#7a4e2a"; x.lineWidth = 3; x.strokeRect(180, 26, 360, 56); x.fillStyle = "#3a2412"; x.font = "800 30px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(nfmt(N()) + " kutu", 360, 66);
    VAL.forEach((v, i) => { const px = 50 + i * 92; x.fillStyle = "#3a2412"; x.font = "800 13px 'Baloo 2', sans-serif"; x.fillText(NM[i], px + 35, 120); const h = 18; for (let k = 0; k < cnt[i]; k++){ x.fillStyle = ["#7a3f2a", "#9a5a2a", "#b5752e", "#c8923a", "#d9ac5a", "#e5c27a", "#efd79e"][i]; x.fillRect(px + 8, 330 - (k + 1) * h, 54, h - 3); }
      x.fillStyle = "#e9d7b0"; x.beginPath(); x.roundRect(px + 4, 350, 30, 34, 6); x.fill(); x.beginPath(); x.roundRect(px + 38, 350, 30, 34, 6); x.fill(); x.fillStyle = "#3a2412"; x.font = "800 20px 'Baloo 2', sans-serif"; x.fillText("+", px + 19, 374); x.fillText("−", px + 53, 374); x.font = "800 18px 'Baloo 2', sans-serif"; x.fillText(String(cnt[i]), px + 35, 408); });
    const s = cnt.reduce((a, c, i) => a + c * VAL[i], 0); x.fillStyle = s === N() ? "#2f8f4e" : "#5a3418"; x.font = "800 18px 'Baloo 2', sans-serif"; x.fillText(`Ambarda: ${nfmt(s)} kutu`, 360, 445); info.textContent = ""; };
  cv.onpointerdown = async e => { const p = cvPos(cv, e); if (ok) return; VAL.forEach((v, i) => { const px = 50 + i * 92; if (p.y > 350 && p.y < 384){ if (p.x > px + 4 && p.x < px + 34) cnt[i] = Math.min(9, cnt[i] + 1); else if (p.x > px + 38 && p.x < px + 68) cnt[i] = Math.max(0, cnt[i] - 1); else return; SFX.pop(); draw(); if (cnt.reduce((a, c, j) => a + c * VAL[j], 0) === N()){ ok = true; SFX.good(); if (onOk) onOk(); } } }); };
  H.redraw = draw; row.append(H.btn); window.__pz = { fill:n => { cnt = String(n).padStart(7, "0").split("").map(Number); draw(); if (cnt.reduce((a, c, j) => a + c * VAL[j], 0) === N()){ ok = true; if (onOk) onOk(); } } };
  for (ni = 0; ni < cfg.nums.length; ni++){ cnt = Array(7).fill(0); ok = false; draw(); await new Promise(r => onOk = r); onOk = null; await sleep(600); if (cfg.after) await cfg.after(ni, N()); H.next(); }
  U.close(); res(); }); }

/* ---------- the shipyard: choosing within budget ---------- */
function yardSheet(cfg){ return new Promise(res => {
  const U = puzzleBox("Ferit’in tersanesi", cfg.text); const { cv, ctx:x, info, row } = U; const H = hinter([[{ t:"Kasandaki parayı geçmeyen fiyatlar arasından en büyüğünü seç. Basamak sayısına, sonra soldaki bölüğe bak." }]]);
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#5a3418"; x.font = "800 22px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(`Kasan: ${nfmt(cfg.cash)} akçe`, 360, 50);
    cfg.ships.forEach((s, k) => { const ox = 30 + k * 170; x.fillStyle = "#efe2c2"; x.fillRect(ox, 80, 150, 290); x.fillStyle = s.col; x.beginPath(); x.moveTo(ox + 20, 200); x.lineTo(ox + 130, 200); x.lineTo(ox + 115, 230); x.lineTo(ox + 35, 230); x.fill(); x.fillStyle = "#fbf3df"; x.beginPath(); x.moveTo(ox + 75, 110); x.lineTo(ox + 75, 195); x.lineTo(ox + 120, 190); x.fill();
      x.fillStyle = "#3a2412"; x.font = "800 17px 'Baloo 2', sans-serif"; x.fillText(s.n, ox + 75, 270); x.font = "800 16px 'Baloo 2', sans-serif"; x.fillText(nfmt(s.p) + " akçe", ox + 75, 300); x.font = "700 13px 'Baloo 2', sans-serif"; x.fillText(s.d, ox + 75, 325);
      x.fillStyle = "#e9d7b0"; x.beginPath(); x.roundRect(ox + 25, 390, 100, 40, 8); x.fill(); x.fillStyle = "#3a2412"; x.font = "800 16px 'Baloo 2', sans-serif"; x.fillText("Bunu al", ox + 75, 416); }); info.textContent = ""; };
  cv.onpointerdown = async e => { const p = cvPos(cv, e); const k = cfg.ships.findIndex((_, j) => p.x > 55 + j * 170 && p.x < 155 + j * 170 && p.y > 390 && p.y < 430); if (k < 0) return; const s = cfg.ships[k];
    if (s.p > cfg.cash){ SFX.bad(); H.fail(); toast(`Ferit: “${nfmt(s.p)} akçe! Kasanda ${nfmt(cfg.cash)} var evladım, yetmez.”`, "bad", 3200); return; }
    const best = Math.max(...cfg.ships.filter(q => q.p <= cfg.cash).map(q => q.p)); if (s.p !== best){ SFX.bad(); H.fail(); toast("Ferit: “Bu tekne uzun yola dayanmaz. Paran daha iyisine yetiyor!”", "bad", 3000); return; }
    SFX.win(); await sleep(700); U.close(); res(k); };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { buy:k => cv.onpointerdown({ pzx:75 + k * 170, pzy:410 }) }; }); }

/* ---------- walk, run, boot ---------- */
const WALK4 = { start:[10, .2], npcs:[
  { id:"nazli", n:"mc/character-female-e", at:[9.4, -.8], face:-.3, lines:[["nazli", "Ben Nazlı, bu limanın ustasıyım. Gemiler telsizle çağırır, biz de tabelalara bakıp rıhtım gösteririz."], ["nazli", "Telsizcimiz Leyla dün gece kayboldu. Sen geldin ya, şimdi telsizci sensin!"]] },
  { id:"riza", n:"mc/character-male-c", at:[7.2, -1.1], face:.3, lines:[["riza", "Ben Rıza. Kırk yıl bu telsizin başında oturdum. Gözüm kartal, kulağım kaplumbağa."], ["riza", "Son günlerde telsizde tuhaf cızırtılar var. Sanki biri sayıları kemiriyor."]] },
  { id:"hasan", n:"mc/character-male-g", at:[4.8, -1.3], face:.5, lines:[["hasan", "Ben Hasan, limanın tabelalarını ben boyarım. Her rıhtımın kapasitesi tabelada yazar."], ["hasan", "Ama tahtada yer az. Koca bir gemi gelirse ne yaparız, bilmem."]] }],
  obj:"Fener Limanı’nda dolaş", book:["Fener Limanı’nda", ["Nazlı Usta (iskelede)", "Rıza Dede (telsiz kulesinin önünde)", "Boyacı Hasan (batıda)"]],
  intro:[["yusuf", "Ben tekneyi bağlarım. Sen limana bir bak; burada her şey sayıyla döner."], ["algo", "Telsiz cızırtısı! Bayılırım. Cızzz… Ben de telsiz olabilirim."]],
  outro:[["algo", "Kayıp telsizci, kemirilen sayılar… Bu işte hırsızın parmağı var!"], ["nazli", "Önce gemileri yanaştıralım. Telsizin başına geç bakalım."]] };
async function arrival4(){ await seaScene(() => { const b = boatObj("pk/ship-medium", 8.5, "#2F7DD1", true); SEA.arr = b; b.position.copy(W(9, 15)); shot(Wv(6, 2.5, 8), Wv(9, 7, 4)); },
    async () => { const s = sail(SEA.arr, dockPath([{ x:9, y:15 }, { x:11.5, y:9 }, { x:11, y:5 }, { x:10, y:2 }]), 8); await talkAll([["narr", "Kule Adası’ndan sonra rüzgâr bizi Fener Limanı’na taşıdı. Limanın girişinde eski bir fener, sönük gözleriyle denizi seyrediyordu."], ["yusuf", "Fener Limanı! Burası sayıların limanıdır. Gemiler yüklerini telsizden söyler, telsizci de rakamlarla yazar."]]); await s; }, 500);
  if (SEA.arr) sScene.remove(SEA.arr); }
async function run4(){
  const start = window.__startAt || window.__resume || 0; ACTIVE = "table"; await fade(false, 300);
  const steps = [
    async () => { if (!start) await arrival4(); await talkAll([["nazli", "Hey, sen! Evet sen, omzunda papağan olan! Telsizden anlar mısın?"], ["algo", "Anlar! Yani… anlamaya çok meraklıdır."], ["nazli", "O da olur. Telsizcimiz kayboldu, gemiler açıkta bekliyor. Kaptanın söylediği sayıyı tahtaya yaz, ben de rıhtımı ayarlayayım."]]); setObj("Telsizdeki sayıları yaz");
      await boardSheet({ cols:6, msgs:[
        { from:"Hamsi Reis", say:"Fener Limanı, burası Hamsi Reis. Yükümüz doksan sekiz bin yedi yüz altmış hamsi.", n:98760, hints:[{ t:"“Bin” kelimesinden öncesi binler bölüğüne, sonrası birler bölüğüne yazılır." }] },
        { from:"Yeşil Kaplumbağa", say:"Burası Yeşil Kaplumbağa. Üç yüz dört bin elli iki kasa portakal getiriyoruz.", n:304052 },
        { from:"Deniz Yıldızı", say:"Deniz Yıldızı’ndan selam. Yük: yüz bin dokuz kasa midye.", n:100009, after:async () => { await talk("riza", "Aferin! Boş basamaklara sıfır koymayı unutmadın. Sıfır, yer tutar."); } }] }); },
    () => walkScene(WALK4),
    async () => { await talkAll([["nazli", "Bugün hamsi günü! Balıkçılar ağzına kadar dolu geliyor. Her gemiyi, yükü sığan bir rıhtıma yanaştır."]]); setObj("Gemileri yanaştır");
      await dockSheet({ text:"Gemileri rıhtımlara sürükle. Yük, tabeladaki kapasiteyi geçmemeli; her rıhtıma bir gemi.", unit:"hamsi", docks:[{ n:"A rıhtımı", cap:100000 }, { n:"B rıhtımı", cap:85000 }, { n:"C rıhtımı", cap:120500 }, { n:"D rıhtımı", cap:99999 }],
        ships:[{ n:"Hamsi Reis", load:98760, col:"#2f7dd1" }, { n:"Altın Balık", load:120400, col:"#c8921a" }, { n:"Martı Kuşu", load:99999, col:"#7a4e2a" }, { n:"Gümüş Balina", load:84990, col:"#8f979f" }] });
      await talk("nazli", "Hepsi yerleşti! Rakam sayısı çok olan sayı büyüktür; eşitse en soldan karşılaştırırsın."); },
    async () => { await talkAll([["riza", "Telsiz cızırdıyor… Bu sefer koca bir gemi geliyor!"], ["hasan", "Eyvah eyvah! Tahtada yer kalmadı. Bu limana hiç bu kadar büyük gemi gelmemişti. Yeni bir sütun boyamamız lazım. Kaç kutulu olsun, üstüne ne yazalım? Fırça sende!"]]); setObj("Tahtaya yeni bölük boya");
      await boardSheet({ cols:6, paintTo:9, labels:["on binler", "milyonlar", "yüz binler"], keep:true, onPainted:async () => { await talk("hasan", "Oldu bu iş! Üç kutu, tıpkı ötekiler gibi. Her üç kutuda bir yeni bölük: birler, binler, milyonlar."); },
        msgs:[{ from:"Kuzey Yıldızı", say:"Burası Kuzey Yıldızı. Yükümüz iki milyon üç yüz kırk bin altı yüz on beş kutu sardalya.", n:2340615, hints:[{ t:"Turuncu “+ kutu”ya basarak tahtanın soluna sütun boya. Ötekilerde kaçar kutu var?" }] },
          { from:"Kuzey Yıldızı", say:"Bir de tuz: on dört milyon yüz bin dört yüz kilo.", n:14100400 },
          { from:"Kuzey Yıldızı", say:"Ve zeytin: yedi yüz sekiz milyon altmış bin üç tane.", n:708060003, after:async () => { await pageCard("Bölükler", "Sayılar sağdan sola üçer basamaklı bölüklere ayrılır: birler, binler, milyonlar, milyarlar. Her bölük kendi içinde yüzler, onlar, birler diye okunur."); } }] }); },
    async () => { await talkAll([["nazli", "Konserve gemisi geldi! Ambar listesine göre sandıkları yükle: milyonluk, yüz binlik, on binlik… Her sandıktan kaç tane?"]]); setObj("Konserve ambarı");
      await crateSheet({ nums:[3241123, 5060708, 9000450], after:async (i, n) => { const ds = String(n).split("").map(Number); const parts = ds.map((d, k) => d ? `${d} × ${nfmt(Math.pow(10, ds.length - 1 - k))}` : null).filter(Boolean); await talk("nazli", nfmt(n) + " = " + parts.join(" + ")); if (i === 0) await pageCard("Basamak değeri", "Bir rakamın bulunduğu basamağa göre aldığı değer. 3 241 123 sayısında 3 milyonlar basamağındadır, değeri 3 000 000’dur."); } }); },
    async () => { await talkAll([["riza", "Dur bir dakika! O koca gemi bu kadar az yük taşır mı hiç? Biri telsize karışıyor, sayılardan sıfırları siliyor!"], ["riza", "Bir sayı tuhaf gelirse çekinme: tekrar sor, tahtaya doğrusunu yaz."]]); setObj("Kayıp sıfırları bul");
      await boardSheet({ cols:9, msgs:[
        { from:"Gümüş Balina (cızırtılı) · tahtaya düşen: 385", say:"…üç milyon… seksen beş… varil su.", pre:385, n:3000085, hints:[{ t:"“Milyon” dediyse milyonlar bölüğünde 3 var. “Bin” demediyse binler bölüğü bomboş: üç sıfır." }],
          wrong:v => v === 385 ? "Rıza: “Üç yüz seksen beş varil mi? Koca balina gemisi! Milyon dedi, bölükleri doldur.”" : "Kaptan: “Tabelada öyle yazmıyor gibi.”", after:async () => { await talk("riza", "Üç milyon seksen beş! Okurken binler bölüğünün adı hiç geçmedi, çünkü bölük bomboştu."); } },
        { from:"Kartal (cızırtılı) · tahtaya düşen: 409", say:"…kırk milyon… dokuz bin… taş.", pre:409, n:40009000, wrong:v => v === 409 ? "Rıza: “Dört yüz dokuz taş mı? Sıfırlar silinmiş! Kırk milyon dedi.”" : "Kaptan: “Bir daha baksana.”" },
        { from:"Leylek (cızırtılı) · tahtaya düşen: 67", say:"…altı yüz milyon yedi… çuval.", pre:67, n:600000007, after:async () => { await pageCard("Okunmayan bölük", "Bir bölüğün bütün basamakları sıfırsa o bölüğün adı okunmaz: 3 000 085 “üç milyon seksen beş” diye okunur."); } }] }); },
    async () => { await talkAll([["nazli", "Kaptanlar tabelaları telsizden bizden duymak istiyor. Sayıyı yüksek sesle oku!"]]); setObj("Tabelaları oku");
      await readSheet({ nums:[3241123, 3000000, 12040009, 900500], after:async ni => { if (ni === 3) await talk("riza", "Kulağına sağlık! Soldan başladın, her bölükten sonra adını söyledin."); } }); },
    async () => { await talkAll([["nazli", "Bugün büyük gün: Başkent’in tahıl filosu geliyor! Buğday tanesi minicik ama bir gemide milyonlarca, hatta milyarlarca tane var."], ["hasan", "Yine mi yer kalmadı? Fırça sende, bu sefer ne yapacağını biliyorsun!"]]); setObj("Milyarlar bölüğü");
      await boardSheet({ cols:9, paintTo:12, labels:["milyarlar", "on milyonlar", "yüz milyonlar"], keep:true, onPainted:async () => { await talk("hasan", "Birler, binler, milyonlar, milyarlar… Sola doğru her üç kutuda yeni bir ad!"); },
        msgs:[{ from:"Tahıl filosu", say:"Burası Başkent filosu. Yükümüz dört milyar iki yüz milyon yedi yüz bin buğday tanesi.", n:4200700000 },
          { from:"Tahıl filosu", say:"İkinci gemi: on beş milyar üç milyon kırk tane.", n:15003000040 },
          { from:"Tahıl filosu", say:"Amiral gemisi: üç yüz yirmi milyar dokuz yüz bin tane.", n:320000900000, after:async () => { await pageCard("Çok basamaklı sayılar", "Okunuş örüntüsü sola doğru her üç basamakta bir yeni bölük adıyla devam eder: bin, milyon, milyar… Her bölük yine yüzler, onlar, birler diye okunur."); } }] }); },
    async () => { await talkAll([["nazli", "Derin Su Rıhtımı açıldı! Tahıl gemilerini büyük yükü büyük rıhtıma gelecek şekilde yerleştir. Boş yer kalmasın!"]]); setObj("Tahıl gemilerini yerleştir");
      await dockSheet({ text:"Her gemiyi, yükünü alan rıhtımlardan en küçüğüne yanaştır.", unit:"buğday tanesi", docks:[{ n:"Derin Su", cap:400000000000 }, { n:"Büyük Rıhtım", cap:20000000000 }, { n:"Tahıl İskelesi", cap:5000000000 }, { n:"Eski İskele", cap:900000000 }],
        ships:[{ n:"Amiral", load:320000900000, col:"#1f4e8c" }, { n:"Bereket", load:15003000040, col:"#c8921a" }, { n:"Başak", load:4200700000, col:"#2f8f4e" }, { n:"Değirmen", load:899999999, col:"#7a4e2a" }],
        exact:(s, d, SH) => { const fits = [400000000000, 20000000000, 5000000000, 900000000].filter(c => c >= s.load); return d.cap === Math.min(...fits); }, exactMsg:"Bu gemi daha küçük bir rıhtıma sığıyor. Büyük rıhtımı büyük gemiye bırak!" });
      await talk("nazli", "Bölük bölük karşılaştırdın. Liman hiç bu kadar düzenli olmamıştı!"); },
    async () => { await talkAll([["saadet", "Hoş geldin yavrum! Ben Saadet, Martı Yuvası pansiyonunun sahibiyim. Ben bulmacaya bayılırım; çözdüğün her bulmaca için odan benden indirimli!"]]); setObj("Saadet’in bulmacaları");
      await boardSheet({ title:"Saadet’in bulmacaları", text:"Saadet Hanım’ın aklındaki sayıyı tahtaya yaz.", cols:12, msgs:[
        { from:"Saadet Hanım", say:"Aklımda dokuz basamaklı bir sayı var. Milyonlar bölüğünde üç yüz beş var, binler bölüğü bomboş, birler bölüğünde yedi var.", n:305000007 },
        { from:"Saadet Hanım", say:"Yedi basamaklı en büyük sayıyı yaz bakalım!", n:9999999, after:async () => { await talk("saadet", "Bir eklesem sekiz basamaklı en küçük sayı olur: on milyon!"); } },
        { from:"Saadet Hanım", say:"Kasamın şifresi: on iki milyar kırk milyon dokuz.", n:12040000009, after:async () => { await talk("saadet", "Klik! Kasa açıldı. Vay be, kafana sağlık!"); } }] }); },
    async () => { await talkAll([["nazli", "Liman yeniden güvende! Kasan da epey doldu: 2 750 000 akçe. Haydi tersaneye, Ferit Usta seni bekliyor."], ["ferit", "Hoş geldin! Gemilerim evladım gibidir ama iyi birine satarım. Fiyatlar tabelada."]]); setObj("Uzun yola gemi");
      await yardSheet({ cash:2750000, text:"Kasan neye yetiyor? Parasını ödeyebildiğin en büyük gemiyi seç.", ships:[{ n:"Fırtına", p:3100000, d:"çok hızlı", col:"#1f4e8c" }, { n:"Kırlangıç", p:2705000, d:"sağlam, geniş", col:"#2f8f4e" }, { n:"Ceviz Kabuğu", p:950000, d:"küçük, eski", col:"#7a4e2a" }, { n:"Martı", p:2075000, d:"orta boy", col:"#c8921a" }] });
      await talk("ferit", "Hmm… Zor bir pazarlıkçısın. Kırlangıç artık senin! Uzun yolda seni yarı yolda bırakmaz."); },
    async () => { await talkAll([["riza", "Bozuk mesajları tek tek inceledim. Hepsi aynı yerden gelmiş: eski fenerden! Hırsız bunca zaman burnumuzun dibinde oturmuş, telsizimizi dinliyormuş."], ["nazli", "Gece fenere çıkalım. Ama önce hırsızın son mesajını çöz."]]); setObj("Eski fenerdeki sır");
      await boardSheet({ cols:12, msgs:[{ from:"Eski Fener (gizli)", say:"S.H.’dan S.H.’a: Hazine yolunda bir sonraki durak, Pazar Adası’ndan yirmi milyon üç yüz bin altı adım uzakta.", n:20300006 }] });
      let th; await seaScene(() => { nightTarget = .7; th = boatObj("pk/ship-pirate-small", 7, "#1d1a2e", true); th.position.copy(W(14.5, 9.8)); th.rotation.y = .5; shot(Wv(12, 4, 8), Wv(14.5, 10, 2)); },
        async () => { SFX.bell(); await talk("hasan", "Bakın! Fenerin arkasından kara yelkenli bir tekne kaçıyor!"); await talk("algo", "Yakalayın! Yani… siz yakalayın, ben buradan bağırırım."); const s = sail(th, [{ x:14.5, y:9.8 }, { x:16, y:12 }, { x:17, y:14.5 }], 9); await s; }, 400);
      if (th) sScene.remove(th); nightTarget = 0; MUSIC.play("table");
      await talkAll([["leyla", "Sonunda! Ben Leyla. O sıfır düşmanı beni üç gündür fenere kilitlemişti. Bozuk mesajlarını yakaladığınızı duyunca paniğe kapılıp kaçtı."], ["leyla", "Kaçarken bunu düşürdü: “Pazar Adası’nda sayılar daha da karışacak. İmza: S. H.”"]]); }
  ];
  for (let i = start; i < steps.length; i++){ $("#hintslot").innerHTML = "";
    if (i === start && window.__resumeSub){ RESUME_SUB = window.__resumeSub; window.__resumeSub = 0; } else SAVE.sub = 0;
    SAVE.step = i; TOTAL_STEPS = steps.length; if (!window.__startAt) saveGame(i > 0);
    TELE.start(i); await steps[i](); TELE.end(); }
  await finale4(); }
async function finale4(){ setObj("Fener Limanı tamam!");
  await talkAll([["nazli", "Liman sana borçlu, telsizci. Kırlangıç hazır; rüzgâr da Pazar Adası’na esiyor."], ["narr", "Kırlangıç denize açıldı. Arkamda Fener Limanı’nın ışıkları yanıp sönüyordu. Sıradaki durak: Pazar Adası. Hırsız da oradaydı."]]);
  SAVE.step = TOTAL_STEPS; saveGame(false); try { const s1 = JSON.parse(localStorage.getItem("hs_save") || "{}"); s1.done = [...new Set([...(s1.done || []), 1, 2, 3, 4])]; localStorage.setItem("hs_save", JSON.stringify(s1)); localStorage.setItem("hs_cur", "5"); } catch(e){}
  MUSIC.play("title"); SFX.win(); const m = $("#modal"); m.innerHTML = ""; const box = el("div", { cls:"box" });
  box.append(el("h1", {}, (PLAYER.name ? PLAYER.name + ", " : "") + "Fener Limanı tamamlandı!"), el("h2", {}, "Artık en büyük sayıları da okuyup yazabiliyorsun."),
    el("ul", {}, el("li", {}, "Sayılar sağdan sola üçer basamaklı bölüklere ayrılır."), el("li", {}, "Birler, binler, milyonlar, milyarlar: her üç basamakta yeni bir ad."), el("li", {}, "Boş basamağa sıfır yazılır; bomboş bölüğün adı okunmaz."), el("li", {}, "Basamak değeri: rakam × bulunduğu basamak."), el("li", {}, "Karşılaştırırken önce basamak sayısına, sonra soldan bölüklere bak.")),
    el("div", { cls:"row" }, el("button", { cls:"btn", type:"button", on:{ click:() => FE.report() } }, "Oyun raporu"), el("button", { cls:"btn go", type:"button", on:{ click:() => { location.href = "ada5.html"; } } }, "5. Ada: Pazar Adası"), el("button", { cls:"btn", type:"button", on:{ click:() => { location.href = "ada1.html"; } } }, "Ana menü")));
  m.append(box); m.hidden = false; }
async function boot4(){
  FE.splash(); try { await Promise.race([Promise.all([document.fonts.load("700 40px Caveat"), document.fonts.load("800 20px 'Baloo 2'")]), sleep(3000)]); } catch(e){}
  await loadModels(f => FE.progress(f * .92)); drawBase(); redraw(); buildProps(); buildTools(); buildBook3D(); buildSea(); FE.progress(.96); renderAvatars(); setHero(PLAYER.h);
  if (PLAYER.name) PEOPLE.ben.n = PLAYER.name; try { localStorage.setItem("hs_cur", "4"); } catch(e){}
  document.querySelector("#chapter .c1").innerHTML = "<i></i>4. ADA<i></i>"; document.querySelector("#chapter .c2").textContent = "Fener Limanı"; document.querySelector("#chapter .c3").textContent = "Doğal sayılar";
  $("#intro").hidden = true; document.body.classList.remove("inintro"); ACTIVE = "table"; onResize(); applySettings(); requestAnimationFrame(tick);
  book("", ["“Sıfır, yer tutar.”"], -1, "Harezmi");
  const q = new URLSearchParams(location.search); const g = q.get("gorev"); if (g !== null){ window.__resume = +g; window.__resumeSub = 0; } else if (q.has("devam") && SAVE.step >= 0){ window.__resume = Math.min(SAVE.step, TASKS_4.length - 1); window.__resumeSub = SAVE.sub || 0; }
  if (window.__auto || window.__startAt){ $("#loading").hidden = true; $("#fade").style.opacity = 0; run(); return; }
  await FE.hideSplash(); $("#fade").style.opacity = 0; audio(); MUSIC.play("table"); await FE.chapter(); run(); }
