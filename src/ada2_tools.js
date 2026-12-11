/* ===================================================================================
   ISLAND 2 · PUSULA KAYALIKLARI (AÇILAR) — tools
   =================================================================================== */
const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
const angOf = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const norm360 = d => ((d % 360) + 360) % 360;
const dirPt = (c, aDeg, r) => ({ x:c.x + Math.cos(rad(aDeg)) * r, y:c.y + Math.sin(rad(aDeg)) * r });
/* the angle (0..180) between two rays from a vertex */
function angBetween(v, p, q){ let d = Math.abs(norm360(deg(angOf(v, q)) - deg(angOf(v, p)))); return d > 180 ? 360 - d : d; }
/* draw a named angle on the map: two rays with end letters, the vertex letter, an arc */
function drawAngle(o){ const out = []; const { v, a0, m, L = 2.7, names, color = COL.ink } = o; const A = dirPt(v, a0, L), B = dirPt(v, a0 + m, L);
  out.push(temp(seg(v, A, color, "seg", { w:4, noDots:true })), temp(seg(v, B, color, "seg", { w:4, noDots:true })), temp(dotI(v.x, v.y, color, 9)));
  if (names){ const [n1, n2, n3] = names; const lp = (pt, dx, dy) => ({ x:pt.x + dx, y:pt.y + dy });
    const pA = dirPt(v, a0, L * .78), pB = dirPt(v, a0 + m, L * .78); out.push(temp(dotI(pA.x, pA.y, color, 7)), temp(dotI(pB.x, pB.y, color, 7)));
    const off = (aa, d) => dirPt({ x:0, y:0 }, aa, d);
    const o1 = off(a0 - 90, .45), o2 = off(a0 + m + 90, .45), ov = off(a0 + m / 2 + 180, .55);
    out.push(temp(txt(n1, pA.x + o1.x - .15, pA.y + o1.y, { size:46, italic:false, color })), temp(txt(n3, pB.x + o2.x - .15, pB.y + o2.y, { size:46, italic:false, color })), temp(txt(n2, v.x + ov.x - .15, v.y + ov.y, { size:46, italic:false, color })));
    return { A:pA, B:pB, v, out }; }
  return { A, B, v, out }; }

/* ---------- açıölçer (protractor): a real 3D tool on the table ---------- */
const PR = window.__PR = { mesh:null, c:{ x:9, y:2 }, th:0, R:2.6, on:false, mode:null, grab:null };
function protTex(){ const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 540; const x = cv.getContext("2d"); const cx = 512, cy = 512, R = 496;
  x.fillStyle = "rgba(250,244,220,.72)"; x.beginPath(); x.moveTo(cx - R, cy); x.arc(cx, cy, R, Math.PI, 0); x.closePath(); x.fill(); x.strokeStyle = "#5a3418"; x.lineWidth = 6; x.stroke();
  x.fillStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.moveTo(cx - 170, cy); x.arc(cx, cy, 170, Math.PI, 0); x.closePath(); x.fill(); x.lineWidth = 3; x.stroke();
  for (let d = 0; d <= 180; d++){ const a = rad(d), L = d % 10 === 0 ? 46 : d % 5 === 0 ? 30 : 16; x.strokeStyle = "#2a1a0e"; x.lineWidth = d % 10 === 0 ? 4 : 2; x.beginPath(); x.moveTo(cx + Math.cos(a) * R, cy - Math.sin(a) * R); x.lineTo(cx + Math.cos(a) * (R - L), cy - Math.sin(a) * (R - L)); x.stroke(); }
  x.textAlign = "center"; x.textBaseline = "middle";
  for (let d = 0; d <= 180; d += 10){ const a = rad(d); x.font = "800 30px 'Baloo 2', sans-serif"; x.fillStyle = "#1f4e8c"; const ro = R - 70; x.save(); x.translate(cx + Math.cos(a) * ro, cy - Math.sin(a) * ro); x.rotate(Math.PI / 2 - a); x.fillText(String(180 - d), 0, 0); x.restore();
    x.font = "800 26px 'Baloo 2', sans-serif"; x.fillStyle = "#b3261e"; const ri = R - 112; x.save(); x.translate(cx + Math.cos(a) * ri, cy - Math.sin(a) * ri); x.rotate(Math.PI / 2 - a); x.fillText(String(d), 0, 0); x.restore(); }
  x.strokeStyle = "#2a1a0e"; x.lineWidth = 4; x.beginPath(); x.moveTo(cx - R, cy - 3); x.lineTo(cx + R, cy - 3); x.stroke(); x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, cy - 60); x.stroke();
  x.fillStyle = "#b3261e"; x.beginPath(); x.arc(cx, cy - 4, 9, 0, 7); x.fill();
  x.fillStyle = "#5a3418"; x.font = "700 22px 'Baloo 2', sans-serif"; x.fillText("AÇIÖLÇER", cx, cy - 110);
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; if (THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding; return t; }
function buildProt(){ if (PR.mesh) return; const u = m2t(1, 0).distanceTo(m2t(0, 0)), Rw = PR.R * u;
  const g = new THREE.PlaneGeometry(2 * Rw, Rw * 540 / 512); g.translate(0, Rw * 540 / 512 / 2 - Rw * 28 / 512, 0);
  PR.mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map:protTex(), transparent:true, side:THREE.DoubleSide, roughness:.25, metalness:0, depthWrite:false })); PR.mesh.matrixAutoUpdate = false; PR.mesh.renderOrder = 5;
  const kn = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .18, 20), new THREE.MeshStandardMaterial({ color:C("#b8893a"), metalness:.5, roughness:.35 })); PR.knob = kn; tScene.add(kn); tScene.add(PR.mesh); PR.place(); }
PR.u = () => ({ x:Math.cos(PR.th), y:Math.sin(PR.th) });
PR.place = () => { if (!PR.mesh) return; const c = m2t(PR.c.x, PR.c.y, .14), u = PR.u(), n = { x:-u.y, y:u.x }; const dx = m2t(PR.c.x + u.x, PR.c.y + u.y, .14).sub(c).normalize(), dy = m2t(PR.c.x + n.x, PR.c.y + n.y, .14).sub(c).normalize();
  const dz = new THREE.Vector3().crossVectors(dx, dy).normalize(); PR.mesh.matrix.makeBasis(dx, dy, dz).setPosition(c); PR.mesh.visible = PR.on;
  const k = m2t(PR.c.x + u.x * PR.R * 1.08, PR.c.y + u.y * PR.R * 1.08, .2); PR.knob.position.copy(k); PR.knob.visible = PR.on; inkDirty = true; };
PR.focus = window.__prfocus = () => { const c = m2t(PR.c.x, PR.c.y), u = m2t(1, 0).distanceTo(m2t(0, 0)), h = PR.R * u * 1.25; const vf = THREE.MathUtils.degToRad(tCam.fov); const d = h / Math.tan(vf / 2);
  tView.goalL.copy(c).add(new THREE.Vector3(0, 0, -PR.R * u * .35)); tView.goalP.copy(tView.goalL).add(new THREE.Vector3(0, d * .95, d * .32)); };
PR.show = (on, at, th) => { buildProt(); PR.on = on; if (at) PR.c = { x:at.x, y:at.y }; if (th !== undefined) PR.th = th; PR.place(); };
/* reading at a map direction: the inner (red) scale counts from the +u end, the outer (blue) from the -u end */
PR.inner = dirDeg => norm360(dirDeg - deg(PR.th));
/* protractor interaction for a task: o = { verts:[{x,y,key}], kols:[deg...] (absolute directions to snap), onPlaced(state), onScale(dirDeg) } */
function protHandlers(o){ return {
  onDown(p){ if (TOOLS.tool !== "protractor") return false; buildProt(); if (!PR.on) PR.show(true, p, 0);
    const u = PR.u(), kn = { x:PR.c.x + u.x * PR.R * 1.08, y:PR.c.y + u.y * PR.R * 1.08 }, d = dist(p, PR.c);
    if (dist(p, kn) < .6){ PR.grab = "rot"; }
    else if (d < PR.R * .55){ PR.grab = "move"; PR.off = { x:PR.c.x - p.x, y:PR.c.y - p.y }; }
    else if (d < PR.R * 1.02 && o.onScale){ const a = deg(angOf(PR.c, p)); const inn = PR.inner(a); if (inn >= -2 && inn <= 182){ o.onScale(Math.round(a)); return true; } return false; }
    else { PR.grab = "move"; PR.off = { x:0, y:0 }; PR.c = { x:p.x, y:p.y }; }
    this.dragging = true; SFX.chalk(); PR.place(); return true; },
  onMove(p){ if (PR.grab === "move"){ let c = { x:p.x + PR.off.x, y:p.y + PR.off.y }; for (const v of o.verts()){ if (dist(c, v) < .45){ c = { x:v.x, y:v.y }; break; } } PR.c = c; }
    if (PR.grab === "rot"){ let a = deg(angOf(PR.c, p)); for (const k of o.kols()){ for (const kk of [k, k + 180]){ const dd = Math.abs(((a - kk) % 360 + 540) % 360 - 180); if (dd < 6){ a = kk; break; } } } PR.th = rad(a); }
    PR.place(); },
  onUp(){ this.dragging = false; PR.grab = null; SFX.pop(); if (o.onPlaced) o.onPlaced(PR.state(o)); } }; }
PR.state = o => { const v = o.verts().find(q => dist(q, PR.c) < .01) || null; let kol = -1, zero = null; const a = norm360(deg(PR.th));
  o.kols().forEach((k, i) => { if (Math.abs(norm360(k) - a) < .01 && kol < 0){ kol = i; zero = "inner"; } else if (Math.abs(norm360(k + 180) - a) < .01 && kol < 0){ kol = i; zero = "outer"; } });
  return { v, kol, zero }; };

/* ---------- small choice panel and number entry ---------- */
function choose(q, opts){ return new Promise(res => { const b = $("#choice"); b.innerHTML = ""; b.append(el("p", {}, q)); const row = el("div", { cls:"crow2" });
  opts.forEach((t, i) => row.append(el("button", { cls:"btn", type:"button", on:{ click:() => { b.hidden = true; UIS.click(); res(i); } } }, t))); b.append(row); b.hidden = false; }); }
function askNum(q){ return new Promise(res => { const bar = PZ.on ? PZ.bar : $("#choice"); const wrap = el("div", { cls:"numask" }); const inp = el("input", { type:"number", inputmode:"numeric", min:"0", max:"360", placeholder:"?" }); const ok = el("button", { cls:"btn go", type:"button" }, "Tamam");
  const go = () => { const v = parseFloat(inp.value); if (isNaN(v)){ inp.focus(); return; } wrap.remove(); if (!PZ.on) bar.hidden = true; res(v); }; ok.onclick = go; inp.onkeydown = e => { if (e.key === "Enter") go(); };
  wrap.append(el("span", {}, q), inp, el("b", {}, "°"), ok); if (!PZ.on){ bar.innerHTML = ""; bar.hidden = false; } bar.append(wrap); setTimeout(() => inp.focus(), 50); }); }
/* a full-sheet step that asks numbers one after another until right */
async function numUntil(q, want, wrongMsg){ for (;;){ const v = await askNum(q); if (Math.abs(v - want) < .01){ SFX.good(); return v; } SFX.bad(); toast(typeof wrongMsg === "function" ? wrongMsg(v) : wrongMsg, "bad", 4200); } }
