const IB = { title:0, quote:0, isl:1, route:0, x:0, spread:0 };
const ibL = document.createElement("canvas"); ibL.width = 1024; ibL.height = 1400; const ibR = document.createElement("canvas"); ibR.width = 1024; ibR.height = 1400;
const ibLT = new THREE.CanvasTexture(ibL), ibRT = new THREE.CanvasTexture(ibR); ibLT.encoding = ibRT.encoding = THREE.sRGBEncoding; ibLT.anisotropy = ibRT.anisotropy = 8;
const mapC = document.createElement("canvas"); mapC.width = 1024; mapC.height = 1400; const MAPTEX = [];
const MAP13 = [["Haritacılar Adası", 140, 1150], ["Pusula Kayalıkları", 360, 1120], ["Kule Adası", 600, 1100], ["Fener Limanı", 830, 990], ["Pazar Adası", 620, 930], ["Tuzla Adası", 380, 900],
  ["Gelgit Boğazı", 170, 760], ["Başkent", 400, 700], ["Üç Tüccar Adası", 640, 670], ["Fırtına Köyü", 860, 540], ["Denge Adası", 640, 490], ["Harezmi’nin Atölyesi", 360, 450], ["Panayır Adası", 600, 250]];
function pageBG(x){ const g = x.createLinearGradient(0, 0, 1024, 0); g.addColorStop(0, "#e9d6a6"); g.addColorStop(.5, "#f3e4bd"); g.addColorStop(1, "#e6d09d"); x.fillStyle = g; x.fillRect(0, 0, 1024, 1400);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 2500; i++){ x.fillStyle = `rgba(120,80,40,${r() * .05})`; x.fillRect(r() * 1024, r() * 1400, 2, 2); }
  const v = x.createRadialGradient(512, 700, 300, 512, 700, 900); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(110,70,30,.35)"); x.fillStyle = v; x.fillRect(0, 0, 1024, 1400); }
function inkWrap(x, text, cx, y0, maxW, lh, frac){ const words = text.split(" "), lines = []; let line = "";
  for (const w of words){ const t = line ? line + " " + w : w; if (x.measureText(t).width > maxW && line){ lines.push(line); line = w; } else line = t; } lines.push(line);
  let left = Math.floor(text.length * frac), y = y0; for (const L of lines){ if (left <= 0) break; x.fillText(L.slice(0, left), cx, y); left -= L.length + 1; y += lh; } return lines.length; }
function chestIcon(x, px, py, k){ x.save(); x.translate(px, py); x.scale(k, k); x.fillStyle = "rgba(255,210,90,.35)"; x.beginPath(); x.arc(0, -10, 70, 0, 7); x.fill();
  x.fillStyle = "#8a4b22"; x.strokeStyle = "#3a2412"; x.lineWidth = 5; x.fillRect(-46, -22, 92, 50); x.strokeRect(-46, -22, 92, 50); x.beginPath(); x.moveTo(-46, -22); x.quadraticCurveTo(0, -62, 46, -22); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = "#e0b040"; x.fillRect(-9, -12, 18, 18); x.strokeRect(-9, -12, 18, 18); x.beginPath(); x.moveTo(-46, 0); x.lineTo(46, 0); x.stroke(); x.restore(); }
function mapArt(x){ x.fillStyle = "rgba(92,128,132,.12)"; x.fillRect(70, 120, 884, 1180); x.strokeStyle = "#3a2412"; x.lineWidth = 4; x.strokeRect(70, 120, 884, 1180);
  const n = Math.floor(IB.isl * 13 + .001);
  for (let i = 0; i < n; i++){ const [name, px, py] = MAP13[i]; x.fillStyle = "#cfbf8a"; x.strokeStyle = "#3a2412"; x.lineWidth = 4; x.beginPath(); x.ellipse(px, py, 58, 32, (i % 3 - 1) * .2, 0, 7); x.fill(); x.stroke();
    x.strokeStyle = "rgba(58,36,18,.3)"; x.lineWidth = 2; x.beginPath(); x.ellipse(px, py, 74, 44, (i % 3 - 1) * .2, 0, 7); x.stroke();
    x.fillStyle = "#3a2412"; x.font = "italic 700 34px Caveat, cursive"; x.textAlign = "center"; x.fillText(name, px, py + 70); }
  if (IB.route > 0){ const pts = MAP13.map(m => [m[1], m[2]]); const segs = pts.length - 1; const upto = IB.route * segs; x.strokeStyle = "#b3261e"; x.lineWidth = 9; x.setLineDash([4, 18]); x.lineCap = "round"; x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
    for (let i = 0; i < segs; i++){ const f = Math.max(0, Math.min(1, upto - i)); if (f <= 0) break; const a = pts[i], b = pts[i + 1]; x.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); } x.stroke(); x.setLineDash([]); }
  if (IB.x > 0){ const [ , px, py] = MAP13[12]; x.save(); x.globalAlpha = Math.min(1, IB.x * 1.5); chestIcon(x, px, py - 20, .6 + .4 * IB.x + Math.sin(IB.x * Math.PI) * .25); x.restore(); }
  x.save(); x.translate(860, 1220); x.fillStyle = "#7a2a14"; for (let k = 0; k < 8; k++){ x.rotate(Math.PI / 4); x.beginPath(); x.moveTo(0, 0); x.lineTo(7, 0); x.lineTo(0, k % 2 ? -30 : -52); x.lineTo(-7, 0); x.fill(); } x.restore(); }
function drawIBook(){
  let x = ibL.getContext("2d"); pageBG(x);
  if (!IB.spread){ x.save(); x.globalAlpha = IB.title; x.fillStyle = "#4a2a12"; x.font = "italic 700 150px Caveat, cursive"; x.textAlign = "center"; x.fillText("Harezmi", 512, 420);
      x.strokeStyle = "rgba(74,42,18,.6)"; x.lineWidth = 4; x.beginPath(); x.moveTo(220, 480); x.quadraticCurveTo(512, 510, 804, 480); x.stroke();
      x.translate(512, 850); x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 150, 0, 7); x.stroke(); x.beginPath(); x.arc(0, 0, 40, 0, 7); x.stroke();
      for (let k = 0; k < 8; k++){ const a = k * Math.PI / 4; x.beginPath(); x.moveTo(Math.cos(a) * 40, Math.sin(a) * 40); x.lineTo(Math.cos(a) * 150, Math.sin(a) * 150); x.stroke(); } x.restore(); }
  else { x.strokeStyle = "rgba(58,36,18,.75)"; x.lineWidth = 4; x.fillStyle = "rgba(58,36,18,.75)"; x.font = "italic 600 40px Caveat, cursive"; x.textAlign = "left";
    for (const [cx, cy, r] of [[300, 330, 90], [640, 420, 60], [420, 700, 110], [760, 820, 70]]){ x.beginPath(); for (let k = 0; k <= 18; k++){ const a = k / 18 * Math.PI * 2, rr = r * (.8 + .25 * Math.sin(k * 2.1 + cx)); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .65); } x.stroke(); }
    x.setLineDash([8, 12]); x.beginPath(); x.moveTo(300, 330); x.quadraticCurveTo(520, 520, 420, 700); x.lineTo(760, 820); x.stroke(); x.setLineDash([]);
    for (let i = 0; i < 6; i++){ x.beginPath(); x.moveTo(140, 1000 + i * 52); for (let k = 0; k < 14; k++) x.lineTo(140 + k * 52, 1000 + i * 52 + Math.sin(k * 1.7 + i) * 6); x.stroke(); } }
  ibLT.needsUpdate = true;
  x = ibR.getContext("2d"); pageBG(x);
  if (!IB.spread){ x.fillStyle = "#3b2716"; x.font = "italic 700 70px Caveat, cursive"; x.textAlign = "center";
    const n = inkWrap(x, "“Bu defteri, insanların her gün ihtiyaç duyduğu hesaplar için yazdım.”", 512, 420, 760, 96, IB.quote);
    if (IB.quote > .98){ x.font = "italic 600 56px Caveat, cursive"; x.fillText("— Harezmi", 640, 420 + n * 96 + 60); } }
  else { x.save(); x.globalAlpha = .9; mapArt(x); x.restore(); x.strokeStyle = "rgba(90,60,30,.55)"; x.lineWidth = 6; for (const fx of [341, 682]){ x.beginPath(); x.moveTo(fx, 60); x.lineTo(fx, 1340); x.stroke(); } }
  ibRT.needsUpdate = true;
  x = mapC.getContext("2d"); pageBG(x); mapArt(x); MAPTEX.forEach(t => t.needsUpdate = true);
}
