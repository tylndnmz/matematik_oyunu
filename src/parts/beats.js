/* ---------- extra sets for the storyboard: D = grandpa's house (outside), E = upstairs corridor ---------- */
const DZ = -400, EZ = -800;
function buildStorySets(){
  /* set D: the house on the hill on a summer afternoon */
  const D = new THREE.Group(); D.position.set(0, 0, DZ); D.visible = false; iScene.add(D); IS.setD = D;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 12), new THREE.ShaderMaterial({ side:THREE.BackSide, depthWrite:false, vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader:"varying vec3 vP; void main(){ float h = clamp(vP.y, 0., 1.); vec3 c = mix(vec3(1.,.9,.72), vec3(.42,.72,.95), pow(h, .6)); gl_FragColor = vec4(c, 1.); }" })); D.add(sky);
  const ground = put(new THREE.CylinderGeometry(40, 46, 4, 40), mat("#79b94e"), 0, -2, 0, D); ground.receiveShadow = true;
  put(new THREE.PlaneGeometry(500, 500), new THREE.MeshBasicMaterial({ color:C("#4fb8cf") }), 0, -3.5, 0, D, false).rotation.x = -Math.PI / 2;
  const house = cottage(2.2, "#f3e2c2", "#b5523a"); D.add(house); IS.houseD = house;
  { const w = 3 * 2.2, d = 2.6 * 2.2, h = 2.1 * 2.2, s = 2.2; const gy = .45 * s + h + 1.5 * s * .45;
    put(new THREE.TorusGeometry(.55, .1, 8, 24), mat("#5a3520"), 0, gy, d / 2 + .38, D); const gl = put(new THREE.CircleGeometry(.5, 24), new THREE.MeshStandardMaterial({ color:C("#ffe9a8"), emissive:C("#ffcf70"), emissiveIntensity:.5 }), 0, gy, d / 2 + .36, D, false); IS.roundWinD = gl; }
  for (const [x, z, n, h] of [[-9, -4, "ft/tree-high-round", 7], [9, -6, "ft/tree", 6], [-12, 6, "ft/tree", 5], [12, 4, "ft/tree-high-round", 6], [-4, -12, "ft/tree", 6]]){ const t = iprop(n, h, x, z, Math.random() * 6, D); if (t) SWAY.push && SWAY.push({ o:t, a:.02, f:.7 + Math.random() * .4, p:Math.random() * 6 }); }
  /* garden: fence, flowers, path, car, clothes line */
  const fm = mat("#f4efe4"); for (let i = -10; i <= 10; i++){ put(new THREE.BoxGeometry(.18, 1.1, .12), fm, i * 1.1, .55, 11, D); } put(new THREE.BoxGeometry(22.5, .12, .1), fm, 0, .85, 11, D); put(new THREE.BoxGeometry(22.5, .12, .1), fm, 0, .4, 11, D);
  for (let i = 0; i < 80; i++){ const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 9; const c = ["#e84a5f", "#ffcc4d", "#f4f1ff", "#c86bfa"][i % 4]; put(new THREE.SphereGeometry(.14, 6, 5), mat(c), Math.cos(a) * r, .2, Math.sin(a) * r * .8 + 2, D, false); }
  put(new THREE.BoxGeometry(1.6, .04, 9), mat("#d9c7a0"), -1.5, .02, 7, D, false);
  { const car = new THREE.Group(); car.position.set(6.5, 0, 6.5); car.rotation.y = -.5; D.add(car); put(new THREE.BoxGeometry(3.6, .9, 1.8), mat("#d24b3e"), 0, .75, 0, car); put(new THREE.BoxGeometry(2, .7, 1.6), mat("#d24b3e"), -.2, 1.5, 0, car); put(new THREE.BoxGeometry(1.9, .55, 1.62), new THREE.MeshStandardMaterial({ color:C("#bfe6f2"), roughness:.1 }), -.2, 1.52, 0, car, false);
    for (const [x, z] of [[-1.2, .9], [1.2, .9], [-1.2, -.9], [1.2, -.9]]) put(new THREE.CylinderGeometry(.38, .38, .3, 14), mat("#222"), x, .38, z, car).rotation.x = Math.PI / 2; }
  { const pm = mat("#8a6a48"); put(new THREE.CylinderGeometry(.08, .08, 2.4, 6), pm, -10, 1.2, 1, D); put(new THREE.CylinderGeometry(.08, .08, 2.4, 6), pm, -5, 1.2, 3, D);
    const ln = put(new THREE.CylinderGeometry(.015, .015, 5.4, 4), mat("#eee"), -7.5, 2.3, 2, D, false); ln.rotation.z = Math.PI / 2; ln.rotation.y = .38;
    IS.towels = []; ["#4aa3df", "#f2c14e", "#e35d6a"].forEach((c, i) => { const p = new THREE.Group(); p.position.set(-9 + i * 1.5, 2.28, 1.4 + i * .6); p.rotation.y = .38; D.add(p); const t = put(new THREE.PlaneGeometry(.9, 1.1), new THREE.MeshStandardMaterial({ color:C(c), side:THREE.DoubleSide }), 0, -.55, 0, p); IS.towels.push(p); }); }
  for (const [x, y, z, s] of [[-30, 26, -60, 6], [20, 30, -70, 8], [50, 22, -40, 5]]){ for (let k = 0; k < 4; k++) put(new THREE.SphereGeometry(s * (.6 + k * .1), 10, 8), new THREE.MeshBasicMaterial({ color:0xffffff }), x + k * s * .8, y + Math.sin(k) * s * .2, z, D, false).scale.y = .55; }
  IS.lightsD = []; { const sun = new THREE.DirectionalLight(0xfff0d6, 1.6); sun.position.set(20, 30, 25 + DZ); sun.target.position.set(0, 0, DZ); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left:-25, right:25, top:25, bottom:-25, near:1, far:90 }); iScene.add(sun); iScene.add(sun.target); IS.lightsD.push(sun);
    const hm = new THREE.HemisphereLight(0xcfe8ff, 0x6a8a40, .55); iScene.add(hm); IS.lightsD.push(hm); }
  /* set E: the upstairs corridor with the forbidden hatch */
  const E = new THREE.Group(); E.position.set(0, 0, EZ); E.visible = false; iScene.add(E); IS.setE = E;
  const ft = woodTex(); ft.repeat.set(1, 4); put(new THREE.BoxGeometry(3.2, .1, 12), new THREE.MeshStandardMaterial({ map:ft, color:C("#c98e5a") }), 0, -.05, 0, E);
  const wall = mat("#e9d7b4", { flatShading:false }), trim = mat("#6a4026");
  for (const sx of [-1, 1]){ put(new THREE.BoxGeometry(.1, 3, 12), wall, sx * 1.6, 1.5, 0, E); put(new THREE.BoxGeometry(.12, .9, 12), trim, sx * 1.56, .45, 0, E);
    for (const z of [-3, 2.5]){ put(new THREE.BoxGeometry(.08, 2.1, 1), mat("#8a5530"), sx * 1.52, 1.05, z, E); put(new THREE.SphereGeometry(.05, 8, 6), mat("#d6a640", { metalness:.8 }), sx * 1.46, 1.05, z + .35, E); }
    for (const z of [-.6, 4.4]){ const f = put(new THREE.BoxGeometry(.05, .6, .8), trim, sx * 1.53, 1.8, z, E); put(new THREE.PlaneGeometry(.62, .46), mat(["#7fb0c8", "#c98e5a", "#9cc48a"][Math.abs(Math.round(z)) % 3]), sx * 1.5, 1.8, z, E, false).rotation.y = -sx * Math.PI / 2; } }
  put(new THREE.BoxGeometry(3.2, .1, 12), wall, 0, 3.05, 0, E); put(new THREE.BoxGeometry(3.2, 3, .1), wall, 0, 1.5, -6, E);
  put(new THREE.BoxGeometry(1.3, .06, 1.3), mat("#3b2416"), 0, 2.98, 0, E); put(new THREE.BoxGeometry(1.1, .04, 1.1), mat("#7a4a2a"), 0, 2.95, 0, E);
  { const rope = put(new THREE.CylinderGeometry(.012, .012, .9, 4), mat("#c8b28a"), .35, 2.5, 0, E, false); const sg = new THREE.Group(); sg.position.set(.35, 2.05, 0); E.add(sg); IS.signE = sg;
    const tx = cvTex(256, 160, (x, w, h) => { x.fillStyle = "#c9a26a"; x.fillRect(0, 0, w, h); x.strokeStyle = "#7a5a2a"; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = "#b3261e"; x.font = "900 74px Caveat, cursive"; x.textAlign = "center"; x.textBaseline = "middle"; x.save(); x.translate(w / 2, h / 2); x.rotate(-.08); x.fillText("YASAK!", 0, 4); x.restore(); });
    put(new THREE.PlaneGeometry(.45, .28), new THREE.MeshStandardMaterial({ map:tx, side:THREE.DoubleSide }), 0, -.14, 0, sg, false); }
  { const ck = new THREE.Group(); ck.position.set(-1.52, 2.1, -4.6); ck.rotation.y = Math.PI / 2; E.add(ck); put(new THREE.CylinderGeometry(.28, .28, .06, 24), mat("#f3ead6"), 0, 0, 0, ck).rotation.x = Math.PI / 2; put(new THREE.TorusGeometry(.29, .03, 6, 24), trim, 0, 0, 0, ck);
    const hh = put(new THREE.BoxGeometry(.02, .16, .02), mat("#222"), 0, .07, .04, ck, false); const mh = put(new THREE.BoxGeometry(.015, .23, .015), mat("#222"), 0, .1, .05, ck, false); IS.clockE = [hh, mh]; }
  put(new THREE.BoxGeometry(1.2, .02, 8), mat("#a8402e"), 0, .01, 0, E, false);
  IS.lightsE = []; { const l = new THREE.PointLight(0xffc488, 1.2, 9, 1.6); l.position.set(0, 2.6, 3 + EZ); iScene.add(l); IS.lightsE.push(l); const l2 = new THREE.PointLight(0xffe0b0, .5, 7, 1.6); l2.position.set(0, 2.6, -3 + EZ); iScene.add(l2); IS.lightsE.push(l2); }
  IS.heroE = {}; for (const [k, n] of Object.entries(HEROES).map(([id, H]) => [id, H.n])){ const g = ichar(n, 1.25); if (g){ withMixer(g, n); g.position.set(0, 0, 1.4); g.rotation.y = Math.PI; g.visible = false; E.add(g); IS.heroE[k] = g; anim(g, "idle"); } }
  /* the folding map that opens on the attic floor */
  { const MW = 1.83, MD = 2.5, pw = MW / 3; const root = new THREE.Group(); root.position.set(-3.6, .035, -.6); root.visible = false; IS.attic.add(root); IS.mapF = root; IS.mapDim = { MW, MD, x0:-3.6, z0:-.6 };
    const back = new THREE.MeshStandardMaterial({ color:C("#e2cfa0"), roughness:.95 });
    const panel = (i, parent) => { const t = new THREE.CanvasTexture(mapC); t.encoding = THREE.sRGBEncoding; t.repeat.set(1 / 3, 1); t.offset.set(i / 3, 0); MAPTEX.push(t);
      const f = new THREE.Mesh(new THREE.PlaneGeometry(pw, MD), new THREE.MeshStandardMaterial({ map:t, roughness:.95 })); f.rotation.x = -Math.PI / 2; f.position.set(pw / 2, .002, 0); f.receiveShadow = true; parent.add(f);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(pw, MD), back); b.rotation.x = Math.PI / 2; b.position.set(pw / 2, 0, 0); parent.add(b); };
    panel(0, root); const h1 = new THREE.Group(); h1.position.set(pw, .006, 0); root.add(h1); panel(1, h1); const h2 = new THREE.Group(); h2.position.set(pw, .006, 0); h1.add(h2); panel(2, h2); IS.mapH = [h1, h2]; }
  /* a crab for the pier */
  { const c = new THREE.Group(); const cm = mat("#e0513a"); put(new THREE.SphereGeometry(.18, 12, 8), cm, 0, .12, 0, c).scale.set(1.3, .6, 1); for (const s of [-1, 1]){ put(new THREE.SphereGeometry(.07, 8, 6), cm, s * .26, .14, .12, c); for (let k = 0; k < 3; k++) put(new THREE.BoxGeometry(.18, .025, .025), cm, s * .22, .06, -.08 + k * .08, c).rotation.z = s * .5; put(new THREE.SphereGeometry(.03, 6, 5), mat("#111"), s * .06, .25, .12, c); }
    c.position.set(1.4, .55, 2); c.visible = false; IS.setB.add(c); IS.crab = c; }
  /* dusty Algo: remember his real materials so the sneeze can blow the dust off */
  IS.algoMats = []; IS.algo.traverse(o => { if (o.isMesh){ IS.algoMats.push([o, o.material]); } });
}
function algoDust(on){ if (!IS.algoMats) return; const dm = new THREE.MeshStandardMaterial({ color:C("#ece6da"), roughness:.95, metalness:0 }); for (const [o, m] of IS.algoMats) o.material = on ? dm : m; }
function puffAt(p, n = 22, col = 0xd9cdb5, spread = 1.2){ for (let i = 0; i < n; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(.05 + Math.random() * .07, 6, 5), new THREE.MeshBasicMaterial({ color:col, transparent:true, opacity:.8 })); s.position.copy(p); iScene.add(s);
  const v = new THREE.Vector3((Math.random() - .5) * spread, Math.random() * .8, (Math.random() - .5) * spread); tween(1300, k => { s.position.addScaledVector(v, .02); s.material.opacity = .8 * (1 - k); s.scale.setScalar(1 + k * 2); }).then(() => iScene.remove(s)); } }
function glint(p){ const s = new THREE.Sprite(new THREE.SpriteMaterial({ color:0xfff2b0, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false })); s.position.copy(p); iScene.add(s); tween(700, k => { const q = Math.sin(k * Math.PI); s.scale.set(.8 * q, .8 * q, 1); s.material.rotation = k * 2; }).then(() => iScene.remove(s)); }
function hornSound(){ if (!AC || muted) return; const g = AC.createGain(); g.gain.setValueAtTime(0, AC.currentTime); g.gain.linearRampToValueAtTime(.22, AC.currentTime + .15); g.gain.setValueAtTime(.22, AC.currentTime + 1.2); g.gain.linearRampToValueAtTime(0, AC.currentTime + 1.7);
  const f = AC.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 600; for (const fr of [98, 147]){ const o = AC.createOscillator(); o.type = "sawtooth"; o.frequency.value = fr; o.connect(f); o.start(); o.stop(AC.currentTime + 1.8); } f.connect(g).connect(master); }
function creakSound(){ if (!AC || muted) return; const o = AC.createOscillator(), g = AC.createGain(); o.type = "square"; o.frequency.setValueAtTime(180, AC.currentTime); o.frequency.linearRampToValueAtTime(90, AC.currentTime + .7); g.gain.setValueAtTime(.05, AC.currentTime); g.gain.linearRampToValueAtTime(0, AC.currentTime + .8); const f = AC.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 700; o.connect(f).connect(g).connect(master); o.start(); o.stop(AC.currentTime + .8); }
const W2 = (p) => p;   /* attic coords are local to the attic group at the origin */
function wingsOf(al){ return (al && al.userData.wings) || []; }
async function flap(al, ms = 900, amp = .9){ const ws = wingsOf(al); await tween(ms, k => ws.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * Math.abs(Math.sin(k * 18)) * amp * (1 - k * .3))); ws.forEach(w => w.rotation.z = 0); }
function storyUpdate(dt, t){ if (IS.towels) IS.towels.forEach((p, i) => p.rotation.x = Math.sin(t * 1.8 + i) * .18); if (IS.signE) IS.signE.rotation.z = Math.sin(t * 1.3) * .12;
  if (IS.clockE){ IS.clockE[1].rotation.z = -t * .5; IS.clockE[0].rotation.z = -t * .04; } }
/* hero helpers */
const heroE = () => IS.heroE && IS.heroE[PLAYER.h];
const lerpK = (a, b, k) => a + (b - a) * k;
/* ---------- what happens on screen while each sentence is spoken (28 shots, 12 lines) ---------- */
const BEATS = [
  /* 1: house → corridor → wink → hatch */
  async (est) => { algoDust(true); IS.mapF && (IS.mapF.visible = false); IS.book.visible = false; IB.spread = 0; IB.title = 0; IB.quote = 0; IB.route = 0; IB.x = 0; drawIBook();
    setIntroSet("D"); icam([-16, 7, DZ + 26], [0, 4, DZ], true); icam([-4, 5.2, DZ + 12.5], [0, 6.2, DZ + 3], false, .32); await sleep(est * .36);
    setIntroSet("E"); const h = heroE(); if (h){ h.position.set(0, 0, 1.6); h.rotation.y = Math.PI; anim(h, "idle"); } icam([.7, .45, 3.8], [0, 2.7, .2], true); icam([.5, .6, 3.2], [0, 2.6, 0], false, .4); await sleep(est * .24);
    if (h){ tween(500, k => h.rotation.y = Math.PI * (1 - k)); } icam([0, 1.05, 3.0], [0, 1.0, 1.6], true); await sleep(est * .16);
    setIntroSet("A"); IS.girl.position.set(-4, -1.6, 4); IS.girl.rotation.y = Math.PI; icam([-2.0, 1.5, 1.6], [-4, .4, 4], true); creakSound(); await sleep(250); puffAt(new THREE.Vector3(-4, .2, 4), 26);
    anim(IS.girl, "walk"); await tween(Math.max(1200, est * .14), k => IS.girl.position.y = -1.6 + 1.6 * (1 - Math.pow(1 - k, 2))); anim(IS.girl, "idle"); },
  /* 2: wide attic → push to the chest → tilt up to the dusty parrot */
  async (est) => { icam([-5.5, 2.6, 7.4], [-1, 1, -2], true); icam([-4.6, 2.4, 6.4], [-.5, 1, -2.4], false, .3); walkTo(IS.girl, -.6, -1.0, est * .42); await sleep(est * .45);
    icam([.1, 1.2, -.4], [.5, .5, -2.6], false, .6); await sleep(est * .27); icam([1.4, 1.35, -1.3], [2.1, 1.55, -2.9], false, .6); IS.girl.rotation.y = 2.4; },
  /* 3: sneeze, brass under the dust, bow, shake */
  async (est) => { icam([2.75, 1.72, -1.6], [2.1, 1.6, -2.9], true); const al = IS.algo; await tween(500, k => { al.scale.y = .28 * (1 + k * .08); al.rotation.x = -k * .2; });
    sneezeSound(); al.scale.y = .28; al.rotation.x = .15; algoDust(false); sneezePuff(); glint(al.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(.1, .5, .1)));
    IS.algoEyes.forEach(e => { e.material.emissiveIntensity = 1.4; e.material.color.set("#7fe6ff"); }); SFX.pop(); anim(IS.girl, "emote-no");
    await tween(400, k => al.rotation.x = .15 * (1 - k)); await sleep(est * .12);
    icam([1.0, 1.55, -1.2], [2.1, 1.5, -2.9], false, .7); const ws = wingsOf(al); await tween(600, k => ws.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * k * 1.1)); await tween(500, k => al.rotation.x = Math.sin(k * Math.PI) * .45); ws.forEach(w => w.rotation.z = 0);
    await sleep(est * .15); icam([3.4, 1.9, .5], [1.2, 1.1, -2.4], false, .6); await tween(900, k => al.rotation.z = Math.sin(k * 30) * .3 * (1 - k)); puffAt(al.getWorldPosition(new THREE.Vector3()), 14); anim(IS.girl, "emote-no"); },
  /* 4: chest opens with golden light → book → title page → close-up */
  async (est) => { IS.girl.position.set(-.1, 0, -1.4); IS.girl.rotation.y = Math.PI * .95; anim(IS.girl, "idle"); icam([1.15, .42, -1.15], [.5, .6, -2.6], true); creakSound();
    if (IS.lid) tween(1100, k => IS.lid.rotation.x = -.18 - k * 1.55); if (!IS.chestGlow){ IS.chestGlow = new THREE.PointLight(0xffc25a, 0, 4, 2); IS.chestGlow.position.set(.5, .7, -2.5); IS.attic.add(IS.chestGlow); } tween(1200, k => IS.chestGlow.intensity = k * 2.2);
    anim(IS.girl, "pick-up"); await sleep(est * .28);
    IS.book.position.set(.2, .06, -1.75); IS.book.rotation.y = 0; IS.book.visible = true; IS.bookHinge.rotation.z = -Math.PI + .02; icam([.25, 1.55, -1.1], [.2, .05, -1.75], true); icam([.1, 1.2, -1.25], [.1, .05, -1.75], false, .5);
    await tween(1300, k => IS.bookHinge.rotation.z = -Math.PI + .02 + (Math.PI - .02) * (1 - Math.pow(1 - k, 3))); await ib("title", 1100); await sleep(est * .2);
    icam([.4, 1.05, -.4], [-.1, .95, -1.4], false, .7); const ws = wingsOf(IS.algo); await tween(700, k => ws.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * Math.sin(k * Math.PI) * .6)); },
  /* 5: the first sentence writes itself */
  async (est) => { icam([.65, .95, -1.35], [.65, .05, -1.75], true); icam([.62, .8, -1.45], [.62, .05, -1.75], false, .3); IB.quote = 0; await sleep(500); await tween(est * .75, k => { IB.quote = k; drawIBook(); }); },
  /* 6: sketches → a folded map → it unfolds on the floor */
  async (est) => { icam([-.35, 1.5, -.7], [.3, .05, -1.75], true); const pg = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.24), new THREE.MeshStandardMaterial({ color:C("#eadcb9"), side:THREE.DoubleSide })); pg.geometry.translate(.45, 0, 0); pg.rotation.x = -Math.PI / 2;
    const piv = new THREE.Group(); piv.add(pg); piv.position.set(0, .1, 0); IS.book.add(piv); await tween(900, k => { piv.rotation.z = k * Math.PI; if (k > .5 && !IB.spread){ IB.spread = 1; drawIBook(); } }); IS.book.remove(piv);
    await sleep(est * .3); icam([.9, .9, -1.3], [.75, .05, -1.75], false, .7); await sleep(est * .15);
    const M = IS.mapDim; IS.mapH[0].rotation.z = Math.PI; IS.mapH[1].rotation.z = -Math.PI; IS.mapF.visible = true; IS.girl.position.set(-2.7, 0, 1.4); IS.girl.rotation.y = Math.PI; anim(IS.girl, "sit"); IS.book.visible = false;
    icam([M.x0 + .9, 2.4, M.z0 + 2.2], [M.x0 + .9, 0, M.z0], true); SFX.pop && SFX.pop(); await tween(900, k => IS.mapH[0].rotation.z = Math.PI * (1 - Math.pow(k, .8))); await tween(900, k => IS.mapH[1].rotation.z = -Math.PI * (1 - Math.pow(k, .8))); },
  /* 7: the red line runs island to island → the chest drawing */
  async (est) => { const M = IS.mapDim; const wp = (px, py) => [M.x0 + px / 1024 * M.MW, .03, M.z0 - M.MD / 2 + py / 1400 * M.MD]; IB.route = 0; IB.x = 0;
    await tween(est * .62, k => { IB.route = k; drawIBook(); const seg = k * 12, i = Math.min(11, Math.floor(seg)), f = seg - i; const a = MAP13[i], b = MAP13[i + 1]; const p = wp(a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f);
      IV.goalP.set(p[0], 1.25, p[2] + .9); IV.goalL.set(p[0], 0, p[2]); IV.k = 2; });
    const e = wp(MAP13[12][1], MAP13[12][2]); icam([e[0], .75, e[2] + .45], [e[0], 0, e[2]], false, .5); await tween(1100, k => { IB.x = k; drawIBook(); }); SFX.good && SFX.good(); },
  /* 8: Algo lands on the map; smug */
  async (est) => { const M = IS.mapDim, al = IS.algo; const from = al.getWorldPosition(new THREE.Vector3()); al.parent.remove(al); IS.attic.add(al); al.position.copy(from); al.rotation.set(0, .6, 0);
    const to = new THREE.Vector3(M.x0 + M.MW / 2, .04, M.z0); icam([M.x0 + .9, 1.3, M.z0 + 2.3], [M.x0 + .9, .3, M.z0], true); flap(al, 800);
    await tween(800, k => { al.position.lerpVectors(from, to, k); al.position.y += Math.sin(k * Math.PI) * .8; }); const ws = wingsOf(al); await tween(400, k => ws.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * k * 1.2));
    await sleep(est * .4); icam([M.x0 + .95, .75, M.z0 + 1.0], [to.x, .3, to.z], false, .8); ws.forEach(w => w.rotation.z = 0); await tween(500, k => { al.rotation.y = .6 - k * .6; al.rotation.x = -k * .25; }); },
  /* 9: to the round window: but how? */
  async (est) => { anim(IS.girl, "idle"); icam([-3, 2.2, 3.6], [0, 3.6, -7.4], true); walkTo(IS.girl, -.2, -5.6, est * .55); await sleep(est * .5); icam([0, 4.1, -4.6], [0, 4.3, -7.4], false, .45); },
  /* 10: the pier at sunset; book → horizon */
  async (est) => { setIntroSet("B"); IS.algo.rotation.set(0, -.7, 0); icam([405.5, 3.4, 4.5], [399.5, 2.2, -6], true); icam([404.2, 3.0, 2.2], [399.8, 2.3, -5], false, .25); IS.ship.position.set(-24, 0, -66); IS.ship.visible = false;
    await sleep(est * .55); icam([399.1, 2.85, 1.4], [400.8, 2.4, -40], false, .5); },
  /* 11: close-up → empty sea; a crab */
  async (est) => { const kp = IS.girlB.getWorldPosition(new THREE.Vector3()); icam([kp.x - .55, kp.y + 1.35, kp.z - 3.0], [kp.x, kp.y + 1.1, kp.z], true); await sleep(est * .4);
    icam([kp.x + .3, kp.y + .9, kp.z + 2.5], [kp.x + 1.2, .6, kp.z - 1], false, .6); const c = IS.crab; c.visible = true; c.position.set(1.6, .55, 2.4); await tween(est * .5, k => { c.position.x = 1.6 - k * 2.4; c.rotation.z = Math.sin(k * 40) * .08; }); },
  /* 12: deadpan → horn → the post boat rounds the lighthouse */
  async (est) => { IS.crab.visible = false; const kp = IS.girlB.getWorldPosition(new THREE.Vector3()); icam([kp.x - .35, kp.y + 1.45, kp.z - 2.3], [kp.x, kp.y + 1.25, kp.z], true); const al = IS.algoB, ws = wingsOf(al);
    await sleep(est * .3); if (ws[0]) await tween(500, k => ws[0].rotation.z = k * 1.6); await sleep(500); if (ws[0]) ws[0].rotation.z = 0;
    hornSound(); IS.ship.visible = true; IS.ship.position.set(-24, 0, -66); icam([404, 3.2, 5], [380, 3, -60], false, .4); tween(6000, k => { IS.ship.position.x = -24 + k * 22; IS.ship.position.z = -66 + k * 20; });
    await sleep(900); anim(IS.girlB, "jump"); if (al) flap(al, 900); await sleep(1500); anim(IS.girlB, "idle"); }
];
