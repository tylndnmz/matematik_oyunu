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
