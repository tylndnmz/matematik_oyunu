(() => {
"use strict";
const ISLAND = /*@@ISLAND@@*/1;
const SK = k => ISLAND === 1 ? k : k + ISLAND;
const $ = s => document.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms / (window.__speed || 1)));
const C = c => new THREE.Color(c).convertSRGBToLinear();
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) { if (n === "on") for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f); else if (n === "cls") e.className = v; else e.setAttribute(n, v); } for (const c of k) e.append(c); return e; };
const fmt = n => (Math.round(n * 10) / 10).toString().replace(".", ",");
function mulberry(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = mulberry(20261206);
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const snapH = v => Math.round(v * 2) / 2;
const hex = n => "#" + n.toString(16).padStart(6, "0");

/* =================== the archipelago (map coordinates: 1 kare = 1 deniz mili, x doğu, y kuzey) =================== */
const MW = 18, MH = 15;
const P = ISLAND === 4 ? { F:{ x:14.5, y:11 }, F1:{ x:14.5, y:11 }, F2:{ x:-99, y:-99 }, KK:{ x:-99, y:-99 } } : ISLAND === 5 || ISLAND === 6 ? { F1:{ x:-99, y:-99 }, F2:{ x:-99, y:-99 }, F:{ x:-99, y:-99 }, KK:{ x:-99, y:-99 } } : ISLAND === 3 ? { K1:{ x:3, y:6 }, K2:{ x:9, y:6 }, K3:{ x:11, y:4.5 }, K4:{ x:17, y:4.5 }, S:{ x:9, y:11 }, F1:{ x:3, y:6 }, F2:{ x:9, y:6 }, F:{ x:9, y:11 }, KK:{ x:-99, y:-99 } } : ISLAND === 2 ? { F:{ x:9, y:8 }, G1:{ x:2.5, y:4.5 }, G2:{ x:15.5, y:4.5 }, F1:{ x:9, y:8 }, F2:{ x:15.5, y:4.5 }, KK:{ x:-99, y:-99 } } : /*P1*/{ F1:{ x:4, y:4 }, KK:{ x:12, y:4 }, F2:{ x:13, y:8 }, A:{ x:8, y:4 }, B:{ x:16, y:4 }, C:{ x:8, y:9 }, PK:{ x:10, y:12 } };
const ISL = ISLAND === 4 ? [
  { id:"F", x:14.5, y:11, r:1.0, kind:"light", name:"Eski Fener" }, { id:"S1", x:4, y:10, r:1.3, kind:"site", name:"Martı Adası" }, { id:"S2", x:9, y:7, r:.8, kind:"site", name:"Midye Adacığı" },
  { id:"c1", x:7.5, y:12.8, r:.7, kind:"cliff" }, { id:"c2", x:1.4, y:5.5, r:.55, kind:"cliff" }, { id:"c3", x:16.5, y:6, r:.6, kind:"cliff" }
] : ISLAND === 5 ? [
  { id:"S1", x:4, y:9.5, r:1.3, kind:"site", name:"Baharat Adacığı" }, { id:"S2", x:14, y:10.5, r:1.4, kind:"site", name:"Zeytinlik" }, { id:"S3", x:9.5, y:6, r:.9, kind:"site", name:"İncir Adacığı" },
  { id:"c1", x:9, y:12.8, r:.7, kind:"cliff" }, { id:"c2", x:1.3, y:5.2, r:.55, kind:"cliff" }, { id:"c3", x:16.6, y:5.6, r:.6, kind:"cliff" }
] : ISLAND === 6 ? [
  { id:"T1", x:13.5, y:9.5, r:1.6, kind:"salt", name:"Tuz Adacığı" }, { id:"S1", x:4.5, y:10.5, r:1.2, kind:"site", name:"Martı Adası" },
  { id:"c1", x:8.5, y:7, r:.6, kind:"cliff" }, { id:"c2", x:1.4, y:6, r:.55, kind:"cliff" }, { id:"c3", x:16.4, y:5.2, r:.6, kind:"cliff" }, { id:"c4", x:8, y:12.6, r:.7, kind:"cliff" }
] : ISLAND === 3 ? [
  { id:"K1", x:3, y:6, r:.75, kind:"keep", name:"Kızıl Kule" }, { id:"K2", x:9, y:6, r:.75, kind:"keep", name:"Mavi Kule" },
  { id:"K3", x:11, y:4.5, r:.7, kind:"keep", name:"Batı Kulesi" }, { id:"K4", x:17, y:4.5, r:.7, kind:"keep", name:"Doğu Kulesi" },
  { id:"S", x:9, y:11, r:1.1, kind:"site", name:"Yeni Kale" },
  { id:"h1", x:3.4, y:12.6, r:.7, kind:"cliff" }, { id:"h2", x:15.2, y:12.8, r:.8, kind:"cliff" }, { id:"h3", x:1.2, y:9.4, r:.55, kind:"cliff" }, { id:"h4", x:16.6, y:8.6, r:.55, kind:"cliff" }
] : ISLAND === 2 ? [
  { id:"F", x:9, y:8, r:.9, kind:"light", name:"Dönen Fener" },
  { id:"G1", x:2.5, y:4.5, r:.75, kind:"tower", name:"Batı Gözcüsü" },
  { id:"G2", x:15.5, y:4.5, r:.75, kind:"tower", name:"Doğu Gözcüsü" },
  { id:"c1", x:4.5, y:11, r:.9, kind:"cliff", name:"Testere Kayalar" },
  { id:"c2", x:13.5, y:12, r:1, kind:"cliff", name:"Üç Diş" },
  { id:"c3", x:5.5, y:6.5, r:.55, kind:"cliff" },
  { id:"c4", x:12.5, y:6.2, r:.6, kind:"cliff" },
  { id:"c5", x:16.6, y:9.2, r:.6, kind:"cliff" },
  { id:"c6", x:1.4, y:8.6, r:.6, kind:"cliff" },
  { id:"c7", x:9.8, y:13.6, r:.5, kind:"cliff" }
] : [
  { id:"F1", x:4, y:4, r:.9, kind:"light", name:"Büyük Fener" },
  { id:"KK", x:12, y:4, r:1, kind:"rock", name:"Kartal Kayası" },
  { id:"F2", x:13, y:8, r:.8, kind:"light", name:"Kuzey Fener" },
  { id:"A", x:8, y:4, r:.8, kind:"green", erased:true },
  { id:"B", x:16, y:4, r:.8, kind:"green", erased:true },
  { id:"C", x:8, y:9, r:.8, kind:"green", erased:true },
  { id:"Mercan", x:1, y:6, r:.65, kind:"village", name:"Mercan" },
  { id:"Sünger", x:7, y:7, r:.65, kind:"village", name:"Sünger" },
  { id:"Tuz", x:11, y:2, r:.55, kind:"village", name:"Tuz" },
  { id:"Kumru", x:14, y:6, r:.65, kind:"village", name:"Kumru" },
  { id:"d1", x:16.3, y:11.6, r:.9, kind:"green", erased:true },
  { id:"d2", x:17.1, y:7.1, r:.6, kind:"green" },
  { id:"d3", x:1.5, y:2.3, r:.5, kind:"green" }
];
const VILL = ISLAND >= 2 ? [] : [{ x:1, y:6, n:"Mercan" }, { x:7, y:7, n:"Sünger" }, { x:2.2, y:.4, n:"Değirmen", home:true }, { x:11, y:2, n:"Tuz" }, { x:14, y:6, n:"Kumru" }];
const HOME = [[1.4, 1], [5, 1], [15, 1], [16.6, .3], [17.2, -2.5], [12, -4.5], [6, -4.6], [1.2, -3.4], [.4, -.6]];
const ISLETS = ISL.map(i => ({ x:i.x, y:i.y, r:i.r, name:i.kind === "rock" ? i.name : i.kind === "village" ? i.name + " köyü" : i.name || null }));
for (const i of ISL){ i.shape = []; const n = 14; for (let k = 0; k < n; k++){ const a = k / n * Math.PI * 2; i.shape.push([Math.cos(a) * i.r * (1 + (R() - .5) * .34), Math.sin(a) * i.r * (1 + (R() - .5) * .34)]); } }
function onLand(p){ if (p.y < 1.05 && p.x > .5 && p.x < 17) return true; return ISLETS.some(i => dist(p, i) <= i.r + .05); }

/* geometry helpers */
function segDist(p, a, b){ const dx = b.x - a.x, dy = b.y - a.y; const L = dx * dx + dy * dy || 1e-9; let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / L; t = Math.max(0, Math.min(1, t)); return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); }
function lineDist(p, a, b){ const dx = b.x - a.x, dy = b.y - a.y; return Math.abs((p.x - a.x) * dy - (p.y - a.y) * dx) / (Math.hypot(dx, dy) || 1e-9); }
function lineX(a, b, c, d){ const r = { x:b.x - a.x, y:b.y - a.y }, s = { x:d.x - c.x, y:d.y - c.y }; const den = r.x * s.y - r.y * s.x; if (Math.abs(den) < 1e-9) return null; const t = ((c.x - a.x) * s.y - (c.y - a.y) * s.x) / den; return { x:a.x + t * r.x, y:a.y + t * r.y }; }
function circX(c1, r1, c2, r2){ const d = dist(c1, c2); if (d > r1 + r2 || d < Math.abs(r1 - r2) || d === 0) return []; const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d); const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const mx = c1.x + a * (c2.x - c1.x) / d, my = c1.y + a * (c2.y - c1.y) / d; return [{ x:mx + h * (c2.y - c1.y) / d, y:my - h * (c2.x - c1.x) / d }, { x:mx - h * (c2.y - c1.y) / d, y:my + h * (c2.x - c1.x) / d }]; }

/* =================== renderer =================== */
const canvas = $("#gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, powerPreference:"high-performance" });
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color:C(c), roughness:.85, metalness:0, flatShading:true }, o));
function put(geo, m, x, y, z, parent, shadow = true){ const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (shadow){ o.castShadow = true; o.receiveShadow = true; } parent.add(o); return o; }
let ACTIVE = "table";

/* =================== models =================== */
const MODELS = {};
const MODEL_LIST = ISLAND === 4 ? ["wc/boat-tug-b", "wc/boat-row-small", "wc/boat-fishing-small", "wc/buoy", "wc/buoy-flag", "pk/ship-pirate-small", "pk/ship-medium", "pk/ship-large", "pk/ship-small", "pk/barrel", "pk/crate", "pk/chest", "pk/structure-platform-dock", "pk/mast-ropes", "ft/tree", "ft/tree-high-round", "ft/lantern", "mc/character-female-c", "mc/character-female-b", "mc/character-male-f", "mc/character-male-d", "mc/character-male-b", "mc/character-male-c", "mc/character-female-e", "mc/character-male-g", "mc/character-male-e", "mc/character-female-a", "nk/rock_largeA", "nk/rock_largeB", "nk/rock_largeC", "nk/rock_tallA", "nk/rock_tallB", "nk/stone_tallA", "nk/stone_largeA", "nk/cliff_large_rock", "nk/cliff_top_rock", "nk/grass_large", "nk/rock_largeD", "nk/rock_tallC", "nk/rock_tallE", "nk/stone_tallB", "fd/bag"] : ISLAND === 5 ? ["wc/boat-tug-b", "wc/boat-row-small", "wc/buoy", "wc/buoy-flag", "pk/ship-pirate-small", "pk/ship-medium", "pk/barrel", "pk/crate", "pk/chest", "pk/structure-platform-dock", "ft/tree", "ft/tree-high-round", "ft/lantern", "ft/stall-red", "mc/character-female-c", "mc/character-female-b", "mc/character-male-f", "mc/character-male-d", "mc/character-male-b", "nk/rock_largeA", "nk/rock_largeB", "nk/rock_largeC", "nk/rock_tallA", "nk/rock_tallB", "nk/stone_tallA", "nk/stone_largeA", "nk/cliff_large_rock", "nk/cliff_top_rock", "nk/grass_large", "nk/rock_largeD", "nk/rock_tallC", "nk/rock_tallE", "nk/stone_tallB", "nk/plant_bush", "nk/plant_bushLarge", "nk/flower_redA", "nk/flower_yellowA", "nk/tree_pineRoundA", "ft/stall", "ft/stall-green", "ft/cart", "ft/banner-red", "mc/character-male-e", "fd/apple", "fd/orange", "fd/watermelon", "fd/pumpkin", "fd/bread", "fd/cheese", "fd/fish", "fd/grapes", "fd/lemon", "fd/eggplant", "fd/cabbage", "fd/bottle-oil", "fd/barrel", "fd/bag"] : ISLAND === 6 ? ["wc/boat-tug-b", "wc/boat-row-small", "wc/buoy", "wc/buoy-flag", "pk/ship-pirate-small", "pk/ship-medium", "pk/barrel", "pk/crate", "pk/chest", "pk/structure-platform-dock", "ft/tree", "ft/tree-high-round", "ft/lantern", "ft/stall-red", "mc/character-female-c", "mc/character-female-b", "mc/character-male-f", "mc/character-male-d", "mc/character-male-b", "nk/rock_largeA", "nk/rock_largeB", "nk/rock_largeC", "nk/rock_tallA", "nk/rock_tallB", "nk/stone_tallA", "nk/stone_largeA", "nk/cliff_large_rock", "nk/cliff_top_rock", "nk/grass_large", "nk/rock_largeD", "nk/rock_tallC", "nk/rock_tallE", "nk/stone_tallB", "nk/plant_bush", "nk/plant_bushLarge", "nk/flower_redA", "nk/flower_yellowA", "nk/tree_pineRoundA", "ft/windmill", "nk/fence_simple", "mc/character-female-f", "fd/bag"] : ISLAND === 3 ? ["wc/boat-tug-b", "wc/boat-row-small", "wc/buoy", "wc/buoy-flag", "pk/ship-pirate-small", "pk/ship-medium", "pk/barrel", "pk/crate", "pk/chest", "pk/structure-platform-dock", "ft/tree", "ft/tree-high-round", "ft/lantern", "ft/stall-red", "mc/character-female-c", "mc/character-female-b", "mc/character-male-f", "mc/character-male-d", "mc/character-male-b", "mc/character-male-a", "mc/character-worker", "mc/character-female-a", "nk/rock_largeA", "nk/rock_largeB", "nk/rock_largeC", "nk/rock_tallA", "nk/rock_tallB", "nk/stone_tallA", "nk/stone_largeA", "nk/cliff_large_rock", "nk/cliff_top_rock", "nk/grass_large", "nk/rock_largeD", "nk/rock_tallC", "nk/rock_tallE", "nk/stone_tallB", "ck/tower-square-base", "ck/tower-square-mid-windows", "ck/tower-square-top-roof", "ck/tower-hexagon-base", "ck/tower-hexagon-mid", "ck/tower-hexagon-top", "ck/tower-hexagon-roof", "ck/wall", "ck/gate", "ck/flag", "ck/flag-pennant", "ck/bridge-draw", "hx/stone", "hx/grass"] : ISLAND === 2 ? ["wc/boat-tug-b", "wc/boat-fishing-small", "wc/boat-row-small", "wc/buoy", "wc/buoy-flag", "pk/ship-pirate-small", "pk/ship-medium", "pk/barrel", "pk/crate", "pk/chest", "pk/tower-watch", "pk/tower-complete-large", "pk/mast-ropes", "pk/ship-wreck", "pk/structure-platform-dock", "ft/tree", "ft/tree-high-round", "ft/lantern", "ft/stall-red", "mc/character-female-c", "mc/character-female-b", "mc/character-male-f", "mc/character-male-d", "mc/character-female-d", "mc/character-male-b", "mc/character-female-e", "mc/character-female-f", "mc/character-male-c", "mc/character-male-g", "mc/aid-glasses", "nk/cliff_large_rock", "nk/cliff_top_rock", "nk/rock_largeA", "nk/rock_largeB", "nk/rock_largeC", "nk/rock_largeD", "nk/rock_tallA", "nk/rock_tallB", "nk/rock_tallC", "nk/rock_tallE", "nk/stone_tallA", "nk/stone_tallB", "nk/stone_largeA", "nk/grass_large", "nk/plant_bush", "nk/flower_redA", "nk/tree_pineRoundA", "nk/statue_obelisk"] : ["wc/boat-tug-b", "wc/boat-fishing-small", "wc/boat-row-small", "wc/buoy", "wc/buoy-flag", "pk/ship-pirate-small", "ft/tree", "ft/tree-high-round", "pk/rocks-a", "pk/rocks-b", "pk/barrel", "pk/crate", "mc/character-male-a", "ft/stall-red", "wc/boat-sail-a", "pk/ship-medium", "mc/character-female-c", "mc/character-female-d", "mc/character-male-b", "mc/character-male-f", "mc/character-female-b", "mc/character-male-d", "mc/character-worker", "mc/character-female-a", "mc/character-male-e", "pk/chest", "pk/structure-platform-dock", "ft/lantern", "fu/rugRound", "fu/bookcaseOpen", "fu/books", "fu/lampRoundFloor", "fu/cardboardBoxClosed", "fu/cardboardBoxOpen", "fu/bear", "fu/chair", "fu/sideTableDrawers", "fu/radio", "fu/coatRackStanding"];
if (ISLAND === 1) for (const n of ["hi/Bookshelf", "hi/Shelf_Large", "hi/Drawer_4", "hi/Drawer_2", "hi/Couch_Small1", "hi/Light_Floor2", "hi/Table_RoundSmall", "hi/Chair_2", "hi/Stool", "hi/Carpet_Round", "hi/Carpet_1", "hi/Houseplant_3", "hi/Light_CeilingSingle", "hi/Column_SquareSmall", "pk/barrel", "qp/Prop_Bottle_1", "qp/UI_Paper", "qp/Prop_Anchor", "qp/Weapon_Lute", "qp/Prop_Coins", "qp/Prop_Bucket"]) if (!MODEL_LIST.includes(n)) MODEL_LIST.push(n);
for (const n of ["wc/boat-sail-a", "wc/boat-sail-b", "wc/boat-fishing-small", "wc/boat-row-small", "nk/tree_palm", "nk/tree_palmBend", "nk/tree_palmTall", "nk/tree_palmDetailedTall", "nk/tree_palmDetailedShort", "nk/tree_palmShort", "nk/plant_bushDetailed", "nk/plant_flatTall", "nk/grass_leafsLarge", "nk/plant_bush", "nk/grass_leafs", "nk/flower_redB", "nk/flower_yellowB", "nk/flower_purpleA", "nk/rock_smallA", "nk/rock_smallC", "nk/plant_flatShort", "nk/log"]) if (!MODEL_LIST.includes(n)) MODEL_LIST.push(n);
const MODEL_ALIAS = { "mc/character-female-a":"qc/Worker_Female", "mc/character-female-b":"qc/OldClassy_Female", "mc/character-female-c":"qc/Chef_Female", "mc/character-female-d":"qc/Doctor_Female_Old", "mc/character-female-e":"qc/Suit_Female", "mc/character-female-f":"qc/Casual2_Female",
  "mc/character-male-a":"qc/OldClassy_Male", "mc/character-male-b":"qc/Pirate_Male", "mc/character-male-c":"qc/Doctor_Male_Old", "mc/character-male-d":"qc/Worker_Male", "mc/character-male-e":"qc/Suit_Male", "mc/character-male-f":"qc/Casual2_Male", "mc/character-male-g":"qc/Chef_Male", "mc/character-worker":"qc/BlueSoldier_Male" };
const SKINS = ["#f3cfa8", "#e8b88e", "#d19a6c", "#b97d52", "#8e5a3a", "#f6d8b8"];
for (const n of ["qc/Casual_Female", "qc/Casual3_Female", "qc/Casual_Male", "qc/Casual3_Male"]) if (!MODEL_LIST.includes(n)) MODEL_LIST.push(n);
const HI_RECOLOR = { White:"#b47a44", Couch_Blue:"#3d6fa6", Cushin:"#c9543a", Wood:"#8a5530", Wood_Light:"#c08a52", Wood_Dark:"#5a3520", Grey:"#7a6a58", LightMetal:"#c9a14a" };
const NK_RECOLOR = { grass:"#62c23c", leafsGreen:"#45b23a", leafsDark:"#2f8f35", dirt:"#a8835c", woodBark:"#9a6238" };
let MXA = null;
function attachMX(){ if (!MXA) return; const san = THREE.PropertyBinding.sanitizeNodeName;
  for (const n in MODELS){ if (!(MODEL_ALIAS[n] || n).startsWith("qc/")) continue; const M = MODELS[n]; if (M.mx) continue; M.mx = 1;
    for (const [nm, d] of Object.entries(MXA)){ const one = d.t.length < 2, t = one ? [0, .5] : d.t, tr = [];
      for (const [b, q] of Object.entries(d.q)) tr.push(new THREE.QuaternionKeyframeTrack(san(b) + ".quaternion", t, one ? q[0].concat(q[0]) : q.flat()));
      if (d.hp && d.hp.length && /sitting|kneeling|picking/.test(nm)){ const h0 = d.hp[0], hp = d.hp.map(v => [h0[0], /climb/.test(nm) ? h0[1] : v[1], h0[2]]); tr.push(new THREE.VectorKeyframeTrack(san("Hips") + ".position", t, one ? hp[0].concat(hp[0]) : hp.flat())); }
      M.anims.push(new THREE.AnimationClip("mx-" + nm, -1, tr)); } } }
window.__mxPlay = (nm) => { setIntroSet("B"); IV.mode = null; anim(IS.girlB, "mx-" + nm); const kp = IS.girlB.getWorldPosition(new THREE.Vector3()); icam([kp.x + 2.2, kp.y + 1.2, kp.z + 2.6], [kp.x, kp.y + .7, kp.z], true); };
function loadModels(onP){
  if (!THREE.GLTFLoader) return Promise.resolve();
  const L = new THREE.GLTFLoader(); let done = 0;
  const mxP = ISLAND === 1 ? fetch("models/mx/anims.json").then(r => r.json()).then(d => { MXA = d; }).catch(() => {}) : Promise.resolve();
  return Promise.race([new Promise(r => setTimeout(r, 60000)), Promise.all([mxP].concat(MODEL_LIST.map(n => new Promise(res => L.load("models/" + (MODEL_ALIAS[n] || n) + ".json", g => {
    g.scene.traverse(o => { if (o.isMesh){ o.castShadow = true; o.receiveShadow = true; if (o.material && !n.startsWith("ph/")) o.material.metalness = 0; if (n.startsWith("nk/")) for (const mm of [].concat(o.material)){ const rc = NK_RECOLOR[mm.name]; if (rc) mm.color.copy(C(rc)); }
      if (n.startsWith("hi/")) for (const mm of [].concat(o.material)){ const rc = HI_RECOLOR[mm.name]; if (rc) mm.color.copy(C(rc)); }
      if ((MODEL_ALIAS[n] || n).startsWith("qc/")){ o.frustumCulled = false; let hsh = 0; for (const ch of n) hsh = (hsh * 31 + ch.charCodeAt(0)) >>> 0; for (const mm of [].concat(o.material)){ mm.metalness = 0; mm.roughness = .8; if (mm.name === "Skin") mm.color.copy(C(SKINS[hsh % SKINS.length])); if (mm.name === "Face") mm.visible = false; } } } });
    if ((MODEL_ALIAS[n] || n).startsWith("qc/")){ lookColor(g.scene, MODEL_ALIAS[n] || n); (g.animations || []).forEach(a => a.tracks = a.tracks.filter(t => !/^Head\.scale/.test(t.name))); }
    MODELS[n] = { scene:g.scene, box:new THREE.Box3().setFromObject(g.scene), anims:g.animations || [] }; onP(++done / MODEL_LIST.length); res();
  }, undefined, () => { onP(++done / MODEL_LIST.length); res(); })))))]).then(() => { try { attachMX(); } catch(e){ console.error("MX", e && e.stack); } });
}
const SWAY = [], OBST = []; window.__OBST = OBST;
const blocked = (p, r = .9) => { for (const o of OBST){ const dx = p.x - o.x, dz = p.z - o.z; if (dx * dx + dz * dz < (o.r + r) * (o.r + r)) return true; } return false; };
function model(n, o = {}){ const m = MODELS[n]; if (!m) return null; const s = (n.startsWith("mc/") || n.startsWith("qc/")) && THREE.SkeletonUtils ? THREE.SkeletonUtils.clone(m.scene) : m.scene.clone(); const sz = m.box.getSize(new THREE.Vector3());
  const sc = o.len ? o.len / sz.z : o.h ? o.h / sz.y : o.w ? o.w / sz.x : 1; s.scale.setScalar(sc); if (o.ry) s.rotation.y = o.ry; if (n.startsWith("nk/tree_palm") || n.startsWith("nk/plant_") || n.startsWith("nk/grass_")) SWAY.push({ o:s, ph:Math.random() * 6.28, a:n.startsWith("nk/tree_palm") ? .045 : .09 }); return s; }

/* ===================================================================================
   PART 1 — THE MAP TABLE (loncadaki harita masası)
   =================================================================================== */
const tScene = new THREE.Scene(); window.__tScene = tScene; tScene.background = C("#140d08");
const tCam = new THREE.PerspectiveCamera(30, 1, 1, 400);
const YMIN = -3; const CW = 2048, S = 88, MX = 232, MY = 150, CH = MY + (MH - YMIN) * S + 110;          /* canvas px per kare, margins */
const PW = 40, PH = PW * CH / CW;                                  /* parchment size in world units */
const m2c = (x, y) => ({ x:MX + x * S, y:MY + (MH - y) * S });
const c2m = (px, py) => ({ x:(px - MX) / S, y:MH - (py - MY) / S });
const curl = (u, v) => { const cu = Math.max(0, Math.abs(u - .5) * 2 - .82) / .18, cv = Math.max(0, Math.abs(v - .5) * 2 - .82) / .18; return .55 * cu * cu + .35 * cv * cv + .5 * cu * cv; };
const PAPER_Y = .12;
function m2t(x, y, h = 0){ const c = m2c(x, y); const u = c.x / CW, v = 1 - c.y / CH; return new THREE.Vector3(-PW / 2 + u * PW, PAPER_Y + curl(u, v) + h, -PH / 2 + (1 - v) * PH); }
const KT = S / CW * PW;   /* one kare in table world units */

/* --- table lights --- */
tScene.add(new THREE.HemisphereLight(0xffe6c4, 0x2a1a0e, .38));
if (THREE.RoomEnvironment){ try { const pm = new THREE.PMREMGenerator(renderer); tScene.environment = pm.fromScene(new THREE.RoomEnvironment(), .04).texture; } catch(e){} }
const win = new THREE.DirectionalLight(0xffe2b0, 1.25); win.position.set(-30, 46, -22); win.castShadow = true; win.shadow.mapSize.set(2048, 2048);
Object.assign(win.shadow.camera, { left:-40, right:40, top:40, bottom:-40, near:5, far:140 }); win.shadow.bias = -.0005; win.shadow.radius = 4; tScene.add(win);
const candle = new THREE.PointLight(0xff9a45, .9, 60, 1.6); candle.position.set(PW / 2 + 5, 7, -PH / 2 + 2); tScene.add(candle);

/* --- wood table --- */
function woodTex(){ const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 1024; const x = cv.getContext("2d");
  const planks = 5; for (let p = 0; p < planks; p++){ const y0 = p * 1024 / planks; const base = [96 + R() * 18, 60 + R() * 10, 34 + R() * 8];
    x.fillStyle = `rgb(${base[0]|0},${base[1]|0},${base[2]|0})`; x.fillRect(0, y0, 1024, 1024 / planks);
    for (let i = 0; i < 70; i++){ const yy = y0 + R() * 1024 / planks; x.strokeStyle = `rgba(${R() < .5 ? "40,22,10" : "150,100,60"},${.05 + R() * .12})`; x.lineWidth = .6 + R() * 2.2; x.beginPath(); x.moveTo(0, yy);
      for (let xx = 0; xx <= 1024; xx += 32) x.lineTo(xx, yy + Math.sin(xx * .01 + i) * 3 + (R() - .5) * 2); x.stroke(); }
    if (R() < .7){ const kx = R() * 1024, ky = y0 + 30 + R() * (1024 / planks - 60); for (let k = 8; k > 0; k--){ x.strokeStyle = `rgba(40,20,8,${.06 + k * .015})`; x.lineWidth = 1.5; x.beginPath(); x.ellipse(kx, ky, k * 7, k * 2.6, 0, 0, Math.PI * 2); x.stroke(); } }
    x.fillStyle = "rgba(20,10,4,.6)"; x.fillRect(0, y0, 1024, 3); }
  const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
let tableBox; { const t = woodTex(); t.repeat.set(2, 2); const tb = tableBox = put(new THREE.BoxGeometry(110, 3, 84), new THREE.MeshStandardMaterial({ map:t, roughness:.62, metalness:0 }), 0, -1.5, 0, tScene); tb.castShadow = false; }

/* --- parchment: base art --- */
const base = document.createElement("canvas"); base.width = CW; base.height = CH;
const disp = document.createElement("canvas"); disp.width = CW; disp.height = CH;
const dctx = disp.getContext("2d");
const paperTex = new THREE.CanvasTexture(disp); paperTex.encoding = THREE.sRGBEncoding; paperTex.anisotropy = 8;
function paperOutline(x){ /* slightly irregular, worn edge */ x.beginPath(); const pts = []; const n = 60;
  for (let i = 0; i < n; i++){ const t = i / n; pts.push([40 + t * (CW - 80) + (R() - .5) * 6, 36 + (R() - .5) * 12]); }
  for (let i = 0; i < n; i++){ const t = i / n; pts.push([CW - 36 + (R() - .5) * 12, 40 + t * (CH - 80)]); }
  for (let i = 0; i < n; i++){ const t = i / n; pts.push([CW - 40 - t * (CW - 80) + (R() - .5) * 6, CH - 36 + (R() - .5) * 12]); }
  for (let i = 0; i < n; i++){ const t = i / n; pts.push([36 + (R() - .5) * 12, CH - 40 - t * (CH - 80)]); }
  pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); }
function blobPath(x, i, grow = 0){ const cx = m2c(i.x, i.y); const pts = i.shape.map(([dx, dy]) => { const l = Math.hypot(dx, dy) || 1; return [cx.x + (dx + dx / l * grow) * S, cx.y - (dy + dy / l * grow) * S]; });
  x.beginPath(); const n = pts.length; for (let k = 0; k <= n; k++){ const p = pts[k % n], q = pts[(k + 1) % n]; const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; k ? x.quadraticCurveTo(p[0], p[1], mx, my) : x.moveTo(mx, my); } x.closePath(); }
function homePath(x, grow = 0){ x.beginPath(); HOME.forEach(([hx, hy], k) => { const c = m2c(hx, hy - grow * (hy >= 1 ? -1 : 1) * 0 + (hy >= .9 ? grow : 0)); k ? x.lineTo(c.x, c.y) : x.moveTo(c.x, c.y); }); x.closePath(); }
const INK_C = "#3a2412";
function drawBase(){
  const x = base.getContext("2d"); x.clearRect(0, 0, CW, CH);
  x.save(); paperOutline(x); x.clip();
  /* paper body */
  let g = x.createRadialGradient(CW * .45, CH * .45, 200, CW / 2, CH / 2, CW * .7); g.addColorStop(0, "#efdfb4"); g.addColorStop(.7, "#e3cb94"); g.addColorStop(1, "#b98d52");
  x.fillStyle = g; x.fillRect(0, 0, CW, CH);
  for (let i = 0; i < 9000; i++){ x.fillStyle = `rgba(${R() < .5 ? "120,80,40" : "255,250,230"},${R() * .07})`; x.fillRect(R() * CW, R() * CH, 1 + R() * 3, 1 + R() * 3); }
  for (let i = 0; i < 14; i++){ const sx = R() * CW, sy = R() * CH, sr = 40 + R() * 160; const sg = x.createRadialGradient(sx, sy, sr * .2, sx, sy, sr); sg.addColorStop(0, "rgba(140,90,40,0)"); sg.addColorStop(.85, `rgba(140,90,40,${.05 + R() * .08})`); sg.addColorStop(1, "rgba(140,90,40,0)"); x.fillStyle = sg; x.beginPath(); x.arc(sx, sy, sr, 0, 7); x.fill(); }
  /* folds */
  [[CW / 2, 0, CW / 2, CH], [0, CH / 2, CW, CH / 2]].forEach(([a, b, c, d]) => { x.strokeStyle = "rgba(90,60,30,.12)"; x.lineWidth = 6; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); x.strokeStyle = "rgba(255,248,225,.25)"; x.lineWidth = 3; x.beginPath(); x.moveTo(a + 4, b + 4); x.lineTo(c + 4, d + 4); x.stroke(); });
  /* sea wash inside the frame */
  const f0 = m2c(0, MH), f1 = m2c(MW, YMIN);
  x.fillStyle = "rgba(92,128,132,.10)"; x.fillRect(f0.x, f0.y, f1.x - f0.x, f1.y - f0.y);
  x.save(); x.beginPath(); x.rect(f0.x, f0.y, f1.x - f0.x, f1.y - f0.y); x.clip();
  /* coast ripples then land */
  const lands = ISL.filter(i => i.id !== "KK" && i.kind !== "cliff");
  for (const gr of [.42, .3, .18]){ x.strokeStyle = `rgba(58,36,18,${.10 + (.42 - gr) * .5})`; x.lineWidth = 2; for (const i of lands){ blobPath(x, i, gr); x.stroke(); } homePath(x, gr); x.stroke(); }
  /* home island */
  homePath(x); x.fillStyle = "#d8c08a"; x.fill(); x.save(); homePath(x); x.clip(); x.fillStyle = "rgba(110,140,70,.30)"; x.fillRect(0, 0, CW, CH);
  x.strokeStyle = "rgba(58,36,18,.13)"; x.lineWidth = 2; for (let k = -CH; k < CW; k += 14){ x.beginPath(); x.moveTo(k, CH); x.lineTo(k + CH, 0); x.stroke(); } x.restore();
  homePath(x); x.strokeStyle = INK_C; x.lineWidth = 3.4; x.stroke();
  for (const i of lands){ blobPath(x, i); x.fillStyle = "#dcc58e"; x.fill(); x.save(); blobPath(x, i, -.12); x.fillStyle = i.kind === "village" ? "rgba(150,140,80,.35)" : "rgba(105,140,65,.34)"; x.fill(); x.restore(); blobPath(x, i); x.strokeStyle = INK_C; x.lineWidth = 3; x.stroke(); }
  /* rock */
  for (const RK of ISL.filter(i => i.id === "KK" || i.kind === "cliff")){ const c = m2c(RK.x, RK.y); const rs = RK.r; x.fillStyle = "#b8a98c"; x.strokeStyle = INK_C; x.lineWidth = 2.6;
    for (let k = 0; k < 9; k++){ const a = k * 2.4, d = (k % 3) * 22; const px = c.x + Math.cos(a) * d * rs, py = c.y + Math.sin(a) * d * .7 * rs; const s = (26 + (k % 4) * 7) * Math.max(.6, rs); x.beginPath(); x.moveTo(px - s, py + s * .5); x.lineTo(px - s * .2, py - s * .9); x.lineTo(px + s * .4, py - s * .3); x.lineTo(px + s, py + s * .5); x.closePath(); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(px - s * .2, py - s * .9); x.lineTo(px, py + s * .5); x.stroke(); } }
  /* icons */
  const tree = (px, py, s = 1) => { x.strokeStyle = INK_C; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py); x.lineTo(px, py - 14 * s); x.stroke(); x.fillStyle = "rgba(80,110,50,.55)"; x.beginPath(); x.arc(px, py - 20 * s, 9 * s, 0, 7); x.fill(); x.stroke(); };
  const hut = (px, py, s = 1) => { x.fillStyle = "#efe2c0"; x.strokeStyle = INK_C; x.lineWidth = 2.2; x.fillRect(px - 10 * s, py - 14 * s, 20 * s, 14 * s); x.strokeRect(px - 10 * s, py - 14 * s, 20 * s, 14 * s); x.fillStyle = "#b5583a"; x.beginPath(); x.moveTo(px - 13 * s, py - 14 * s); x.lineTo(px, py - 26 * s); x.lineTo(px + 13 * s, py - 14 * s); x.closePath(); x.fill(); x.stroke(); };
  const tower = (px, py) => { x.strokeStyle = INK_C; x.lineWidth = 2.6; x.fillStyle = "#f1e6cc"; x.beginPath(); x.moveTo(px - 13, py); x.lineTo(px - 8, py - 62); x.lineTo(px + 8, py - 62); x.lineTo(px + 13, py); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = "#b5422e"; for (let k = 0; k < 2; k++){ const y1 = py - 14 - k * 24; x.beginPath(); x.moveTo(px - 12 + k * 2, y1); x.lineTo(px - 10 + k * 2, y1 - 11); x.lineTo(px + 10 - k * 2, y1 - 11); x.lineTo(px + 12 - k * 2, y1); x.closePath(); x.fill(); x.stroke(); }
    x.fillStyle = "#f4c04a"; x.beginPath(); x.arc(px, py - 70, 8, 0, 7); x.fill(); x.stroke(); x.lineWidth = 1.6; for (let k = 0; k < 8; k++){ const a = k / 8 * Math.PI * 2; x.beginPath(); x.moveTo(px + Math.cos(a) * 13, py - 70 + Math.sin(a) * 13); x.lineTo(px + Math.cos(a) * 22, py - 70 + Math.sin(a) * 22); x.stroke(); } };
  for (const i of ISL){ const c = m2c(i.x, i.y);
    if (i.kind === "light" || i.kind === "tower" || i.kind === "keep") tower(c.x, c.y + 18);
    if (i.kind === "green"){ tree(c.x - 18, c.y + 10, 1); tree(c.x + 14, c.y + 4, .9); if (i.r > .7) tree(c.x - 2, c.y - 12, .8); }
    if (i.kind === "village"){ hut(c.x - 13, c.y + 10, .9); hut(c.x + 13, c.y + 4, .8); } }
  { const v = m2c(2.2, .4); hut(v.x - 12, v.y + 8, .9); hut(v.x + 12, v.y + 2, .8); }
  for (const [tx, ty] of [[3.2, -.6], [4.6, -1.8], [12.6, -1.2], [14.2, -.4], [13, -2.6], [6.4, -.3], [10.8, -.5]]){ const c = m2c(tx, ty); hut(c.x, c.y, .9); }
  /* the guild hall with its dome */
  { const c = m2c(8.5, -1.3); x.fillStyle = "#efe2c0"; x.strokeStyle = INK_C; x.lineWidth = 2.6; x.fillRect(c.x - 70, c.y - 40, 140, 40); x.strokeRect(c.x - 70, c.y - 40, 140, 40); x.fillStyle = "#6f9aa3"; x.beginPath(); x.arc(c.x, c.y - 40, 30, Math.PI, 0); x.fill(); x.stroke(); x.beginPath(); x.moveTo(c.x, c.y - 70); x.lineTo(c.x, c.y - 86); x.stroke(); }
  /* quay: a straight stone line */
  { const a = m2c(5, 1), b = m2c(15, 1); x.strokeStyle = INK_C; x.lineWidth = 7; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); x.lineWidth = 2; for (let k = 5.5; k < 15; k += .5){ const c = m2c(k, 1); x.beginPath(); x.moveTo(c.x, c.y - 4); x.lineTo(c.x, c.y + 8); x.stroke(); } }
  /* erased places: rubbed grey patches */
  const smudge = (mx, my, w, h) => { const c = m2c(mx, my); for (let k = 0; k < 60; k++){ x.fillStyle = `rgba(${R() < .5 ? "250,245,232" : "160,150,135"},${.04 + R() * .07})`; x.beginPath(); x.ellipse(c.x + (R() - .5) * w * S, c.y + (R() - .5) * h * S, 10 + R() * 34, 6 + R() * 18, R(), 0, 7); x.fill(); }
    x.strokeStyle = "rgba(58,36,18,.18)"; x.lineWidth = 1.5; for (let k = 0; k < 6; k++){ x.beginPath(); x.moveTo(c.x + (R() - .5) * w * S, c.y + (R() - .5) * h * S); x.lineTo(c.x + (R() - .5) * w * S, c.y + (R() - .5) * h * S); x.stroke(); } };
  if (ISLAND === 1){ smudge(8, 2.8, 1.8, .8); smudge(16, 2.8, 1.6, .8); smudge(8, 7.8, 1.8, .8); smudge(16.3, 10.4, 1.6, .8); smudge(10, 12, 2.4, 1.6); smudge(5.5, 9.5, 1.6, .9); }
  /* grid */
  for (let gx = 0; gx <= MW; gx++){ const a = m2c(gx, YMIN), b = m2c(gx, MH); x.strokeStyle = gx % 5 ? "rgba(70,45,20,.2)" : "rgba(70,45,20,.36)"; x.lineWidth = gx % 5 ? 1.4 : 2.2; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
  for (let gy = YMIN; gy <= MH; gy++){ const a = m2c(0, gy), b = m2c(MW, gy); x.strokeStyle = gy % 5 ? "rgba(70,45,20,.2)" : "rgba(70,45,20,.36)"; x.lineWidth = gy % 5 ? 1.4 : 2.2; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
  /* wave marks */
  x.strokeStyle = "rgba(58,36,18,.16)"; x.lineWidth = 1.6;
  for (let k = 0; k < 70; k++){ const p = { x:R() * MW, y:1.4 + R() * (MH - 1.4) }; if (ISL.some(i => dist(p, i) < i.r + .6)) continue; const c = m2c(p.x, p.y); x.beginPath(); x.moveTo(c.x - 16, c.y); x.quadraticCurveTo(c.x - 8, c.y - 7, c.x, c.y); x.quadraticCurveTo(c.x + 8, c.y + 7, c.x + 16, c.y); x.stroke(); }
  x.restore();
  /* labels */
  const lab = (t, mx, my, s = 40, rot = 0, col = INK_C) => { const c = m2c(mx, my); x.save(); x.translate(c.x, c.y); x.rotate(rot); x.font = `italic 700 ${s}px Caveat, cursive`; x.textAlign = "center"; x.textBaseline = "middle"; x.lineWidth = 7; x.strokeStyle = "rgba(240,225,185,.85)"; x.strokeText(t, 0, 0); x.fillStyle = col; x.fillText(t, 0, 0); x.restore(); };
  if (ISLAND === 4){ lab("Eski Fener", 14.5, 11 - 1.35, 40); lab("Martı Adası", 4, 10 - 1.6, 38); lab("Midye Adacığı", 9, 7 - 1.1, 34); lab("Telsiz Kulesi", 8.5, -2.25, 34); }
  else if (ISLAND === 5){ lab("Baharat Adacığı", 4, 9.5 - 1.6, 38); lab("Zeytinlik", 14, 10.5 - 1.7, 38); lab("İncir Adacığı", 9.5, 6 - 1.2, 36); lab("Büyük Pazar", 8.5, -2.25, 34); }
  else if (ISLAND === 6){ lab("Tuz Adacığı", 13.5, 9.5 - 1.9, 38); lab("Martı Adası", 4.5, 10.5 - 1.5, 38); lab("Tuz Havuzları", 12.6, -2.6, 34); }
  else if (ISLAND === 3){ lab("Kızıl Kule", 3, 6 - 1.05, 38); lab("Mavi Kule", 9, 6 - 1.05, 38); lab("Batı Kulesi", 11, 4.5 - 1.0, 36); lab("Doğu Kulesi", 17, 4.5 - 1.0, 36); lab("Yeni Kale Adası", 9, 11 - 1.55, 40); lab("Altıgen Meydan", 8.5, -2.05, 34); }
  else if (ISLAND === 2){ lab("Dönen Fener", 9, 8 - 1.2, 42); lab("Batı Gözcüsü", 2.5, 4.5 - 1.05, 38); lab("Doğu Gözcüsü", 15.5, 4.5 - 1.05, 38); lab("Testere Kayalar", 4.5, 11 - 1.25, 38); lab("Üç Diş", 13.5, 12 - 1.35, 38); lab("Usturlap Atölyesi", 8.5, -2.05, 34); lab("Saat Kulesi", 12.6, -1.85, 30); }
  else { lab("Büyük Fener", 4, 4 - .9 - .3, 42); lab("Kartal Kayası", 12, 4 - .78, 42); lab("Kuzey Fener", 13, 8 - .8 - .3, 40); }
  VILL.forEach(v => { const i = ISL.find(q => q.name === v.n); if (v.n === "Tuz") lab("Tuz köyü", v.x + 1.25, v.y, 34); else lab(v.n + " köyü", v.x, v.y - (i ? i.r + .3 : .75), 34); });
  lab(ISLAND === 4 ? "FENER LİMANI" : ISLAND === 6 ? "TUZLA ADASI" : ISLAND === 5 ? "PAZAR ADASI" : ISLAND === 3 ? "KULE ADASI" : ISLAND === 2 ? "PUSULA KAYALIKLARI" : "HARİTACILAR ADASI", 9.5, ISLAND >= 2 ? -3.2 : -2.55, 50, 0, "#5a3418"); lab("Rıhtım", 14.2, 1.45, 30);
  /* frame with a chart scale band */
  x.strokeStyle = INK_C; x.lineWidth = 3; x.strokeRect(f0.x, f0.y, f1.x - f0.x, f1.y - f0.y);
  const band = 18; x.strokeRect(f0.x - band, f0.y - band, f1.x - f0.x + band * 2, f1.y - f0.y + band * 2);
  x.fillStyle = INK_C; for (let k = 0; k < MW; k++) if (k % 2 === 0){ const c = m2c(k, 0); x.fillRect(c.x, f1.y + 2, S, band - 4); x.fillRect(c.x, f0.y - band + 2, S, band - 4); }
  for (let k = YMIN; k < MH; k++) if ((k - YMIN) % 2 === 0){ const c = m2c(0, k + 1); x.fillRect(f0.x - band + 2, c.y, band - 4, S); x.fillRect(f1.x + 2, c.y, band - 4, S); }
  x.font = "700 26px 'Baloo 2', sans-serif"; x.fillStyle = "rgba(58,36,18,.8)"; x.textAlign = "center"; x.textBaseline = "middle";
  /* title */
  x.font = "italic 700 66px Caveat, cursive"; x.fillStyle = "#4a2a12"; x.fillText("Harezmi’nin Haritası", CW / 2, 64);
  x.font = "italic 600 34px Caveat, cursive"; x.fillStyle = "rgba(74,42,18,.75)"; x.fillText(ISLAND === 4 ? "Fener Denizi · her kare bir deniz mili" : ISLAND === 6 ? "Tuz Denizi · her kare bir deniz mili" : ISLAND === 5 ? "Tüccarlar Denizi · her kare bir deniz mili" : ISLAND === 3 ? "Kuleler Denizi · her kare bir deniz mili" : ISLAND === 2 ? "Pusula Denizi · her kare bir deniz mili" : "Haritacılar Denizi · her kare bir deniz mili", CW / 2, 106);
  /* compass rose */
  { const c = m2c(17.1, 14.05); x.save(); x.translate(c.x, c.y); const R0 = 62;
    x.strokeStyle = INK_C; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, R0 * .78, 0, 7); x.stroke(); x.beginPath(); x.arc(0, 0, R0 * .7, 0, 7); x.stroke();
    for (let k = 0; k < 8; k++){ x.save(); x.rotate(k * Math.PI / 4); const L = k % 2 ? R0 * .62 : R0; x.beginPath(); x.moveTo(0, -L); x.lineTo(k % 2 ? 7 : 11, 0); x.lineTo(0, 0); x.closePath(); x.fillStyle = k === 0 ? "#a8321e" : INK_C; x.fill();
      x.beginPath(); x.moveTo(0, -L); x.lineTo(k % 2 ? -7 : -11, 0); x.lineTo(0, 0); x.closePath(); x.fillStyle = "#f1e3c0"; x.fill(); x.stroke(); x.restore(); }
    x.font = "italic 700 34px Caveat, cursive"; x.fillStyle = "#a8321e"; x.fillText("K", 0, -R0 - 18); x.restore(); }
  x.restore();
  /* burnt edge */
  x.save(); paperOutline(x); x.lineWidth = 26; x.strokeStyle = "rgba(90,52,20,.35)"; x.stroke(); x.lineWidth = 8; x.strokeStyle = "rgba(60,32,12,.45)"; x.stroke(); x.restore();
}

/* --- parchment mesh, slightly curled at the corners --- */
const paperGeo = new THREE.PlaneGeometry(PW, PH, 48, 42); paperGeo.rotateX(-Math.PI / 2);
{ const p = paperGeo.attributes.position, uv = paperGeo.attributes.uv; for (let i = 0; i < p.count; i++) p.setY(i, PAPER_Y + curl(uv.getX(i), uv.getY(i))); paperGeo.computeVertexNormals(); }
const paper = new THREE.Mesh(paperGeo, new THREE.MeshStandardMaterial({ map:paperTex, roughness:.92, metalness:0, transparent:true, alphaTest:.05, side:THREE.DoubleSide, envMapIntensity:.25 }));
paper.receiveShadow = true; paper.castShadow = true; tScene.add(paper);
{ /* soft contact shadow under the paper */ const cv = document.createElement("canvas"); cv.width = cv.height = 128; const x = cv.getContext("2d"); const g = x.createRadialGradient(64, 64, 30, 64, 64, 64); g.addColorStop(0, "rgba(0,0,0,.55)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(PW * 1.12, PH * 1.14), new THREE.MeshBasicMaterial({ map:new THREE.CanvasTexture(cv), transparent:true, depthWrite:false })); sh.rotation.x = -Math.PI / 2; sh.position.set(.6, .02, .8); tScene.add(sh); }

/* --- props on the table --- */
const brass = () => new THREE.MeshStandardMaterial({ color:C("#c9a14a"), metalness:.85, roughness:.32 });
const darkWood = () => new THREE.MeshStandardMaterial({ color:C("#4a2c16"), roughness:.55 });
let flame;
function buildProps(){
  const T = tScene; const RS = 67; /* metres -> table units */
  const real = (n, x, z, ry = 0, y = 0) => { const m = MODELS[n]; if (!m) return null; const o = m.scene.clone(); o.scale.setScalar(RS); o.position.set(x, y, z); o.rotation.y = ry; o.traverse(c => { if (c.isMesh){ c.castShadow = true; c.receiveShadow = true; if (c.material) c.material.envMapIntensity = .8; } }); T.add(o); return o; };
  const hasReal = !!MODELS["ph/table/table"];
  if (hasReal){ tableBox.visible = false; const tb = real("ph/table/table", 0, 0, 0, -.549 * RS * 1.25); tb.scale.setScalar(RS * 1.25); tb.traverse(c => { if (c.material){ c.material.envMapIntensity = .12; c.material.color = C("#b9a48c"); } });
    put(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ color:C("#1a120c"), roughness:.9 }), 0, -.549 * RS * 1.25, 0, T).rotation.x = -Math.PI / 2; }
  if (MODELS["ph/books/books"]){ const b = real("ph/books/books", -PW / 2 - 2.5, -PH / 2 + 5, 0); b.scale.setScalar(RS * .62); b.rotation.set(0, .35, Math.PI / 2); b.position.y = .02 * RS * .62; b.traverse(c => { if (c.isMesh) c.visible = /book0[1-6]$/.test(c.parent ? c.parent.name : "") || /book0[1-6]$/.test(c.name); }); }
  if (MODELS["ph/binocular/binocular"]){ { const bn = real("ph/binocular/binocular", -PW / 2 - 6, PH / 2 - 5, .9); bn.scale.setScalar(RS * .68); bn.position.y = .03 * RS * .68; } }
  /* inkwell + quill */
  { const g = new THREE.Group(); g.position.set(PW / 2 + 17, 0, PH / 2 - 3); T.add(g);
    put(new THREE.CylinderGeometry(1.6, 1.9, 2.2, 8), new THREE.MeshStandardMaterial({ color:C("#1d2730"), roughness:.15, metalness:.1 }), 0, 1.1, 0, g);
    put(new THREE.CylinderGeometry(.9, 1.1, .5, 16), brass(), 0, 2.4, 0, g);
    const q = new THREE.Group(); q.position.set(0, 2.4, 0); q.rotation.set(.0, .7, -.85); g.add(q);
    put(new THREE.CylinderGeometry(.05, .08, 9, 6), mat("#efe6d2", { flatShading:false }), 0, 4.5, 0, q, false);
    const fs = new THREE.Shape(); fs.moveTo(0, 2); fs.quadraticCurveTo(1.3, 5, .3, 9.4); fs.quadraticCurveTo(-.9, 6, 0, 2); const fm = put(new THREE.ShapeGeometry(fs, 8), new THREE.MeshStandardMaterial({ color:C("#f2ead8"), side:THREE.DoubleSide, roughness:.9 }), 0, 0, 0, q, false); fm.castShadow = true; }
  /* candle */
  { const g = new THREE.Group(); g.position.set(PW / 2 + 22, 0, -PH / 2 + 3); T.add(g); const cm = real("ph/candle/candle", 0, 0, 0); if (cm){ T.remove(cm); g.add(cm); cm.position.set(0, 0, 0); }
    else { put(new THREE.CylinderGeometry(1.8, 2.1, .4, 16), brass(), 0, .2, 0, g); put(new THREE.CylinderGeometry(.75, .8, 4.4, 14), mat("#f3e8cf", { flatShading:false }), 0, 2.6, 0, g); }
    const cv = document.createElement("canvas"); cv.width = 64; cv.height = 128; const x = cv.getContext("2d"); const gr = x.createRadialGradient(32, 80, 2, 32, 70, 40); gr.addColorStop(0, "rgba(255,255,230,1)"); gr.addColorStop(.3, "rgba(255,200,90,.9)"); gr.addColorStop(1, "rgba(255,120,20,0)"); x.fillStyle = gr; x.beginPath(); x.ellipse(32, 70, 16, 50, 0, 0, 7); x.fill();
    flame = new THREE.Sprite(new THREE.SpriteMaterial({ map:new THREE.CanvasTexture(cv), transparent:true, depthWrite:false, blending:THREE.AdditiveBlending })); const fy = cm ? .222 * RS + .9 : 5.6; flame.scale.set(1.2, 2.4, 1); flame.position.set(0, fy, 0); g.add(flame); candle.position.set(g.position.x, fy + 1, g.position.z); }
  /* spyglass */
  if (!MODELS["ph/binocular/binocular"]) { const g = new THREE.Group(); g.position.set(-PW / 2 - 5, .9, PH / 2 - 9); g.rotation.y = .5; T.add(g); g.rotation.z = Math.PI / 2;
    put(new THREE.CylinderGeometry(.8, .9, 6, 16), new THREE.MeshStandardMaterial({ color:C("#5b3a1f"), roughness:.5 }), 0, 0, 0, g); put(new THREE.CylinderGeometry(.7, .7, 4, 16), brass(), 0, 4.8, 0, g); put(new THREE.CylinderGeometry(.55, .55, 3, 16), brass(), 0, 8.2, 0, g);
    put(new THREE.TorusGeometry(.9, .12, 8, 20), brass(), 0, -3, 0, g).rotation.x = Math.PI / 2; }
  /* books */
  if (!MODELS["ph/books/books"]) { const g = new THREE.Group(); g.position.set(-PW / 2 - 6, 0, -PH / 2 + 5); g.rotation.y = -.25; T.add(g); const cols = ["#6b2a22", "#2f4b3c", "#7a5a2a"];
    cols.forEach((c, i) => { const b = put(new THREE.BoxGeometry(9 - i * .6, 1.5, 6.5 - i * .3), new THREE.MeshStandardMaterial({ color:C(c), roughness:.7 }), (R() - .5) * .8, .75 + i * 1.52, (R() - .5) * .6, g); b.rotation.y = (R() - .5) * .3;
      put(new THREE.BoxGeometry(8.6 - i * .6, 1.2, 6.3 - i * .3), new THREE.MeshStandardMaterial({ color:C("#efe4c8"), roughness:.9 }), b.position.x + .2, b.position.y, b.position.z, g); }); }
  /* brass compass (pusula) */
  { const g = new THREE.Group(); g.position.set(-PW / 2 - 5.5, 0, 2); T.add(g); put(new THREE.CylinderGeometry(2.6, 2.7, .7, 28), brass(), 0, .35, 0, g);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.fillStyle = "#f2e6c8"; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.translate(128, 128); for (let k = 0; k < 4; k++){ x.rotate(Math.PI / 2); x.fillStyle = k === 3 ? "#a8321e" : "#3a2412"; x.beginPath(); x.moveTo(0, -100); x.lineTo(14, 0); x.lineTo(-14, 0); x.fill(); } x.font = "700 34px serif"; x.fillStyle = "#a8321e"; x.textAlign = "center"; x.fillText("K", 0, -104 + 30);
    const face = put(new THREE.CircleGeometry(2.3, 28), new THREE.MeshStandardMaterial({ map:new THREE.CanvasTexture(cv), roughness:.4 }), 0, .72, 0, g, false); face.rotation.x = -Math.PI / 2;
    put(new THREE.CylinderGeometry(2.35, 2.35, .08, 28), new THREE.MeshStandardMaterial({ color:0xffffff, transparent:true, opacity:.18, roughness:.05, metalness:.2 }), 0, .8, 0, g, false); }
  /* coins */
  for (let i = 0; i < 4; i++) put(new THREE.CylinderGeometry(.7, .7, .14, 18), brass(), PW / 2 + 9 + i * .9 + R(), .1 + i * .02, PH / 2 - 1 + R() * 1.5, T);
}

/* --- Harezmi's notebook lying open on the table --- */
const BK = { w:25, d:17, x:PW / 2 + 15, z:-2, zoom:false, mesh:null, lastTitle:"" };
const bkCv = document.createElement("canvas"); bkCv.width = 1400; bkCv.height = 952; const bkTex = new THREE.CanvasTexture(bkCv); bkTex.encoding = THREE.sRGBEncoding; bkTex.anisotropy = 8;
function buildBook3D(){
  const g = new THREE.Group(); g.position.set(BK.x, 0, BK.z); g.rotation.y = -.05; tScene.add(g);
  const leather = new THREE.MeshStandardMaterial({ color:C("#5b2f1b"), roughness:.65 });
  put(new THREE.BoxGeometry(BK.w + 1.4, .45, BK.d + 1.1), leather, 0, .22, 0, g);
  put(new THREE.BoxGeometry(BK.w, .55, BK.d), new THREE.MeshStandardMaterial({ color:C("#e8d9b8"), roughness:.95 }), 0, .72, 0, g);
  const pg = new THREE.PlaneGeometry(BK.w, BK.d, 40, 1); pg.rotateX(-Math.PI / 2); const pa = pg.attributes.position, uv = pg.attributes.uv;
  for (let i = 0; i < pa.count; i++){ const u = Math.abs(uv.getX(i) * 2 - 1); pa.setY(i, 1.0 + 1.1 * Math.sin(Math.PI * Math.pow(u, .7)) * .5 - (u < .03 ? .25 : 0)); } pg.computeVertexNormals();
  BK.mesh = put(pg, new THREE.MeshStandardMaterial({ map:bkTex, roughness:.95 }), 0, 0, 0, g); BK.mesh.castShadow = false;
  const rib = put(new THREE.PlaneGeometry(.6, BK.d * .55), new THREE.MeshStandardMaterial({ color:C("#a8321e"), side:THREE.DoubleSide, roughness:.6 }), .6, 1.3, BK.d * .5 + 1.2, g, false); rib.rotation.x = -Math.PI / 2; rib.scale.y = .32;
  drawBook3D();
}
function wrapText(x, t, maxW){ const words = t.split(" "), lines = []; let cur = ""; for (const w of words){ const tt = cur ? cur + " " + w : w; if (x.measureText(tt).width > maxW && cur){ lines.push(cur); cur = w; } else cur = tt; } if (cur) lines.push(cur); return lines; }
function drawBook3D(){
  const x = bkCv.getContext("2d"), W2 = bkCv.width, H = bkCv.height, PWd = W2 / 2;
  const g = x.createLinearGradient(0, 0, W2, 0); g.addColorStop(0, "#e2cf9f"); g.addColorStop(.08, "#f1e3bf"); g.addColorStop(.46, "#ecdcb4"); g.addColorStop(.5, "#b89b66"); g.addColorStop(.54, "#ecdcb4"); g.addColorStop(.92, "#f1e3bf"); g.addColorStop(1, "#e2cf9f");
  x.fillStyle = g; x.fillRect(0, 0, W2, H);
  for (let i = 0; i < 1800; i++){ x.fillStyle = `rgba(120,80,40,${Math.random() * .05})`; x.fillRect(Math.random() * W2, Math.random() * H, 2, 2); }
  x.strokeStyle = "rgba(90,110,150,.16)"; x.lineWidth = 2; for (let y = 150; y < H - 40; y += 62){ x.beginPath(); x.moveTo(50, y); x.lineTo(PWd - 40, y); x.moveTo(PWd + 40, y); x.lineTo(W2 - 50, y); x.stroke(); }
  x.textBaseline = "alphabetic"; x.fillStyle = "#5a3418"; x.font = "italic 700 64px Caveat, cursive"; x.fillText("Harezmi’nin Defteri", 60, 92);
  x.strokeStyle = "rgba(90,52,24,.5)"; x.lineWidth = 3; x.beginPath(); x.moveTo(60, 108); x.lineTo(PWd - 60, 108); x.stroke();
  let y = 200;
  if (BOOK.title){ x.fillStyle = "#2b1e14"; x.font = "700 60px Caveat, cursive"; for (const l of wrapText(x, BOOK.title, PWd - 120)){ x.fillText(l, 60, y); y += 62; } y += 20; }
  if (BOOK.note){ x.fillStyle = "#6b5440"; x.font = "600 48px Caveat, cursive"; for (const l of wrapText(x, BOOK.note, PWd - 120)){ x.fillText(l, 60, y); y += 62; } }
  /* right page: the list */
  y = 150; const X0 = PWd + 60, MW0 = PWd - 130;
  BOOK.items.forEach((t, i) => { const done = i < BOOK.now, now = i === BOOK.now; x.font = `${now ? 700 : 600} 54px Caveat, cursive`; const lines = wrapText(x, t, MW0);
    x.fillStyle = done ? "rgba(90,70,50,.55)" : now ? "#2b1e14" : "rgba(60,40,25,.6)";
    if (now){ x.fillStyle = "#a8321e"; x.fillText("➜", X0 - 48, y); x.fillStyle = "#2b1e14"; }
    lines.forEach((l, k) => { x.fillText(l, X0, y + k * 62); if (done){ const w = x.measureText(l).width; x.strokeStyle = "rgba(47,107,58,.8)"; x.lineWidth = 4; x.beginPath(); x.moveTo(X0 - 4, y + k * 62 - 16); x.lineTo(X0 + w + 4, y + k * 62 - 20); x.stroke(); } });
    if (done){ x.strokeStyle = "#2f6b3a"; x.lineWidth = 7; x.beginPath(); x.moveTo(W2 - 100, y - 20); x.lineTo(W2 - 86, y - 4); x.lineTo(W2 - 60, y - 40); x.stroke(); }
    y += lines.length * 62 + 14; });
  bkTex.needsUpdate = true;
}
function bookZoom(on){ BK.zoom = on; if (on){ const c = new THREE.Vector3(BK.x, 0, BK.z + .5); tView.goalL.copy(c); tView.goalP.copy(c).add(new THREE.Vector3(0, 30, 9)); } else fitTable(); }

/* --- drawing tools as real objects --- */
const TOOL3D = {};
function rulerTex(){ const cv = document.createElement("canvas"); cv.width = 2048; cv.height = 128; const x = cv.getContext("2d"); x.fillStyle = "#d8b47a"; x.fillRect(0, 0, 2048, 128);
  for (let i = 0; i < 40; i++){ x.strokeStyle = `rgba(110,70,30,${R() * .12})`; x.lineWidth = 1 + R() * 2; x.beginPath(); x.moveTo(0, R() * 128); x.lineTo(2048, R() * 128); x.stroke(); }
  x.fillStyle = "#3a2412"; const px = 2048 / 13; for (let k = 0; k <= 130; k++){ const xx = 12 + k * px / 10; const h = k % 10 === 0 ? 46 : k % 5 === 0 ? 30 : 16; x.fillRect(xx, 0, 2, h); if (k % 10 === 0){ x.font = "700 30px serif"; x.fillText(String(k / 10), xx + 4, 80); } }
  const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; }
function buildTools(){
  /* ruler */
  const rl = 13 * KT * 1.0; const r = new THREE.Group(); const rm = [new THREE.MeshStandardMaterial({ color:C("#b88a52"), roughness:.6 })]; const top = new THREE.MeshStandardMaterial({ map:rulerTex(), roughness:.55 });
  const rb = put(new THREE.BoxGeometry(rl, .32, 1.7), [rm[0], rm[0], top, rm[0], rm[0], rm[0]], 0, .16, 0, r); r.userData.len = rl; tScene.add(r); TOOL3D.ruler = r; TOOL3D.rulerTop = top;
  /* set square (gönye) */
  const sq = new THREE.Group(); const ts = new THREE.Shape(); ts.moveTo(0, 0); ts.lineTo(6.5, 0); ts.lineTo(0, 4.2); ts.lineTo(0, 0); const hole = new THREE.Path(); hole.moveTo(1, .8); hole.lineTo(3.6, .8); hole.lineTo(1, 2.5); hole.lineTo(1, .8); ts.holes.push(hole);
  const sg = new THREE.ExtrudeGeometry(ts, { depth:.22, bevelEnabled:false }); sg.rotateX(-Math.PI / 2);
  put(sg, new THREE.MeshStandardMaterial({ color:C("#d9a65a"), roughness:.35, transparent:true, opacity:.82 }), 0, 0, 0, sq); tScene.add(sq); TOOL3D.square = sq;
  /* compass (pergel): needle leg + pencil leg hinged at the top */
  const cg = new THREE.Group(); const legL = 11.5; const legM = brass();
  const hinge = put(new THREE.SphereGeometry(.55, 14, 10), legM, 0, 0, 0, cg); const knob = put(new THREE.CylinderGeometry(.22, .3, 1.6, 10), legM, 0, .9, 0, cg);
  const mkLeg = pencil => { const g = new THREE.Group(); put(new THREE.CylinderGeometry(.16, .22, legL - 1.2, 8), legM, 0, -(legL - 1.2) / 2, 0, g); if (pencil){ put(new THREE.CylinderGeometry(.2, .2, 1.4, 6), mat("#e2b44a"), 0, -legL + .9, 0, g); put(new THREE.ConeGeometry(.2, .6, 6), mat("#2b1e14"), 0, -legL - .1, 0, g).rotation.x = Math.PI; } else put(new THREE.ConeGeometry(.12, 1.2, 6), new THREE.MeshStandardMaterial({ color:C("#d0d6da"), metalness:.9, roughness:.2 }), 0, -legL + .6, 0, g).rotation.x = Math.PI; return g; };
  const l1 = mkLeg(false), l2 = mkLeg(true); cg.add(l1); cg.add(l2); cg.userData = { legL, l1, l2 }; tScene.add(cg); TOOL3D.compass = cg;
  restTools();
}
function restTools(){ const r = TOOL3D.ruler; r.position.set(-2, 0, PH / 2 + 2.4); r.rotation.set(0, .02, 0);
  const s = TOOL3D.square; s.position.set(-PW / 2 - 8, 0, PH / 2 - 1); s.rotation.set(0, .3, 0);
  const c = TOOL3D.compass; setCompass({ x:0, z:0 }, null, true); c.position.set(PW / 2 + 4.5, .5, PH / 2 - 2); c.rotation.set(0, -.4, 0); }
function setCompass(center, tip, rest){ const c = TOOL3D.compass, { legL, l1, l2 } = c.userData;
  if (rest){ c.position.set(0, 0, 0); l1.rotation.set(0, 0, Math.PI / 2 - .12); l2.rotation.set(0, 0, Math.PI / 2 + .12); c.rotation.set(0, 0, 0); l1.position.set(0, 0, 0); l2.position.set(0, 0, 0); c.position.y = .5; return; }
  const dx = tip.x - center.x, dz = tip.z - center.z, d = Math.min(legL * 1.96, Math.hypot(dx, dz)); const h = Math.sqrt(Math.max(.01, legL * legL - (d / 2) * (d / 2)));
  const yaw = Math.atan2(dz, dx); c.position.set(center.x + Math.cos(yaw) * d / 2, center.y + h, center.z + Math.sin(yaw) * d / 2); c.rotation.set(0, -yaw, 0);
  const a = Math.asin(Math.min(1, (d / 2) / legL)); l1.rotation.set(0, 0, -a); l2.rotation.set(0, 0, a); }

/* --- ink layer --- */
const INK = []; let inkDirty = true; let PREV = null;
function ink(o){ o.alpha = o.alpha == null ? 1 : o.alpha; o.isInk = true; INK.push(o); inkDirty = true; return o; }
function unink(o){ const i = INK.indexOf(o); if (i >= 0) INK.splice(i, 1); inkDirty = true; }
const COL = { ink:0x3a2412, red:0xa8321e, blue:0x1f4e8c, green:0x2f6b3a, gold:0x8a5a10, grey:0x8a7a66, sea:0x2a6f86 };
function rgba(c, a){ const n = typeof c === "number" ? c : parseInt(c.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; }
function arrowHead(x, p, ang, s = 22){ x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - Math.cos(ang - .42) * s, p.y - Math.sin(ang - .42) * s); x.moveTo(p.x, p.y); x.lineTo(p.x - Math.cos(ang + .42) * s, p.y - Math.sin(ang + .42) * s); x.stroke(); }
function clipLine(a, d){ /* from point a (canvas px) along direction d, to the frame edge */ const f0 = m2c(0, MH), f1 = m2c(MW, YMIN); let t = Infinity;
  if (d.x > 1e-9) t = Math.min(t, (f1.x - a.x) / d.x); if (d.x < -1e-9) t = Math.min(t, (f0.x - a.x) / d.x); if (d.y > 1e-9) t = Math.min(t, (f1.y - a.y) / d.y); if (d.y < -1e-9) t = Math.min(t, (f0.y - a.y) / d.y);
  return { x:a.x + d.x * t, y:a.y + d.y * t }; }
function drawInk(x, o){
  const a = o.alpha; if (a <= 0) return; x.save(); const f0 = m2c(0, MH), f1 = m2c(MW, YMIN); x.beginPath(); x.rect(f0.x - 2, f0.y - 2, f1.x - f0.x + 4, f1.y - f0.y + 4); x.clip();
  x.strokeStyle = rgba(o.color, .92 * a); x.fillStyle = rgba(o.color, .92 * a); x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = o.w || 4.2;
  if (o.dash) x.setLineDash(o.dash);
  const dot = (p, r = 7) => { x.beginPath(); x.arc(p.x, p.y, r, 0, 7); x.fill(); };
  if (o.t === "seg"){ const p = m2c(o.a.x, o.a.y), q = m2c(o.b.x, o.b.y); x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); x.setLineDash([]); if (!o.noDots){ dot(p); dot(q); } }
  else if (o.t === "ray"){ const p = m2c(o.a.x, o.a.y), q = m2c(o.b.x, o.b.y); const L = Math.hypot(q.x - p.x, q.y - p.y) || 1; const d = { x:(q.x - p.x) / L, y:(q.y - p.y) / L }; const e = clipLine(p, d); const e2 = { x:e.x - d.x * 10, y:e.y - d.y * 10 };
    x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(e2.x, e2.y); x.stroke(); dot(p); x.lineWidth = (o.w || 4.2) * 1.1; arrowHead(x, e2, Math.atan2(d.y, d.x), 26); }
  else if (o.t === "line"){ const p = m2c(o.a.x, o.a.y), q = m2c(o.b.x, o.b.y); const L = Math.hypot(q.x - p.x, q.y - p.y) || 1; const d = { x:(q.x - p.x) / L, y:(q.y - p.y) / L };
    const e1 = clipLine(p, d), e0 = clipLine(p, { x:-d.x, y:-d.y }); const a1 = { x:e1.x - d.x * 10, y:e1.y - d.y * 10 }, a0 = { x:e0.x + d.x * 10, y:e0.y + d.y * 10 };
    x.beginPath(); x.moveTo(a0.x, a0.y); x.lineTo(a1.x, a1.y); x.stroke(); arrowHead(x, a1, Math.atan2(d.y, d.x), 26); arrowHead(x, a0, Math.atan2(-d.y, -d.x), 26); if (!o.noDots){ dot(p, 6); dot(q, 6); } }
  else if (o.t === "circle"){ const c = m2c(o.c.x, o.c.y); if (o.fill){ x.fillStyle = rgba(o.color, o.fill * a); x.beginPath(); x.arc(c.x, c.y, o.r * S, 0, 7); x.fill(); x.fillStyle = rgba(o.color, .92 * a); } x.beginPath(); x.arc(c.x, c.y, o.r * S, 0, 7); x.stroke(); x.setLineDash([]); dot(c, 5);
    if (o.rad){ const q = { x:c.x + o.r * S, y:c.y }; x.lineWidth = 2; x.setLineDash([8, 7]); x.beginPath(); x.moveTo(c.x, c.y); x.lineTo(q.x, q.y); x.stroke(); x.setLineDash([]); } }
  else if (o.t === "dot"){ const c = m2c(o.p.x, o.p.y); x.beginPath(); x.arc(c.x, c.y, o.r || 9, 0, 7); x.fill(); x.lineWidth = 3; x.strokeStyle = rgba(0xf4e4c1, .9 * a); x.stroke(); }
  else if (o.t === "text"){ const c = m2c(o.p.x, o.p.y); x.font = `${o.italic === false ? "" : "italic "}700 ${o.size || 48}px Caveat, cursive`; x.textAlign = o.align || "left"; x.textBaseline = "middle"; x.lineWidth = 8; x.strokeStyle = rgba(0xefdcae, .85 * a); x.strokeText(o.text, c.x, c.y); x.fillText(o.text, c.x, c.y); }
  else if (o.t === "check"){ const c = m2c(o.p.x, o.p.y); x.lineWidth = 6; x.beginPath(); x.moveTo(c.x - 14, c.y); x.lineTo(c.x - 3, c.y + 12); x.lineTo(c.x + 18, c.y - 16); x.stroke(); }
  else if (o.t === "cross"){ const c = m2c(o.p.x, o.p.y); const s = o.s || 13; x.lineWidth = 5; x.beginPath(); x.moveTo(c.x - s, c.y - s); x.lineTo(c.x + s, c.y + s); x.moveTo(c.x + s, c.y - s); x.lineTo(c.x - s, c.y + s); x.stroke(); }
  else if (o.t === "right"){ const c = m2c(o.p.x, o.p.y); const s = 20; x.lineWidth = 3; x.beginPath(); x.moveTo(c.x + o.sx * s, c.y); x.lineTo(c.x + o.sx * s, c.y - s); x.lineTo(c.x, c.y - s); x.stroke(); }
  else if (o.t === "arc"){ const c = m2c(o.c.x, o.c.y), R0 = o.r * S, a0 = o.a0 * Math.PI / 180, a1 = o.a1 * Math.PI / 180;
    if (o.fill){ x.fillStyle = rgba(o.color, o.fill * a); x.beginPath(); x.moveTo(c.x, c.y); x.arc(c.x, c.y, R0, -a0, -a1, a1 > a0); x.closePath(); x.fill(); } x.lineWidth = o.w || 3; x.beginPath(); x.arc(c.x, c.y, R0, -a0, -a1, a1 > a0); x.stroke(); }
  else if (o.t === "sq"){ const c = m2c(o.c.x, o.c.y), s0 = (o.s || .42) * S, a0 = o.a0 * Math.PI / 180; const u = { x:Math.cos(a0) * s0, y:-Math.sin(a0) * s0 }, n = { x:Math.cos(a0 + Math.PI / 2) * s0, y:-Math.sin(a0 + Math.PI / 2) * s0 };
    x.lineWidth = 3; x.beginPath(); x.moveTo(c.x + u.x, c.y + u.y); x.lineTo(c.x + u.x + n.x, c.y + u.y + n.y); x.lineTo(c.x + n.x, c.y + n.y); x.stroke(); }
  else if (o.t === "symcard"){ const c = m2c(o.p.x, o.p.y); const w = 560, h = 400; x.fillStyle = rgba(0xfff4dc, .92 * a); x.strokeStyle = rgba(0x7a4e2a, a); x.lineWidth = 4; x.fillRect(c.x - w / 2, c.y, w, h); x.strokeRect(c.x - w / 2, c.y, w, h);
    x.fillStyle = rgba(0x5a3418, a); x.font = "italic 700 60px Caveat, cursive"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("Defterden", c.x, c.y + 46);
    o.items.forEach((it, i) => { const y = c.y + 140 + i * 92; const done = i < o.cur, now = i === o.cur; if (now){ x.fillStyle = rgba(0xffb648, .35 * a); x.fillRect(c.x - w / 2 + 14, y - 40, w - 28, 80); }
      symDraw(x, c.x - 50, y + 6, it.L, it.kind, 72, done ? "#2f6b3a" : "#3a2412"); x.font = "700 44px 'Baloo 2', sans-serif"; x.fillStyle = done ? "#2f6b3a" : "#6b5440"; x.textAlign = "left"; x.fillText(done ? "✓" : now ? "◀" : "", c.x + 110, y + 2); }); }
  else if (o.t === "tri"){ x.fillStyle = rgba(o.color, .14 * a); x.beginPath(); o.pts.forEach((q, i) => { const c = m2c(q.x, q.y); i ? x.lineTo(c.x, c.y) : x.moveTo(c.x, c.y); }); x.closePath(); x.fill(); x.stroke(); }
  x.restore();
}
function redraw(){ dctx.clearRect(0, 0, CW, CH); dctx.drawImage(base, 0, 0); for (const o of INK) drawInk(dctx, o); if (PREV) drawInk(dctx, PREV); paperTex.needsUpdate = true; inkDirty = false; }
const inkFades = [];
function fadeInk(o, ms = 700){ return new Promise(res => inkFades.push({ o, t0:performance.now(), ms, a0:o.alpha, res })); }

/* --- tokens: little pins and boat figures placed on the map --- */
const TOKENS = [];
function pin(x, y, color, h = 1.6){ const g = new THREE.Group(); const p = m2t(x, y); g.position.copy(p); tScene.add(g);
  put(new THREE.CylinderGeometry(.06, .06, h, 6), new THREE.MeshStandardMaterial({ color:C("#cfd4d8"), metalness:.9, roughness:.3 }), 0, h / 2, 0, g);
  put(new THREE.SphereGeometry(.42, 14, 10), new THREE.MeshStandardMaterial({ color:C(color), roughness:.35 }), 0, h, 0, g); g.userData = { x, y }; TOKENS.push(g); return g; }
function boatToken(x, y, color){ const g = new THREE.Group(); const p = m2t(x, y); g.position.copy(p); tScene.add(g);
  const hs = new THREE.Shape(); hs.moveTo(-1.1, 0); hs.lineTo(1.1, 0); hs.lineTo(.8, -.5); hs.lineTo(-.8, -.5); hs.closePath(); const hg = new THREE.ExtrudeGeometry(hs, { depth:.6, bevelEnabled:false }); hg.translate(0, .5, -.3);
  put(hg, new THREE.MeshStandardMaterial({ color:C(color), roughness:.5 }), 0, 0, 0, g); put(new THREE.CylinderGeometry(.05, .05, 1.8, 6), darkWood(), 0, 1.3, 0, g);
  const ss = new THREE.Shape(); ss.moveTo(0, 0); ss.lineTo(.9, 0); ss.lineTo(0, 1.4); ss.closePath(); put(new THREE.ShapeGeometry(ss), new THREE.MeshStandardMaterial({ color:C("#f3ead8"), side:THREE.DoubleSide }), .06, .6, 0, g); g.userData = { x, y }; TOKENS.push(g); return g; }
function moveToken(g, x, y){ g.userData.x = x; g.userData.y = y; g.position.copy(m2t(x, y)); }
function dropToken(g){ const y1 = g.position.y; g.position.y += 6; return tween(450, k => g.position.y = y1 + 6 * (1 - k) * (1 - k)); }
function liftToken(g){ const y1 = g.position.y; return tween(350, k => { g.position.y = y1 + 6 * k * k; }).then(() => { tScene.remove(g); const i = TOKENS.indexOf(g); if (i >= 0) TOKENS.splice(i, 1); }); }

/* ===================================================================================
   PART 2 — THE REAL SEA (gerçek deniz): where the drawings come true
   =================================================================================== */
const K = 12.5, K0 = 5, KF = K0 / K, KH = K / K0;   /* sea is wider than before; islands keep their size */
const W = (x, y, h = 0) => new THREE.Vector3((x - 9) * K, h, -(y - 7.5) * K);
const rel = (x, y, ox, oh, oz) => W(x, y).add(new THREE.Vector3(ox, oh, oz));
const sScene = new THREE.Scene(); window.__sScene = sScene;
const sCam = new THREE.PerspectiveCamera(42, 1, .5, 1500);
const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), new THREE.ShaderMaterial({ side:THREE.BackSide, depthWrite:false, uniforms:{ top:{ value:new THREE.Color("#3d9be0") }, hor:{ value:new THREE.Color("#cdeffb") }, fogAmt:{ value:0 }, night:{ value:0 } },
  vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
  fragmentShader:`uniform vec3 top, hor; uniform float fogAmt, night; varying vec3 vP; void main(){ float h = clamp(vP.y, 0., 1.); vec3 c = mix(hor, top, pow(h, .55)); vec3 sd = normalize(vec3(-.5,.35,-.8)); float s = pow(max(dot(vP, sd), 0.), 220.) * 2. + pow(max(dot(vP, sd), 0.), 8.) * .25; c += vec3(1.,.9,.7) * s * (1. - fogAmt);
    c = mix(c, vec3(.78,.82,.84), fogAmt * .85); c = mix(c, vec3(.10,.14,.22), night); gl_FragColor = vec4(c, 1.); }` }));
sScene.add(sky);
sScene.fog = new THREE.Fog(C("#cdeffb"), 160, 620);
const sHemi = new THREE.HemisphereLight(0xd6f1ff, 0x5c7a3c, .62); sScene.add(sHemi);
const sSun = new THREE.DirectionalLight(0xfff0d2, 1.75); sSun.position.set(-60, 90, -80); sSun.castShadow = true; sSun.shadow.mapSize.set(2048, 2048);
Object.assign(sSun.shadow.camera, { left:-140, right:140, top:140, bottom:-140, near:10, far:520 }); sSun.shadow.mapSize.set(4096, 4096); sSun.shadow.bias = -.0008; sScene.add(sSun);
const waterU = { t:{ value:0 }, fogAmt:{ value:0 }, night:{ value:0 } };
waterU.mask = { value:null }; waterU.uFlat = { value:0 };
const WATER_VS = `uniform float t, uFlat; uniform sampler2D mask; varying vec3 vW; varying float vM;
  void main(){ vec4 w = modelMatrix * vec4(position,1.); vec2 uv = (w.xz + 180.) / 360.; float m = (uv.x > 0. && uv.x < 1. && uv.y > 0. && uv.y < 1.) ? texture2D(mask, uv).r : 0.; vM = m;
    float a = (1. - uFlat) * (1. - m * .7); w.y += (sin(w.x * .21 + t * 1.15) * .22 + sin(w.z * .27 - t * .95) * .18 + sin((w.x + w.z) * .13 + t * .7) * .2) * a;
    vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const WATER_FS = `uniform float t, fogAmt, night, uFlat; varying vec3 vW; varying float vM;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
  void main(){ vec3 N = normalize(cross(dFdx(vW), dFdy(vW))); if (N.y < 0.) N = -N; if (uFlat > .5) N = vec3(0.,1.,0.);
    vec3 sd = normalize(vec3(-.45,.75,-.6)); vec3 V = normalize(cameraPosition - vW); float dif = max(dot(N, sd), 0.);
    float sh = smoothstep(.04, .62, vM);
    vec3 deep = vec3(.09,.56,.80), mid = vec3(.16,.76,.84), shal = vec3(.45,.89,.84), sand = vec3(.82,.93,.78);
    vec3 col = mix(deep, mid, smoothstep(0., .35, sh)); col = mix(col, shal, smoothstep(.3, .75, sh)); col = mix(col, sand, smoothstep(.72, .98, sh));
    col *= .82 + .28 * dif; col *= .97 + n(vW.xz * .08) * .06;
    float sp = pow(max(dot(reflect(-sd, N), V), 0.), 90.); col += vec3(1.,.96,.85) * sp * .45 * smoothstep(.97, .55, V.y) * (1. - fogAmt) * (1. - night);
    float foam = smoothstep(.5, .6, vM) * (1. - smoothstep(.66, .8, vM)); foam *= .55 + .45 * sin(vM * 40. - t * 2.2 + n(vW.xz * .3) * 4.); col = mix(col, vec3(.97,1.,1.), clamp(foam, 0., 1.) * .8);
    col = mix(col, vec3(.78,.82,.84), fogAmt * (.6 + .4 * n(vW.xz * .04 + vec2(t*.06,0.))));
    col = mix(col, col * vec3(.25,.32,.45), night);
    float d = length(vW - cameraPosition); col = mix(col, mix(vec3(.80,.93,.98), vec3(.12,.16,.24), night), smoothstep(220., 640., d) * (1. - fogAmt * .2));
    gl_FragColor = vec4(col, 1.); }`;
const waterMat = new THREE.ShaderMaterial({ uniforms:waterU, vertexShader:WATER_VS, fragmentShader:WATER_FS, extensions:{ derivatives:true } });
const water = new THREE.Mesh(new THREE.PlaneGeometry(440, 440, 176, 176), waterMat);
{ const fu = Object.assign({}, waterU, { uFlat:{ value:1 } }); const far = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800, 1, 1), new THREE.ShaderMaterial({ uniforms:fu, vertexShader:WATER_VS, fragmentShader:WATER_FS, extensions:{ derivatives:true } })); far.rotation.x = -Math.PI / 2; far.position.y = -.9; sScene.add(far); }
/* ambient life: swaying plants, drifting clouds, passing boats, townsfolk, chimney smoke */
const AMB = { boats:[], clouds:[], folk:[], smoke:[], on:false };
function buildAmbient(){ if (AMB.on) return; AMB.on = true;
  const cm = new THREE.MeshStandardMaterial({ color:0xffffff, roughness:1, flatShading:true, transparent:true, opacity:.95 });
  for (let k = 0; k < 9; k++){ const g = new THREE.Group(); const n = 3 + Math.floor(R() * 3); for (let j = 0; j < n; j++){ const b = new THREE.Mesh(new THREE.IcosahedronGeometry(5 + R() * 4, 0), cm); b.position.set(j * 6 - n * 3, R() * 2, (R() - .5) * 5); b.scale.y = .6; b.castShadow = true; g.add(b); } g.position.set(-260 + R() * 520, 52 + R() * 14, -240 + R() * 300); g.userData.v = 2 + R() * 2.5; sScene.add(g); AMB.clouds.push(g); }
  const bn = ["wc/boat-sail-a", "wc/boat-sail-b", "wc/boat-fishing-small", "wc/boat-row-small"]; for (let k = 0; k < 4; k++){ const nm = bn.find(q => MODELS[q] && (k % 2 ? q.includes("fishing") || q.includes("row") : q.includes("sail"))) || bn.find(q => MODELS[q]); if (!nm) break; const b = model(nm, { len:nm.includes("row") ? 4 : 7 }); if (!b) continue; sScene.add(b); AMB.boats.push({ o:b, y:15.6 + k * .9 + (k > 1 ? 1.6 : 0), x0:-6 + k * 7, v:(k % 2 ? -1 : 1) * (.25 + R() * .15) }); }
  const sm = new THREE.MeshStandardMaterial({ color:0xf4f4f4, roughness:1, transparent:true, opacity:.7, flatShading:true }); for (let k = 0; k < 14; k++){ const p = new THREE.Mesh(new THREE.IcosahedronGeometry(.45, 0), sm.clone()); p.userData = { t:R() * 3, src:null }; p.visible = false; sScene.add(p); AMB.smoke.push(p); } }
function addFolk(){ const names = ["mc/character-female-b", "mc/character-male-f", "mc/character-female-c", "mc/character-male-d", "mc/character-female-a", "mc/character-male-b"].filter(n => MODELS[n]); names.slice(0, 5).forEach((n, k) => { const o = ichar(n, 3); if (!o) return; animChar(o, n); play(o, "walk"); sScene.add(o); AMB.folk.push({ o, x:2.5 + k * 2.7, dir:k % 2 ? 1 : -1, y:-.75 + (k % 2 ? .25 : -.25), v:(2.6 + R() * .6) / K }); if (o.userData.mx) o.userData.mx.timeScale = .95; }); }
function folkStep(f, dt){ const nx = f.x + f.dir * f.v * dt, w = W(nx, f.y, 1.3), ahead = W(f.x + f.dir * 1 / K, f.y, 1.3);
  const hero = WALK.hero && WALK.hero.position.distanceTo(ahead) < 1.5;
  const other = AMB.folk.some(g => g !== f && g.o && Math.abs(g.y - f.y) < .2 && (g.x - f.x) * f.dir > 0 && Math.abs(g.x - f.x) < 1.3 / K);
  if (hero){ f.wait = (f.wait || 0) + dt; if (f.o.userData.cur && f.o.userData.cur._clip.name !== "idle") play(f.o, "idle"); if (f.wait > 1.6){ f.dir *= -1; f.wait = 0; play(f.o, "walk"); } return; }
  if (f.wait){ f.wait = 0; play(f.o, "walk"); }
  if (other || (OBST.length && blocked(w, .55) && !blocked(W(f.x, f.y, 1.3), .55))){ f.dir *= -1; return; }
  f.x = nx; }
function ambientUpdate(dt, t){ for (const s of SWAY){ s.o.rotation.z = Math.sin(t * 1.3 + s.ph) * s.a; s.o.rotation.x = Math.cos(t * 1.1 + s.ph) * s.a * .6; }
  for (const c of AMB.clouds){ c.position.x += c.userData.v * dt; if (c.position.x > 300) c.position.x = -300; c.visible = !SEADRAW.on; }
  for (const b of AMB.boats){ b.x0 += b.v * dt; if (b.x0 > 26) b.v = -Math.abs(b.v); if (b.x0 < -8) b.v = Math.abs(b.v); const w = W(b.x0, b.y); b.o.position.set(w.x, Math.sin(t * 1.6 + b.y) * .15, w.z); b.o.rotation.y = b.v > 0 ? Math.PI / 2 : -Math.PI / 2; b.o.rotation.z = Math.sin(t * 1.3 + b.y) * .04; }
  if (!WALK.hero) for (const f of AMB.folk){ if (!(f.wave > 0)) folkStep(f, dt); if (f.x > 15.5) f.dir = -1; if (f.x < 2) f.dir = 1; const w = W(f.x, f.y, 1.3); f.o.position.copy(w); f.o.rotation.y = f.dir > 0 ? Math.PI / 2 : -Math.PI / 2; f.o.visible = true; if (f.o.userData.mx) f.o.userData.mx.update(dt); } else for (const f of AMB.folk){ if (!(f.wave > 0)) folkStep(f, dt); if (f.x > 15.5) f.dir = -1; if (f.x < 2) f.dir = 1; const w = W(f.x, f.y, 1.3); f.o.position.copy(w); f.o.rotation.y = f.wave > 0 && WALK.hero ? Math.atan2(WALK.hero.position.x - w.x, WALK.hero.position.z - w.z) : f.dir > 0 ? Math.PI / 2 : -Math.PI / 2; if (f.o.userData.mx) f.o.userData.mx.update(dt); if (WALK.hero && !(f.wave > 0) && !f.waved && f.o.position.distanceTo(WALK.hero.position) < 5){ f.waved = true; f.wave = 2.2; play(f.o, "idle"); } }
  const CH = AMB.chim || []; AMB.smoke.forEach((p, k) => { if (!CH.length) return; p.userData.t += dt; if (p.userData.t > 3){ p.userData.t = 0; p.userData.src = CH[k % CH.length]; } const src = p.userData.src; if (!src) return; const u = p.userData.t / 3; p.visible = true; p.position.set(src.x + Math.sin(u * 4 + k) * .4 + u * 1.2, src.y + u * 4, src.z); p.scale.setScalar(.5 + u * 1.6); p.material.opacity = .7 * (1 - u); }); }
/* ===== life: dust, wake, critters, time of day, ambient sound, dialog camera ===== */
const LIFE = { puffs:[], foam:[], chickens:[], perch:[], fish:[], wake:new Set(), last:new Map(), dustT:0, day:{ k:0 } };
function lifePool(){ const pm = new THREE.MeshStandardMaterial({ color:0xe9dcc0, roughness:1, flatShading:true, transparent:true });
  for (let k = 0; k < 24; k++){ const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.35, 0), pm.clone()); m.visible = false; m.userData.t = 9; sScene.add(m); LIFE.puffs.push(m); }
  const fm = new THREE.MeshBasicMaterial({ color:0xffffff, transparent:true, opacity:.7, depthWrite:false }); for (let k = 0; k < 60; k++){ const m = new THREE.Mesh(new THREE.CircleGeometry(1, 10), fm.clone()); m.rotation.x = -Math.PI / 2; m.visible = false; m.userData.t = 9; sScene.add(m); LIFE.foam.push(m); } }
function puff(p, col){ const m = LIFE.puffs.find(q => q.userData.t > 1) || LIFE.puffs[0]; m.position.copy(p); m.userData.t = 0; m.userData.v = new THREE.Vector3((Math.random() - .5) * .8, .6 + Math.random() * .5, (Math.random() - .5) * .8); if (col) m.material.color.set(col); else m.material.color.set(0xe9dcc0); m.visible = true; }
function foam(p, s = 1){ const m = LIFE.foam.find(q => q.userData.t > 1.6) || LIFE.foam[0]; m.position.set(p.x, .25, p.z); m.userData.t = 0; m.userData.s = s; m.visible = true; }
function chickenMesh(){ const g = new THREE.Group(); const w = mat("#fbfaf4"), r = mat("#d9342b"), o = mat("#f0a020");
  put(new THREE.IcosahedronGeometry(.55, 0), w, 0, .65, 0, g).scale.set(1, .9, 1.25); put(new THREE.IcosahedronGeometry(.32, 0), w, 0, 1.15, .42, g); put(new THREE.BoxGeometry(.12, .2, .22), r, 0, 1.45, .42, g); put(new THREE.ConeGeometry(.08, .2, 4), o, 0, 1.12, .78, g).rotation.x = Math.PI / 2;
  put(new THREE.BoxGeometry(.06, .35, .06), o, -.15, .2, 0, g); put(new THREE.BoxGeometry(.06, .35, .06), o, .15, .2, 0, g); put(new THREE.ConeGeometry(.22, .4, 4), w, 0, .85, -.62, g).rotation.x = -Math.PI / 3; return g; }
function gullMesh(){ const g = new THREE.Group(); const w = mat("#f7f6f1"), gr = mat("#9aa3ab"), y = mat("#f2b632"); put(new THREE.IcosahedronGeometry(.42, 0), w, 0, .5, 0, g).scale.set(.8, .8, 1.4); put(new THREE.IcosahedronGeometry(.26, 0), w, 0, .85, .45, g); put(new THREE.ConeGeometry(.06, .22, 4), y, 0, .83, .74, g).rotation.x = Math.PI / 2;
  const L = put(new THREE.BoxGeometry(.5, .06, .7), gr, -.32, .55, -.05, g), Rw = put(new THREE.BoxGeometry(.5, .06, .7), gr, .32, .55, -.05, g); g.userData.wings = [L, Rw]; return g; }
function buildCritters(){ if (LIFE.built) return; LIFE.built = true; lifePool();
  for (let k = 0; k < 7; k++){ const c = chickenMesh(); const x = 3 + Math.random() * 11, y = -1.4 - Math.random() * 1.8; const w = W(x, y, 1.3); c.position.copy(w); c.rotation.y = Math.random() * 6; c.scale.setScalar(1.1); sScene.add(c); LIFE.chickens.push({ o:c, home:w.clone(), tgt:null, run:0, peck:Math.random() * 3 }); }
  for (const x of [6.5, 9.5, 12.5]){ const gl = gullMesh(); const w = W(x, 1, 1.75); gl.position.copy(w); gl.rotation.y = Math.random() * 6; gl.scale.setScalar(1.2); sScene.add(gl); LIFE.perch.push({ o:gl, home:w.clone(), fly:0 }); }
  const fm = [mat("#f08a3a"), mat("#4aa3d8"), mat("#e8c24a")]; for (let k = 0; k < 4; k++){ const f = new THREE.Group(); put(new THREE.IcosahedronGeometry(.4, 0), fm[k % 3], 0, 0, 0, f).scale.set(.6, .8, 1.5); put(new THREE.ConeGeometry(.3, .4, 3), fm[k % 3], 0, 0, -.65, f).rotation.x = -Math.PI / 2; f.visible = false; sScene.add(f); LIFE.fish.push({ o:f, t:9 }); } }
function fishJump(p){ const f = LIFE.fish.find(q => q.t > 1.4); if (!f) return; f.t = 0; f.p0 = new THREE.Vector3(p.x, 0, p.z); f.dir = Math.random() * 6.28; f.o.visible = true; SFX.pop && SFX.pop(); for (let k = 0; k < 3; k++) foam(f.p0, .6); }
function lifeClick(v){ let hit = false;
  for (const c of LIFE.chickens){ if (c.o.position.distanceTo(v) < 3.2){ c.run = 1.6; const away = c.o.position.clone().sub(v).setY(0).normalize(); c.tgt = c.o.position.clone().addScaledVector(away, 6); hit = true; if (AC){ const o = AC.createOscillator(), g = AC.createGain(); o.type = "square"; o.frequency.setValueAtTime(900, AC.currentTime); o.frequency.exponentialRampToValueAtTime(500, AC.currentTime + .12); g.gain.setValueAtTime(.05, AC.currentTime); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + .15); o.connect(g); g.connect(master); o.start(); o.stop(AC.currentTime + .16); } } }
  for (const g of LIFE.perch){ if (!g.fly && g.o.position.distanceTo(v) < 3.5){ g.fly = .01; hit = true; gullCry(); } }
  for (const f of AMB.folk){ if (f.o.visible && f.o.position.distanceTo(v) < 3){ f.wave = 2.2; play(f.o, "emote-yes"); hit = true; } }
  return hit; }
function gullCry(){ if (!AC || muted) return; const t0 = AC.currentTime; for (let i = 0; i < 2 + Math.floor(Math.random() * 2); i++){ const o = AC.createOscillator(), g = AC.createGain(); o.type = "triangle"; const s = t0 + i * .22; o.frequency.setValueAtTime(1500 + Math.random() * 300, s); o.frequency.exponentialRampToValueAtTime(950, s + .18); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.035, s + .03); g.gain.exponentialRampToValueAtTime(.001, s + .2); o.connect(g); g.connect(AMBS.bus || master); o.start(s); o.stop(s + .22); } }
/* time of day */
const DAYP = { morning:{ sun:"#ffd9a8", sk:"#5aa6e0", hor:"#ffe7cc", fog:"#f6e6d2", pos:[-90, 45, -40], k:1.5 }, noon:{ sun:"#fff0d2", sk:"#3d9be0", hor:"#cdeffb", fog:"#cdeffb", pos:[-60, 90, -80], k:1.75 }, golden:{ sun:"#ffb36a", sk:"#6c9bd6", hor:"#ffcf9c", fog:"#f3d2b0", pos:[90, 35, -60], k:1.55 } };
function dayPhase(){ const st = Math.max(0, SAVE.step || 0), T = Math.max(1, TOTAL_STEPS || 12); if (ISLAND === 1) return st <= 2 ? "morning" : st >= 10 ? "golden" : "noon"; const f = st / T; return f < .17 ? "morning" : f > .72 ? "golden" : "noon"; }
const _dc = { sun:new THREE.Color(), sk:new THREE.Color(), hor:new THREE.Color(), fog:new THREE.Color(), pos:new THREE.Vector3(), k:1.75, init:false };
function dayUpdate(dt){ const P = DAYP[dayPhase()]; const a = _dc.init ? Math.min(1, dt * .5) : 1; _dc.init = true;
  _dc.sun.lerp(C(P.sun), a); _dc.sk.lerp(new THREE.Color(P.sk), a); _dc.hor.lerp(new THREE.Color(P.hor), a); _dc.fog.lerp(C(P.fog), a); _dc.pos.lerp(new THREE.Vector3(...P.pos), a); _dc.k += (P.k - _dc.k) * a;
  sSun.color.copy(_dc.sun); sSun.position.copy(_dc.pos); sky.material.uniforms.top.value.copy(_dc.sk); sky.material.uniforms.hor.value.copy(_dc.hor); }
/* ambient sound */
const AMBS = { on:false };
function startAmb(){ if (AMBS.on || !AC) return; AMBS.on = true; const len = AC.sampleRate * 3, buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0); let b = 0; for (let i = 0; i < len; i++){ const w = Math.random() * 2 - 1; b = (b + .02 * w) / 1.02; d[i] = b * 3.5 + w * .08; }
  AMBS.bus = AC.createGain(); AMBS.bus.gain.value = 0; AMBS.bus.connect(master);
  const mk = (type, f, q, g0) => { const src = AC.createBufferSource(); src.buffer = buf; src.loop = true; src.playbackRate.value = .7 + Math.random() * .6; const fl = AC.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = AC.createGain(); g.gain.value = g0; src.connect(fl); fl.connect(g); g.connect(AMBS.bus); src.start(); return g; };
  AMBS.wave = mk("lowpass", 520, .7, .5); AMBS.wind = mk("bandpass", 900, .6, .06); AMBS.town = mk("bandpass", 320, 1.2, 0); AMBS.next = AC.currentTime + 3; }
function ambUpdate(t){ if (!AC) return; if (!AMBS.on) startAmb(); if (!AMBS.bus) return; const sea = ACTIVE === "sea" && !document.hidden; AMBS.bus.gain.setTargetAtTime(muted ? 0 : (sea ? .9 : .25) * SETTINGS.sfx, AC.currentTime, .6);
  AMBS.wave.gain.setTargetAtTime(.35 + .3 * (Math.sin(t * .55) * .5 + .5), AC.currentTime, .4); AMBS.town.gain.setTargetAtTime(WALK.on ? .05 + .03 * Math.sin(t * 1.7) : 0, AC.currentTime, .5);
  if (sea && AC.currentTime > AMBS.next){ AMBS.next = AC.currentTime + 5 + Math.random() * 7; if (nightNow < .4) gullCry(); } }
function lifeUpdate(dt, t){ if (!LIFE.built) return; dayUpdate(dt); ambUpdate(t);
  for (const m of LIFE.puffs){ if (m.userData.t > 1) continue; m.userData.t += dt; const u = m.userData.t; m.position.addScaledVector(m.userData.v, dt); m.scale.setScalar(.6 + u * 1.4); m.material.opacity = .65 * (1 - u); if (u > 1) m.visible = false; }
  for (const m of LIFE.foam){ if (m.userData.t > 1.6) continue; m.userData.t += dt; const u = m.userData.t / 1.6; m.scale.setScalar((.6 + u * 1.8) * m.userData.s); m.material.opacity = .7 * (1 - u); if (u >= 1) m.visible = false; }
  const movers = [postBoat, SEA.arr, ...AMB.boats.map(b => b.o), ...LIFE.wake]; for (const o of movers){ if (!o || !o.parent) continue; const lp = LIFE.last.get(o); const p = o.position; if (lp){ const d = Math.hypot(p.x - lp.x, p.z - lp.z); if (d > 1.1){ foam(lp, o === postBoat || o === SEA.arr ? 1.5 : 1); LIFE.last.set(o, p.clone()); } } else LIFE.last.set(o, p.clone()); }
  for (const c of LIFE.chickens){ const o = c.o; if (c.run > 0){ c.run -= dt; const dv = c.tgt.clone().sub(o.position).setY(0); if (dv.length() > .3){ dv.normalize(); const np = o.position.clone().addScaledVector(dv, 9 * dt); if (walkable(toMapS(np))) o.position.copy(np); o.rotation.y = Math.atan2(dv.x, dv.z); } o.position.y = 1.3 + Math.abs(Math.sin(t * 18)) * .35; if (Math.random() < .2) puff(o.position.clone().setY(1.4)); }
    else { c.peck -= dt; o.position.y = 1.3; o.children[1].position.y = 1.15 - (c.peck < .3 && c.peck > 0 ? .25 : 0); if (c.peck < 0){ c.peck = 1.5 + Math.random() * 3; if (Math.random() < .5){ o.rotation.y += (Math.random() - .5) * 2; const np = o.position.clone().add(new THREE.Vector3(Math.sin(o.rotation.y), 0, Math.cos(o.rotation.y)).multiplyScalar(.8)); if (walkable(toMapS(np)) && np.distanceTo(c.home) < 9) o.position.copy(np); } } } }
  for (const g of LIFE.perch){ const o = g.o; if (g.fly > 0){ g.fly += dt; o.position.y = g.home.y + g.fly * g.fly * 3; o.position.x += dt * 6; o.position.z -= dt * 8; g.o.userData.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * Math.sin(t * 22) * .8); if (g.fly > 6){ g.fly = 0; o.position.copy(g.home); } } else { g.o.userData.wings.forEach(w => w.rotation.z = 0); if (Math.random() < dt * .3) o.rotation.y += (Math.random() - .5); } }
  for (const f of LIFE.fish){ if (f.t > 1.4) continue; f.t += dt; const u = f.t / 1.2; if (u > 1){ f.o.visible = false; if (f.t - dt <= 1.2) for (let k = 0; k < 2; k++) foam(f.o.position, .5); continue; } const dx = Math.cos(f.dir) * u * 4, dz = Math.sin(f.dir) * u * 4; f.o.position.set(f.p0.x + dx, Math.sin(u * Math.PI) * 3.2 - .2, f.p0.z + dz); f.o.rotation.set(Math.cos(u * Math.PI) * 1.1, -f.dir + Math.PI / 2, 0); }
  if (ACTIVE === "sea" && !SEADRAW.on && Math.random() < dt * .25){ const c = sView.look; const a = Math.random() * 6.28, r = 12 + Math.random() * 20; const p = new THREE.Vector3(c.x + Math.cos(a) * r, 0, c.z + Math.sin(a) * r); if (!walkable(toMapS(p)) && !(SHORE_HIT(p))) fishJump(p); }
  for (const f of AMB.folk){ if (f.wave > 0){ f.wave -= dt; if (f.wave <= 0) play(f.o, "walk"); } } }
function SHORE_HIT(p){ const m = toMapS(p); return ISL.some(i => Math.hypot(m.x - i.x, m.y - i.y) < i.r * KF * 1.4); }
function buildShoreMask(polys){ const S = 1024, cv = document.createElement("canvas"); cv.width = cv.height = S; const x = cv.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, S, S);
  const tp = v => [(v.x + 180) / 360 * S, (v.z + 180) / 360 * S]; const path = pts => { x.beginPath(); pts.forEach((v, k) => { const [px, py] = tp(v); k ? x.lineTo(px, py) : x.moveTo(px, py); }); x.closePath(); };
  x.filter = "blur(26px)"; x.fillStyle = "rgba(255,255,255,.75)"; polys.forEach(p => { path(p); x.fill(); }); x.filter = "blur(9px)"; x.fillStyle = "rgba(255,255,255,.55)"; polys.forEach(p => { path(p); x.fill(); }); x.filter = "none"; x.fillStyle = "#fff"; polys.forEach(p => { path(p); x.fill(); });
  const tx = new THREE.CanvasTexture(cv); tx.flipY = false; waterU.mask.value = tx; }
water.rotation.x = -Math.PI / 2; sScene.add(water);
const fogs = [];
{ const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const tx = new THREE.CanvasTexture(cv); for (let i = 0; i < 40; i++){ const m = new THREE.Sprite(new THREE.SpriteMaterial({ map:tx, transparent:true, opacity:0, depthWrite:false, color:0xe6ecee })); const s = 30 + R() * 40; m.scale.set(s, s * .5, 1);
    m.position.set((-60 + R() * 120) * KH, 2 + R() * 8, (-50 + R() * 110) * KH); m.userData = { v:1 + R() * 2, o:.4 + R() * .4 }; sScene.add(m); fogs.push(m); } }
let fogTarget = 0, fogNow = 0, nightTarget = 0, nightNow = 0;
const winMat = new THREE.MeshStandardMaterial({ color:C("#35556e"), emissive:C("#ffc56a"), emissiveIntensity:0, roughness:.4 });
function blobShape(i, scale = 1){ const s = new THREE.Shape(); i.shape.forEach(([dx, dy], k) => { const p = W(i.x + dx * scale * KF, i.y + dy * scale * KF); k ? s.lineTo(p.x, -p.z) : s.moveTo(p.x, -p.z); }); s.closePath(); return s; }
const SHORE = [];
const LAND_GRASS = new THREE.MeshStandardMaterial({ color:C("#ffffff"), map:(() => { const S = 256, cv = document.createElement("canvas"); cv.width = cv.height = S; const x = cv.getContext("2d"); x.fillStyle = "#5fbb33"; x.fillRect(0, 0, S, S); for (let k = 0; k < 70; k++){ const r = 10 + Math.random() * 34; x.fillStyle = ["#6cc83c", "#54ad2e", "#72cf45", "#4ea52b"][k % 4]; x.globalAlpha = .55; x.beginPath(); x.ellipse(Math.random() * S, Math.random() * S, r, r * .7, Math.random() * 3, 0, 7); x.fill(); } const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 26, 1 / 26); t.encoding = THREE.sRGBEncoding; return t; })(), roughness:.9, flatShading:true }), LAND_ROCK = new THREE.MeshStandardMaterial({ color:C("#a8835c"), roughness:.95, flatShading:true }), LAND_SAND = new THREE.MeshStandardMaterial({ color:C("#f2d48a"), roughness:.95, flatShading:true });
const jitterGeo = (g, amp, topY, seed = 0) => { const P = g.attributes.position; for (let k = 0; k < P.count; k++){ const x = P.getX(k), y = P.getY(k), z = P.getZ(k); const hh = Math.sin(x * 1.7 + z * .9 + seed) * 43758.5453, f1 = hh - Math.floor(hh), h2 = Math.sin(x * .8 - z * 1.3 + seed * 2) * 24634.6345, f2 = h2 - Math.floor(h2); const top = y > topY - .05; P.setXYZ(k, x + (f1 - .5) * amp * (top ? .5 : 1), y + (top ? (f2 - .5) * amp * .25 : (f2 - .5) * amp * .5), z + (f2 - .5) * amp * (top ? .5 : 1)); } g.computeVertexNormals(); };
function landMesh(shape, h, color, parent = sScene){
  const pts = shape.getPoints(); if (parent === sScene) SHORE.push(pts.map(q => ({ x:q.x, z:-q.y })));
  const sand = /^#(E|F|D)/i.test(color) && h < 1.2; const grp = new THREE.Group(); parent.add(grp);
  if (h <= 1.2){ const gs = new THREE.ExtrudeGeometry(shape, { depth:.15, bevelEnabled:true, bevelSize:2.2, bevelThickness:.55, bevelSegments:2, curveSegments:5 }); gs.rotateX(-Math.PI / 2); gs.translate(0, -.55, 0); jitterGeo(gs, .5, .15, 3); put(gs, LAND_SAND, 0, 0, 0, grp); }
  const g = new THREE.ExtrudeGeometry(shape, { depth:h, steps:2, bevelEnabled:true, bevelSize:.45, bevelThickness:.4, bevelSegments:1, curveSegments:6 }); g.rotateX(-Math.PI / 2); g.translate(0, -.5, 0); jitterGeo(g, .6, h - .1, h * 7);
  const m = put(g, sand ? [LAND_SAND, LAND_SAND] : [LAND_GRASS, LAND_ROCK], 0, 0, 0, grp); m.castShadow = true; m.receiveShadow = true; return grp; }
const HOUSES = ["hx/building-house", "hx/building-village", "hx/building-cabin", "hx/building-house", "hx/building-farm", "hx/building-village"];
const COT_WALL = ["#e0a86a", "#f1dcb4", "#d89a5c", "#f4e6c8", "#c98d56"], COT_ROOF = ["#e2603a", "#3fa66a", "#e9b43c", "#3a8fbf", "#c9483a"];
function gableGeo(w, d, h){ const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, h); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth:d, bevelEnabled:false }); g.translate(0, 0, -d / 2); return g; }
function cottage(s = 1, wall, roof, big = false){ const g = new THREE.Group(); const w = (big ? 5.6 : 3) * s, d = (big ? 4.4 : 2.6) * s, h = (big ? 3.4 : 2.1) * s; const wm = mat(wall || COT_WALL[Math.floor(R() * COT_WALL.length)]), rm = mat(roof || COT_ROOF[Math.floor(R() * COT_ROOF.length)]), dark = mat("#7a4a2a"), stone = mat("#b9b1a2");
  put(new THREE.BoxGeometry(w + .3, .45 * s, d + .3), stone, 0, .22 * s, 0, g); put(new THREE.BoxGeometry(w, h, d), wm, 0, .45 * s + h / 2, 0, g);
  for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) put(new THREE.BoxGeometry(.22 * s, h, .22 * s), dark, cx * w / 2, .45 * s + h / 2, cz * d / 2, g);
  put(new THREE.BoxGeometry(w + .1, .16 * s, d + .1), dark, 0, .45 * s + h, 0, g);
  const rh = (big ? 2.4 : 1.5) * s, rf = put(gableGeo(w + .7 * s, d + .7 * s, rh), rm, 0, .45 * s + h + .08, 0, g); rf.rotation.y = Math.PI / 2;
  put(new THREE.BoxGeometry(.55 * s, .9 * s, .55 * s), stone, w * .25, .45 * s + h + rh * .6, d * .15, g);
  put(new THREE.BoxGeometry(.7 * s, 1.25 * s, .1), dark, -w * .22, .45 * s + .62 * s, d / 2 + .04, g, false);
  for (const wx of big ? [w * .12, w * .34] : [w * .22]){ put(new THREE.BoxGeometry(.75 * s, .7 * s, .08), winMat, wx, .45 * s + h * .58, d / 2 + .05, g, false); put(new THREE.BoxGeometry(.95 * s, .14 * s, .14), dark, wx, .45 * s + h * .58 - .42 * s, d / 2 + .08, g, false); }
  put(new THREE.BoxGeometry(.75 * s, .7 * s, .08), winMat, 0, .45 * s + h * .58, -d / 2 - .05, g, false);
  if (big){ const t = new THREE.Group(); t.position.set(-w * .3, .45 * s + h, -d * .1); g.add(t); put(new THREE.BoxGeometry(1.5 * s, 2.6 * s, 1.5 * s), wm, 0, 1.3 * s, 0, t); const tr = put(new THREE.ConeGeometry(1.25 * s, 1.6 * s, 4), rm, 0, 2.6 * s + .8 * s, 0, t); tr.rotation.y = Math.PI / 4; put(new THREE.BoxGeometry(.6 * s, .6 * s, .1), winMat, 0, 1.6 * s, .76 * s, t, false); }
  return g; }
function house(px, pz, s = 1, wall = "#F1E4CE", roof = "#C25B3A", parent = sScene, y = .9){ { const g = cottage(s * 1.05); g.position.set(px, y - .1, pz); if (parent === sScene) OBST.push({ x:px, z:pz, r:2.1 * s }); if (R() < .5){ (AMB.chim = AMB.chim || []).push(new THREE.Vector3(px, y + 4.6 * s, pz)); } g.rotation.y = (R() - .5) * 1.2 + (R() < .5 ? Math.PI : 0); parent.add(g); return g; }
  const g = new THREE.Group(); g.position.set(px, y, pz); g.rotation.y = (R() - .5) * .6; parent.add(g);
  const w = 2.6 * s, d = 2.4 * s, h = 2 * s + R() * s; put(new THREE.BoxGeometry(w, h, d), REAL() ? new THREE.MeshStandardMaterial({ color:C(wall), map:PLASTER, roughness:.9 }) : mat(wall), 0, h / 2, 0, g);
  const r = put(new THREE.ConeGeometry(Math.hypot(w, d) / 2 * 1.08, 1.4 * s, 4), mat(roof), 0, h + .7 * s, 0, g); r.rotation.y = Math.PI / 4;
  put(new THREE.BoxGeometry(.5 * s, .6 * s, .08), winMat, w * .22, h * .6, d / 2 + .03, g, false); return g; }
/* island 2 scenery: rocky islets from the Nature Kit, a clock tower */
const PALMS = ["nk/tree_palm", "nk/tree_palmBend", "nk/tree_palmTall", "nk/tree_palmDetailedTall", "nk/tree_palmDetailedShort", "nk/tree_palmShort"], FLORA = ["nk/plant_bushDetailed", "nk/plant_flatTall", "nk/grass_leafsLarge", "nk/plant_bush", "nk/grass_leafs", "nk/flower_redB", "nk/flower_yellowB", "nk/flower_purpleA", "nk/rock_smallA", "nk/rock_smallC", "nk/plant_flatShort", "nk/log"];
function flora(i, n){ for (let k = 0; k < n; k++){ const a = R() * 6.28, d = (.15 + R() * .7) * i.r * KF * .9; const p = W(i.x + Math.cos(a) * d, i.y + Math.sin(a) * d); const t = model(FLORA[Math.floor(R() * FLORA.length)], { h:.5 + R() * .8, ry:R() * 6 }); if (t){ t.position.set(p.x, 1.35, p.z); sScene.add(t); } } }
const NK_TALL = ["nk/rock_tallA", "nk/rock_tallB", "nk/rock_tallC", "nk/rock_tallE", "nk/stone_tallA", "nk/stone_tallB"], NK_LARGE = ["nk/rock_largeA", "nk/rock_largeB", "nk/rock_largeC", "nk/rock_largeD", "nk/stone_largeA", "nk/cliff_large_rock", "nk/cliff_top_rock"];
function cliffIslet(i){ const w = W(i.x, i.y); const n = 3 + Math.round(i.r * 4); for (let k = 0; k < n; k++){ const a = k / n * 6.28 + R(), d = k === 0 ? 0 : (.35 + R() * .55) * i.r * K * .55; const tall = k === 0 || R() < .4;
    const m = model((tall ? NK_TALL : NK_LARGE)[Math.floor(R() * (tall ? NK_TALL : NK_LARGE).length)], { h:(tall ? 5.5 + R() * 4.5 : 2.2 + R() * 2) * (i.r / .8), ry:R() * 6 });
    if (m){ m.traverse(c => { if (c.isMesh && c.material){ c.material = c.material.clone(); c.material.color.lerp(C(k === 0 ? "#7d756c" : "#8f877c"), .55); } }); m.position.set(w.x + Math.cos(a) * d, -.6, w.z + Math.sin(a) * d); sScene.add(m); } }
  const f = W(i.x, i.y); if (R() < .6){ const g = model("nk/grass_large", { h:.9 }); if (g){ g.position.set(f.x + 1.5, 0, f.z + 1); sScene.add(g); } } }
function nkScatter(i, n){ const w = W(i.x, i.y); for (let k = 0; k < n; k++){ const a = R() * 6.28, d = (.6 + R() * .3) * i.r * K * .55; const m = model(NK_LARGE[Math.floor(R() * 4)], { h:1.6 + R() * 1.2, ry:R() * 6 }); if (m){ m.position.set(w.x + Math.cos(a) * d, .3, w.z + Math.sin(a) * d); sScene.add(m); } } }
/* island 3 scenery: castle towers from the Castle Kit, a hexagon plaza from the Hexagon Kit */
function castleTower(x, z, kind, y0 = 1, sc = 1){ const parts = kind === "hex" ? [["ck/tower-hexagon-base", 3], ["ck/tower-hexagon-mid", 3], ["ck/tower-hexagon-top", 2.4], ["ck/tower-hexagon-roof", 3]] : [["ck/tower-square-base", 3], ["ck/tower-square-mid-windows", 3], ["ck/tower-square-top-roof", 4]];
  let y = y0; const g = new THREE.Group(); for (const [n, h] of parts){ const m = model(n, { h:h * sc }); if (!m) continue; m.position.set(0, y - y0, 0); g.add(m); const bb = new THREE.Box3().setFromObject(m); y += (bb.max.y - bb.min.y) * .96; }
  g.position.set(x, y0, z); sScene.add(g); const f = model("ck/flag", { h:2.2 * sc }); if (f){ f.position.set(x, y + .1, z); sScene.add(f); } return g; }
function buildHarborTown(){ [[5.6, .9], [7.6, .9], [11.4, .9], [13.4, .9]].forEach(([x, y], k) => { const w = W(x, y + .35); const d = model("pk/structure-platform-dock", { h:1.2 }); if (d){ d.position.set(w.x, .1, w.z - 2); sScene.add(d); } });
  [[6.4, -.4, "pk/crate"], [7.0, -.35, "pk/barrel"], [10.2, -.4, "pk/crate"], [10.8, -.35, "pk/crate"], [12.6, -.4, "pk/barrel"], [4.4, -1.4, "pk/chest"], [13.8, -1.6, "fd/bag"]].forEach(([x, y, n]) => { const w = W(x, y); const m = model(n, { h:1.3, ry:R() * 6 }); if (m){ m.position.set(w.x, 1.3, w.z); sScene.add(m); } });
  for (const x of [5.4, 11.6]){ const w = W(x, .25); const l = model("ft/lantern", { h:2.8 }); if (l){ l.position.set(w.x, 1.3, w.z); sScene.add(l); } }
  { const w = W(8.5, -1.6); const m = model("pk/mast-ropes", { h:7 }); if (m){ m.position.set(w.x + 6, 1.3, w.z - 2); sScene.add(m); } } }
function buildMarketTown(){ const goods = ["fd/apple", "fd/orange", "fd/watermelon", "fd/pumpkin", "fd/bread", "fd/cheese", "fd/fish", "fd/grapes", "fd/lemon", "fd/eggplant", "fd/cabbage", "fd/bottle-oil"]; const st = ["ft/stall-red", "ft/stall-green", "ft/stall"];
  [[3.6, -.45], [4.9, -.45], [6.2, -.45], [10.8, -.45], [12.1, -.45], [13.4, -.45], [4.2, -2.9], [12.9, -2.9]].forEach(([x, y], k) => { const w = W(x, y); const m = model(st[k % 3], { h:3.2, ry:y < -1 ? Math.PI : 0 }); if (m){ m.position.set(w.x, 1.3, w.z); sScene.add(m); }
    for (let j = 0; j < 3; j++){ const g = model(goods[(k * 3 + j) % goods.length], { h:.8 }); if (g){ g.position.set(w.x - 1.6 + j * 1.6, 2.55, w.z + (y < -1 ? -.9 : .9)); sScene.add(g); } } });
  [[7.2, -.3, "ft/cart"], [9.8, -.3, "ft/cart"], [5.5, -1.3, "fd/barrel"], [11.5, -1.3, "fd/barrel"], [6.9, -2.9, "pk/crate"], [10.1, -2.9, "pk/barrel"], [3.0, -1.4, "fd/bag"], [14.1, -1.4, "fd/bag"]].forEach(([x, y, n]) => { const w = W(x, y); const m = model(n, { h:n === "ft/cart" ? 1.7 : 1.3, ry:R() * 6 }); if (m){ m.position.set(w.x, 1.3, w.z); sScene.add(m); } });
  for (const x of [5.6, 11.4]){ const w = W(x, .2); const b = model("ft/banner-red", { h:4 }); if (b){ b.position.set(w.x, 1.3, w.z); sScene.add(b); } }
  for (let k = 0; k < 6; k++){ const w = W(4 + k * 2, -1.0); const l = model("ft/lantern", { h:2.6 }); if (l){ l.position.set(w.x, 1.3, w.z); sScene.add(l); } } }
function buildSaltTown(){ const brine = new THREE.MeshStandardMaterial({ color:C("#cfe3ea"), roughness:.25, metalness:.1 }), salt = mat("#FBF8EF");
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++){ const x0 = 10.4 + c * 1.35, y0 = -1.0 - r * 1.25, w0 = W(x0, y0), w1 = W(x0 + 1.15, y0 - 1.05); const cx = (w0.x + w1.x) / 2, cz = (w0.z + w1.z) / 2, sx = Math.abs(w1.x - w0.x), sz = Math.abs(w1.z - w0.z);
    put(new THREE.BoxGeometry(sx + .8, .5, sz + .8), mat("#b9a98a"), cx, 1.2, cz, sScene); put(new THREE.BoxGeometry(sx, .2, sz), (r + c) % 2 ? salt : brine, cx, 1.42, cz, sScene);
    if ((r + c) % 2){ for (let k = 0; k < 2; k++) put(new THREE.ConeGeometry(.7, 1, 8), salt, cx + (k - .5) * 3, 1.9, cz, sScene); } }
  { const w = W(3.4, -2.4); const m = model("ft/windmill", { h:9, ry:.6 }); if (m){ m.position.set(w.x, 1.3, w.z); sScene.add(m); } }
  for (let k = 0; k < 8; k++){ const w = W(9.9 + k * .75, -.45); const f = model("nk/fence_simple", { h:1.1 }); if (f){ f.position.set(w.x, 1.3, w.z); sScene.add(f); } }
  [[6.2, -.4, "pk/barrel"], [7.0, -.35, "fd/bag"], [5.0, -1.2, "fd/bag"], [9.2, -2.9, "pk/crate"]].forEach(([x, y, n]) => { const w = W(x, y); const m = model(n, { h:1.3, ry:R() * 6 }); if (m){ m.position.set(w.x, 1.3, w.z); sScene.add(m); } }); }
function buildCastleTown(){ const hx = []; for (let q = -3; q <= 3; q++) for (let r = -2; r <= 2; r++){ const px = 8.5 + (q + r * .5) * .55, py = -1.6 + r * .48; if (Math.hypot(px - 8.5, (py + 1.6) * 1.4) > 1.9) continue; const w = W(px, py); const t = model((q + r) % 3 === 0 ? "hx/grass" : "hx/stone", { h:.5 }); if (t){ t.position.set(w.x, 1.05, w.z); t.rotation.y = Math.PI / 6; sScene.add(t); } }
  for (const [x, y, k] of [[7.1, .5, "square"], [9.9, .5, "square"], [4.4, .5, "hex"], [14.4, .5, "hex"]]){ const w = W(x, y); castleTower(w.x, w.z, k, 1.2, .95); }
  const g = model("ck/gate", { h:4 }); if (g){ const w = W(8.5, .25); g.position.set(w.x, 1.15, w.z); sScene.add(g); }
  for (let k = 0; k < 6; k++){ const wl = model("ck/wall", { h:2.6 }); if (!wl) continue; const w = W(5.8 + k * 1.15 + (k > 2 ? 1.1 : 0), .35); wl.position.set(w.x, 1.1, w.z); sScene.add(wl); } }
let CLOCK = null;
function buildClockTower(){ const p = W(12.6, -1.2); const t = model("pk/tower-complete-large", { h:15 }); if (!t) return; t.position.set(p.x, 1.3, p.z); sScene.add(t);
  const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.fillStyle = "#f6ecd2"; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.fill(); x.lineWidth = 10; x.strokeStyle = "#5a3418"; x.stroke();
  x.fillStyle = "#3a2412"; for (let k = 0; k < 12; k++){ const a = k / 12 * 6.283; x.save(); x.translate(128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96); x.rotate(a); x.fillRect(-4, -12, 8, 24); x.restore(); }
  const face = new THREE.Mesh(new THREE.CircleGeometry(1.5, 32), new THREE.MeshStandardMaterial({ map:new THREE.CanvasTexture(cv), roughness:.7 })); face.position.set(p.x, 1.3 + 11.2, p.z + 2.15); sScene.add(face);
  const hand = (len, w, c) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, .06), new THREE.MeshStandardMaterial({ color:C(c) })); m.position.y = len / 2; g.add(m); g.position.copy(face.position).add(new THREE.Vector3(0, 0, .06)); sScene.add(g); return g; };
  CLOCK = { face, h:hand(.85, .14, "#2a1a0e"), m:hand(1.25, .09, "#2a1a0e") }; CLOCK.h.rotation.z = -Math.PI / 2; }
function lighthouse(x, y, h = 9){ const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color:C(c), roughness:.6, flatShading:false }, o)); const g = new THREE.Group(); const p = W(x, y); g.position.set(p.x, 1.2, p.z); sScene.add(g);
  for (let i = 0; i < 4; i++){ const rb = 1.25 - i * .12; put(new THREE.CylinderGeometry(rb - .1, rb, h / 4, 16), mat(i % 2 ? "#F3EAD8" : "#C2412D"), 0, h / 8 + i * h / 4, 0, g); }
  put(new THREE.CylinderGeometry(1.15, 1.15, .25, 16), mat("#3b3448"), 0, h + .1, 0, g);
  const lm = new THREE.MeshStandardMaterial({ color:C("#fff0c0"), emissive:C("#ffc860"), emissiveIntensity:.5 }); put(new THREE.SphereGeometry(.55, 12, 10), lm, 0, h + .75, 0, g, false);
  put(new THREE.ConeGeometry(1, 1, 16), mat("#C2412D"), 0, h + 1.7, 0, g); return { g, lamp:lm, h }; }
function rocks(x, y, r, parent = sScene){ if (REAL()) return realCrag(x, y, r, parent); const g = new THREE.Group(); parent.add(g); const p = W(x, y); const m = model(R() < .5 ? "pk/rocks-a" : "pk/rocks-b", { w:r * K0 * 1.7, ry:R() * 6 });
  if (m){ m.position.set(p.x, -.8, p.z); m.scale.y *= .7; g.add(m); } else for (let i = 0; i < 6; i++){ const q = put(new THREE.DodecahedronGeometry(1.5 + R() * 2, 0), mat(i % 2 ? "#8f8577" : "#a39a8c"), p.x + (R() - .5) * r * K0, R(), p.z + (R() - .5) * r * K0, g); q.rotation.set(R(), R(), R()); } return g; }
function realCrag(x, y, r, parent = sScene){ const g = new THREE.Group(); parent.add(g); const w = W(x, y);
  for (let k = 0; k < 3; k++){ const c = phClone("ph/cliff/cliff"); if (!c) break; const sc = r * K * (1.1 - k * .2) / 40.9; c.scale.set(sc, sc * (2.6 - k * .5), sc * 2.2); c.position.set(w.x + (R() - .5) * r * 2, -.6, w.z + (R() - .5) * r * 2); c.rotation.y = k * 2.1 + R(); g.add(c); }
  const rr = phClone("ph/rocks/rocks"); if (rr){ const sc = r * K * 2.6 / 59; rr.scale.set(sc, sc * 1.4, sc); rr.position.set(w.x, -.4, w.z); g.add(rr); } return g; }
const SHIPMAP = { "wc/boat-tug-b":["ph/shipM/shipM", 1.25], "wc/boat-fishing-small":["ph/shipS/shipS", 1.1], "pk/ship-pirate-small":["ph/shipL/shipL", 1.6], "wc/boat-sail-a":["ph/shipS/shipS", 1.1] };
function boatObj(n, len, color, flip, parent = sScene){ if (n.startsWith("wc/")) flip = true;
  if (REAL() && SHIPMAP[n]){ const [pn, k] = SHIPMAP[n]; const g = shipReal(pn, len * k); if (g){ parent.add(g); if (n === "pk/ship-pirate-small") g.traverse(c => { if (c.isMesh && /sail/i.test(c.material.name)){ c.material = c.material.clone(); c.material.color = C("#3a3440"); } }); return g; } } const g = new THREE.Group(); parent.add(g); const m = model(n, { len }); if (m){ m.position.y = -.5; if (flip) m.rotation.y = Math.PI; g.add(m); }
  else { put(new THREE.BoxGeometry(len * .32, 1, len), mat(color), 0, .2, 0, g); put(new THREE.BoxGeometry(len * .2, 1, len * .3), mat("#f3ead8"), 0, 1, len * .1, g); } return g; }
let F1L, F2L, postBoat; const SEA = {}; const GULLS = [];
/* ships stop in front of an island instead of sailing into it */
function pull(p, toward, extra = .5){ const isl = ISLETS.find(i => dist(p, i) < .05); if (!isl) return { x:p.x, y:p.y }; const rv = isl.r * KF + extra; const d = dist(p, toward) || 1; return { x:p.x + (toward.x - p.x) / d * rv, y:p.y + (toward.y - p.y) / d * rv }; }
function dockPath(pts){ return pts.map((p, i) => { const nb = pts[i - 1] || pts[i + 1]; return nb ? pull(p, nb) : { x:p.x, y:p.y }; }); }
function buildGulls(){ const m = new THREE.MeshStandardMaterial({ color:C("#f6f4ee"), side:THREE.DoubleSide, roughness:.8 });
  for (let i = 0; i < 9; i++){ const g = new THREE.Group(); const wl = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .35), m), wr = wl.clone(); wl.geometry.translate(-.7, 0, 0); wr.geometry = wl.geometry.clone(); wr.geometry.translate(1.4, 0, 0);
    wl.rotation.x = wr.rotation.x = -Math.PI / 2; const bl = new THREE.Group(), br = new THREE.Group(); bl.add(wl); br.add(wr); g.add(bl, br); g.add(new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 6), m)); sScene.add(g);
    GULLS.push({ g, bl, br, c:W(2 + R() * 14, 1 + R() * 12), r:(6 + R() * 14) * KH, a:R() * 6.28, sp:(.15 + R() * .2) * (R() < .5 ? 1 : -1), h:20 + R() * 10, ph:R() * 6 }); } }
const REAL = () => !!MODELS["ph/shipM/shipM"];
function phClone(n){ const m = MODELS[n]; if (!m) return null; const o = m.scene.clone(); o.traverse(c => { if (c.isMesh){ c.castShadow = true; c.receiveShadow = true; } }); return o; }
function phPart(n, re){ const o = phClone(n); if (!o) return null; const keep = []; o.traverse(c => { if (c !== o && re.test(c.name) && !keep.some(k => k === c.parent)) keep.push(c); });
  const g = new THREE.Group(); keep.filter(c => !keep.includes(c.parent)).forEach(c => { c.parent.remove(c); c.position.set(0, 0, 0); g.add(c); }); return g; }
function shipReal(n, len, draft = .28){ const o = phClone(n); if (!o) return null; const box = new THREE.Box3().setFromObject(o), sz = box.getSize(new THREE.Vector3()); const sc = len / Math.max(sz.z, sz.x);
  o.scale.setScalar(sc); let hull = null; o.traverse(c => { if (c.isMesh && /hull/i.test(c.name + (c.material ? c.material.name : ""))) hull = c; }); const hb = hull ? new THREE.Box3().setFromObject(hull) : box; o.position.y = -hb.min.y * sc - (hb.max.y - hb.min.y) * sc * draft; const g = new THREE.Group(); g.add(o); o.rotation.y = SHIP_FLIP; return g; }
let SHIP_FLIP = Math.PI;
function noiseTex(c1, c2, scale = 1){ const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.fillStyle = c1; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++){ x.fillStyle = (R() < .5 ? c2 : c1) + Math.floor(20 + R() * 60).toString(16); const r = 1 + R() * 5 * scale; x.beginPath(); x.arc(R() * 256, R() * 256, r, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(.08, .08); return t; }
let GRASS, SAND, PLASTER;
function cypress(px, pz, h, parent = sScene, y = 1.4){ const g = new THREE.Group(); g.position.set(px, y, pz); parent.add(g); const tm = new THREE.MeshStandardMaterial({ color:C("#2f4a2a"), roughness:.9 });
  put(new THREE.CylinderGeometry(.08, .12, h * .25, 6), new THREE.MeshStandardMaterial({ color:C("#4a3424") }), 0, h * .12, 0, g);
  const c = put(new THREE.SphereGeometry(.5, 10, 12), tm, 0, h * .55, 0, g); c.scale.set(h * .17, h * .5, h * .17);
  const c2 = put(new THREE.SphereGeometry(.5, 8, 10), new THREE.MeshStandardMaterial({ color:C("#3a5a31"), roughness:.9 }), h * .04, h * .5, h * .04, g); c2.scale.set(h * .14, h * .38, h * .14); return g; }
function buildSea(){
  if (REAL()){ try { const tl = new THREE.TextureLoader(); tl.load("models/ph/sky.jpg", t => { t.mapping = THREE.EquirectangularReflectionMapping; t.encoding = THREE.sRGBEncoding; const pm = new THREE.PMREMGenerator(renderer); sScene.environment = pm.fromEquirectangular(t).texture; t.dispose(); }); } catch(e){} }
  GRASS = REAL() ? new THREE.MeshStandardMaterial({ color:C("#8fb36a"), map:noiseTex("#86a95e", "#5d7f45"), roughness:.95 }) : null;
  PLASTER = REAL() ? (() => { const t = noiseTex("#f4efe6", "#cfc4b2", .6); t.repeat.set(.6, .6); return t; })() : null;
  SAND = REAL() ? new THREE.MeshStandardMaterial({ color:C("#e6d3a6"), map:noiseTex("#e3cf9d", "#b9a477"), roughness:.95 }) : null;
  const s = new THREE.Shape(); HOME.forEach(([x, y], i) => { const p = W(x, y); i ? s.lineTo(p.x, -p.z) : s.moveTo(p.x, -p.z); }); landMesh(s, .9, "#E2CC97");
  const s2 = new THREE.Shape(); [[1.8, .7], [4.8, .6], [15, .55], [16.2, 0], [16.6, -2.3], [12, -4.1], [6, -4.2], [1.6, -3.1], [.9, -.6]].forEach(([x, y], i) => { const p = W(x, y); i ? s2.lineTo(p.x, -p.z) : s2.moveTo(p.x, -p.z); }); landMesh(s2, 1.4, "#86BC60");
  const q0 = W(5, 1), q1 = W(15, 1); put(new THREE.BoxGeometry(q1.x - q0.x, 1.4, 1.6), mat("#B7A88F"), (q0.x + q1.x) / 2, .3, q0.z + .3, sScene); put(new THREE.BoxGeometry(q1.x - q0.x, .2, 1.8), mat("#D8CBB2"), (q0.x + q1.x) / 2, 1.05, q0.z + .3, sScene);
  for (let x = 5.5; x < 15; x += 1.5){ const p = W(x, 1); put(new THREE.CylinderGeometry(.22, .26, .6, 8), mat("#3b3330"), p.x, 1.35, p.z - .2, sScene); }
  const gp = W(8.5, -1.6); const hall = new THREE.Group(); hall.position.set(gp.x, 1.3, gp.z); sScene.add(hall); OBST.push({ x:gp.x, z:gp.z, r:4.6 }); const HALLM = cottage(1.15, "#f1dcb4", "#3a8fbf", true); if (HALLM){ hall.add(HALLM); hall.rotation.y = Math.PI; } else {
  put(new THREE.BoxGeometry(9, 4.6, 5.5), mat("#EFE3CC"), 0, 2.3, 0, hall); put(new THREE.BoxGeometry(9.6, .4, 6.1), mat("#9a6a3f"), 0, 4.8, 0, hall); put(new THREE.CylinderGeometry(2, 2, 2.4, 16), mat("#E6D6B8"), 0, 6.2, 0, hall);
  put(new THREE.SphereGeometry(2.1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat("#3E7C8F", { flatShading:false, roughness:.5 }), 0, 7.4, 0, hall); put(new THREE.ConeGeometry(.15, 1.6, 6), mat("#d8b54a"), 0, 10, 0, hall);
  for (let i = -3; i <= 3; i += 1.5) put(new THREE.BoxGeometry(.9, 1.6, .1), winMat, i, 2.6, 2.8, hall, false); }
  const walls = ["#F3EDE1", "#F1E4CE", "#EFD9B4", "#E9EEF0"], roofs = ["#C25B3A", "#B4513A", "#D06A43", "#A84A33"];
  [[3, -.6], [4.4, -1.8], [2.4, -2.2], [12, -1], [13.4, -2], [14.6, -.6], [11, -2.8], [15.4, -2.2], [5.6, -3.2], [13, -3.4], [6.4, -.4], [10.8, -.4]].filter(([hx, hy]) => ISLAND === 1 || (ISLAND === 2 && Math.hypot(hx - 12.6, hy + 1.2) > 1.3) || (ISLAND === 4 && Math.abs(hy + .4) > .5 && Math.hypot(hx - 8.5, hy + 1.6) > 1.4) || (ISLAND === 5 && Math.abs(hy + .4) > .5 && Math.hypot(hx - 8.5, hy + 1.6) > 1.4) || (ISLAND === 6 && (hx < 10 || hy > -.6) && Math.hypot(hx - 8.5, hy + 1.6) > 1.4 && Math.hypot(hx - 3.4, hy + 2.4) > .9) || (ISLAND === 3 && Math.hypot(hx - 8.5, hy + 1.6) > 2.4 && Math.hypot(hx - 5.6, hy + .8) > 1 && Math.hypot(hx - 11.6, hy + .8) > 1 && Math.hypot(hx - 13.6, hy + 2.4) > 1 && Math.hypot(hx - 3.6, hy + 2.2) > 1)).forEach(([x, y], i) => { const p = W(x, y); house(p.x, p.z, .9 + R() * .3, walls[i % 4], roofs[i % 4], sScene, 1.1); });
  [[6.2, .3], [10.6, .2], [14, .2]].forEach(([x, y]) => { const p = W(x, y); const m = model(R() < .5 ? "pk/barrel" : "pk/crate", { h:1, ry:R() * 6 }); if (m){ m.position.set(p.x, 1.3, p.z); sScene.add(m); } });
  for (const i of ISL){ if (i.id === "KK"){ if (REAL()) realCrag(i.x, i.y, 1.1); else rocks(i.x, i.y, 1.1); continue; }
    if (i.kind === "cliff"){ cliffIslet(i); continue; }
    if (i.kind === "keep"){ landMesh(blobShape(i), .9, "#B9B08F"); const p = W(i.x, i.y); castleTower(p.x, p.z, i.id === "K1" || i.id === "K3" ? "square" : "hex", 1.0); continue; }
    if (i.kind === "site"){ landMesh(blobShape(i), .7, "#8DBF6A"); if (ISLAND >= 5) nkScatter(i, 3); continue; }
    if (i.kind === "salt"){ landMesh(blobShape(i), .7, "#E9E1CC"); const p = W(i.x, i.y); for (let k = 0; k < 5; k++){ const c = put(new THREE.ConeGeometry(.9 + R() * .5, 1.3, 7), mat("#FBFAF5"), p.x + (R() - .5) * 8, 1.9, p.z + (R() - .5) * 6, sScene); } continue; }
    if (i.kind === "tower"){ landMesh(blobShape(i), .9, "#C9C2B0"); const p = W(i.x, i.y); const t = model("pk/tower-watch", { h:7.5, ry:R() * 6 }); if (t){ t.position.set(p.x, 1.0, p.z); sScene.add(t); } nkScatter(i, 2); continue; } landMesh(blobShape(i), .9, "#E7D3A0"); landMesh(blobShape(i, .74), 1.5, "#7FB65A");
    if (REAL()){ const r = phClone("ph/rocks/rocks"); if (r){ const w = W(i.x, i.y); const sc = i.r * K * 2.9 / 59; r.scale.set(sc, sc * 3.2, sc); r.position.set(w.x, -.25, w.z); r.rotation.y = R() * 6; sScene.add(r); } }
    const n = Math.max(1, Math.round(i.r * 2)); if (i.kind !== "light") for (let k = 0; k < n; k++){ const a = R() * 6.28, d = R() * i.r * .5 * KF; const p = W(i.x + Math.cos(a) * d, i.y + Math.sin(a) * d); if (REAL()){ cypress(p.x, p.z, 3.4 + R() * 2); continue; } const t = model(PALMS[Math.floor(R() * PALMS.length)], { h:3.6 + R() * 2, ry:R() * 6 }); if (t){ t.position.set(p.x, 1.35, p.z); sScene.add(t); } }
    if (i.kind !== "cliff") flora(i, 10 + Math.round(i.r * 10)); if (i.kind !== "light" && i.kind !== "cliff") for (let k = 0; k < 2; k++){ const a = R() * 6.28, d = (.35 + R() * .3) * i.r * KF; const p2 = W(i.x + Math.cos(a) * d, i.y + Math.sin(a) * d); const t2 = model(PALMS[Math.floor(R() * PALMS.length)], { h:3.4 + R() * 2.4, ry:R() * 6 }); if (t2){ t2.position.set(p2.x, 1.35, p2.z); sScene.add(t2); } }
    if (i.kind === "village"){ const p = W(i.x, i.y); house(p.x - 1, p.z - .4, .6, "#F3EDE1", "#B4513A", sScene, 1.4); house(p.x + 1.1, p.z + .5, .55, "#F1E4CE", "#C25B3A", sScene, 1.4); } }
  { const p = W(2.2, .4); house(p.x - 1, p.z, .6, "#F3EDE1", "#B4513A", sScene, 1.3); house(p.x + 1, p.z + .4, .55, "#F1E4CE", "#C25B3A", sScene, 1.3); }
  if (ISLAND === 4){ F1L = lighthouse(P.F.x, P.F.y, 9.5); F2L = null; buildHarborTown(); } else if (ISLAND === 5){ F1L = null; F2L = null; buildMarketTown(); } else if (ISLAND === 6){ F1L = null; F2L = null; buildSaltTown(); } else if (ISLAND === 3){ F1L = null; F2L = null; buildCastleTown(); } else if (ISLAND === 2){ F1L = lighthouse(P.F.x, P.F.y, 9.5); F2L = null; buildClockTower(); } else { F1L = lighthouse(P.F1.x, P.F1.y, 9); F2L = lighthouse(P.F2.x, P.F2.y, 7.5); } buildGulls();
  for (let k = 0; k < 40; k++){ const x = 1 + R() * 15.5, y = -4 + R() * 4.3; if (y > .4 || Math.abs(x - 8.5) < 3 && y < -.4) continue; const isP = R() < .55; const t = model(isP ? PALMS[Math.floor(R() * PALMS.length)] : FLORA[Math.floor(R() * 4)], { h:isP ? 3.6 + R() * 2.2 : 1 + R() * .8, ry:R() * 6 }); if (t){ const p = W(x, y); t.position.set(p.x, 1.3, p.z); sScene.add(t); OBST.push({ x:p.x, z:p.z, r:isP ? .6 : .5 }); } }
  for (let k = 0; k < 520; k++){ const x = 1 + R() * 15.5, y = -4 + R() * 4.3; if (y > .3 || Math.abs(x - 8.5) < 3 && y < -.4) continue; const t = model(R() < .12 ? FLORA[8 + Math.floor(R() * 2)] : [FLORA[0], FLORA[1], FLORA[2], FLORA[3], FLORA[4], FLORA[5], FLORA[6], FLORA[7], FLORA[10]][Math.floor(R() * 9)], { h:.6 + R() * 1.1, ry:R() * 6 }); if (t){ const p = W(x, y); t.position.set(p.x, 1.3, p.z); sScene.add(t); } }
  { const pm = mat("#e9d29a"); const strip = (x0, y0, x1, y1, wd = 1.6) => { const a = W(x0, y0), b = W(x1, y1); const L = a.distanceTo(b); const m = put(new THREE.BoxGeometry(L, .08, wd), pm, (a.x + b.x) / 2, 1.36, (a.z + b.z) / 2, sScene, false); m.receiveShadow = true; m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); };
    strip(1.6, -.75, 16, -.75, 2); strip(8.5, -.75, 8.5, -3.6, 1.8); strip(4, -.75, 3.2, -3.4, 1.4); strip(13, -.75, 13.8, -3.4, 1.4); }
  for (const [x, y] of [[3, -4.25], [5.2, -4.35], [11.6, -4.35], [14.2, -4.2], [7.4, -4.4]]){ const p = W(x, y); house(p.x, p.z, .9 + R() * .2, 0, 0, sScene, 3.3); }
  { const ter = (pts, h) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => { const p = W(x, y); i ? sh.lineTo(p.x, -p.z) : sh.moveTo(p.x, -p.z); }); landMesh(sh, h, "#86BC60", null); };
    const g1 = new THREE.Group(); sScene.add(g1); const lm = (pts, h) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => { const p = W(x, y); i ? sh.lineTo(p.x, -p.z) : sh.moveTo(p.x, -p.z); }); landMesh(sh, h, "#86BC60", g1); };
    lm([[1.4, -3.5], [4.5, -3.75], [7.5, -3.9], [10, -3.85], [13, -3.8], [16.3, -3.3], [16.4, -4.3], [12, -4.6], [6, -4.7], [1.4, -4.2]], 3.4);
    lm([[2.2, -4.1], [6, -4.3], [9.6, -4.45], [12.8, -4.25], [15.6, -4.1], [15.4, -5.4], [9, -5.7], [2.6, -5.3]], 5.6);
    for (let k = 0; k < 26; k++){ const x = 1.8 + R() * 14.2, y = -3.95 - R() * .55; const t = model(R() < .6 ? PALMS[Math.floor(R() * PALMS.length)] : FLORA[Math.floor(R() * 3)], { h:R() < .6 ? 3.6 + R() * 2.2 : 1.2, ry:R() * 6 }); if (t){ const p = W(x, y); t.position.set(p.x, y < -4.15 ? 5.5 : 3.3, p.z); sScene.add(t); } } }
  buildShoreMask(SHORE); buildAmbient(); addFolk(); buildCritters();
  postBoat = boatObj("pk/ship-medium", 8.5, "#2F7DD1", true); postBoat.position.copy(W(12.5, 1.9)); postBoat.rotation.y = Math.PI / 2;
}

/* =================== audio, voices, dialogs =================== */
/*@@SHARED@@*/
PEOPLE.ben = { n:"Ben", av:"🧒", pitch:1.2, rate:1 };
PEOPLE.rifat = { n:"Balıkçı Rıfat", rl:"Ağları rıhtımda", av:"🎣", pitch:.85, rate:.98 };
PEOPLE.nesrin = { n:"Fırıncı Nesrin", rl:"Kasabanın fırıncısı", av:"🥖", pitch:1.15, rate:1.03 };
PEOPLE.husnu = { n:"Hüsnü Dede", rl:"Büyük Fener’in bekçisi", av:"🏮", pitch:.7, rate:.9 };
{ const _b = book, _bn = bookNow;
  book = (title, items, now = 0, note = "") => { _b(title, items, now, note); if (BK.mesh) drawBook3D(); if (title && title !== BK.lastTitle && BK.mesh && innerWidth > 900 && ACTIVE === "table" && !window.__startAt){ BK.lastTitle = title; bookZoom(true); setTimeout(() => { if (BK.zoom) bookZoom(false); }, 2600 / (window.__speed || 1)); } };
  bookNow = (i, note) => { _bn(i, note); if (BK.mesh) drawBook3D(); }; }

/* =================== tools (input) =================== */
const TOOLS = { tool:null, mode:"seg", allowed:new Set(), modes:new Set(["seg"]) };
function allow(tools, modes, pick){ TOOLS.allowed = new Set(tools); TOOLS.modes = new Set(modes || ["seg"]); if (!TOOLS.modes.has(TOOLS.mode)) TOOLS.mode = [...TOOLS.modes][0];
  $("#tools").hidden = !tools.length; document.querySelectorAll(".tool").forEach(b => { const t = b.dataset.t; b.disabled = t !== "undo" && !TOOLS.allowed.has(t); });
  if (pick) selectTool(pick); else if (!TOOLS.allowed.has(TOOLS.tool)) selectTool(tools[0] || null); else selectTool(TOOLS.tool); }
function selectTool(t){ TOOLS.tool = t; document.querySelectorAll(".tool").forEach(b => b.classList.toggle("on", b.dataset.t === t));
  $("#modes").hidden = t !== "ruler"; document.querySelectorAll(".mode").forEach(b => { b.disabled = !TOOLS.modes.has(b.dataset.m); b.classList.toggle("on", b.dataset.m === TOOLS.mode); });
  canvas.style.cursor = t ? "crosshair" : "default"; }
document.querySelectorAll(".tool").forEach(b => b.onclick = () => { audio(); if (b.dataset.t === "undo"){ undo(); return; } if (!b.disabled) selectTool(b.dataset.t); });
document.querySelectorAll(".mode").forEach(b => b.onclick = () => { if (b.disabled) return; TOOLS.mode = b.dataset.m; selectTool("ruler"); });
const DRAW = []; const POINTS = {};
function addDraw(type, data, obj, locked = false){ const d = { type, ...data, obj, locked }; DRAW.push(d); return d; }
function undo(){ const last = DRAW.pop(); if (!last){ toast("Silinecek çizgi yok."); return; } if (last.locked){ DRAW.push(last); toast("Bu çizgi artık haritanın parçası, silinemez."); return; } [].concat(last.obj).forEach(o => fadeInk(o, 250)); if (TASK && TASK.onUndo) TASK.onUndo(last); }
const TEMP = []; const temp = o => { TEMP.push(o); return o; };
function clearBoard(){ for (const d of DRAW) [].concat(d.obj).forEach(o => fadeInk(o, 700)); DRAW.length = 0; for (const o of TEMP) o.isInk ? fadeInk(o, 700) : liftToken(o); TEMP.length = 0; }
/* ink shortcuts */
const seg = (a, b, color = COL.ink, kind = "seg", o = {}) => ink(Object.assign({ t:kind, a:{ x:a.x, y:a.y }, b:{ x:b.x, y:b.y }, color }, o));
const circ = (c, r, color = COL.ink, fill = 0, o = {}) => ink(Object.assign({ t:"circle", c:{ x:c.x, y:c.y }, r, color, fill }, o));
const dotI = (x, y, color = COL.ink, r) => ink({ t:"dot", p:{ x, y }, color, r });
const txt = (s, x, y, o = {}) => ink(Object.assign({ t:"text", text:s, p:{ x, y }, color:COL.ink }, o));
function namePoint(key, x, y, letter, color = COL.ink){ const d = dotI(x, y, color, 10); const l = txt(letter, x + .28, y + .36, { size:60, italic:false, color }); POINTS[key] = { x, y, letter, mesh:d, label:l }; return POINTS[key]; }

/* pointer -> map coordinates through the parchment */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function evMap(e){ const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); if (SEADRAW.on && ACTIVE === "sea"){ ray.setFromCamera(ndc, sCam); const v = new THREE.Vector3(); if (!ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -.45), v)) return null; return toMapS(v); } ray.setFromCamera(ndc, tCam); const h = ray.intersectObject(paper)[0]; if (!h) return null; return c2m(h.uv.x * CW, (1 - h.uv.y) * CH); }
window.__toScreen = (x, y) => { const v = SEADRAW.on && ACTIVE === "sea" ? W(x, y, .45).project(sCam) : m2t(x, y).project(tCam); const r = canvas.getBoundingClientRect(); return { x:r.left + (v.x + 1) / 2 * r.width, y:r.top + (1 - v.y) / 2 * r.height }; };
function snapToPoints(p, rad = .55, extra = []){ let best = null, bd = rad; for (const q of [...Object.values(POINTS), ...extra]){ const d = dist(p, q); if (d < bd){ bd = d; best = q; } } return best; }
const meas = $("#meas"); function showMeas(e, t){ if (!t || window.__nomeas){ meas.hidden = true; return; } meas.hidden = false; meas.textContent = t; meas.style.left = e.clientX + "px"; meas.style.top = e.clientY + "px"; }
let drag = null;
function rulerAlong(a, b){ const r = TOOL3D.ruler; const p = m2t(a.x, a.y), q = m2t(b.x, b.y); const d = q.clone().sub(p); d.y = 0; const L = d.length() || 1; d.normalize(); const n = new THREE.Vector3(-d.z, 0, d.x);
  const c = p.clone().addScaledVector(d, Math.min(L, r.userData.len) / 2).addScaledVector(n, -.95); r.position.set(c.x, p.y + .05, c.z); r.rotation.set(0, Math.atan2(-d.z, d.x), 0); }
canvas.addEventListener("pointerdown", e => {
  if (PZ.on && ACTIVE === "table"){ audio(); pzPointer("down", e); return; }
  if (ACTIVE === "sea" && WALK.on){ if (!busy) { audio(); walkClick(e); } return; }
  audio(); if (ACTIVE === "table" && BK.mesh){ const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, tCam);
    if (BK.zoom){ bookZoom(false); return; } if (ray.intersectObject(BK.mesh).length){ bookZoom(true); return; } }
  if (busy || !TASK || !(ACTIVE === "table" || SEADRAW.on)) return; const p = evMap(e); if (!p) return;
  if (TASK.onDown && TASK.onDown(p, e)){ canvas.setPointerCapture(e.pointerId); return; }
  const t = TOOLS.tool; if (!t) return;
  if (t === "point"){ TASK.onPoint && TASK.onPoint({ x:snapH(p.x), y:snapH(p.y) }); return; }
  if (t === "ruler"){ const extra = TASK.snaps ? TASK.snaps() : []; const a = snapToPoints(p, .6, extra);
    if (TOOLS.mode === "ray" && (TASK.rayFrom || TASK.rayFromAt)) drag = { kind:"ray", a:TASK.rayFromAt ? TASK.rayFromAt(p) : TASK.rayFrom };
    else if (!a){ toast("Cetveli bir noktaya dayayarak başla. Gerekirse önce nokta koy.", "bad"); return; }
    else drag = { kind:TOOLS.mode, a:{ x:a.x, y:a.y, key:a.key || a.letter } }; }
  if (t === "compass"){ const extra = TASK.snaps ? TASK.snaps() : []; const a = snapToPoints(p, .7, extra) || { x:snapH(p.x), y:snapH(p.y) }; drag = { kind:"circle", a:{ x:a.x, y:a.y } }; }
  if (t === "square"){ if (!TASK.squareFrom){ toast("Gönyeyi şimdi kullanmıyoruz."); return; } drag = { kind:"square", a:TASK.squareFrom }; }
  if (drag){ canvas.setPointerCapture(e.pointerId); SFX.chalk(); }
});
canvas.addEventListener("pointermove", e => {
  if (PZ.on && ACTIVE === "table"){ pzPointer("move", e); return; }
  if (TASK && TASK.onMove && TASK.dragging){ const p = evMap(e); if (p) TASK.onMove(p, e); return; }
  if (!drag) return; const p = evMap(e); if (!p) return; const a = drag.a; inkDirty = true;
  if (drag.kind === "seg" || drag.kind === "line"){ const extra = TASK.snaps ? TASK.snaps() : []; const s = snapToPoints(p, .6, extra); const b = s ? { x:s.x, y:s.y } : p; drag.b = b; drag.bKey = s ? (s.key || s.letter) : null;
    PREV = { t:drag.kind === "line" && dist(a, b) > .3 ? "line" : "seg", a, b, color:s ? COL.blue : COL.ink, alpha:.85, isInk:true, dash:s ? null : [14, 10] }; rulerAlong(a, b); showMeas(e, drag.kind === "seg" ? fmt(dist(a, b)) + " kare" : "doğru"); }
  else if (drag.kind === "ray"){ drag.b = p; PREV = { t:"ray", a, b:p, color:COL.gold, alpha:.85, isInk:true }; rulerAlong(a, p); if (TASK.onRayPreview) TASK.onRayPreview(a, p); showMeas(e, "ışın"); }
  else if (drag.kind === "circle"){ const r = Math.max(.5, snapH(dist(a, p))); drag.r = r; const ang = Math.atan2(p.y - a.y, p.x - a.x); const tip = { x:a.x + Math.cos(ang) * r, y:a.y + Math.sin(ang) * r };
    PREV = { t:"circle", c:a, r, color:COL.blue, alpha:.8, isInk:true, rad:true, dash:[12, 9] }; setCompass(m2t(a.x, a.y), m2t(tip.x, tip.y)); showMeas(e, "yarıçap " + fmt(r) + " kare"); }
  else if (drag.kind === "square"){ const r = TASK.squareTo(a, p); if (!r){ showMeas(e, "rıhtıma doğru çek"); return; } drag.b = r.b; drag.ang = r.ang; drag.len = r.len;
    PREV = { t:"seg", a, b:r.b, color:r.ang === 90 ? COL.green : COL.ink, alpha:.85, isInk:true }; const sq = TOOL3D.square; const q = m2t(r.b.x, 1); sq.position.set(q.x, q.y + .05, q.z); sq.rotation.set(0, 0, 0); showMeas(e, fmt(r.len) + " kare · " + Math.round(r.ang > 90 ? 180 - r.ang : r.ang) + "°"); }
});
canvas.addEventListener("pointerup", e => {
  if (PZ.on && ACTIVE === "table"){ pzPointer("up", e); return; }
  if (TASK && TASK.dragging && TASK.onUp){ TASK.onUp(); return; }
  if (!drag) return; const d = drag; drag = null; PREV = null; inkDirty = true; showMeas(e, null); restTools(); if (!TASK) return;
  if ((d.kind === "seg" || d.kind === "line") && d.b){ if (!d.bKey){ toast("Cetvelin öbür ucu da bir noktaya varmalı.", "bad"); return; } if (d.bKey === d.a.key) return; TASK.onSeg && TASK.onSeg(d.a, d.b, d.kind, d.a.key, d.bKey); }
  if (d.kind === "ray" && d.b && dist(d.a, d.b) > .4) TASK.onRay && TASK.onRay(d.a, d.b);
  if (d.kind === "circle" && d.r) TASK.onCircle && TASK.onCircle(d.a, d.r);
  if (d.kind === "square" && d.b) TASK.onSquare && TASK.onSquare(d.a, d.b, d.ang, d.len);
});

/* =================== animation & cameras =================== */
const anims = [];
function tween(ms, f){ return new Promise(res => anims.push({ t0:performance.now(), ms, f, res })); }
async function sail(obj, path, speed = 9){ LIFE.wake.add(obj); for (let i = 0; i < path.length - 1; i++){ const a = W(path[i].x, path[i].y), b = W(path[i + 1].x, path[i + 1].y);
    const yaw = Math.atan2(-(b.x - a.x), -(b.z - a.z)); const y0 = obj.rotation.y; let dy = yaw - y0; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
    await tween(300, k => obj.rotation.y = y0 + dy * k); const L = a.distanceTo(b); await tween(L / (speed * KH) * 1000, k => { const kk = k * k * (3 - 2 * k); obj.position.set(a.x + (b.x - a.x) * kk, obj.position.y, a.z + (b.z - a.z) * kk); }); } }
function rise(o, ms = 900){ const s1 = o.scale.clone(); o.scale.setScalar(.01); return tween(ms, k => { const e = 1 - Math.pow(1 - k, 3); o.scale.set(s1.x * e, s1.y * e, s1.z * e); }); }
const ripples = [];
function ripple(x, y, color = 0xffffff, max = 3, life = 1.2){ const p = W(x, y); const m = new THREE.Mesh(new THREE.RingGeometry(.8, 1.1, 48), new THREE.MeshBasicMaterial({ color, transparent:true, opacity:.8, depthWrite:false })); m.rotation.x = -Math.PI / 2; m.position.set(p.x, .25, p.z); sScene.add(m); ripples.push({ m, t:0, max, life }); }
function fade(on, ms = 380){ const f = $("#fade"); f.style.transitionDuration = (ms / (window.__speed || 1)) + "ms"; f.style.opacity = on ? 1 : 0; return sleep(ms + 30); }
const tView = { pos:new THREE.Vector3(), look:new THREE.Vector3(), goalP:new THREE.Vector3(), goalL:new THREE.Vector3() };
function fitTable(){ if (window.__PZ && __PZ.on && __PZ.mesh) { const w = innerWidth, h = innerHeight; tCam.aspect = w / h; tCam.updateProjectionMatrix(); pzCam(); return; } const w = innerWidth, h = innerHeight; tCam.aspect = w / h; const vf = THREE.MathUtils.degToRad(tCam.fov); const hf = 2 * Math.atan(Math.tan(vf / 2) * tCam.aspect);
  const wide = w > 900; const L0 = -PW / 2 - 3, R0 = wide ? BK.x + BK.w / 2 + 1.5 : PW / 2 + 2.5;
  const halfW = (R0 - L0) / 2, halfH = PH / 2 + 3.2; const dw = halfW / Math.tan(hf / 2), dh = halfH / Math.tan(vf / 2); const d = Math.max(dw, dh);
  const look = new THREE.Vector3((R0 + L0) / 2, 0, 1.2); BK.zoom = false; const dir = new THREE.Vector3(0, 1, .30).normalize();
  tView.goalL.copy(look); tView.goalP.copy(look).addScaledVector(dir, d); tCam.updateProjectionMatrix(); }
const sView = { pos:new THREE.Vector3(30, 40, 60), look:new THREE.Vector3(), goalP:new THREE.Vector3(30, 40, 60), goalL:new THREE.Vector3(), k:1.2 };
function shot(pos, look, snap = true, k = 1.2){ sView.goalP.copy(pos); sView.goalL.copy(look); sView.k = k; if (snap){ sView.pos.copy(pos); sView.look.copy(look); } }
const Wv = (x, y, h) => W(x, y, h * KH);
function onResize(){ const w = innerWidth, h = innerHeight; if (typeof POST !== "undefined") POST.size(); renderer.setSize(w, h, false); sCam.aspect = w / h; sCam.updateProjectionMatrix(); iCam.aspect = w / h; iCam.updateProjectionMatrix(); fitTable(); tView.pos.copy(tView.goalP); tView.look.copy(tView.goalL); }
addEventListener("resize", onResize);
async function toSea(setup){ await fade(true); ACTIVE = "sea"; document.body.classList.add("atsea"); if (setup) setup(); if (fogTarget < fogNow - .2) fogNow = fogTarget; if (nightTarget < nightNow - .2) nightNow = nightTarget; await fade(false); }
async function toTable(){ await fade(true); if (SEADRAW.on){ ACTIVE = "sea"; document.body.classList.add("atsea", "seadraw"); seaDrawCam(true); inkDirty = true; await fade(false); return; } ACTIVE = "table"; document.body.classList.remove("atsea"); await fade(false); }
async function seaScene(setup, run, hold = 700){ await toSea(setup); await run(); await sleep(hold); await toTable(); }

/* =================== loop =================== */
const clock = new THREE.Clock(); let lostBoats = [];
function tick(){ FPSW.tick();
  const dt = Math.min(.05, clock.getDelta()) * (window.__speed || 1) * (PAUSED ? 0 : 1), t = clock.elapsedTime; faceTick(dt); MUSIC.update();
  for (let i = anims.length - 1; i >= 0; i--){ const a = anims[i]; const k = Math.min(1, (performance.now() - a.t0) / (a.ms / (window.__speed || 1))); a.f(k); if (k >= 1){ anims.splice(i, 1); a.res(); } }
  for (let i = inkFades.length - 1; i >= 0; i--){ const f = inkFades[i]; const k = Math.min(1, (performance.now() - f.t0) / (f.ms / (window.__speed || 1))); f.o.alpha = f.a0 * (1 - k); inkDirty = true; if (k >= 1){ unink(f.o); inkFades.splice(i, 1); f.res(); } }
  if (ACTIVE === "intro"){
    for (const m of IS.mixers) m.update(dt); waterU.t.value = t;
    if (IS.dust){ const a = IS.dust.geometry.attributes.position, b0 = IS.dust.userData.base; for (let i = 0; i < a.count; i++){ a.setX(i, b0[i * 3] + Math.sin(t * .3 + i) * .15); a.setY(i, b0[i * 3 + 1] + Math.sin(t * .2 + i * 1.7) * .2); } a.needsUpdate = true; }
    if (IS.globe) IS.globe.rotation.y += dt * .3; if (IS.lhBeam) IS.lhBeam.rotation.y += dt * .6; if (IS.gulls){ const tt = performance.now() / 1000; for (const g of IS.gulls){ const u = g.userData, an = tt * .25 + u.ph; g.position.set(Math.cos(an) * u.r - 4, u.h + Math.sin(tt + u.ph) * .4, -18 + Math.sin(an) * u.r * .6); g.rotation.y = -an; const f = Math.sin(tt * 7 + u.ph) * .5; u[-1].rotation.z = -f; u[1].rotation.z = f; } }
    if (IS.rowB){ const tt = performance.now() / 1000; IS.rowB.rotation.z = Math.sin(tt * 1.1) * .05; IS.rowB.position.y = -.2 + Math.sin(tt * .9) * .08; }
    hallUpdate(dt, t); storyUpdate(dt, t); if (IS.hatchLight) IS.hatchLight.intensity = .7 + Math.sin(t * 9) * .05;
    if (IV.mode && CAMS[IV.mode]) CAMS[IV.mode](t);
    if (IV.orbit){ const a = .5 + Math.sin(t * .07) * .55; IV.goalP.set(.8 + Math.sin(a) * 6.2, 2.9, -2.6 + Math.cos(a) * 6.2); IV.goalL.set(-1.6 + Math.sin(a) * 1.5, 1.2, -2.6 - Math.cos(a) * .8); }
    IV.pos.lerp(IV.goalP, Math.min(1, dt * IV.k)); IV.look.lerp(IV.goalL, Math.min(1, dt * IV.k)); iCam.position.copy(IV.pos); iCam.lookAt(IV.look);
    renderer.toneMappingExposure = 1.05; POST.render(iScene, iCam, IS.setB && IS.setB.visible ? .35 : .18);
  } else if (ACTIVE === "table"){
    if (inkDirty) redraw();
    if (flame){ const f = 1 + Math.sin(t * 11) * .05 + Math.sin(t * 23) * .04; flame.scale.set(1.2 * f, 2.4 * (2 - f), 1); candle.intensity = .8 + Math.sin(t * 13) * .08 + Math.sin(t * 7.3) * .06; }
    if (PZ.U && performance.now() - PZ.last > 33){ PZ.last = performance.now(); pzComposite(); }
    tView.pos.lerp(tView.goalP, Math.min(1, dt * 2)); tView.look.lerp(tView.goalL, Math.min(1, dt * 2)); tCam.position.copy(tView.pos); tCam.lookAt(tView.look);
    renderer.toneMappingExposure = .9; renderer.render(tScene, tCam);
  } else {
    waterU.t.value = t; fogNow += (fogTarget - fogNow) * Math.min(1, dt * .9); nightNow += (nightTarget - nightNow) * Math.min(1, dt * .9);
    waterU.fogAmt.value = fogNow; waterU.night.value = nightNow; sky.material.uniforms.fogAmt.value = fogNow; sky.material.uniforms.night.value = nightNow;
    sSun.intensity = _dc.k * (1 - nightNow * .8) * (1 - fogNow * .4); sHemi.intensity = .62 * (1 - nightNow * .55);
    sScene.fog.near = 160 - fogNow * 135; sScene.fog.far = 620 - fogNow * 500; sScene.fog.color.copy(C("#cdeffb")).lerp(C("#1b2433"), nightNow * .8);
    winMat.emissiveIntensity = nightNow * 1.6 + fogNow * .4;
    for (const f of fogs){ f.position.x += f.userData.v * dt; if (f.position.x > 80 * KH) f.position.x = -80 * KH; f.material.opacity = f.userData.o * fogNow; f.visible = fogNow > .04; }
    for (let i = ripples.length - 1; i >= 0; i--){ const r = ripples[i]; r.t += dt; r.m.scale.setScalar(1 + r.t / r.life * r.max * 2); r.m.material.opacity = .8 * (1 - r.t / r.life); if (r.t > r.life){ sScene.remove(r.m); ripples.splice(i, 1); } }
    if (postBoat) postBoat.position.y = Math.sin(t * 1.3) * .12;
    walkUpdate(dt, t); ambientUpdate(dt, t); lifeUpdate(dt, t); seaDrawUpdate();
    for (const q of GULLS){ q.a += q.sp * dt; q.g.position.set(q.c.x + Math.cos(q.a) * q.r, q.h + Math.sin(t * .7 + q.ph), q.c.z + Math.sin(q.a) * q.r); q.g.rotation.y = -q.a + (q.sp > 0 ? 0 : Math.PI); const f = Math.sin(t * 7 + q.ph) * .5; q.bl.rotation.z = f; q.br.rotation.z = -f; }
    for (const b of lostBoats) if (b.g){ b.g.position.y = Math.sin(t * 1.5 + b.ph) * .15; b.g.rotation.z = Math.sin(t * 1.2 + b.ph) * .06; }
    sView.pos.lerp(sView.goalP, Math.min(1, dt * sView.k)); sView.look.lerp(sView.goalL, Math.min(1, dt * sView.k)); sCam.position.copy(sView.pos); sCam.lookAt(sView.look);
    renderer.toneMappingExposure = .95; POST.render(sScene, sCam, .12 + nightNow * .4);
  }
  requestAnimationFrame(tick);
}

/* =================== the level =================== */
let TASK = null;
window.__night = () => { buildNightStars(); nightTarget = 1; SKYSTARS.material.opacity = 1; SKYSTARS.userData.pol.material.opacity = 1; };
window.__mask = () => waterU.mask.value && waterU.mask.value.image.toDataURL(); window.__seaShot = (a, b, h, c, d, e = 0) => { ACTIVE = 'sea'; document.body.classList.add('atsea'); $('#fade').style.opacity = 0; shot(Wv(a, b, h), Wv(c, d, e)); };
window.__flip = v => { SHIP_FLIP = v; };
window.__testShip_ = () => { [["pk/ship-medium", 8.5, true], ["pk/ship-pirate-small", 7, true], ["wc/boat-fishing-small", 4.6, false], ["wc/boat-sail-a", 5, false], ["wc/boat-row-small", 3.4, false]].forEach(([n, l, f], i) => { const g = boatObj(n, l, "#fff", f); g.position.copy(W(5 + i * 1.6, 6.5)); g.rotation.y = 0; }); };
window.__toScreenS = (x, y) => { const v = W(x, y, 1.3).project(sCam); const r = canvas.getBoundingClientRect(); return { x:r.left + (v.x + 1) / 2 * r.width, y:r.top + (1 - v.y) / 2 * r.height }; };
window.__TASK = () => TASK;
window.__st = () => [ACTIVE, TASK ? 1 : 0, (busy || BK.zoom) ? 1 : 0, TOOLS.tool || '-', $('#obj').textContent].join('|');
/* ===== drawing on the sea: map tasks happen in the world, ink glows on the water ===== */
const SEADRAW = { on:false, cv:null, x:null, tex:null, mesh:null, skip:false, tok:new Map() };
const VIEW1 = { 0:[11, 6.5, 13], 1:[7, 6.5, 14], 3:[9, 7, 16], 6:[7, 4, 14], 7:[9.5, 3, 13], 8:[9.5, 3, 12], 9:[9.5, 3, 13], 10:[9.5, 7.5, 16], 11:[9.5, 9, 18] };
function seaInkInit(){ if (SEADRAW.cv) return; const cv = document.createElement("canvas"); cv.width = CW; cv.height = CH; SEADRAW.cv = cv; SEADRAW.x = cv.getContext("2d"); SEADRAW.tex = new THREE.CanvasTexture(cv); SEADRAW.tex.anisotropy = 8;
  const g = new THREE.PlaneGeometry(CW / S * K, CH / S * K); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map:SEADRAW.tex, transparent:true, depthWrite:false, toneMapped:false })); const c = c2m(CW / 2, CH / 2), w = W(c.x, c.y); m.position.set(w.x, .45, w.z); m.renderOrder = 5; m.visible = false; sScene.add(m); SEADRAW.mesh = m; }
function seaInkRedraw(){ const x = SEADRAW.x; if (!x) return; x.clearRect(0, 0, CW, CH); x.save(); x.strokeStyle = "rgba(255,255,255,.22)"; x.lineWidth = 2; for (let i = 0; i <= MW; i++){ const a = m2c(i, YMIN), b = m2c(i, MH); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } for (let j = Math.ceil(YMIN); j <= MH; j++){ if (j < 1) continue; const a = m2c(0, j), b = m2c(MW, j); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } x.restore();
  x.save(); x.shadowColor = "rgba(255,255,255,.95)"; x.shadowBlur = 10; for (const o of INK) drawInk(x, o); if (PREV) drawInk(x, PREV); x.restore(); SEADRAW.tex.needsUpdate = true; }
const SEADRAW_ISLANDS = [];  /* rule: tasks stay on the map when the map makes sense; island 1 is cartography */
function seaDrawEnter(){ if (!SEADRAW_ISLANDS.includes(ISLAND) || SEADRAW.skip) return; seaInkInit(); const v = VIEW1[SAVE.step] || [9, 6.5, 18]; const [cx, cy, sp] = v; ACTIVE = "sea"; document.body.classList.add("atsea", "seadraw"); $("#fade").style.opacity = 0; SEADRAW.on = true; SEADRAW.mesh.visible = true; inkDirty = true; seaDrawCam(false); }
function seaDrawCam(snap){ const [cx, cy, sp] = VIEW1[SAVE.step] || [9, 6.5, 18]; shot(Wv(cx, cy - sp * .5, sp * 4.2), Wv(cx, cy + sp * .04, 0), snap, 1.6); }
function seaDrawExit(){ if (!SEADRAW.on) return; SEADRAW.on = false; document.body.classList.remove("seadraw"); if (SEADRAW.mesh) SEADRAW.mesh.visible = false; for (const [g, o] of SEADRAW.tok){ sScene.remove(o); } SEADRAW.tok.clear(); }
function seaDrawUpdate(){ if (!SEADRAW.on) return; if (inkDirty){ redraw(); seaInkRedraw(); }
  for (const g of TOKENS){ let o = SEADRAW.tok.get(g); if (!o){ const isBoat = g.children.length > 2; o = isBoat ? model("wc/boat-row-small", { len:4.5 }) : null; if (!o){ o = new THREE.Group(); const col = g.children[1] && g.children[1].material ? g.children[1].material.color : new THREE.Color(0xff5533); put(new THREE.SphereGeometry(.9, 12, 8), new THREE.MeshStandardMaterial({ color:col, roughness:.4 }), 0, .6, 0, o); put(new THREE.CylinderGeometry(.08, .08, 2.6, 6), mat("#dfe3e6"), 0, 1.8, 0, o); } sScene.add(o); SEADRAW.tok.set(g, o); } const w = W(g.userData.x, g.userData.y); o.position.set(w.x, .2, w.z); }
  for (const [g, o] of SEADRAW.tok) if (!TOKENS.includes(g)){ sScene.remove(o); SEADRAW.tok.delete(g); } }
function setTask(o){ TASK = o; seaDrawEnter(); return new Promise(res => { o.finish = () => { TASK = null; allow([]); seaDrawExit(); res(); }; }); }

/* ---------- Görev 1: kayıp limanlar ---------- */
function g1(){
  const T = [
    { key:"A", t:"A Limanı: Büyük Fener ile Kartal Kayası’nın tam ortası.", x:8, y:4 },
    { key:"B", t:"B Limanı: Kartal Kayası’ndan 4 kare doğuda.", x:16, y:4 },
    { key:"C", t:"C Limanı: A Limanı’ndan 5 kare kuzeyde.", x:8, y:9 }
  ];
  book("Kayıp limanlar", T.map(o => o.t), 0, "Haritadaki her kare bir deniz mili.");
  setObj("Silinen limanları haritaya geri koy"); allow(["point"], null, "point");
  let i = 0;
  return setTask({
    async onPoint(p){
      const tg = T[i]; if (!tg) return;
      const m = dotI(p.x, p.y, COL.red, 9); SFX.pop();
      if (dist(p, tg) < .26){
        unink(m); namePoint(tg.key, tg.x, tg.y, tg.key); txt(tg.key + " Limanı", tg.x, tg.y - 1.05, { size:38, align:"center" }); SFX.good();
        i++; bookNow(i); allow([]);
        await sleep(500);
        await seaScene(() => { shot(rel(tg.x, tg.y, -11, 10, 18), W(tg.x, tg.y, 1)); shot(rel(tg.x, tg.y, -7, 6.5, 12), W(tg.x, tg.y, 1.2), false, .5); },
          async () => { await sleep(900); SFX.good(); await sleep(1200); }, 600);
        allow(["point"], null, "point");
        if (i === 1) await talkAll([["algo", "Harika! Haritaya bir nokta koydun, denizde bir liman buldun!"], ["meryem", "Sırada B Limanı var."]]);
        else if (i === 2) toast("B Limanı bulundu! Sırada C var.", "good");
        else { toast("Üç liman da bulundu!", "good"); await sleep(600); this.finish(); }
        return;
      }
      SFX.bad(); let msg;
      if (tg.key === "A"){ const d1 = dist(p, P.F1), d2 = dist(p, P.KK); if (Math.abs(d1 - d2) > .3) msg = `Bu nokta ${d1 < d2 ? "Büyük Fener’e" : "Kartal Kayası’na"} daha yakın. Tam orta, ikisine de aynı uzaklıkta olur.`; else msg = "İkisine eşit uzak ama aralarındaki yolun üstünde değil. Büyük Fener’le Kartal Kayası’nı birleştiren çizginin ortasını bul."; }
      else { const b0 = tg.key === "B" ? P.KK : P.A; const dx = p.x - b0.x, dy = p.y - b0.y;
        if (tg.key === "B") msg = Math.abs(dy) > .1 ? "Haritaya bakarken doğu sağ tarafında kalır." : `Kartal Kayası’ndan ${fmt(Math.abs(dx))} kare ${dx < 0 ? "batıda" : "doğuda"} oldu. Kareleri bir daha say.`;
        else msg = Math.abs(dx) > .1 ? "Haritaya bakarken kuzey haritanın üst tarafında kalır." : `A Limanı’ndan ${fmt(Math.abs(dy))} kare ${dy < 0 ? "güneyde" : "kuzeyde"} oldu. Kareleri bir daha say.`; }
      toast(msg, "bad", 3800); await sleep(1200); fadeInk(m, 400);
    }
  });
}

/* ---------- Görev 2a: rota (doğru parçası) ---------- */
function g2a(){
  book("Posta teknesinin rotası", ["Rotayı A’dan B’ye çiz.", "Kartal Kayası’na çarpmadan."], 0, "Gerekirse denize yeni bir nokta koy ve rotayı orada ikiye böl.");
  setObj("A’dan B’ye rota çiz"); allow(["ruler", "point"], ["seg"], "ruler");
  const segs = []; let wp = 0; const letters = "DEFGHJ";
  const blocked = (a, b) => { for (const it of ISLETS){ if (dist(a, it) < it.r + .1 || dist(b, it) < it.r + .1) continue; if (segDist(it, a, b) < it.r + .12) return it.name || "Küçük bir adacık"; }
    for (let k = 0; k <= 20; k++){ const q = { x:a.x + (b.x - a.x) * k / 20, y:a.y + (b.y - a.y) * k / 20 }; if (q.y < 1.1 && q.x > .5 && q.x < 17) return "Haritacılar Adası’nın kıyısı"; } return null; };
  const pathAB = () => { const adj = {}; for (const s of segs){ (adj[s.k1] = adj[s.k1] || []).push(s.k2); (adj[s.k2] = adj[s.k2] || []).push(s.k1); }
    const prev = { A:null }, Q = ["A"]; while (Q.length){ const u = Q.shift(); if (u === "B") break; for (const v of adj[u] || []) if (!(v in prev)){ prev[v] = u; Q.push(v); } }
    if (!("B" in prev)) return null; const out = []; for (let u = "B"; u; u = prev[u]) out.unshift(POINTS[u]); return out; };
  return setTask({
    onPoint(p){ if (onLand(p)){ toast("Rota noktası denizde olmalı.", "bad"); return; } if (wp >= letters.length){ toast("Bu kadar nokta yeter, rotayı çiz."); return; }
      const L = letters[wp++]; namePoint(L, p.x, p.y, L, COL.blue); SFX.pop(); addDraw("point", { key:L }, [POINTS[L].mesh, POINTS[L].label]); },
    onUndo(d){ if (d.type === "seg"){ const i = segs.indexOf(d.s); if (i >= 0) segs.splice(i, 1); } if (d.type === "point"){ delete POINTS[d.key]; wp--; } },
    async onSeg(a, b, kind, k1, k2){
      const hit = blocked(a, b); const obj = seg(a, b, hit ? COL.red : COL.ink); SFX.chalk();
      if (hit){ SFX.bad(); toast(`Bu çizgi ${hit} üstünden geçiyor! Tekne oraya çarpar.`, "bad", 3200); await sleep(1300); fadeInk(obj, 400); return; }
      const s = { k1, k2 }; segs.push(s); addDraw("seg", { s }, obj);
      const path = pathAB(); if (!path) return;
      allow([]); bookNow(2); setObj("Posta teknesi yolda");
      for (const d of DRAW) if (d.type === "seg") d.obj.color = COL.blue; inkDirty = true;
      await talk("yusuf", "Rota tamam gibi… Ben hemen bir deneme seferi yapıp geliyorum.");
      const route = dockPath([{ x:12.5, y:1.9 }, { x:10.2, y:3.2 }, P.A, ...path.slice(1)]);
      await seaScene(() => { postBoat.position.copy(W(12.5, 1.9)); postBoat.rotation.y = Math.PI / 2; shot(Wv(9, -7, 34), Wv(11, 4, 0)); },
        async () => { const follow = setInterval(() => { const p = postBoat.position; sView.goalL.set(p.x, 0, p.z); sView.goalP.set(p.x - 6, 26, p.z + 30); }, 50);
          await sail(postBoat, route, 10); clearInterval(follow); SFX.good(); ripple(P.B.x, P.B.y, 0xffffff, 3); await sleep(600);
          await sail(postBoat, [...route].reverse(), 16); postBoat.rotation.y = Math.PI / 2; }, 300);
      await talkAll([["algo", "Haritada çizdiğin çizginin iki ucu belli: başı A, sonu B. Buna doğru parçası diyorlar. Tıpkı bir yolculuk gibi: başlar ve biter."], ["yusuf", "Rotada sorun yok. Çoktan gittim geldim bile."]]);
      for (const d of DRAW) d.locked = true; clearBoard(); for (const L of letters) delete POINTS[L];
      this.finish();
    }
  });
}

/* ---------- Görev 2b: ışın ---------- */
function g2b(){
  const spots = [{ x:1, y:10.5, n:"Mercan teknesi", c:"#C2412D" }, { x:9, y:14, n:"Lüfer teknesi", c:"#2F7DD1" }, { x:17, y:9.5, n:"Kumru teknesi", c:"#E0B04A" }];
  lostBoats = spots.map((s, i) => { const g = boatObj("wc/boat-fishing-small", 4.6, s.c); g.position.copy(W(s.x, s.y)); g.rotation.y = i * 2;
    const lamp = new THREE.PointLight(0xffc870, 0, 18); lamp.position.y = 3; g.add(lamp); return { ...s, g, lamp, ph:R() * 6, saved:false }; });
  book("Sisteki balıkçılar", spots.map(s => s.n), 0, "Cetveli fenerden teknenin olduğu yere doğru çek.");
  setObj("Fenerin ışığını kayıp teknelere çevir");
  const beam = new THREE.Mesh(new THREE.ConeGeometry(2.2 * 1.3, 60 * KH, 32, 1, true), new THREE.ShaderMaterial({ transparent:true, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending, uniforms:{ opacity:{ value:0 } },
    vertexShader:`varying vec2 vU; varying vec3 vN, vV; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(position,1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader:`uniform float opacity; varying vec2 vU; varying vec3 vN, vV; void main(){ float along = pow(vU.y, 1.6); float rim = pow(abs(dot(vN, vV)), 1.5); gl_FragColor = vec4(vec3(1.,.93,.7), opacity * along * rim); }` }));
  Object.defineProperty(beam.material, "opacity", { get(){ return this.uniforms.opacity.value; }, set(v){ this.uniforms.opacity.value = v; } });
  beam.geometry.translate(0, -30 * KH, 0); beam.rotation.x = Math.PI / 2; const bg = new THREE.Group(); bg.add(beam); const fp = W(P.F1.x, P.F1.y); bg.position.set(fp.x, F1L.h + 2, fp.z); sScene.add(bg);
  const aim = q => { const d = W(q.x, q.y).sub(W(P.F1.x, P.F1.y)); bg.rotation.y = Math.atan2(-d.x, -d.z); };
  allow(["ruler"], ["ray"], "ruler"); TOOLS.mode = "ray"; selectTool("ruler");
  let saved = 0;
  return setTask({
    rayFrom:{ x:P.F1.x, y:P.F1.y, key:"F1" },
    async onRay(a, b){
      const obj = seg(a, b, COL.gold, "ray"); SFX.chalk();
      const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); let hit = null;
      for (const lb of lostBoats){ if (lb.saved) continue; const vx = lb.x - a.x, vy = lb.y - a.y; const proj = (vx * dx + vy * dy) / L; const perp = Math.abs(vx * dy - vy * dx) / L; if (proj > 0 && perp < .55){ hit = lb; break; } }
      if (!hit){ SFX.bad(); toast("Işın teknelerin yanından geçti. Bu şekilde tekneler ışığı göremezler. Işını teknenin işaretinin tam üstünden geçir.", "bad"); await sleep(1400); fadeInk(obj, 500); return; }
      hit.saved = true; saved++; SFX.good(); bookNow(saved); allow([]); obj.color = COL.blue; inkDirty = true;
      const tok = lostBoats.indexOf(hit);
      await seaScene(() => { aim({ x:a.x + dx, y:a.y + dy }); beam.material.opacity = 0; const mid = { x:(P.F1.x + hit.x) / 2, y:(P.F1.y + hit.y) / 2 }; shot(Wv(P.F1.x - dy / L * 6 - dx / L * 4, P.F1.y + dx / L * 6 - dy / L * 4, 12), Wv(mid.x, mid.y, 2)); },
        async () => { await tween(700, k => beam.material.opacity = .32 * k); hit.lamp.intensity = 2.2; SFX.bell(); await sleep(500);
          const dock = { x:a.x + dx / L * 1.9, y:a.y + dy / L * 1.9 }; sView.goalL.copy(Wv(dock.x, dock.y, 1)); sView.k = .5; await sail(hit.g, [{ x:hit.x, y:hit.y }, dock], 9);
          await tween(600, k => beam.material.opacity = .32 * (1 - k)); }, 300);
      hit.g.visible = false; if (hit.token) liftToken(hit.token);
      fadeInk(obj, 800);
      if (saved === 1) await talk("algo", "Gördün mü? Işık fenerden başlıyor ama hiç bitmiyor, ufka kadar, sonsuza kadar gidiyor. Başı var, sonu yok: işte ışın! Her şeyi de biliyorum, harika bir papağanım.");
      if (saved === 3){ fogTarget = 0; nightTarget = 0; sScene.remove(bg); F1L.lamp.emissiveIntensity = .5;
        await talkAll([["yusuf", "Üç tekne de sağ salim döndü evlat! Balıkçılar sana bu akşam hamsi tava borçlu."]]); this.finish(); }
      else allow(["ruler"], ["ray"], "ruler");
    },
    setTokens(){ lostBoats.forEach(lb => { lb.token = temp(boatToken(lb.x, lb.y, lb.c)); dropToken(lb.token); }); }
  });
}

/* ---------- Görev 3: kanallar (doğru, kesişen, paralel) ---------- */
function g3(){
  clearBoard();
  const B = (x, y, color, key) => ({ x, y, key, letter:key, color, tok:null });
  const P1 = B(1, 14, "#C2412D", "K1"), P2 = B(3, 13, "#C2412D", "K2"), Q1 = B(8, 15, "#2F8F4E", "Y1"), Q2 = B(7, 14, "#2F8F4E", "Y2");
  const R1 = B(2, 9, "#2F7DD1", "M1"), R2 = B(5, 9, "#2F7DD1", "M2");
  [P1, P2, Q1, Q2].forEach(b => { b.tok = temp(pin(b.x, b.y, b.color)); dropToken(b.tok); });
  const buoys = [P1, P2, Q1, Q2];
  book("Kanal şamandıraları", ["Kırmızı kanalı çiz.", "Yeşil kanalı çiz.", "Kesiştikleri yere uyarı koy.", "Mavi kanal kırmızıyı hiç kesmesin."], 0, "İki noktadan yalnız bir doğru geçer. Doğru iki yana da hiç bitmeden uzar: iki ucuna da ok çizilir.");
  setObj("Şamandıralardan kanal doğrularını geçir");
  allow(["ruler"], ["line"], "ruler"); TOOLS.mode = "line"; selectTool("ruler");
  let red = null, grn = null, stage = 0, xMark = null, xLab = null, blue = null, warnTok = null;
  const updBlue = () => { if (blue) unink(blue); blue = seg(R1, R2, COL.blue, "line", { noDots:true }); if (xMark){ unink(xMark); xMark = null; } if (xLab){ unink(xLab); xLab = null; }
    const X = lineX(P1, P2, R1, R2); if (!X) return true;
    if (X.x >= 0 && X.x <= MW && X.y >= 0 && X.y <= MH) xMark = ink({ t:"cross", p:X, color:COL.red, s:15 });
    else { const far = Math.round(dist(X, R1)); const c = { x:Math.max(1.5, Math.min(MW - 4, X.x)), y:Math.max(.8, Math.min(MH - .6, X.y)) }; xLab = txt(`kesişiyorlar! ${far} kare ötede`, c.x, c.y, { size:40, color:COL.red }); }
    return false; };
  return setTask({
    snaps:() => stage < 2 ? buoys : [],
    async onSeg(a, b, kind, k1, k2){
      const pair = [k1, k2].sort().join(); if (pair !== "K1,K2" && pair !== "Y1,Y2"){ SFX.bad(); toast("Bu iki şamandıra aynı kanalın değil, renklerine bak. Aynı renkte olmalılar.", "bad"); return; }
      const isRed = pair === "K1,K2"; if ((isRed && red) || (!isRed && grn)) return;
      const o = seg(a, b, isRed ? COL.red : COL.green, "line"); SFX.chalk(); addDraw("line", {}, o, true);
      if (isRed) red = o; else grn = o; bookNow((red ? 1 : 0) + (grn ? 1 : 0));
      if (red && grn){ stage = 2; allow(["point"], null, "point"); setObj("Kesişme noktasına uyarı şamandırası koy. Bunu nokta ile yapabilirsin."); await talk("meryem", "İki kanalın kesiştiği bir nokta oluştu. Orada iki gemi çarpışabilir! Kesişme noktasına sarı uyarı şamandırası koy."); }
      else toast(`${isRed ? "Kırmızı" : "Yeşil"} kanal tamam.`, "good");
    },
    async onPoint(p){ if (stage !== 2) return; const X = lineX(P1, P2, Q1, Q2);
      if (dist(p, X) < .3){ SFX.good(); warnTok = temp(pin(X.x, X.y, "#F2C230", 1.9)); dropToken(warnTok); stage = 3; bookNow(3); allow([]);
        await talkAll([["algo", "Kesişen doğrular! Tek bir noktada buluşup sonra yine ayrılıyorlar."], ["meryem", "Üçüncü kanalın sadece bir şamandırasının yeri belli. Diğer şamandıranın yerini biz belirlemeliyiz. Neyse ki yine işimizi kolaylaştıracak bir bilgi var elimizde: Mavi kanal ile kırmızı kanal birbirine paralelmiş, yani hiçbir zaman kesişmemeli bunlar..."]]);
        R1.tok = temp(pin(R1.x, R1.y, R1.color)); R2.tok = temp(pin(R2.x, R2.y, R2.color, 2.1)); dropToken(R1.tok); dropToken(R2.tok); updBlue(); setObj("Mavi iğneyi sürükle"); $("#tools").hidden = true; return; }
      SFX.bad(); const m = ink({ t:"cross", p, color:COL.red, s:10 }); toast(lineDist(p, P1, P2) < .3 ? "Bu nokta yalnız kırmızı kanalın üstünde. İkisinin de üstünde olmalı." : lineDist(p, Q1, Q2) < .3 ? "Bu nokta yalnız yeşil kanalın üstünde. İkisinin de üstünde olmalı." : "Bu nokta kanalların üstünde değil.", "bad"); await sleep(1000); fadeInk(m, 300); },
    onDown(p){ if (stage !== 3) return false; if (dist(p, R2) < 1.1){ this.dragging = true; SFX.pop(); R2.tok.position.y += .8; return true; } toast("Mavi iğneyi tutup sürükle."); return true; },
    onMove(p){ const s = { x:snapH(p.x), y:snapH(p.y) }; if (dist(s, R1) < 1 || s.x < 0 || s.x > MW || s.y < 0 || s.y > MH) return; if (s.x === R2.x && s.y === R2.y) return;
      R2.x = s.x; R2.y = s.y; moveToken(R2.tok, s.x, s.y); R2.tok.position.y += .8; if (updBlue()) toast("Kesişme noktası yok!", "good", 1200); },
    async onUp(){ this.dragging = false; moveToken(R2.tok, R2.x, R2.y); if (lineX(P1, P2, R1, R2)) return;
      stage = 4; SFX.good(); bookNow(4); blue.color = COL.blue; temp(blue); inkDirty = true;
      await talkAll([["algo", "Kırmızıyla mavi hiç buluşmuyor! Ne kadar uzatırsan uzat, aralarındaki mesafe hep aynı."], ["meryem", "Tıpkı tren raylarının iki yanı gibi: hep yan yana, hiç kesişmez."]]);
      const X = lineX(P1, P2, Q1, Q2); const sb = [];
      await seaScene(() => { shot(Wv(4, 4, 30), Wv(4.5, 11.5, 0)); },
        async () => { for (const b of [P1, P2, Q1, Q2, R1, R2, { x:X.x, y:X.y, color:"#F2C230" }]){ const g = new THREE.Group(); const w = W(b.x, b.y); g.position.set(w.x, 0, w.z); sScene.add(g); const m = model("wc/buoy", { h:2.6 }); if (m) g.add(m); put(new THREE.CylinderGeometry(.6, .75, 1.3, 12), mat(b.color), 0, .3, 0, g); sb.push(g); rise(g, 500); SFX.pop(); await sleep(220); }
          const s1 = boatObj("wc/boat-sail-a", 5, "#fff"), s2 = boatObj("wc/boat-fishing-small", 4.4, "#E0B04A"); const d = { x:2, y:-1 };
          const pA = [{ x:P1.x - d.x * 1.2, y:P1.y - d.y * 1.2 }, { x:P1.x + d.x * 4.5, y:P1.y + d.y * 4.5 }], pB = [{ x:R1.x - d.x * .8, y:R1.y - d.y * .8 }, { x:R1.x + d.x * 4.5, y:R1.y + d.y * 4.5 }];
          s1.position.copy(W(pA[0].x, pA[0].y)); s2.position.copy(W(pB[0].x, pB[0].y)); await Promise.all([sail(s1, pA, 7), sail(s2, pB, 7)]); }, 900);
      this.finish(); }
  });
}

/* ---------- Görev 4: sis çanları (çember) ---------- */
function g4(){
  clearBoard();
  book("Sis çanları", ["Büyük Fener’in çanı: 5 kare.", "Küçük çan: 3 kare. Dışarıda kalan köyler duymalı."], 0, "Pergelin sivri ucu merkez. Açıklığı yarıçap. Çizdiğin çember, sesin ulaştığı sınır.");
  setObj("Büyük Fener’in çanının sesini çiz"); allow(["compass"], null, "compass");
  const heard = new Set(); const mark = v => { if (heard.has(v)) return; heard.add(v); temp(ink({ t:"check", p:{ x:v.x + .75, y:v.y - .95 }, color:COL.green })); };
  let stage = 0;
  const F1 = { x:P.F1.x, y:P.F1.y, key:"F1" };
  const lands = [F1, { x:P.KK.x, y:P.KK.y, key:"KK" }, { x:P.F2.x, y:P.F2.y, key:"F2" }, ...["A", "B", "C"].map(k => ({ ...P[k], key:k })), ...VILL.map(v => ({ x:v.x, y:v.y, key:v.n }))];
  const ringSea = (c, r) => seaScene(() => { nightTarget = .55; fogTarget = .35; shot(Wv(c.x - 2, c.y - r - 7, r * 4 + 8), Wv(c.x, c.y + .5, 0)); },
    async () => { await sleep(300); for (let k = 0; k < 3; k++){ SFX.bell(); ripple(c.x, c.y, 0xffe9a0, r * K / 2, 2.2); await sleep(650); }
      VILL.forEach(v => { if (dist(v, c) <= r){ const l = new THREE.PointLight(0xffc56a, 1.6, 10); l.position.copy(W(v.x, v.y, 3)); sScene.add(l); } }); await sleep(900); nightTarget = 0; fogTarget = 0; }, 400);
  return setTask({
    snaps:() => lands,
    async onCircle(c, r){
      if (stage === 0){
        if (dist(c, F1) > .1){ SFX.bad(); toast("Çan Büyük Fener’de asılı. Pergelin sivri ucunu fenere koy.", "bad"); return; }
        if (r !== 5){ SFX.bad(); const o = circ(c, r, COL.red); toast(`Açıklık ${fmt(r)} kare oldu. Çanın sesi 5 kare gidiyor.`, "bad"); await sleep(1100); fadeInk(o, 400); return; }
        const o = circ(c, r, COL.sea, .08); addDraw("circle", {}, o, true); allow([]); SFX.bell();
        await ringSea(c, r); VILL.forEach(v => { if (dist(v, c) <= r) mark(v); });
        stage = 1; bookNow(1); setObj("Küçük çanı öyle bir yere as ki iki köy de duysun"); allow(["compass"], null, "compass");
        await talkAll([["algo", "Üç köy duydu ama Tuz köyüyle Kumru köyü dışarıda kaldı! Sisli gecede kayalara çarparlar."], ["meryem", "Loncada küçük bir çan daha var, sesi 3 kare gider. Karada bir yere as. Nereye asacağına sen karar ver, ama iki köy de duymalı."]]);
        return; }
      if (stage === 1){
        if (r !== 3){ SFX.bad(); const o = circ(c, r, COL.red); toast(`Küçük çanın sesi 3 kare gidiyor, sen ${fmt(r)} kare açtın.`, "bad"); await sleep(1100); fadeInk(o, 400); return; }
        if (!onLand(c)){ SFX.bad(); const o = circ(c, r, COL.red); toast("Çanı denize asamayız. Sivri ucu bir karaya koy.", "bad"); await sleep(1100); fadeInk(o, 400); return; }
        const o = circ(c, r, COL.sea, .08); const need = VILL.filter(v => !heard.has(v)); const miss = need.filter(v => dist(v, c) > r);
        if (miss.length){ SFX.bad(); o.color = COL.red; toast(`${miss.map(v => v.n).join(" ve ")} köyü çemberin dışında kaldı. Merkezi başka bir karaya taşı.`, "bad", 3400); await sleep(1500); fadeInk(o, 500); return; }
        addDraw("circle", {}, o, true); stage = 2; bookNow(2); allow([]); SFX.bell();
        await ringSea(c, r); VILL.forEach(v => { if (dist(v, c) <= r) mark(v); }); SFX.good();
        await talkAll([["meryem", dist(c, P.KK) < .5 ? "Kartal Kayası’na çan! Kimsenin aklına gelmezdi. Beş köy de duyuyor." : "Beş köy de duyuyor. Aferin."], ["algo", "Çemberin üstündeki her nokta merkeze aynı uzaklıkta. Çan sesi de her yöne aynı uzağa gidiyor; o yüzden çember!"]]);
        this.finish(); }
    }
  });
}

/* ---------- Görev 5: denize düşen tayfa (dikme) ---------- */
function g5(X0, keep, quiet){
  if (!keep) clearBoard();
  const X = { x:X0 ? X0.x : 6.5, y:X0 ? X0.y : 3.2, key:"T", letter:"Tayfa" };
  const tok = temp(pin(X.x, X.y, "#ffffff", 1.5)); dropToken(tok); const lab = temp(txt("tayfa", X.x + .35, X.y + .25, { size:40, color:COL.red }));
  book("Denize düşen tayfa", ["Sandal rıhtımdan en kısa yoldan gitmeli."], 0, "Gönye dik köşeli bir araçtır. Bir dik kenarını rıhtıma çakıştırırsan öbür dik kenarı sana dik yönü gösterir. Gönyeyi tayfadan rıhtıma doğru çek.");
  setObj("Rıhtımdan tayfaya en kısa yolu bul"); allow(["square"], null, "square");
  const tries = [];
  return setTask({
    squareFrom:X,
    squareTo(a, p){ const dy = p.y - a.y; if (dy > -.05) return null; const t = (1 - a.y) / dy; let bx = a.x + (p.x - a.x) * t; if (bx < 5 || bx > 15) return null;
      let ang = Math.atan2(a.y - 1, bx - a.x) * 180 / Math.PI; if (Math.abs(ang - 90) < 3.5){ ang = 90; bx = a.x; } return { b:{ x:bx, y:1 }, ang, len:Math.hypot(bx - a.x, a.y - 1) }; },
    async onSquare(a, b, ang, len){
      const o = seg(a, b, ang === 90 ? COL.green : COL.ink); const lb = txt(fmt(len) + " kare", (a.x + b.x) / 2 + .25, (a.y + b.y) / 2, { size:36 });
      if (ang !== 90){ tries.push(o, lb); o.color = COL.grey; o.dash = [10, 8]; SFX.bad();
        toast(tries.length === 2 ? `Bu yol ${fmt(len)} kare. Rıhtımla yaptığı açı ${Math.round(ang > 90 ? 180 - ang : ang)}°. Daha kısa bir yol var mı?` : `Bu da ${fmt(len)} kare. Çizgi eğildikçe uzuyor. Hiç eğilmeden insen?`, "bad", 3800); return; }
      allow([]); SFX.good(); temp(ink({ t:"right", p:{ x:b.x, y:b.y }, sx:1, color:COL.green })); temp(o); temp(lb); tries.forEach(t => temp(t));
      await seaScene(() => { shot(Wv(a.x + 4.5, -1.2, 9), Wv(a.x, 2.2, .5)); const man = new THREE.Group(); const w = W(X.x, X.y); man.position.set(w.x, 0, w.z); sScene.add(man); SEA.man = man;
          const mm = model("mc/character-male-a", { h:1.9 }); if (mm){ mm.position.y = -1.2; man.add(mm); } SEA.manRip = setInterval(() => ripple(X.x, X.y, 0xffffff, 1.2), 700); },
        async () => { await sleep(400); const boat = boatObj("wc/boat-row-small", 3.4, "#C2412D"); boat.position.copy(W(b.x, 1.3)); boat.rotation.y = 0; SEA.boat = boat;
          await sail(boat, [{ x:b.x, y:1.3 }, { x:a.x, y:a.y - .5 }], 6); SFX.splash(); clearInterval(SEA.manRip); sScene.remove(SEA.man); await sleep(300); await sail(boat, [{ x:a.x, y:a.y - .5 }, { x:b.x, y:1.35 }], 6); }, 500);
      if (quiet) await talk("yusuf", quiet); else await talkAll([["yusuf", "Kurtardık! Islak ama sağlam. Sandalcıya en kısa yolu gösteren sen misin?"], ["meryem", "Rıhtıma dik inen bu çizginin adı dikme. Bir noktadan bir doğruya giden en kısa yol hep dikmedir. Gönyenin köşesi de tam bu açıyı, dik açıyı gösterir."]]);
      this.finish(); }
  });
}

/* ---------- Görev 6: final ---------- */
function g6(){
  clearBoard();
  book("Defterin kenarındaki not", ["Pusula Kayalıkları:", "Büyük Fener’den 10 kare uzakta.", "Kuzey Fener’den 5 kare uzakta.", "Kuzeyde, açık denizde."], 1, "Bir yerden aynı uzaklıktaki bütün noktalar bir çemberin üstündedir.");
  setObj("İki çemberle kayıp adayı bul"); allow(["compass"], null, "compass");
  const F1 = { x:P.F1.x, y:P.F1.y, key:"F1" }, F2 = { x:P.F2.x, y:P.F2.y, key:"F2" };
  let c1 = null, c2 = null, xs = [], xm = [], stage = 0;
  return setTask({
    snaps:() => [F1, F2],
    async onCircle(c, r){
      if (stage) return; const isF1 = dist(c, F1) < .1, isF2 = dist(c, F2) < .1;
      if (!isF1 && !isF2){ SFX.bad(); toast("Not iki fenerden söz ediyor. Pergelin sivri ucunu fenerlerden birine koy.", "bad"); return; }
      const want = isF1 ? 10 : 5;
      if (r !== want){ SFX.bad(); const o = circ(c, r, COL.red); toast(`${isF1 ? "Büyük Fener" : "Kuzey Fener"} için uzaklık ${want} kare, sen ${fmt(r)} kare açtın.`, "bad"); await sleep(1100); fadeInk(o, 400); return; }
      if ((isF1 && c1) || (isF2 && c2)) return;
      const o = circ(c, r, isF1 ? COL.gold : COL.blue, 0); SFX.chalk(); addDraw("circle", {}, o, true);
      if (isF1){ c1 = o; bookNow(2); } else { c2 = o; bookNow(3); }
      if (c1 && c2){ stage = 1; xs = circX(F1, 10, F2, 5); await sleep(400); xs.forEach(q => xm.push(ink({ t:"cross", p:q, color:COL.red, s:16 }))); SFX.good();
        await talkAll([["algo", "İki çember iki yerde kesişiyor! İki nokta da iki fenere de doğru uzaklıkta."], ["meryem", "Peki hangisi? Defterin son satırını oku ve doğru noktayı işaretle."]]); bookNow(3); allow(["point"], null, "point"); stage = 2; }
      else toast(`Çemberin üstündeki her yer ${isF1 ? "Büyük Fener’e 10" : "Kuzey Fener’e 5"} kare uzakta. Ada bu çemberin üstünde bir yerde.`, "good", 3400);
    },
    async onPoint(p){ if (stage !== 2) return; const q = xs.map(x => dist(p, x)); const i = q[0] < q[1] ? 0 : 1; if (q[i] > .6){ toast("İki çarpıdan birini seç."); return; }
      if (xs[i].y < 7){ SFX.bad(); toast("Burası güneyde, Kartal Kayası’nın dibi. Not “kuzeyde, açık denizde” diyor.", "bad", 3400); return; }
      stage = 3; allow([]); bookNow(4); SFX.win(); xm.forEach(m => fadeInk(m, 400));
      const PK = P.PK; namePoint("PK", PK.x, PK.y, "P", COL.ink); txt("Pusula Kayalıkları", PK.x, PK.y + .9, { size:46, align:"center" });
      const tri = ink({ t:"tri", pts:[P.F1, P.F2, PK], color:COL.gold, w:4 }); temp(tri);
      await talkAll([["algo", "Bak! İki fener ve kayalıklar bir üçgen oldu. Kenarları da belli: 10 kare, 5 kare ve iki fenerin arası."]]);
      await seaScene(() => { fogTarget = .9; shot(Wv(PK.x - 3, PK.y - 14, 10), Wv(PK.x, PK.y, 2)); },
        async () => { await sleep(600); fogTarget = 0; const g = rocks(PK.x, PK.y, 1.4); rise(g, 1500); for (let k = 0; k < 3; k++) setTimeout(() => ripple(PK.x, PK.y, 0xffffff, 4), k * 300); await sleep(1200);
          sView.goalP.copy(Wv(PK.x - 10, PK.y - 16, 26)); sView.k = .4; postBoat.position.copy(W(12.5, 1.9)); await sleep(2200); }, 600);
      await talk("meryem", "Harezmi’nin haritası tamam. İki pergel, bir cetvel; kayıp bir adayı bulmaya yetti.");
      this.finish(); }
  });
}

/* =================== story =================== */
async function intro(){
  setObj("Haritacılar Adası’na yanaşıyoruz");
  ACTIVE = "sea"; document.body.classList.add("atsea"); $("#book").hidden = true;
  postBoat.position.copy(W(12.5, 10)); postBoat.rotation.y = Math.PI;
  shot(Wv(5.5, 10.5, 9), Wv(12, 8, 2)); shot(Wv(7.5, -1.5, 10), Wv(12, 2.5, 1.5), false, .3);
  await fade(false, 600);
  const sp = sail(postBoat, [{ x:12.5, y:10 }, { x:10.2, y:6.5 }, { x:10.2, y:3.2 }, { x:12.5, y:1.9 }], 9);
  await talk("narr", "Posta teknesi Haritacılar Adası’nın rıhtımına yanaştı. Burası haritacıların adasıydı; neredeyse her evin çatısında rüzgar gülü vardı.");
  await talk("narr", "İskeleye adım atar atmaz şapkası gözüne kadar inik bir adam bana çarptı. Defter elimden düştü. Adam eğilip aldı, sayfalarını bir an karıştırdı, sonra “Dikkat et evlat” deyip geri verdi ve aceleyle kalabalığa karıştı.");
  await sp; postBoat.rotation.y = Math.PI / 2;
  const th = boatObj("pk/ship-pirate-small", 7, "#1d1a2e", true); th.position.copy(W(14.5, 9)); th.rotation.y = 0;
  shot(Wv(9, 1.5, 6), Wv(13.5, 11, 3), false, .8); const thP = sail(th, [{ x:14.5, y:9 }, { x:12, y:13 }, { x:10, y:20 }], 7);
  await talk("yusuf", "Hey evlat, şu kara yelkenliye bak! Güpegündüz, adadan kaçar gibi uzaklaşıyor.");
  await talkAll([["narr", "Kaptan iskeleye atlayıp halatı bağladı. Sonra elimdeki deri defteri fark etti."],
    ["yusuf", "Ben Yusuf, bu posta teknesinin kaptanıyım. Yol boyunca o deri deftere gömülüp durdun. Nedir o öyle?"],
    ["narr", "Defteri açıp katlanmış haritayı gösterdim. Kaptan sayfaya uzun uzun baktı, sonra kaşları havaya kalktı."],
    ["yusuf", "Bu, Harezmi’nin haritası! Böyle bir haritayı okuyabilecek tek kişi loncanın başı Meryem’dir. Gel evlat, seni loncaya götüreyim."]]);
  thP.then(() => sScene.remove(th));
  const hh = () => IS.hallHero && IS.hallHero[PLAYER.h];
  await vista("C", [
    ["narr", "Haritacılar loncasının büyük salonunda, pencerenin önünde kocaman bir masa vardı. Masanın üstünde pirinç pergeller, cetveller, mürekkep hokkaları.", [[0, 2.5, 4.1], [0, 1.4, -3]], () => { if (IS.hallMeryem){ IS.hallMeryem.position.set(.9, 0, -3.65); IS.hallMeryem.rotation.y = -.15; } if (IS.hallYusuf){ IS.hallYusuf.position.set(3.1, 0, -1.4); IS.hallYusuf.rotation.y = -1.2; } if (IS.hallRulers) IS.hallRulers.forEach(r => r.visible = true); if (hh()){ hh().position.set(-.2, 0, 3.4); walkTo(hh(), -.6, -.9, 5200); } setTimeout(() => icam(hc([.5, 1.55, .9]), hc([-.1, .75, -2.6]), false, .3), 900); }],
    ["meryem", "Hoş geldin! Ben Meryem, bu loncada çalışıyorum. Harezmi’nin haritası sende mi? Aç bakalım masaya.", [[-.9, 1.3, -.2], [.9, 1.0, -3.65]], () => { if (hh()){ hh().position.set(-.6, 0, -.9); hh().rotation.y = Math.PI * .9; } anim(IS.hallMeryem, "emote-yes"); }],
    ["meryem", "Eyvah. Biri limanların yerini kazıyıp silmiş!", [[-.15, 2.35, -1.55], [-.15, .72, -2.6], true, .6], () => anim(IS.hallMeryem, "emote-no")],
    ["algo", "Silmiş mi? Kim siler ki bir haritayı? Ayıp!", [[-1.5, 1.35, -.9], [-2.3, 1.3, -2.0]], () => tween(700, k => IS.hallAlgo.position.y = 1.12 + Math.abs(Math.sin(k * 9)) * .06 * (1 - k))],
    ["meryem", "Kim olacak, tabii ki Sıfır Hırsızı. Dün gece loncaya girmiş, az önce de kara yelkenlisiyle kaçtı. Önce haritalardan noktaları siler, sonra sayılardan sıfırları.", [[-.3, 1.35, -1.1], [.25, 1.55, -4.6]], () => anim(IS.hallMeryem, "idle")],
    ["yusuf", "Eksik haritayla ben bir mil gitmem evlat. Önce limanları yerine koyun. Sonra seni istediğin adaya götürürüm, söz.", [[1.5, 1.3, .3], [3.1, 1.0, -1.4]]]
  ], { book:true });
  await talk("meryem", "Neyse ki defterde tarifler duruyor. Biz bu işi hallederiz.");
}
async function finale(){
  setObj("Harita tamam!");
  await talkAll([
    ["yusuf", "Harita tamam, rota belli! Yarın sabah Pusula Kayalıkları’na gidiyoruz. Ama o kayaların arasından geçmek kolay değil; dümeni nereye ne kadar kıracağını bileceksin."],
    ["algo", "Kaç derece? Derece mi dedin? Ben dereceden çok hoşlanırım!"],
  ]);
  await seaScene(() => { nightTarget = 1; nightNow = .9; fogTarget = 0; buildNightStars(); SKYSTARS.material.opacity = 1; const b = postBoat.position; shot(Wv(10.6, -.6, 2.4), new THREE.Vector3(b.x, 1.6 * KH, b.z)); shot(Wv(11.6, .6, 1.6), new THREE.Vector3(b.x, 1.4 * KH, b.z), false, .3); },
    async () => { await talk("narr", "Gece, posta teknesinin halatına iliştirilmiş bir not buldum. Altında iki harf vardı: S. H."); await talk("narr", "“Kayalıklarda açını kaybetme, telsizci. Ben kaybettirmeye geliyorum.”"); }, 600);
  SKYSTARS.material.opacity = 0; nightTarget = 0;
  try { localStorage.setItem("hs_ada1", "1"); } catch(e){} SAVE.done = [...new Set([...(SAVE.done || []), 1])]; SAVE.step = TOTAL_STEPS; saveGame(); MUSIC.play("title");
  SFX.win();
  const m = $("#modal"); m.innerHTML = ""; const box = el("div", { cls:"box" });
  box.append(el("h1", {}, (PLAYER.name ? PLAYER.name + ", " : "") + "Haritacılar Adası tamamlandı!"), el("h2", {}, "Harezmi’nin haritası artık eksiksiz."), el("p", {}, "Bu adada haritacıların aletleriyle çalıştın:"),
    el("ul", {}, el("li", {}, "Nokta: bir yer gösterir, eni boyu yoktur; büyük harfle adlandırılır."), el("li", {}, "Doğru parçası: iki ucu olan çizgi, bir rota gibi."), el("li", {}, "Işın: bir başlangıcı var, sonu yok; fenerin ışığı gibi."), el("li", {}, "Doğru: iki yana da sonsuza uzar. Doğrular kesişir ya da paraleldir."), el("li", {}, "Çember: merkezden aynı uzaklıktaki noktalar; çan sesinin sınırı."), el("li", {}, "Dikme: bir noktadan bir doğruya en kısa yol."), el("li", {}, "İki çemberin kesişimiyle kayıp bir yeri bulmak ve üçgen kurmak.")),
    el("div", { cls:"row" }, el("button", { cls:"btn", type:"button", on:{ click:() => FE.report() } }, "Oyun raporu"), el("button", { cls:"btn", type:"button", on:{ click:() => location.reload() } }, "Ana menü"), el("button", { cls:"btn", type:"button", disabled:"" }, "2. Ada: Pusula Kayalıkları (yakında)"), el("a", { cls:"btn go", href:"index.html" }, "4. Ada: Fener Limanı ➜")));
  m.append(box); m.hidden = false;
}
async function run(){ if (ISLAND === 4) return run4(); if (ISLAND === 6) return run6(); if (ISLAND === 5) return run5(); if (ISLAND === 3) return run3(); if (ISLAND === 2) return run2();
  const start = window.__startAt || window.__resume || 0;
  if (!start) await intro(); else { ACTIVE = "table"; await fade(false, 200); }
  const steps = [async () => { await g1(); await talk("meryem", "Haritadaki her liman bir noktayla gösterilmiş. Nokta bir konum gösterir; büyüklüğü yoktur. Ne kadar küçük ya da büyük çizersen çiz, yalnızca bir yeri gösterir."); }, walkScene, g2a,
    async () => { await seaScene(() => { fogTarget = 1; nightTarget = .45; shot(Wv(2.5, 1.6, 7), Wv(4, 6, 6)); }, async () => { await talk("narr", "Akşamüstü sis çöktü. Telsizden balıkçıların sesi geliyordu: üç tekne yolunu kaybetmişti."); }, 200);
      const p = g2b(); await talkAll([["meryem", "Telsizden yerlerini söylediler, ben de haritaya işaretliyorum."]]); TASK.setTokens(); await sleep(700);
      await talk("meryem", "Büyük Fener’in ışığı fenerden başlar ve hiç bitmeden gider. Hüsnü Dede buna \"ışın\" diyor, güzel isim. Cetveli kullanarak fenerden teknelere doğru bir ışın çek!"); return p; },
    async () => { await seaScene(() => { buildNightStars(); nightTarget = 1; fogTarget = 0; fogNow = 0; nightNow = .9; SKYSTARS.material.opacity = 1; SKYSTARS.userData.pol.material.opacity = 1; shot(Wv(14, -6.5, 5), Wv(8.5, -1.6, 3)); shot(Wv(13, -5.5, 4.2), Wv(8.5, -1.6, 7), false, .2); }, async () => { await talk("narr", "Sis dağıldığında gökyüzü yıldızlarla doldu. Hüsnü Dede bizi loncanın çatısına çağırdı."); }, 300);
      SKYSTARS.material.opacity = 0; SKYSTARS.userData.pol.material.opacity = 0; nightTarget = 0; nightNow = 0;
      await talkAll([["husnu", "Haritacı dediğin gökyüzünü de okur. Masaya gökyüzü haritasını serdim; Büyük Ayı’yı bul bakalım."]]); return starNight(); },
    async () => { const p = g3(); await talk("meryem", "Kötü bir haberim var: kanalların çizgileri de silinmiş. Neyse ki yolların üstündeki 2 şamandıranın konumu belli. Bu iki şamandıradan yalnız bir kanal geçer."); return p; },
    async () => { await talkAll([["meryem", "Harezmi rotalarını defterine çizmezmiş, sadece sembollerle yazarmış. Haritaya bakan herkes çizgileri, defteri okuyan herkes sembolleri anlarmış."], ["algo", "Şifre gibi! Ben şifreleri çok severim. Çözemem ama severim."]]); return symbolTaskAll(); },
    guildPuzzles,
    () => parts([async () => { const p = g4(); await talkAll([["yusuf", "Sis her an geri gelebilir. O zaman gemiler çan sesiyle yön bulur."], ["meryem", "Büyük Fener’in çanı 5 kare uzağa kadar duyulur. Pergel, açıklığı sabit tutularak çember çizen bir araçtır. Sivri ucunu fenere koy, 5 kare aç ve çevir."]]); await p; },
      async () => { await talkAll([["yusuf", "Limana bir çan daha geldi. Satıcı sesinin duyulduğu yerin bir ucundan öbür ucuna 8 kare olduğunu söyledi."], ["meryem", "Bir ucundan öbür ucuna, merkezden geçerek… Buna çap denir. Çanı rıhtımın ortasına asalım. Pergeli kaç kare açacağına sen karar ver."]]); return bellDisk(); }]),
    async () => { await vista("C", [
      ["narr", "Ertesi sabah loncada bir telaş vardı.", [[2.2, 2.2, 3.6], [-2.5, 1.1, -.5]], () => { if (IS.hallMeryem){ IS.hallMeryem.position.set(-4.6, 0, 1.6); IS.hallMeryem.rotation.y = -Math.PI / 2; anim(IS.hallMeryem, "emote-no"); } if (IS.hallYusuf){ IS.hallYusuf.position.set(-3.6, 0, 3.0); IS.hallYusuf.rotation.y = -2.2; } const h = IS.hallHero && IS.hallHero[PLAYER.h]; if (h){ h.position.set(-3.2, 0, 1.2); h.rotation.y = -1.7; } }],
      ["meryem", "Hırsız gece loncaya da girmiş! Ölçülü cetvelimizi çalmış. Elimizde yalnızca ölçü bölmeleri olmayan bu düz cetvel kaldı. Ona çizgeç denir; sadece düz çizgi çizmeye yarar.", [[-3.0, 1.55, -.2], [-5.9, 1.3, 2.4], true, .4]],
      ["algo", "Bölmesiz cetvelle ölçü mü olur? Hiç merak etme, pergelimiz var!", [[-1.5, 1.35, -.9], [-2.3, 1.3, -2.0], true]]
    ], { setup:() => { if (IS.hallRulers) IS.hallRulers[1].visible = false; } }); return carryLength(); },
    () => parts([async () => { await seaScene(() => { shot(Wv(9, -1.5, 8), Wv(7, 2.5, 1)); }, async () => { await sleep(300); SFX.splash(); ripple(6.5, 3.2, 0xffffff, 2); await talk("narr", "Tam o sırada rıhtımdan bir çığlık geldi. Sandık taşıyan bir tayfa denize düşmüştü!"); }, 100);
      const p = g5(); await talk("meryem", "Haritada işaretledim, orada! Sandal rıhtımdan çıkacak, en kısa yoldan gitmeli. Gönyeyi al, tayfadan rıhtıma çizgi çek."); await p; },
      async () => {      await talk("meryem", "Bir dakika. Aynı tayfadan rıhtıma başka bir dikme daha çizebilir miydik? Gönyeyi al ve bir dene."); await onlyOnePerp({ x:6.5, y:3.2, key:"T" }); },
      async () => {      await seaScene(() => { shot(Wv(15.5, -1.5, 7), Wv(13.5, 2.7, 1)); }, async () => { await sleep(300); SFX.splash(); ripple(13.5, 2.7, 0xffffff, 2); await talk("narr", "Sandal daha rıhtıma dönmeden ikinci bir çığlık duyuldu!"); }, 100);
      await talkAll([["algo", "Bir tayfa daha düştü! Bu sefer gönyeyi sen kendin dene."]]); await g5({ x:13.5, y:2.7 }, true, "İkinci tayfa da kurtuldu! Bu seferki rıhtıma daha yakındı."); },
      async () => {      await seaScene(() => { shot(Wv(9.5, -1.8, 7), Wv(9.5, 3.2, 1)); }, async () => { await sleep(300); SFX.splash(); ripple(9.5, 3.2, 0xffffff, 2); await talk("narr", "Üçüncü bir tayfa, ikisinin arasında suya düştü."); }, 100);
      await talkAll([["yusuf", "Bugün herkes mi denize atlıyor? Hadi, son bir dikme!"]]); await g5({ x:9.5, y:3.2 }, true, "Üçüncü tayfa da sandalda. Hepsi sağ salim!"); await perpWrapUp(); }]),
    async () => { await talkAll([["yusuf", "Gemiler sisli havada rıhtıma fazla yaklaşıp karaya sürtüyor."], ["meryem", "Rıhtımın önüne bir şamandıra hattı kuralım. Her şamandıra rıhtımdan tam 2 kare uzakta olsun. Nokta aracını al."]]); return buoyLine(); },
    async () => { await seaScene(() => { nightTarget = .9; nightNow = .8; fogTarget = .2; buildNightStars(); SKYSTARS.material.opacity = .7; shot(Wv(P.F1.x + 2, P.F1.y - 4, 3), Wv(6, 10.5, 1)); shot(Wv(P.F1.x + 1, P.F1.y - 2.5, 2.6), Wv(6, 10.5, 1), false, .3); }, async () => { await talk("narr", "O gece iki fenerin bekçisi de aynı şeyi gördü: feneri sönük, kara bir yelkenli adaya sokuluyordu."); }, 300);
      const p = thiefNight(); await talkAll([["meryem", "İki bekçi de hangi yöne baktığını söyledi, ben de haritaya çizdim. Hırsız iki bakış yönünün de üstünde!"]]); return p; },
    async () => { await vista("C", [["narr", "Islak sayfayı masaya serdik. Haritanın kuzeyinde koca bir leke vardı.", [[-.15, 2.1, -1.6], [-.15, .72, -2.6]], () => icam(hc([-.15, 1.45, -2.0]), hc([-.15, .72, -2.75]), false, .35)]], { setup:() => { if (IS.hallMeryem){ IS.hallMeryem.position.set(.9, 0, -3.65); IS.hallMeryem.rotation.y = -.15; } } });
      const p = g6(); await talkAll([["meryem", "Hırsız son noktayı da kazımış: Pusula Kayalıkları. Ama Harezmi akıllıymış, sayfanın kenarına bir not düşmüş."], ["algo", "Notta yön yok ki! Sadece uzaklık var. Nasıl bulacağız?"], ["meryem", "Pergeli hatırla. Bir fenerden aynı uzaklıktaki bütün yerler bir çemberin üstündedir. İki fener, iki çember."]]); return p; }];
  for (let i = start; i < steps.length; i++){
    if (start && i === start && i >= 1) for (const k of ["A", "B", "C"]){ namePoint(k, P[k].x, P[k].y, k); txt(k + " Limanı", P[k].x, P[k].y - 1.05, { size:38, align:"center" }); }
    if (i === start && window.__resumeSub){ RESUME_SUB = window.__resumeSub; window.__resumeSub = 0; } else SAVE.sub = 0;
    SAVE.step = i; TOTAL_STEPS = steps.length; if (!window.__startAt) saveGame(i > 0);
    TELE.start(i); await steps[i](); TELE.end();
  }
  await finale();
}

/* checkpoints inside a long task: "Kaydet ve çık" resumes from the start of the current part */
let RESUME_SUB = 0;
async function parts(list){ const from = RESUME_SUB; RESUME_SUB = 0;
  for (let k = from; k < list.length; k++){ SAVE.sub = k; if (!window.__startAt) saveGame(false); await list[k](); } SAVE.sub = 0; }
/* =================== the game's opening story (v2: storyboard) =================== */
const STORY = [
  { sc:1, lines:[{ v:"narr", t:"Burası, ailemle her yaz geldiğimiz büyükbabamın evi… Yıllardır tavan arasında ne olduğunu merak ediyordum ve ilk fırsatta çıktım." },
    { v:"narr", t:"Her yer toz ve örümcek ağıydı. Köşede eski bir sandık duruyordu. Yanına yaklaşınca, bir direğin tepesinde porselen bir papağan gördüm." },
    { v:"algo", t:"Hapşuu! Porselen miii? Ben hakiki papağanım! Adım Algo. Yüz yıldır kimse tozumu almadı, ayıp değil mi?" }] },
  { sc:2, lines:[{ v:"narr", t:"Algo'yla birlikte hemen sandığı açtık. İçinde deri kaplı bir defter vardı. İlk sayfasında kocaman harflerle “Harezmi” yazıyordu. Nasıl yani? Bu defter Harezmi’ye mi aitti yoksa?" },
    { v:"narr", t:"Sayfayı çevirdim. İlk cümle şuydu: “Bu defteri, insanların her gün ihtiyaç duyduğu hesaplar için yazdım.”" },
    { v:"narr", t:"Öbür sayfada haritaya benzeyen birkaç çizim vardı. Sayfayı inceleyince bunun üst üste katlanmış bir harita olduğunu fark ettim." },
    { v:"narr", t:"Kırmızı bir çizgi adaları birer birer birbirine bağlıyordu. En sondaki adanın üstünde ise bir sandık resmi vardı. Yoksa… yoksa bu bir…" },
    { v:"algo", t:"Hazine haritası! Bunu ben zaten biliyordum, söylemedim sadece." },
    { v:"narr", t:"Bu işin peşine düşmeliydim. Ama nasıl?" }] },
  { sc:3, lines:[{ v:"narr", t:"Bir hafta sonra elimde defter, başımın üstünde Algo, eski iskelede adalara giden posta teknesini bekliyordum. Haritaya göre önce Haritacılar Adası’na gitmem gerekiyordu." },
    { v:"algo", t:"Benim de gitmem gerekiyordu :)" }] }
];
const STORY_CUT = 9;   /* first line of the pier scene */

let storySkip = false, storyNext = null;
function showScene(n){ document.querySelectorAll("#story svg.scene").forEach(sv => sv.classList.toggle("on", sv.id === "sc" + n)); }
function makeDust(){ const g = document.getElementById("dust"); if (!g || g.childNodes.length) return; const ns = "http://www.w3.org/2000/svg";
  for (let i = 0; i < 70; i++){ const c = document.createElementNS(ns, "circle"); const t = Math.random(); const y = 300 + t * 560; const x = 1150 - t * 520 + (Math.random() - .5) * (120 + t * 420);
    c.setAttribute("cx", x.toFixed(0)); c.setAttribute("cy", y.toFixed(0)); c.setAttribute("r", (1 + Math.random() * 2.4).toFixed(1)); c.setAttribute("fill", "#fff1c4"); c.setAttribute("class", "mote");
    c.style.animationDuration = (5 + Math.random() * 7).toFixed(1) + "s"; c.style.animationDelay = (-Math.random() * 10).toFixed(1) + "s"; g.append(c); } }
function storyBubble(who, text){ const d = $("#dialog"); d.innerHTML = ""; const P0 = PEOPLE[who] || PEOPLE.narr; const img = AVATAR[who] || AVATAR.ben; const isN = who === "narr";
  d.className = "story" + (isN ? " narr" : ""); d.append(el("div", { cls:"por" }, img ? el("img", { src:img, alt:"" }) : P0.av), el("div", { cls:"bub" }, el("div", { cls:"nm" }, isN ? (PLAYER.name || "Ben") : P0.n), el("p", {}, text))); d.hidden = false; }
async function playStory(){
  const intro = $("#intro"); storySkip = false;
  intro.classList.remove("titling"); intro.classList.add("playing"); $("#titlebox").classList.add("gone"); $("#skip").hidden = false; $("#taphint").hidden = false;
  await fade(true, 350); const lines = STORY.flatMap(st => st.lines); let first = true;
  for (let i = 0; i < lines.length && !storySkip; i++){
    const L = lines[i]; let est = (2600 + L.t.length * 62); try { const P0 = PEOPLE[L.v] || PEOPLE.narr, vk = voiceKey(L.v, P0, L.t); if (VP[vk]) est = VP[vk].length * .75 * 8 / 64 + 250; } catch(e){}
    if (i === STORY_CUT){ await fade(true, 500); }
    const beat = BEATS[i] ? BEATS[i](est) : Promise.resolve();
    if (first || i === STORY_CUT){ await sleep(60); await fade(false, 600); first = false; }
    storyBubble(L.v, L.t);
    const voice = speakP(L.v, L.t, est);
    await Promise.race([Promise.all([voice, beat, sleep(1200)]), new Promise(res => { storyNext = res; })]); storyNext = null;
    await sleep(250);
  }
  stopVoice(); $("#dialog").hidden = true; $("#dialog").className = ""; $("#skip").hidden = true; $("#taphint").hidden = true;
}
$("#intro").addEventListener("click", e => { if (e.target.id === "skip" || !$("#intro").classList.contains("playing")) return; if (storyNext){ const f = storyNext; storyNext = null; stopVoice(); f(); } });
$("#skip").addEventListener("click", () => { storySkip = true; if (storyNext){ const f = storyNext; storyNext = null; f(); } });

/* ===================================================================================
   OPENING STORY IN 3D (tavan arası → defter → akşam iskelesi)
   =================================================================================== */
const iScene = new THREE.Scene(); iScene.background = C("#120c08");
const iCam = new THREE.PerspectiveCamera(40, 1, .05, 600);
const IV = { pos:new THREE.Vector3(0, 3, 9), look:new THREE.Vector3(0, 1, 0), goalP:new THREE.Vector3(0, 3, 9), goalL:new THREE.Vector3(0, 1, 0), k:1.2, orbit:false };
function icam(p, l, snap = false, k = 1.2){ IV.goalP.set(...p); IV.goalL.set(...l); IV.k = k; IV.orbit = false; if (snap){ IV.pos.copy(IV.goalP); IV.look.copy(IV.goalL); } }
window.__IS = () => ({ IS, iScene, iCam:typeof iCam !== "undefined" ? iCam : null });
const IS = { mixers:[], dust:null, beam:null, girl:null, algo:null, algoEyes:[], book:null, lid:null, setB:null, ship:null, lhBeam:null, sky:null };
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
    F.talk = !!FACE_TALK && (F.who === FACE_TALK || (FACE_TALK === "ben" && F.who === "narr"));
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

const WHO_MODEL = { meryem:"mc/character-female-d", yusuf:"mc/character-male-b", husnu:"mc/character-male-e", rifat:"mc/character-worker", nesrin:"mc/character-female-a" };
let FACE_TALK = null;
const SHOE = { "qc/Casual_Female":["#f4f1ea", "#d64a3a"], "qc/Casual3_Female":["#f4f1ea", "#4f8a4a"], "qc/Casual_Male":["#6a4026", "#3a2414"], "qc/Casual3_Male":["#f4f1ea", "#2e6a9a"] };
function addShoes(o, al){ if (o.userData.shoes) return; o.userData.shoes = 1; o.traverse(c => { if (c.isSkinnedMesh) c.skeleton.pose(); }); o.updateMatrixWorld(true);
  const [up, sole] = SHOE[al] || ["#4a2e1c", "#2a1a10"]; const um = new THREE.MeshStandardMaterial({ color:new THREE.Color(up).convertSRGBToLinear(), roughness:.7 }), sm = new THREE.MeshStandardMaterial({ color:new THREE.Color(sole).convertSRGBToLinear(), roughness:.8 });
  for (const sd of ["L", "R"]){ let b = null; o.traverse(c => { if (c.isBone && c.name === "Foot" + sd) b = c; }); if (!b) continue; const x = (sd === "L" ? 1 : -1) * .264; const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), um); body.scale.set(.13, .1, .21); body.position.set(x, .085, .06); g.add(body);
    const toe = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), um); toe.scale.set(.12, .08, .1); toe.position.set(x, .07, .2); g.add(toe);
    const so = new THREE.Mesh(new THREE.BoxGeometry(.25, .045, .42), sm); so.position.set(x, .022, .08); g.add(so);
    const lace = new THREE.Mesh(new THREE.BoxGeometry(.12, .02, .12), new THREE.MeshStandardMaterial({ color:0xffffff, roughness:.8 })); lace.position.set(x, .16, .1); lace.rotation.x = -.35; g.add(lace);
    g.traverse(c => { if (c.isMesh){ c.castShadow = true; c.frustumCulled = false; } }); o.add(g); o.updateMatrixWorld(true); b.attach(g); } }
function prepChar(o, al){ if (!al || !al.startsWith("qc/")) return; addFace(o, al); dressHero(o, al); addShoes(o, al); let hb = null; o.traverse(c => { if (c.isBone && c.name === "Head") hb = c; }); if (hb) hb.scale.setScalar(1.08);
  const F = o.userData.face; if (F){ F.n = al; F.who = HERO_LOOK[al] ? "narr" : Object.keys(WHO_MODEL).find(k => (MODEL_ALIAS[WHO_MODEL[k]] || WHO_MODEL[k]) === al) || null; } }

function ichar(n, h){ const o = model(n); if (!o) return null; const box = new THREE.Box3().setFromObject(o); const s = h / (box.max.y - box.min.y); o.scale.multiplyScalar(s); o.traverse(c => { if (c.isMesh){ c.castShadow = true; c.receiveShadow = true; } }); prepChar(o, MODEL_ALIAS[n] || n); return o; }
function iprop(n, h, x, z, ry = 0, parent){ const m = MODELS[n]; if (!m) return null; const o = m.scene.clone(); const box = new THREE.Box3().setFromObject(o); const s = h / Math.max(.001, box.max.y - box.min.y); o.scale.setScalar(s); o.position.set(x, -box.min.y * s, z); o.rotation.y = ry; o.traverse(c => { if (c.isMesh){ c.castShadow = true; c.receiveShadow = true; } }); (parent || iScene).add(o); return o; }
function anim(o, name){ if (!o || !o.userData.mixer) return; const mx = o.userData.mixer; const clip = THREE.AnimationClip.findByName(o.userData.clips, name); if (!clip) return; const a = mx.clipAction(clip); if (o.userData.cur && o.userData.cur !== a){ o.userData.cur.fadeOut(.25); } a.reset().fadeIn(.25).play(); if (name === "jump" || name === "pick-up" || name === "emote-yes" || name === "emote-no" || (/^mx-/.test(name) && !/waving|looking|thinking|sneaking|climbing|victory|sitting/.test(name))){ a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; } o.userData.cur = a; }
function withMixer(o, n){ const mx = new THREE.AnimationMixer(o); o.userData.mixer = mx; o.userData.clips = MODELS[n] ? MODELS[n].anims || [] : []; IS.mixers.push(mx); return o; }

/* --- the notebook pages, drawn live --- */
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
  x = mapC.getContext("2d"); pageBG(x); mapArt(x); x.strokeStyle = "rgba(90,60,30,.35)"; x.lineWidth = 5; x.beginPath(); x.moveTo(512, 0); x.lineTo(512, 1400); x.moveTo(0, 700); x.lineTo(1024, 700); x.stroke(); x.strokeStyle = "rgba(255,245,220,.35)"; x.lineWidth = 2; x.beginPath(); x.moveTo(516, 0); x.lineTo(516, 1400); x.moveTo(0, 704); x.lineTo(1024, 704); x.stroke();
  { const g2 = x.createRadialGradient(512, 700, 450, 512, 700, 900); g2.addColorStop(0, "rgba(0,0,0,0)"); g2.addColorStop(1, "rgba(90,45,10,.55)"); x.fillStyle = g2; x.fillRect(0, 0, 1024, 1400); } MAPTEX.forEach(t => t.needsUpdate = true);
}

function buildIntro(){
  /* ---------------- set A: the attic (v2: cosy, cluttered, dusty light) ---------------- */
  const A = new THREE.Group(); iScene.add(A); IS.attic = A;
  const AW = 5.5, AD = 6, KN = .75, RH = 3.7;                   /* half width, half depth, knee wall, ridge height */
  const slopeA = Math.atan2(RH - KN, AW), slopeL = Math.hypot(RH - KN, AW);
  const roofY = x => KN + (RH - KN) * (1 - Math.abs(x) / AW);
  const plank = (w, h, base, n = 7, gap = "rgba(30,15,6,.75)") => cvTex(1024, 1024, (x, W, H) => { const ph = H / n; for (let i = 0; i < n; i++){ const t = (i * 37 % 11) / 11; x.fillStyle = shade(base, -18 + t * 30); x.fillRect(0, i * ph, W, ph);
      for (let k = 0; k < 60; k++){ x.strokeStyle = `rgba(${k % 2 ? "40,20,8" : "255,220,170"},${.03 + Math.random() * .07})`; x.lineWidth = 1 + Math.random() * 2; const yy = i * ph + Math.random() * ph; x.beginPath(); for (let xx = 0; xx <= W; xx += 64) x.lineTo(xx, yy + Math.sin(xx * .01 + k) * 3); x.stroke(); }
      x.fillStyle = gap; x.fillRect(0, i * ph, W, 4); for (let c = 0; c < 3; c++){ const cx = (i * 311 + c * 400) % W; x.fillRect(cx, i * ph, 3, ph); x.fillStyle = "rgba(20,10,4,.6)"; x.beginPath(); x.arc(cx + 14, i * ph + 12, 4, 0, 7); x.arc(cx + 14, i * ph + ph - 12, 4, 0, 7); x.fill(); x.fillStyle = gap; } } });
  const ftex = plank(0, 0, "#7d4f2c", 8); ftex.wrapS = ftex.wrapT = THREE.RepeatWrapping; ftex.repeat.set(3.6, 4);
  const rtex = plank(0, 0, "#5e3a22", 10); rtex.wrapS = rtex.wrapT = THREE.RepeatWrapping; rtex.repeat.set(1.5, 2);
  const floorM = new THREE.MeshStandardMaterial({ map:ftex, roughness:.75 }), roofM = new THREE.MeshStandardMaterial({ map:rtex, roughness:.9, side:THREE.DoubleSide }), beamM = mat("#4a2c18", { flatShading:false, roughness:.85 });
  put(new THREE.BoxGeometry(AW * 2, .2, AD * 2), floorM, 0, -.1, 0, A);
  /* hatch with its lid open and warm light from below */
  { const hx = -2.6, hz = 3.4; put(new THREE.BoxGeometry(1.2, .22, 1.2), new THREE.MeshBasicMaterial({ color:0x1a0c05 }), hx, -.09, hz, A, false);
    for (const [dx, dz, w, d] of [[0, -.65, 1.4, .12], [0, .65, 1.4, .12], [-.65, 0, .12, 1.4], [.65, 0, .12, 1.4]]) put(new THREE.BoxGeometry(w, .08, d), beamM, hx + dx, .02, hz + dz, A);
    const lid = new THREE.Group(); lid.position.set(hx - .62, .04, hz); lid.rotation.z = 1.75; A.add(lid); const lt = plank(0, 0, "#8a5530", 4); put(new THREE.BoxGeometry(1.2, .06, 1.2), new THREE.MeshStandardMaterial({ map:lt }), .6, 0, 0, lid);
    const hl = new THREE.PointLight(0xffb070, .9, 4, 2); hl.position.set(hx, -.4, hz); A.add(hl); IS.hatchLight = hl; IS.hatchPos = [hx, hz]; }
  /* roof boards, rafters, collar ties, ridge beam, knee walls */
  for (const sx of [-1, 1]){ const rg = new THREE.PlaneGeometry(slopeL + .3, AD * 2); rg.rotateX(-Math.PI / 2); const r = put(rg, roofM, sx * AW / 2, (RH + KN) / 2 + .1, 0, A); r.rotation.z = sx > 0 ? -slopeA : slopeA;
    const kw = put(new THREE.PlaneGeometry(AD * 2, KN), new THREE.MeshStandardMaterial({ map:rtex, roughness:.9 }), sx * AW, KN / 2, 0, A); kw.rotation.y = -sx * Math.PI / 2;
    for (let z = -AD + .6; z <= AD; z += 1.2){ const b = put(new THREE.BoxGeometry(slopeL + .2, .22, .16), beamM, sx * AW / 2, (RH + KN) / 2 - .12, z, A); b.rotation.z = sx > 0 ? -slopeA : slopeA; } }
  put(new THREE.BoxGeometry(.24, .26, AD * 2), beamM, 0, RH - .13, 0, A);
  for (const z of [-3.6, 0, 3.6]) put(new THREE.BoxGeometry(AW * .9, .18, .14), beamM, 0, RH * .78, z, A);
  /* back gable wall with a big curtained window */
  const WY = 2.05, WW = 1.7, WH = 1.35; IS.winA = [0, WY, -AD];
  { const gs = new THREE.Shape(); gs.moveTo(-AW, 0); gs.lineTo(AW, 0); gs.lineTo(AW, KN); gs.lineTo(0, RH); gs.lineTo(-AW, KN); gs.lineTo(-AW, 0); const h = new THREE.Path(); h.moveTo(-WW / 2, WY - WH / 2); h.lineTo(WW / 2, WY - WH / 2); h.lineTo(WW / 2, WY + WH / 2); h.lineTo(-WW / 2, WY + WH / 2); gs.holes.push(h);
    put(new THREE.ShapeGeometry(gs), new THREE.MeshStandardMaterial({ map:rtex, roughness:.9, side:THREE.DoubleSide }), 0, 0, -AD, A);
    const fs = new THREE.Shape(); fs.moveTo(-AW, 0); fs.lineTo(AW, 0); fs.lineTo(AW, KN); fs.lineTo(0, RH); fs.lineTo(-AW, KN); fs.lineTo(-AW, 0); put(new THREE.ShapeGeometry(fs), new THREE.MeshStandardMaterial({ map:rtex, roughness:.9, side:THREE.DoubleSide }), 0, 0, AD, A);
    const fr = mat("#3a2414"); for (const [x, y, w, h2] of [[0, WY - WH / 2, WW + .2, .12], [0, WY + WH / 2, WW + .2, .12], [-WW / 2, WY, .12, WH], [WW / 2, WY, .12, WH], [0, WY, .06, WH], [0, WY, WW, .06]]) put(new THREE.BoxGeometry(w, h2, .14), fr, x, y, -AD + .04, A);
    put(new THREE.BoxGeometry(WW + .4, .08, .3), mat("#5a3520"), 0, WY - WH / 2 - .06, -AD + .15, A);
    const sky = cvTex(512, 512, (x, W, H) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#ffd99a"); g.addColorStop(.6, "#ffb36a"); g.addColorStop(1, "#f08a52"); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = "rgba(90,120,80,.55)"; x.beginPath(); x.moveTo(0, H * .8); for (let i = 0; i <= 12; i++) x.lineTo(i * W / 12, H * (.72 + Math.sin(i * 1.7) * .05)); x.lineTo(W, H); x.lineTo(0, H); x.fill(); x.fillStyle = "rgba(255,250,220,.9)"; x.beginPath(); x.arc(W * .62, H * .42, 40, 0, 7); x.fill(); });
    const sv = put(new THREE.PlaneGeometry(WW, WH), new THREE.MeshBasicMaterial({ map:sky }), 0, WY, -AD - .05, A, false); sv.material.toneMapped = false;
    const cm = new THREE.MeshStandardMaterial({ color:C("#b0482e"), roughness:.95, side:THREE.DoubleSide }); IS.curtains = [];
    for (const sx of [-1, 1]){ const g = new THREE.PlaneGeometry(.6, WH + .7, 8, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 18) * .05); g.computeVertexNormals(); const c = put(g, cm, sx * (WW / 2 + .2), WY - .2, -AD + .2, A); IS.curtains.push(c); }
    put(new THREE.CylinderGeometry(.025, .025, WW + 1.4, 6), mat("#d6a640", { metalness:.6 }), 0, WY + WH / 2 + .22, -AD + .22, A).rotation.z = Math.PI / 2; }
  /* skylight on the left slope, light pattern on the rug */
  { const sx = -2.3, sy = roofY(sx), sz = .4; const sk = new THREE.Group(); sk.position.set(sx, sy + .03, sz); sk.rotation.z = slopeA; A.add(sk);
    put(new THREE.PlaneGeometry(1.1, 1.2), new THREE.MeshBasicMaterial({ color:0xffe2a8, toneMapped:false }), 0, -.005, 0, sk, false).rotation.x = Math.PI / 2;
    const fr = mat("#3a2414"); for (const [x, z, w, d] of [[0, -.6, 1.2, .1], [0, .6, 1.2, .1], [-.55, 0, .1, 1.3], [.55, 0, .1, 1.3], [0, 0, .05, 1.2], [0, 0, 1.1, .05]]) put(new THREE.BoxGeometry(w, .1, d), fr, x, -.05, z, sk);
    const patch = cvTex(512, 512, (x, W, H) => { x.fillStyle = "rgba(255,214,150,.0)"; x.fillRect(0, 0, W, H); const g = x.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 250); g.addColorStop(0, "rgba(255,220,160,.95)"); g.addColorStop(1, "rgba(255,220,160,0)"); x.fillStyle = g;
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]){ x.fillRect(40 + a * 220, 40 + b * 220, 205, 205); } });
    const lp = put(new THREE.PlaneGeometry(2.2, 2.4), new THREE.MeshBasicMaterial({ map:patch, transparent:true, opacity:.55, blending:THREE.AdditiveBlending, depthWrite:false }), -.9, .012, 1.1, A, false); lp.rotation.set(-Math.PI / 2, 0, .35); IS.sunPatch = lp;
    const sl = new THREE.SpotLight(0xffd29a, 2.2, 12, .5, .6, 1.4); sl.position.set(sx - 1.2, sy + 3, sz - .4); sl.target.position.set(-.9, 0, 1.1); sl.castShadow = true; sl.shadow.mapSize.set(1024, 1024); A.add(sl); A.add(sl.target); }
  /* light: warm low sun through the window, hemisphere, lamps */
  IS.hemiA = new THREE.HemisphereLight(0xffd7a8, 0x2a1a0e, .3); iScene.add(IS.hemiA);
  { const cl = new THREE.PointLight(0xffa860, .35, 8, 1.6); cl.position.set(.6, 2.2, -1); IS.attic_fill = cl; }
  const sunL = new THREE.SpotLight(0xffc27a, 3.4, 26, .55, .5, 1.1); sunL.position.set(.4, WY + .5, -AD - 4); sunL.target.position.set(.4, 0, -1.2); sunL.castShadow = true; sunL.shadow.mapSize.set(2048, 2048); sunL.shadow.bias = -.0006; A.add(sunL); A.add(sunL.target); A.add(IS.attic_fill);
  /* god-ray: soft volumetric shaft from the window plus a second from the skylight */
  const rayTex = cvTex(64, 256, (x, W, H) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(255,225,170,.9)"); g.addColorStop(1, "rgba(255,225,170,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); const s = x.createLinearGradient(0, 0, W, 0); s.addColorStop(0, "rgba(0,0,0,1)"); s.addColorStop(.5, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(0,0,0,1)"); x.globalCompositeOperation = "destination-out"; x.fillStyle = s; x.fillRect(0, 0, W, H); });
  const ray = (a, b, w0, w1, o) => { const d = b.clone().sub(a); const g = new THREE.CylinderGeometry(w0, w1, 1, 4, 1, true); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map:rayTex, transparent:true, opacity:o, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide }));
    m.scale.y = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize()); m.rotateY(Math.PI / 4); A.add(m); return m; };
  IS.beam = ray(new THREE.Vector3(0, WY, -AD + .1), new THREE.Vector3(.4, 0, -1.2), .85, 1.9, .38); ray(new THREE.Vector3(.3, WY + .2, -AD + .1), new THREE.Vector3(.9, 0, -.4), .5, 1.2, .18); IS.beam.material.uniforms = { o:{ value:.22 } };
  ray(new THREE.Vector3(-2.3, roofY(-2.3), .4), new THREE.Vector3(-.9, 0, 1.1), .6, 1.3, .3);
  /* dust motes drifting in the light */
  { const n = 1400, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++){ const t = Math.random(); const inBeam = i % 3; if (inBeam){ pos[i * 3] = .2 * t + (Math.random() - .5) * (.6 + t * 1.6); pos[i * 3 + 1] = WY - t * WY + (Math.random() - .5) * .6; pos[i * 3 + 2] = -AD + t * (AD - 1.2) + (Math.random() - .5) * .8; } else { pos[i * 3] = (Math.random() - .5) * 9; pos[i * 3 + 1] = Math.random() * 3; pos[i * 3 + 2] = (Math.random() - .5) * 10; } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); const cv = document.createElement("canvas"); cv.width = cv.height = 32; const x = cv.getContext("2d"); const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, "rgba(255,240,200,1)"); gr.addColorStop(1, "rgba(255,240,200,0)"); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
    IS.dust = new THREE.Points(g, new THREE.PointsMaterial({ size:.028, map:new THREE.CanvasTexture(cv), transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, opacity:.85 })); IS.dust.userData.base = pos.slice(); A.add(IS.dust); }
  /* hanging lamps and a string of little bulbs along the ridge */
  IS.bulbs = [];
  for (const [x, z] of [[1.6, 2.2], [-1.2, -3.4]]){ put(new THREE.CylinderGeometry(.008, .008, RH - 2.4, 4), mat("#222"), x, (RH + 2.4) / 2, z, A, false); const sh = put(new THREE.ConeGeometry(.28, .22, 16, 1, true), mat("#2f3a34", { side:THREE.DoubleSide, flatShading:false }), x, 2.35, z, A); const bl = put(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshBasicMaterial({ color:0xffd28a, toneMapped:false }), x, 2.25, z, A, false);
    const pl = new THREE.PointLight(0xffb868, .8, 5, 2); pl.position.set(x, 2.15, z); A.add(pl); IS.bulbs.push(pl); }
  for (let i = 0; i <= 18; i++){ const z = -AD + .5 + i * (AD * 2 - 1) / 18, sag = .18 * Math.sin((i % 3) / 3 * Math.PI); const b = put(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshBasicMaterial({ color:i % 2 ? 0xffc870 : 0xffe0a0, toneMapped:false }), .9, RH - .45 - sag - .2 * Math.abs(Math.sin(i * .5)), z, A, false); }
  /* brick chimney through the right slope */
  { const br = cvTex(512, 512, (x, W, H) => { x.fillStyle = "#7a5a4a"; x.fillRect(0, 0, W, H); for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++){ const off = r % 2 ? 42 : 0; x.fillStyle = shade("#b06a50", -20 + ((r * 7 + c * 13) % 9) * 6); x.fillRect(c * 86 - off + 3, r * 32 + 3, 80, 26); } });
    br.wrapS = br.wrapT = THREE.RepeatWrapping; br.repeat.set(1, 3); put(new THREE.BoxGeometry(.9, RH + .5, .9), new THREE.MeshStandardMaterial({ map:br, roughness:.95 }), 3.6, (RH + .5) / 2, 2.4, A); }
  /* the rug with its pattern */
  { const rt = cvTex(1024, 768, (x, W, H) => { x.fillStyle = "#2f6b6a"; x.fillRect(0, 0, W, H); x.strokeStyle = "#e0b45a"; x.lineWidth = 10; x.strokeRect(30, 30, W - 60, H - 60); x.lineWidth = 4; x.strokeRect(54, 54, W - 108, H - 108);
      x.save(); x.translate(W / 2, H / 2); for (let k = 0; k < 12; k++){ x.rotate(Math.PI / 6); x.beginPath(); x.ellipse(120, 0, 90, 30, 0, 0, 7); x.stroke(); } x.beginPath(); x.arc(0, 0, 240, 0, 7); x.stroke(); x.beginPath(); x.arc(0, 0, 60, 0, 7); x.stroke(); x.restore();
      for (let i = 0; i < 3000; i++){ x.fillStyle = `rgba(0,0,0,${Math.random() * .08})`; x.fillRect(Math.random() * W, Math.random() * H, 3, 3); } });
    }
  /* bookshelf along the right knee wall, full of books */
  { const g = new THREE.Group(); g.position.set(4.6, 0, -2.4); g.rotation.y = -Math.PI / 2; A.add(g); const wm = mat("#6a4026"); const W2 = 2.6, H2 = 1.5;
    put(new THREE.BoxGeometry(W2, H2, .05), mat("#4a2c18"), 0, H2 / 2, -.18, g); for (const x of [-W2 / 2, W2 / 2]) put(new THREE.BoxGeometry(.07, H2, .4), wm, x, H2 / 2, 0, g); for (let r = 0; r <= 3; r++) put(new THREE.BoxGeometry(W2, .06, .4), wm, 0, r * H2 / 3, 0, g);
    const cols = ["#8a2e2a", "#2e4a6a", "#3e6a3a", "#c9a14a", "#6a3a6a", "#a85a2a", "#3a3a3a", "#d6c6a0", "#5a7a8a"]; let s = 3;
    for (let r = 0; r < 3; r++){ let x = -W2 / 2 + .08; while (x < W2 / 2 - .12){ s = (s * 16807) % 2147483647; const w = .05 + (s % 7) * .012, h = .28 + (s % 11) * .018; if ((s % 13) === 0){ x += .15; continue; }
        const b = put(new THREE.BoxGeometry(w, h, .26), mat(cols[s % cols.length]), x + w / 2, r * H2 / 3 + .03 + h / 2, .02, g); if ((s % 17) === 0) { b.rotation.z = .35; b.position.x += .04; } x += w + .006; } } }
  /* stacked boxes, crates and sheet-covered furniture (ghostly lumps) */
  const card = cvTex(256, 256, (x, W, H) => { x.fillStyle = "#b8925a"; x.fillRect(0, 0, W, H); x.fillStyle = "rgba(230,210,160,.8)"; x.fillRect(W / 2 - 18, 0, 36, H); x.strokeStyle = "rgba(90,60,30,.5)"; x.strokeRect(4, 4, W - 8, H - 8); for (let i = 0; i < 800; i++){ x.fillStyle = `rgba(80,50,20,${Math.random() * .1})`; x.fillRect(Math.random() * W, Math.random() * H, 2, 2); } });
  const cardM = new THREE.MeshStandardMaterial({ map:card, roughness:.95 }), crateM = new THREE.MeshStandardMaterial({ map:plank(0, 0, "#a06a3a", 4), roughness:.9 });
  for (const [x, y, z, w, h, d, r, m] of [[-4.4, 0, -4.6, .8, .6, .7, .2, cardM], [-4.3, .6, -4.5, .7, .5, .6, -.1, cardM], [-3.4, 0, -5.2, .9, .7, .7, .1, crateM], [4.4, 0, 4.4, .9, .6, .8, -.3, cardM], [4.2, .6, 4.5, .6, .5, .6, .2, cardM], [-4.6, 0, 1.2, .7, .55, .6, .4, crateM], [2.8, 0, -5.3, .8, .5, .6, 0, cardM]])
    put(new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z, A).rotation.y = r;
  const sheetM = new THREE.MeshStandardMaterial({ color:C("#bfb29a"), roughness:1 });
  const lump = (x, z, sx, sy, sz, ry) => { const g = new THREE.SphereGeometry(1, 20, 14); const p = g.attributes.position; for (let i = 0; i < p.count; i++){ let yy = p.getY(i); const xx = p.getX(i), zz = p.getZ(i); if (yy < 0) yy = -1 + (yy + 1) * .08; const top = yy > .55 ? .55 + (yy - .55) * .35 : yy; const flare = yy < -.5 ? 1.12 : 1; p.setXYZ(i, xx * (1 + Math.sin(yy * 9 + xx * 3) * .05) * flare, top, zz * (1 + Math.cos(yy * 7 + zz * 4) * .05) * flare); } g.computeVertexNormals();
    const m = put(g, sheetM, x, sy * .92, z, A); m.scale.set(sx, sy, sz); m.rotation.y = ry; return m; };
  lump(3.0, 4.4, .85, .62, .7, .3); lump(-4.0, -2.4, .7, .5, 1.0, -.2); lump(4.0, -4.6, .8, .7, .6, .5);
  /* an old bicycle leaning on the left knee wall */
  { const g = new THREE.Group(); g.position.set(-4.75, 0, -1.0); g.rotation.set(0, Math.PI / 2, -.12); A.add(g); const fm = mat("#8a2e2a", { metalness:.4, roughness:.5 }), tm = mat("#1a1a1a");
    for (const x of [-.55, .55]){ put(new THREE.TorusGeometry(.32, .03, 6, 24), tm, x, .34, 0, g); put(new THREE.TorusGeometry(.2, .006, 4, 16), mat("#999", { metalness:.8 }), x, .34, 0, g); }
    const bar = (ax, ay, bx, by) => { const l = Math.hypot(bx - ax, by - ay); const c = put(new THREE.CylinderGeometry(.022, .022, l, 6), fm, (ax + bx) / 2, (ay + by) / 2, 0, g); c.rotation.z = Math.atan2(bx - ax, by - ay) * -1; };
    bar(-.55, .34, -.05, .34); bar(-.05, .34, .3, .78); bar(-.55, .34, -.15, .78); bar(-.15, .78, .3, .78); bar(.55, .34, .3, .78); bar(.3, .78, .25, .95); put(new THREE.BoxGeometry(.22, .05, .1), tm, -.18, .84, 0, g); put(new THREE.CylinderGeometry(.015, .015, .4, 6), tm, .25, .95, 0, g).rotation.x = Math.PI / 2; }
  /* a rocking horse */
  { const g = new THREE.Group(); g.position.set(3.6, 0, -.6); g.rotation.y = -2.2; A.add(g); const hm = mat("#c9a27a"), dm = mat("#8a3a2a"), rm = mat("#5a3520");
    const rk = put(new THREE.TorusGeometry(1.1, .035, 6, 30, 1.2), rm, 0, 1.18, .18, g); rk.rotation.z = -Math.PI / 2 - .6; const rk2 = rk.clone(); rk2.position.z = -.18; g.add(rk2);
    put(new THREE.CylinderGeometry(.17, .17, .7, 10), hm, 0, .55, 0, g).rotation.z = Math.PI / 2;
    put(new THREE.CylinderGeometry(.08, .1, .35, 8), hm, .32, .78, 0, g).rotation.z = -.5; put(new THREE.BoxGeometry(.32, .16, .14), hm, .48, .92, 0, g); put(new THREE.BoxGeometry(.25, .04, .16), dm, -.02, .72, 0, g);
    for (const [x, z] of [[.22, .1], [.22, -.1], [-.22, .1], [-.22, -.1]]) put(new THREE.CylinderGeometry(.035, .03, .4, 6), hm, x, .25, z, g); put(new THREE.BoxGeometry(.05, .22, .06), mat("#3a2414"), .3, .92, 0, g); }
  /* picture frames leaning, a standing mirror, a little desk with a globe */
  for (const [x, z, w, h, r] of [[-4.2, -3.6, .6, .8, 1.3], [-4.25, -3.2, .5, .6, 1.4]]){ const f = new THREE.Group(); f.position.set(x, h / 2, z); f.rotation.set(0, r, -.12); A.add(f); put(new THREE.BoxGeometry(w, h, .05), mat("#c9a14a", { metalness:.3 }), 0, 0, 0, f); put(new THREE.PlaneGeometry(w * .8, h * .8), mat("#4a6a7a"), 0, 0, .03, f, false); }
  { const t = iprop("hi/Table_RoundSmall", .7, -2.9, -4.6, 0, A); const ch = iprop("hi/Chair_2", .9, -2.2, -4.2, .8, A);
    const g = new THREE.Group(); g.position.set(-2.9, .72, -4.6); A.add(g); const cv = document.createElement("canvas"); cv.width = 256; cv.height = 128; const x = cv.getContext("2d"); x.fillStyle = "#4f7f93"; x.fillRect(0, 0, 256, 128); x.fillStyle = "#c9b27a"; for (let i = 0; i < 14; i++){ x.beginPath(); x.ellipse(Math.random() * 256, 20 + Math.random() * 88, 10 + Math.random() * 24, 6 + Math.random() * 14, Math.random() * 3, 0, 7); x.fill(); }
    put(new THREE.CylinderGeometry(.09, .12, .06, 12), brass(), 0, .03, 0, g); put(new THREE.CylinderGeometry(.015, .015, .2, 6), brass(), 0, .12, 0, g); const sph = put(new THREE.SphereGeometry(.17, 24, 16), new THREE.MeshStandardMaterial({ map:new THREE.CanvasTexture(cv), roughness:.6 }), 0, .36, 0, g); sph.rotation.z = .4; IS.globe = sph; }
  /* more clutter: suitcases, book piles, a dress form, a birdcage, a ladder, rolled carpet, toys, lamps */
  { const leather = c => new THREE.MeshStandardMaterial({ color:C(c), roughness:.7 }), strapM = mat("#3a2414"), brassM = brass();
    const suitcase = (x, y, z, w, h, d, ry, c) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; A.add(g); put(new THREE.BoxGeometry(w, h, d), leather(c), 0, h / 2, 0, g); for (const sx of [-.3, .3]) put(new THREE.BoxGeometry(.05, h + .01, d + .01), strapM, sx * w, h / 2, 0, g);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(new THREE.BoxGeometry(.06, .06, .06), brassM, sx * (w / 2 - .02), h - .02, sz * (d / 2 - .02), g); put(new THREE.TorusGeometry(.06, .015, 6, 12, Math.PI), strapM, 0, h + .01, 0, g); return g; };
    suitcase(-4.5, 0, 3.0, .7, .22, .45, .2, "#7a3a24"); suitcase(-4.45, .22, 3.0, .6, .2, .4, -.1, "#3e5a4a"); suitcase(-4.5, .42, 3.05, .52, .18, .36, .25, "#8a6a3a");
    suitcase(3.9, 0, 5.2, .8, .25, .5, -.4, "#5a3020"); suitcase(1.6, 0, -5.4, .7, .24, .46, .1, "#6a4a2a"); suitcase(1.62, .24, -5.4, .55, .2, .4, -.2, "#2e4a5a");
    const cols = ["#8a2e2a", "#2e4a6a", "#3e6a3a", "#c9a14a", "#6a3a6a", "#a85a2a", "#d6c6a0"]; let s = 11;
    const pile = (x, z, n) => { let y = 0; for (let i = 0; i < n; i++){ s = (s * 16807) % 2147483647; const w = .32 + (s % 7) * .03, h = .05 + (s % 5) * .012; const b = put(new THREE.BoxGeometry(w, h, w * .72), mat(cols[s % cols.length]), x + ((s % 9) - 4) * .01, y + h / 2, z, A); b.rotation.y = ((s % 13) - 6) * .08; y += h; } };
    pile(3.3, -2.0, 7); pile(3.6, -1.6, 4); pile(-3.6, 4.6, 6); pile(1.2, 4.9, 5); pile(-1.8, -5.3, 8); pile(4.6, 1.8, 3);
    { const g = new THREE.Group(); g.position.set(-4.2, 0, -.2); g.rotation.y = .9; A.add(g); const cm = mat("#cdb9a0", { flatShading:false }); put(new THREE.CylinderGeometry(.03, .03, .9, 6), mat("#3a2414"), 0, .45, 0, g); put(new THREE.CylinderGeometry(.18, .24, .08, 10), mat("#3a2414"), 0, .04, 0, g);
      const t = put(new THREE.SphereGeometry(.26, 14, 12), cm, 0, 1.15, 0, g); t.scale.set(1, 1.5, .75); put(new THREE.CylinderGeometry(.2, .3, .5, 14), mat("#7a2e3a"), 0, .78, 0, g); put(new THREE.CylinderGeometry(.06, .08, .1, 8), cm, 0, 1.58, 0, g); }
    { const g = new THREE.Group(); g.position.set(3.2, 1.55, 3.6); A.add(g); const wm = mat("#c9a14a", { metalness:.6, roughness:.4 }); put(new THREE.CylinderGeometry(.22, .22, .02, 16), wm, 0, 0, 0, g); for (let i = 0; i < 14; i++){ const a = i / 14 * Math.PI * 2; put(new THREE.CylinderGeometry(.006, .006, .45, 4), wm, Math.cos(a) * .21, .22, Math.sin(a) * .21, g, false); }
      const dome = put(new THREE.SphereGeometry(.22, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color:C("#c9a14a"), metalness:.6, roughness:.4, wireframe:true }), 0, .44, 0, g); put(new THREE.CylinderGeometry(.004, .004, RH - 2, 4), mat("#222"), 0, (RH - 1.55) / 2 + .44, 0, g, false); }
    { const g = new THREE.Group(); g.position.set(4.8, 0, -.4); g.rotation.set(0, -Math.PI / 2, .38); A.add(g); const lm = mat("#8a6a48"); for (const x of [-.25, .25]) put(new THREE.BoxGeometry(.05, 2.0, .05), lm, x, 1.0, 0, g); for (let i = 1; i < 7; i++) put(new THREE.BoxGeometry(.5, .04, .04), lm, 0, i * .28, 0, g); }
    { const r = put(new THREE.CylinderGeometry(.14, .14, 1.6, 12), mat("#7a2e2a"), -2.0, .14, -5.4, A); r.rotation.z = Math.PI / 2; r.rotation.y = .2; const r2 = put(new THREE.CylinderGeometry(.11, .11, 1.3, 12), mat("#2e5a5a"), -2.1, .39, -5.35, A); r2.rotation.z = Math.PI / 2; r2.rotation.y = .15; }
    { const ball = put(new THREE.SphereGeometry(.12, 14, 10), mat("#d64a3a", { flatShading:false }), 2.6, .12, 4.1, A); const b2 = put(new THREE.SphereGeometry(.1, 12, 8), mat("#f2c14e", { flatShading:false }), -3.2, .1, 2.0, A);
      const bear = iprop("fu/bear", .45, 4.2, 3.9, -2.4, A); const rad = iprop("fu/radio", .3, 4.6, .9, -1.6, A); if (rad) rad.position.y += .9; iprop("fu/lampRoundFloor", 1.3, -4.5, -4.2, 0, A); iprop("fu/coatRackStanding", 1.5, -4.3, 1.9, .4, A);
      iprop("fu/cardboardBoxOpen", .5, 2.4, 5.1, .3, A); iprop("fu/cardboardBoxClosed", .55, -1.1, 5.3, -.2, A); iprop("fu/cardboardBoxClosed", .45, -1.05, 5.25, .5, A, ).position.y += .55; iprop("pk/barrel", .8, 4.7, 5.3, 0, A); iprop("pk/crate", .6, 3.0, -5.4, .4, A); iprop("pk/crate", .5, 3.05, -5.35, -.2, A).position.y += .6; }
    { const hat = put(new THREE.CylinderGeometry(.16, .16, .14, 14), mat("#3a2a20"), -4.3, 1.58, 1.9, A); put(new THREE.CylinderGeometry(.26, .26, .02, 16), mat("#3a2a20"), -4.3, 1.52, 1.9, A); }
    { const m = new THREE.Group(); m.position.set(-4.65, 0, -3.0); m.rotation.y = 1.4; A.add(m); put(new THREE.BoxGeometry(.7, 1.4, .06), mat("#6a4026"), 0, .7, 0, m); put(new THREE.PlaneGeometry(.58, 1.25), new THREE.MeshStandardMaterial({ color:C("#b9c8cc"), metalness:.9, roughness:.15 }), 0, .72, .035, m, false); }
    for (let i = 0; i < 26; i++){ const x = (i % 2 ? 1 : -1) * (3.4 + Math.random() * 1.6), z = -5.5 + Math.random() * 11; if (Math.abs(z - 3.4) < 1 && x < 0) continue; put(new THREE.BoxGeometry(.25 + Math.random() * .3, .02, .3 + Math.random() * .3), mat(Math.random() < .5 ? "#e8dcc0" : "#cbb894"), x, .012, z, A, false).rotation.y = Math.random() * 3; }
  }
  iprop("hi/Houseplant_3", .9, -4.6, 4.8, 0, A); iprop("hi/Drawer_4", .9, 4.75, .9, -Math.PI / 2, A); iprop("hi/Light_Floor2", 1.4, 4.6, 3.3, 0, A);
  /* cobwebs in the corners */
  { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.strokeStyle = "rgba(240,240,240,.5)"; x.lineWidth = 1.4; for (let k = 0; k < 9; k++){ const a = k / 8 * Math.PI / 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 256, Math.sin(a) * 256); x.stroke(); }
    for (let r = 30; r < 256; r += 30){ x.beginPath(); for (let k = 0; k <= 8; k++){ const a = k / 8 * Math.PI / 2, rr = r * (1 + (k % 2) * .06); k ? x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : x.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.stroke(); }
    const tx = new THREE.CanvasTexture(cv); for (const [px, py, pz, ry, rz] of [[-1.2, 3.0, -5.9, 0, 0], [1.4, 3.0, -5.9, 0, Math.PI / 2], [-4.9, .95, -5.9, 0, -.4], [4.9, .95, 5.9, Math.PI, .4]]){ const m = put(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map:tx, transparent:true, depthWrite:false, side:THREE.DoubleSide }), px, py, pz, A, false); m.rotation.set(0, ry, rz); } }
  /* a dusty film over the floor and the furniture tops */
  { const dt = cvTex(1024, 1024, (x, W, H) => { for (let i = 0; i < 260; i++){ const r = 30 + Math.random() * 140, cx = Math.random() * W, cy = Math.random() * H; const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(215,195,165,${.07 + Math.random() * .1})`); g.addColorStop(1, "rgba(215,195,165,0)"); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); }
      for (let i = 0; i < 9000; i++){ x.fillStyle = `rgba(235,220,190,${Math.random() * .25})`; x.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5); } });
    const fl = put(new THREE.PlaneGeometry(AW * 2, AD * 2), new THREE.MeshStandardMaterial({ map:dt, transparent:true, depthWrite:false, roughness:1, polygonOffset:true, polygonOffsetFactor:-1 }), 0, .004, 0, A, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; }
  IS.atticFog = new THREE.FogExp2(0x5a4028, .11);

  /* the chest with its lid ajar */
  { const g = new THREE.Group(); g.position.set(.5, 0, -2.6); g.rotation.y = -.15; A.add(g); IS.chest = g; const W = .95, D = .6, H = .5;
    const wt = cvTex(512, 256, (x, w, h) => { for (let i = 0; i < 4; i++){ x.fillStyle = shade("#6b3a1c", -10 + i * 6); x.fillRect(0, i * h / 4, w, h / 4); x.fillStyle = "rgba(20,8,2,.7)"; x.fillRect(0, i * h / 4, w, 3); for (let k = 0; k < 40; k++){ x.strokeStyle = `rgba(${k % 2 ? "30,12,4" : "190,130,80"},${.05 + Math.random() * .08})`; x.beginPath(); const yy = i * h / 4 + Math.random() * h / 4; x.moveTo(0, yy); x.bezierCurveTo(w / 3, yy + 4, w * .6, yy - 4, w, yy); x.stroke(); } } });
    const woodM = new THREE.MeshStandardMaterial({ map:wt, roughness:.8 }), ironM = new THREE.MeshStandardMaterial({ color:C("#3a3430"), metalness:.7, roughness:.45 }), goldM = new THREE.MeshStandardMaterial({ color:C("#d9a84a"), metalness:.85, roughness:.3 });
    put(new THREE.BoxGeometry(W, H, D), woodM, 0, H / 2, 0, g); for (const x of [-W / 2 + .1, W / 2 - .1]){ put(new THREE.BoxGeometry(.07, H + .02, D + .02), ironM, x, H / 2, 0, g); }
    put(new THREE.BoxGeometry(W + .02, .06, D + .02), ironM, 0, .04, 0, g); put(new THREE.BoxGeometry(W + .02, .05, D + .02), ironM, 0, H - .02, 0, g);
    for (const x of [-W / 2 + .1, W / 2 - .1]) for (const y of [.12, .26, .4]) put(new THREE.SphereGeometry(.018, 6, 5), goldM, x, y, D / 2 + .015, g);
    const lid = new THREE.Group(); lid.position.set(0, H, -D / 2); g.add(lid); IS.lid = lid;
    const lg = new THREE.CylinderGeometry(D / 2, D / 2, W, 20, 1, false, 0, Math.PI); lg.rotateZ(Math.PI / 2); lg.rotateX(Math.PI / 2); const lidM = woodM.clone(); lidM.side = THREE.DoubleSide; const lm = put(lg, lidM, 0, 0, D / 2, lid); lm.scale.set(1, .55, 1);
    for (const sx of [-1, 1]){ const cg = new THREE.CircleGeometry(D / 2, 20, 0, Math.PI); const cap = put(cg, new THREE.MeshStandardMaterial({ map:wt, roughness:.8, side:THREE.DoubleSide }), sx * W / 2, 0, D / 2, lid); cap.rotation.y = Math.PI / 2; cap.scale.set(1, .55, 1); }
    put(new THREE.BoxGeometry(W, .03, D), new THREE.MeshStandardMaterial({ color:C("#3a1c0c"), roughness:.9 }), 0, .012, D / 2, lid);
    for (const x of [-W / 2 + .1, W / 2 - .1]){ const bg = new THREE.CylinderGeometry(D / 2 + .012, D / 2 + .012, .07, 20, 1, true, 0, Math.PI); bg.rotateZ(Math.PI / 2); bg.rotateX(Math.PI / 2); const b = put(bg, ironM, x, 0, D / 2, lid); b.scale.set(1, .56, 1); b.material.side = THREE.DoubleSide; }
    put(new THREE.BoxGeometry(.13, .16, .04), goldM, 0, -.04, D + .005, lid); put(new THREE.TorusGeometry(.035, .01, 6, 14), goldM, 0, -.12, D + .02, lid);
    const inner = put(new THREE.PlaneGeometry(W - .06, D - .06), new THREE.MeshBasicMaterial({ color:0x2a1408 }), 0, H - .01, 0, g, false); inner.rotation.x = -Math.PI / 2;
    lid.rotation.x = -.12;
    const gt = cvTex(128, 128, (x, w, h) => { const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,225,140,1)"); gr.addColorStop(.35, "rgba(255,190,80,.5)"); gr.addColorStop(1, "rgba(255,160,40,0)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map:gt, transparent:true, opacity:0, blending:THREE.AdditiveBlending, depthWrite:false, toneMapped:false })); halo.position.set(0, H + .12, 0); halo.scale.set(1.4, 1, 1); g.add(halo); IS.chestHalo = halo;
    const n = 60, sp = new Float32Array(n * 3); for (let i = 0; i < n; i++){ sp[i * 3] = (Math.random() - .5) * W * .8; sp[i * 3 + 1] = H + Math.random() * .8; sp[i * 3 + 2] = (Math.random() - .5) * D * .6; }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(sp, 3)); const spk = new THREE.Points(sg, new THREE.PointsMaterial({ color:0xffd98a, size:.035, map:gt, transparent:true, opacity:0, depthWrite:false, blending:THREE.AdditiveBlending, toneMapped:false })); g.add(spk); IS.chestSparks = spk; }
  /* Algo on his perch */
  { const st = new THREE.Group(); st.position.set(2.1, 0, -2.9); A.add(st); const wm = new THREE.MeshStandardMaterial({ color:C("#5b3b25"), roughness:.8 });
    put(new THREE.CylinderGeometry(.35, .42, .12, 16), wm, 0, .06, 0, st); put(new THREE.CylinderGeometry(.05, .06, 1.45, 10), wm, 0, .78, 0, st); const pr = put(new THREE.CylinderGeometry(.04, .04, .6, 8), wm, 0, 1.5, 0, st); pr.rotation.z = Math.PI / 2;
    const al = makeAlgo(); al.scale.setScalar(.28); al.position.set(0, 1.5, 0); al.rotation.y = -.7; st.add(al); IS.algo = al; IS.perch = st;
    al.traverse(c => { if (c.isMesh && c.material.emissive && c.material.emissiveIntensity > 1){ c.material = c.material.clone(); c.material.emissiveIntensity = 0; c.material.color.set("#5b6a70"); IS.algoEyes.push(c); } }); }
  /* the girl */
  IS.heroA = {}; for (const [k, n] of Object.entries(HEROES).map(([id, H]) => [id, H.n])){ const g = ichar(n, 1.25); if (g){ withMixer(g, n); g.position.set(-4, -1.6, 4); g.rotation.y = Math.PI; g.visible = false; A.add(g); IS.heroA[k] = g; anim(g, "idle"); } }
  IS.girl = IS.heroA.kiz1;
  /* Harezmi's notebook: worn leather, gilded title, thick page block, pages that curl when turned */
  { const g = new THREE.Group(); g.position.set(.2, 0, -1.75); A.add(g); IS.book = g; g.visible = false; const bw = .42, bh = .58, ct = .025, pt = .045; IS.bookDim = { bw, bh, pt };
    const lea = cvTex(512, 700, (x, W, H) => { x.fillStyle = "#5a2a16"; x.fillRect(0, 0, W, H); for (let i = 0; i < 5000; i++){ x.fillStyle = `rgba(${Math.random() < .5 ? "20,8,2" : "140,80,50"},${Math.random() * .12})`; x.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
      const v = x.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 420); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(20,8,2,.55)"); x.fillStyle = v; x.fillRect(0, 0, W, H);
      x.strokeStyle = "#c9a14a"; x.lineWidth = 6; x.strokeRect(34, 34, W - 68, H - 68); x.lineWidth = 2; x.strokeRect(50, 50, W - 100, H - 100);
      x.fillStyle = "#d9b45a"; x.font = "italic 700 92px Caveat, cursive"; x.textAlign = "center"; x.fillText("Harezmi", W / 2, 230);
      x.save(); x.translate(W / 2, 420); x.strokeStyle = "#c9a14a"; x.lineWidth = 4; x.beginPath(); x.arc(0, 0, 90, 0, 7); x.stroke(); for (let k = 0; k < 8; k++){ x.rotate(Math.PI / 4); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, k % 2 ? -60 : -110); x.stroke(); } x.restore();
      for (const [cx, cy] of [[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]]){ x.fillStyle = "#b8903c"; x.beginPath(); x.arc(cx, cy, 22, 0, 7); x.fill(); } });
    const edge = cvTex(256, 32, (x, W, H) => { x.fillStyle = "#e6d6b0"; x.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++){ x.fillStyle = `rgba(120,90,50,${.25 + Math.random() * .25})`; x.fillRect(0, i * H / 18, W, 1); } });
    const leaM = new THREE.MeshStandardMaterial({ map:lea, roughness:.55 }), leaPlain = new THREE.MeshStandardMaterial({ color:C("#4a2212"), roughness:.6 }), edgeM = new THREE.MeshStandardMaterial({ map:edge, roughness:.9 }), paperM = new THREE.MeshStandardMaterial({ color:C("#efe2c0"), roughness:.95 });
    /* right half: back cover + page block + right page */
    put(new THREE.BoxGeometry(bw + .02, ct, bh + .03), leaPlain, bw / 2, ct / 2, 0, g); put(new THREE.BoxGeometry(bw - .01, pt, bh - .01), [edgeM, edgeM, paperM, paperM, edgeM, edgeM], bw / 2 - .005, ct + pt / 2, 0, g);
    const rp = put(new THREE.PlaneGeometry(bw - .02, bh - .02), new THREE.MeshStandardMaterial({ map:ibRT, roughness:.95 }), bw / 2, ct + pt + .002, 0, g, false); rp.rotation.x = -Math.PI / 2;
    put(new THREE.BoxGeometry(.05, ct + pt + .01, bh + .03), leaPlain, 0, (ct + pt) / 2, 0, g);
    /* left half on a hinge: front cover (leather face underneath when closed) + its page block */
    const hinge = new THREE.Group(); hinge.position.y = ct + pt; g.add(hinge); IS.bookHinge = hinge;
    put(new THREE.BoxGeometry(bw + .02, ct, bh + .03), [leaPlain, leaPlain, leaPlain, leaM, leaPlain, leaPlain], -bw / 2, -(pt * .5 + ct / 2), 0, hinge);
    put(new THREE.BoxGeometry(bw - .01, pt * .5, bh - .01), [edgeM, edgeM, paperM, paperM, edgeM, edgeM], -bw / 2 + .005, -pt * .25 + .002, 0, hinge);
    const lp = put(new THREE.PlaneGeometry(bw - .02, bh - .02), new THREE.MeshStandardMaterial({ map:ibLT, roughness:.95 }), -bw / 2, .004, 0, hinge, false); lp.rotation.x = -Math.PI / 2;
    hinge.rotation.z = -Math.PI + .03;
    /* a page that curls as it turns */
    const pg = new THREE.PlaneGeometry(bw - .02, bh - .02, 20, 1); pg.translate((bw - .02) / 2, 0, 0); pg.rotateX(-Math.PI / 2); pg.userData.base = pg.attributes.position.array.slice();
    const pf = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ map:ibRT, roughness:.95, side:THREE.FrontSide })), pb = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color:C("#ecdcb8"), roughness:.95, side:THREE.BackSide }));
    const pgG = new THREE.Group(); pgG.position.y = ct + pt + .004; pgG.add(pf, pb); pgG.visible = false; g.add(pgG); IS.pageG = pgG; IS.pageGeo = pg;
    drawIBook(); }
  IS.curlPage = curlPage;
function curlPage(t){ const g = IS.pageGeo, b = g.userData.base, p = g.attributes.position, W = IS.bookDim.bw - .02; const th = Math.PI * t, curl = Math.sin(Math.PI * t) * 1.1;
  for (let i = 0; i < p.count; i++){ const x = b[i * 3], f = x / W; const a = th + curl * f * f * (t < .5 ? 1 : -1) * .6; let r = x, px = 0, py = 0; const n = 8; for (let k = 0; k < n; k++){ const ak = th + (a - th) * (k + .5) / n; px += Math.cos(ak) * r / n; py += Math.sin(ak) * r / n; } p.setX(i, px); p.setY(i, py + .002); }
  p.needsUpdate = true; g.computeVertexNormals(); }

  /* ---------------- set B: the pier at sunset (far away in the same scene) ---------------- */
  const B = new THREE.Group(); B.position.set(400, 0, 0); iScene.add(B); IS.setB = B;
  IS.sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({ side:THREE.BackSide, depthWrite:false,
    vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader:`varying vec3 vP; void main(){ float h = clamp(vP.y, -.1, 1.); vec3 hor = vec3(1.,.62,.34), mid = vec3(.85,.45,.48), top = vec3(.22,.20,.42); vec3 c = h < .15 ? mix(hor, mid, h / .15) : mix(mid, top, (h - .15) / .85);
      vec3 sd = normalize(vec3(.2,.06,-1.)); float s = pow(max(dot(vP, sd), 0.), 400.) * 3. + pow(max(dot(vP, sd), 0.), 10.) * .5; c += vec3(1.,.8,.5) * s; gl_FragColor = vec4(c, 1.); }` })); B.add(IS.sky);
  IS.seaB = new THREE.Mesh(new THREE.PlaneGeometry(260, 260, 130, 130), new THREE.ShaderMaterial({ uniforms:{ t:waterU.t }, extensions:{ derivatives:true },
    vertexShader:`uniform float t; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); w.y += sin(w.x * .35 + t * 1.2) * .18 + sin(w.z * .42 - t) * .16 + sin((w.x + w.z) * .2 + t * .8) * .14; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader:`uniform float t; varying vec3 vW; void main(){ vec3 N = normalize(cross(dFdx(vW), dFdy(vW))); if (N.y < 0.) N = -N; vec3 V = normalize(cameraPosition - vW); vec3 sd = normalize(vec3(.2,.12,-1.));
      float dif = max(dot(N, normalize(vec3(.15,.5,-1.))), 0.); float fres = pow(1. - max(dot(N, V), 0.), 3.); vec3 deep = vec3(.16,.22,.42), warm = vec3(.98,.55,.38);
      vec3 c = mix(deep, vec3(.36,.40,.62), dif * .8); c = mix(c, warm, fres * .7); float sp = pow(max(dot(reflect(-sd, N), V), 0.), 40.); c += vec3(1.,.78,.45) * sp * 1.1;
      float d = length(vW.xz - cameraPosition.xz); c = mix(c, vec3(.95,.62,.45), smoothstep(60., 125., d)); gl_FragColor = vec4(c, 1.); }` }));
  { const far = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), new THREE.MeshBasicMaterial({ color:C("#e89a78") })); far.rotation.x = -Math.PI / 2; far.position.y = -.6; B.add(far); }
  IS.seaB.rotation.x = -Math.PI / 2; B.add(IS.seaB);
  const hb = new THREE.HemisphereLight(0xffc09a, 0x2a2040, .7); hb.position.set(400, 10, 0); iScene.add(hb); IS.hemiB = hb;
  const fl = new THREE.PointLight(0xffc49a, 1.1, 14, 1.4); fl.position.set(399.4, 3.4, -5.2); iScene.add(fl); const sb = new THREE.DirectionalLight(0xffa070, 1.2); sb.position.set(420, 8, -60); sb.target.position.set(400, 0, 0); iScene.add(sb); iScene.add(sb.target);
  for (let k = 0; k < 4; k++) iprop("pk/structure-platform-dock", 1.6, 0, 4 - k * 3.2, 0, B);
  for (const z of [3.5, -5.5]){ const l = iprop("ft/lantern", 1.9, 1.3, z, 0, B); if (l) l.position.y += 1.2; const pl = new THREE.PointLight(0xffb060, 1.4, 9, 1.6); pl.position.set(1.3, 3.2, z); B.add(pl); }
  /* pier life: barrels, crates, coiled rope, a little fishing boat, gulls */
  { const P = (n, h, x, z, ry, y = 0) => { const o = iprop(n, h, x, z, ry, B); if (o) o.position.y += y; return o; };
    P("pk/barrel", 1.0, -1.3, 2.4, .3, .55); P("pk/barrel", 1.0, -1.25, 1.4, -.5, .55); P("pk/crate", .9, 1.2, -1.6, .4, .55); P("pk/crate", .7, 1.25, -2.5, -.2, .55);
    const fb = model("wc/boat-row-small", { len:3.4 }); if (fb){ fb.position.set(-3.2, -.2, -1.5); fb.rotation.y = .3; B.add(fb); IS.rowB = fb; }
    IS.gulls = []; for (let i = 0; i < 4; i++){ const g = new THREE.Group(), wm = new THREE.MeshBasicMaterial({ color:0x3a2c3a, side:THREE.DoubleSide });
      for (const sd of [-1, 1]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(.9, .18), wm); w.geometry.translate(sd * .45, 0, 0); g.add(w); g.userData[sd] = w; }
      g.userData.ph = i * 1.7; g.userData.r = 9 + i * 4; g.userData.h = 7 + i * 1.3; B.add(g); IS.gulls.push(g); } }
  /* far lighthouse with a turning beam */
  { const g = new THREE.Group(); g.position.set(30, 4.6, -66); g.scale.setScalar(.85); B.add(g); IS.lhG = g; put(new THREE.ConeGeometry(6, 3, 8), new THREE.MeshStandardMaterial({ color:C("#3a3040") }), 0, .5, 0, g);
    for (let i = 0; i < 4; i++) put(new THREE.CylinderGeometry(1.1 - i * .1, 1.2 - i * .1, 2.2, 12), new THREE.MeshStandardMaterial({ color:C(i % 2 ? "#e8dccb" : "#b5422e") }), 0, 3 + i * 2.2, 0, g);
    put(new THREE.SphereGeometry(.7, 12, 10), new THREE.MeshBasicMaterial({ color:0xfff0b0 }), 0, 12.2, 0, g, false);
    const bm = new THREE.Mesh(new THREE.ConeGeometry(4, 90, 20, 1, true), new THREE.MeshBasicMaterial({ color:0xfff0c0, transparent:true, opacity:.08, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending })); bm.geometry.translate(0, -45, 0); bm.rotation.x = Math.PI / 2;
    const bgp = new THREE.Group(); bgp.position.set(0, 12.2, 0); bgp.add(bm); g.add(bgp); IS.lhBeam = bgp; }
  /* the post boat on the horizon */
  { const s = model("pk/ship-medium", { len:9 }); if (s){ const g = new THREE.Group(); s.rotation.y = Math.PI; s.position.y = -.5; g.add(s); const lamp = new THREE.PointLight(0xffc070, 2.5, 20, 1.5); lamp.position.set(0, 4, 0); g.add(lamp);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ color:0xffd28a, transparent:true, opacity:.9, blending:THREE.AdditiveBlending, depthWrite:false })); glow.scale.set(1.2, 1.2, 1); glow.position.set(0, 4.5, -3); g.add(glow);
    g.position.set(25, 0, -140); g.rotation.y = -.6; B.add(g); IS.ship = g; } }
  /* the girl on the pier, Algo on her shoulder */
  IS.heroB = {}; for (const [k, n] of Object.entries(HEROES).map(([id, H]) => [id, H.n])){ const g = ichar(n, 1.25); if (g){ withMixer(g, n); g.position.set(0, 1.6, -1.8); g.rotation.y = Math.PI - .25; g.visible = false; B.add(g); IS.heroB[k] = g; anim(g, "idle");
    const s0 = g.scale.x; const al = makeAlgo(); al.scale.setScalar(.26 / s0); al.position.set(0, 1.23 / s0, .02 / s0); al.rotation.y = -.25; g.add(al); g.userData.algo = al; } }
}
/* ---------------- heroes ---------------- */
const HEROES = {
  kiz1:{ g:"kiz", n:"qc/Casual_Female" }, kiz2:{ g:"kiz", n:"qc/Casual3_Female" },
  erkek1:{ g:"erkek", n:"qc/Casual_Male" }, erkek2:{ g:"erkek", n:"qc/Casual3_Male" }
};
const HERO_IDS = Object.keys(HEROES);
const NAMES = { kiz:["Elif", "Zeynep", "Defne", "Ada", "Ece", "Nehir", "Duru", "Mira", "Asya", "Lina", "Su", "Ela"], erkek:["Kerem", "Emir", "Aras", "Mert", "Kaan", "Efe", "Can", "Arda", "Deniz", "Yiğit", "Ali", "Ege"] };

const PLAYER = (() => { let p; try { p = JSON.parse(localStorage.getItem("hs_player") || "null"); } catch(e){} p = p || { g:"kiz", name:"" }; if (!p.h || !HEROES[p.h]) p.h = p.g === "erkek" ? "erkek1" : "kiz1"; p.g = HEROES[p.h].g; return p; })(); window.PLAYER = PLAYER;
function setHero(id){ if (!HEROES[id]) id = id === "erkek" ? "erkek1" : "kiz1"; PLAYER.h = id; PLAYER.g = HEROES[id].g;
  for (const k of HERO_IDS){ if (IS.heroA && IS.heroA[k]) IS.heroA[k].visible = k === id; if (IS.heroB && IS.heroB[k]) IS.heroB[k].visible = k === id; if (IS.heroE && IS.heroE[k]) IS.heroE[k].visible = k === id; }
  if (IS.heroA){ IS.girl = IS.heroA[id]; IS.girlB = IS.heroB[id]; IS.algoB = IS.girlB ? IS.girlB.userData.algo : null; } AVATAR.ben = AVATAR.narr = AVATAR["hero_" + id]; }
/* ---------------- set C: the guild hall interior (narration vistas) ---------------- */
const HX = -400;
function cvTex(w, h, draw){ const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; }
function buildHall(){
  const G = new THREE.Group(); G.position.set(HX, 0, 0); G.visible = false; iScene.add(G); IS.hall = G;
  const brass = new THREE.MeshStandardMaterial({ color:C("#d6a640"), metalness:.85, roughness:.3 }), darkW = mat("#5a3520", { flatShading:false }), midW = mat("#8a5530", { flatShading:false });
  /* floor, walls, wainscot, beams */
  const ft = woodTex(); ft.repeat.set(4, 3); put(new THREE.BoxGeometry(12, .2, 9), new THREE.MeshStandardMaterial({ map:ft, color:C("#e0aa70"), roughness:.8 }), 0, -.1, 0, G);
  const plaster = mat("#dcc29a", { flatShading:false, roughness:.95 });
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
  const view = cvTex(1024, 512, (x, w, h) => { let g = x.createLinearGradient(0, 0, 0, h * .62); g.addColorStop(0, "#5fb4e6"); g.addColorStop(1, "#cfe9f3"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++){ x.fillStyle = "rgba(255,255,255,.75)"; const cx = Math.random() * w, cy = 40 + Math.random() * 140; for (let k = 0; k < 5; k++){ x.beginPath(); x.ellipse(cx + k * 22, cy + Math.sin(k) * 6, 34, 16, 0, 0, 7); x.fill(); } }
    g = x.createLinearGradient(0, h * .62, 0, h); g.addColorStop(0, "#3fb6c8"); g.addColorStop(1, "#1f7f9c"); x.fillStyle = g; x.fillRect(0, h * .62, w, h * .38);
    x.fillStyle = "#4e8a5a"; x.beginPath(); x.moveTo(90, h * .63); x.quadraticCurveTo(220, h * .5, 360, h * .63); x.fill(); x.fillStyle = "#6fa86a"; x.beginPath(); x.moveTo(700, h * .63); x.quadraticCurveTo(800, h * .55, 930, h * .63); x.fill();
    for (let i = 0; i < 260; i++){ x.fillStyle = `rgba(255,255,255,${.2 + Math.random() * .5})`; x.fillRect(Math.random() * w, h * .64 + Math.random() * h * .36, 6 + Math.random() * 14, 2); }
    x.fillStyle = "#1d1a2e"; x.beginPath(); x.moveTo(560, h * .615); x.lineTo(574, h * .55); x.lineTo(586, h * .615); x.fill(); x.fillRect(552, h * .612, 40, 5); });
  { const v = put(new THREE.PlaneGeometry(14, 7), new THREE.MeshBasicMaterial({ map:view }), 0, 2.4, -7.5, G, false); v.material.toneMapped = false; }
  /* sunlight through the windows, god rays, dust */
  const sun = new THREE.DirectionalLight(0xfff0d0, 1.25); sun.position.set(HX + 1.5, 6, -9); sun.target.position.set(HX, 0, -1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left:-7, right:7, top:7, bottom:-7, near:1, far:25 }); sun.shadow.bias = -.0008; iScene.add(sun); iScene.add(sun.target); IS.hallLights = [sun];
  const warm = new THREE.PointLight(0xffc488, .9, 14, 1.5); warm.position.set(HX, 3.6, .8); iScene.add(warm); IS.hallLights.push(warm);
  const fill = new THREE.PointLight(0xbfe4ff, .5, 12, 1.5); fill.position.set(HX, 2.2, -3.6); iScene.add(fill); IS.hallLights.push(fill);
  const rayM = new THREE.MeshBasicMaterial({ color:0xfff1c8, transparent:true, opacity:.028, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide });
  for (const x of wins){ const r = new THREE.Mesh(new THREE.CylinderGeometry(.6, 1.1, 5.4, 4, 1, true), rayM); r.rotation.set(-1.05, 0, Math.PI / 4); r.position.set(x + .1, 1.7, -2.4); G.add(r); }
  { const n = 160, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3); for (let i = 0; i < n; i++){ a[i * 3] = (Math.random() - .5) * 8; a[i * 3 + 1] = .4 + Math.random() * 3.2; a[i * 3 + 2] = -4 + Math.random() * 4; }
    g.setAttribute("position", new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color:0xfff3d0, size:.035, transparent:true, opacity:.8, depthWrite:false, blending:THREE.AdditiveBlending })); p.userData.base = a.slice(); G.add(p); IS.hallDust = p; }
  /* the big table with the live map on it */
  const T = new THREE.Group(); T.position.set(0, 0, -2.6); G.add(T); IS.hallTable = T;
  put(new THREE.BoxGeometry(3.6, .12, 1.8), midW, 0, .66, 0, T); put(new THREE.BoxGeometry(3.4, .1, 1.6), darkW, 0, .56, 0, T);
  for (const [x, z] of [[-1.6, -.7], [1.6, -.7], [-1.6, .7], [1.6, .7]]){ put(new THREE.CylinderGeometry(.07, .09, .56, 10), darkW, x, .28, z, T); put(new THREE.SphereGeometry(.1, 10, 8), darkW, x, .2, z, T); }
  { const mw = 2.6, mh = mw * CH / CW; const mp = put(new THREE.PlaneGeometry(mw, mh), new THREE.MeshStandardMaterial({ map:paperTex, color:C("#cdbb98"), roughness:.9, transparent:true, alphaTest:.05 }), -.15, .725, .05, T); mp.rotation.x = -Math.PI / 2; mp.rotation.z = .03; IS.hallMap = mp; }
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
  iprop("hi/Carpet_1", .04, 0, 1.4, Math.PI / 2, G); iprop("hi/Houseplant_3", 1.0, -5.4, -3.9, 0, G); iprop("hi/Houseplant_3", 1.0, 5.4, 3.9, 0, G); iprop("hi/Light_Floor2", 1.6, 5.2, 2.9, 0, G);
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
window.__vista = (...a) => vista(...a);
window.__beat = async (i, est) => { ACTIVE = "intro"; document.body.classList.remove("atsea"); setIntroSet(i >= 9 ? "B" : "A"); IV.mode = null; await BEATS[i](est || 9000); };
window.__show = (set, p, l) => { ACTIVE = "intro"; document.body.classList.remove("atsea"); setIntroSet(set); icam(p, l, true); };
/* play narration while showing the place it describes */
async function vista(set, lines, opt = {}){
  await fade(true); const bk = $("#book").hidden; $("#book").hidden = true; const wasSea = document.body.classList.contains("atsea"); document.body.classList.remove("atsea"); const prev = ACTIVE; ACTIVE = "intro"; setIntroSet(set);
  if (set === "C") for (const k in IS.hallHero) IS.hallHero[k].visible = k === PLAYER.h;
  if (opt.setup) opt.setup();
  let first = true;
  for (const L of lines){ const [who, text, cam, act] = L; if (cam) icam(set === "C" ? hc(cam[0]) : cam[0], set === "C" ? hc(cam[1]) : cam[1], first || !!cam[2], cam[3] || .5); if (first){ await fade(false); first = false; } if (act) await act(); if (text) await talk(who, text); }
  if (opt.hold) await sleep(opt.hold);
  await fade(true); if (opt.after) opt.after(); setIntroSet("B"); ACTIVE = opt.to || "table"; if (ACTIVE === "sea") document.body.classList.add("atsea"); $("#book").hidden = opt.book !== undefined ? !opt.book : bk; await fade(false);
}

function setIntroSet(which){ IS.attic.visible = which === "A"; iScene.fog = which === "A" ? IS.atticFog : null; IS.setB.visible = which === "B"; if (IS.setD) IS.setD.visible = which === "D"; if (IS.setE) IS.setE.visible = which === "E"; (IS.lightsD || []).forEach(l => l.visible = which === "D"); (IS.lightsE || []).forEach(l => l.visible = which === "E"); if (IS.hall) IS.hall.visible = which === "C"; if (IS.hallLights) IS.hallLights.forEach(l => l.visible = which === "C"); if (IS.hemiA) IS.hemiA.intensity = which === "C" ? .55 : 1.05; if (IS.hemiB) IS.hemiB.intensity = which === "C" ? 0 : .7; iScene.background = which === "A" ? C("#120c08") : which === "C" ? C("#f3e6cc") : which === "D" ? C("#bfe0f5") : which === "E" ? C("#1a120c") : C("#2a2040"); if (IS.hemiA) IS.hemiA.intensity = which === "A" ? .3 : which === "D" ? .35 : which === "E" ? .45 : which === "C" ? .55 : 1.05; if (IS.hemiB) IS.hemiB.intensity = which === "B" ? .7 : 0; }
const ib = (k, ms) => { const o = {}; o[k] = 0; return tween(ms, t => { IB[k] = t; drawIBook(); }); };
async function walkTo(o, x, z, ms){ anim(o, "walk"); const x0 = o.position.x, z0 = o.position.z; o.rotation.y = Math.atan2(x - x0, z - z0); await tween(ms, k => { o.position.x = x0 + (x - x0) * k; o.position.z = z0 + (z - z0) * k; }); anim(o, "idle"); }
function sneezePuff(){ const p = IS.algo.getWorldPosition(new THREE.Vector3()); for (let i = 0; i < 26; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(.05 + Math.random() * .07, 6, 5), new THREE.MeshBasicMaterial({ color:0xd9cdb5, transparent:true, opacity:.8 })); s.position.copy(p).add(new THREE.Vector3(0, .45, .1)); iScene.add(s);
  const v = new THREE.Vector3((Math.random() - .5) * 1.4, Math.random() * .8, (Math.random() - .1) * 1.4); tween(1300, k => { s.position.addScaledVector(v, .02); s.material.opacity = .8 * (1 - k); s.scale.setScalar(1 + k * 2); }).then(() => iScene.remove(s)); } }
function sneezeSound(){ if (!AC || muted) return; const n = AC.createBufferSource(); const b = AC.createBuffer(1, AC.sampleRate * .35, AC.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 1.5); n.buffer = b; const f = AC.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2400; const g = AC.createGain(); g.gain.value = .3; n.connect(f).connect(g).connect(master); n.start(); }
/* what happens on screen while each sentence is spoken */
/* ---------- extra sets for the storyboard: D = grandpa's house (outside), E = upstairs corridor ---------- */
const DZ = -400, EZ = -800;
function buildStorySets(){
  /* set D: the house on the hill on a summer afternoon */
  const D = new THREE.Group(); D.position.set(0, 0, DZ); D.visible = false; iScene.add(D); IS.setD = D;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 12), new THREE.ShaderMaterial({ side:THREE.BackSide, depthWrite:false, vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader:"varying vec3 vP; void main(){ float h = clamp(vP.y, 0., 1.); vec3 c = mix(vec3(1.,.9,.72), vec3(.42,.72,.95), pow(h, .6)); gl_FragColor = vec4(c, 1.); }" })); D.add(sky);
  /* ---- grandpa's summer house: stone base, timber-framed plaster, steep shingle roof, cross gable with the attic window ---- */
  const grassT = cvTex(1024, 1024, (x, W, H) => { x.fillStyle = "#6fae45"; x.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++){ const r = 20 + Math.random() * 80, cx = Math.random() * W, cy = Math.random() * H; x.fillStyle = `rgba(${Math.random() < .5 ? "150,200,90" : "70,130,50"},${.15 + Math.random() * .2})`; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
    for (let i = 0; i < 14000; i++){ x.strokeStyle = `rgba(${Math.random() < .5 ? "40,100,30" : "170,215,110"},${.25 + Math.random() * .3})`; x.lineWidth = 1.2; const gx = Math.random() * W, gy = Math.random() * H; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + (Math.random() - .5) * 4, gy - 6 - Math.random() * 6); x.stroke(); } });
  grassT.wrapS = grassT.wrapT = THREE.RepeatWrapping; grassT.repeat.set(8, 8);
  const ground = put(new THREE.CylinderGeometry(40, 46, 4, 48), new THREE.MeshStandardMaterial({ map:grassT, roughness:1 }), 0, -2, 0, D); ground.receiveShadow = true;
  put(new THREE.PlaneGeometry(500, 500), new THREE.MeshBasicMaterial({ color:C("#4fb8cf") }), 0, -3.5, 0, D, false).rotation.x = -Math.PI / 2;
  const H = new THREE.Group(); D.add(H); IS.houseD = H;
  const plaster = cvTex(512, 512, (x, W, Hh) => { x.fillStyle = "#f1e2c4"; x.fillRect(0, 0, W, Hh); for (let i = 0; i < 4000; i++){ x.fillStyle = `rgba(${Math.random() < .5 ? "190,160,120" : "255,250,235"},${Math.random() * .18})`; x.beginPath(); x.arc(Math.random() * W, Math.random() * Hh, 1 + Math.random() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 6; i++){ x.fillStyle = "rgba(170,140,100,.18)"; x.beginPath(); x.ellipse(Math.random() * W, Math.random() * Hh, 30 + Math.random() * 50, 10 + Math.random() * 20, Math.random(), 0, 7); x.fill(); } });
  plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping; plaster.repeat.set(2, 1.5);
  const stoneT = cvTex(512, 256, (x, W, Hh) => { x.fillStyle = "#6a6460"; x.fillRect(0, 0, W, Hh); let y = 0; while (y < Hh){ const rh = 40 + Math.random() * 30; let xx = -Math.random() * 40; while (xx < W){ const rw = 50 + Math.random() * 70; const c = 130 + Math.random() * 50 | 0; x.fillStyle = `rgb(${c},${c - 6},${c - 14})`; x.beginPath(); x.roundRect ? x.roundRect(xx + 3, y + 3, rw - 6, rh - 6, 14) : x.rect(xx + 3, y + 3, rw - 6, rh - 6); x.fill(); x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(xx + 8, y + 6, rw - 20, 5); xx += rw; } y += rh; } });
  stoneT.wrapS = stoneT.wrapT = THREE.RepeatWrapping; stoneT.repeat.set(3, 1);
  const shingle = cvTex(512, 512, (x, W, Hh) => { x.fillStyle = "#6a2a18"; x.fillRect(0, 0, W, Hh); const rows = 12, rh = Hh / rows; for (let r = 0; r < rows; r++){ const off = r % 2 ? 22 : 0; for (let c = -1; c < 12; c++){ const sx = c * 44 + off, k = Math.random();
      x.fillStyle = `rgb(${190 + k * 40 | 0},${70 + k * 30 | 0},${40 + k * 15 | 0})`; x.beginPath(); x.moveTo(sx + 2, r * rh); x.lineTo(sx + 42, r * rh); x.lineTo(sx + 42, r * rh + rh - 6); x.quadraticCurveTo(sx + 22, r * rh + rh + 4, sx + 2, r * rh + rh - 6); x.closePath(); x.fill();
      x.fillStyle = "rgba(255,220,180,.18)"; x.fillRect(sx + 4, r * rh + 2, 36, 4); x.strokeStyle = "rgba(60,20,10,.6)"; x.lineWidth = 2; x.stroke(); }
      if (Math.random() < .5){ x.fillStyle = "rgba(120,160,70,.35)"; x.beginPath(); x.ellipse(Math.random() * W, r * rh + rh / 2, 30, 10, 0, 0, 7); x.fill(); } } });
  shingle.wrapS = shingle.wrapT = THREE.RepeatWrapping;
  const hPlM = new THREE.MeshStandardMaterial({ map:plaster, roughness:.95 }), hStM = new THREE.MeshStandardMaterial({ map:stoneT, roughness:.95 }), hTim = mat("#5a3520"), hTrim = mat("#4a2a16");
  const shM = (rx, ry) => { const t = shingle.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map:t, roughness:.85 }); };
  const HW = 3.2, HD = 2.5, F1 = 2.4, F2 = 2.1, B0 = .7, RIDGE = 3.4;           /* half width, half depth, floor heights, base, roof rise */
  const top = B0 + F1 + F2;
  put(new THREE.BoxGeometry(HW * 2 + .3, B0, HD * 2 + .3), hStM, 0, B0 / 2, 0, H);
  put(new THREE.BoxGeometry(HW * 2, F1 + F2, HD * 2), hPlM, 0, B0 + (F1 + F2) / 2, 0, H);
  /* timber frame */
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(new THREE.BoxGeometry(.22, F1 + F2, .22), hTim, sx * HW, B0 + (F1 + F2) / 2, sz * HD, H);
  for (const y of [B0 + .05, B0 + F1, top - .05]){ put(new THREE.BoxGeometry(HW * 2 + .1, .18, .1), hTim, 0, y, HD + .02, H); put(new THREE.BoxGeometry(HW * 2 + .1, .18, .1), hTim, 0, y, -HD - .02, H); put(new THREE.BoxGeometry(.1, .18, HD * 2 + .1), hTim, HW + .02, y, 0, H); put(new THREE.BoxGeometry(.1, .18, HD * 2 + .1), hTim, -HW - .02, y, 0, H); }
  for (const x of [-2.2, 2.2]) for (const sg of [-1, 1]){ const b = put(new THREE.BoxGeometry(.12, 1.9, .08), hTim, x + sg * .55, B0 + F1 + F2 / 2, HD + .03, H); b.rotation.z = sg * .55; }
  /* gable end walls (left/right) */
  const gable = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(0, h); s.lineTo(-w, 0); return new THREE.ShapeGeometry(s); };
  for (const sx of [-1, 1]){ const g = put(gable(HD, RIDGE), new THREE.MeshStandardMaterial({ map:plaster, roughness:.95, side:THREE.DoubleSide }), sx * HW, top, 0, H); g.rotation.y = Math.PI / 2;
    const win = put(new THREE.CircleGeometry(.32, 20), new THREE.MeshStandardMaterial({ color:C("#ffd98a"), emissive:C("#ffb050"), emissiveIntensity:.35 }), sx * (HW + .02), top + 1.1, 0, H, false); win.rotation.y = sx * Math.PI / 2; put(new THREE.TorusGeometry(.34, .06, 6, 20), hTrim, sx * (HW + .03), top + 1.1, 0, H).rotation.y = Math.PI / 2; }
  /* main roof: two thick shingle slabs, slight sag, chunky ridge and eaves */
  const slope = Math.atan2(RIDGE, HD), sl = Math.hypot(RIDGE, HD) + .7;
  for (const sz of [-1, 1]){ const g = new THREE.BoxGeometry(HW * 2 + 1.0, .22, sl, 12, 1, 8); const p = g.attributes.position; for (let i = 0; i < p.count; i++){ const xx = p.getX(i) / (HW + .5); p.setY(i, p.getY(i) - (1 - xx * xx) * .08); } g.computeVertexNormals();
    const r = put(g, [hTrim, hTrim, shM(5, 3), hTrim, hTrim, hTrim], 0, top + RIDGE / 2 + .05, sz * (HD / 2 + .12), H); r.rotation.x = sz * slope; }
  { const rb = put(new THREE.CylinderGeometry(.16, .16, HW * 2 + 1.1, 10), hTrim, 0, top + RIDGE + .12, 0, H); rb.rotation.z = Math.PI / 2; for (const sx of [-1, 1]) put(new THREE.CylinderGeometry(.2, .2, .12, 10), mat("#8a5a30"), sx * (HW + .58), top + RIDGE + .12, 0, H).rotation.z = Math.PI / 2; }
  /* the cross gable on the front with the attic window (the one we will look out of) */
  const CW = 1.5, CR = 2.2, CZ = HD + .5; const cg = new THREE.Group(); cg.position.set(0, top - .2, 0); H.add(cg);
  { const s = new THREE.Shape(); s.moveTo(-CW, 0); s.lineTo(CW, 0); s.lineTo(CW, .2); s.lineTo(0, CR + .2); s.lineTo(-CW, .2); s.lineTo(-CW, 0); const hw = new THREE.Path(); hw.moveTo(-.55, .7); hw.lineTo(.55, .7); hw.lineTo(.55, 1.6); hw.lineTo(-.55, 1.6); hw.lineTo(-.55, .7); s.holes.push(hw);
    put(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ map:plaster, roughness:.95, side:THREE.DoubleSide }), 0, 0, CZ, cg); 
    const cs = Math.atan2(CR, CW), csl = Math.hypot(CR, CW) + .5; for (const sx of [-1, 1]){ const r = put(new THREE.BoxGeometry(csl, .2, CZ + .6), [hTrim, hTrim, shM(2, 3), hTrim, hTrim, hTrim], sx * (CW / 2 + .1), CR / 2 + .3, CZ / 2 + .25, cg); r.rotation.z = -sx * cs; }
    put(new THREE.BoxGeometry(.24, .24, CZ + .6), hTrim, 0, CR + .35, CZ / 2 + .25, cg);
    for (const sx of [-1, 1]){ const b = put(new THREE.BoxGeometry(csl - .3, .14, .14), hTim, sx * (CW / 2), CR / 2 + .15, CZ + .32, cg); b.rotation.z = -sx * cs; }
    /* the attic window: frame, hGlass with a warm glow, red curtains inside, a flower box */
    const wz = CZ + .04; for (const [x, y, w, h] of [[0, .7, 1.26, .12], [0, 1.6, 1.26, .12], [-.6, 1.15, .12, 1.0], [.6, 1.15, .12, 1.0], [0, 1.15, .06, .9], [0, 1.15, 1.1, .06]]) put(new THREE.BoxGeometry(w, h, .12), hTrim, x, y, wz, cg);
    { const wt = cvTex(256, 210, (x, W, Hh) => { const g = x.createRadialGradient(W / 2, Hh * .6, 10, W / 2, Hh * .6, 160); g.addColorStop(0, "#ffcf8a"); g.addColorStop(.5, "#a8603a"); g.addColorStop(1, "#3a2016"); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
      x.fillStyle = "#b0402a"; for (const sx of [0, 1]){ x.beginPath(); const x0 = sx ? W : 0, d = sx ? -1 : 1; x.moveTo(x0, 0); x.lineTo(x0 + d * 80, 0); x.quadraticCurveTo(x0 + d * 50, Hh * .5, x0 + d * 70, Hh); x.lineTo(x0, Hh); x.fill(); x.strokeStyle = "rgba(60,10,5,.4)"; x.lineWidth = 3; for (let k = 1; k < 4; k++){ x.beginPath(); x.moveTo(x0 + d * k * 18, 0); x.lineTo(x0 + d * k * 16, Hh); x.stroke(); } }
      x.fillStyle = "rgba(255,255,255,.18)"; x.beginPath(); x.moveTo(40, 0); x.lineTo(90, 0); x.lineTo(30, Hh); x.lineTo(0, Hh); x.fill(); });
    const gp = put(new THREE.PlaneGeometry(1.1, .9), new THREE.MeshStandardMaterial({ map:wt, emissive:C("#ffffff"), emissiveMap:wt, emissiveIntensity:.35, roughness:.2 }), 0, 1.15, CZ + .015, cg, false); }
    IS.atticWinD = cg.localToWorld ? null : null; IS.atticWinPos = [0, top - .2 + 1.15, CZ]; }
  /* chimney with smoke */
  { const br = cvTex(256, 256, (x, W, Hh) => { x.fillStyle = "#6a3a2a"; x.fillRect(0, 0, W, Hh); for (let r = 0; r < 10; r++) for (let c = 0; c < 5; c++){ const off = r % 2 ? 26 : 0; x.fillStyle = shade("#b05a3a", -15 + ((r * 7 + c * 5) % 7) * 6); x.fillRect(c * 52 - off + 2, r * 26 + 2, 48, 22); } });
    put(new THREE.BoxGeometry(.8, 3.2, .8), new THREE.MeshStandardMaterial({ map:br }), 1.9, top + 2.2, -.9, H); put(new THREE.BoxGeometry(1.0, .2, 1.0), mat("#5a5550"), 1.9, top + 3.85, -.9, H); IS.chimneyTop = [1.9, top + 4.0, -.9]; }
  /* windows with shutters and flower boxes */
  const hGlass = new THREE.MeshStandardMaterial({ color:C("#3e5a6a"), roughness:.08, metalness:.4, emissive:C("#ffc070"), emissiveIntensity:.08 });
  const window1 = (x, y, z, ry, w = .9, h = 1.1, box = true) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; H.add(g);
    put(new THREE.PlaneGeometry(w, h), hGlass, 0, 0, .02, g, false); put(new THREE.CylinderGeometry(w / 2, w / 2, .1, 16, 1, false, 0, Math.PI), hTrim, 0, h / 2, .05, g).rotation.set(Math.PI / 2, 0, 0);
    const ar = put(new THREE.CircleGeometry(w / 2 - .06, 16, 0, Math.PI), hGlass, 0, h / 2, .03, g, false);
    for (const [fx, fy, fw, fh] of [[0, -h / 2, w + .1, .1], [-w / 2, 0, .1, h], [w / 2, 0, .1, h], [0, 0, .05, h + w / 2 - .1]]) put(new THREE.BoxGeometry(fw, fh, .1), hTrim, fx, fy, .05, g);
    for (const sx of [-1, 1]){ const sh = put(new THREE.BoxGeometry(w * .5, h + .1, .06), mat("#3f7fa8"), sx * (w * .78), 0, .06, g); for (let k = -2; k <= 2; k++) put(new THREE.BoxGeometry(w * .45, .03, .02), mat("#2f5f80"), sx * (w * .78), k * .2, .1, g, false); }
    if (box){ put(new THREE.BoxGeometry(w + .2, .2, .24), mat("#6a4026"), 0, -h / 2 - .14, .14, g); for (let k = 0; k < 7; k++) put(new THREE.SphereGeometry(.07 + Math.random() * .03, 8, 6), mat(["#e84a5f", "#ffcc4d", "#f4f1ff", "#c86bfa", "#3e8a3a"][k % 5]), -w / 2 + .05 + k * w / 6.5, -h / 2 + .02, .14, g, false); } };
  window1(-1.9, B0 + 1.3, HD + .04, 0); window1(1.9, B0 + 1.3, HD + .04, 0); window1(-2.0, B0 + F1 + 1.0, HD + .04, 0, .8, .9); window1(2.0, B0 + F1 + 1.0, HD + .04, 0, .8, .9);
  window1(HW + .04, B0 + 1.3, -1.0, Math.PI / 2); window1(HW + .04, B0 + 1.3, 1.2, Math.PI / 2); window1(-HW - .04, B0 + 1.3, .2, -Math.PI / 2); window1(-HW - .04, B0 + F1 + 1.0, .2, -Math.PI / 2, .8, .9);
  /* the front door, its little roof, steps and lanterns */
  { const g = new THREE.Group(); g.position.set(0, B0, HD + .04); H.add(g); const dm = new THREE.MeshStandardMaterial({ color:C("#2f6a9a"), roughness:.6 });
    put(new THREE.BoxGeometry(1.0, 1.7, .1), dm, 0, .85, .02, g); const arch = put(new THREE.CylinderGeometry(.5, .5, .1, 16, 1, false, 0, Math.PI), dm, 0, 1.7, .02, g); arch.rotation.set(Math.PI / 2, 0, 0);
    for (let k = -1; k <= 1; k++) put(new THREE.BoxGeometry(.04, 1.9, .02), mat("#244e74"), k * .3, 1.0, .08, g, false); put(new THREE.SphereGeometry(.05, 8, 6), brass(), .35, .9, .12, g);
    put(new THREE.TorusGeometry(.56, .07, 6, 20, Math.PI), hTrim, 0, 1.7, .08, g); for (const sx of [-1, 1]) put(new THREE.BoxGeometry(.12, 1.7, .14), hTrim, sx * .56, .85, .08, g);
    const ar = new THREE.Group(); ar.position.set(0, 2.45, .5); g.add(ar); for (const sx of [-1, 1]){ const r = put(new THREE.BoxGeometry(.95, .12, 1.1), [hTrim, hTrim, shM(1, 1), hTrim, hTrim, hTrim], sx * .42, 0, 0, ar); r.rotation.z = -sx * .55; }
    for (const sx of [-1, 1]){ const br = put(new THREE.BoxGeometry(.1, .6, .1), hTim, sx * .8, -.35, -.25, ar); br.rotation.x = .7; }
    for (let i = 0; i < 4; i++) put(new THREE.BoxGeometry(1.5 - i * .05, .18, .45), hStM, 0, -B0 + .09 + i * .175, .35 + (3 - i) * .4, g);
    for (const sx of [-1, 1]){ put(new THREE.BoxGeometry(.18, .3, .18), mat("#2a2a2a"), sx * .85, 1.7, .2, g); const lb = put(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color:0xffd28a, toneMapped:false }), sx * .85, 1.7, .3, g, false); } }
  /* garden: picket fence with a gate, stepping-stone path, round trees, bushes, flowers, mailbox */
  { const pk = mat("#8a5a34"), pk2 = mat("#6a4024"); const R = 10.5;
    for (let a = 0; a < Math.PI * 2; a += .085){ const x = Math.cos(a) * R, z = Math.sin(a) * R * .85 + .5; if (z > 8 && Math.abs(x) < 1.2) continue; const p = put(new THREE.BoxGeometry(.16, .95 + Math.sin(a * 7) * .05, .07), pk, x, .48, z, D); p.rotation.y = -a + Math.PI / 2; p.rotation.z = Math.sin(a * 13) * .05;
      const tip = put(new THREE.ConeGeometry(.1, .18, 4), pk, x, 1.0, z, D); tip.rotation.y = -a + Math.PI / 4; }
    for (const y of [.35, .75]){ const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .03, 4, 120), pk2); ring.scale.set(R, R * .85, 1); ring.rotation.x = Math.PI / 2; ring.position.set(0, y, .5); D.add(ring); }
    const gate = new THREE.Group(); gate.position.set(-.95, 0, R * .85 + .5); gate.rotation.y = -.6; D.add(gate); for (let k = 0; k < 5; k++) put(new THREE.BoxGeometry(.14, .9, .06), pk, .15 + k * .19, .45, 0, gate); put(new THREE.BoxGeometry(1.0, .1, .06), pk2, .5, .3, .04, gate); put(new THREE.BoxGeometry(1.0, .1, .06), pk2, .5, .7, .04, gate);
    for (const sx of [-1, 1]) put(new THREE.BoxGeometry(.2, 1.3, .2), pk2, sx * 1.05, .65, R * .85 + .5, D);
    for (let i = 0; i < 9; i++){ const z = HD + 1.9 + i * .78, x = Math.sin(i * .9) * .25; put(new THREE.CylinderGeometry(.32 + (i % 3) * .04, .34, .08, 10), mat("#b9b2a6"), x, .02, z, D).scale.z = .8; }
    const tree = (x, z, s, c) => { const g = new THREE.Group(); g.position.set(x, 0, z); D.add(g); const tr = put(new THREE.CylinderGeometry(.16 * s, .26 * s, 2.4 * s, 7), mat("#6a4026"), 0, 1.2 * s, 0, g); tr.rotation.z = .06;
      for (const [dx, dy, dz, r] of [[0, 3.0, 0, 1.25], [.8, 2.6, .2, .85], [-.75, 2.7, -.1, .9], [.1, 3.6, .3, .8], [-.2, 2.5, .7, .7]]){ const b = put(new THREE.IcosahedronGeometry(r * s, 1), mat(c, { flatShading:true }), dx * s, dy * s, dz * s, g); b.castShadow = true; } IS.dTrees = (IS.dTrees || []).concat(g); };
    tree(-6.2, -1.5, 1.15, "#7cbf4a"); tree(6.4, -2.4, 1.0, "#94c95a"); tree(-8.8, 5.0, .8, "#6aae40"); tree(8.6, 4.2, .9, "#7cbf4a"); tree(-3.5, -6.5, 1.2, "#5e9e3a"); tree(4.0, -7.0, 1.1, "#6aae40");
    for (const [x, z, s] of [[-2.2, HD + .9, .55], [2.3, HD + .9, .6], [-3.6, HD + .5, .5], [3.7, HD + .6, .5], [-HW - .7, 1.5, .6], [HW + .7, -1.2, .65], [1.4, HD + 4.5, .45], [-1.5, HD + 5.5, .5]]){ const b = put(new THREE.IcosahedronGeometry(s, 1), mat("#4f8f3a"), x, s * .7, z, D); b.scale.y = .8; }
    for (let i = 0; i < 160; i++){ const a = Math.random() * Math.PI * 2, r = 4.5 + Math.random() * 5; const x = Math.cos(a) * r, z = Math.sin(a) * r * .85 + .5; if (z > HD + 1 && Math.abs(x) < 1.2) continue; put(new THREE.SphereGeometry(.07, 6, 5), mat(["#e84a5f", "#ffcc4d", "#f4f1ff", "#c86bfa", "#ff8a3a"][i % 5]), x, .12, z, D, false); }
    for (let i = 0; i < 220; i++){ const a = Math.random() * Math.PI * 2, r = 3.6 + Math.random() * 7; const x = Math.cos(a) * r, z = Math.sin(a) * r * .85 + .5; const bl = put(new THREE.ConeGeometry(.05, .35 + Math.random() * .25, 3), mat(Math.random() < .5 ? "#5a9a35" : "#7ab84a"), x, .15, z, D, false); bl.rotation.z = (Math.random() - .5) * .5; }
    { const mb = new THREE.Group(); mb.position.set(1.5, 0, R * .85 + .9); D.add(mb); put(new THREE.BoxGeometry(.1, 1.1, .1), pk2, 0, .55, 0, mb); put(new THREE.BoxGeometry(.32, .3, .5), mat("#c0392b"), 0, 1.2, 0, mb); put(new THREE.BoxGeometry(.03, .14, .1), mat("#f2c14e"), .18, 1.32, -.1, mb); } }
  /* chimney smoke */
  IS.smokeD = []; { const st = cvTex(64, 64, (x, W, Hh) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,.8)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, W, Hh); });
    for (let i = 0; i < 8; i++){ const s = new THREE.Sprite(new THREE.SpriteMaterial({ map:st, transparent:true, depthWrite:false, opacity:.6 })); s.userData.ph = i / 8; H.add(s); IS.smokeD.push(s); } }
  { const pm = mat("#8a6a48"); put(new THREE.CylinderGeometry(.08, .08, 2.4, 6), pm, -10, 1.2, 1, D); put(new THREE.CylinderGeometry(.08, .08, 2.4, 6), pm, -5, 1.2, 3, D);
    const ln = put(new THREE.CylinderGeometry(.015, .015, 5.4, 4), mat("#eee"), -7.5, 2.3, 2, D, false); ln.rotation.z = Math.PI / 2; ln.rotation.y = .38;
    IS.towels = []; ["#4aa3df", "#f2c14e", "#e35d6a"].forEach((c, i) => { const p = new THREE.Group(); p.position.set(-9 + i * 1.5, 2.28, 1.4 + i * .6); p.rotation.y = .38; D.add(p); const t = put(new THREE.PlaneGeometry(.9, 1.1), new THREE.MeshStandardMaterial({ color:C(c), side:THREE.DoubleSide }), 0, -.55, 0, p); IS.towels.push(p); }); }
  for (const [x, y, z, s] of [[-30, 26, -60, 6], [20, 30, -70, 8], [50, 22, -40, 5]]){ for (let k = 0; k < 4; k++) put(new THREE.SphereGeometry(s * (.6 + k * .1), 10, 8), new THREE.MeshBasicMaterial({ color:0xffffff }), x + k * s * .8, y + Math.sin(k) * s * .2, z, D, false).scale.y = .55; }
  IS.lightsD = []; { const sun = new THREE.DirectionalLight(0xfff0d6, 1.6); sun.position.set(20, 30, 25 + DZ); sun.target.position.set(0, 0, DZ); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left:-25, right:25, top:25, bottom:-25, near:1, far:90 }); iScene.add(sun); iScene.add(sun.target); IS.lightsD.push(sun);
    const hm = new THREE.HemisphereLight(0xcfe8ff, 0x6a8a40, .55); iScene.add(hm); IS.lightsD.push(hm); }
  /* set E: the upstairs corridor with the forbidden hatch (striped wallpaper, wainscot, runner, gallery of frames) */
  const E = new THREE.Group(); E.position.set(0, 0, EZ); E.visible = false; iScene.add(E); IS.setE = E;
  const CWD = 1.6, CL = 6.5, CHT = 3.0, WN = 1.05;
  const paperT = cvTex(512, 512, (x, W, Hh) => { x.fillStyle = "#efe3c6"; x.fillRect(0, 0, W, Hh); for (let i = 0; i < 8; i++){ const sx = i * 64; x.fillStyle = "#9fb0b4"; x.fillRect(sx + 4, 0, 18, Hh); x.fillStyle = "#c6d0ce"; x.fillRect(sx + 26, 0, 4, Hh);
      for (let y = 0; y < Hh; y += 40){ x.fillStyle = "rgba(120,140,145,.55)"; x.beginPath(); x.ellipse(sx + 47, y + 20, 7, 12, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(sx + 47, y + 20, 12, 4, 0, 0, 7); x.fill(); } }
    for (let i = 0; i < 3000; i++){ x.fillStyle = `rgba(150,120,80,${Math.random() * .06})`; x.fillRect(Math.random() * W, Math.random() * Hh, 2, 2); } });
  paperT.wrapS = paperT.wrapT = THREE.RepeatWrapping; paperT.repeat.set(6, 1);
  const runT = cvTex(256, 1024, (x, W, Hh) => { x.fillStyle = "#e6d6b0"; x.fillRect(0, 0, W, Hh); x.strokeStyle = "#7e9a9a"; x.lineWidth = 10; x.strokeRect(10, -10, W - 20, Hh + 20); x.strokeStyle = "#b08a5a"; x.lineWidth = 3; x.strokeRect(24, -10, W - 48, Hh + 20);
      for (let y = 20; y < Hh; y += 48) for (let c = 0; c < 4; c++){ const cx = 52 + c * 50 + ((y / 48) % 2) * 25; x.fillStyle = "#9fb08a"; x.beginPath(); x.moveTo(cx, y - 10); x.lineTo(cx + 10, y); x.lineTo(cx, y + 10); x.lineTo(cx - 10, y); x.fill(); x.fillStyle = "#8a5a4a"; x.beginPath(); x.arc(cx, y, 3, 0, 7); x.fill(); } });
  runT.wrapT = THREE.RepeatWrapping; runT.repeat.set(1, 4);
  const ftE = woodTex(); ftE.repeat.set(2, 6); put(new THREE.BoxGeometry(CWD * 2, .1, CL * 2), new THREE.MeshStandardMaterial({ map:ftE, color:C("#b06a3a"), roughness:.6 }), 0, -.05, 0, E);
  put(new THREE.BoxGeometry(CWD * 1.3, .02, CL * 2 - .4), new THREE.MeshStandardMaterial({ map:runT, roughness:1 }), 0, .01, 0, E, false);
  const paperM = new THREE.MeshStandardMaterial({ map:paperT, roughness:.95 }), wainM = mat("#f1dfb8", { flatShading:false }), woodM = mat("#a8743e", { flatShading:false, roughness:.6 }), darkW = mat("#5a3218", { flatShading:false });
  for (const sx of [-1, 1]){ const w = put(new THREE.PlaneGeometry(CL * 2, CHT - WN), paperM, sx * CWD, WN + (CHT - WN) / 2, 0, E, false); w.rotation.y = -sx * Math.PI / 2; w.receiveShadow = true;
    put(new THREE.BoxGeometry(.06, WN, CL * 2), wainM, sx * (CWD - .03), WN / 2, 0, E); put(new THREE.BoxGeometry(.1, .07, CL * 2), woodM, sx * (CWD - .05), WN, 0, E); put(new THREE.BoxGeometry(.08, .18, CL * 2), darkW, sx * (CWD - .04), .09, 0, E);
    put(new THREE.BoxGeometry(.14, .14, CL * 2), woodM, sx * (CWD - .07), CHT - .07, 0, E); }
  for (const z of [-CL, CL]){ const w = put(new THREE.PlaneGeometry(CWD * 2, CHT), paperM, 0, CHT / 2, z, E, false); w.rotation.y = z > 0 ? Math.PI : 0; }
  put(new THREE.BoxGeometry(CWD * 2, .1, CL * 2), mat("#f3dcaa", { flatShading:false }), 0, CHT + .05, 0, E);
  /* panelled doors */
  const doorT = cvTex(256, 512, (x, W, Hh) => { x.fillStyle = "#b07a42"; x.fillRect(0, 0, W, Hh); for (let i = 0; i < 60; i++){ x.strokeStyle = `rgba(${i % 2 ? "90,50,20" : "220,170,110"},.12)`; x.beginPath(); const xx = Math.random() * W; x.moveTo(xx, 0); x.lineTo(xx + 6, Hh); x.stroke(); }
      for (const [px, py, pw, ph] of [[30, 30, 85, 200], [141, 30, 85, 200], [30, 270, 85, 210], [141, 270, 85, 210]]){ x.fillStyle = "rgba(80,40,15,.35)"; x.fillRect(px, py, pw, ph); x.fillStyle = "#b9844a"; x.fillRect(px + 8, py + 8, pw - 16, ph - 16); x.strokeStyle = "rgba(255,220,170,.35)"; x.strokeRect(px + 2, py + 2, pw - 4, ph - 4); } });
  const door = (sx, z) => { const g = new THREE.Group(); g.position.set(sx * (CWD - .02), 0, z); g.rotation.y = -sx * Math.PI / 2; E.add(g); put(new THREE.PlaneGeometry(.95, 2.1), new THREE.MeshStandardMaterial({ map:doorT, roughness:.6 }), 0, 1.05, .02, g, false);
    for (const [x, y, w, h] of [[-.52, 1.08, .1, 2.2], [.52, 1.08, .1, 2.2], [0, 2.18, 1.14, .1]]) put(new THREE.BoxGeometry(w, h, .06), woodM, x, y, .04, g); put(new THREE.SphereGeometry(.035, 8, 6), brass(), .36, 1.0, .07, g); };
  door(1, -3.2); door(-1, 2.6); door(1, 3.6); { const g = new THREE.Group(); g.position.set(0, 0, -CL + .02); E.add(g); put(new THREE.PlaneGeometry(.95, 2.1), new THREE.MeshStandardMaterial({ map:doorT, roughness:.6 }), 0, 1.05, .01, g, false); }
  /* a gallery of family pictures */
  const pic = (draw) => cvTex(256, 200, (x, W, Hh) => { x.fillStyle = "#f2e6cc"; x.fillRect(0, 0, W, Hh); draw(x, W, Hh); });
  const pics = [pic((x, W, Hh) => { const g = x.createLinearGradient(0, 0, 0, Hh); g.addColorStop(0, "#8fd0f2"); g.addColorStop(.6, "#fff0c8"); g.addColorStop(.61, "#3fb6c8"); g.addColorStop(1, "#1f7f9c"); x.fillStyle = g; x.fillRect(0, 0, W, Hh); x.fillStyle = "#fff"; x.beginPath(); x.moveTo(120, 115); x.lineTo(130, 60); x.lineTo(160, 115); x.fill(); x.fillStyle = "#8a4a2a"; x.fillRect(105, 115, 70, 12); }),
    pic((x, W, Hh) => { x.fillStyle = "#c9a27a"; x.fillRect(0, 0, W, Hh); x.fillStyle = "#e8c8a0"; x.beginPath(); x.arc(128, 80, 40, 0, 7); x.fill(); x.fillStyle = "#ddd"; x.beginPath(); x.arc(128, 54, 34, Math.PI, 0); x.fill(); x.fillStyle = "#4a6a8a"; x.fillRect(78, 120, 100, 80); x.fillStyle = "#333"; x.fillRect(105, 76, 12, 6); x.fillRect(140, 76, 12, 6); }),
    pic((x, W, Hh) => { x.fillStyle = "#9cc48a"; x.fillRect(0, 0, W, Hh); x.fillStyle = "#f1e2c4"; x.fillRect(80, 80, 100, 80); x.fillStyle = "#d0603a"; x.beginPath(); x.moveTo(70, 80); x.lineTo(130, 30); x.lineTo(190, 80); x.fill(); }),
    pic((x, W, Hh) => { x.fillStyle = "#e8b04a"; x.fillRect(0, 0, W, Hh); for (const [cx, c] of [[80, "#c0392b"], [130, "#2e6a9a"], [180, "#3e8a3a"]]){ x.fillStyle = "#f0c8a0"; x.beginPath(); x.arc(cx, 80, 20, 0, 7); x.fill(); x.fillStyle = c; x.fillRect(cx - 22, 104, 44, 70); } }),
    pic((x, W, Hh) => { x.fillStyle = "#d9c7a0"; x.fillRect(0, 0, W, Hh); x.fillStyle = "#c9a14a"; x.beginPath(); x.arc(128, 100, 50, 0, 7); x.fill(); x.strokeStyle = "#5a3a1a"; x.lineWidth = 4; for (let k = 0; k < 8; k++){ x.beginPath(); x.moveTo(128, 100); x.lineTo(128 + Math.cos(k * .785) * 50, 100 + Math.sin(k * .785) * 50); x.stroke(); } })];
  const frameM = [mat("#8a5a2a"), mat("#c9a14a", { metalness:.4, roughness:.4 }), mat("#3a2414")]; let pi = 0;
  for (const [sx, z, y, w, h] of [[-1, -1.6, 1.75, .55, .42], [-1, -.9, 2.15, .4, .32], [-1, -.85, 1.55, .36, .3], [-1, -.2, 1.85, .5, .4], [-1, .5, 2.2, .34, .3], [-1, .55, 1.6, .42, .34], [-1, 4.6, 1.9, .6, .45], [1, -1.4, 1.9, .5, .38], [1, -.6, 2.15, .36, .3], [1, -.6, 1.6, .4, .32], [1, .3, 1.85, .55, .42], [1, 1.2, 2.1, .4, .3], [1, 5.0, 1.8, .5, .4], [1, -5.0, 1.9, .5, .4]]){
    const g = new THREE.Group(); g.position.set(sx * (CWD - .04), y, z); g.rotation.y = -sx * Math.PI / 2; E.add(g); put(new THREE.BoxGeometry(w + .08, h + .08, .04), frameM[pi % 3], 0, 0, 0, g); put(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map:pics[pi % pics.length], roughness:.7 }), 0, 0, .025, g, false); pi++; }
  /* pedestals with flower vases and a topiary */
  const pedestal = (x, z, kind) => { const g = new THREE.Group(); g.position.set(x, 0, z); E.add(g); const pm = mat("#e8e2d6", { flatShading:false });
    put(new THREE.BoxGeometry(.32, .06, .32), pm, 0, .03, 0, g); put(new THREE.CylinderGeometry(.07, .1, .8, 10), pm, 0, .43, 0, g); put(new THREE.BoxGeometry(.3, .05, .3), pm, 0, .85, 0, g);
    if (kind){ put(new THREE.CylinderGeometry(.11, .07, .22, 12), mat("#f4f0e8", { flatShading:false }), 0, .99, 0, g); put(new THREE.SphereGeometry(.17, 10, 8), mat("#3e7a3a"), 0, 1.22, 0, g); }
    else { const v = put(new THREE.SphereGeometry(.12, 12, 10), mat("#f4f0e8", { flatShading:false }), 0, .98, 0, g); v.scale.y = 1.3; for (let k = 0; k < 9; k++){ const a = k * 2.4, r = .1 + (k % 3) * .04; put(new THREE.SphereGeometry(.06, 8, 6), mat(k % 3 ? "#e86a8a" : "#3e7a3a"), Math.cos(a) * r, 1.2 + (k % 2) * .06, Math.sin(a) * r, g); } } };
  pedestal(-1.3, -4.8, 0); pedestal(1.3, -4.8, 0); pedestal(1.3, -2.0, 1); pedestal(-1.3, 4.2, 0);
  /* ceiling lights */
  for (const z of [-3.5, 3.0]){ put(new THREE.SphereGeometry(.2, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color:0xfff0c8, toneMapped:false }), 0, CHT - .01, z, E, false).rotation.x = Math.PI; }
  /* the forbidden hatch: frame, rope and its cardboard sign */
  put(new THREE.BoxGeometry(1.3, .06, 1.3), darkW, 0, CHT - .02, 0, E); put(new THREE.BoxGeometry(1.1, .04, 1.1), mat("#8a5a30"), 0, CHT - .05, 0, E);
  { const rope = put(new THREE.CylinderGeometry(.012, .012, .9, 4), mat("#c8b28a"), .35, CHT - .5, 0, E, false); const sg = new THREE.Group(); sg.position.set(.35, CHT - .95, 0); E.add(sg); IS.signE = sg;
    const tx = cvTex(256, 160, (x, w, h) => { x.fillStyle = "#c9a26a"; x.fillRect(0, 0, w, h); x.strokeStyle = "#7a5a2a"; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = "#b3261e"; x.font = "900 74px Caveat, cursive"; x.textAlign = "center"; x.textBaseline = "middle"; x.save(); x.translate(w / 2, h / 2); x.rotate(-.08); x.fillText("YASAK!", 0, 4); x.restore(); });
    put(new THREE.PlaneGeometry(.45, .28), new THREE.MeshStandardMaterial({ map:tx, side:THREE.DoubleSide }), 0, -.14, 0, sg, false); }
  { const ck = new THREE.Group(); ck.position.set(-1.54, 2.2, -3.2); ck.rotation.y = Math.PI / 2; E.add(ck); put(new THREE.CylinderGeometry(.24, .24, .06, 24), mat("#f3ead6"), 0, 0, 0, ck).rotation.x = Math.PI / 2; put(new THREE.TorusGeometry(.25, .03, 6, 24), woodM, 0, 0, 0, ck);
    const hh = put(new THREE.BoxGeometry(.02, .14, .02), mat("#222"), 0, .06, .04, ck, false); const mh = put(new THREE.BoxGeometry(.015, .2, .015), mat("#222"), 0, .09, .05, ck, false); IS.clockE = [hh, mh]; }
  IS.lightsE = []; for (const z of [3.0, -3.5]){ const l = new THREE.PointLight(0xffc888, 1.1, 8, 1.5); l.position.set(0, CHT - .3, z + EZ); iScene.add(l); IS.lightsE.push(l); }
  { const f = new THREE.PointLight(0xffe0b0, .35, 6, 1.5); f.position.set(0, 1.2, EZ); iScene.add(f); IS.lightsE.push(f); }
  IS.heroE = {}; for (const [k, n] of Object.entries(HEROES).map(([id, H]) => [id, H.n])){ const g = ichar(n, 1.25); if (g){ withMixer(g, n); g.position.set(0, 0, 1.4); g.rotation.y = Math.PI; g.visible = false; E.add(g); IS.heroE[k] = g; anim(g, "idle"); } }
  /* the map: one sheet folded in four, its vertices folded and unfolded like real paper */
  { const MW = 1.2, MD = MW * 1400 / 1024; const root = new THREE.Group(); root.position.set(-1.6, .012, -.4); root.visible = false; IS.attic.add(root); IS.mapF = root; IS.mapDim = { MW, MD, x0:-1.6, z0:-.4 };
    const g = new THREE.PlaneGeometry(MW, MD, 40, 50); g.rotateX(-Math.PI / 2); g.translate(MW / 2, 0, 0); g.userData.base = g.attributes.position.array.slice(); IS.mapGeo = g;
    const t = new THREE.CanvasTexture(mapC); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; MAPTEX.push(t);
    const front = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map:t, roughness:.95, side:THREE.FrontSide })), back = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color:C("#d9c59a"), roughness:.95, side:THREE.BackSide }));
    front.castShadow = back.castShadow = true; front.receiveShadow = true; root.add(front, back); IS.mapFold = { a:0, b:0 }; mapFold(0, 0); }
  /* a crab for the pier */
  { const c = new THREE.Group(); const cm = mat("#e0513a"); put(new THREE.SphereGeometry(.18, 12, 8), cm, 0, .12, 0, c).scale.set(1.3, .6, 1); for (const s of [-1, 1]){ put(new THREE.SphereGeometry(.07, 8, 6), cm, s * .26, .14, .12, c); for (let k = 0; k < 3; k++) put(new THREE.BoxGeometry(.18, .025, .025), cm, s * .22, .06, -.08 + k * .08, c).rotation.z = s * .5; put(new THREE.SphereGeometry(.03, 6, 5), mat("#111"), s * .06, .25, .12, c); }
    c.position.set(1.4, .55, 2); c.visible = false; IS.setB.add(c); IS.crab = c; }
  /* dusty Algo: remember his real materials so the sneeze can blow the dust off */
  IS.algoMats = []; IS.algo.traverse(o => { if (o.isMesh){ IS.algoMats.push([o, o.material]); } });
}
function mapFold(a, b){ const g = IS.mapGeo; if (!g) return; IS.mapFold = { a, b }; const B = g.userData.base, p = g.attributes.position, M = IS.mapDim, W = M.MW, D = M.MD;
  const phi = Math.PI * (1 - b) * .995, th = Math.PI * (1 - a) * .995;
  for (let i = 0; i < p.count; i++){ let u = B[i * 3], v = B[i * 3 + 2] + D / 2, y = 0;
    /* fold 1: the near half (v > D/2) lies back over the far half */
    if (v > D / 2){ const r = v - D / 2; v = D / 2 + r * Math.cos(phi); y = r * Math.sin(phi) + .006 * (1 - Math.cos(phi)) / 2 + Math.sin(Math.PI * Math.min(1, r / (D / 2))) * .035 * Math.sin(phi); }
    /* fold 2: the right half (u > W/2) lies over the left half */
    if (u > W / 2){ const r = u - W / 2; u = W / 2 + r * Math.cos(th); y = r * Math.sin(th) + y + .013 * (1 - Math.cos(th)) / 2 + Math.sin(Math.PI * Math.min(1, r / (W / 2))) * .03 * Math.sin(th); }
    p.setXYZ(i, u, y + .002, v - D / 2); }
  p.needsUpdate = true; g.computeVertexNormals(); }
function buildTitleDressing(){ const B = IS.setB; if (!B) return;
  /* rocky headland with the lighthouse, a cottage and some trees */
  const OX = 13, OZ = -26; const rock = (x, y, z, r, c) => { const m = put(new THREE.IcosahedronGeometry(r, 1), mat(c || "#7a6a5e"), x + OX, y, z + OZ, B); m.scale.set(1, .75, 1); m.rotation.set(Math.random(), Math.random() * 6, 0); return m; };
  for (const [x, y, z, r] of [[16, 1.4, -40, 6], [21, 2.2, -44, 6.5], [12, .6, -36, 4], [25, 1.0, -36, 5], [19, 3.6, -46, 4.5], [9, .2, -42, 3.2], [28, 2.4, -48, 6], [14, -.4, -32, 2.6]]) rock(x, y, z, r, ["#8a7666", "#6e5e54", "#9a8270"][Math.round(r) % 3]);
  for (const [x, z, r] of [[18, -41, 3.6], [22, -44, 3.4], [15, -38, 2.5]]){ const g = put(new THREE.CylinderGeometry(r, r * 1.1, .5, 9), mat("#6f9a4a"), x + OX, 4.6, z + OZ, B); }
  { const h = new THREE.Group(); h.position.set(21.5 + OX, 4.8, -43 + OZ); h.rotation.y = -.5; B.add(h); put(new THREE.BoxGeometry(2.2, 1.6, 1.8), mat("#efe2c8"), 0, .8, 0, h); const rf = put(new THREE.ConeGeometry(1.75, 1.2, 4), mat("#b5523a"), 0, 2.2, 0, h); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, .85);
    put(new THREE.PlaneGeometry(.45, .45), new THREE.MeshBasicMaterial({ color:0xffd28a, toneMapped:false }), 0, .9, .91, h, false); }
  for (const [x, z, s] of [[24.5, -40, 1.2], [13.5, -42.5, 1], [26, -45, 1.3]]){ put(new THREE.CylinderGeometry(.12 * s, .18 * s, 1.6 * s, 6), mat("#5a3a20"), x + OX, 4.8 + .8 * s, z + OZ, B); put(new THREE.ConeGeometry(.9 * s, 2.2 * s, 7), mat("#3e6a3a"), x + OX, 4.8 + 2.4 * s, z + OZ, B); }
  /* soft sunset clouds */
  const ct = cvTex(256, 128, (x, W, H) => { for (let i = 0; i < 14; i++){ const cx = 30 + Math.random() * 196, cy = 50 + Math.random() * 40, r = 18 + Math.random() * 30; const g = x.createRadialGradient(cx, cy - 6, 2, cx, cy, r); g.addColorStop(0, "rgba(255,226,200,.95)"); g.addColorStop(.6, "rgba(245,170,140,.75)"); g.addColorStop(1, "rgba(200,120,130,0)"); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); } });
  IS.cloudsB = []; for (const [x, y, z, s] of [[-40, 22, -120, 34], [10, 30, -150, 44], [55, 20, -110, 30], [-80, 34, -140, 40], [35, 14, -90, 22], [-20, 12, -95, 20], [80, 26, -130, 36]]){ const c = new THREE.Sprite(new THREE.SpriteMaterial({ map:ct, transparent:true, depthWrite:false, fog:false, opacity:.9 })); c.position.set(x, y, z); c.scale.set(s, s * .45, 1); B.add(c); IS.cloudsB.push(c); }
  /* mooring bollards with rope along the pier, and a coil of rope */
  const rope = mat("#c9a46a"), postM = mat("#6a4026");
  for (const [x, z] of [[.75, -2.6], [-.75, -5.0], [.75, -5.2]]){ put(new THREE.CylinderGeometry(.16, .18, .55, 10), postM, x, 1.85, z, B); put(new THREE.CylinderGeometry(.2, .2, .06, 10), postM, x, 2.13, z, B);
    for (let k = 0; k < 3; k++) put(new THREE.TorusGeometry(.18, .035, 6, 16), rope, x, 1.75 + k * .07, z, B).rotation.x = Math.PI / 2; }
  for (let k = 0; k < 4; k++) put(new THREE.TorusGeometry(.28 - k * .04, .04, 6, 18), rope, -.45, 1.64 + k * .03, 2.4, B).rotation.x = Math.PI / 2;
  /* a lantern hanging from a post in the foreground */
  { const g = new THREE.Group(); g.position.set(-3.9, 1.6, -2.6); g.rotation.y = .25; B.add(g); put(new THREE.BoxGeometry(.18, 4.2, .18), postM, 0, 2.1, 0, g); put(new THREE.BoxGeometry(1.1, .16, .16), postM, .5, 4.0, 0, g);
    put(new THREE.CylinderGeometry(.008, .008, .4, 4), mat("#222"), .9, 3.75, 0, g, false); const lg = new THREE.Group(); lg.position.set(.9, 3.35, 0); g.add(lg); IS.titleLantern = lg;
    put(new THREE.CylinderGeometry(.16, .2, .08, 8), mat("#2a2a2a"), 0, .22, 0, lg); put(new THREE.CylinderGeometry(.2, .16, .06, 8), mat("#2a2a2a"), 0, -.2, 0, lg); put(new THREE.CylinderGeometry(.15, .15, .36, 8), new THREE.MeshBasicMaterial({ color:0xffc870, toneMapped:false, transparent:true, opacity:.9 }), 0, 0, 0, lg, false);
    for (let k = 0; k < 4; k++){ const a = k * Math.PI / 2 + Math.PI / 4; put(new THREE.BoxGeometry(.03, .42, .03), mat("#2a2a2a"), Math.cos(a) * .16, 0, Math.sin(a) * .16, lg); }
    const pl = new THREE.PointLight(0xffb060, 1.4, 6, 2); lg.add(pl); }
  /* more gulls */
  for (let i = 0; i < 4; i++){ const g = new THREE.Group(), wm = new THREE.MeshBasicMaterial({ color:0x3a2c3a, side:THREE.DoubleSide }); for (const sd of [-1, 1]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(.9, .18), wm); w.geometry.translate(sd * .45, 0, 0); g.add(w); g.userData[sd] = w; }
    g.userData.ph = 3 + i * 1.3; g.userData.r = 14 + i * 3; g.userData.h = 9 + i; B.add(g); IS.gulls.push(g); }
}
function algoDust(on){ if (!IS.algoMats) return; const dm = new THREE.MeshStandardMaterial({ color:C("#ece6da"), roughness:.95, metalness:0 }); for (const [o, m] of IS.algoMats) o.material = on ? dm : m; }
function puffAt(p, n = 22, col = 0xd9cdb5, spread = 1.2){ for (let i = 0; i < n; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(.05 + Math.random() * .07, 6, 5), new THREE.MeshBasicMaterial({ color:col, transparent:true, opacity:.8 })); s.position.copy(p); iScene.add(s);
  const v = new THREE.Vector3((Math.random() - .5) * spread, Math.random() * .8, (Math.random() - .5) * spread); tween(1300, k => { s.position.addScaledVector(v, .02); s.material.opacity = .8 * (1 - k); s.scale.setScalar(1 + k * 2); }).then(() => iScene.remove(s)); } }
function glint(p){ const s = new THREE.Sprite(new THREE.SpriteMaterial({ color:0xfff2b0, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false })); s.position.copy(p); iScene.add(s); tween(700, k => { const q = Math.sin(k * Math.PI); s.scale.set(.8 * q, .8 * q, 1); s.material.rotation = k * 2; }).then(() => iScene.remove(s)); }
function hornSound(){ if (!AC || muted) return; const g = AC.createGain(); g.gain.setValueAtTime(0, AC.currentTime); g.gain.linearRampToValueAtTime(.22, AC.currentTime + .15); g.gain.setValueAtTime(.22, AC.currentTime + 1.2); g.gain.linearRampToValueAtTime(0, AC.currentTime + 1.7);
  const f = AC.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 600; for (const fr of [98, 147]){ const o = AC.createOscillator(); o.type = "sawtooth"; o.frequency.value = fr; o.connect(f); o.start(); o.stop(AC.currentTime + 1.8); } f.connect(g).connect(master); }
function creakSound(){ if (!AC || muted) return; const o = AC.createOscillator(), g = AC.createGain(); o.type = "square"; o.frequency.setValueAtTime(180, AC.currentTime); o.frequency.linearRampToValueAtTime(90, AC.currentTime + .7); g.gain.setValueAtTime(.05, AC.currentTime); g.gain.linearRampToValueAtTime(0, AC.currentTime + .8); const f = AC.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 700; o.connect(f).connect(g).connect(master); o.start(); o.stop(AC.currentTime + .8); }
const W2 = (p) => p;   /* attic coords are local to the attic group at the origin */
function dolly(p0, l0, p1, l1, ms){ IV.k = 0; const a = new THREE.Vector3(...p0), b = new THREE.Vector3(...p1), c = new THREE.Vector3(...l0), d = new THREE.Vector3(...l1); return tween(ms, k => { const e = k * k * (3 - 2 * k); IV.goalP.lerpVectors(a, b, e); IV.goalL.lerpVectors(c, d, e); IV.pos.copy(IV.goalP); IV.look.copy(IV.goalL); }); }
function wingsOf(al){ return (al && al.userData.wings) || []; }
async function flap(al, ms = 900, amp = .9){ const ws = wingsOf(al); await tween(ms, k => ws.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * Math.abs(Math.sin(k * 18)) * amp * (1 - k * .3))); ws.forEach(w => w.rotation.z = 0); }
function storyUpdate(dt, t){ if (IS.titleLantern) IS.titleLantern.rotation.z = Math.sin(t * 1.1) * .06; if (IS.cloudsB) IS.cloudsB.forEach((c, i) => c.position.x += dt * (.3 + i * .05)); if (IS.smokeD && IS.setD && IS.setD.visible){ const c = IS.chimneyTop; IS.smokeD.forEach(sp => { const k = (t * .12 + sp.userData.ph) % 1; sp.position.set(c[0] + k * 1.2 + Math.sin(t + sp.userData.ph * 9) * .15, c[1] + k * 3, c[2] + k * .4); const sc = .5 + k * 1.6; sp.scale.set(sc, sc, 1); sp.material.opacity = .55 * (1 - k); }); } if (IS.chestSparks && IS.chestSparks.material.opacity > 0){ const a = IS.chestSparks.geometry.attributes.position; for (let i = 0; i < a.count; i++){ let y = a.getY(i) + dt * (.15 + (i % 5) * .05); if (y > 1.4) y = .5; a.setY(i, y); a.setX(i, a.getX(i) + Math.sin(t * 2 + i) * dt * .02); } a.needsUpdate = true; } if (IS.towels) IS.towels.forEach((p, i) => p.rotation.x = Math.sin(t * 1.8 + i) * .18); if (IS.signE) IS.signE.rotation.z = Math.sin(t * 1.3) * .12;
  if (IS.clockE){ IS.clockE[1].rotation.z = -t * .5; IS.clockE[0].rotation.z = -t * .04; } }
/* hero helpers */
const heroE = () => IS.heroE && IS.heroE[PLAYER.h];
const lerpK = (a, b, k) => a + (b - a) * k;
/* ---------- what happens on screen while each sentence is spoken (28 shots, 12 lines) ---------- */
const BEATS = [
  /* 1: house → corridor → wink → hatch */
  async (est) => { if (IS.lid) IS.lid.rotation.x = -.12; if (IS.chestHalo){ IS.chestHalo.material.opacity = 0; IS.chestSparks.material.opacity = 0; } if (IS.chestGlow) IS.chestGlow.intensity = 0; if (IS.algo.parent !== IS.perch){ IS.algo.parent.remove(IS.algo); IS.perch.add(IS.algo); } IS.algo.position.set(0, 1.5, 0); IS.algo.rotation.set(0, -.7, 0); algoDust(true); IS.mapF && (IS.mapF.visible = false); IS.book.visible = false; IB.spread = 0; IB.title = 0; IB.quote = 0; IB.route = 0; IB.x = 0; drawIBook();
    setIntroSet("D"); dolly([-13, 5.5, DZ + 19], [0, 3.6, DZ], [-1.4, 6.0, DZ + 8.5], [0, 6.15, DZ + 3], est * .36); await sleep(est * .36);
    await fade(true, 140); setIntroSet("E"); const h = heroE(); if (h){ h.position.set(0, 0, 1.6); h.rotation.y = Math.PI; anim(h, "idle"); } icam([.7, .45, EZ + 3.8], [0, 2.7, EZ + .2], true); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); fade(false, 260); icam([.5, .6, EZ + 3.2], [0, 2.6, EZ], false, .4); await sleep(est * .24);
    if (h){ tween(500, k => h.rotation.y = Math.PI * (1 - k)); setTimeout(() => faceExpr(h, "wink", 1400), 450); } icam([.2, 1.15, EZ + 3.5], [0, .95, EZ + 1.6], true); await sleep(est * .16);
    setIntroSet("A"); IS.girl.position.set(-2.6, -1.6, 3.4); IS.girl.rotation.y = Math.PI; icam([-.9, 1.25, 1.4], [-2.6, .5, 3.4], true); creakSound(); await sleep(250); puffAt(new THREE.Vector3(-2.6, .2, 3.4), 26);
    anim(IS.girl, "mx-climbing_ladder"); faceExpr(IS.girl, "happy", 2500); await tween(Math.max(1200, est * .14), k => IS.girl.position.y = -1.6 + 1.6 * (1 - Math.pow(1 - k, 2))); anim(IS.girl, "idle"); },
  /* 2: wide attic → push to the chest → tilt up to the dusty parrot */
  async (est) => { icam([-1.9, 1.45, 5.3], [-.2, 1.0, -2.4], true); icam([-1.6, 1.4, 4.8], [.2, .9, -2.6], false, .3); { const g = IS.girl, x0 = g.position.x, z0 = g.position.z; g.rotation.y = Math.atan2(-.6 - x0, -1 - z0); anim(g, "mx-sneaking_forward"); faceExpr(g, "worried"); tween(est * .42, k => { g.position.x = x0 + (-.6 - x0) * k; g.position.z = z0 + (-1 - z0) * k; }).then(() => anim(g, "mx-looking_around")); } await sleep(est * .45);
    icam([.1, 1.2, -.4], [.5, .5, -2.6], false, .6); await sleep(est * .27); icam([1.4, 1.35, -1.3], [2.1, 1.55, -2.9], false, .6); IS.girl.rotation.y = 2.4; anim(IS.girl, "idle"); faceExpr(IS.girl, "neutral"); faceLook(IS.girl, .4, -.5); },
  /* 3: sneeze, brass under the dust, bow, shake */
  async (est) => { icam([2.75, 1.72, -1.6], [2.1, 1.6, -2.9], true); const al = IS.algo; await tween(500, k => { al.scale.y = .28 * (1 + k * .08); al.rotation.x = -k * .2; });
    sneezeSound(); al.scale.y = .28; al.rotation.x = .15; algoDust(false); sneezePuff(); glint(al.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(.1, .5, .1)));
    IS.algoEyes.forEach(e => { e.material.emissiveIntensity = 1.4; e.material.color.set("#7fe6ff"); }); SFX.pop(); anim(IS.girl, "emote-no"); faceExpr(IS.girl, "surprise", 2600);
    await tween(400, k => al.rotation.x = .15 * (1 - k)); await sleep(est * .12);
    icam([1.0, 1.55, -1.2], [2.1, 1.5, -2.9], false, .7); const ws = wingsOf(al); await tween(600, k => ws.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * k * 1.1)); await tween(500, k => al.rotation.x = Math.sin(k * Math.PI) * .45); ws.forEach(w => w.rotation.z = 0);
    await sleep(est * .15); icam([3.4, 1.9, .5], [1.2, 1.1, -2.4], false, .6); await tween(900, k => al.rotation.z = Math.sin(k * 30) * .3 * (1 - k)); puffAt(al.getWorldPosition(new THREE.Vector3()), 14); anim(IS.girl, "emote-no"); faceExpr(IS.girl, "happy", 2500); },
  /* 4: kneel, the lid creaks open on a golden glow, the notebook, its title, a puzzled look */
  async (est) => { const G = IS.girl; G.position.set(.5, 0, -.95); G.rotation.y = Math.PI; anim(G, "mx-kneeling_down"); faceExpr(G, "surprise", 2600); IS.book.visible = false; IB.spread = 0; IB.title = 0; IB.quote = 0; drawIBook();
    dolly([1.35, .42, -1.55], [.45, .45, -2.6], [1.15, .5, -1.75], [.45, .5, -2.6], est * .3); creakSound();
    tween(1300, k => { IS.lid.rotation.x = -.12 - 1.5 * (1 - Math.pow(1 - k, 3)) + Math.sin(k * Math.PI * 3) * .04 * (1 - k); });
    if (!IS.chestGlow){ IS.chestGlow = new THREE.PointLight(0xffc25a, 0, 3.5, 2); IS.chestGlow.position.set(.5, .75, -2.45); IS.attic.add(IS.chestGlow); }
    tween(1400, k => { IS.chestGlow.intensity = k * 2.4; IS.chestHalo.material.opacity = k * .9; IS.chestSparks.material.opacity = k; });
    await sleep(est * .28);
    dolly([1.15, 1.4, -.2], [.5, .3, -2.4], [1.0, 1.25, -.4], [.5, .35, -2.45], est * .2); anim(G, "mx-picking_up"); faceExpr(G, "happy"); await sleep(est * .2);
    const B = IS.book; B.position.set(.45, 0, -1.95); B.rotation.y = Math.PI / 2 * 0; B.visible = true; IS.bookHinge.rotation.z = -Math.PI + .03; puffAt(new THREE.Vector3(.45, .1, -1.95), 10, 0xd9cdb5, .5);
    dolly([1.15, .75, -1.55], [.45, .05, -1.95], [.95, .62, -1.65], [.45, .05, -1.95], 1600);
    await tween(1400, k => IS.bookHinge.rotation.z = -Math.PI + .03 + (Math.PI - .03) * (1 - Math.pow(1 - k, 3))); await ib("title", 900); await sleep(est * .08);
    dolly([1.2, .9, -2.1], [.5, .78, -.95], [1.1, .88, -2.0], [.5, .8, -.95], est * .25); faceExpr(G, "think", 3000); anim(G, "mx-shrugging");
    const ws = wingsOf(IS.algo); await tween(700, k => ws.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * Math.sin(k * Math.PI) * .6)); },
  /* 5: the first sentence writes itself on the right page */
  async (est) => { dolly([.68, .66, -1.72], [.66, .05, -1.98], [.67, .5, -1.84], [.66, .05, -1.98], est * .9); IB.quote = 0; await sleep(400); await tween(est * .72, k => { IB.quote = k; drawIBook(); }); },
  /* 6: the page curls over, sketches and a folded map; the map lifts out and opens on the floor */
  async (est) => { dolly([.95, .72, -1.4], [.45, .05, -1.98], [.9, .66, -1.48], [.45, .05, -1.98], 1600); IS.pageG.visible = true; IS.curlPage(0);
    await tween(1200, k => { IS.curlPage(k); if (k > .5 && !IB.spread){ IB.spread = 1; drawIBook(); } }); IS.pageG.visible = false;
    await sleep(est * .22); dolly([.75, .5, -1.7], [.66, .05, -1.98], [.72, .42, -1.78], [.66, .05, -1.98], est * .18); await sleep(est * .18);
    const M = IS.mapDim, R = IS.mapF; mapFold(0, 0); R.visible = true; const q = new THREE.Vector3(M.MW / 4, 0, -M.MD / 4);
    const from = new THREE.Vector3(.66, .1, -1.98).sub(q), to = new THREE.Vector3(M.x0, .012, M.z0); R.position.copy(from); R.rotation.y = 0;
    const G = IS.girl; G.position.set(-1.0, 0, -1.65); G.rotation.y = 0; anim(G, "mx-male_sitting_pose"); faceExpr(G, "happy");
    dolly([.6, 1.1, .5], [-.3, .1, -.9], [.3, 1.25, 1.0], [-1.0, .05, -.4], 1800); await tween(1100, k => { R.position.lerpVectors(from, to, k * k * (3 - 2 * k)); R.position.y += Math.sin(k * Math.PI) * .35; R.rotation.y = Math.sin(k * Math.PI) * .15; });
    IS.book.visible = false; SFX.pop && SFX.pop(); await tween(900, k => mapFold(0, k * k * (3 - 2 * k))); await tween(900, k => mapFold(k * k * (3 - 2 * k), 1)); },
  /* 7: the red line runs island to island → the chest drawing */
  async (est) => { const M = IS.mapDim; const wp = (px, py) => [M.x0 + px / 1024 * M.MW, .03, M.z0 - M.MD / 2 + py / 1400 * M.MD]; IB.route = 0; IB.x = 0;
    await tween(est * .62, k => { IB.route = k; drawIBook(); const seg = k * 12, i = Math.min(11, Math.floor(seg)), f = seg - i; const a = MAP13[i], b = MAP13[i + 1]; const p = wp(a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f);
      IV.goalP.set(p[0] + .12, .62, p[2] + .5); IV.goalL.set(p[0], 0, p[2]); IV.k = 2.2; });
    const e = wp(MAP13[12][1], MAP13[12][2]); icam([e[0] + .05, .38, e[2] + .28], [e[0], 0, e[2]], false, .6); faceExpr(IS.girl, "surprise", 3500); await tween(1100, k => { IB.x = k; drawIBook(); }); SFX.good && SFX.good(); },
  /* 8: Algo lands on the map; smug */
  async (est) => { const M = IS.mapDim, al = IS.algo; const from = al.getWorldPosition(new THREE.Vector3()); al.parent.remove(al); IS.attic.add(al); al.position.copy(from); al.rotation.set(0, .6, 0);
    const to = new THREE.Vector3(M.x0 + M.MW / 2, .015, M.z0); dolly([M.x0 + .6, .95, M.z0 + 1.6], [M.x0 + .6, .25, M.z0], [M.x0 + .6, .85, M.z0 + 1.35], [M.x0 + .6, .25, M.z0], 1400); flap(al, 800);
    await tween(800, k => { al.position.lerpVectors(from, to, k); al.position.y += Math.sin(k * Math.PI) * .7; }); const ws = wingsOf(al); await tween(400, k => ws.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * k * 1.2));
    await sleep(est * .35); dolly([M.x0 + .95, .62, M.z0 + 1.1], [to.x, .3, to.z], [M.x0 + .9, .58, M.z0 + .95], [to.x, .3, to.z], est * .4); ws.forEach(w => w.rotation.z = 0); await tween(500, k => { al.rotation.y = .6 - k * .6; al.rotation.x = -k * .25; }); },
  /* 9: to the round window: but how? */
  async (est) => { anim(IS.girl, "idle"); faceExpr(IS.girl, "think"); IS.girl.position.set(-1.0, 0, -1.65); icam([-1.6, 1.45, 3.4], [0, 1.6, -6], true); walkTo(IS.girl, -.2, -4.9, est * .55).then(() => anim(IS.girl, "mx-thinking")); await sleep(est * .5); icam([0, 2.1, -3.6], [0, 2.05, -6], false, .45); },
  /* 10: the pier at sunset; book → horizon */
  async (est) => { setIntroSet("B"); IS.algo.rotation.set(0, -.7, 0); icam([405.5, 3.4, 4.5], [399.5, 2.2, -6], true); icam([404.2, 3.0, 2.2], [399.8, 2.3, -5], false, .25); IS.ship.position.set(24, 0, -70); IS.ship.visible = false;
    await sleep(est * .55); icam([399.1, 2.85, 1.4], [400.8, 2.4, -40], false, .5); },
  /* 11: Algo: me too → horn → the post boat rounds the lighthouse */
  async (est) => { IS.crab.visible = false; const kp = IS.girlB.getWorldPosition(new THREE.Vector3()); icam([kp.x - .35, kp.y + 1.45, kp.z - 2.3], [kp.x, kp.y + 1.25, kp.z], true); const al = IS.algoB, ws = wingsOf(al);
    await sleep(est * .3); if (ws[0]) await tween(500, k => ws[0].rotation.z = k * 1.6); await sleep(500); if (ws[0]) ws[0].rotation.z = 0;
    hornSound(); IS.ship.visible = true; IS.ship.position.set(24, 0, -70); IS.ship.rotation.y = -.9; icam([398, 3.2, 5], [414, 3, -55], false, .4); tween(6000, k => { IS.ship.position.x = 24 - k * 18; IS.ship.position.z = -70 + k * 20; });
    await sleep(900); anim(IS.girlB, "jump"); faceExpr(IS.girlB, "surprise", 900); if (al) flap(al, 900); await sleep(1000); anim(IS.girlB, "mx-waving"); faceExpr(IS.girlB, "happy", 4000); await sleep(2200); anim(IS.girlB, "idle"); }
];


/* ===================================================================================
   EXTRA CONTENT: ada gezisi, lonca bulmacaları, yıldız gecesi, hırsız gecesi
   =================================================================================== */

/* ---------------- A. walking around the town ---------------- */
const WALK = window.__WALK = { on:false, hero:null, mixer:null, target:null, npcs:[], keys:{}, cur:null, busy:false, marks:[] };
const HOME_GRASS = [[1.8, .7], [4.8, .6], [15, .55], [16.2, 0], [16.6, -2.3], [12, -4.1], [6, -4.2], [1.6, -3.1], [.9, -.6]];
function inPoly(p, poly){ let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++){ const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > p.y) !== (yj > p.y) && p.x < (xj - xi) * (p.y - yi) / (yj - yi) + xi) c = !c; } return c; }
const walkable = p => inPoly(p, HOME_GRASS) || (p.x > 5 && p.x < 15 && p.y > .3 && p.y < 1.08);
const toMapS = v => ({ x:v.x / K + 9, y:-v.z / K + 7.5 });
function heroName(){ return (HEROES[PLAYER.h] || HEROES.kiz1).n; }
function animChar(o, n){ const mx = new THREE.AnimationMixer(o); o.userData.mx = mx; o.userData.clips = (MODELS[n] && MODELS[n].anims) || []; return mx; }
function play(o, name){ const c = THREE.AnimationClip.findByName(o.userData.clips || [], name); if (!c) return; const a = o.userData.mx.clipAction(c); if (o.userData.cur === a) return; if (o.userData.cur) o.userData.cur.fadeOut(.2); a.reset().fadeIn(.2).play(); o.userData.cur = a; }
function bangSprite(){ const cv = document.createElement("canvas"); cv.width = cv.height = 128; const x = cv.getContext("2d"); x.fillStyle = "#FFB648"; x.strokeStyle = "#5a3418"; x.lineWidth = 8; x.beginPath(); x.arc(64, 64, 50, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#3a2412"; x.font = "900 80px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("!", 64, 70);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map:new THREE.CanvasTexture(cv), depthTest:false, transparent:true })); s.scale.set(1.1, 1.1, 1); s.renderOrder = 30; return s; }
const NPCS_T = [
  { id:"rifat", n:"mc/character-worker", at:[10.4, .78], face:Math.PI, lines:[
    ["rifat", "Kara yelkenliyi mi soruyorsun? Dün gece ağlarımın yanından geçti. Feneri sönüktü, yelkeni kapkaraydı."],
    ["rifat", "Bir tuhaflık daha var. Geçtiği her yerde suya bir şamandıra bırakmış, üstüne de birer harf kazımış: A, B, C…"],
    ["algo", "Harfli şamandıralar! Haritadan sildiği limanların yerine kendi işaretlerini koyuyor."]] },
  { id:"nesrin", n:"mc/character-female-a", at:[12.8, -1.0], face:-.6, lines:[
    ["nesrin", "Sabah fırına şapkası gözüne kadar inik bir adam geldi. Ekmeğin parasını verirken sıfırları kullanmadı. \"Ekmek ne kadar?\" dedi, \"20 lira\" dedim, \"Hmm demek 2 lira\" dedi. 20 lira verdi bana ama 20'nin sıfırının üstünü karalamıştı."],
    ["nesrin", "Giderken cebinden bu kâğıt düştü. Bak: bir nokta, o noktadan çıkan bir ok. Okun ucu yok, ufka kadar gidiyor."],
    ["meryem", "Bir başlangıç noktası ve hiç bitmeyen bir yol. Hırsız ışınlarla bir iş çeviriyor."]] },
  { id:"husnu", n:"mc/character-male-e", at:[3.4, .5], face:.3, lines:[
    ["husnu", "Ben Büyük Fener’in bekçisiyim, evlat. Kırk yıldır ışığı ben yakarım."],
    ["husnu", "Dün gece biri fenerin merceğini çevirmeye kalkmış. Işık hep fenerden başlar ve tek bir yöne gider. Yönünü değiştirirsen, gemileri yolundan edersin."],
    ["husnu", "Yanıma gelmen iyi oldu. Bu gece sis bastırırsa fener sana emanet. Ben gözlerimi gökyüzünden ayırmayacağım."]] }
];
/* every prop standing on the walkable land becomes an obstacle: its footprint is measured where it meets the ground
   (a palm is blocked at its trunk, not its canopy); long things become a row of circles */
function autoObst(skip){ if (WALK.autoDone) return; WALK.autoDone = true; const G = 1.3, v = new THREE.Vector3(), skipSet = new Set(skip);
  for (const c of [...AMB.folk.map(f => f.o), ...LIFE.chickens, ...LIFE.perch, ...LIFE.fish, ...LIFE.puffs, ...LIFE.foam]) if (c) skipSet.add(c.o || c);
  const consider = (o, depth) => { if (!o.visible || skipSet.has(o) || o.isLight || o.isCamera || o.isSprite || o.isPoints) return;
    const b = new THREE.Box3().setFromObject(o); if (b.isEmpty()) return; const sz = b.getSize(new THREE.Vector3());
    if (b.min.y > G + 1.2 || b.max.y < G + .45) return;
    if ((sz.x > 11 || sz.z > 11) && depth < 3){ for (const ch of o.children) consider(ch, depth + 1); return; }
    if (sz.x > 11 || sz.z > 11) return;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, n = 0; const yCut = Math.max(b.min.y, G - .2) + .9;
    o.updateWorldMatrix(true, true);
    o.traverse(m => { if (!m.isMesh || !m.visible || !m.geometry || !m.geometry.attributes.position) return; const P = m.geometry.attributes.position, st = Math.max(1, Math.floor(P.count / 1500));
      for (let i = 0; i < P.count; i += st){ v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); if (v.y > yCut || v.y < G - .6) continue; n++; if (v.x < x0) x0 = v.x; if (v.x > x1) x1 = v.x; if (v.z < z0) z0 = v.z; if (v.z > z1) z1 = v.z; } });
    if (n < 3) return; const w = x1 - x0, d = z1 - z0; if (Math.max(w, d) < .25) return;
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; if (!walkable(toMapS({ x:cx, z:cz })) && !walkable(toMapS({ x:x0, z:z0 })) && !walkable(toMapS({ x:x1, z:z1 }))) return;
    const shortS = Math.max(.25, Math.min(w, d)), longS = Math.max(w, d), k = Math.max(1, Math.round(longS / shortS)), r = Math.min(2.4, shortS / 2 * .9 + .05);
    for (let i = 0; i < k; i++){ const u = k === 1 ? .5 : (i + .5) / k; const px = w >= d ? x0 + w * u : cx, pz = w >= d ? cz : z0 + d * u;
      if (OBST.some(q => (q.x - px) ** 2 + (q.z - pz) ** 2 < (q.r * .8) ** 2)) continue; OBST.push({ x:px, z:pz, r, auto:true }); } };
  for (const o of sScene.children) consider(o, 0);
  for (let i = OBST.length - 1; i >= 0; i--){ const o = OBST[i]; if (o.auto && WALK.npcs.some(n => n.o && Math.hypot(n.o.position.x - o.x, n.o.position.z - o.z) < 1.8)) OBST.splice(i, 1); }
  window.__autoObst = OBST.filter(o => o.auto).length; }
function walkScene(WC){ WC = WC || WALK1; return new Promise(async done => {
  await toSea(() => {
    const p0 = W(...(WC.start || [8.5, -.4]), 1.3); const h = ichar(heroName(), 3.1); if (!h){ done(); return; } h.position.copy(p0); h.rotation.y = Math.PI; sScene.add(h); WALK.hero = h; animChar(h, heroName()); play(h, "idle");
    WALK.npcs = WC.npcs.map(t => { const o = ichar(t.n, 3.2); const w = W(t.at[0], t.at[1], 1.3); if (o){ o.position.copy(w); o.rotation.y = t.face; sScene.add(o); animChar(o, t.n); play(o, "idle"); }
      const b = bangSprite(); b.position.copy(w).add(new THREE.Vector3(0, 3.1, 0)); sScene.add(b); return { ...t, o, b, w, done:false }; });
    if (ISLAND === 1 && MODELS["ft/stall-red"]){ const st = model("ft/stall-red", { h:3 }); const w = W(13.25, -1.3, 1.3); st.position.copy(w); st.rotation.y = .4; sScene.add(st); }
    sView.goalP.copy(p0).add(new THREE.Vector3(-6, 15, -19)); sView.goalL.copy(p0).add(new THREE.Vector3(0, 1, 0)); sView.pos.copy(sView.goalP); sView.look.copy(sView.goalL); sView.k = 3;
    try { autoObst([h, ...WALK.npcs.map(n => n.o), ...WALK.npcs.map(n => n.b), ...(WALK.marks || [])]); } catch(e){ console.warn("autoObst", e); }
    $("#book").hidden = false; });
  document.body.classList.add("walking"); setObj(WC.obj); MUSIC.play("town");
  book(WC.book[0], WC.book[1], 0, "Yürümek için gitmek istediğin yere dokun ya da ok tuşlarını kullan. Ünlemli kişilerin yanına git.");
  WALK.on = true;
  await talkAll(WC.intro);
  toast("Yürümek için gitmek istediğin yere dokun", "", 3000);
  WALK.finish = async () => { WALK.on = false; await talkAll(WC.outro);
    document.body.classList.remove("walking"); MUSIC.play("table"); await toTable(); sScene.remove(WALK.hero); WALK.npcs.forEach(n => { if (n.o) sScene.remove(n.o); sScene.remove(n.b); }); WALK.hero = null; if (ALGO.o) ALGO.o.visible = false; done(); };
}); }
const WALK1 = { get npcs(){ return NPCS_T; }, obj:"Kasabada hırsızı soruştur", book:["Kasabalıyla konuş", ["Balıkçı Rıfat (rıhtımda)", "Fırıncı Nesrin (çarşıda)", "Hüsnü Dede (batı kıyısında)"]],
  intro:[["meryem", "Rotayı çizmeden önce kasabaya in. Hırsızı gören olmuş mu, bir sor bakalım."], ["algo", "Ünlemli olanlar konuşmak istiyor. Hadi, ayaklarını kullan!"]],
  outro:[["algo", "Üç ipucu topladık: harfli şamandıralar, ucu sonsuza giden bir ok ve çevrilmeye çalışılan bir fener."], ["meryem", "Hepsi haritayla ilgili. Loncaya dönüyoruz; posta teknesinin rotasını çizme zamanı."]] };
/* tap-to-walk finds its way around houses, stalls, barrels and people (A* on a .6 grid) */
window.__walkPath = (a, b) => walkPath(a, b);
function walkPath(from, to){ const C = Math.max(.6, Math.max(Math.abs(from.x - to.x), Math.abs(from.z - to.z)) / 160), free = (x, z) => { const q = new THREE.Vector3(x, from.y, z); return walkable(toMapS(q)) && !blocked(q, 1.0) && !WALK.npcs.some(n => n.o && n.o.position.distanceTo(q) < 1.55); };
  const x0 = Math.min(from.x, to.x) - 14, z0 = Math.min(from.z, to.z) - 14, W_ = Math.ceil((Math.abs(from.x - to.x) + 28) / C), H_ = Math.ceil((Math.abs(from.z - to.z) + 28) / C);
  if (W_ * H_ > 160000) return null; const idx = (i, j) => j * W_ + i, cx = x => Math.round((x - x0) / C), cz = z => Math.round((z - z0) / C), px = i => x0 + i * C, pz = j => z0 + j * C;
  const ok = new Int8Array(W_ * H_).fill(-1); const isFree = (i, j) => { if (i < 0 || j < 0 || i >= W_ || j >= H_) return false; const k = idx(i, j); if (ok[k] < 0) ok[k] = free(px(i), pz(j)) ? 1 : 0; return ok[k] === 1; };
  const si = cx(from.x), sj = cz(from.z); let ti = cx(to.x), tj = cz(to.z);
  if (!isFree(ti, tj)){ let best = null; for (let r = 1; r < 12 && !best; r++) for (let di = -r; di <= r; di++) for (let dj = -r; dj <= r; dj++){ if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue; if (isFree(ti + di, tj + dj)){ const d = di * di + dj * dj; if (!best || d < best[2]) best = [ti + di, tj + dj, d]; } } if (!best) return null; ti = best[0]; tj = best[1]; }
  const g = new Float32Array(W_ * H_).fill(1e9), par = new Int32Array(W_ * H_).fill(-1), open = [[0, si, sj]]; g[idx(si, sj)] = 0; const hh = (i, j) => Math.hypot(i - ti, j - tj); let found = false, guard = 0;
  const push = e => { open.push(e); let k = open.length - 1; while (k){ const p = (k - 1) >> 1; if (open[p][0] <= open[k][0]) break; [open[p], open[k]] = [open[k], open[p]]; k = p; } };
  const pop = () => { const top = open[0], last = open.pop(); if (open.length){ open[0] = last; let k = 0; for (;;){ const l = 2 * k + 1, r = l + 1; let m = k; if (l < open.length && open[l][0] < open[m][0]) m = l; if (r < open.length && open[r][0] < open[m][0]) m = r; if (m === k) break; [open[m], open[k]] = [open[k], open[m]]; k = m; } } return top; };
  while (open.length && guard++ < 150000){ const [, i, j] = pop();
    if (i === ti && j === tj){ found = true; break; } const gi = g[idx(i, j)];
    for (const [di, dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){ const ni = i + di, nj = j + dj; if (!isFree(ni, nj) && !(ni === si && nj === sj)) continue; if (di && dj && (!isFree(i + di, j) || !isFree(i, j + dj))) continue;
      const ng = gi + (di && dj ? 1.414 : 1), k = idx(ni, nj); if (ng < g[k]){ g[k] = ng; par[k] = idx(i, j); push([ng + hh(ni, nj), ni, nj]); } } }
  if (!found) return null; const pts = []; for (let k = idx(ti, tj); k >= 0 && k !== idx(si, sj); k = par[k]) pts.push(new THREE.Vector3(px(k % W_), from.y, pz(Math.floor(k / W_)))); pts.reverse();
  const los = (a, b) => { const n = Math.ceil(a.distanceTo(b) / .3); for (let k = 1; k < n; k++){ const q = a.clone().lerp(b, k / n); if (!free(q.x, q.z)) return false; } return true; };
  const out = []; let cur = from.clone(); let k = 0; while (k < pts.length){ let far = k; for (let m = pts.length - 1; m > k; m--) if (los(cur, pts[m])){ far = m; break; } out.push(pts[far]); cur = pts[far]; k = far + 1; }
  return out; }
function walkUpdate(dt, t){
  if (!WALK.hero) return; const h = WALK.hero; h.userData.mx.update(dt); for (const n of WALK.npcs){ if (n.o) n.o.userData.mx.update(dt); n.b.position.y = n.w.y + 4.2 + Math.sin(t * 3) * .15; n.b.visible = !n.done; }
  let v = null; const k = WALK.keys; if (WALK.on && !busy && (k.ArrowUp || k.ArrowDown || k.ArrowLeft || k.ArrowRight || k.w || k.a || k.s || k.d)){ v = new THREE.Vector3((k.ArrowLeft || k.a ? 1 : 0) - (k.ArrowRight || k.d ? 1 : 0), 0, (k.ArrowUp || k.w ? 1 : 0) - (k.ArrowDown || k.s ? 1 : 0)); WALK.target = null; }
  else if (WALK.target && WALK.on && !busy){ if (WALK.pathFor !== WALK.target){ WALK.pathFor = WALK.target; WALK.path = walkPath(h.position, WALK.target); }
    const goal = WALK.path && WALK.path.length ? WALK.path[0] : WALK.target; v = goal.clone().sub(h.position); v.y = 0;
    if (v.length() < Math.max(.3, dt * 8)){ if (WALK.path && WALK.path.length > 1){ WALK.path.shift(); v = WALK.path[0].clone().sub(h.position); v.y = 0; } else { WALK.target = null; WALK.path = null; v = null; } } }
  if (v && v.lengthSq() > 0){ const far = WALK.target ? v.length() > 9 : !!WALK.keys.Shift; v.normalize(); const spd = far ? 7.2 : 4.2; const step = spd * dt; const ok = q => walkable(toMapS(q)) && !blocked(q) && !WALK.npcs.some(n => n.o && n.o.position.distanceTo(q) < 1.4) && !AMB.folk.some(f => f.o && f.o.visible && f.o.position.distanceTo(q) < 1.2); let np = h.position.clone().addScaledVector(v, step); if (!ok(np)){ const a = h.position.clone().add(new THREE.Vector3(v.x * step, 0, 0)), b = h.position.clone().add(new THREE.Vector3(0, 0, v.z * step)); np = Math.abs(v.x) > .2 && ok(a) ? a : Math.abs(v.z) > .2 && ok(b) ? b : null;
      if (!np){ const sd = WALK.steer || 1; for (const ang of [.5, -.5, 1, -1, 1.5, -1.5]){ const r = v.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), ang * sd); const q = h.position.clone().addScaledVector(r, step); if (ok(q)){ np = q; v.copy(r); WALK.steer = Math.sign(ang * sd); break; } } } } else WALK.steer = 0;
    if (np){ const ry = Math.atan2(v.x, v.z); let dr = ry - h.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); h.rotation.y += dr * Math.min(1, dt * 12); h.position.copy(np); play(h, far ? "run" : "walk"); if (h.userData.cur) h.userData.cur.timeScale = far ? 1.05 : 1.15; LIFE.dustT -= dt; if (LIFE.dustT < 0 && LIFE.puffs.length){ LIFE.dustT = .14; puff(h.position.clone().setY(1.45)); } } else { WALK.target = null; play(h, "idle"); } }
  else play(h, "idle");
  algoUpdate(dt, t, h, !!(h.userData.cur && h.userData.cur._clip.name !== "idle"));
  const tn = WALK.talkNpc; if (tn){ const mid = h.position.clone().lerp(tn.o.position, .5); sView.goalP.copy(mid).add(new THREE.Vector3(-4, 7.5, -10)); sView.goalL.copy(mid).add(new THREE.Vector3(0, 2.6, 0)); } else { sView.goalP.copy(h.position).add(new THREE.Vector3(-6, 15, -19)); sView.goalL.copy(h.position).add(new THREE.Vector3(0, 1, 0)); }
  if (WALK.on && !busy && !WALK.busy) for (const n of WALK.npcs){ if (n.done || !n.o) continue; if (n.o.position.distanceTo(h.position) < 3.2 * K / 7){ WALK.busy = true; WALK.target = null; play(h, "idle");
      h.rotation.y = Math.atan2(n.o.position.x - h.position.x, n.o.position.z - h.position.z); n.o.rotation.y = Math.atan2(h.position.x - n.o.position.x, h.position.z - n.o.position.z); play(n.o, "idle");
      n.o.userData.sy = n.o.scale.y; WALK.talkNpc = n; (async () => { await talkAll(n.lines); WALK.talkNpc = null; n.done = true; play(n.o, "idle"); SFX.good(); const c = WALK.npcs.filter(q => q.done).length; bookNow(c); WALK.busy = false; if (c === WALK.npcs.length) WALK.finish(); })(); break; } }
}
addEventListener("keydown", e => { if (WALK.on){ WALK.keys[e.key] = true; if (e.key.startsWith("Arrow")) e.preventDefault(); } });
addEventListener("keyup", e => { WALK.keys[e.key] = false; });
function walkClick(e){ const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, sCam);
  const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.3), v = new THREE.Vector3(); if (!ray.ray.intersectPlane(pl, v)) return; const m = toMapS(v);
  if (lifeClick(v)) return; if (!walkable(m)){ fishJump(new THREE.Vector3(v.x, 0, v.z)); if (!LIFE.toldSea){ LIFE.toldSea = true; toast("Oraya yürüyemezsin, deniz var! Ama bak, bir balık zıpladı.", "", 2200); } return; } WALK.target = v; ripple(m.x, m.y, 0xffe9a0, .4, .6); }

/* ---------------- symbols: [AB], [AB, AB doğrusu ---------------- */
function symDraw(x, cx, cy, L, kind, size, color = "#3a2412"){
  x.save(); x.font = `800 ${size}px 'Baloo 2', sans-serif`; x.fillStyle = color; x.strokeStyle = color; x.textAlign = "center"; x.textBaseline = "middle";
  const txt = kind === "seg" ? "[" + L + "]" : kind === "ray" ? "[" + L : L; x.fillText(txt, cx, cy);
  if (kind === "line"){ const w = x.measureText(L).width, y = cy - size * .62, a = cx - w / 2 - 4, b = cx + w / 2 + 4; x.lineWidth = Math.max(2, size / 14); x.beginPath(); x.moveTo(a, y); x.lineTo(b, y); x.stroke();
    const h = size * .16; x.beginPath(); x.moveTo(a + h, y - h * .8); x.lineTo(a, y); x.lineTo(a + h, y + h * .8); x.moveTo(b - h, y - h * .8); x.lineTo(b, y); x.lineTo(b - h, y + h * .8); x.stroke(); }
  x.restore(); }
function ek(L, back, front){ return "’" + ("AIOUK".includes(L) ? back : front); }
function symName(kind){ return kind === "seg" ? "doğru parçası" : kind === "ray" ? "ışın" : "doğru"; }
async function symbolTask(){
  clearBoard();
  const ORDER = [{ L:"AC", kind:"seg", a:"A", b:"C" }, { L:"CB", kind:"ray", a:"C", b:"B" }, { L:"AB", kind:"line", a:"A", b:"B" }];
  let stage = 0; const card = temp(ink({ t:"symcard", p:{ x:13.2, y:14.7 }, items:ORDER, cur:0, color:COL.ink }));
  book("Defterin şifresi", ["[AC] çiz.", "[CB çiz.", "AB doğrusunu çiz."], 0, "Köşeli parantez [ ] çizginin o harfte bittiğini gösterir. Parantez olmayan taraf sonsuza gider.");
  setObj("Sembolleri haritaya çiz"); allow(["ruler"], ["seg", "ray", "line"], "ruler"); TOOLS.mode = "seg"; selectTool("ruler");
  const nextStage = async () => { stage++; card.cur = stage; inkDirty = true; bookNow(stage); SFX.good();
    if (stage === 3){ allow([]); await talkAll([["meryem", "Üçü de doğru! Köşeli parantez çizginin bittiği yeri gösterir. Parantez yoksa o taraf sonsuza gider."],
      ["meryem", "Bir de şunu bil: bütün bu noktalar ve çizgiler bu dümdüz kâğıdın üstünde. Her yöne sonsuza uzanan dümdüz yüzeye düzlem denir. Haritamız da denizin bir düzlemdeki resmi."],
      ["algo", "Yandık! Hırsız defterin bir sayfasındaki sembolleri karıştırmış. Hangi çizgi hangi sembol, artık belli değil!"],
      ["narr", "Ama bu nasıl olabilirdi? Defter bir an bile elimden çıkmamıştı ki…"],
      ["algo", "Çıktı! Rıhtımda sana çarpan şapkalı adamı unuttun mu? Defteri yerden o aldı, sayfalarını da o karıştırdı!"],
      ["narr", "Şapkası gözüne kadar inikti… Tıpkı Fırıncı Nesrin’in anlattığı adam gibi!"],
      ["meryem", "Demek Sıfır Hırsızı’yla burun buruna gelmişsin. O birkaç saniye ona yetmiş. Üzülme, sembolleri birlikte yerine koyacağız."]]); TASK && TASK.finish(); } };
  const wrongKind = (want, got) => got === "seg" ? `Bu bir doğru parçası oldu: iki ucu da kapalı. ${want === "line" ? "Sembolün üstünde çift yönlü ok var; doğru iki yana da sonsuza gider." : "Sembolde sağda parantez yok; o taraf sonsuza gitmeli."}`
    : got === "line" ? `Bu bir doğru oldu: iki yana da sonsuza gidiyor. ${want === "seg" ? "Köşeli parantez iki tarafta da var; iki ucu da kapalı olmalı." : "Solda köşeli parantez var; o taraf kapalı olmalı."}`
    : `Bu bir ışın oldu. ${want === "seg" ? "[AC] iki ucunda da parantez var; ışın değil." : "Üstteki çift yönlü ok iki yana da sonsuz demek."}`;
  const p = setTask({
    rayFromAt(q){ let best = null, bd = 9; for (const k of ["A", "B", "C"]){ const d = dist(q, POINTS[k]); if (d < bd){ bd = d; best = { x:POINTS[k].x, y:POINTS[k].y, key:k }; } } return best; },
    async onSeg(a, b, kind, k1, k2){ if (stage > 2) return; const W = ORDER[stage]; const o = seg(a, b, kind === W.kind ? COL.blue : COL.grey, kind);
      const keysOk = [k1, k2].sort().join() === [W.a, W.b].sort().join();
      if (kind === W.kind && keysOk){ temp(o); await nextStage(); return; }
      SFX.bad(); toast(!keysOk ? `Sembolde ${W.a} ve ${W.b} harfleri var. O iki noktayı kullan.` : wrongKind(W.kind, kind), "bad", 4200); await sleep(1300); fadeInk(o, 400); },
    async onRay(a, b){ if (stage > 2) return; const W = ORDER[stage]; const o = seg(a, b, COL.gold, "ray");
      if (W.kind !== "ray"){ SFX.bad(); toast(wrongKind(W.kind, "ray"), "bad", 4200); await sleep(1300); fadeInk(o, 400); return; }
      const T = POINTS[W.b], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, v = { x:T.x - a.x, y:T.y - a.y }, perp = Math.abs(v.x * dy - v.y * dx) / L, proj = (v.x * dx + v.y * dy) / L;
      const thru = (from, P0) => { const v = { x:P0.x - from.x, y:P0.y - from.y }; return (v.x * dx + v.y * dy) / L > 0 && Math.abs(v.x * dy - v.y * dx) / L < .3; };
      if (a.key === W.b && thru(a, POINTS[W.a])){ SFX.bad(); toast(`Bu [${W.b}${W.a} ışını oldu! Köşeli parantez hangi harfin önündeyse ışın oradan başlar: [${W.a}${W.b}, ${W.a}${ek(W.a, "dan", "den")} başlar ve ${W.b}${ek(W.b, "dan", "den")} geçer.`, "bad", 5200); await sleep(1500); fadeInk(o, 400); return; }
      if (a.key !== W.a){ SFX.bad(); toast(`Işın ${W.a} noktasından başlamalı. Cetveli ${W.a}${ek(W.a, "ya", "ye")} yakın tutarak başla.`, "bad", 3800); await sleep(1200); fadeInk(o, 400); return; }
      if (!(proj > 0 && perp < .3)){ SFX.bad(); toast(`Işın ${W.b} noktasının üstünden geçmeli.`, "bad", 3200); await sleep(1100); fadeInk(o, 400); return; }
      temp(o); await nextStage(); }
  });
  await p; }
async function symbolTaskAll(){ return parts([symbolTask, symbolPuzzle, async () => {
  await talkAll([["algo", "Bir sayfa daha karışmış! Bunda da başka işaretler var."], ["meryem", "Doğruları büyük harfle değil, d ya da e gibi küçük bir harfle de adlandırabiliriz. Bir doğru parçasının uzunluğunu yazarken de iki dik çizgi arasına alırız."]]);
  await symbolPage2(); await talk("meryem", "Tamam! Dik, paralel, uzunluk ve yarıçap. Defter artık eksiksiz."); }]);
}
function symbolPuzzle(){ return new Promise(res => {
  const U = puzzleBox("Karışan semboller", "Hırsız sembolleri karıştırmış. Her çizimin altındaki doğru sembole dokun."); const { cv, ctx:x, info, row } = U;
  const F = [{ kind:"ray", P:"L", Q:"K", ans:1, opts:[["KL", "ray"], ["LK", "ray"], ["KL", "line"]] }, { kind:"seg", P:"R", Q:"S", ans:0, opts:[["RS", "seg"], ["RS", "ray"], ["RS", "line"]] }, { kind:"line", P:"M", Q:"N", ans:1, opts:[["MN", "seg"], ["MN", "line"], ["MN", "ray"]] }];
  const got = [null, null, null];
  const H = hinter([[{ t:"Çizgilerin uçlarına bak. Nokta ile biten uç kapalıdır, okla biten uç sonsuza gider." },
    { t:"Köşeli parantez kapalı ucu gösterir. Işında parantez, ışının başladığı harfin önüne gelir." },
    { t:"Doğru cevapların çerçevesini kesikli çizgiyle gösterdim.", show:true }]]);
  const box = (i, j) => ({ x:i * 240 + 22 + j * 68, y:330, w:62, h:58 });
  const draw = () => { paperFill(x, 720, 460);
    F.forEach((f, i) => { const ox = i * 240; x.strokeStyle = "rgba(90,60,30,.25)"; x.lineWidth = 2; x.strokeRect(ox + 10, 14, 220, 400);
      const p = { x:ox + 60, y:170 }, q = { x:ox + 170, y:170 }; x.strokeStyle = "#1f4e8c"; x.fillStyle = "#1f4e8c"; x.lineWidth = 5; x.lineCap = "round";
      const arrow = (pt, dir) => { x.beginPath(); x.moveTo(pt.x, pt.y); x.lineTo(pt.x - dir * 16, pt.y - 10); x.lineTo(pt.x - dir * 16, pt.y + 10); x.closePath(); x.fill(); };
      if (f.kind === "seg"){ x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
      if (f.kind === "line"){ x.beginPath(); x.moveTo(ox + 22, 170); x.lineTo(ox + 218, 170); x.stroke(); arrow({ x:ox + 222, y:170 }, 1); arrow({ x:ox + 18, y:170 }, -1); }
      if (f.kind === "ray"){ /* starts at the right point, goes left through the left point */ x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(ox + 22, 170); x.stroke(); arrow({ x:ox + 18, y:170 }, -1); }
      x.fillStyle = "#3a2412"; for (const pt of [p, q]){ x.beginPath(); x.arc(pt.x, pt.y, 8, 0, 7); x.fill(); }
      x.font = "800 34px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.fillText(f.kind === "ray" ? f.Q : f.P, p.x, p.y + 44); x.fillText(f.kind === "ray" ? f.P : f.Q, q.x, q.y + 44);
      x.font = "700 22px 'Baloo 2', sans-serif"; x.fillStyle = "#6b5440"; x.fillText(`${i + 1}. çizim`, ox + 120, 50);
      f.opts.forEach(([L, k], j) => { const b = box(i, j); const sel = got[i] === j, ok = sel && j === f.ans;
        x.fillStyle = ok ? "#cfe8c0" : sel ? "#f3c9bd" : "#fff4dc"; x.strokeStyle = ok ? "#2f8f4e" : sel ? "#b5422e" : "#c9a364"; x.lineWidth = 3; x.beginPath(); x.roundRect ? x.roundRect(b.x, b.y, b.w, b.h, 10) : x.rect(b.x, b.y, b.w, b.h); x.fill(); x.stroke();
        if (H.ghost && j === f.ans && !ok){ x.save(); x.setLineDash([6, 6]); x.strokeStyle = "#1f4e8c"; x.strokeRect(b.x - 5, b.y - 5, b.w + 10, b.h + 10); x.restore(); }
        symDraw(x, b.x + b.w / 2, b.y + b.h / 2 + 6, L, k, 26); });
      if (got[i] === f.ans){ x.fillStyle = "#2f8f4e"; x.font = "800 22px 'Baloo 2', sans-serif"; x.fillText("✓ " + symName(f.kind), ox + 120, 300); } });
    info.textContent = `Doğru eşleşen: ${got.filter((g, i) => g === F[i].ans).length} / 3`; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++){ const b = box(i, j); if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h){
      if (got[i] === F[i].ans) return; got[i] = j; draw();
      if (j === F[i].ans){ SFX.good(); } else { SFX.bad(); H.fail(); const f = F[i], [L, k] = f.opts[j];
        toast(k !== f.kind ? `Bu sembol bir ${symName(k)}. Çizime bak: ${f.kind === "seg" ? "iki ucu da noktayla bitiyor." : f.kind === "line" ? "iki ucunda da ok var." : "bir ucu noktada bitiyor, öbür ucu okla sonsuza gidiyor."}` : `Harflerin sırası önemli! Işın ${f.P} noktasından başlıyor, o yüzden parantez ${f.P}${ek(f.P, "nın", "nin")} önüne gelir.`, "bad", 4600); }
      if (got.every((g, k) => g === F[k].ans)){ SFX.win(); info.textContent = "Bütün semboller yerine oturdu!"; cv.onpointerdown = null; setTimeout(() => { U.close(); res(); }, 1800 / (window.__speed || 1)); }
      return; } } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { box:(i, j) => box(i, j), F }; }).then(async () => {
  await talkAll([["meryem", "Harika! Sembolü okuyan, haritayı da okur. Defterine yazdım: iki yanı köşeli parantezli AB doğru parçası, tek parantezli AB ışın, üstünde çift yönlü ok olan AB ise doğru."]]); }); }

/* ===================================================================================
   OUTCOME PASS: nokta, |AB|, d doğrusu, ⊥, //, r, daire, çap, açı, çizgeç, uzunluk taşıma,
   tek dikme, uzaklık, eşit/farklı dikmeler, eşit uzaklıkla paralel
   =================================================================================== */
function quayTo(a, p){ const dy = p.y - a.y; if (dy > -.05) return null; const t = (1 - a.y) / dy; let bx = a.x + (p.x - a.x) * t; if (bx < 5 || bx > 15) return null;
  let ang = Math.atan2(a.y - 1, bx - a.x) * 180 / Math.PI; if (Math.abs(ang - 90) < 3.5){ ang = 90; bx = a.x; } return { b:{ x:bx, y:1 }, ang, len:Math.hypot(bx - a.x, a.y - 1) }; }

/* after the first sailor: try a second perpendicular from the same point */
function onlyOnePerp(X){
  book("Bir dikme daha?", ["Aynı tayfadan rıhtıma başka bir dikme çizmeyi dene."], 0, "Gönyenin bir dik kenarını rıhtıma çakıştır. Öbür dik kenarı tayfadan geçiyorsa çizdiğin çizgi dikmedir.");
  setObj("Aynı noktadan ikinci bir dikme çizilebilir mi?"); allow(["square"], null, "square");
  return setTask({ squareFrom:X, squareTo:quayTo,
    async onSquare(a, b, ang, len){ allow([]); const o = temp(seg(a, b, ang === 90 ? COL.green : COL.grey, "seg", { dash:[10, 8] }));
      if (ang === 90){ SFX.good(); await talk("meryem", "Gönye seni yine aynı noktaya indirdi, değil mi? Ne kadar denesen de değişmez: bir noktadan bir doğruya yalnız bir dikme çizilebilir."); }
      else { SFX.bad(); await talk("meryem", `Bu çizgi rıhtımla ${Math.round(ang > 90 ? 180 - ang : ang)} derecelik bir açı yapıyor; dik değil, yani dikme değil. Dik inen tek bir yol var: bir noktadan bir doğruya yalnız bir dikme çizilebilir.`); }
      fadeInk(o, 600); this.finish(); } }); }

/* after the third sailor: distance, equal / different perpendiculars, ⊥ and the angle */
async function perpWrapUp(){
  const H = { x:9.5, y:1 }, Rq = { x:11.5, y:1 };
  temp(txt("T", 9.5 + .3, 3.2 + .35, { size:46, italic:false, color:COL.red })); temp(txt("H", H.x - .55, H.y + .45, { size:46, italic:false, color:COL.green })); temp(dotI(Rq.x, Rq.y, COL.green, 8)); temp(txt("R", Rq.x + .2, Rq.y + .45, { size:46, italic:false, color:COL.green }));
  temp(txt("∠THR = 90°", 11.6, 2.5, { size:44, italic:false, color:COL.green })); temp(txt("[TH] ⊥ rıhtım", 11.6, 3.3, { size:44, italic:false, color:COL.green }));
  await talkAll([["meryem", "Üç tayfanın dikmelerine bak. Birincisi 2,2 kare, ikincisi 1,7 kare, üçüncüsü yine 2,2 kare."],
    ["meryem", "Bir noktanın bir doğruya uzaklığı, o noktadan doğruya çizilen dikmenin uzunluğudur. Farklı noktaların uzaklıkları farklı olabilir; birinci ve üçüncü tayfa gibi eşit de olabilir."],
    ["algo", "Gönyenin köşesine bak! İki kenar tek bir noktadan çıkıyor. O noktaya köşe, kenarlara kol diyoruz. Köşe ile iki kol birlikte bir açı oluşturur."],
    ["meryem", "Haritaya yazdım: T H R açısı, köşe harfi H ortada. Bu açı dik açı, 90 derece. Dik kesişen doğruları da ters T’ye benzeyen bu işaretle gösteririz. Açıları Pusula Kayalıkları’nda daha çok konuşacağız."]]);
}

/* ---------- Şamandıra hattı: equal distance -> parallel ---------- */
function buoyLine(){
  clearBoard(); const D = 2, pts = [];
  book("Şamandıra hattı", ["Rıhtımdan 2 kare uzakta 3 şamandıra noktası işaretle.", "İki şamandıradan geçen doğruyu çiz.", "Üçüncü şamandıra nerede kaldı?"], 0, "Bir noktanın rıhtıma uzaklığı, o noktadan rıhtıma inen dikmenin uzunluğudur.");
  setObj("Rıhtımdan 2 kare uzakta şamandıralar koy"); allow(["point"], null, "point");
  let stage = 0;
  return setTask({
    snaps:() => pts.map((p, i) => ({ x:p.x, y:p.y, key:"S" + (i + 1), letter:"S" + (i + 1) })),
    async onPoint(p){ if (stage !== 0) return;
      if (p.x < 5 || p.x > 15 || p.y <= 1){ SFX.bad(); toast("Şamandıralar rıhtımın önündeki denize, rıhtım boyunca konmalı.", "bad"); return; }
      if (onLand(p)){ SFX.bad(); toast("Burası kara! Şamandırayı denize koy.", "bad"); return; }
      if (pts.some(q => Math.abs(q.x - p.x) < 1.5)){ SFX.bad(); toast("Şamandıraları biraz daha aralıklı koy.", "bad"); return; }
      const foot = { x:p.x, y:1 }, d = p.y - 1, perp = seg(p, foot, d === D ? COL.green : COL.red, "seg", { dash:[8, 7], w:3 }), lb = txt(fmt(d) + " kare", p.x + .2, (p.y + 1) / 2, { size:34, color:d === D ? COL.green : COL.red });
      if (d !== D){ SFX.bad(); toast(`Bu nokta rıhtımdan ${fmt(d)} kare uzakta. Uzaklığı dikmenin uzunluğu söyler: 2 kare olmalı.`, "bad", 3600); await sleep(1500); fadeInk(perp, 400); fadeInk(lb, 400); return; }
      SFX.pop(); temp(perp); temp(lb); temp(ink({ t:"right", p:foot, sx:1, color:COL.green })); temp(dotI(p.x, p.y, COL.red, 11)); temp(txt("S" + (pts.length + 1), p.x - .3, p.y + .5, { size:40, italic:false, color:COL.red })); pts.push(p); if (pts.length === 3) bookNow(1);
      if (pts.length === 3){ stage = 1; setObj("İki şamandıradan geçen doğruyu çiz"); allow(["ruler"], ["line"], "ruler"); TOOLS.mode = "line"; selectTool("ruler");
        await talk("meryem", "Üç şamandıra da rıhtımdan 2 kare uzakta. Şimdi cetveli doğru ayarına al ve iki şamandıradan geçen doğruyu çiz."); } },
    async onSeg(a, b, kind, k1, k2){ if (stage !== 1) return; if (kind !== "line"){ SFX.bad(); toast("Cetvel doğru ayarında olmalı: hat iki yana da uzayacak.", "bad"); return; }
      stage = 2; allow([]); const o = temp(seg(a, b, COL.blue, "line", { w:5 })); temp(txt("d", 15.6, 3.45, { size:56, italic:true, color:COL.blue })); SFX.good(); bookNow(2);
      await talkAll([["algo", "Bak! Doğru, üçüncü şamandıranın da tam üstünden geçti. Hiçbirini kaçırmadı!"],
        ["meryem", "Bir doğrunun aynı tarafında ve ona eşit uzaklıktaki bütün noktalar, o doğruya paralel bir doğru oluşturur. Bu yeni doğruya küçük bir harfle d diyelim."]]);
      temp(txt("d // rıhtım", 12.2, 4.5, { size:48, italic:false, color:COL.blue })); bookNow(3, "Paralel doğruların ortak noktası yoktur. d // rıhtım diye yazılır.");
      await seaScene(() => { shot(Wv(10, -2.5, 9), Wv(10, 3, .5)); SEA.buoys = pts.map(p => { const m = model("wc/buoy", { h:2.2 }); if (m){ m.position.copy(W(p.x, p.y, -.2)); sScene.add(m); } return m; }); },
        async () => { await sleep(500); SFX.bell(); await talk("yusuf", "Gemiler artık şamandıra hattını izler, rıhtıma hiç sürtmez. Hat rıhtımla hiç kesişmeyecek; ikisi de hep 2 kare aralıkla yan yana gidecek."); }, 400);
      (SEA.buoys || []).forEach(m => m && sScene.remove(m));
      await talk("meryem", "Haritaya yazdım: d doğrusu ile rıhtım paraleldir. Paraleli iki eğik çizgiyle gösteririz. Doğruları iki noktayla da, d gibi tek bir küçük harfle de adlandırabiliriz.");
      this.finish(); }
  });
}

/* ---------- Bölmesiz cetvel: çizgeç + carrying a length with the compass ---------- */
let PLAIN_TEX = null;
function plainRuler(on){ const top = TOOL3D.rulerTop; if (!top) return; if (!TOOL3D.rulerTex0) TOOL3D.rulerTex0 = top.map;
  if (on && !PLAIN_TEX){ const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 64; const x = cv.getContext("2d"); x.fillStyle = "#d8b47a"; x.fillRect(0, 0, 1024, 64); for (let i = 0; i < 30; i++){ x.strokeStyle = `rgba(110,70,30,${R() * .12})`; x.lineWidth = 1 + R() * 2; x.beginPath(); x.moveTo(0, R() * 64); x.lineTo(1024, R() * 64); x.stroke(); } PLAIN_TEX = new THREE.CanvasTexture(cv); if (THREE.sRGBEncoding) PLAIN_TEX.encoding = THREE.sRGBEncoding; }
  top.map = on ? PLAIN_TEX : TOOL3D.rulerTex0; top.needsUpdate = true; window.__nomeas = !!on; }
function carryLength(){
  clearBoard(); plainRuler(true);
  const Kp = { x:2, y:10, key:"K", letter:"K" }, Lp = { x:6, y:13, key:"L", letter:"L" }, F2 = { x:P.F2.x, y:P.F2.y, key:"F2" }, M = { x:15, y:9.5, key:"M", letter:"M" }, T = { x:17, y:11 };
  for (const q of [Kp, Lp]){ temp(dotI(q.x, q.y, COL.red, 10)); temp(txt(q.letter, q.x - .55, q.y + .35, { size:52, italic:false, color:COL.red })); }
  temp(seg(Kp, Lp, COL.red, "seg", { w:4 })); temp(txt("hırsızın rotası", 2.4, 12.6, { size:36, color:COL.red, align:"left" }));
  temp(dotI(M.x, M.y, COL.ink, 8)); temp(txt("M", M.x + .25, M.y + .45, { size:46, italic:false })); temp(txt("F", F2.x - .55, F2.y + .5, { size:46, italic:false, color:COL.blue }));
  book("Bölmesiz cetvel", ["Çizgeçle Kuzey Fener’den M’ye doğru ışın çiz.", "Pergeli [KL] uzunluğunda aç.", "Açıklığı bozmadan sivri ucu Kuzey Fener’e koy.", "Çemberin ışını kestiği yeri işaretle."], 0, "Çizgeç ölçü bölmeleri olmayan cetveldir; yalnızca düz çizgi çizer. Pergelin açıklığını bozmadan başka yere götürürsen bir uzunluğu ölçmeden taşımış olursun.");
  setObj("Çizgeçle ışını çiz"); allow(["ruler"], ["ray"], "ruler"); TOOLS.mode = "ray"; selectTool("ruler");
  let stage = 0, rayObj = null, hint = 0;
  return setTask({
    rayFrom:F2,
    snaps:() => stage === 1 ? [Kp, Lp] : [F2],
    async onRay(a, b){ if (stage !== 0) return; const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); const v = { x:M.x - a.x, y:M.y - a.y }; const perp = Math.abs(v.x * dy - v.y * dx) / L, proj = (v.x * dx + v.y * dy) / L;
      const o = seg(a, b, COL.gold, "ray"); if (!(proj > 0 && perp < .3)){ SFX.bad(); toast("Işın Kuzey Fener’den başlayıp M noktasından geçmeli.", "bad"); await sleep(1100); fadeInk(o, 400); return; }
      temp(o); rayObj = o; stage = 1; SFX.good(); bookNow(1); setObj("Pergeli [KL] uzunluğunda aç"); allow(["compass"], null, "compass");
      await talkAll([["rifat", "Hırsızın sandalı K’den L’ye gitmiş. Sonra aynı uzunlukta bir yol daha almış, ama bu kez Kuzey Fener’den M yönüne. Orada bir şey saklamış olmalı."],
        ["meryem", "Cetvelimizde bölme yok, ölçemeyiz. Ama pergel ölçmeden taşır! Sivri ucu K’ye koy, kalem ucunu tam L’ye getir."]]); },
    async onCircle(c, r){
      if (stage === 1){ if (dist(c, Kp) > .1){ SFX.bad(); toast("Pergelin sivri ucu K noktasında olmalı.", "bad"); return; }
        if (r !== 5){ SFX.bad(); hint++; const o = circ(c, r, COL.red); toast("Kalem ucu tam L’nin üstüne gelmeli. Böylece pergelin açıklığı [KL] kadar olur.", "bad", 3200); await sleep(1100); fadeInk(o, 400); return; }
        const o = circ(c, r, COL.grey, 0, { dash:[8, 8], w:2 }); await sleep(600); fadeInk(o, 600); stage = 2; SFX.good(); bookNow(2); setObj("Açıklığı bozmadan Kuzey Fener’e taşı");
        await talk("meryem", "Tamam! Pergelin açıklığı şimdi K ile L arasındaki uzunluk kadar. Açıklığı hiç bozmadan sivri ucu Kuzey Fener’e koy ve çemberini çiz."); return; }
      if (stage === 2){ if (dist(c, F2) > .1){ SFX.bad(); toast("Sivri ucu ışının başladığı yere, Kuzey Fener’e koy.", "bad"); return; }
        if (r !== 5){ SFX.bad(); const o = circ(c, r, COL.red); toast("Açıklık değişti! Pergelin açıklığı [KL] uzunluğunda kalmalı.", "bad", 3200); await sleep(1100); fadeInk(o, 400); return; }
        temp(circ(c, r, COL.sea, .04)); stage = 3; SFX.good(); bookNow(3); setObj("Çemberin ışını kestiği yeri işaretle"); allow(["point"], null, "point");
        await talk("algo", "Çember ışını bir yerde kesiyor. Hırsızın sakladığı şey tam orada olmalı!"); } },
    async onPoint(p){ if (stage !== 3) return; if (dist(p, T) > .45){ SFX.bad(); const m = ink({ t:"cross", p, color:COL.red, s:10 }); toast("Aradığın nokta hem ışının hem çemberin üstünde olmalı.", "bad"); await sleep(900); fadeInk(m, 300); return; }
      stage = 4; allow([]); SFX.win(); bookNow(4); temp(ink({ t:"cross", p:T, color:COL.red, s:16 })); temp(txt("|KL| = |FN|", 13.2, 12.6, { size:42, italic:false, color:COL.blue })); temp(txt("N", T.x - .6, T.y + .5, { size:46, italic:false, color:COL.red }));
      await seaScene(() => { shot(Wv(T.x - 4, T.y - 5, 6), Wv(T.x, T.y, .5)); const m = model("wc/buoy-flag", { h:2.6 }); if (m){ m.position.copy(W(T.x, T.y, -.2)); sScene.add(m); SEA.flag = m; } SEA.rip = setInterval(() => ripple(T.x, T.y, 0xffffff, 1.4), 900); },
        async () => { await sleep(500); await talk("narr", "Şamandıranın ipinde su geçirmez bir bohça vardı. İçinden loncanın çalınan ölçülü cetveli çıktı!"); }, 400);
      clearInterval(SEA.rip); if (SEA.flag) sScene.remove(SEA.flag); plainRuler(false);
      await talkAll([["meryem", "Hiç ölçmeden, yalnızca pergelle uzunluğu taşıdık. K ile L arasının uzunluğu, Kuzey Fener ile N arasının uzunluğuna eşit. Uzunluğu düz çizgilerin arasına yazarız."],
        ["yusuf", "Cetvelimiz geri geldi! Ama itiraf edeyim, pergelle çok daha havalıydı."]]);
      this.finish(); }
  });
}

/* ---------- daire, çap, yarıçap: an extra stage for the bells ---------- */
function bellDisk(){
  clearBoard(); const Q = { x:10, y:1, key:"Q" };
  book("Yeni çan", ["Çanın sesi bir dairenin içinde duyulur.", "Çapı 8 kare olan çanı rıhtımın ortasına as."], 0, "Çap, merkezden geçen ve iki ucu çemberde olan doğru parçasıdır. Çap, yarıçapın iki katıdır. Pergelin açıklığı yarıçaptır.");
  temp(dotI(Q.x, Q.y, COL.ink, 9)); temp(txt("rıhtımın ortası", Q.x, Q.y - .55, { size:34, align:"center" }));
  setObj("Çapı 8 kare olan çanın sesini çiz"); allow(["compass"], null, "compass"); let fails = 0;
  return setTask({ snaps:() => [Q],
    async onCircle(c, r){ if (dist(c, Q) > .1){ SFX.bad(); toast("Yeni çan rıhtımın ortasında asılı. Sivri ucu oraya koy.", "bad"); return; }
      if (r !== 4){ SFX.bad(); fails++; const o = circ(c, r, COL.red); toast(r === 8 ? "Bu çemberin yarıçapı 8 kare oldu, çapı 16 kare! Pergelin açıklığı yarıçaptır; çap ise yarıçapın iki katı." : fails >= 2 ? "8 karenin yarısı kaç? Pergeli o kadar aç." : `Açıklık ${fmt(r)} kare, yani çap ${fmt(r * 2)} kare oldu. Çap 8 kare olmalı.`, "bad", 4200); await sleep(1300); fadeInk(o, 400); return; }
      allow([]); SFX.bell(); const o = temp(circ(c, r, COL.sea, .16)); bookNow(1);
      const a = { x:c.x - 4, y:c.y }, b = { x:c.x + 4, y:c.y }; await sleep(400);
      temp(seg(a, b, COL.red, "seg", { w:5 })); temp(txt("çap = 8", c.x - 1.4, c.y - .45, { size:40, italic:false, color:COL.red }));
      const rp = { x:c.x + 2.83, y:c.y + 2.83 }; temp(seg(c, rp, COL.blue, "seg", { w:4 })); temp(txt("r = 4", c.x + 1.9, c.y + 1.2, { size:40, italic:false, color:COL.blue }));
      const rp2 = { x:c.x - 2.83, y:c.y + 2.83 }; temp(seg(c, rp2, COL.blue, "seg", { w:4 })); temp(txt("r = 4", c.x - 2.9, c.y + 1.2, { size:40, italic:false, color:COL.blue }));
      bookNow(2); SFX.good();
      await talkAll([["meryem", "İşte! Çember ile içindeki bölge birlikte daire oluşturur. Çanın sesi dairenin içindeki her yerde duyulur."],
        ["meryem", "Merkezden çembere giden her doğru parçası bir yarıçaptır ve küçük r harfiyle gösterilir. Bir çemberin bütün yarıçapları eşittir. Çap merkezden geçer; uzunluğu yarıçapın iki katıdır."],
        ["algo", "Yani çap 8 ise yarıçap 4. Yarıçap 4 ise çap 8. Bu kadar basit, ben zaten biliyordum!"]]);
      this.finish(); } });
}

/* ---------- second page of the symbols: ⊥, //, |AB|, r ---------- */
function symbolPage2(){ return new Promise(res => {
  const U = puzzleBox("Defterin ikinci sayfası", "Hırsız bu sayfayı da karıştırmış. Her çizimin altındaki doğru yazıya dokun."); const { cv, ctx:x, info, row } = U;
  const F = [{ draw:"perp", ans:0, opts:["d ⊥ e", "d // e", "d = e"], why:["", "// paralel demek; bu doğrular kesişiyor.", "Eşittir işareti doğruların ilişkisini anlatmaz."] },
    { draw:"par", ans:1, opts:["k ⊥ l", "k // l", "[kl]"], why:["⊥ dik demek; bu doğrular hiç kesişmiyor.", "", "Köşeli parantez doğru parçası içindir, harfler de büyük olur."] },
    { draw:"len", ans:0, opts:["|AB| = 6", "[AB] = 6", "[AB = 6"], why:["", "[AB] şeklin kendisi. Uzunluğu düz çizgilerle |AB| diye yazılır.", "[AB bir ışın; ışının uzunluğu olmaz, sonsuza gider."] },
    { draw:"rad", ans:2, opts:["çap = 3", "O = 3", "r = 3"], why:["Çap merkezden geçer, iki ucu çemberdedir. Bu çizgi merkezde bitiyor.", "O bir nokta, merkez. Noktanın uzunluğu olmaz.", ""] }];
  const got = [null, null, null, null];
  const H = hinter([[{ t:"Ters T işareti dik, iki eğik çizgi paralel demek. Uzunluk iki dik çizgi arasına yazılır, yarıçap küçük r harfiyle." }, { t:"Doğru cevapların çerçevesini kesikli çizgiyle gösterdim.", show:true }]]);
  const box = (i, j) => ({ x:i * 180 + 22, y:262 + j * 56, w:136, h:48 });
  const draw = () => { paperFill(x, 720, 460);
    F.forEach((f, i) => { const ox = i * 180, cx = ox + 90; x.strokeStyle = "rgba(90,60,30,.25)"; x.lineWidth = 2; x.strokeRect(ox + 8, 10, 164, 440);
      x.strokeStyle = "#1f4e8c"; x.fillStyle = "#1f4e8c"; x.lineWidth = 4; x.lineCap = "round"; x.font = "italic 800 26px 'Baloo 2', sans-serif"; x.textAlign = "center";
      if (f.draw === "perp"){ x.beginPath(); x.moveTo(cx - 70, 140); x.lineTo(cx + 70, 140); x.moveTo(cx, 60); x.lineTo(cx, 220); x.stroke(); x.lineWidth = 2; x.strokeRect(cx, 122, 18, 18); x.fillText("d", cx + 66, 128); x.fillText("e", cx + 16, 70); }
      if (f.draw === "par"){ x.beginPath(); x.moveTo(cx - 70, 105); x.lineTo(cx + 70, 85); x.moveTo(cx - 70, 185); x.lineTo(cx + 70, 165); x.stroke(); x.fillText("k", cx - 62, 88); x.fillText("l", cx - 62, 168); }
      if (f.draw === "len"){ x.beginPath(); x.moveTo(cx - 60, 140); x.lineTo(cx + 60, 140); x.stroke(); x.fillStyle = "#3a2412"; for (const px of [cx - 60, cx + 60]){ x.beginPath(); x.arc(px, 140, 7, 0, 7); x.fill(); } x.font = "800 26px 'Baloo 2', sans-serif"; x.fillText("A", cx - 60, 178); x.fillText("B", cx + 60, 178); x.font = "700 20px 'Baloo 2', sans-serif"; x.fillText("6 kare", cx, 120); }
      if (f.draw === "rad"){ x.beginPath(); x.arc(cx, 140, 62, 0, 7); x.stroke(); x.strokeStyle = "#a8321e"; x.beginPath(); x.moveTo(cx, 140); x.lineTo(cx + 62, 140); x.stroke(); x.fillStyle = "#3a2412"; x.beginPath(); x.arc(cx, 140, 6, 0, 7); x.fill(); x.font = "800 24px 'Baloo 2', sans-serif"; x.fillText("O", cx - 14, 132); x.font = "700 20px 'Baloo 2', sans-serif"; x.fillStyle = "#a8321e"; x.fillText("3 kare", cx + 32, 166); }
      f.opts.forEach((t, j) => { const b = box(i, j); const sel = got[i] === j, ok = sel && j === f.ans;
        x.fillStyle = ok ? "#cfe8c0" : sel ? "#f3c9bd" : "#fff4dc"; x.strokeStyle = ok ? "#2f8f4e" : sel ? "#b5422e" : "#c9a364"; x.lineWidth = 3; x.beginPath(); x.roundRect ? x.roundRect(b.x, b.y, b.w, b.h, 10) : x.rect(b.x, b.y, b.w, b.h); x.fill(); x.stroke();
        if (H.ghost && j === f.ans && !ok){ x.save(); x.setLineDash([6, 6]); x.strokeStyle = "#1f4e8c"; x.strokeRect(b.x - 5, b.y - 5, b.w + 10, b.h + 10); x.restore(); }
        x.fillStyle = "#3a2412"; x.font = "800 24px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, b.x + b.w / 2, b.y + b.h / 2 + 2); x.textBaseline = "alphabetic"; }); });
    info.textContent = `Doğru eşleşen: ${got.filter((g, i) => g === F[i].ans).length} / 4`; };
  cv.onpointerdown = e => { const p = cvPos(cv, e); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++){ const b = box(i, j); if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h){
      if (got[i] === F[i].ans) return; got[i] = j; draw(); if (j === F[i].ans) SFX.good(); else { SFX.bad(); H.fail(); toast(F[i].why[j], "bad", 4200); }
      if (got.every((g, k) => g === F[k].ans)){ SFX.win(); info.textContent = "İkinci sayfa da tamam!"; cv.onpointerdown = null; setTimeout(() => { U.close(); res(); }, 1800 / (window.__speed || 1)); } return; } } };
  H.redraw = draw; row.append(H.btn); draw(); window.__pz = { box:(i, j) => box(i, j), F }; }); }

/* ---------------- B. the guild's three puzzles ---------------- */
const PZ = window.__PZ = { on:false, mesh:null, sheet:null, tex:null, U:null, last:0 };
const SW = 1100, SH = 900, PX0 = 40, PY0 = 250, PS = (SW - 80) / 720;            /* sheet canvas, puzzle area */
function pzWrap(x, t, cx, y, maxW, lh){ const words = t.split(" "); let line = ""; for (const w of words){ const tt = line ? line + " " + w : w; if (x.measureText(tt).width > maxW && line){ x.fillText(line, cx, y); y += lh; line = w; } else line = tt; } if (line) x.fillText(line, cx, y); return y; }
function pzComposite(){ const U = PZ.U; if (!U) return; const x = PZ.sheet.getContext("2d");
  const g = x.createLinearGradient(0, 0, SW, SH); g.addColorStop(0, "#efdcb0"); g.addColorStop(1, "#dcc18a"); x.fillStyle = g; x.fillRect(0, 0, SW, SH);
  x.drawImage(PZ.grain, 0, 0, SW, SH);
  x.fillStyle = "#5a3418"; x.textAlign = "center"; x.font = "700 64px Caveat, cursive"; x.fillText(U.title, SW / 2, 82);
  x.font = "600 30px 'Baloo 2', sans-serif"; x.fillStyle = "#4a2c14"; pzWrap(x, U.text, SW / 2, 132, SW - 140, 36);
  x.save(); x.translate(PX0, PY0); x.scale(PS, PS); x.drawImage(U.cv, 0, 0); x.restore();
  x.font = "800 30px 'Baloo 2', sans-serif"; x.fillStyle = "#5a3418"; pzWrap(x, U.info.textContent || "", SW / 2, PY0 + 460 * PS + 46, SW - 120, 34);
  x.strokeStyle = "rgba(90,60,30,.45)"; x.lineWidth = 4; x.strokeRect(14, 14, SW - 28, SH - 28);
  PZ.tex.needsUpdate = true; }
function pzCam(){ const c = PZ.to.clone(); const vf = THREE.MathUtils.degToRad(tCam.fov); const hf = 2 * Math.atan(Math.tan(vf / 2) * tCam.aspect); const h = PZ.h / 2 + 1.6, w = PZ.w / 2 + 1.6;
  const d = Math.max(h / Math.tan(vf / 2), w / Math.tan(hf / 2)) * 1.02; tView.goalL.copy(c).add(new THREE.Vector3(0, 0, .3)); tView.goalP.copy(c).add(new THREE.Vector3(0, d * .96, d * .28)); }
function puzzleBox(title, text){
  if (!PZ.mesh){ PZ.sheet = document.createElement("canvas"); PZ.sheet.width = SW; PZ.sheet.height = SH; PZ.tex = new THREE.CanvasTexture(PZ.sheet); PZ.tex.anisotropy = 8; if (THREE.sRGBEncoding) PZ.tex.encoding = THREE.sRGBEncoding;
    PZ.grain = document.createElement("canvas"); PZ.grain.width = 550; PZ.grain.height = 450; { const x = PZ.grain.getContext("2d"); for (let i = 0; i < 2600; i++){ x.fillStyle = `rgba(${R() < .5 ? "120,80,40" : "255,250,230"},${R() * .08})`; x.fillRect(R() * 550, R() * 450, 1 + R() * 2, 1 + R() * 2); } }
    PZ.w = PW * .62; PZ.h = PZ.w * SH / SW; const geo = new THREE.PlaneGeometry(PZ.w, PZ.h); geo.rotateX(-Math.PI / 2);
    PZ.mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map:PZ.tex, roughness:.95, metalness:0, envMapIntensity:.2 })); PZ.mesh.castShadow = true; PZ.mesh.receiveShadow = true;
    PZ.bar = el("div", { id:"pzbar" }); document.body.append(PZ.bar); }
  const cv = document.createElement("canvas"); cv.width = 720; cv.height = 460; const info = { textContent:"" }; PZ.bar.innerHTML = ""; const row = PZ.bar;
  if (ACTIVE !== "table"){ ACTIVE = "table"; document.body.classList.remove("atsea", "seadraw"); }
  const U = { title, text, cv, ctx:cv.getContext("2d"), info, row, close:null }; PZ.U = U; PZ.on = true; const gen = PZ.gen = (PZ.gen || 0) + 1;
  PZ.mesh.position.set(-PW / 2 - 4, PAPER_Y + .45, 2); PZ.mesh.rotation.y = .12; tScene.add(PZ.mesh); SFX.pop();
  const to = PZ.to = new THREE.Vector3(-.4, PAPER_Y + .45, .8); const from = PZ.mesh.position.clone();
  tween(650, k => { if (PZ.gen !== gen) return; const e = 1 - Math.pow(1 - k, 3); PZ.mesh.position.lerpVectors(from, to, e); PZ.mesh.rotation.y = .12 * (1 - e) - .025 * e; });
  $("#tools").hidden = true; document.body.classList.add("pzon"); pzCam();
  U.close = () => { PZ.on = false; document.body.classList.remove("pzon"); PZ.bar.innerHTML = ""; const p0 = PZ.mesh.position.clone(); fitTable();
    tween(500, k => { if (PZ.gen === gen) PZ.mesh.position.set(p0.x - k * 30, p0.y + k * 1.5, p0.z); }).then(() => { if (PZ.gen === gen) tScene.remove(PZ.mesh); }); if (PZ.U === U) PZ.U = null; };
  return U; }
function pzPointer(type, e){ if (!PZ.U || busy) return; const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, tCam);
  const h = ray.intersectObject(PZ.mesh)[0]; if (!h){ return; } const sx = h.uv.x * SW, sy = (1 - h.uv.y) * SH; const ev = { pzx:(sx - PX0) / PS, pzy:(sy - PY0) / PS };
  const f = PZ.U.cv["onpointer" + type]; if (f) f(ev); }
window.__pzScreen = (px, py) => { const u = (PX0 + px * PS) / SW, v = 1 - (PY0 + py * PS) / SH; const w = new THREE.Vector3((u - .5) * PZ.w, 0, -(v - .5) * PZ.h); PZ.mesh.updateMatrixWorld(); w.applyMatrix4(PZ.mesh.matrixWorld); const q = w.project(tCam); const r = canvas.getBoundingClientRect(); return { x:r.left + (q.x + 1) / 2 * r.width, y:r.top + (1 - q.y) / 2 * r.height }; };
/* hints: after 3 failed tries on a step, an optional hint button appears */
function hinter(steps){ const H = { step:0, fails:0, lvl:0, ghost:null, btn:null };
  H.btn = el("button", { cls:"btn hintbtn", type:"button", on:{ click:async () => { const hs = steps[H.step] || []; const h = hs[Math.min(H.lvl, hs.length - 1)]; if (!h) return; H.lvl++; TELE.hint(); SFX.pop(); if (h.show) H.ghost = h.show; if (H.redraw) H.redraw(); await talk(h.who || "algo", h.t); } } }, "💡 İpucu al");
  H.btn.hidden = true; H.fail = () => { H.fails++; if (H.fails >= 3 && H.btn.hidden){ H.btn.hidden = false; toast("Takıldıysan ipucu alabilirsin.", "", 2200); } };
  H.next = () => { H.step++; H.fails = 0; H.lvl = 0; H.ghost = null; H.btn.hidden = true; };
  return H; }
function ghostLines(x, ls){ x.save(); x.setLineDash([14, 12]); x.strokeStyle = "rgba(47,93,138,.45)"; x.lineWidth = 5; x.lineCap = "round"; for (const [a, b] of ls){ x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } x.restore(); }
function paperFill(x, w, h){ x.clearRect(0, 0, w, h); }
function cvPos(cv, e){ if (e.pzx !== undefined) return { x:e.pzx, y:e.pzy }; const r = cv.getBoundingClientRect(); return { x:(e.clientX - r.left) * cv.width / r.width, y:(e.clientY - r.top) * cv.height / r.height }; }
function segPt(p, a, b){ const dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy || 1; let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / L; t = Math.max(0, Math.min(1, t)); return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); }
/* B1: nine dots, four straight strokes */
function pzNine(){ return new Promise(res => {
  const U = puzzleBox("Lonca bulmacası 1: Dokuz nokta", "Kalemi kaldırmadan, birbirine bağlı 4 doğru parçasıyla 9 noktanın hepsinden geç. Her tıklama bir köşe."); const { cv, ctx:x, info, row } = U;
  const dots = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) dots.push({ x:260 + i * 100, y:130 + j * 100 }); let pts = [], cur = null;
  const A = dots[0], I = dots[8], C2 = { x:460, y:30 }, G2 = { x:160, y:330 };
  const H = hinter([[ { t:"Dokuz noktanın oluşturduğu karenin dışına çıkmaktan korkma. Çizgiler noktaların ötesine uzayabilir." },
    { t:"Sol üst köşedeki noktadan başla ve çapraz inerek sağ alt köşeye git. Kesikli çizgiyi takip et.", show:[[A, I]] },
    { t:"Sağ alt köşeden dümdüz yukarı çık. Sağ üst noktayı geç, bir kare daha yukarıda dur.", show:[[A, I], [I, C2]] },
    { t:"Oradan sol aşağıya çapraz in, sol alt noktanın bir kare soluna kadar git. Son çizgi dümdüz sağa.", show:[[A, I], [I, C2], [C2, G2], [G2, I]] } ]]);
  const draw = () => { paperFill(x, 720, 460); if (H.ghost) ghostLines(x, H.ghost); x.strokeStyle = "#2f5d8a"; x.lineWidth = 6; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y)); if (cur && pts.length && pts.length < 5) x.lineTo(cur.x, cur.y); x.stroke();
    for (const d of dots){ const hit = pts.length > 1 && pts.some((p, i) => i && segPt(d, pts[i - 1], p) < 12); x.fillStyle = hit ? "#2f8f4e" : "#3a2412"; x.beginPath(); x.arc(d.x, d.y, 11, 0, 7); x.fill(); }
    info.textContent = `Çizilen doğru parçası: ${Math.max(0, pts.length - 1)} / 4`; };
  const reset = () => { pts = []; draw(); };
  cv.onpointermove = e => { cur = cvPos(cv, e); draw(); };
  cv.onpointerdown = e => { audio(); const p = cvPos(cv, e); pts.push(p); SFX.chalk(); draw();
    if (pts.length === 5){ const ok = dots.every(d => pts.some((q, i) => i && segPt(d, pts[i - 1], q) < 12)); if (ok){ SFX.win(); info.textContent = "Çözdün! Dört doğru parçası, dokuz nokta."; cv.onpointerdown = null; setTimeout(() => { U.close(); res(); }, 1400 / (window.__speed || 1)); }
      else { H.fail(); SFX.bad(); info.textContent = `Bazı noktalar dışarıda kaldı. Bir daha dene. (Deneme: ${H.fails})`; setTimeout(reset, 900); } } };
  H.redraw = draw; row.append(el("button", { cls:"btn", type:"button", on:{ click:reset } }, "Baştan"), H.btn);
  draw(); window.__pz = { dots, solve:[{ x:260, y:130 }, { x:460, y:330 }, { x:460, y:30 }, { x:160, y:330 }, { x:460, y:330 }] }; }); }
/* B2: lines and their crossings */
function pzCross(){ return new Promise(res => {
  const U = puzzleBox("Lonca bulmacası 2: Kesişme avcısı", "Noktalardan doğrular geçir. Doğrular iki yana sonsuza uzar. Önce 3 doğruyla en çok kesişme noktasını bul."); const { cv, ctx:x, info, row } = U;
  const grid = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) grid.push({ x:120 + i * 96, y:90 + j * 96 }); let lines = [], a = null, cur = null, stage = 0; const goals = [{ n:3, k:3 }, { n:4, k:6 }];
  const H = hinter([[ { t:"İki doğru paralel olursa hiç kesişmez. Üç doğrunun hiçbiri diğerine paralel olmasın." },
      { t:"Üç doğru aynı noktadan geçerse tek bir kesişme noktası kalır. Bir üçgen çizer gibi düşün.", show:[[grid[0], grid[23]], [grid[5], grid[18]], [grid[3], grid[21]]] } ],
    [ { t:"Yeni doğru, önceki üç doğrunun her birini ayrı bir noktada kesmeli." },
      { t:"Yeni doğru eski kesişme noktalarının hiçbirinden geçmesin ve hiçbir doğruya paralel olmasın." },
      { t:"Örnek bir dört doğru çizdim. Kesikli çizgilere bak, sonra kendi doğrularını dene.", show:[[grid[0], grid[23]], [grid[5], grid[18]], [grid[3], grid[21]], [grid[6], grid[11]]] } ]]);
  const near = p => grid.reduce((b, q) => Math.hypot(q.x - p.x, q.y - p.y) < Math.hypot(b.x - p.x, b.y - p.y) ? q : b, grid[0]);
  const X = () => { const out = []; for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++){ const P = lineX(lines[i][0], lines[i][1], lines[j][0], lines[j][1]); if (P && P.x > -400 && P.x < 1120 && P.y > -400 && P.y < 860 && !out.some(q => Math.hypot(q.x - P.x, q.y - P.y) < 4)) out.push(P); } return out; };
  const ext = (p, q) => { const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1; return [{ x:p.x - dx / L * 2000, y:p.y - dy / L * 2000 }, { x:p.x + dx / L * 2000, y:p.y + dy / L * 2000 }]; };
  const draw = () => { paperFill(x, 720, 460); if (H.ghost) ghostLines(x, H.ghost.map(([p, q]) => ext(p, q))); for (const g of grid){ x.fillStyle = "rgba(58,36,18,.55)"; x.beginPath(); x.arc(g.x, g.y, 5, 0, 7); x.fill(); }
    const cols = ["#b3261e", "#2f8f4e", "#2f5d8a", "#8a5a10"]; lines.forEach((l, i) => { const [e0, e1] = ext(l[0], l[1]); x.strokeStyle = cols[i % 4]; x.lineWidth = 4; x.beginPath(); x.moveTo(e0.x, e0.y); x.lineTo(e1.x, e1.y); x.stroke(); });
    if (a && cur){ x.setLineDash([10, 8]); x.strokeStyle = "#3a2412"; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(cur.x, cur.y); x.stroke(); x.setLineDash([]); }
    const xs = X(); for (const p of xs){ x.fillStyle = "#FFB648"; x.strokeStyle = "#3a2412"; x.lineWidth = 3; x.beginPath(); x.arc(p.x, p.y, 10, 0, 7); x.fill(); x.stroke(); }
    const g = goals[stage]; info.textContent = `Doğru: ${lines.length} / ${g.n}   ·   Kesişme noktası: ${xs.length}   (hedef: ${g.k})`; return xs.length; };
  cv.onpointerdown = e => { audio(); a = near(cvPos(cv, e)); SFX.pop(); };
  cv.onpointermove = e => { cur = cvPos(cv, e); if (a) draw(); };
  cv.onpointerup = e => { if (!a) return; const b = near(cvPos(cv, e)); if (b === a){ a = null; return; } lines.push([a, b]); a = null; SFX.chalk(); const n = draw(); const g = goals[stage];
    if (lines.length === g.n){ if (n === g.k){ SFX.good(); if (stage === 0){ stage = 1; H.next(); info.textContent = "Harika: 3 doğru, 3 kesişme! Şimdi bir doğru daha ekle: 4 doğruyla en çok kaç nokta?"; return; } SFX.win(); info.textContent = "Dört doğru, altı kesişme noktası! Hiçbiri paralel değil, hiçbir üçü aynı noktadan geçmiyor."; cv.onpointerdown = cv.onpointerup = null; setTimeout(() => { U.close(); res(); }, 1800 / (window.__speed || 1)); }
      else { SFX.bad(); H.fail(); info.textContent = n < g.k ? "Daha fazlası mümkün. Paralel doğrular hiç buluşmaz; üç doğru aynı noktadan geçerse de nokta kaybedersin." : ""; setTimeout(() => { lines.pop(); draw(); }, 1300); } } };
  H.redraw = draw; row.append(el("button", { cls:"btn", type:"button", on:{ click:() => { lines.pop(); draw(); } } }, "Son doğruyu sil"), el("button", { cls:"btn", type:"button", on:{ click:() => { lines.length = 0; draw(); } } }, "Hepsini sil"), H.btn);
  draw(); window.__pz = { grid }; }); }
/* B3: the lighthouse mirrors */
function pzMirror(){ return new Promise(res => {
  const U = puzzleBox("Lonca bulmacası 3: Fenerin aynaları", "Işın fenerden çıkıp düz gider. İki ayna koyarak ışını mercekteki yıldıza ulaştır. Bir kareye dokununca ayna döner."); const { cv, ctx:x, info, row } = U;
  const C0 = 6, R0 = 5, S = 74, ox = 138, oy = 44; const rock = new Set(["4,2", "3,3", "1,3"]); const target = [4, 4]; const M = {};
  const cellC = (i, j) => ({ x:ox + i * S + S / 2, y:oy + j * S + S / 2 });
  const H = hinter([[ { t:"Işın ikinci satırda sağa doğru gidiyor. Yıldız ise aşağıda. İlk ayna ışını aşağı çevirmeli." },
    { t:"İlk aynayı kesikli çizgiyle gösterdiğim kareye koy. Işın orada aşağı dönecek.", show:[[2, 1]] },
    { t:"Işın aşağı inip yıldızın satırına gelince ikinci ayna onu sağa çevirmeli. Kesikli kareye bak.", show:[[2, 1], [2, 4]] } ]]);
  const trace = () => { let cx = 0, cy = 1, dx = 1, dy = 0; const path = [[ox - 30, oy + S * 1.5]]; for (let i = 0; i < 60; i++){ path.push([ox + cx * S + S / 2, oy + cy * S + S / 2]); const k = cx + "," + cy;
      if (cx === target[0] && cy === target[1]) return { path, hit:true }; if (rock.has(k)) return { path, hit:false };
      if (M[k] === "/"){ [dx, dy] = [-dy, -dx]; } else if (M[k] === "\\"){ [dx, dy] = [dy, dx]; }
      cx += dx; cy += dy; if (cx < 0 || cy < 0 || cx >= C0 || cy >= R0){ path.push([ox + cx * S + S / 2, oy + cy * S + S / 2]); return { path, hit:false }; } } return { path, hit:false }; };
  const draw = () => { paperFill(x, 720, 460); x.strokeStyle = "rgba(58,36,18,.25)"; x.lineWidth = 2; for (let i = 0; i <= C0; i++){ x.beginPath(); x.moveTo(ox + i * S, oy); x.lineTo(ox + i * S, oy + R0 * S); x.stroke(); } for (let j = 0; j <= R0; j++){ x.beginPath(); x.moveTo(ox, oy + j * S); x.lineTo(ox + C0 * S, oy + j * S); x.stroke(); }
    for (const k of rock){ const [i, j] = k.split(",").map(Number); x.fillStyle = "#8f8577"; x.beginPath(); x.ellipse(ox + i * S + S / 2, oy + j * S + S / 2, S * .38, S * .3, 0, 0, 7); x.fill(); }
    x.fillStyle = "#FFB648"; x.font = "900 50px 'Baloo 2', sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("★", ox + target[0] * S + S / 2, oy + target[1] * S + S / 2 + 2);
    x.fillStyle = "#b5422e"; x.fillRect(ox - 60, oy + S * 1.5 - 22, 34, 44); x.fillStyle = "#fff0b0"; x.beginPath(); x.arc(ox - 43, oy + S * 1.5, 9, 0, 7); x.fill();
    for (const [k, v] of Object.entries(M)){ const [i, j] = k.split(",").map(Number); const cx = ox + i * S + S / 2, cy = oy + j * S + S / 2; x.strokeStyle = "#5f7f95"; x.lineWidth = 8; x.lineCap = "round"; x.beginPath(); if (v === "/"){ x.moveTo(cx - 24, cy + 24); x.lineTo(cx + 24, cy - 24); } else { x.moveTo(cx - 24, cy - 24); x.lineTo(cx + 24, cy + 24); } x.stroke(); }
    if (H.ghost) for (const [i, j] of H.ghost){ const c = cellC(i, j); x.save(); x.setLineDash([8, 8]); x.strokeStyle = "rgba(47,93,138,.6)"; x.lineWidth = 4; x.strokeRect(c.x - S / 2 + 5, c.y - S / 2 + 5, S - 10, S - 10); x.beginPath(); x.moveTo(c.x - 22, c.y - 22); x.lineTo(c.x + 22, c.y + 22); x.stroke(); x.restore(); }
    const t = trace(); x.strokeStyle = "rgba(255,190,60,.95)"; x.lineWidth = 6; x.beginPath(); t.path.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke();
    info.textContent = `Ayna: ${Object.keys(M).length} / 2`; return t.hit; };
  cv.onpointerdown = e => { audio(); const p = cvPos(cv, e); const i = Math.floor((p.x - ox) / S), j = Math.floor((p.y - oy) / S); if (i < 0 || j < 0 || i >= C0 || j >= R0) return; const k = i + "," + j; if (rock.has(k) || (i === target[0] && j === target[1])) return;
    if (!M[k] && Object.keys(M).length >= 2){ toast("Yalnızca iki aynan var. Önce birini kaldır.", "", 1800); return; } M[k] = !M[k] ? "/" : M[k] === "/" ? "\\" : undefined; if (!M[k]) delete M[k]; SFX.pop();
    if (draw()){ SFX.win(); info.textContent = "Işın yıldıza ulaştı! Işın bir yerden başlar, düz gider; aynaya çarpınca yön değiştirip yine düz devam eder."; cv.onpointerdown = null; setTimeout(() => { U.close(); res(); }, 1800 / (window.__speed || 1)); }
    else if (Object.keys(M).length === 2){ H.fail(); info.textContent = `Işın yıldıza ulaşmadı. Bir aynayı çevir ya da yerini değiştir. (Deneme: ${H.fails})`; } };
  H.redraw = draw; row.append(el("button", { cls:"btn", type:"button", on:{ click:() => { for (const k in M) delete M[k]; draw(); } } }, "Aynaları topla"), H.btn);
  draw(); window.__pz = { ox, oy, S }; }); }
async function guildPuzzles(){ return parts([
  async () => { await talkAll([["meryem", "Bu lonca yüz yıldır çırak yetiştirir. Her çırak, haritaya dokunmadan önce üç eski bulmacayı çözer."], ["algo", "Bulmaca mı? Ben bulmacaya bayılırım! Sen çöz, ben alkışlarım."]]);
    setObj("Lonca bulmacaları"); await pzNine(); await talkAll([["meryem", "Çoğu kişi karenin içinde kalmaya çalışır ve çözemez. Doğru parçası, gerekirse noktaların dışına taşar."]]); },
  async () => { setObj("Lonca bulmacaları"); await pzCross(); await talkAll([["algo", "Paralel doğrular hiç buluşmuyor, kesişenler tek noktada buluşuyor. Ne kadar çok doğru, o kadar çok kesişme!"]]); },
  async () => { setObj("Lonca bulmacaları"); await pzMirror(); await talkAll([["meryem", "Üç bulmaca da tamam. Artık resmen loncanın çırağısın!"], ["yusuf", "Çırak olduysan çanlara da bakarsın artık. Hadi, iş başına."]]); }]); }

/* ---------------- C. star night on the roof ---------------- */
const STARS = { Dubhe:{ x:10.75, y:4.7 }, Merak:{ x:11, y:3 }, Phecda:{ x:8.7, y:2.6 }, Megrez:{ x:8.2, y:4.2 }, Alioth:{ x:6.5, y:4.6 }, Mizar:{ x:4.9, y:4.9 }, Alkaid:{ x:3.2, y:4.4 } };
const POLARIS = { x:9.5, y:13.2 };
function drawStarBase(){
  const x = base.getContext("2d"); x.clearRect(0, 0, CW, CH); x.save(); paperOutline(x); x.clip();
  const g = x.createRadialGradient(CW / 2, CH / 2, 200, CW / 2, CH / 2, CW * .75); g.addColorStop(0, "#1f2b4d"); g.addColorStop(1, "#0d1226"); x.fillStyle = g; x.fillRect(0, 0, CW, CH);
  for (let i = 0; i < 900; i++){ x.fillStyle = `rgba(255,248,225,${.15 + Math.random() * .5})`; x.beginPath(); x.arc(Math.random() * CW, Math.random() * CH, Math.random() * 1.8, 0, 7); x.fill(); }
  const f0 = m2c(0, MH), f1 = m2c(MW, YMIN); x.strokeStyle = "rgba(220,210,170,.13)"; x.lineWidth = 1.4; for (let gx = 0; gx <= MW; gx++){ const a = m2c(gx, YMIN), b = m2c(gx, MH); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } for (let gy = YMIN; gy <= MH; gy++){ const a = m2c(0, gy), b = m2c(MW, gy); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
  x.strokeStyle = "rgba(240,220,160,.7)"; x.lineWidth = 3; x.strokeRect(f0.x, f0.y, f1.x - f0.x, f1.y - f0.y);
  for (const [nm, s] of Object.entries(STARS)){ const c = m2c(s.x, s.y); const gl = x.createRadialGradient(c.x, c.y, 0, c.x, c.y, 26); gl.addColorStop(0, "rgba(255,250,220,1)"); gl.addColorStop(1, "rgba(255,250,220,0)"); x.fillStyle = gl; x.beginPath(); x.arc(c.x, c.y, 26, 0, 7); x.fill();
    x.font = "italic 700 34px Caveat, cursive"; x.fillStyle = "rgba(255,236,190,.9)"; x.textAlign = "left"; x.fillText(nm, c.x + 18, c.y + 30); }
  for (const [dx, dy] of [[7.2, 11.5], [12, 12.6], [8.6, 10.2], [13.2, 9.8], [5.6, 13.6]]){ const c = m2c(dx, dy); const gl = x.createRadialGradient(c.x, c.y, 0, c.x, c.y, 20); gl.addColorStop(0, "rgba(255,250,230,.95)"); gl.addColorStop(1, "rgba(255,250,230,0)"); x.fillStyle = gl; x.beginPath(); x.arc(c.x, c.y, 20, 0, 7); x.fill(); }
  x.font = "italic 700 66px Caveat, cursive"; x.fillStyle = "#f1dca3"; x.textAlign = "center"; x.fillText("Gökyüzü Haritası", CW / 2, 64); x.font = "italic 600 32px Caveat, cursive"; x.fillText("Kuzey yukarıda · her kare bir avuç gökyüzü", CW / 2, 106);
  x.restore(); x.save(); paperOutline(x); x.lineWidth = 22; x.strokeStyle = "rgba(10,10,30,.6)"; x.stroke(); x.restore();
}
let SKYSTARS = null;
function buildNightStars(){ if (SKYSTARS) return; const n = 1600, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++){ const u = Math.random(), v = Math.random() * .95 + .05; const th = u * Math.PI * 2, ph = Math.acos(1 - v); pos[i * 3] = Math.sin(ph) * Math.cos(th) * 800; pos[i * 3 + 1] = Math.cos(ph) * 800; pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * 800; }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); SKYSTARS = new THREE.Points(g, new THREE.PointsMaterial({ color:0xfff6dc, size:2.2, sizeAttenuation:false, transparent:true, opacity:0, depthWrite:false, fog:false })); sScene.add(SKYSTARS);
  const gcv = document.createElement("canvas"); gcv.width = gcv.height = 128; { const x = gcv.getContext("2d"); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,240,1)"); g.addColorStop(.12, "rgba(255,245,200,.9)"); g.addColorStop(.4, "rgba(255,230,160,.25)"); g.addColorStop(1, "rgba(255,230,160,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); x.strokeStyle = "rgba(255,250,220,.6)"; x.lineWidth = 2; x.beginPath(); x.moveTo(64, 4); x.lineTo(64, 124); x.moveTo(4, 64); x.lineTo(124, 64); x.stroke(); }
  const pol = new THREE.Sprite(new THREE.SpriteMaterial({ map:new THREE.CanvasTexture(gcv), color:0xfff3c0, transparent:true, opacity:0, depthWrite:false, fog:false })); pol.scale.set(60, 60, 1); pol.position.set(30, 330, -700); sScene.add(pol); SKYSTARS.userData.pol = pol; }
function starNight(){
  const saved = INK.splice(0, INK.length); const savedPts = Object.assign({}, POINTS); for (const k in POINTS) delete POINTS[k];
  SEADRAW.skip = true; setTimeout(() => SEADRAW.skip = false, 0); drawStarBase(); inkDirty = true; MUSIC.play("night");
  const order = ["Alkaid", "Mizar", "Alioth", "Megrez", "Phecda", "Merak", "Dubhe"]; const pairs = new Set(); for (let i = 0; i < 6; i++) pairs.add([order[i], order[i + 1]].sort().join());
  pairs.add(["Megrez", "Dubhe"].sort().join());
  const snaps = Object.entries(STARS).map(([k, s]) => ({ x:s.x, y:s.y, key:k, letter:k }));
  book("Yıldız gecesi", ["Büyük Ayı’nın yıldızlarını sırayla birleştir.", "Merak’tan Dubhe’ye doğru bir ışın çek.", "Dubhe’den, Merak–Dubhe arasının 5 katı uzakta Kutup Yıldızı’nı işaretle."], 0, "Yıldızları sırayla birleştir: Alkaid, Mizar, Alioth, Megrez, Phecda, Merak, Dubhe. Sonra Dubhe’yi Megrez’e bağla.");
  setObj("Büyük Ayı’yı çiz"); allow(["ruler"], ["seg"], "ruler");
  const drawn = new Set(); let stage = 0;
  return setTask({
    snaps:() => snaps,
    async onSeg(a, b, kind, k1, k2){ const pk = [k1, k2].sort().join(); if (!pairs.has(pk)){ SFX.bad(); toast("Bu iki yıldız Büyük Ayı’da yan yana değil. Defterdeki sıraya bak.", "bad"); return; } if (drawn.has(pk)) return;
      drawn.add(pk); seg(a, b, 0xf3d27a, "seg", { w:5 }); SFX.chalk();
      if (drawn.size === pairs.size){ stage = 1; SFX.good(); bookNow(1, "Denizciler Kutup Yıldızı’nı böyle bulur: Merak’tan Dubhe’ye bir ışın çek, aynı yönde devam et."); setObj("Kutup Yıldızı’nı bul");
        await talkAll([["algo", "Bir kepçe! Büyük Ayı aslında koca bir kepçeye benziyor."], ["husnu", "Kepçenin ucundaki iki yıldız, Merak ile Dubhe, bunlar kuzeyi gösterir. Merak’tan Dubhe’ye bir ışın çek evlat."]]);
        allow(["ruler"], ["ray"], "ruler"); TOOLS.mode = "ray"; selectTool("ruler"); } },
    rayFrom:{ x:STARS.Merak.x, y:STARS.Merak.y, key:"Merak" },
    async onRay(a, b){ if (stage !== 1) return; const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); const v = { x:STARS.Dubhe.x - a.x, y:STARS.Dubhe.y - a.y }; const perp = Math.abs(v.x * dy - v.y * dx) / L, proj = (v.x * dx + v.y * dy) / L;
      const o = seg(a, b, 0xf3d27a, "ray"); if (!(proj > 0 && perp < .25)){ SFX.bad(); toast("Işın Dubhe’nin tam üstünden geçmeli.", "bad"); await sleep(1100); fadeInk(o, 400); return; }
      stage = 2; SFX.good(); bookNow(2); setObj("Kutup Yıldızı’nı işaretle"); allow(["point"], null, "point");
      await talkAll([["husnu", "Şimdi Merak ile Dubhe arasını ölç. Kutup Yıldızı, Dubhe’den aynı yönde bu uzaklığın yaklaşık beş katı ötededir."], ["algo", "Merak ile Dubhe arası yaklaşık iki kare. Beş katı… hesap sende!"]]); },
    async onPoint(p){ if (stage !== 2) return; const d0 = dist(STARS.Merak, STARS.Dubhe); const want = d0 * 5;
      const dx = STARS.Dubhe.x - STARS.Merak.x, dy = STARS.Dubhe.y - STARS.Merak.y, L = Math.hypot(dx, dy); const v = { x:p.x - STARS.Dubhe.x, y:p.y - STARS.Dubhe.y }; const perp = Math.abs(v.x * dy - v.y * dx) / L, proj = (v.x * dx + v.y * dy) / L;
      const m = dotI(p.x, p.y, 0xf3d27a, 9);
      if (perp > .6){ SFX.bad(); toast("Kutup Yıldızı ışının üstünde olmalı.", "bad"); await sleep(900); fadeInk(m, 300); return; }
      if (Math.abs(proj - want) > .9){ SFX.bad(); toast(`Dubhe’ye ${fmt(proj)} kare uzakta oldu. ${fmt(d0)} karenin 5 katı kaç eder?`, "bad", 3600); await sleep(1100); fadeInk(m, 300); return; }
      unink(m); stage = 3; allow([]); SFX.win(); bookNow(3); dotI(POLARIS.x, POLARIS.y, 0xfff3c0, 16); txt("Kutup Yıldızı", POLARIS.x + .5, POLARIS.y + .1, { size:46, color:0xfff3c0 });
      await seaScene(() => { buildNightStars(); nightTarget = 1; fogTarget = 0; shot(Wv(9.5, 1.4, 1.6), Wv(9.5, 14, 12)); },
        async () => { await tween(1500, k => { SKYSTARS.material.opacity = k; SKYSTARS.userData.pol.material.opacity = k; }); SFX.bell(); await talk("algo", "İşte orada! Kuzey Yıldızı hiç yerinden oynamaz. Pusulan kaybolsa bile kuzeyi gökyüzünden bulursun."); }, 600);
      SKYSTARS.material.opacity = 0; SKYSTARS.userData.pol.material.opacity = 0; nightTarget = 0;
      await talk("husnu", "Aferin evlat. Gökyüzü de bir haritadır; yıldızlar da noktaları… İster doğru çiz, ister ışın, istersen de doğru parçası.");
      INK.splice(0, INK.length, ...saved); Object.assign(POINTS, savedPts); drawBase(); inkDirty = true; MUSIC.play("table"); this.finish(); }
  });
}

/* ---------------- D. the thief's night ---------------- */
function thiefNight(){
  clearBoard();
  const T = { x:6, y:10.5 }; const d1 = { x:T.x - P.F1.x, y:T.y - P.F1.y }, d2 = { x:T.x - P.F2.x, y:T.y - P.F2.y };
  const n1 = Math.hypot(d1.x, d1.y), n2 = Math.hypot(d2.x, d2.y);
  const s1 = temp(seg(P.F1, { x:P.F1.x + d1.x / n1 * 1.8, y:P.F1.y + d1.y / n1 * 1.8 }, COL.red, "seg", { dash:[10, 8], noDots:true, w:5 })), s2 = temp(seg(P.F2, { x:P.F2.x + d2.x / n2 * 1.8, y:P.F2.y + d2.y / n2 * 1.8 }, COL.red, "seg", { dash:[10, 8], noDots:true, w:5 }));
  temp(txt("Hüsnü Dede’nin gördüğü yön", P.F1.x - 1.2, P.F1.y + 2.3, { size:34, color:COL.red })); temp(txt("Kuzey Fener’den görülen yön", P.F2.x - 1.6, P.F2.y + 1.2, { size:34, color:COL.red }));
  book("Hırsızın gecesi", ["Büyük Fener’den, Hüsnü Dede’nin gördüğü yöne ışın çek.", "Kuzey Fener’den de görülen yöne ışın çek.", "İki ışının buluştuğu yeri işaretle."], 0, "Hırsız iki ışının da üstündeyse, tam ikisinin kesiştiği yerdedir.");
  setObj("Kara yelkenliyi iki ışınla yakala"); allow(["ruler"], ["ray"], "ruler"); MUSIC.play("night"); TOOLS.mode = "ray"; selectTool("ruler");
  const got = { F1:null, F2:null }; let stage = 0;
  const ang = (u, v) => Math.abs(Math.atan2(u.x * v.y - u.y * v.x, u.x * v.x + u.y * v.y)) * 180 / Math.PI;
  return setTask({
    rayFromAt(p){ return dist(p, P.F1) < dist(p, P.F2) ? { x:P.F1.x, y:P.F1.y, key:"F1" } : { x:P.F2.x, y:P.F2.y, key:"F2" }; },
    async onRay(a, b){ if (stage) return; const isF1 = a.key === "F1"; const want = isF1 ? d1 : d2; const v = { x:b.x - a.x, y:b.y - a.y };
      const o = seg(a, b, isF1 ? COL.gold : COL.blue, "ray");
      if (ang(v, want) > 4){ SFX.bad(); toast("Işın bekçinin gördüğü yönde olmalı: kırmızı kesikli çizginin üstünden geç.", "bad", 3200); await sleep(1100); fadeInk(o, 400); return; }
      if (got[a.key]) fadeInk(got[a.key], 200); got[a.key] = o; SFX.good(); bookNow((got.F1 ? 1 : 0) + (got.F2 ? 1 : 0));
      if (got.F1 && got.F2){ stage = 1; allow(["point"], null, "point"); setObj("Işınların buluştuğu yeri işaretle"); await talk("meryem", "İki ışın bir noktada buluşuyor. Kara yelkenli tam orada! İşaretle, fenerleri oraya çevirelim."); } },
    async onPoint(p){ if (stage !== 1) return; if (dist(p, T) > .45){ SFX.bad(); const m = ink({ t:"cross", p, color:COL.red, s:10 }); toast("Bu nokta iki ışının ikisinin de üstünde değil.", "bad"); await sleep(900); fadeInk(m, 300); return; }
      stage = 2; allow([]); SFX.win(); bookNow(3); temp(ink({ t:"cross", p:T, color:COL.red, s:18 }));
      let th, b1, b2;
      await seaScene(() => { nightTarget = .9; fogTarget = .25; buildNightStars(); SKYSTARS.material.opacity = .8;
          th = boatObj("pk/ship-pirate-small", 7, "#1d1a2e", true); th.position.copy(W(T.x, T.y)); th.rotation.y = .8;
          const mk = (F, L) => { const m = new THREE.Mesh(new THREE.ConeGeometry(3, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color:0xfff1b0, transparent:true, opacity:0, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending }));
            const a = W(F.x, F.y, L.h + 2), bb = W(T.x, T.y, 2); const d = bb.clone().sub(a); m.scale.set(1, d.length(), 1); m.geometry.translate(0, -.5, 0); m.position.copy(a); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize()); sScene.add(m); return m; };
          b1 = mk(P.F1, F1L); b2 = mk(P.F2, F2L); shot(Wv(T.x - 3.5, T.y - 6, 7), Wv(T.x, T.y, 1)); },
        async () => { await tween(800, k => b1.material.opacity = .28 * k); await sleep(300); await tween(800, k => b2.material.opacity = .28 * k); SFX.bell();
          await talk("narr", "İki fenerin ışığı aynı anda kara yelkenlinin üstünde buluştu. Güvertede şapkalı bir adam gözlerini kapadı.");
          const sail0 = sail(th, [{ x:T.x, y:T.y }, { x:T.x - 1.5, y:T.y + 2.5 }, { x:T.x - 3, y:T.y + 8 }], 9);
          const pg = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.1), new THREE.MeshStandardMaterial({ color:C("#efe0bb"), side:THREE.DoubleSide })); pg.rotation.x = -Math.PI / 2; pg.position.copy(W(T.x + .2, T.y - .1, .15)); sScene.add(pg); SEA.page = pg;
          await talk("yusuf", "Kaçıyor! Ama bak, kaçarken bir şey düşürdü. Suyun üstünde bir kâğıt yüzüyor!"); await sail0; }, 500);
      sScene.remove(th); sScene.remove(b1); sScene.remove(b2); if (SEA.page) sScene.remove(SEA.page); SKYSTARS.material.opacity = 0; nightTarget = 0; fogTarget = 0;
      await talkAll([["narr", "Yusuf Kaptan sandalla gidip kâğıdı sudan çıkardı. Harezmi’nin defterinden koparılmış bir sayfaydı."], ["algo", "Hırsız haritadan son noktayı da kazımış. Ama bu sayfada Harezmi’nin el yazısıyla bir not var!"]]);
      MUSIC.play("table"); this.finish(); }
  });
}

/* =================== Algo, the brass parrot =================== */
const ALGO = { o:null, wings:[], pos:new THREE.Vector3(), fly:0 };
function algoUpdate(dt, t, h, moving){ if (!ALGO.o){ ALGO.o = makeAlgo(); ALGO.o.scale.setScalar(.62); sScene.add(ALGO.o); ALGO.pos.copy(h.position); ALGO.o.traverse(c => { if (c.isMesh) c.castShadow = true; }); }
  const o = ALGO.o; o.visible = !!WALK.hero; ALGO.fly += ((moving ? 1 : 0) - ALGO.fly) * Math.min(1, dt * 2.5);
  const side = new THREE.Vector3(Math.cos(h.rotation.y), 0, -Math.sin(h.rotation.y)); const back = new THREE.Vector3(-Math.sin(h.rotation.y), 0, -Math.cos(h.rotation.y));
  const perch = h.position.clone().addScaledVector(side, -.42).add(new THREE.Vector3(0, 2.55, 0)).addScaledVector(back, .05);
  const air = h.position.clone().addScaledVector(side, -1.4).addScaledVector(back, 1.1).add(new THREE.Vector3(0, 3.6 + Math.sin(t * 2.6) * .35, 0));
  const goal = perch.lerp(air, ALGO.fly); ALGO.pos.lerp(goal, Math.min(1, dt * (ALGO.fly > .5 ? 5 : 9))); o.position.copy(ALGO.pos);
  let dr = h.rotation.y - o.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); o.rotation.y += dr * Math.min(1, dt * 6); o.rotation.x = ALGO.fly * .35;
  const flap = ALGO.fly > .15 ? Math.sin(t * 16) * 1.1 * ALGO.fly : 0; ALGO.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * (.18 + flap); }); }
function makeAlgo(){
  const g = new THREE.Group(); const brassM = new THREE.MeshStandardMaterial({ color:C("#d9a845"), metalness:.7, roughness:.32 }), dark = new THREE.MeshStandardMaterial({ color:C("#9a6420"), metalness:.65, roughness:.4 }), ivory = new THREE.MeshStandardMaterial({ color:C("#f1e4c6"), roughness:.5 });
  const sp = (r, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); g.add(o); return o; };
  const body = sp(.5, brassM, 0, .95, 0, .8, 1.15, .85); body.rotation.x = -.3;
  sp(.33, new THREE.MeshStandardMaterial({ color:C("#ecc46a"), metalness:.6, roughness:.3 }), 0, .92, .22, .75, 1, .5);
  sp(.37, brassM, 0, 1.66, .1);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(.15, .42, 16), ivory); beak.position.set(0, 1.58, .5); beak.rotation.x = Math.PI / 2 + .7; g.add(beak);
  const low = new THREE.Mesh(new THREE.ConeGeometry(.09, .18, 12), new THREE.MeshStandardMaterial({ color:C("#3b2a1a") })); low.position.set(0, 1.48, .4); low.rotation.x = Math.PI / 2 + .2; g.add(low);
  const eyeM = new THREE.MeshStandardMaterial({ color:C("#7fe6ff"), emissive:C("#36c6ff"), emissiveIntensity:1.2 });
  for (const sx of [-1, 1]){ sp(.1, eyeM, sx * .25, 1.74, .28); const ring = new THREE.Mesh(new THREE.TorusGeometry(.12, .035, 8, 20), dark); ring.position.set(sx * .26, 1.74, .27); ring.rotation.y = sx * .7; g.add(ring);
    const pv = new THREE.Group(); pv.position.set(sx * .3, 1.35, -.05); g.add(pv); const w = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 12), dark); w.scale.set(.28, 1.05, .75); w.position.set(sx * .1, -.35, 0); w.rotation.x = -.25; pv.add(w); ALGO.wings.push(pv); (g.userData.wings = g.userData.wings || []).push(pv); }
  for (let k = 0; k < 3; k++){ const c = new THREE.Mesh(new THREE.ConeGeometry(.06, .4, 8), dark); c.position.set(0, 2.03 + k * .02, .02 - k * .14); c.rotation.x = -.5 - k * .35; g.add(c); }
  for (let k = -1; k <= 1; k++){ const t = new THREE.Mesh(new THREE.ConeGeometry(.09, 1, 8), dark); t.position.set(k * .1, .35, -.45); t.rotation.x = 2.55; t.rotation.z = k * .12; g.add(t); }
  const gear = new THREE.Mesh(new THREE.TorusGeometry(.14, .045, 8, 18), new THREE.MeshStandardMaterial({ color:C("#b0602c"), metalness:.8, roughness:.3 })); gear.position.set(0, 1.0, .43); gear.rotation.x = .3; g.add(gear);
  for (let k = 0; k < 8; k++){ const tth = new THREE.Mesh(new THREE.BoxGeometry(.06, .06, .05), gear.material); const a = k / 8 * Math.PI * 2; tth.position.set(Math.cos(a) * .2, 1.0 + Math.sin(a) * .2 * .95, .44 + Math.sin(a) * .06); g.add(tth); }
  return g;
}
/* =================== portraits for the speech bubbles =================== */
window.AVATAR = {};
function renderAvatars(){
  let ar; try { ar = new THREE.WebGLRenderer({ alpha:true, antialias:true, preserveDrawingBuffer:true }); } catch(e){ return; }
  ar.setSize(256, 256, false); ar.outputEncoding = THREE.sRGBEncoding; ar.toneMapping = THREE.ACESFilmicToneMapping; ar.setClearColor(0x000000, 0);
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xfff4e0, 0x6a4a2a, 1.1)); const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(2, 3, 4); sc.add(key);
  const cam = new THREE.PerspectiveCamera(26, 1, .01, 50);
  const shotOf = (obj, headY, headR, side = .35) => { sc.add(obj); cam.position.set(side * headR * 6, headY + headR * .35, headR * 6.2); cam.lookAt(0, headY - headR * .15, 0); ar.render(sc, cam); const url = ar.domElement.toDataURL("image/png"); sc.remove(obj); return url; };
  const people = { nazli:"mc/character-female-e", riza:"mc/character-male-c", hasan:"mc/character-male-g", saadet:"mc/character-female-b", ferit:"mc/character-male-e", leyla:"mc/character-female-a", bekir:"mc/character-male-e", selma:"mc/character-female-b", cemil:"mc/character-male-f", hatice:"mc/character-female-c", necmi:"mc/character-male-d", defne:"mc/character-female-f", kerem:"mc/character-male-a", tolga:"mc/character-worker", nermin:"mc/character-female-a", nadide:"mc/character-female-e", ferhat:"mc/character-male-c", zehra:"mc/character-female-f", ozan:"mc/character-male-g", meryem:"mc/character-female-d", yusuf:"mc/character-male-b", hero_kiz1:"qc/Casual_Female", hero_kiz2:"qc/Casual3_Female", hero_erkek1:"qc/Casual_Male", hero_erkek2:"qc/Casual3_Male", rifat:"mc/character-worker", nesrin:"mc/character-female-a", husnu:"mc/character-male-e" };
  for (const [who, n] of Object.entries(people)){ const o = model(n); if (!o) continue; prepChar(o, MODEL_ALIAS[n] || n); const box = new THREE.Box3().setFromObject(o), h = box.max.y - box.min.y; o.position.y = -box.min.y; AVATAR[who] = shotOf(o, h * .74, h * .26); }
  AVATAR.hero_kiz = AVATAR.hero_kiz1; AVATAR.hero_erkek = AVATAR.hero_erkek1; AVATAR.ben = AVATAR.narr = AVATAR.hero_kiz1; AVATAR.algo = shotOf(makeAlgo(), 1.5, .62, .55);
  ar.dispose();
}

function chooseHero(){ return new Promise(res => {
  $("#titlebox").classList.add("gone"); const box = $("#herobox"); box.hidden = false;
  const cards = box.querySelectorAll(".hero"); const nm = $("#heroname"); nm.value = PLAYER.name || "";
  box.querySelector('[data-g="kiz"] img').src = AVATAR.hero_kiz || ""; box.querySelector('[data-g="erkek"] img').src = AVATAR.hero_erkek || "";
  const pick = g => { cards.forEach(c => c.classList.toggle("on", c.dataset.g === g)); setHero(g); IV.orbit = false; icam([-.6, 1.45, 7.4], [1.0, .75, 2.6], false, 1.4); IS.girl.position.set(1.4, 0, 2.6); IS.girl.rotation.y = -.35; anim(IS.girl, "emote-yes"); setTimeout(() => anim(IS.girl, "idle"), 1500); };
  cards.forEach(c => c.onclick = () => { audio(); SFX.pop(); pick(c.dataset.g); });
  pick(PLAYER.g || "kiz");
  const go = () => { const n = (nm.value || "").trim().replace(/[<>]/g, "").slice(0, 14); if (!n){ nm.classList.add("bad"); nm.focus(); toastIntro("Adını yazmayı unutma!"); return; }
    PLAYER.name = n.charAt(0).toLocaleUpperCase("tr-TR") + n.slice(1); try { localStorage.setItem("hs_player", JSON.stringify(PLAYER)); } catch(e){}
    PEOPLE.ben.n = PLAYER.name; box.hidden = true; IS.girl.position.set(-4, -1.6, 4); IS.girl.rotation.y = Math.PI; res(); };
  $("#herogo").onclick = go; nm.onkeydown = e => { nm.classList.remove("bad"); if (e.key === "Enter") go(); };
  setTimeout(() => nm.focus(), 300); }); }
function toastIntro(t){ const e = $("#herohint"); e.textContent = t; e.hidden = false; setTimeout(() => e.hidden = true, 2200); }

/* ===================================================================================
   FRONT END: music, settings, save, title screen, character creation, menus
   =================================================================================== */

/* ---------------- settings & save ---------------- */
const AUTO_Q = (() => { const coarse = matchMedia("(pointer: coarse)").matches, small = Math.min(screen.width, screen.height) < 820, mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
  if ((coarse || small) && (mem <= 3 || cores <= 4)) return "low"; if (coarse || small) return "mid"; return "high"; })();
const SETTINGS = Object.assign({ music:.55, sfx:.8, voice:1, big:false, quality:AUTO_Q }, (() => { try { return JSON.parse(localStorage.getItem("hs_settings") || "{}"); } catch(e){ return {}; } })());
const SAVE = Object.assign({ step:-1, done:[] }, (() => { try { return JSON.parse(localStorage.getItem(SK("hs_save")) || "{}"); } catch(e){ return {}; } })());
let TOTAL_STEPS = 14;
function saveSettings(){ try { localStorage.setItem("hs_settings", JSON.stringify(SETTINGS)); } catch(e){} applySettings(); }
function saveGame(flash = true){ try { localStorage.setItem(SK("hs_save"), JSON.stringify(SAVE)); localStorage.setItem("hs_cur", String(ISLAND)); localStorage.setItem("hs_player", JSON.stringify(PLAYER)); } catch(e){}
  if (flash){ const s = $("#saved"); s.classList.remove("show"); void s.offsetWidth; s.classList.add("show"); } }
function applySettings(){ POST.init(); if (master) master.gain.value = muted ? 0 : .6 * SETTINGS.sfx; MUSIC.setVol(); if (curAudio) curAudio.volume = SETTINGS.voice;
  document.body.classList.toggle("bigtext", !!SETTINGS.big);
  const pr = SETTINGS.quality === "high" ? Math.min(2, devicePixelRatio || 1) : SETTINGS.quality === "mid" ? Math.min(1.25, devicePixelRatio || 1) : .85;
  if (renderer.getPixelRatio() !== pr){ renderer.setPixelRatio(pr); onResize(); }
  const q = SETTINGS.quality; document.body.classList.toggle("q-high", q === "high");
  const sm = q === "high" ? 4096 : q === "mid" ? 2048 : 1024; if (sSun.shadow.mapSize.x !== sm){ sSun.shadow.mapSize.set(sm, sm); if (sSun.shadow.map){ sSun.shadow.map.dispose(); sSun.shadow.map = null; } }
  renderer.shadowMap.type = q === "low" ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; renderer.shadowMap.needsUpdate = true;
  POST.on = q === "high" && POST.ok; if (POST.on) POST.size(); }
/* ---------------- post effects (high quality only): soft glow + colour grade ---------------- */
const POST = { on:false, ok:false, comp:null, rp:null, bloom:null, grade:null,
  init(){ if (this.comp || !THREE.EffectComposer || !THREE.UnrealBloomPass) return; try {
      const w = innerWidth, h = innerHeight, gl2 = renderer.capabilities.isWebGL2, opt = { type:THREE.HalfFloatType, format:THREE.RGBAFormat, encoding:THREE.sRGBEncoding };
      const rt = gl2 && THREE.WebGLMultisampleRenderTarget ? new THREE.WebGLMultisampleRenderTarget(w, h, opt) : new THREE.WebGLRenderTarget(w, h, opt); if (rt.samples !== undefined) rt.samples = 4;
      this.comp = new THREE.EffectComposer(renderer, rt); this.rp = new THREE.RenderPass(sScene, sCam); this.comp.addPass(this.rp);
      this.bloom = new THREE.UnrealBloomPass(new THREE.Vector2(w, h), .2, .25, .93); this.comp.addPass(this.bloom);
      this.grade = new THREE.ShaderPass({ uniforms:{ tDiffuse:{ value:null }, sat:{ value:1.08 }, con:{ value:1.04 }, warm:{ value:.02 } },
        vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader:`uniform sampler2D tDiffuse; uniform float sat, con, warm; varying vec2 vUv;
          vec3 toS(vec3 c){ c = max(c, 0.); return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); }
          void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, sat); c = (c - .5) * con + .5; c.r += warm; c.b -= warm * .6; gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }` });
      this.comp.addPass(this.grade); this.ok = true; } catch(e){ console.warn("post", e); this.ok = false; } },
  size(){ if (this.comp){ this.comp.setPixelRatio(renderer.getPixelRatio()); this.comp.setSize(innerWidth, innerHeight); } },
  render(scene, cam, bloom = .32){ if (!this.on){ renderer.render(scene, cam); return; } this.rp.scene = scene; this.rp.camera = cam; this.bloom.strength = bloom; this.comp.render(); } };
window.__POST = () => POST;
/* frame-rate watchdog: if high quality struggles, step down once */
const FPSW = { t:0, n:0, done:false, last:0, tick(){ const now = performance.now(), dt = this.last ? Math.min(.5, (now - this.last) / 1000) : 0; this.last = now; if (window.__noWatch) return; if (this.done || SETTINGS.quality === "low" || PAUSED) return; this.t += dt; this.n++; if (this.t > 5){ const fps = this.n / this.t; this.t = 0; this.n = 0;
  if (fps < 26){ this.done = true; SETTINGS.quality = SETTINGS.quality === "high" ? "mid" : "low"; saveSettings(); } } } };

/* ---------------- music: composed in code, played with Web Audio ---------------- */
const MUSIC = { bus:null, in:null, duckG:null, song:null, next:0, step:0, timer:null, duck:1 };
const MNOTE = n => { const m = /^([A-G])(#|b)?(\d)$/.exec(n); const base = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); return 12 * (+m[3] + 1) + base; };
const MHZ = m => 440 * Math.pow(2, (m - 69) / 12);
const CHD = { D:["D3", "F#3", "A3"], Bm:["B2", "D3", "F#3"], G:["G2", "B2", "D3"], A:["A2", "C#3", "E3"], "F#m":["F#2", "A2", "C#3"], Em:["E2", "G2", "B2"] };
const MEL_A = [[["A4", 0, 2], ["D5", 2, 2], ["F#5", 4, 2]], [["F#5", 0, 3], ["E5", 3, 1], ["D5", 4, 2]], [["B4", 0, 2], ["D5", 2, 2], ["G5", 4, 2]], [["E5", 0, 4], ["C#5", 4, 2]],
  [["A4", 0, 2], ["D5", 2, 2], ["F#5", 4, 2]], [["A5", 0, 3], ["G5", 3, 1], ["F#5", 4, 2]], [["G5", 0, 2], ["F#5", 2, 2], ["E5", 4, 2]], [["C#5", 0, 2], ["E5", 2, 4]]];
const MEL_B = [[["B5", 0, 3], ["A5", 3, 1], ["G5", 4, 2]], [["A5", 0, 4], ["E5", 4, 2]], [["F#5", 0, 3], ["E5", 3, 1], ["C#5", 4, 2]], [["D5", 0, 2], ["F#5", 2, 2], ["B5", 4, 2]],
  [["B5", 0, 2], ["A5", 2, 2], ["G5", 4, 2]], [["A5", 0, 2], ["G5", 2, 2], ["E5", 4, 2]], [["F#5", 0, 4], ["E5", 4, 2]], [["D5", 0, 6]]];
const SONGS = {
  title:{ bpm:92, chords:["D", "Bm", "G", "A", "D", "F#m", "G", "A", "G", "A", "F#m", "Bm", "G", "A", "D", "D"], mel:[...MEL_A, ...MEL_B], arp:1, shaker:true, bass:true, melVol:1, padVol:1 },
  story:{ bpm:80, chords:["D", "Bm", "G", "A", "D", "F#m", "G", "A"], mel:MEL_A, arp:2, shaker:false, bass:true, melVol:.55, padVol:.9 },
  table:{ bpm:74, chords:["D", "Bm", "G", "A", "D", "F#m", "G", "A", "G", "A", "F#m", "Bm", "G", "A", "D", "D"], mel:[...new Array(8).fill(null), ...MEL_B], arp:2, shaker:false, bass:true, melVol:.4, padVol:.8, melOct:-12 },
  town:{ bpm:104, chords:["D", "G", "A", "D", "Bm", "G", "A", "D"], mel:MEL_A, arp:1, shaker:true, bass:true, melVol:.75, padVol:.7 },
  night:{ bpm:66, chords:["Bm", "G", "D", "A", "Bm", "G", "Em", "F#m"], mel:null, arp:3, shaker:false, bass:true, melVol:0, padVol:1, bells:true }
};
function impulse(sec){ const n = AC.sampleRate * sec, b = AC.createBuffer(2, n, AC.sampleRate); for (let c = 0; c < 2; c++){ const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); } return b; }
MUSIC.init = () => { if (MUSIC.bus || !AC) return; MUSIC.bus = AC.createGain(); MUSIC.duckG = AC.createGain(); MUSIC.in = AC.createGain();
  const rev = AC.createConvolver(); rev.buffer = impulse(2.6); const rg = AC.createGain(); rg.gain.value = .32;
  MUSIC.in.connect(MUSIC.duckG); MUSIC.in.connect(rev); rev.connect(rg); rg.connect(MUSIC.duckG); MUSIC.duckG.connect(MUSIC.bus); MUSIC.bus.connect(AC.destination); MUSIC.setVol(); };
MUSIC.setVol = () => { if (!MUSIC.bus) return; MUSIC.bus.gain.setTargetAtTime(muted ? 0 : SETTINGS.music * .55, AC.currentTime, .3); };
function menv(g, t, a, peak, dec, rel = null){ g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); if (rel === null) g.gain.exponentialRampToValueAtTime(.0001, t + a + dec); else { g.gain.setValueAtTime(peak, t + a + dec); g.gain.linearRampToValueAtTime(0, t + a + dec + rel); } }
const MINS = {
  pad(m, t, dur, v){ for (const det of [-7, 7]){ const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain(); o.type = "sawtooth"; o.frequency.value = MHZ(m); o.detune.value = det; f.type = "lowpass"; f.frequency.value = 760; f.Q.value = .4;
      menv(g, t, .9, .022 * v, Math.max(.1, dur - 1.2), 1.4); o.connect(f).connect(g).connect(MUSIC.in); o.start(t); o.stop(t + dur + 1.6); } },
  pluck(m, t, v){ const o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter(); o.type = "triangle"; o2.type = "sine"; o.frequency.value = MHZ(m); o2.frequency.value = MHZ(m + 12); f.type = "lowpass"; f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(700, t + .4);
    menv(g, t, .005, .07 * v, .55); o.connect(f); o2.connect(f); f.connect(g).connect(MUSIC.in); o.start(t); o2.start(t); o.stop(t + .7); o2.stop(t + .7); },
  bell(m, t, dur, v){ for (const [r, a, d] of [[1, 1, 1.8], [2.76, .25, .7], [5.4, .08, .35]]){ const o = AC.createOscillator(), g = AC.createGain(); o.type = "sine"; o.frequency.value = MHZ(m) * r; menv(g, t, .006, .085 * v * a, d + dur * .3); o.connect(g).connect(MUSIC.in); o.start(t); o.stop(t + d + dur + .2); } },
  flute(m, t, dur, v){ const o = AC.createOscillator(), g = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain(); o.type = "sine"; o.frequency.value = MHZ(m); lfo.frequency.value = 5.2; lg.gain.value = MHZ(m) * .006; lfo.connect(lg).connect(o.frequency);
    menv(g, t, .06, .05 * v, Math.max(.05, dur - .12), .25); o.connect(g).connect(MUSIC.in); o.start(t); lfo.start(t); o.stop(t + dur + .4); lfo.stop(t + dur + .4); },
  bass(m, t, v){ const o = AC.createOscillator(), g = AC.createGain(); o.type = "sine"; o.frequency.value = MHZ(m); menv(g, t, .02, .13 * v, 1.1); o.connect(g).connect(MUSIC.in); o.start(t); o.stop(t + 1.3); },
  shaker(t, v){ const n = AC.createBufferSource(), b = AC.createBuffer(1, AC.sampleRate * .06, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); n.buffer = b;
    const f = AC.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 6500; const g = AC.createGain(); g.gain.value = .022 * v; n.connect(f).connect(g).connect(MUSIC.in); n.start(t); }
};
function scheduleStep(S, i, t){ const e = 60 / S.bpm / 2, bar = Math.floor(i / 6) % S.chords.length, s = i % 6; const ch = CHD[S.chords[bar]].map(MNOTE);
  if (s === 0){ MINS.pad(ch[0] + 12, t, e * 6, S.padVol); MINS.pad(ch[1] + 12, t, e * 6, S.padVol); MINS.pad(ch[2] + 12, t, e * 6, S.padVol);
    if (S.bass) MINS.bass(ch[0] - 12, t, 1); }
  if (S.bass && s === 4) MINS.bass(ch[2] - 12, t, .6);
  if (s % S.arp === 0){ const pat = [0, 1, 2, 3, 2, 1]; const k = pat[s]; const m = k === 3 ? ch[0] + 12 : ch[k]; MINS.pluck(m + 12, t, s === 0 ? 1 : .75); }
  if (S.shaker) MINS.shaker(t, s % 3 === 0 ? 1 : .55);
  if (S.mel){ const mb = S.mel[Math.floor(i / 6) % S.mel.length]; if (mb) for (const [n, st, len] of mb) if (st === s){ const m = MNOTE(n) + (S.melOct || 0); if (S === SONGS.title || S === SONGS.town) MINS.bell(m, t, len * e, S.melVol); else MINS.flute(m, t, len * e, S.melVol); } }
  if (S.bells && s % 2 === 0 && Math.random() < .3){ const pent = [MNOTE("B5"), MNOTE("D6"), MNOTE("E6"), MNOTE("F#6"), MNOTE("A6")]; MINS.bell(pent[Math.floor(Math.random() * 5)], t + Math.random() * .1, .4, .45); } }
/* recorded score (music/*.mp3): plays from the start once, then loops its second half seamlessly; the synth stays as a fallback */
const MUSIC_META = {"title": {"start": 74.482744, "end": 148.965488}, "town": {"start": 62.307687, "end": 124.615374}, "table": {"start": 76.8, "end": 153.6}, "night": {"start": 99.310272, "end": 198.620544}, "story": {"start": 87.428481, "end": 174.856961}};
function fixLoop(buf, a, b){ const sr = buf.sampleRate, A = Math.round(a * sr), B = Math.round(b * sr), g = Math.round(.15 * sr), f = Math.round(.12 * sr); if (B > buf.length || A < g + f) return;
  for (let c = 0; c < buf.numberOfChannels; c++){ const d = buf.getChannelData(c); for (let i = 0; i < f; i++){ const k = i / f * Math.PI / 2; d[B - g - f + i] = Math.cos(k) * d[B - g - f + i] + Math.sin(k) * d[A - g - f + i]; } for (let i = 0; i < g; i++) d[B - g + i] = d[A - g + i]; } }
MUSIC.bufs = {};
MUSIC.load = name => MUSIC.bufs[name] || (MUSIC.bufs[name] = fetch(`music/${name}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))
  .then(ab => new Promise((res, rej) => AC.decodeAudioData(ab, res, rej))).then(buf => { const m = MUSIC_META[name]; fixLoop(buf, m.start, m.end); return buf; }).catch(() => null));
MUSIC.preload = () => { if (!AC || MUSIC.pre) return; MUSIC.pre = true; let q = Promise.resolve(); for (const n of Object.keys(MUSIC_META)) q = q.then(() => MUSIC.load(n)); };
MUSIC.synth = (name) => { const S = SONGS[name]; if (!S) return;
  const rev = AC.createConvolver(); rev.buffer = MUSIC.revBuf || (MUSIC.revBuf = impulse(2.6)); const rg = AC.createGain(); rg.gain.value = .32;
  MUSIC.in.connect(rev); rev.connect(rg); rg.connect(MUSIC.duckG);
  MUSIC.song = S; MUSIC.step = 0; MUSIC.next = AC.currentTime + .1;
  if (!MUSIC.timer) MUSIC.timer = setInterval(() => { const S = MUSIC.song; if (!S || !AC) return; const e = 60 / S.bpm / 2; while (MUSIC.next < AC.currentTime + .35){ scheduleStep(S, MUSIC.step, MUSIC.next); MUSIC.step++; MUSIC.next += e; } }, 90); };
MUSIC.play = (name) => { audio(); if (!AC) return; MUSIC.init(); if (!SONGS[name] && !MUSIC_META[name]) return; if (MUSIC.name === name) return; MUSIC.name = name;
  const old = MUSIC.in, oldSrc = MUSIC.src; MUSIC.song = null; MUSIC.src = null;
  if (old){ old.gain.setTargetAtTime(0, AC.currentTime, .6); setTimeout(() => { try { old.disconnect(); } catch(e){} }, 4000); }
  if (oldSrc) try { oldSrc.stop(AC.currentTime + 4); } catch(e){}
  const g = MUSIC.in = AC.createGain(); g.connect(MUSIC.duckG); g.gain.setValueAtTime(0, AC.currentTime);
  if (!MUSIC_META[name]){ g.gain.linearRampToValueAtTime(1, AC.currentTime + 2.5); MUSIC.synth(name); return; }
  MUSIC.load(name).then(buf => { if (MUSIC.name !== name || MUSIC.in !== g) return;
    if (!buf){ g.gain.linearRampToValueAtTime(1, AC.currentTime + 2.5); MUSIC.synth(name); return; }
    const m = MUSIC_META[name], src = AC.createBufferSource(); src.buffer = buf; src.loop = true; src.loopStart = m.start; src.loopEnd = m.end;
    src.connect(g); const t = AC.currentTime + .05; src.start(t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.9, t + 2); MUSIC.src = src; MUSIC.preload(); }); };
MUSIC.update = () => { if (!MUSIC.duckG) return; const talking = (curAudio && !curAudio.paused) || (window.speechSynthesis && speechSynthesis.speaking); const want = talking ? .42 : 1; if (Math.abs(want - MUSIC.duck) > .01){ MUSIC.duck = want; MUSIC.duckG.gain.setTargetAtTime(want, AC.currentTime, .25); } };
window.__MUSIC = MUSIC; window.__vol = () => SETTINGS.voice; window.__sfxv = () => SETTINGS.sfx;

/* ---------------- UI sounds ---------------- */
const UIS = { hover(){ tone(1320, .04, "sine", .05); }, click(){ tone(660, .06, "triangle", .12); tone(990, .08, "sine", .08, .04); },
  open(){ tone(523, .12, "sine", .1); tone(784, .16, "sine", .08, .07); }, back(){ tone(784, .08, "sine", .08); tone(523, .12, "sine", .08, .06); } };
function wireButtons(root){ root.querySelectorAll("button, a.btn, .isl").forEach(b => { if (b.dataset.w) return; b.dataset.w = 1; b.addEventListener("pointerenter", () => UIS.hover()); b.addEventListener("click", () => { audio(); UIS.click(); }); }); }

/* ---------------- loading screen ---------------- */
const TIPS = [
  "Harezmi, 1200 yıl önce Bağdat’ta yaşamış bir matematikçi. “Algoritma” kelimesi onun adından gelir.",
  "Işının bir başlangıç noktası vardır ama sonu yoktur, tıpkı fenerin ışığı gibi.",
  "Bir noktadan bir doğruya giden en kısa yol, o doğruya dik inen yoldur.",
  "Pergelle çizdiğin çemberin her noktası merkeze aynı uzaklıktadır.",
  "Kutup Yıldızı’nı bulan denizci, pusulası olmasa da kuzeyi bulabilir.",
  "Düzlemdeki iki doğru ya bir noktada kesişir ya da hiç kesişmez: paraleldir.",
  "Takıldığında Harezmi’nin Defteri’ne bak; görevin her adımı orada yazar.",
  "Bir bulmacada 3 kez yanılırsan ipucu alabilirsin. Ama önce kendin dene!"
];
const FE = { tipT:null }; window.__FE = FE;
FE.splash = () => { const t = $("#tip"); let i = Math.floor(Math.random() * TIPS.length); const show = () => { t.classList.remove("in"); setTimeout(() => { t.textContent = TIPS[i++ % TIPS.length]; t.classList.add("in"); }, 350); }; show(); FE.tipT = setInterval(show, 4200); };
FE.progress = f => { $("#loadbar span").style.width = Math.round(f * 100) + "%"; $("#lpct").textContent = "%" + Math.round(f * 100); };
FE.t0 = performance.now();
FE.hideSplash = async () => { const wait = 3200 - (performance.now() - FE.t0); if (wait > 0) await sleep(wait); clearInterval(FE.tipT); FE.progress(1); await sleep(400); const l = $("#loading"); l.classList.add("out"); await sleep(900); l.hidden = true; };

/* ---------------- title scene camera ---------------- */
const CAMS = {
  title:t => { IV.goalP.set(397.4 + Math.sin(t * .06) * .6, 2.5 + Math.sin(t * .11) * .12, 3.4 + Math.cos(t * .06) * .4); IV.goalL.set(401.6, 2.0, -14); IV.k = 1.6; },
  create:t => { IV.goalP.set(398.3, 2.4, -6.3); IV.goalL.set(399.2, 2.0, -1.8); IV.k = 2.4; if (IS.girlB && innerWidth > 820){ const p = IS.girlB.getWorldPosition(new THREE.Vector3()); p.y += .75; p.project(iCam); const x = (p.x + 1) / 2 * innerWidth, y = (1 - p.y) / 2 * innerHeight, d = Math.max(140, innerHeight * .2); const a = $("#cprev"), b = $("#cnext"); const X = Math.round(x), Y = Math.round(y), D = Math.round(d); if (Math.abs(X - (IS.arrX || 0)) > 2 || Math.abs(Y - (IS.arrY || 0)) > 2){ IS.arrX = X; IS.arrY = Y; a.style.left = (X - D - 29) + "px"; b.style.left = (X + D - 29) + "px"; a.style.top = b.style.top = Y + "px"; } } },
  islands:t => { IV.goalP.set(398, 9, 6); IV.goalL.set(400, 1, -30); }
};
function titleHero(){ const h = IS.girlB; if (!h) return; h.position.set(0, 1.6, -1.8); h.rotation.y = Math.PI - .25; }

/* ---------------- screens ---------------- */
function show(id){ for (const s of ["press", "menu", "create", "islands", "credits"]){ const e = $("#" + s); if (e) e.hidden = s !== id; } $("#logo").classList.toggle("small", id !== "press" && id !== "menu"); $("#logo").hidden = id === "create" || id === "islands" || id === "credits"; }
function stepLabel(){ const k = Math.max(0, SAVE.step); return `1. Ada · %${Math.round(k / TOTAL_STEPS * 100)}`; }
FE.title = () => { show("press"); IV.mode = "title"; setIntroSet("B"); titleHero(); document.body.classList.add("fe"); CAMS.title(0); IV.pos.copy(IV.goalP); IV.look.copy(IV.goalL);
  const go = () => { removeEventListener("keydown", go); $("#press").onclick = null; audio(); applySettings(); MUSIC.play("title"); UIS.open(); FE.menu(); };
  $("#press").onclick = go; addEventListener("keydown", go); };
FE.menu = () => { show("menu"); IV.mode = "title"; anim(IS.girlB, "idle");
  const has = SAVE.step >= 0 && PLAYER.name; const c = $("#m-cont"); c.hidden = !has; $("#m-new").classList.toggle("go", !has);
  if (has){ let s2 = null; try { s2 = ["2", "3", "4", "5", "6"].includes(localStorage.getItem("hs_cur")) ? JSON.parse(localStorage.getItem("hs_save" + localStorage.getItem("hs_cur")) || "{}") : null; } catch(e){} const cI = localStorage.getItem("hs_cur"), TL = (TASKS_BY[cI] || TASKS_BY[2])(); $("#m-cont .sub").textContent = s2 ? `${PLAYER.name} · ${cI}. Ada · ${Math.max(0, s2.step || 0) + 1}. görev (${(TL[s2.step || 0] || "").replace(/ \(.*\)$/, "")})` : `${PLAYER.name} · ${stepLabel()} · ${partLabel()}`; }
  const prof = $("#profile"); prof.hidden = !has; if (has){ prof.querySelector("img").src = AVATAR["hero_" + PLAYER.h] || ""; prof.querySelector("b").textContent = PLAYER.name; prof.querySelector("span").textContent = stepLabel(); prof.querySelector("i").style.width = Math.round(Math.max(0, SAVE.step) / TOTAL_STEPS * 100) + "%"; }
  wireButtons($("#menu")); setTimeout(() => ($("#menu button:not([hidden])") || {}).focus && $("#menu button:not([hidden])").focus(), 50); };
FE.newGame = async () => { if (SAVE.step > 0 && !(await confirmBox("Yeni oyun", "Kayıtlı ilerlemen silinecek. Baştan başlamak istediğine emin misin?", "Evet, baştan başla", "Vazgeç"))) return; FE.create(); };
FE.cont = () => { const cur = localStorage.getItem("hs_cur"); if (["2", "3", "4", "5", "6"].includes(cur)){ location.href = `ada${cur}.html?devam`; return; } window.__resume = Math.max(0, SAVE.step); window.__resumeSub = SAVE.sub || 0; FE.leave(false); };
FE.leave = async story => { document.body.classList.remove("fe"); show(""); $("#logo").hidden = true; IV.mode = null; await FE.begin(story); };

/* character creation */
FE.create = () => { show("create"); IV.mode = "create"; const box = $("#create"); let cur = PLAYER.h || "kiz1"; const nm = $("#cname"); nm.value = PLAYER.name || "";
  const strip = $("#cstrip"); strip.innerHTML = ""; HERO_IDS.forEach(id => { const b = el("button", { cls:"chip", type:"button", "data-id":id, "aria-label":id }, el("img", { src:AVATAR["hero_" + id] || "", alt:"" })); b.onclick = () => pick(id); strip.append(b); });
  const pick = (id, quiet) => { cur = id; setHero(id); titleHero(); strip.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c.dataset.id === id));
    $("#cg").textContent = HEROES[id].g === "kiz" ? "Kız kaşif" : "Erkek kaşif"; if (!quiet){ anim(IS.girlB, "mx-waving"); faceExpr(IS.girlB, "happy", 2600); setTimeout(() => anim(IS.girlB, "idle"), 2600); SFX.pop(); } };
  $("#cprev").onclick = () => pick(HERO_IDS[(HERO_IDS.indexOf(cur) + 3) % 4]); $("#cnext").onclick = () => pick(HERO_IDS[(HERO_IDS.indexOf(cur) + 1) % 4]);
  $("#cdice").onclick = () => { const L = NAMES[HEROES[cur].g]; let n; do n = L[Math.floor(Math.random() * L.length)]; while (n === nm.value && L.length > 1); nm.value = n; nm.classList.remove("bad"); $("#cdice").classList.remove("roll"); void $("#cdice").offsetWidth; $("#cdice").classList.add("roll"); };
  $("#cback").onclick = () => { UIS.back(); FE.menu(); };
  const go = () => { const n = (nm.value || "").trim().replace(/[<>]/g, "").slice(0, 14); if (!n){ nm.classList.add("bad"); nm.focus(); $("#cwarn").hidden = false; setTimeout(() => $("#cwarn").hidden = true, 2200); return; }
    PLAYER.name = n.charAt(0).toLocaleUpperCase("tr-TR") + n.slice(1); PLAYER.h = cur; PLAYER.g = HEROES[cur].g; PEOPLE.ben.n = PLAYER.name; SAVE.step = 0; SAVE.done = []; saveGame(false);
    anim(IS.girlB, "jump"); SFX.win && SFX.win(); const ps = FE.pendingStep; FE.pendingStep = null; if (ps != null){ SAVE.step = ps; saveGame(false); window.__resume = ps; setTimeout(() => FE.leave(false), 900); return; } window.__resume = 0; setTimeout(() => FE.leave(true), 900); };
  $("#cgo").onclick = go; nm.onkeydown = e => { nm.classList.remove("bad"); if (e.key === "Enter") go(); };
  /* drag to turn the hero around */
  let drag = null; const cvs = canvas; FE.turn = e => { if (IV.mode !== "create") return; if (e.type === "pointerdown") drag = e.clientX; else if (e.type === "pointerup") drag = null; else if (drag !== null && IS.girlB){ IS.girlB.rotation.y += (e.clientX - drag) * .012; drag = e.clientX; } };
  pick(cur, true); wireButtons(box); setTimeout(() => nm.focus(), 400); };
canvas.addEventListener("pointerdown", e => FE.turn && FE.turn(e)); addEventListener("pointermove", e => FE.turn && FE.turn(e)); addEventListener("pointerup", e => FE.turn && FE.turn(e));

/* islands */
const ISLANDS = [["Haritacılar Adası", "Temel geometrik kavramlar"], ["Pusula Kayalıkları", "Açılar"], ["Kule Adası", "Çokgenler"], ["Fener Limanı", "Doğal sayılar"], ["Pazar Adası", "Doğal sayılarla işlemler"], ["Tuzla Adası", "Geometrik nicelikler"], ["Gelgit Boğazı", "Kesirler"],
  ["Başkent", "Ondalık gösterim ve yüzdeler"], ["Üç Tüccar Adası", "Karşılaştırma"], ["Fırtına Köyü", "Veri toplama ve değerlendirme"], ["Denge Adası", "Cebirsel düşünme"], ["Harezmi’nin Atölyesi", "Örüntüler ve algoritmalar"], ["Panayır Adası", "Olasılık"]];
const ISLPOS = [[12, 78], [24, 60], [16, 38], [32, 24], [45, 40], [40, 64], [55, 80], [66, 60], [60, 34], [74, 20], [84, 40], [78, 64], [90, 82]];
FE.islands = () => { show("islands"); IV.mode = "islands"; const map = $("#imap"); map.querySelectorAll(".isl").forEach(e => e.remove());
  const path = ISLPOS.map(([x, y], i) => (i ? "L" : "M") + x * 10 + " " + y * 6).join(" "); $("#iroute").setAttribute("d", path);
  ISLANDS.forEach(([nm, topic], i) => { const done = SAVE.done.includes(i + 1), open = i <= 5, st = done ? "done" : open ? "open" : "lock";
    const b = el("button", { cls:"isl " + st, type:"button", style:`left:${ISLPOS[i][0]}%;top:${ISLPOS[i][1]}%` }, el("span", { cls:"no" }, done ? "✓" : st === "lock" ? "🔒" : String(i + 1)), el("span", { cls:"nm" }, nm), el("span", { cls:"tp" }, topic));
    b.onclick = () => { if (i === 0){ FE.tasks(); } else if (i === 1){ FE.tasks(2); } else if (i === 2){ FE.tasks(3); } else if (i === 3){ FE.tasks(4); } else if (i === 4){ FE.tasks(5); } else if (i === 5){ FE.tasks(6); } else { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); toast(`${i + 1}. Ada henüz haritada kayıp. Önce önceki adaları tamamla!`, "", 2400); } };
    map.append(b); });
  $("#iback").onclick = () => { UIS.back(); FE.menu(); }; wireButtons($("#islands")); };

/* task select for island 1 */
const TASKS_4 = ["Telsizci aranıyor (sayı tahtası)", "Fener Limanı", "Hamsi günü (rıhtım tabelaları)", "Tahtada yer kalmadı (milyonlar bölüğü)", "Konserve gemisi (basamak değeri)", "Kayıp sıfırlar", "Tabelayı oku (okunuş)", "Tahıl filosu (milyarlar bölüğü)", "Derin Su Rıhtımı (karşılaştırma)", "Saadet’in bulmacaları", "Ferit’in tersanesi", "Eski Fener"];
const TASKS_5 = ["Sarrafın keseleri (bölme)", "Büyük Pazar", "Kavanoz rafları (çarpma)", "Makbuzun sırrı (bölme bağıntısı)", "Yırtık makbuzlar (bilinmeyeni bulma)", "Kayıkçının sorusu (kalan ve kap sayısı)", "Kum saatleri (süreyi birimlere çevirme)", "Vapur tarifesi (aynı gün süre)", "Gece vapuru (ertesi gün süre)", "Panayır takvimi (iki tarih arası gün)", "Hanın yaşı (yıl, ay, gün)", "Zeytinyağı tezgâhları (birim fiyat)", "Sahte defter"];
const TASKS_6 = ["Havuzun ipi (çevre)", "Tuzla köyü", "Bütün dikdörtgenler (aynı çevre)", "Hangi taşla ölçelim? (birim kare)", "Kiremit döşeme (alan)", "Uzayan havuz", "Kes ve birleştir", "On iki kiremit (aynı alan)", "İp mi, tuz mu? (aynı çevre)", "Yırtık planlar (bilinmeyen kenar)", "Depo zemini (problem)", "Piksel bayrak", "Hırsızın havuzu"];
const TASKS_3 = ["Kapının taşları (çokgen)", "Surların planı (köşe, kenar)", "Kule tabanları (iç açı, dış açı)", "Bayrak ipleri (köşegen)", "Ustanın kalıbı (düzgün çokgen)", "Bayrak tezgâhı (üçgen çeşitleri)", "Kırık pencere (180°)", "İkizkenar çatılar", "Petek bulmacası", "Kale şehri", "İp köprüsü (iki çemberle üçgen)", "Hırsızın köşesi (üçgen inşası)"];
const TASKS_2 = ["Kayalıkların ağızları (dar, dik, geniş)", "Pusula köyü", "Dönen fener (tam açı, doğru açı, derece)", "Usturlap atölyesi (açıölçerle ölçme)", "Gizli koyun rotası (açı çizme)", "Saat kulesi", "Rüzgârgülü (komşu açılar)", "Yelken ve direk (tümler, bütünler)", "Kırık mozaik (360°)", "Kanallar (kesişen, çakışık, kesen)", "Makaslı köprü (ters açılar)", "Üç kanal bulmacası", "Hırsızın izi"];
const TASKS_BY = { 4:() => TASKS_4, 2:() => TASKS_2, 3:() => TASKS_3, 5:() => TASKS_5, 6:() => TASKS_6 };
const ISLNAME = { 4:"Fener Limanı", 2:"Pusula Kayalıkları", 3:"Kule Adası", 5:"Pazar Adası", 6:"Tuzla Adası" };
const TASKS = ISLAND === 4 ? TASKS_4 : ISLAND === 6 ? TASKS_6 : ISLAND === 5 ? TASKS_5 : ISLAND === 3 ? TASKS_3 : ISLAND === 2 ? TASKS_2 : ["Üç liman", "Kasaba gezisi", "A’dan B’ye rota", "Sisteki tekneler", "Yıldız gecesi", "Kanallar ve şamandıralar", "Defterin şifresi (sembollerle gösterim)", "Lonca bulmacaları (9 nokta, kesişmeler, aynalar)", "Fenerin çanları (çember, daire, çap)", "Bölmesiz cetvel (pergelle uzunluk taşıma)", "Denize düşen tayfalar (dikme, uzaklık, açı)", "Şamandıra hattı (paralel)", "Hırsızın gecesi", "Kayıp ada"];
FE.tasks = isl => { const w = $("#tasks"); const L = w.querySelector(".tl"); L.innerHTML = ""; UIS.open();
  if (TASKS_BY[isl]){ w.querySelector("h3").textContent = ISLNAME[isl] + " · Görevler"; L.append(el("button", { cls:"tk story", type:"button", on:{ click:() => { location.href = `ada${isl}.html?gorev=0`; } } }, el("b", {}, "▶"), el("span", {}, "Baştan: adaya varış")));
    TASKS_BY[isl]().forEach((t, i) => L.append(el("button", { cls:"tk", type:"button", on:{ click:() => { location.href = `ada${isl}.html?gorev=` + i; } } }, el("b", {}, String(i + 1)), el("span", {}, t))));
    w.hidden = false; w.querySelector(".tx").onclick = () => { UIS.back(); w.hidden = true; }; wireButtons(w); return; }
  w.querySelector("h3").textContent = "Haritacılar Adası · Görevler";
  L.append(el("button", { cls:"tk story", type:"button", on:{ click:() => { w.hidden = true; PLAYER.name ? FE.leave(true) : FE.create(); } } }, el("b", {}, "▶"), el("span", {}, "Baştan: tavan arası hikâyesi")));
  TASKS.forEach((t, i) => L.append(el("button", { cls:"tk" + (i === SAVE.step ? " cur" : ""), type:"button", on:{ click:() => { w.hidden = true; if (!PLAYER.name){ FE.pendingStep = i; FE.create(); return; } SAVE.step = i; SAVE.sub = 0; saveGame(false); window.__resume = i; window.__resumeSub = 0; FE.leave(false); } } }, el("b", {}, String(i + 1)), el("span", {}, t))));
  w.hidden = false; w.querySelector(".tx").onclick = () => { UIS.back(); w.hidden = true; }; wireButtons(w); };
/* credits */
FE.credits = () => { show("credits"); IV.mode = "title"; const r = $("#croll"); r.style.animation = "none"; void r.offsetWidth; r.style.animation = ""; $("#crback").onclick = () => { UIS.back(); FE.menu(); }; wireButtons($("#credits")); };

/* settings (menu and in-game) */
FE.settings = () => { const s = $("#settings"); s.hidden = false; UIS.open();
  for (const k of ["music", "sfx", "voice"]){ const r = $("#s-" + k); r.value = Math.round(SETTINGS[k] * 100); $("#v-" + k).textContent = r.value + "%"; r.oninput = () => { SETTINGS[k] = r.value / 100; $("#v-" + k).textContent = r.value + "%"; saveSettings(); if (k === "sfx") SFX.pop(); if (k === "voice") speak("algo", "Sesim nasıl, yeterince güzel mi?"); }; }
  s.querySelectorAll("[data-q]").forEach(b => { b.classList.toggle("on", b.dataset.q === SETTINGS.quality); b.onclick = () => { SETTINGS.quality = b.dataset.q; saveSettings(); s.querySelectorAll("[data-q]").forEach(c => c.classList.toggle("on", c === b)); }; });
  s.querySelectorAll("[data-t]").forEach(b => { b.classList.toggle("on", (b.dataset.t === "big") === !!SETTINGS.big); b.onclick = () => { SETTINGS.big = b.dataset.t === "big"; saveSettings(); s.querySelectorAll("[data-t]").forEach(c => c.classList.toggle("on", c === b)); }; });
  $("#s-reset").onclick = async () => { if (await confirmBox("İlerlemeyi sıfırla", "Bütün kayıtlar ve karakterin silinecek.", "Sil", "Vazgeç")){ try { for (const k of ["hs_save", "hs_save2", "hs_save3", "hs_save4", "hs_save5", "hs_save6", "hs_player", "hs_tele", "hs_tele2", "hs_tele4", "hs_tele5", "hs_tele6", "hs_tele3", "hs_cur", "hs_pages"]) localStorage.removeItem(k); } catch(e){} location.reload(); } };
  $("#s-close").onclick = () => { UIS.back(); s.hidden = true; }; wireButtons(s); };

/* pause */
let PAUSED = false; let pausedAudio = null;
FE.pause = on => { PAUSED = on; $("#pause").hidden = !on; if (on){ $("#p-info").textContent = `Şu an: ${partLabel()}`; UIS.open(); if (curAudio && !curAudio.paused){ pausedAudio = curAudio; curAudio.pause(); } if (AC) AC.suspend && MUSIC.bus && MUSIC.bus.gain.setTargetAtTime(SETTINGS.music * .2, AC.currentTime, .2); wireButtons($("#pause")); }
  else { UIS.back(); if (pausedAudio){ pausedAudio.play().catch(() => {}); pausedAudio = null; } MUSIC.setVol(); } };
$("#menubtn").onclick = () => FE.pause(!PAUSED);
addEventListener("keydown", e => { if (e.key === "Escape" && !document.body.classList.contains("inintro")){ if (!$("#settings").hidden){ $("#settings").hidden = true; return; } FE.pause(!PAUSED); } });
$("#p-cont").onclick = () => FE.pause(false); $("#p-set").onclick = () => FE.settings(); $("#p-rep").onclick = () => FE.report();
const partLabel = () => { const nm = TASKS[SAVE.step] || ""; return (SAVE.sub ? `${SAVE.step + 1}. görev, ${SAVE.sub + 1}. bölüm` : `${SAVE.step + 1}. görev`) + (nm ? ` (${nm.replace(/ \(.*\)$/, "")})` : ""); };
$("#p-save").onclick = () => { saveGame(true); $("#p-info").textContent = `Kaydedildi: ${partLabel()}. Devam ettiğinde buradan başlarsın.`; SFX.good(); };
$("#p-menu").onclick = () => { saveGame(false); $("#p-info").textContent = "Kaydedildi, ana menüye dönülüyor…"; setTimeout(() => { if (ISLAND === 1) location.reload(); else location.href = "ada1.html"; }, 700); };
addEventListener("beforeunload", () => { if (!document.body.classList.contains("inintro")) saveGame(false); });

/* generic confirm */
function confirmBox(title, text, yes, no){ return new Promise(res => { const c = $("#confirm"); c.querySelector("h3").textContent = title; c.querySelector("p").textContent = text; const y = c.querySelector(".yes"), n = c.querySelector(".no"); y.textContent = yes; n.textContent = no; c.hidden = false; UIS.open();
  const done = v => { c.hidden = true; res(v); }; y.onclick = () => done(true); n.onclick = () => done(false); wireButtons(c); y.focus(); }); }

/* play report: tries, hints and time for every task (kept on this device) */
const TELE = Object.assign({ tasks:{} }, (() => { try { return JSON.parse(localStorage.getItem(SK("hs_tele")) || "{}"); } catch(e){ return {}; } })()); TELE.cur = null;
TELE.start = i => { TELE.cur = { i, name:TASKS[i] || ("Görev " + (i + 1)), t0:Date.now(), fails:0, hints:0, idle:0 }; };
TELE.end = () => { const c = TELE.cur; if (!c) return; c.dur = Math.round((Date.now() - c.t0) / 1000); c.date = new Date().toISOString().slice(0, 10); const old = TELE.tasks[c.i]; c.plays = (old && old.plays || 0) + 1; delete c.t0; TELE.tasks[c.i] = c; TELE.cur = null;
  try { localStorage.setItem(SK("hs_tele"), JSON.stringify({ tasks:TELE.tasks })); } catch(e){} };
TELE.fail = () => { if (TELE.cur) TELE.cur.fails++; }; TELE.hint = () => { if (TELE.cur) TELE.cur.hints++; };
{ const _bad = SFX.bad; SFX.bad = (...a) => { TELE.fail(); return _bad.apply(SFX, a); }; }
const mmss = s => `${Math.floor(s / 60)} dk ${String(s % 60).padStart(2, "0")} sn`;
FE.report = () => { const r = $("#report"); const tb = r.querySelector("tbody"); tb.innerHTML = ""; let tot = 0, tf = 0, th = 0, n = 0; UIS.open();
  TASKS.forEach((nm, i) => { const t = TELE.tasks[i]; const live = TELE.cur && TELE.cur.i === i ? TELE.cur : null; const row = el("tr", {});
    if (!t && !live){ row.append(el("td", {}, String(i + 1)), el("td", {}, nm), el("td", { cls:"mut", colspan:"4" }, "henüz oynanmadı")); tb.append(row); return; }
    const d = t || { fails:live.fails, hints:live.hints, dur:Math.round((Date.now() - live.t0) / 1000) }; n++; tot += d.dur; tf += d.fails; th += d.hints;
    const flag = d.fails >= 6 || d.hints >= 2 ? "zor" : d.fails >= 3 || d.hints ? "orta" : "rahat"; row.className = flag;
    row.append(el("td", {}, String(i + 1)), el("td", {}, nm + (live ? " (şu an)" : "")), el("td", {}, mmss(d.dur)), el("td", {}, String(d.fails)), el("td", {}, String(d.hints)), el("td", {}, flag === "zor" ? "🔴 Takıldı" : flag === "orta" ? "🟡 Biraz zorlandı" : "🟢 Rahat")); tb.append(row); });
  r.querySelector(".sum").textContent = n ? `${PLAYER.name || "Oyuncu"} · ${n} görev · toplam ${mmss(tot)} · ${tf} hatalı deneme · ${th} ipucu` : "Henüz görev oynanmadı.";
  r.hidden = false; r.querySelector(".rx").onclick = () => { UIS.back(); r.hidden = true; }; wireButtons(r); };
/* "Defterine yeni sayfa": a concept the child just lived through goes into Harezmi's notebook as a small card */
const PAGES = (() => { try { return JSON.parse(localStorage.getItem("hs_pages") || "[]"); } catch(e){ return []; } })();
function pageCard(title, body){ return new Promise(res => { if (!PAGES.includes(title)){ PAGES.push(title); try { localStorage.setItem("hs_pages", JSON.stringify(PAGES)); } catch(e){} }
  let c = $("#pagecard"); if (!c){ c = el("div", { id:"pagecard" }); document.body.append(c); }
  c.innerHTML = ""; c.append(el("div", { cls:"pc1" }, "📖 Defterine yeni sayfa"), el("div", { cls:"pc2" }, title), el("div", { cls:"pc3" }, body), el("div", { cls:"pc4" }, `${PAGES.length}. sayfa`));
  c.classList.remove("on"); void c.offsetWidth; c.classList.add("on"); [784, 988, 1175].forEach((f, i) => tone(f, .22, "sine", .06, i * .08));
  const ms = Math.max(4200, body.length * 55) / (window.__speed || 1); setTimeout(() => { c.classList.remove("on"); res(); }, ms); }); }
/* chapter card */
FE.chapter = async () => { const c = $("#chapter"); c.hidden = false; c.classList.remove("on"); void c.offsetWidth; c.classList.add("on"); [523, 659, 784, 1046].forEach((f, i) => tone(f, .5, "sine", .07, i * .12)); await sleep(3300); c.hidden = true; };

/* menu buttons */
$("#m-cont").onclick = () => FE.cont(); $("#m-new").onclick = () => FE.newGame(); $("#m-isl").onclick = () => FE.islands(); $("#m-set").onclick = () => FE.settings(); $("#m-cred").onclick = () => FE.credits();
addEventListener("keydown", e => { if ($("#menu").hidden || !document.body.classList.contains("fe")) return; if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return; const bs = [...$("#menu").querySelectorAll("nav button:not([hidden])")]; const i = bs.indexOf(document.activeElement); const j = (i + (e.key === "ArrowDown" ? 1 : -1) + bs.length) % bs.length; bs[j].focus(); UIS.hover(); e.preventDefault(); });

/*@@LEVEL2@@*/
async function boot(){ if (ISLAND === 4) return boot4(); if (ISLAND === 6) return boot6(); if (ISLAND === 5) return boot5(); if (ISLAND === 3) return boot3(); if (ISLAND === 2) return boot2();
  FE.splash();
  try { await Promise.race([Promise.all([document.fonts.load("italic 700 40px Caveat"), document.fonts.load("700 40px Caveat"), document.fonts.load("700 20px 'Baloo 2'"), document.fonts.load("800 20px 'Baloo 2'")]), sleep(3000)]); } catch(e){}
  await loadModels(f => FE.progress(f * .92)); console.log("LOADED");
  drawBase(); redraw(); buildProps(); buildTools(); buildBook3D(); buildSea(); FE.progress(.96); renderAvatars(); try { buildIntro(); } catch(e){ console.error("INTRO", e && e.stack); throw e; } try { buildStorySets(); } catch(e){ console.warn("story sets", e); } try { buildTitleDressing(); } catch(e){ console.warn("title", e); } if (ISLAND === 1) try { buildHall(); } catch(e){ console.warn("hall", e); } setHero(PLAYER.h); try { const rt = new THREE.WebGLRenderTarget(64, 64, { type:THREE.HalfFloatType, encoding:THREE.sRGBEncoding }), keep = [], fc = []; iScene.traverse(c => { if (c.isMesh || c.isPoints || c.isSprite){ fc.push([c, c.frustumCulled]); c.frustumCulled = false; } }); for (const grp of [IS.heroA, IS.heroB, IS.heroE, IS.hallHero]) if (grp) for (const k in grp){ keep.push([grp[k], grp[k].visible]); grp[k].visible = true; }
    const views = { A:[[0, 1.5, 4], [0, 1, -3]], B:[[397, 3, 3.4], [401, 2, -14]], C:[[HX, 2.5, 4], [HX, 1, -3]], D:[[-12, 5, DZ + 15], [0, 3, DZ]], E:[[0, 1.4, EZ + 4], [0, 1.2, EZ - 3]] };
    for (const k of ["A", "C", "D", "E", "B"]){ if (k === "C" && !IS.hall) continue; setIntroSet(k); iCam.position.set(...views[k][0]); iCam.lookAt(...views[k][1]); renderer.setRenderTarget(rt); renderer.render(iScene, iCam); renderer.setRenderTarget(null); renderer.render(iScene, iCam); }
    keep.forEach(([o, v]) => o.visible = v); fc.forEach(([o, v]) => o.frustumCulled = v); rt.dispose(); } catch(e){ console.warn("warmup", e); } setIntroSet("B"); titleHero();
  ACTIVE = "intro"; document.body.classList.add("inintro"); IV.mode = "title"; onResize(); applySettings();
  requestAnimationFrame(tick);
  book("", ["“Haritayı okuyamayan denize açılamaz.”"], -1, "Harezmi");
  if (PLAYER.name) PEOPLE.ben.n = PLAYER.name;
  FE.begin = async (story) => { audio(); applySettings(); IV.mode = null; MUSIC.play(story ? "story" : "table"); if (story){ setIntroSet("A"); await playStory(); }
    await fade(true, 500); $("#intro").hidden = true; document.body.classList.remove("inintro"); ACTIVE = "table"; MUSIC.play("table"); await FE.chapter(); run(); };
  if (window.__auto || window.__startAt){ $("#loading").hidden = true; $("#fade").style.opacity = 0; document.body.classList.remove("fe"); IV.mode = null; FE.begin(false); return; }
  await FE.hideSplash(); $("#fade").style.opacity = 0; FE.title();
}
boot();
})();
