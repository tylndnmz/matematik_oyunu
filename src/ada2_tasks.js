/* ===================================================================================
   ISLAND 2 · PUSULA KAYALIKLARI — story and tasks
   =================================================================================== */
PEOPLE.nadide = { n:"Usta Mercan", rl:"Usturlap atölyesinin ustası", av:"🔭", pitch:.9, rate:.95 };
PEOPLE.ferhat = { n:"Gözcü Güneş", rl:"Doğu Gözcüsü’nün bekçisi", av:"🔭", pitch:.8, rate:1 };
PEOPLE.zehra = { n:"Kayıkçı Hanife", rl:"Kayalıkların en hızlı kayıkçısı", av:"🚣", pitch:1.1, rate:1.05 };
PEOPLE.ozan = { n:"Ozan", rl:"Saat kulesinin çırağı", av:"⏰", pitch:1.3, rate:1.08 };

/* ---------- 0. the mouths of the rocks: lay the set square, then take the boat through ---------- */
function rocksSheet(){ return new Promise(res => {
  const U = puzzleBox("Kayalıkların ağızları", "Gönyeyi geçitlerin ağzına sürükleyip dene. Sonra tekneyi geçebileceği geçide götür."); const { cv, ctx:x, info, row } = U;
  const G = [{ m:45, a0:247.5 }, { m:90, a0:225 }, { m:130, a0:205 }, { m:70, a0:235 }].map((g, i) => ({ ...g, v:{ x:100 + i * 165, y:95 }, tested:false, tried:false }));
  const boat0 = { x:360, y:400 }; let boat = { ...boat0 }, dragB = false, dragG = null, sq = null;
  const kind = m => m < 90 ? "dar" : m === 90 ? "dik" : "geniş";
  const H = hinter([[{ t:"Gönyeyi bir geçidin köşesine sürükle. Öbür kaya gönyenin içinde kalıyorsa ağız dar, kenarına tam oturuyorsa dik, dışarıda kalıyorsa geniştir." }]]);
  const P = (v, a, r) => ({ x:v.x + Math.cos(rad(a)) * r, y:v.y - Math.sin(rad(a)) * r });
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "rgba(95,155,190,.18)"; x.fillRect(10, 10, 700, 440);
    G.forEach((g, i) => { const A = P(g.v, g.a0, 150), B = P(g.v, g.a0 + g.m, 150); x.lineCap = "round"; x.strokeStyle = "#7d756c"; x.lineWidth = 16; x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(g.v.x, g.v.y); x.lineTo(B.x, B.y); x.stroke();
      x.strokeStyle = "#5a5148"; x.lineWidth = 3; x.stroke(); x.fillStyle = "#5a5148"; x.beginPath(); x.arc(g.v.x, g.v.y, 10, 0, 7); x.fill();
      if (g.tested){ const k = kind(g.m); x.fillStyle = k === "geniş" ? "#2f8f4e" : "#b3261e"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(k + " ağız", g.v.x, g.v.y - 22);
        if (g.m === 90){ const u = P(g.v, g.a0, 18), n = P(g.v, g.a0 + 90, 18); x.strokeStyle = "#3a2412"; x.lineWidth = 2.5; x.beginPath(); x.moveTo(u.x, u.y); x.lineTo(u.x + n.x - g.v.x, u.y + n.y - g.v.y); x.lineTo(n.x, n.y); x.stroke(); } }
      if (g.tried){ x.fillStyle = "#b3261e"; x.font = "800 18px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText("sıkıştı!", g.v.x, g.v.y + 175); } });
    const sqAt = dragG || sq; if (sqAt){ x.save(); x.translate(sqAt.x, sqAt.y); x.rotate(-rad(sqAt.a || 0)); x.fillStyle = "rgba(255,240,200,.75)"; x.strokeStyle = "#b8893a"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(110, 0); x.lineTo(0, -110); x.closePath(); x.fill(); x.stroke(); x.restore(); }
    else { x.save(); x.translate(600, 360); x.fillStyle = "rgba(255,240,200,.95)"; x.strokeStyle = "#b8893a"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(90, 0); x.lineTo(0, -90); x.closePath(); x.fill(); x.stroke(); x.fillStyle = "#6b5440"; x.font = "700 16px 'Baloo 2', sans-serif"; x.fillText("gönye", 6, 22); x.restore(); }
    x.save(); x.translate(boat.x, boat.y); x.fillStyle = "#8a4b2a"; x.beginPath(); x.moveTo(-26, 0); x.lineTo(26, 0); x.lineTo(16, 16); x.lineTo(-16, 16); x.closePath(); x.fill(); x.fillStyle = "#f6ecd2"; x.beginPath(); x.moveTo(0, -42); x.lineTo(0, -2); x.lineTo(22, -6); x.closePath(); x.fill(); x.strokeStyle = "#3a2412"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -44); x.lineTo(0, 2); x.stroke(); x.restore();
    info.textContent = ""; };
  const reset = () => { boat = { ...boat0 }; draw(); };
  cv.onpointerdown = e => { const p = cvPos(cv, e); if (Math.hypot(p.x - boat.x, p.y - boat.y + 10) < 45){ dragB = true; return; } if ((p.x > 590 && p.x < 700 && p.y > 260 && p.y < 380) || (sq && Math.hypot(p.x - sq.x - 30, p.y - sq.y + 30) < 60)){ dragG = { x:p.x, y:p.y, a:0 }; sq = null; draw(); } };
  cv.onpointermove = e => { const p = cvPos(cv, e); if (dragB){ boat = { x:p.x, y:p.y + 10 }; draw(); } if (dragG){ dragG.x = p.x; dragG.y = p.y; const g = G.find(g => Math.hypot(p.x - g.v.x, p.y - g.v.y) < 45); if (g){ dragG.x = g.v.x; dragG.y = g.v.y; dragG.a = g.a0; } else dragG.a = 0; draw(); } };
  cv.onpointerup = async e => { if (dragG){ const g = G.find(g => g.v.x === dragG.x && g.v.y === dragG.y); sq = dragG; dragG = null; if (g && !g.tested){ g.tested = true; SFX.chalk(); draw(); if (g.m === 90) await pageCard("Dik açı", "Gönyenin köşesine tam oturan açı. Köşesine küçük bir kare çizeriz."); } else draw(); return; }
    if (!dragB) return; dragB = false; const g = G.find(g => Math.abs(boat.x - g.v.x) < 70 && boat.y < g.v.y + 170 && boat.y > g.v.y - 20); if (!g){ draw(); return; }
    if (g.m > 90){ boat = { x:g.v.x, y:g.v.y + 70 }; draw(); SFX.win(); G.forEach(q => q.tested = true); draw(); info.textContent = "Tekne geniş ağızdan süzüldü!";
      await sleep(900); await pageCard("Dar, dik, geniş", "Gönyenin içinde kalan açı dar, kenarına tam oturan dik, dışına taşan geniş açıdır."); U.close(); res(); return; }
    g.tried = true; g.tested = true; SFX.bad(); H.fail(); boat = { x:g.v.x, y:g.v.y + 110 }; draw(); toast(g.m === 90 ? "Ağız tam bir gönye köşesi kadar: tekne yine de sığmadı!" : "Bu ağız çok dar, tekne sıkıştı!", "bad", 2600); await sleep(1100 / (window.__speed || 1)); reset(); };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { G, boat0 }; }); }

/* ---------- 6. wind rose: stones on the ceiling (komşu açılar) ---------- */
function windSheet(){ return wedgeSheet({ title:"Rüzgârgülü", text:"Tavandaki rüzgârgülünün taşları düşmüş. Kenardaki taşlardan boşluğa tam oturanı sürükle.", O:{ x:230, y:330 }, R:170,
  overlap:"Taşlar üst üste binemez! Yeni taş, yanındakiyle yalnızca bir kenarı paylaşmalı.",
  scenes:[
    { tray:[45, 55, 65], slots:[{ a0:0, m:35, fixed:true }, { a0:35, m:55 }], say:"A ile C arası dik açı: çeyrek tur.",
      bg:(x, O) => { const R = 210; x.strokeStyle = "#1f4e8c"; x.lineWidth = 4; for (const [n, a] of [["A", 0], ["B", 35], ["C", 90], ["D", 150], ["E", 180]]){ x.beginPath(); x.moveTo(O.x, O.y); x.lineTo(O.x + Math.cos(rad(a)) * R, O.y - Math.sin(rad(a)) * R); x.stroke(); x.fillStyle = "#3a2412"; x.font = "800 26px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(n, O.x + Math.cos(rad(a)) * (R + 20), O.y - Math.sin(rad(a)) * (R + 20) + 9); }
        const s = 20; x.strokeStyle = "#3a2412"; x.lineWidth = 2.5; x.strokeRect(O.x, O.y - s, s, s); x.font = "800 22px 'Baloo 2', sans-serif"; x.fillText("O", O.x - 16, O.y + 26); },
      onFit:async () => { await talk("algo", "Otuz beş artı elli beş, doksan! İki taş yan yana gelip koca bir dik açıyı doldurdu."); await pageCard("Komşu açılar", "Köşeleri ve birer kolları ortak, iç bölgeleri ayrı olan açılar. İki komşu açı birlikte, ölçüleri toplamı kadar bir açı oluşturur."); } },
    { tray:[50, 60, 70], slots:[{ a0:0, m:35, fixed:true }, { a0:35, m:55, fixed:true, col:"rgba(233,196,106,.85)" }, { a0:90, m:60 }], say:"B’den D’ye kadar olan açı 115°.",
      bg:(x, O) => { const R = 210; x.strokeStyle = "#1f4e8c"; x.lineWidth = 4; for (const [n, a] of [["A", 0], ["B", 35], ["C", 90], ["D", 150], ["E", 180]]){ x.beginPath(); x.moveTo(O.x, O.y); x.lineTo(O.x + Math.cos(rad(a)) * R, O.y - Math.sin(rad(a)) * R); x.stroke(); x.fillStyle = "#3a2412"; x.font = "800 26px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(n, O.x + Math.cos(rad(a)) * (R + 20), O.y - Math.sin(rad(a)) * (R + 20) + 9); }
        x.strokeStyle = "#b3261e"; x.lineWidth = 3; x.beginPath(); x.arc(O.x, O.y, 196, -rad(35), -rad(150), true); x.stroke(); x.fillStyle = "#b3261e"; x.font = "800 22px 'Baloo 2', sans-serif"; x.fillText("115°", O.x + Math.cos(rad(92)) * 186, O.y - Math.sin(rad(92)) * 186); },
      intro:async () => { await talk("nadide", "Bir taş daha eksik. B’den D’ye uzanan büyük açı 115 derece; onun bir parçası zaten yerinde."); },
      onFit:async () => { await talk("nadide", "Tam oturdu! Büyük açıdan bildiğin parçayı çıkarınca eksik taşı buldun."); } }] }); }

/* ---------- 7. sail and mast: wooden chocks (tümler, bütünler) ---------- */
function mastBg(kind, ang){ return (x, O) => { x.lineCap = "round"; x.strokeStyle = "#7a4e2a"; x.lineWidth = 10; x.beginPath(); x.moveTo(O.x - 200, O.y); x.lineTo(O.x + 200, O.y); x.stroke();
  if (kind === "mast"){ x.strokeStyle = "#5a3418"; x.lineWidth = 10; x.beginPath(); x.moveTo(O.x, O.y); x.lineTo(O.x, O.y - 250); x.stroke(); x.strokeStyle = "#8a7a66"; x.lineWidth = 4; x.beginPath(); x.moveTo(O.x, O.y); x.lineTo(O.x + Math.cos(rad(ang)) * 250, O.y - Math.sin(rad(ang)) * 250); x.stroke();
    x.strokeStyle = "#3a2412"; x.lineWidth = 2; x.strokeRect(O.x, O.y - 18, 18, 18); }
  else { x.strokeStyle = "#5a3418"; x.lineWidth = 8; x.beginPath(); x.moveTo(O.x, O.y); x.lineTo(O.x + Math.cos(rad(ang)) * 240, O.y - Math.sin(rad(ang)) * 240); x.stroke(); }
  x.fillStyle = "#6b5440"; x.font = "700 18px 'Baloo 2', sans-serif"; x.textAlign = "left"; x.fillText(kind === "mast" ? "direk" : "seren", O.x + (kind === "mast" ? 10 : Math.cos(rad(ang)) * 200 - 50), kind === "mast" ? O.y - 235 : O.y - Math.sin(rad(ang)) * 200 - 14); x.fillText("güverte", O.x + 120, O.y + 28); }; }
function sailSheet(){ return wedgeSheet({ title:"Yelken ve direk", text:"Hanife’nin kayığında takozlar kaybolmuş. Her boşluğa tam oturan takozu bul.", O:{ x:240, y:350 }, R:150, trayName:"Takozlar",
  tooBig:"Bu takoz büyük geldi, sığmadı!", tooSmall:"Bu takoz küçük, arada boşluk kaldı; halat sallanır.",
  scenes:[
    { tray:[45, 55, 65], slots:[{ a0:0, m:35, fixed:true, col:"rgba(127,179,165,.85)" }, { a0:35, m:55 }], bg:mastBg("mast", 35), say:"Direk güverteye dik. Halat ile güverte arası 35°.",
      hints:[{ t:"Direk ile güverte arası dik açı, 90 derece. Halat bunun 35 derecesini almış." }],
      onFit:async () => { await talk("zehra", "Halat gergin, direk dimdik! İki takoz birlikte direk ile güverte arasını tam dolduruyor."); await pageCard("Tümler açılar", "Ölçüleri toplamı 90° olan iki açı. Bunlar hem komşu hem tümler: komşu tümler açılar."); } },
    { tray:[45, 55, 65], slots:[{ a0:0, m:125, fixed:true, col:"rgba(127,179,165,.85)" }, { a0:125, m:55 }], bg:mastBg("boom", 125), say:"Seren ile güverte arası 125°. Güverte dümdüz.",
      intro:async () => { await talk("zehra", "Şimdi seren. Güverte dümdüz bir doğru; serenin öbür yanına da takoz lazım."); }, hints:[{ t:"Güverte bir doğru: iki yanındaki açılar birlikte doğru açı, 180 derece eder." }],
      onFit:async () => { await pageCard("Bütünler açılar", "Ölçüleri toplamı 180° olan iki açı. Ortak olmayan kolları zıt yönlüyse, yani bir doğru oluşturuyorsa, komşu açılar her zaman bütünlerdir."); } },
    { tray:[50, 60, 70], slots:[{ a0:0, m:30, fixed:true, col:"rgba(127,179,165,.85)" }, { a0:30, m:60 }], bg:mastBg("mast", 30), say:"Bu kez halat güverteyle 30° yapıyor.",
      intro:async () => { await talk("zehra", "Fırtına halatını daha yatık bağladım. Halat ile direk arasına hangi takoz?"); } },
    { tray:[130, 150, 160], slots:[{ a0:0, m:30, fixed:true, col:"rgba(127,179,165,.85)" }, { a0:30, m:150 }], bg:mastBg("boom", 30), say:"Seren güverteyle 30° yapıyor.",
      intro:async () => { await talk("zehra", "Son takoz! Seren yatık durunca öbür yanda kocaman bir boşluk kalıyor."); },
      onFit:async () => { await talk("zehra", "Kayık hazır! Otuz derecenin tümleri altmış, bütünleri yüz elli; takozlar söyledi."); } }] }); }

/* ---------- 8. the broken mosaic around a point ---------- */
function mosaicSheet(){ return wedgeSheet({ title:"Kırık mozaik", text:"Atölyenin önündeki mozaikten taşlar kırılmış. Kenardaki taşlardan boşluğa tam oturanı sürükle.", O:{ x:240, y:235 }, R:175,
  scenes:[
    { tray:[45, 55, 65], slots:[{ a0:90, m:80, fixed:true, col:"#e9c46a" }, { a0:170, m:65, fixed:true, col:"#7fb3a5" }, { a0:235, m:90, fixed:true, col:"#d98b6a" }, { a0:325, m:70, fixed:true, col:"#a3b86c" }, { a0:35, m:55 }],
      after:(x, O) => { const a = rad(235), s = 22; x.strokeStyle = "#3a2412"; x.lineWidth = 2; const u = { x:Math.cos(a) * s, y:-Math.sin(a) * s }, n = { x:Math.cos(a + Math.PI / 2) * s, y:-Math.sin(a + Math.PI / 2) * s }; x.beginPath(); x.moveTo(O.x + u.x, O.y + u.y); x.lineTo(O.x + u.x + n.x, O.y + u.y + n.y); x.lineTo(O.x + n.x, O.y + n.y); x.stroke(); },
      hints:[{ t:"Mozaiğin taşları noktanın çevresini tam bir tur dolduruyor: hepsi birlikte 360 derece." }],
      onFit:async () => { await pageCard("Nokta çevresi 360°", "Bir noktanın çevresini boşluk kalmadan, üst üste binmeden kaplayan açıların ölçüleri toplamı 360°’dir."); } },
    { tray:[60, 70, 80], slots:[{ a0:90, m:120, fixed:true, col:"#c9a0dc" }, { a0:210, m:100, fixed:true, col:"#8fb4d9" }, { a0:310, m:70 }, { a0:20, m:70 }], say:"İki boş yuva birbirinin eşi.",
      intro:async () => { await talk("nadide", "Bu mozaiğin iki yuvası eş: aynı taştan iki tane lazım."); }, hints:[{ t:"Bilinen iki taşı 360’tan çıkar; kalan iki eş yuvaya eşit bölünür." }] }] }); }

/* ---------- 3. measuring: touch the number where the other arm crosses the scale ---------- */
function readTap(p, a, st){ /* returns null | "inner" | "outer" | "miss" */
  const other = st.kol === 0 ? a.a0 + a.m : a.a0; const ang = deg(angOf(PR.c, p)); let dd = Math.abs(((ang - other) % 360 + 540) % 360 - 180); const f = dist(p, PR.c) / PR.R;
  if (dd > 9 || f < .6 || f > 1.02) return "miss"; return f < .82 ? "inner" : "outer"; }
function measureTask(){
  clearBoard(); PR.show(false);
  const AN = [{ v:{ x:3.5, y:8 }, a0:0, m:50, n:["A", "B", "C"] }, { v:{ x:12.2, y:9.4 }, a0:0, m:125, n:["K", "L", "M"] }, { v:{ x:8, y:4 }, a0:20, m:50, n:["R", "S", "T"] }];
  AN.forEach(a => a.d = drawAngle({ v:a.v, a0:a.a0, m:a.m, L:3.1, names:a.n }));
  book("Usturlap atölyesi", ["∠ABC’yi ölç.", "∠KLM’yi ölç.", "∠RST’yi ölç."], 0, "Açıölçerin merkezini açının köşesine koy. Sıfır çizgisini bir kola çakıştır. Öbür kolun açıölçeri kestiği yerde, sıfırdan başlayan sıradaki sayıya dokun.");
  setObj("Açıölçerle ∠ABC’yi ölç"); allow(["protractor"], null, "protractor");
  let k = 0, ready = null; const H = hinter([[{ t:"Açıölçerin ortasındaki kırmızı noktayı köşeye sürükle. Sonra kenardaki pirinç düğmeyi tutup sıfır çizgisini bir kolun üstüne çevir." }, { t:"Kolun üstünde hangi renkte sıfır varsa, o rengin sayılarını oku: kırmızı sıfırsa kırmızı sayılar, mavi sıfırsa mavi sayılar." }]]);
  $("#hintslot").innerHTML = ""; $("#hintslot").append(H.btn);
  const base = protHandlers({ verts:() => [AN[k].v], kols:() => [AN[k].a0, AN[k].a0 + AN[k].m],
    onPlaced(st){ ready = null; const a = AN[k]; if (!st.v){ if (dist(PR.c, a.v) < 1.5) toast("Açıölçerin merkezi tam köşede olmalı.", "", 2200); return; }
      if (st.kol < 0){ toast("Merkez köşede! Şimdi pirinç düğmeyle sıfır çizgisini bir kola çakıştır.", "", 3000); return; }
      const other = st.kol === 0 ? a.a0 + a.m : a.a0; const inn = PR.inner(other); if (inn < 0 || inn > 180.5){ SFX.bad(); H.fail(); toast("Öbür kol açıölçerin altında kalıyor! Düğmeyi kolun öbür ucuna çevir.", "bad", 3600); return; }
      ready = st; PR.focus(); SFX.pop(); toast("Öbür kolun açıölçeri kestiği yerdeki sayıya dokun.", "", 3000); } });
  return setTask(Object.assign({}, base, {
    async onDown(p, e){ if (ready && TOOLS.tool === "protractor"){ const a = AN[k], r = readTap(p, a, ready);
        if (r !== "miss"){ if (r !== ready.zero){ SFX.bad(); H.fail(); toast(`Ters sıra! Kolun üstünde ${ready.zero === "inner" ? "kırmızı" : "mavi"} sıfır var; ${ready.zero === "inner" ? "kırmızı" : "mavi"} sayıları oku.`, "bad", 4200); return true; }
          ready = null; SFX.good(); fitTable(); temp(txt(`m(∠${a.n.join("")}) = ${a.m}°`, a.v.x - .4, a.v.y - .75, { size:42, italic:false, color:COL.green })); temp(ink({ t:"arc", c:a.v, r:.7, a0:a.a0, a1:a.a0 + a.m, color:COL.green, w:3 }));
          k++; bookNow(k);
          if (k === 1){ await talk("nadide", "Elli derece. Gönyenin içinde kalırdı, değil mi?"); await pageCard("Dar açı", "Ölçüsü 0°’den büyük, 90°’den küçük olan açı."); }
          if (k === 2){ await talk("nadide", "Yüz yirmi beş! Bu gönyeden taşar."); await pageCard("Geniş açı", "Ölçüsü 90°’den büyük, 180°’den küçük olan açı."); }
          if (k < 3){ setObj(`Açıölçerle ∠${AN[k].n.join("")}’yi ölç`); PR.show(true, { x:9, y:2 }, 0); return true; }
          PR.show(false); allow([]); temp(txt("∠ABC ≅ ∠RST", 7.2, 7.1, { size:48, italic:false, color:COL.blue }));
          await talk("algo", "Bir dakika! A B C ile R S T ikisi de elli derece. Biri yan yatmış ama ikisi aynı!"); await pageCard("Eş açılar", "Ölçüleri eşit olan açılar. Nasıl durduklarının önemi yok.");
          TASK.finish(); return true; } }
      return base.onDown.call(this, p, e); } }));
}

/* ---------- 2. the turning lighthouse: tam açı, doğru açı, derece ---------- */
function turnBeam(){
  clearBoard(); const F = { x:P.F.x, y:P.F.y }, A = { x:F.x + 3, y:F.y }; let sweep = 0, last = 0, stage = 0, prev = null, lab = null, beam = null;
  temp(txt("F", F.x - .55, F.y - .35, { size:50, italic:false, color:COL.red })); temp(dotI(A.x, A.y, COL.ink, 8)); temp(txt("A", A.x + .15, A.y + .45, { size:46, italic:false }));
  temp(seg(F, A, COL.ink, "ray", { w:4 }));
  book("Dönen fener", ["Işını çeyrek tur döndür.", "Yarım tur döndür.", "Tam tur döndür."], 0, "Fenerin ışığı bir ışındır: fenerden başlar, sonsuza gider. Işın başlangıç noktası çevresinde döndükçe bir açı oluşur.");
  setObj("Fener ışınını çeyrek tur döndür"); allow([]);
  const goals = [90, 180, 360], names = ["çeyrek", "yarım", "tam"];
  const drawBeam = () => { if (beam) unink(beam); if (prev) unink(prev); if (lab) unink(lab); const B = dirPt(F, sweep, 3); beam = ink({ t:"ray", a:F, b:B, color:COL.gold, w:5 });
    if (sweep > .5){ prev = ink({ t:"arc", c:F, r:1.1, a0:0, a1:Math.min(sweep, 359.9), color:COL.gold, fill:.14, w:3 }); const lp = dirPt(F, sweep / 2, 1.7); lab = ink({ t:"text", text:Math.round(sweep) + "°", p:{ x:lp.x - .3, y:lp.y }, color:COL.gold, size:44, italic:false }); } else { prev = lab = null; } };
  drawBeam();
  return setTask({
    onDown(p){ const B = dirPt(F, sweep, 3); if (dist(p, B) > 1.2 && lineDist(p, F, B) > .6) return false; this.dragging = true; last = deg(angOf(F, p)); return true; },
    onMove(p){ if (dist(p, F) < .3) return; const a = deg(angOf(F, p)); let d = a - last; if (d > 180) d -= 360; if (d < -180) d += 360; last = a; sweep = Math.max(0, Math.min(360, sweep + d)); const s5 = Math.round(sweep / 5) * 5; if (Math.abs(s5 - sweep) < 2.5) sweep = s5; drawBeam(); },
    async onUp(){ this.dragging = false; const want = goals[stage]; if (Math.abs(sweep - want) > 2){ if (sweep > 3){ SFX.bad(); toast(`Işın ${Math.round(sweep)}° döndü. ${names[stage][0].toUpperCase() + names[stage].slice(1)} tur ${want}° eder.${stage === 0 ? " Tam tur 360°; dörde böl!" : ""}`, "bad", 3600); } return; }
      sweep = want; drawBeam(); SFX.good(); allow([]); const s = stage; stage++; bookNow(stage);
      if (s === 0){ temp(ink({ t:"sq", c:F, a0:0, s:.45, color:COL.green })); temp(txt("m(∠AFB) = 90°", F.x + .6, F.y + 2.3, { size:44, italic:false, color:COL.green })); temp(dotI(F.x, F.y + 3, COL.green, 8)); temp(txt("B", F.x + .15, F.y + 3.4, { size:46, italic:false, color:COL.green }));
        await talk("nadide", "Çeyrek tur! Işın şimdi kuzeyi, B’yi gösteriyor."); await pageCard("Açının ölçüsü", "Köşe harfi ortada yazılır: ∠AFB. Ölçüsü m ile gösterilir: m(∠AFB) = 90°.");
        setObj("Şimdi yarım tur döndür"); }
      if (s === 1){ temp(dotI(F.x - 3, F.y, COL.blue, 8)); temp(txt("C", F.x - 3.4, F.y + .45, { size:46, italic:false, color:COL.blue })); temp(txt("m(∠AFC) = 180°", F.x - 3.6, F.y - .7, { size:44, italic:false, color:COL.blue }));
        await talk("algo", "Işın tam arkasına döndü! A ile C dümdüz bir çizgi oldu."); await pageCard("Doğru açı", "Kolları zıt yönlü iki ışın olan açı. Ölçüsü 180°."); setObj("Şimdi tam tur döndür"); }
      if (s === 2){ await talkAll([["nadide", "Tam tur! Işın başladığı yere döndü. Harezmi bu turu 360 eş parçaya bölmüş."], ["algo", "360 parça! Ben sadece 3 tanesini sayabildim, sonra uyudum."]]);
        await pageCard("Tam açı ve derece", "Bir ışının bir tam dönmesiyle oluşan açı tam açıdır: 360°. Tam açının 360 eş parçasından biri 1 derecedir (1°).");
        if (beam) unink(beam); if (prev) unink(prev); if (lab) unink(lab); temp(ink({ t:"arc", c:F, r:1.1, a0:0, a1:359.9, color:COL.gold, fill:.12, w:3 })); temp(txt("tam açı = 360°", F.x + .5, F.y - 1.6, { size:44, italic:false, color:COL.gold }));
        await seaScene(() => { nightTarget = .85; buildBeam(); shot(Wv(P.F.x - 4.5, P.F.y - 7, 6), Wv(P.F.x, P.F.y, 3)); }, async () => { SEA.beamSpin = true; F1L.lamp.emissiveIntensity = 2.5; await sleep(600); await talk("narr", "O gece Dönen Fener yıllar sonra ilk kez yeniden döndü. Işını her turda 360 dereceyi süpürüp kayalıkları tek tek aydınlattı."); await sleep(1500); }, 300);
        SEA.beamSpin = false; if (SEA.beam) SEA.beam.visible = false; nightTarget = 0; F1L.lamp.emissiveIntensity = .5;
        this.finish(); return; }
      allow([]); }
  });
}
function buildBeam(){ if (SEA.beam){ SEA.beam.visible = true; return; } const g = new THREE.Group(); const p = W(P.F.x, P.F.y); g.position.set(p.x, 1.2 + 9.5 + .75, p.z); sScene.add(g);
  const m = new THREE.Mesh(new THREE.ConeGeometry(2.4, 60, 24, 1, true), new THREE.MeshBasicMaterial({ color:0xfff1b0, transparent:true, opacity:.22, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending }));
  m.geometry.translate(0, -30, 0); m.rotation.z = Math.PI / 2; g.add(m); SEA.beam = g; }

/* ---------- 4. drawing a given angle: the hidden cove route ---------- */
function drawAngleTask(){
  clearBoard(); const H0 = { x:9.5, y:2, key:"H" }, E = { x:12.6, y:2 }; temp(dotI(H0.x, H0.y, COL.red, 10)); temp(txt("H", H0.x - .55, H0.y - .35, { size:50, italic:false, color:COL.red })); temp(seg(H0, E, COL.ink, "ray", { w:4 })); temp(dotI(E.x, E.y, COL.ink, 7)); temp(txt("E", E.x, E.y - .5, { size:46, italic:false }));
  const goals = [40, 115]; let k = 0, mark = null, stage = "prot";
  book("Gizli koyun rotası", ["[HE ışınından 40° dönerek rota çiz.", "Şimdi 115°’lik rotayı çiz."], 0, "Açıölçeri H’ye koy, sıfırı [HE kolunda tut. İstediğin dereceye bir işaret koy, sonra cetvelle H’den işaretin üstünden ışın çiz.");
  setObj("Açıölçerle 40°’yi işaretle"); allow(["protractor", "ruler"], ["ray"], "protractor"); PR.show(true, { x:6, y:2 }, 0);
  return setTask(Object.assign(protHandlers({ verts:() => [H0], kols:() => [0], onPlaced(st){ if (st.v && st.kol >= 0) PR.focus(); },
    onScale(a){ const st = PR.state({ verts:() => [H0], kols:() => [0] }); if (!st.v || st.kol < 0){ toast("Önce açıölçerin merkezini H’ye koy, sıfır çizgisini [HE’ye çakıştır.", "bad", 3200); SFX.bad(); return; }
      const reading = st.zero === "inner" ? Math.round(PR.inner(a)) : Math.round(180 - PR.inner(a)); const want = goals[k];
      if (mark) { unink(mark.d); unink(mark.l); } const pt = dirPt(H0, a, PR.R * .95); mark = { d:ink({ t:"dot", p:pt, r:9, color:COL.red }), l:ink({ t:"text", text:reading + "°", p:{ x:pt.x + .2, y:pt.y + .35 }, size:38, italic:false, color:COL.red }), pt, a };
      if (Math.abs(norm360(a) - want) > 1.5 && Math.abs(norm360(a) - (360 - want)) > 1.5){ SFX.bad(); toast(`İşaretin ${reading}° gösteriyor. ${want}° olmalı. Kolun üstündeki sıfırdan başlayan sırayı oku.`, "bad", 4200); return; }
      if (Math.abs(norm360(a) - want) > 1.5){ SFX.bad(); toast("Bu rota kayalara, güneye gidiyor! Açıyı [HE’nin öbür yanına, denize doğru aç.", "bad", 3600); return; }
      SFX.good(); fitTable(); stage = "ray"; allow(["ruler"], ["ray"], "ruler"); TOOLS.mode = "ray"; selectTool("ruler"); setObj("Cetvelle H’den işaretin üstünden ışın çiz"); },
  }), { rayFrom:H0,
    async onRay(a, b){ if (stage !== "ray") return; const o = seg(a, b, COL.gold, "ray"); const ang = norm360(deg(angOf(a, b))); if (Math.abs(ang - goals[k]) > 2){ SFX.bad(); toast("Işın, koyduğun işaretin tam üstünden geçmeli.", "bad"); await sleep(1100); fadeInk(o, 400); return; }
      unink(o); temp(seg(a, dirPt(a, goals[k], 9), COL.gold, "ray", { w:5 })); temp(ink({ t:"arc", c:H0, r:.8 + k * .3, a0:0, a1:goals[k], color:COL.gold, w:3 })); if (mark){ temp(mark.d); temp(mark.l); mark = null; }
      temp(txt(`m(∠EH${k ? "Y" : "X"}) = ${goals[k]}°`, H0.x + (k ? -4.4 : 1.6), H0.y + (k ? 3.2 : 2.6), { size:40, italic:false, color:COL.gold })); SFX.good(); k++; bookNow(k);
      if (k < 2){ stage = "prot"; allow(["protractor", "ruler"], ["ray"], "protractor"); PR.show(true, { x:6, y:2 }, 0); setObj("Açıölçerle 115°’yi işaretle");
        await talk("zehra", "Harika! İlk rota tamam. Koydaki ikinci kaya için de H E ışınından 115 derece dönmek gerekiyor."); return; }
      PR.show(false); allow([]);
      await seaScene(() => { shot(Wv(H0.x - 3, H0.y - 6, 7), Wv(H0.x + 2, H0.y + 4, 1)); SEA.kayik = boatObj("wc/boat-row-small", 3.2, "#2F8F4E"); SEA.kayik.position.copy(W(H0.x, H0.y)); },
        async () => { await sail(SEA.kayik, [H0, dirPt(H0, 40, 4.5)], 6); await talk("zehra", "Gördün mü? Tam kırk derece döndük, kayaların arasından süzülüp geçtik!"); }, 400);
      if (SEA.kayik) sScene.remove(SEA.kayik); this.finish(); } }));
}

/* ---------- 5. the clock tower: hands make angles ---------- */
function clockSheet(){ return new Promise(res => {
  const U = puzzleBox("Saat kulesi", "Yelkovan 12’de takılı kaldı. Ozan’ın istediği saate akrebi sürükle."); const { cv, ctx:x, info, row } = U;
  const C0 = { x:250, y:235 }, R0 = 175; let hr = 0; const goals = [{ t:"Pazar açılıyor: akrep ile yelkovan dik açı yapsın.", ok:h => h === 3 || h === 9, k:"dik" }, { t:"Akşam yemeği: kollar tam zıt yönde, doğru açı.", ok:h => h === 6, k:"doğru" }, { t:"Erken kahvaltı: kollar birbirine yakın, dar açı.", ok:h => [1, 2, 10, 11].includes(h), k:"dar" }, { t:"Öğle uykusu: kollar açık, geniş açı.", ok:h => [4, 5, 7, 8].includes(h), k:"geniş" }];
  let g = 0, drag = false; const H = hinter([[{ t:"Saat 12 ile saat 3 arası çeyrek turdur, yani 90 derece. Yarım tur 180 derece eder." }]]);
  const angOfH = h => { const d = (h % 12) * 30; return Math.min(d, 360 - d); };
  const draw = () => { paperFill(x, 720, 460); x.fillStyle = "#fbf2da"; x.strokeStyle = "#5a3418"; x.lineWidth = 8; x.beginPath(); x.arc(C0.x, C0.y, R0, 0, 7); x.fill(); x.stroke();
    x.fillStyle = "#3a2412"; x.font = "800 30px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; for (let h = 1; h <= 12; h++){ const a = rad(90 - h * 30); x.fillText(String(h), C0.x + Math.cos(a) * (R0 - 32), C0.y - Math.sin(a) * (R0 - 32)); }
    const am = rad(90), ah = rad(90 - hr * 30); const d = angOfH(hr);
    if (d > 0 && d < 180){ x.fillStyle = "rgba(255,182,72,.3)"; x.beginPath(); x.moveTo(C0.x, C0.y); const s = -am, e = -ah; const ccw = (hr % 12) > 6; x.arc(C0.x, C0.y, 60, s, e, ccw); x.closePath(); x.fill(); }
    x.lineCap = "round"; x.strokeStyle = "#1f4e8c"; x.lineWidth = 8; x.beginPath(); x.moveTo(C0.x, C0.y); x.lineTo(C0.x + Math.cos(am) * (R0 - 50), C0.y - Math.sin(am) * (R0 - 50)); x.stroke();
    x.strokeStyle = "#b3261e"; x.lineWidth = 12; x.beginPath(); x.moveTo(C0.x, C0.y); x.lineTo(C0.x + Math.cos(ah) * (R0 - 85), C0.y - Math.sin(ah) * (R0 - 85)); x.stroke();
    x.fillStyle = "#3a2412"; x.beginPath(); x.arc(C0.x, C0.y, 10, 0, 7); x.fill(); x.textBaseline = "alphabetic";
    x.textAlign = "left"; x.font = "800 30px 'Baloo 2', sans-serif"; x.fillStyle = "#5a3418"; x.fillText(`Saat ${hr || 12}:00`, 470, 120); x.font = "700 24px 'Baloo 2', sans-serif"; x.fillText(`Akrep ile yelkovan: ${d}°`, 470, 165);
    x.fillStyle = "#b3261e"; x.font = "800 24px 'Baloo 2', sans-serif"; const lines = (g < 4 ? goals[g].t : "Hepsi tamam!").split(" "); const words = (g < 4 ? "Ozan: “" + goals[g].t + "”" : "Saat kulesi çalışıyor!").split(" "); let line = "", yy = 230; x.font = "800 22px 'Baloo 2', sans-serif"; for (const w of words){ if (x.measureText(line + w).width > 230){ x.fillText(line, 460, yy); yy += 30; line = ""; } line += w + " "; } x.fillText(line, 460, yy);
    info.textContent = ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); if (Math.hypot(p.x - C0.x, p.y - C0.y) < R0 + 10){ drag = true; cv.onpointermove(e); } };
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); const a = deg(Math.atan2(-(p.y - C0.y), p.x - C0.x)); let h = Math.round((90 - a) / 30); h = ((h % 12) + 12) % 12; if (h !== hr){ hr = h; tone(1200, .03, "square", .04); draw(); } };
  cv.onpointerup = async () => { if (!drag) return; drag = false; if (g >= 4) return; if (goals[g].ok(hr)){ SFX.good(); g++; draw(); if (g === 4){ SFX.win(); info.textContent = "Saat kulesi yeniden çalışıyor!"; setTimeout(() => { U.close(); res(); }, 1800 / (window.__speed || 1)); } }
    else { const d = angOfH(hr); SFX.bad(); H.fail(); toast(`Saat ${hr || 12}:00’de açı ${d}°: bu ${d === 0 ? "bir açı bile oluşturmuyor" : d < 90 ? "dar" : d === 90 ? "dik" : d === 180 ? "doğru" : "geniş"} açı. İstenen: ${goals[g].k} açı.`, "bad", 3800); } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { set:h => { hr = h; drag = true; cv.onpointerup(); }, C0 }; }); }

/* ---------- 9. channels again: kesişen, çakışık, kesen ---------- */
function channelsTask(){
  clearBoard(); const B = (x, y, key, color) => ({ x, y, key, letter:key, color }); const K1 = B(1, 13.5, "K1", "#C2412D"), K2 = B(5, 10.5, "K2", "#C2412D"), Y1 = B(1, 8, "Y1", "#2F8F4E"), Y2 = B(7, 11, "Y2", "#2F8F4E");
  const Z1 = B(11, 6, "Z1", "#8a5a10"), Z2 = B(15, 3, "Z2", "#8a5a10"), V1 = B(5.4, 14.2, "V1", "#1f4e8c"), V2 = B(5.4, 7.2, "V2", "#1f4e8c"), W1 = B(2.5, 5, "W1", "#6b4bb0"), W2 = B(11.5, 14, "W2", "#6b4bb0");
  const all = [K1, K2, Y1, Y2, Z1, Z2, V1, V2, W1, W2]; all.forEach(b => { temp(pin(b.x, b.y, b.color, 1.2)); temp(txt(b.key, b.x + .3, b.y + .35, { size:32, italic:false, color:COL.ink })); });
  const X = lineX(K1, K2, Y1, Y2);
  book("Kanallar", ["Kırmızı ve yeşil kanalları çiz.", "Eski haritadaki sarı kanalı çiz.", "İki kanalı farklı noktalarda kesen bir kanal çiz."], 0, "Kesişen doğruların yalnız bir ortak noktası vardır. Bütün noktaları ortak olan doğrular çakışıktır.");
  setObj("Kırmızı ve yeşil kanalları çiz"); allow(["ruler"], ["line"], "ruler"); TOOLS.mode = "line"; selectTool("ruler"); let stage = 0, red = false, grn = false;
  return setTask({ snaps:() => all,
    async onSeg(a, b, kind, k1, k2){ const pk = [k1, k2].sort().join(); if (kind !== "line"){ SFX.bad(); toast("Kanallar doğru: cetvel doğru ayarında olmalı.", "bad"); return; }
      if (stage === 0){ if (pk === "K1,K2" && !red){ red = true; temp(seg(K1, K2, COL.red, "line", { w:5 })); SFX.good(); } else if (pk === "Y1,Y2" && !grn){ grn = true; temp(seg(Y1, Y2, COL.green, "line", { w:5 })); SFX.good(); } else { SFX.bad(); toast("Aynı renkteki iki şamandırayı birleştir.", "bad"); return; }
        if (red && grn){ stage = 1; bookNow(1); temp(ink({ t:"cross", p:X, color:COL.red, s:14 })); temp(txt("X", X.x + .25, X.y + .45, { size:42, italic:false, color:COL.red }));
          await talk("zehra", "İki kanal yalnızca X’te buluşuyor. Kayıklar en çok orada çarpışır!"); await pageCard("Kesişen doğrular", "Düzlemde yalnız bir ortak noktası olan doğrular."); await talk("zehra", "Şimdi eski haritadaki sarı kanalı da çiz, Z1’den Z2’ye. Bakalım nereye gidecek."); setObj("Sarı kanalı çiz: Z1 ve Z2"); } return; }
      if (stage === 1){ if (pk !== "Z1,Z2"){ SFX.bad(); toast("Sarı şamandıraları birleştir: Z1 ve Z2.", "bad"); return; } stage = 2; bookNow(2); const o = temp(seg(Z1, Z2, COL.gold, "line", { w:9, dash:[18, 12] })); SFX.good();
        await talk("algo", "Sarı kanal kırmızının tam üstüne oturdu! Eski haritayı çizen aynı kanalı iki kez çizmiş."); await pageCard("Çakışık doğrular", "Bütün noktaları ortak olan doğrular."); await talkAll([
          ["zehra", "Son olarak kırmızı ve yeşil kanalı farklı noktalarda kesen bir kanal lazım. Mavi mi, mor mu? Hangisi uygunsa onu çiz."]]); setObj("İki kanalı farklı noktalarda kesen kanalı çiz"); return; }
      if (stage === 2){ if (pk === "V1,V2"){ const o = seg(V1, V2, COL.grey, "line"); SFX.bad(); toast("Mavi kanal ikisini de aynı noktada, X’te kesiyor. Kesen, iki doğruyu farklı noktalarda kesmeli.", "bad", 4200); await sleep(1500); fadeInk(o, 400); return; }
        if (pk !== "W1,W2"){ SFX.bad(); toast("Mavi ya da mor şamandıraları birleştir.", "bad"); return; } stage = 3; bookNow(3); temp(seg(W1, W2, COL.blue, "line", { w:5 })); SFX.good();
        const p1 = lineX(W1, W2, K1, K2), p2 = lineX(W1, W2, Y1, Y2); temp(dotI(p1.x, p1.y, COL.blue, 10)); temp(dotI(p2.x, p2.y, COL.blue, 10));
        await talk("zehra", "Mor kanal ikisini de ayrı ayrı yerlerden kesiyor. Kayıklar artık iki yoldan da geçebilir."); await pageCard("Kesen", "İki doğruyu farklı birer noktada kesen üçüncü doğru."); allow([]); this.finish(); } } });
}

/* ---------- 10. the scissor bridge: four angles, ters açılar ---------- */
function bridgeSheet(){ return new Promise(async res => {
  const U = puzzleBox("Makaslı köprü", "Köprünün iki kolu kesişen iki doğru gibi. Mavi kolu ucundaki tutamaktan döndür, dört açıyı tabloda izle."); const { cv, ctx:x, info } = U;
  const O = { x:230, y:235 }; let th = 60, drag = false, lock = true; const H = hinter([[{ t:"Karşılıklı duran açılara bak: 1 ile 3, 2 ile 4." }]]);
  const vals = () => [th, 180 - th, th, 180 - th];
  const draw = () => { paperFill(x, 720, 460); x.lineCap = "round"; x.strokeStyle = "#7a4e2a"; x.lineWidth = 9; x.beginPath(); x.moveTo(O.x - 200, O.y); x.lineTo(O.x + 200, O.y); x.stroke();
    const d = { x:Math.cos(rad(th)), y:-Math.sin(rad(th)) }; x.strokeStyle = "#1f4e8c"; x.beginPath(); x.moveTo(O.x - d.x * 200, O.y - d.y * 200); x.lineTo(O.x + d.x * 200, O.y + d.y * 200); x.stroke();
    x.fillStyle = "#e08e2e"; x.beginPath(); x.arc(O.x + d.x * 200, O.y + d.y * 200, 14, 0, 7); x.fill();
    const v = vals(), starts = [0, th, 180, 180 + th]; const cl = ["rgba(31,78,140,.25)", "rgba(179,38,30,.25)", "rgba(31,78,140,.25)", "rgba(179,38,30,.25)"];
    starts.forEach((s, i) => { x.fillStyle = twins.includes(i) ? "rgba(255,182,72,.7)" : cl[i]; x.beginPath(); x.moveTo(O.x, O.y); x.arc(O.x, O.y, 52, -rad(s), -rad(s + v[i]), true); x.closePath(); x.fill(); const m = rad(s + v[i] / 2); x.fillStyle = "#3a2412"; x.font = "800 22px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(String(i + 1), O.x + Math.cos(m) * 74, O.y - Math.sin(m) * 74 + 8); });
    x.textAlign = "left"; x.font = "800 22px 'Baloo 2', sans-serif"; x.fillStyle = "#5a3418"; x.fillText("Açı    Ölçü", 470, 110); v.forEach((m, i) => { x.fillStyle = i % 2 ? "#b3261e" : "#1f4e8c"; x.fillText(`  ${i + 1}       ${Math.round(m)}°`, 470, 150 + i * 36); });
    x.fillStyle = "#5a3418"; x.font = "700 20px 'Baloo 2', sans-serif"; x.fillText(`Dar: ${v.filter(m => m < 90).length}  Dik: ${v.filter(m => m === 90).length}  Geniş: ${v.filter(m => m > 90).length}`, 470, 310); };
  let twins = []; const ev0 = e => { if (lock) return; const p = cvPos(cv, e); const d = { x:Math.cos(rad(th)), y:-Math.sin(rad(th)) }; if (Math.hypot(p.x - (O.x + d.x * 200), p.y - (O.y + d.y * 200)) < 50 || Math.hypot(p.x - (O.x - d.x * 200), p.y - (O.y - d.y * 200)) < 50) drag = true; }; cv.onpointerdown = ev0;
  cv.onpointermove = e => { if (!drag) return; const p = cvPos(cv, e); let a = deg(Math.atan2(-(p.y - O.y), p.x - O.x)); a = ((a % 180) + 180) % 180; a = Math.max(10, Math.min(170, Math.round(a / 5) * 5)); if (a !== th){ th = a; draw(); } };
  let onRel = null; cv.onpointerup = () => { if (!drag) return; drag = false; if (onRel) onRel(); };
  const waitFor = ok => new Promise(r => { onRel = () => { if (ok()){ onRel = null; r(); } }; });
  H.redraw = draw; draw();
  await talk("algo", "İddiaya var mısın? Kolu nasıl çevirirsen çevir, karşı karşıya duran 1 ile 3 hep eş kalacak!");
  const guess = await choose("Algo’nun iddiası:", ["Bence de haklı", "Bence yanılıyor", "Bakmadan bilemem"]);
  lock = false; info.textContent = "Köprü ayarı: mavi kolu döndür, 1 numaralı açı 40° olsun."; await waitFor(() => th === 40); SFX.good();
  info.textContent = "Hangi iki açı ikiz gibi hep aynı? Çizimde ikisine de dokun."; lock = true; await new Promise(r => { let first = -1; cv.onpointerdown = e => { const p = cvPos(cv, e); const a = norm360(deg(Math.atan2(-(p.y - O.y), p.x - O.x))); const r0 = Math.hypot(p.x - O.x, p.y - O.y); if (r0 > 120) return;
      const v = vals(), starts = [0, th, 180, 180 + th]; const i = starts.findIndex((s, j) => norm360(a - s) < v[j]); if (i < 0) return; if (first < 0){ first = i; SFX.pop(); twins = [i]; draw(); return; }
      if ((first + 2) % 4 === i){ twins = [first, i]; draw(); SFX.good(); r(); } else { SFX.bad(); H.fail(); toast("Bu ikisinin ölçüleri farklı. Tabloya bak: hangi sayılar aynı?", "bad", 2600); first = -1; twins = []; draw(); } }; });
  cv.onpointerdown = ev0; lock = false;
  await talk("algo", guess === 0 ? "Gördün mü? İddiayı birlikte kazandık!" : guess === 1 ? "Ha ha! İddiayı ben kazandım. Ölçünce gördük: hep eşitler." : "Akıllıca! Önce ölçtük, sonra karar verdik. Hep eşitler.");
  await pageCard("Ters açılar", "Kesişen iki doğru dört açı oluşturur. Kolları karşılıklı olarak zıt yönlü ışınlar olan açılara ters açılar denir; ölçüleri eşittir.");
  twins = []; info.textContent = "Gemi geçecek: köprünün kollarını dik aç!"; await waitFor(() => th === 90); SFX.good(); draw();
  await talk("ferhat", "Dört köşe de gönye gibi! Gemi rahatça geçti.");
  info.textContent = "Köprüyü kapat: kolu biraz yatır."; await waitFor(() => th !== 90); SFX.good();
  await pageCard("Kesişen iki doğru", "Dik kesişirlerse dört dik açı oluşur. Dik değilse her zaman iki dar ve iki geniş açı oluşur.");
  SFX.win(); U.close(); res(); }); }

/* ---------- 11. three channels through one point: six angles ---------- */
function threeSheet(){ return new Promise(async res => {
  const U = puzzleBox("Üç kanal bulmacası", "Üç kanal aynı noktada kesişiyor. Kanalları uçlarındaki tutamaklardan döndürerek istenen açıları oluştur."); const { cv, ctx:x, info } = U;
  const O = { x:230, y:235 }; let L = [0, 90, 135], drag = -1; const H = hinter([[{ t:"Üç doğrunun arasındaki altı açıyı düşün. Hepsinin dar olması için doğruları eşit aralıklarla yerleştir: aralarında 60 derece olsun." }], [{ t:"İki geniş açı için iki doğruyu birbirine yaklaştır, üçüncüsünü onların arasına koy." }], [{ t:"İki doğruyu dik yap, üçüncüsü dik açılardan birini ikiye bölsün." }]]);
  const six = () => { const a = [...L, ...L.map(v => v + 180)].map(norm360).sort((p, q) => p - q); return a.map((v, i) => { const n = a[(i + 1) % 6] + (i === 5 ? 360 : 0); return Math.round(n - v); }); };
  const goals = [{ t:"Altı kayığın hepsi dar bir kıyıya yanaşsın: altı açının hepsi dar olsun.", ok:s => s.every(v => v > 0 && v < 90) }, { t:"İki açı geniş, dördü dar olsun.", ok:s => s.filter(v => v > 90).length === 2 && s.filter(v => v < 90 && v > 0).length === 4 }, { t:"İki açı dik, dördü dar olsun.", ok:s => s.filter(v => v === 90).length === 2 && s.filter(v => v < 90 && v > 0).length === 4 }];
  let g = 0; const draw = () => { paperFill(x, 720, 460); const s = six(); const cols = ["#1f4e8c", "#2f8f4e", "#b3261e"];
    L.forEach((t, i) => { const d = { x:Math.cos(rad(t)), y:-Math.sin(rad(t)) }; x.strokeStyle = cols[i]; x.lineWidth = 7; x.lineCap = "round"; x.beginPath(); x.moveTo(O.x - d.x * 190, O.y - d.y * 190); x.lineTo(O.x + d.x * 190, O.y + d.y * 190); x.stroke(); x.fillStyle = "#e08e2e"; x.beginPath(); x.arc(O.x + d.x * 190, O.y + d.y * 190, 13, 0, 7); x.fill(); });
    const a = [...L, ...L.map(v => v + 180)].map(norm360).sort((p, q) => p - q); a.forEach((v, i) => { const m = rad(v + s[i] / 2); const k = s[i] < 90 ? "dar" : s[i] === 90 ? "dik" : "geniş"; x.fillStyle = k === "dar" ? "#2f8f4e" : k === "dik" ? "#1f4e8c" : "#b3261e"; x.font = "800 20px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(s[i] + "°", O.x + Math.cos(m) * 100, O.y - Math.sin(m) * 100 + 7); });
    x.textAlign = "left"; x.fillStyle = "#5a3418"; x.font = "800 22px 'Baloo 2', sans-serif"; x.fillText(g < 3 ? "Ustanın sınavı " + "I".repeat(g + 1) : "Hepsi tamam!", 450, 110); x.font = "700 18px 'Baloo 2', sans-serif"; if (g < 3) x.fillText(goals[g].t, 440, 145);
    x.fillText(`Dar: ${s.filter(v => v < 90).length}   Dik: ${s.filter(v => v === 90).length}   Geniş: ${s.filter(v => v > 90).length}`, 450, 200); info.textContent = ""; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); L.forEach((t, i) => { const d = { x:Math.cos(rad(t)), y:-Math.sin(rad(t)) }; for (const sg of [1, -1]) if (Math.hypot(p.x - (O.x + sg * d.x * 190), p.y - (O.y + sg * d.y * 190)) < 34) drag = i; }); };
  cv.onpointermove = e => { if (drag < 0) return; const p = cvPos(cv, e); let a = deg(Math.atan2(-(p.y - O.y), p.x - O.x)); a = ((Math.round(a / 5) * 5) % 180 + 180) % 180; if (L.some((v, i) => i !== drag && norm360(v) % 180 === a)) return; if (a !== L[drag]){ L[drag] = a; draw(); } };
  let onRel = null; cv.onpointerup = () => { if (drag < 0) return; drag = -1; if (onRel) onRel(); };
  H.redraw = draw; draw();
  await talk("nadide", "Üç kanal tek bir noktada buluşuyor; aralarında altı açı var. Ustalar çıraklarına bu altı açıyı üç farklı biçimde dizdirir.");
  for (g = 0; g < 3; g++){ draw(); await new Promise(r => { onRel = () => { if (goals[g].ok(six())){ onRel = null; r(); } }; }); SFX.good(); H.next(); }
  draw(); SFX.win(); await talk("nadide", "Üçünü de buldun. Artık sen de bir usta sayılırsın!"); await pageCard("Üç doğru, altı açı", "Aynı noktada kesişen üç doğru altı açı oluşturur. Altısı da dar olabilir; ikisi dik dördü dar ya da ikisi geniş dördü dar olabilir."); U.close(); res(); }); }

/* ---------- 12. final: the thief between two bearings ---------- */
function bearingTask(){
  clearBoard(); const G1 = { x:P.G1.x, y:P.G1.y, key:"G1" }, G2 = { x:P.G2.x, y:P.G2.y, key:"G2" }; const T = { x:7.31, y:11.37 };
  for (const g of [G1, G2]){ const n = { x:g.x, y:g.y + 3 }; temp(seg(g, n, COL.ink, "ray", { w:4, dash:[12, 8] })); temp(txt("K", n.x + .2, n.y + .2, { size:40, italic:false })); }
  temp(txt("Batı Gözcüsü: kuzeyle 35°, doğuya doğru", .5, 2.2, { size:34, color:COL.red, align:"left" })); temp(txt("Doğu Gözcüsü: kuzeyle 50°, batıya doğru", 9.6, 2.2, { size:34, color:COL.red, align:"left" }));
  book("Hırsızın izi", ["Batı Gözcüsü’nden 35°’lik yönü işaretle ve ışını çiz.", "Doğu Gözcüsü’nden 50°’lik yönü işaretle ve ışını çiz.", "İki ışının kesiştiği yeri işaretle."], 0, "Açıölçerin merkezini gözcü kulesine koy, sıfırı kuzeyi gösteren kesikli kola çakıştır. İstenen dereceyi işaretle.");
  const want = [{ g:G1, a:55 }, { g:G2, a:140 }]; let k = 0, stage = "prot", mark = null;
  setObj("Batı Gözcüsü’nden 35°’yi işaretle"); allow(["protractor", "ruler"], ["ray"], "protractor"); PR.show(true, { x:6, y:2 }, 0); MUSIC.play("night");
  return setTask(Object.assign(protHandlers({ verts:() => [want[k].g], kols:() => [90], onPlaced(st){ if (st.v && st.kol >= 0) PR.focus(); },
    onScale(a){ const st = PR.state({ verts:() => [want[k].g], kols:() => [90] }); if (!st.v || st.kol < 0){ SFX.bad(); toast("Önce açıölçerin merkezini gözcü kulesine koy, sıfırı kuzey koluna çakıştır.", "bad", 3400); return; }
      const reading = st.zero === "inner" ? Math.round(PR.inner(a)) : Math.round(180 - PR.inner(a)); const g = want[k].g, pt = dirPt(g, a, PR.R * .95);
      if (mark){ unink(mark.d); unink(mark.l); } mark = { d:ink({ t:"dot", p:pt, r:9, color:COL.red }), l:ink({ t:"text", text:reading + "°", p:{ x:pt.x + .2, y:pt.y + .35 }, size:36, italic:false, color:COL.red }) };
      if (Math.abs(norm360(a) - want[k].a) > 1.5){ SFX.bad(); const side = k === 0 ? "doğuya" : "batıya"; toast(Math.abs(angBetween(g, { x:g.x, y:g.y + 1 }, pt) - (k ? 50 : 35)) < 1.5 ? `Ölçü doğru ama yön yanlış: gözcü ${side} doğru dedi.` : `İşaretin kuzeyle ${Math.round(angBetween(g, { x:g.x, y:g.y + 1 }, pt))}° yapıyor. ${k ? 50 : 35}° olmalı.`, "bad", 4000); return; }
      SFX.good(); fitTable(); stage = "ray"; allow(["ruler"], ["ray"], "ruler"); TOOLS.mode = "ray"; selectTool("ruler"); setObj("Cetvelle gözcüden işaretin üstünden ışın çiz"); } }),
  { rayFromAt(){ return want[Math.min(k, 1)].g; },
    async onRay(a, b){ if (stage !== "ray") return; const o = seg(a, b, COL.gold, "ray"); if (Math.abs(norm360(deg(angOf(a, b))) - want[k].a) > 2){ SFX.bad(); toast("Işın, işaretin tam üstünden geçmeli.", "bad"); await sleep(1100); fadeInk(o, 400); return; }
      unink(o); temp(seg(a, dirPt(a, want[k].a, 12), COL.gold, "ray", { w:5 })); if (mark){ temp(mark.d); temp(mark.l); mark = null; } k++; bookNow(k); SFX.good();
      if (k < 2){ stage = "prot"; allow(["protractor", "ruler"], ["ray"], "protractor"); PR.show(true, { x:12, y:2 }, 0); setObj("Doğu Gözcüsü’nden 50°’yi işaretle"); return; }
      stage = "point"; PR.show(false); allow(["point"], null, "point"); setObj("İki ışının kesiştiği yeri işaretle"); await talk("nadide", "İki ışın bir noktada kesişiyor. Kara yelkenli tam orada!"); },
    async onPoint(p){ if (stage !== "point") return; if (dist(p, T) > .55){ SFX.bad(); const m = ink({ t:"cross", p, color:COL.red, s:10 }); toast("Bu nokta iki ışının ikisinin de üstünde değil.", "bad"); await sleep(900); fadeInk(m, 300); return; }
      stage = "done"; allow([]); SFX.win(); temp(ink({ t:"cross", p:T, color:COL.red, s:18 }));
      let th; await seaScene(() => { nightTarget = .75; th = boatObj("pk/ship-pirate-small", 7, "#1d1a2e", true); th.position.copy(W(T.x, T.y)); th.rotation.y = .6; shot(Wv(T.x - 3, T.y - 7, 7), Wv(T.x, T.y, 1)); },
        async () => { SFX.bell(); await talk("ferhat", "İşte orada! Kara yelkenli, tam iki ışının buluştuğu yerde!"); const s = sail(th, [{ x:T.x, y:T.y }, { x:T.x + 1, y:T.y + 2 }, { x:T.x + 2, y:T.y + 6 }], 9); await talk("narr", "Hırsız yine kaçtı, ama kaçarken güverteden bir şişe düştü. Şişenin içinde bir harita parçası vardı."); await s; }, 400);
      if (th) sScene.remove(th); nightTarget = 0; MUSIC.play("table"); this.finish(); } }));
}

/* ---------- the walk, run and boot ---------- */
const WALK2 = { start:[10, .2], npcs:[
  { id:"nadide", n:"mc/character-female-e", at:[8.5, -.55], face:0, lines:[["nadide", "Hoş geldin, genç haritacı. Ben Mercan, bu atölyenin ustasıyım. Harezmi usturlap denen alete bir kitap yazmıştı; biz hâlâ onun yolundan gidiyoruz."], ["nadide", "Usturlap gökteki yıldızların açısını ölçer. Açıyı bilen, yönünü asla kaybetmez."]] },
  { id:"ferhat", n:"mc/character-male-c", at:[11.4, .78], face:Math.PI, lines:[["ferhat", "Ben Doğu Gözcüsü’nde nöbet tutarım. Geçen gece kara bir yelkenli gördüm; dürbünümü kuzeye çevirdim, yelkenli kuzeyle tam bir açı yapıyordu."], ["ferhat", "Hangi açıyı söylemiştim? Unuttum. Ama açıölçerimiz olsaydı ölçerdik."]] },
  { id:"zehra", n:"mc/character-female-f", at:[14.3, -.7], face:-.6, lines:[["zehra", "Kayalıkların arasında kayıkla dolaşan tek kişi benim. Rotamı hep derecelerle söylerim: kırk derece sola, doksan derece sağa…"], ["zehra", "Biri gece fenerin dişlilerini bozmuş. Fener dönmezse kayalara çarpmak işten bile değil."]] },
  { id:"ozan", n:"mc/character-male-g", at:[4.2, .25], face:.4, lines:[["ozan", "Saat kulesinin akrebi kayıp! Hırsız almış. Yelkovan on ikide takılı kaldı."], ["ozan", "Saat bozulunca kasaba ne zaman yemek yiyeceğini bilmiyor. Çok kötü bir durum!"]] }],
  obj:"Kayalıklar köyünü dolaş", book:["Pusula köyünde", ["Usta Mercan (atölyenin önünde)", "Gözcü Güneş (rıhtımda)", "Kayıkçı Hanife (doğuda)", "Ozan (batıda)"]],
  intro:[["yusuf", "Ben tekneyi bağlayayım. Sen köye çık, insanlarla konuş. Hırsızı gören olmuş mu öğren."], ["algo", "Ünlemli olanlar konuşmak istiyor. Bu sefer dört kişi var, ayaklarını hazırla!"]],
  outro:[["algo", "Bozuk bir fener, kayıp bir akrep, unutulmuş bir açı… Hırsız bu adada da iş başında!"], ["nadide", "Atölyeye gel. Önce fenerimizi yeniden döndürmemiz lazım."]] };
const TASK_NAMES2 = ["Kayalıkların ağızları (dar, dik, geniş)", "Pusula köyü", "Dönen fener (tam açı, doğru açı, derece)", "Usturlap atölyesi (açıölçerle ölçme)", "Gizli koyun rotası (açı çizme)", "Saat kulesi", "Rüzgârgülü (komşu açılar)", "Yelken ve direk (tümler, bütünler)", "Kırık mozaik (360°)", "Kanallar (kesişen, çakışık, kesen)", "Makaslı köprü (ters açılar)", "Üç kanal bulmacası", "Hırsızın izi"];
async function arrival(){ await seaScene(() => { const b = boatObj("pk/ship-medium", 8.5, "#2F7DD1", true); SEA.arr = b; b.position.copy(W(9, 15)); shot(Wv(5, 4, 9), Wv(9, 9, 1)); },
    async () => { const s = sail(SEA.arr, dockPath([{ x:9, y:15 }, { x:11, y:10.5 }, { x:11, y:5 }, { x:10, y:2 }]), 8); await talkAll([["narr", "Üç gün sonra Deniz Kaptan’ın teknesiyle Pusula Kayalıkları’na vardık. Sivri kayalar denizden mızrak gibi yükseliyordu."], ["yusuf", "Bu kayaların arasından ancak açıyı bilen geçer. Kimi geçidin ağzı dar, kimi geniş."]]); await s; }, 500);
  if (SEA.arr) sScene.remove(SEA.arr); }
async function run2(){
  const start = window.__startAt || window.__resume || 0; ACTIVE = "table"; await fade(false, 300);
  const steps = [
    async () => { if (!start) await arrival(); await talkAll([["yusuf", "Teknem şişman bir tekne. Her geçide sığmaz. Gönyeyi ağızlara tutup bak, sonra tekneyi götür."]]); setObj("Kayalıkların arasından geç"); await rocksSheet();
      await talkAll([["yusuf", "Oh be! Tek çizik yok."], ["narr", "Tekne geniş ağızlı geçitten süzülüp Pusula köyünün rıhtımına yanaştı."]]); },
    () => walkScene(WALK2),
    async () => { await talkAll([["nadide", "Dönen Fener’in dişlileri bozulmuş. Işını elle döndürüp ayar yapacağız. Işının ucundaki tutamaktan tut ve yavaşça döndür."]]); return turnBeam(); },
    async () => { await talkAll([["nadide", "Şimdi atölyenin en kıymetli aletini tanı: açıölçer. Açıları derece cinsinden ölçmeye yarar. Harezmi’nin usturlabının küçük bir kardeşi."], ["algo", "Kırmızı sayılar, mavi sayılar… Hangisini okuyacağını sıfır söyler!"]]); await pageCard("Açıölçer", "Açıları derece cinsinden ölçer. Merkezi köşeye, sıfır çizgisi bir kola; sonra o koldaki sıfırdan başlayan sıra okunur."); return measureTask(); },
    async () => { await talkAll([["zehra", "Gizli koya kayıkla gideceğiz. Ama rotayı ben söyleyeceğim, sen çizeceksin. H noktasından, H E ışınından 40 derece dönerek."]]); return drawAngleTask(); },
    async () => { await talkAll([["ozan", "Saat kulesine hoş geldin! Akrebi yeni yaptık ama nereye takacağımızı şaşırdık. Bana yardım eder misin?"]]); setObj("Saat kulesini onar"); await clockSheet();
      await seaScene(() => { shot(Wv(12.6, -5.5, 4), Wv(12.6, -1.2, 9)); if (CLOCK){ CLOCK.h.rotation.z = 0; } }, async () => { for (let k = 0; k <= 20; k++){ if (CLOCK) CLOCK.h.rotation.z = -Math.PI * k / 20; await sleep(40); } SFX.bell(); await talk("ozan", "Saat altı! Akrep ile yelkovan zıt yönlerde: doğru açı. Kasaba yine yemeğini zamanında yiyecek!"); }, 400); },
    async () => { await talkAll([["nadide", "Hırsız tavandaki rüzgârgülünün taşlarını da düşürmüş. Taşlar yerine oturmazsa rüzgârı okuyamayız."]]); setObj("Rüzgârgülünü onar"); return windSheet(); },
    async () => { await talkAll([["zehra", "Kayığımın takozlarını da çalmışlar! Takozsuz direk sallanır, yelken uçar gider."]]); setObj("Kayığı denize hazırla"); return sailSheet(); },
    async () => { await talkAll([["nadide", "Hırsız atölyenin önündeki mozaiği de kırmış! Yerine koyacağımız taşların açısını bilmeliyiz."]]); setObj("Kırık mozaiği onar"); return mosaicSheet(); },
    async () => { await talkAll([["zehra", "Kayalıkların kanallarını haritaya çizelim. Kayıkçılar hangi kanalın nerede kesiştiğini bilmeli."]]); return channelsTask(); },
    async () => { await talkAll([["ferhat", "Köyün iki yakasını makaslı köprü bağlar. Hırsız köprünün ayarını bozmuş, açılarını düzeltelim."]]); setObj("Makaslı köprü"); return bridgeSheet(); },
    async () => { await talkAll([["nadide", "Son bir bulmaca: üç kanal aynı noktada kesişiyor. Ustalar çıraklarını bununla sınar."]]); setObj("Üç kanal bulmacası"); return threeSheet(); },
    async () => { await talkAll([["narr", "O gece iki gözcü kulesinden aynı anda ışık işareti geldi."], ["ferhat", "Kara yelkenli görüldü! Batı Gözcüsü kuzeyle 35 derece, doğuya doğru diyor. Ben de kuzeyle 50 derece, batıya doğru görüyorum."], ["nadide", "Açıölçeri al. İki yönü haritaya çiz; ışınların kesiştiği yer, hırsızın yeri."]]); return bearingTask(); }
  ];
  for (let i = start; i < steps.length; i++){ $("#hintslot").innerHTML = "";
    if (i === start && window.__resumeSub){ RESUME_SUB = window.__resumeSub; window.__resumeSub = 0; } else SAVE.sub = 0;
    SAVE.step = i; TOTAL_STEPS = steps.length; if (!window.__startAt) saveGame(i > 0);
    TELE.start(i); await steps[i](); TELE.end(); }
  await finale2(); }
async function finale2(){ setObj("Pusula Kayalıkları tamam!");
  await talkAll([["nadide", "Haritanın parçasına bak: üstünde kocaman bir kule ve çevresinde üçgenler, dörtgenler var."], ["yusuf", "Kule Adası! Orada her bina çokgenlerden yapılmış derler."], ["narr", "Parçanın arkasında yine o iki harf vardı: S. H. Bir de not: “Açını buldun, telsizci. Bakalım köşelerini sayabilecek misin?”"]]);
  SAVE.step = TOTAL_STEPS; saveGame(false); try { const s1 = JSON.parse(localStorage.getItem("hs_save") || "{}"); s1.done = [...new Set([...(s1.done || []), 1, 2])]; localStorage.setItem("hs_save", JSON.stringify(s1)); } catch(e){}
  MUSIC.play("title"); SFX.win(); const m = $("#modal"); m.innerHTML = ""; const box = el("div", { cls:"box" });
  box.append(el("h1", {}, (PLAYER.name ? PLAYER.name + ", " : "") + "Pusula Kayalıkları tamamlandı!"), el("h2", {}, "Artık açıları ölçebiliyor ve çizebiliyorsun."),
    el("ul", {}, el("li", {}, "Tam açı 360°, doğru açı 180°, dik açı 90°."), el("li", {}, "Dar açı 90°’den küçük, geniş açı 90° ile 180° arasında."), el("li", {}, "Açıölçer: merkez köşeye, sıfır bir kola, sıfırdan başlayan sırayı oku."), el("li", {}, "Tümler toplamı 90°, bütünler toplamı 180°; ters açılar eştir."), el("li", {}, "Bir noktanın çevresindeki açılar toplamı 360°.")),
    el("div", { cls:"row" }, el("button", { cls:"btn", type:"button", on:{ click:() => FE.report() } }, "Oyun raporu"), el("button", { cls:"btn", type:"button", on:{ click:() => { location.href = "ada1.html"; } } }, "Ana menü")));
  m.append(box); m.hidden = false; }
async function boot2(){
  FE.splash(); try { await Promise.race([Promise.all([document.fonts.load("700 40px Caveat"), document.fonts.load("800 20px 'Baloo 2'")]), sleep(3000)]); } catch(e){}
  await loadModels(f => FE.progress(f * .92)); drawBase(); redraw(); buildProps(); buildTools(); buildBook3D(); buildSea(); buildProt(); PR.show(false); FE.progress(.96); renderAvatars(); setHero(PLAYER.h);
  if (PLAYER.name) PEOPLE.ben.n = PLAYER.name;
  document.querySelector("#chapter .c1").innerHTML = "<i></i>2. ADA<i></i>"; document.querySelector("#chapter .c2").textContent = "Pusula Kayalıkları"; document.querySelector("#chapter .c3").textContent = "Açılar";
  $("#intro").hidden = true; document.body.classList.remove("inintro"); ACTIVE = "table"; onResize(); applySettings(); requestAnimationFrame(tick);
  book("", ["“Açıyı bilen yönünü kaybetmez.”"], -1, "Harezmi");
  const q = new URLSearchParams(location.search); const g = q.get("gorev"); if (g !== null){ window.__resume = +g; window.__resumeSub = 0; } else if (q.has("devam") && SAVE.step >= 0){ window.__resume = Math.min(SAVE.step, TASK_NAMES2.length - 1); window.__resumeSub = SAVE.sub || 0; }
  if (window.__auto || window.__startAt){ $("#loading").hidden = true; $("#fade").style.opacity = 0; run(); return; }
  await FE.hideSplash(); $("#fade").style.opacity = 0; audio(); MUSIC.play("table"); await FE.chapter(); run(); }
