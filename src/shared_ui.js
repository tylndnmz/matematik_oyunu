/* =================== audio =================== */
let AC = null, master = null, muted = false;
function audio(){ if (AC) return; try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = .6; master.connect(AC.destination); seaNoise(); } catch(e){} }
function seaNoise(){ const b = AC.createBuffer(1, AC.sampleRate * 3, AC.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++){ l = (l + .02 * (R() * 2 - 1)) / 1.02; d[i] = l * 3; }
  const s = AC.createBufferSource(); s.buffer = b; s.loop = true; const f = AC.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 600; const g = AC.createGain(); g.gain.value = .25; s.connect(f).connect(g).connect(master); s.start();
  const lfo = AC.createOscillator(), lg = AC.createGain(); lfo.frequency.value = .12; lg.gain.value = .12; lfo.connect(lg).connect(g.gain); lfo.start(); }
function tone(f, d = .15, type = "sine", v = .2, when = 0){ if (!AC || muted) return; const t = AC.currentTime + when; const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(master); o.start(t); o.stop(t + d + .02); }
const SFX = {
  chalk(){ if (!AC || muted) return; const n = AC.createBufferSource(); const b = AC.createBuffer(1, AC.sampleRate * .12, AC.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (R() * 2 - 1) * (1 - i / d.length); n.buffer = b; const f = AC.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 3200; const g = AC.createGain(); g.gain.value = .18; n.connect(f).connect(g).connect(master); n.start(); },
  good(){ tone(660, .18, "triangle", .18); tone(880, .25, "triangle", .16, .1); tone(1320, .35, "sine", .1, .2); },
  bad(){ tone(220, .2, "square", .07); tone(180, .3, "square", .06, .12); },
  pop(){ tone(520, .08, "sine", .18); },
  bell(){ [0, .02].forEach((w, i) => { tone(392 * (i ? 2.76 : 1), 2.2, "sine", .16, w); }); tone(784, 1.6, "sine", .06, .01); },
  splash(){ if (!AC || muted) return; const n = AC.createBufferSource(); const b = AC.createBuffer(1, AC.sampleRate * .6, AC.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / d.length, 2); n.buffer = b; const f = AC.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1400; const g = AC.createGain(); g.gain.value = .35; n.connect(f).connect(g).connect(master); n.start(); },
  win(){ [523, 659, 784, 1046].forEach((f, i) => tone(f, .5, "triangle", .14, i * .12)); }
};

/* voices: recorded clips when present, otherwise the browser voice */
let VP = {}; try { VP = JSON.parse($("#voicepack").textContent || "{}"); } catch(e){}
fetch(typeof ISLAND !== "undefined" && ISLAND === 4 ? "voices/fener.json" : typeof ISLAND !== "undefined" && ISLAND > 1 ? `voices/ada${ISLAND}.json` : "voices/ada1.json").then(r => r.ok ? r.json() : {}).then(j => Object.assign(VP, j)).catch(() => {});
const normK = t => String(t).replace(/[.,!?:;…“”"‘’'()]/g, " ").replace(/\s+/g, " ").trim();
const PEOPLE = {
  narr:{ n:"", av:"📖", pitch:1, rate:1 },
  meryem:{ n:"Meryem", rl:"Haritacılar loncasının başı", av:"🗺️", pitch:1.1, rate:1 },
  algo:{ n:"Algo", rl:"Harezmi’nin mekanik papağanı", av:"🦜", pitch:1.6, rate:1.08, key:"basamak" },
  yusuf:{ n:"Yusuf Kaptan", rl:"Posta teknesinin kaptanı", av:"⚓", pitch:.75, rate:.95 },
  ben:{ n:"Ben", av:"🧒", pitch:1.2, rate:1 }
};
let curAudio = null, trVoice = null;
function pickVoice(){ try { const vs = speechSynthesis.getVoices(); trVoice = vs.find(v => /tr/i.test(v.lang)) || null; } catch(e){} }
try { speechSynthesis.onvoiceschanged = pickVoice; pickVoice(); } catch(e){}
function stopVoice(){ if (typeof FACE_TALK !== "undefined") FACE_TALK = null; try { if (curAudio){ curAudio.pause(); curAudio = null; } speechSynthesis.cancel(); } catch(e){} }
function speak(who, text){
  stopVoice(); if (muted || window.__speed > 2) return;
  const P0 = PEOPLE[who] || PEOPLE.narr; const key = voiceKey(who, P0, text);
  if (VP[key]){ try { curAudio = new Audio("data:audio/mpeg;base64," + VP[key]); curAudio.volume = window.__vol ? window.__vol() : 1; curAudio.play().catch(() => {}); return; } catch(e){} }
  try { const u = new SpeechSynthesisUtterance(text); u.lang = "tr-TR"; if (trVoice) u.voice = trVoice; u.pitch = P0.pitch; u.rate = P0.rate; speechSynthesis.speak(u); } catch(e){}
}

/* the narrator is the player: a boy gets his own recorded voice */
function voiceKey(who, P0, text){ const boy = who === "narr" && window.PLAYER && PLAYER.g === "erkek"; const k = (boy ? "narrE" : (P0.key || who)) + "|" + normK(text); return boy && !VP[k] ? "__none__" : k; }
/* speak and wait until the sentence is over */
function speakP(who, text, est){ return new Promise(res => { const done = () => { if (typeof FACE_TALK !== "undefined" && FACE_TALK === who) FACE_TALK = null; res(); }; stopVoice(); if (typeof FACE_TALK !== "undefined") FACE_TALK = who;
  if (muted || window.__speed > 2){ setTimeout(done, est / (window.__speed || 1)); return; }
  const P0 = PEOPLE[who] || PEOPLE.narr; const key = voiceKey(who, P0, text);
  if (VP[key]){ try { curAudio = new Audio("data:audio/mpeg;base64," + VP[key]); curAudio.volume = window.__vol ? window.__vol() : 1; curAudio.onended = done; curAudio.onerror = () => setTimeout(done, est); curAudio.play().catch(() => setTimeout(done, est)); return; } catch(e){} }
  try { const u = new SpeechSynthesisUtterance(text); u.lang = "tr-TR"; if (trVoice) u.voice = trVoice; u.pitch = P0.pitch; u.rate = P0.rate; u.onend = done; speechSynthesis.speak(u); setTimeout(done, est * 1.6); } catch(e){ setTimeout(done, est); } }); }
/* =================== UI helpers =================== */
let busy = false;
function talk(who, text){
  return new Promise(res => {
    const P0 = PEOPLE[who] || PEOPLE.narr; const d = $("#dialog"); d.innerHTML = "";
    const go = el("button", { cls:"btn go", type:"button" }, "Devam");
    const img = (window.AVATAR || {})[who] || (window.AVATAR || {}).ben; const por = el("div", { cls:"por" }, img ? el("img", { src:img, alt:P0.n || "Anlatıcı" }) : P0.av);
    const isN = who === "narr";
    d.className = isN ? "narr" : "";
    d.append(por, el("div", { cls:"bub" }, el("div", { cls:"nm" }, isN ? ((window.PLAYER && PLAYER.name) || "Ben") : (P0.n || ""), P0.rl && !isN ? el("span", { cls:"rl" }, " · " + P0.rl) : ""), el("p", {}, text), el("div", { cls:"row" }, go)));
    d.hidden = false; busy = true; document.body.classList.add("talking"); speak(who, text); setTimeout(() => go.focus(), 30);
    const done = () => { d.hidden = true; busy = false; document.body.classList.remove("talking"); stopVoice(); document.removeEventListener("keydown", kd); res(); };
    const kd = e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); done(); } };
    go.onclick = done; setTimeout(() => document.addEventListener("keydown", kd), 250);
  });
}
async function talkAll(list){ for (const [w, t] of list) await talk(w, t); }
let toastT = 0;
function toast(t, kind = "", ms = 2600){ const e = $("#toast"); e.textContent = t; e.className = kind; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => e.hidden = true, ms / Math.min(window.__speed || 1, 3)); }
function setObj(t){ $("#obj").textContent = t; }
let BOOK = { title:"", items:[], now:-1, note:"" };
function renderBook(){ const b = $("#bookB"); b.innerHTML = ""; if (BOOK.title) b.append(el("div", { style:"font-weight:800;font-size:15px;color:#6b4a2a;margin-top:2px" }, BOOK.title));
  BOOK.items.forEach((t, i) => b.append(el("div", { cls:"tar" + (i < BOOK.now ? " done" : i === BOOK.now ? " now" : "") }, t)));
  if (BOOK.note) b.append(el("div", { cls:"note" }, BOOK.note)); }
function book(title, items, now = 0, note = ""){ BOOK = { title, items, now, note }; renderBook(); $("#book").classList.remove("min"); }
function bookNow(i, note){ BOOK.now = i; if (note !== undefined) BOOK.note = note; renderBook(); }
$("#bookT").onclick = () => $("#book").classList.toggle("min");
$("#sound").onclick = () => { muted = !muted; $("#sound").textContent = muted ? "🔇" : "🔊"; if (master) master.gain.value = muted ? 0 : .6 * (window.__sfxv ? window.__sfxv() : 1); if (window.__MUSIC) __MUSIC.setVol(); if (muted) stopVoice(); };

