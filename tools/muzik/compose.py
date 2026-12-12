# Harezmi'nin Sandığı — original score, written as MIDI and rendered with the MuseScore General soundfont.
# One leitmotif (16 bars, 6/8, D major) carries every cue in a different dress.
import random, json, subprocess, os, sys
import numpy as np
from mido import MidiFile, MidiTrack, Message, MetaMessage

TPB = 480; E = TPB // 2          # eighth note
BAR = 6 * E                      # every cue is in 6/8: the lilt of the sea
OUT = os.path.dirname(os.path.abspath(__file__))
SF = "/usr/share/sounds/sf3/MuseScore_General_Full.sf3"

def N(s):
    names = {"C":0,"D":2,"E":4,"F":5,"G":7,"A":9,"B":11}
    i = 1; acc = 0
    while s[i] in "#b": acc += 1 if s[i] == "#" else -1; i += 1
    return 12 * (int(s[i:]) + 1) + names[s[0]] + acc

# ---- the theme: (note, eighths) per bar
THEME = [
 [("A4",3),("D5",2),("E5",1)], [("F#5",3),("E5",2),("D5",1)], [("E5",2),("F#5",1),("G5",2),("E5",1)], [("A5",6)],
 [("B5",3),("A5",2),("F#5",1)], [("G5",3),("F#5",2),("E5",1)], [("D5",2),("E5",1),("F#5",2),("A4",1)], [("D5",6)],
 [("F#5",2),("G5",1),("A5",3)], [("B5",2),("A5",1),("G5",3)], [("E5",2),("F#5",1),("G5",2),("B5",1)], [("A5",6)],
 [("F#5",2),("G5",1),("A5",2),("D6",1)], [("C#6",2),("B5",1),("A5",3)], [("G5",2),("F#5",1),("E5",2),("C#5",1)], [("D5",6)],
]
THEME_CH = ["D","Bm","Em","A", "G","Em","A","D", "D","G","Em","A", "D","F#m","A7","D"]
# a gentle countermelody for the second half (flute / clarinet)
COUNTER = [
 [("A5",6)], [("B5",3),("D6",3)], [("B5",6)], [("C#6",3),("E6",3)],
 [("D6",4),("C#6",2)], [("B5",3),("A5",3)], [("G5",3),("B5",3)], [("A5",6)],
]

QUAL = {"":[0,4,7], "m":[0,3,7], "7":[0,4,7,10], "sus":[0,5,7]}
def chord(name):
    root = name[0]; i = 1
    if len(name) > 1 and name[1] in "#b": root += name[1]; i = 2
    q = name[i:]
    r = N(root + "3") % 12
    return r, QUAL.get(q, QUAL[""])

def transpose_theme(th, k): return [[(n if n is None else N(n) + k, d) for n, d in bar] for bar in th]
def tchord(c, k):
    names = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
    root = c[0] + (c[1] if len(c) > 1 and c[1] in "#b" else ""); q = c[len(root):]
    return names[(N(root + "3") + k) % 12] + q

class Song:
    def __init__(s, bpm_eighth, seed=1):
        s.tempo = int(60_000_000 / (bpm_eighth / 2)); s.tracks = {}; s.rng = random.Random(seed)
    def part(s, name, ch, prog, vol=100, pan=64, rev=70, cho=0):
        s.tracks[name] = {"ch": ch, "prog": prog, "vol": vol, "pan": pan, "rev": rev, "cho": cho, "ev": []}
    def note(s, name, t, d, n, v, hum=True):
        if n is None: return
        j = s.rng.randint(-8, 8) if hum and t > 0 else 0
        vv = max(1, min(127, v + (s.rng.randint(-5, 5) if hum else 0)))
        s.tracks[name]["ev"].append((max(0, t + j), max(20, d - 12), int(n), vv))
    def mel(s, name, t0, bars, v, oct_=0, legato=1.0, swell=False):
        t = t0
        for bar in bars:
            for n, d in bar:
                if n is not None:
                    nn = (N(n) if isinstance(n, str) else n) + oct_
                    vv = v + (6 if d >= 3 else 0)
                    s.note(name, t, int(d * E * legato), nn, vv)
                t += d * E
        return t

    def write(s, path, cycles=2, body_bars=0, tail_bars=1):
        mf = MidiFile(ticks_per_beat=TPB)
        meta = MidiTrack(); mf.tracks.append(meta)
        meta.append(MetaMessage("set_tempo", tempo=s.tempo, time=0))
        meta.append(MetaMessage("time_signature", numerator=6, denominator=8, time=0))
        L = body_bars * BAR
        for name, tr in s.tracks.items():
            mt = MidiTrack(); mf.tracks.append(mt); c = tr["ch"]
            msgs = [(0, Message("program_change", channel=c, program=tr["prog"])),
                    (0, Message("control_change", channel=c, control=7, value=tr["vol"])),
                    (0, Message("control_change", channel=c, control=10, value=tr["pan"])),
                    (0, Message("control_change", channel=c, control=91, value=tr["rev"])),
                    (0, Message("control_change", channel=c, control=93, value=tr["cho"]))]
            for k in range(cycles + 1):
                for (t, d, n, v) in tr["ev"]:
                    st = t + k * L
                    if k == cycles and st > tail_bars * BAR + k * L: continue
                    msgs.append((st, Message("note_on", channel=c, note=n, velocity=v)))
                    msgs.append((st + d, Message("note_off", channel=c, note=n, velocity=0)))
            msgs.sort(key=lambda x: (x[0], 0 if x[1].type == "note_off" else 1))
            last = 0
            for t, m in msgs: mt.append(m.copy(time=t - last)); last = t
        mf.save(path)
        sec_per_tick = s.tempo / 1e6 / TPB
        return L * sec_per_tick

# ---------------------------------------------------------------- accompaniment helpers
def harp_bar(S, name, t, c, v, k=0, pattern=(0, 1, 2, 3, 2, 1), base=3):
    r, q = chord(tchord(c, k))
    tones = [12 * (base + 1) + r + x for x in q[:3]]
    seq = [tones[0] - 12, tones[1] - 12, tones[2] - 12, tones[0], tones[1], tones[2], tones[0] + 12]
    idx = {0: 0, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6}
    for i, p in enumerate(pattern):
        S.note(name, t + i * E, E * 3, seq[min(len(seq) - 1, idx[p])], v - (0 if i == 0 else 8))

def pad_bar(S, name, t, c, v, k=0, base=4, bars=1):
    r, q = chord(tchord(c, k))
    for x in q[:3] + ([q[3]] if len(q) > 3 else []):
        n = 12 * (base) + r + x
        if n < N("F#3"): n += 12
        S.note(name, t, BAR * bars, n, v, hum=False)

def bass_bar(S, name, t, c, v, k=0, beats=(0, 3), fifth=True):
    r, q = chord(tchord(c, k)); root = 12 * 3 + r
    if root > N("E3"): root -= 12
    for i, b in enumerate(beats):
        n = root if (i == 0 or not fifth) else root + 7
        S.note(name, t + b * E, E * (3 if len(beats) > 1 else 6) - 30, n, v - (6 if i else 0))

def guitar_bar(S, name, t, c, v, k=0):
    r, q = chord(tchord(c, k)); tones = sorted({12 * 4 + r + x for x in q[:3]} | {12 * 3 + r + q[1] + 0})
    for b, vv in ((0, v), (3, v - 10)):
        for i, n in enumerate(tones): S.note(name, t + b * E + i * 14, E * 2, n, vv - i * 2)

def chord_stabs(S, name, t, c, v, k=0, at=(1, 2, 4, 5)):
    r, q = chord(tchord(c, k))
    for b in at:
        for x in q[:3]: S.note(name, t + b * E, E - 40, 12 * 5 + r + x if r + x < 7 else 12 * 4 + r + x, v)

PERC = 9
def perc(S, t, n, v): S.note("perc", t, E // 2, n, v)

# ================================================================ cues
def cue_title():
    S = Song(174, seed=3); k = 0
    S.part("harp", 0, 46, 92, 50, 80); S.part("strings", 1, 48, 78, 64, 90, 20); S.part("bass", 2, 43, 82, 64, 60)
    S.part("flute", 3, 73, 92, 74, 80); S.part("horn", 4, 60, 96, 54, 85); S.part("violins", 5, 40, 70, 80, 90)
    S.part("box", 6, 10, 70, 90, 90); S.part("perc", 9, 0, 64, 64, 70)
    t = 0
    for c in ("D", "A"):                                    # 2-bar breath: harp alone
        harp_bar(S, "harp", t, c, 62); pad_bar(S, "strings", t, c, 34); t += BAR
    for p in range(2):                                      # theme twice: flute, then horns with full strings
        for i, c in enumerate(THEME_CH):
            harp_bar(S, "harp", t + i * BAR, c, 60 if p == 0 else 64)
            pad_bar(S, "strings", t + i * BAR, c, 40 if p == 0 else 52)
            bass_bar(S, "bass", t + i * BAR, c, 60 if p == 0 else 70)
            if p == 1 and i % 2 == 0: perc(S, t + i * BAR, 81, 30)   # a soft triangle on the downbeat
        if p == 0:
            S.mel("flute", t, THEME, 74)
        else:
            S.mel("horn", t, THEME[:8], 80, oct_=-12)
            S.mel("violins", t + 8 * BAR, THEME[8:], 78)
            S.mel("flute", t + 8 * BAR, COUNTER, 60)
            S.mel("box", t + 12 * BAR, THEME[12:], 58, oct_=12)
        t += 16 * BAR
    for c in ("G", "A"):                                    # turnaround back to D
        harp_bar(S, "harp", t, c, 58); pad_bar(S, "strings", t, c, 40); bass_bar(S, "bass", t, c, 56); t += BAR
    S.mel("flute", t - 2 * BAR, [[("D5", 3), ("E5", 3)], [("F#5", 3), ("E5", 3)]], 56)
    return S, t // BAR

def cue_town():
    k = 5   # G major: brighter, a harbour jig
    S = Song(208, seed=5)
    S.part("acc", 0, 21, 90, 50, 45); S.part("gtr", 1, 24, 88, 78, 40); S.part("bass", 2, 32, 92, 64, 30)
    S.part("fiddle", 3, 40, 90, 74, 55); S.part("clar", 4, 71, 84, 40, 55); S.part("pizz", 5, 45, 80, 90, 50)
    S.part("perc", 9, 0, 70, 64, 40)
    th = transpose_theme(THEME, k); co = transpose_theme(COUNTER, k)
    t = 0
    for c in ("D", "A"):
        guitar_bar(S, "gtr", t, c, 70, k); bass_bar(S, "bass", t, c, 74, k)
        for b in range(6): perc(S, t + b * E, 70, 34 if b % 3 else 46)
        perc(S, t, 54, 50); perc(S, t + 3 * E, 54, 40); t += BAR
    for p in range(2):
        for i, c in enumerate(THEME_CH):
            tt = t + i * BAR
            guitar_bar(S, "gtr", tt, c, 66, k); bass_bar(S, "bass", tt, c, 76, k)
            for b in range(6): perc(S, tt + b * E, 70, 30 if b % 3 else 44)
            perc(S, tt, 54, 48); perc(S, tt + 3 * E, 54, 38)
            if p == 1: chord_stabs(S, "pizz", tt, c, 52, k)
        if p == 0:
            S.mel("acc", t, th, 80, legato=.85)
        else:
            S.mel("fiddle", t, th, 82, legato=.8)
            S.mel("acc", t, [[(n - 12 if n else n, d) for n, d in bar] for bar in th[:8]], 56, legato=.7)
            S.mel("clar", t + 8 * BAR, co, 66)
        t += 16 * BAR
    for c in ("G", "A"):
        guitar_bar(S, "gtr", t, c, 66, k); bass_bar(S, "bass", t, c, 72, k)
        for b in range(6): perc(S, t + b * E, 70, 30 if b % 3 else 44)
        t += BAR
    S.mel("acc", t - 2 * BAR, [[(N("D5") + k, 2), (N("E5") + k, 1), (N("F#5") + k, 2), (N("A5") + k, 1)], [(N("A5") + k, 3), (N("A4") + k, 3)]], 64, legato=.8)
    return S, t // BAR

TABLE_CH = ["D","D","Bm","Bm","G","G","A","A", "D","D","F#m","F#m","G","G","A","A"]
def stretch(bars):   # augment a theme fragment to twice its length
    return [[(n, d * 2) for n, d in bar] for bar in bars]
def split2(bars):    # turn augmented bars (12 eighths) into pairs of 6/8 bars
    out = []
    for bar in bars:
        a, b, acc = [], [], 0
        for n, d in bar:
            if acc < 6 and acc + d > 6:
                a.append((n, 6 - acc)); b.append((None, d - (6 - acc)))
            elif acc < 6: a.append((n, d))
            else: b.append((n, d))
            acc += d
        out += [a, b]
    return out

def cue_table():
    S = Song(150, seed=7)
    S.part("marimba", 0, 12, 80, 44, 60); S.part("pizz", 1, 45, 78, 84, 55); S.part("strings", 2, 49, 66, 64, 90)
    S.part("clar", 3, 71, 86, 70, 75); S.part("oboe", 4, 68, 82, 56, 75); S.part("celesta", 5, 8, 66, 96, 90)
    S.part("bass", 6, 43, 74, 64, 60)
    t = 0
    for p in range(2):
        for i, c in enumerate(TABLE_CH):
            tt = t + i * BAR; r, q = chord(c)
            # a thinking ostinato: marimba walks the chord in eighths, softly
            tones = [12 * 4 + r + q[0], 12 * 4 + r + q[1], 12 * 4 + r + q[2], 12 * 5 + r + q[0]]
            for b, idx in enumerate((0, 2, 1, 3, 2, 1)): S.note("marimba", tt + b * E, E * 2, tones[idx], 50 if b in (0, 3) else 40)
            if i % 2 == 0:
                pad_bar(S, "strings", tt, c, 30, bars=2); bass_bar(S, "bass", tt, c, 56, beats=(0,), fifth=False)
            S.note("pizz", tt + 3 * E, E, 12 * 3 + r + q[2] if r + q[2] < 8 else 12 * 2 + r + q[2], 44)
        if p == 0:
            S.mel("clar", t + 8 * BAR, split2(stretch(THEME[:4])), 64, oct_=-12)
        else:
            S.mel("clar", t, split2(stretch(THEME[4:8])), 64, oct_=-12)
            S.mel("oboe", t + 8 * BAR, split2(stretch(THEME[12:16])), 60, oct_=-12)
            for b in (2, 6, 10, 14): S.note("celesta", t + b * BAR + 2 * E, E * 4, N("A6") if b % 4 == 2 else N("F#6"), 40)
        t += 16 * BAR
    return S, t // BAR

NIGHT_CH = ["Bm","Bm","G","G","D","D","A","A", "Bm","Bm","G","G","Em","Em","F#","F#"]
def cue_night():
    S = Song(116, seed=11)
    S.part("strings", 0, 49, 70, 64, 100, 30); S.part("harp", 1, 46, 80, 44, 100); S.part("celesta", 2, 8, 70, 90, 110)
    S.part("flute", 3, 73, 80, 70, 100); S.part("bass", 4, 43, 66, 64, 80); S.part("choir", 5, 52, 52, 64, 110)
    t = 0; pent = [N(x) for x in ("B5", "D6", "E6", "F#6", "A6", "B6")]
    for p in range(2):
        for i, c in enumerate(NIGHT_CH):
            tt = t + i * BAR
            if i % 2 == 0:
                pad_bar(S, "strings", tt, c, 36, bars=2); bass_bar(S, "bass", tt, c, 46, beats=(0,), fifth=False)
                if p == 1: pad_bar(S, "choir", tt, c, 30, base=5, bars=2)
            harp_bar(S, "harp", tt, c, 44, pattern=(0, 2, 4, 5, 4, 2))
            # stars: a few celesta twinkles, always the same so the loop repeats cleanly
            for b in range(6):
                if S.rng.random() < .22: S.note("celesta", tt + b * E, E * 3, pent[S.rng.randrange(len(pent))] - (0 if c != "F#" else 0), 34 + S.rng.randint(0, 10))
        if p == 1:   # the theme in the night sky, slow and in B minor colours
            S.mel("flute", t, [[("F#5", 6)], [("D5", 3), ("E5", 3)], [("D5", 6)], [("B4", 6)],
                               [("D5", 6)], [("E5", 3), ("F#5", 3)], [("F#5", 6)], [("A5", 6)],
                               [("B5", 6)], [("A5", 3), ("F#5", 3)], [("G5", 6)], [("D5", 6)],
                               [("E5", 3), ("G5", 3)], [("F#5", 3), ("E5", 3)], [("C#5", 6)], [("A#4", 6)]], 58)
        t += 16 * BAR
    return S, t // BAR

def cue_story():
    S = Song(140, seed=13)
    S.part("box", 0, 10, 84, 64, 85); S.part("harp", 1, 46, 80, 46, 90); S.part("strings", 2, 49, 70, 64, 95, 20)
    S.part("flute", 3, 73, 80, 76, 90); S.part("glock", 4, 9, 58, 90, 95); S.part("bass", 5, 43, 70, 64, 70)
    S.part("cello", 6, 42, 76, 52, 80)
    t = 0
    for c in ("D", "G"):
        pad_bar(S, "strings", t, c, 30); harp_bar(S, "harp", t, c, 46, pattern=(0, 2, 4, 5, 4, 2)); t += BAR
    for p in range(2):
        for i, c in enumerate(THEME_CH):
            tt = t + i * BAR
            harp_bar(S, "harp", tt, c, 44 if p == 0 else 50, pattern=(0, 2, 4, 5, 4, 2))
            if p == 1 or i >= 8: pad_bar(S, "strings", tt, c, 32 if p == 0 else 42)
            if p == 1: bass_bar(S, "bass", tt, c, 50, beats=(0,), fifth=False)
        if p == 0:
            S.mel("box", t, THEME, 64, oct_=12)
        else:
            S.mel("flute", t, THEME, 66)
            S.mel("cello", t + 8 * BAR, COUNTER, 52, oct_=-24)
            for b in (3, 7, 11, 15): S.note("glock", t + b * BAR, E * 4, N("A6") if b != 15 else N("D7"), 40)
        t += 16 * BAR
    return S, t // BAR

CUES = {"title": cue_title, "town": cue_town, "table": cue_table, "night": cue_night, "story": cue_story}

def render(name):
    S, bars = CUES[name]()
    mid = os.path.join(OUT, f"{name}.mid"); wav = os.path.join(OUT, f"{name}.wav")
    L = S.write(mid, cycles=2, body_bars=bars, tail_bars=2)
    subprocess.run(["fluidsynth", "-ni", "-q", "-F", wav, "-r", "44100", "-g", "0.45", "-R", "1", "-C", "1", "-o", "synth.polyphony=4096", "-o", "synth.cpu-cores=1", SF, mid], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    # cut to two cycles + a short tail, level to a common loudness
    import wave
    w = wave.open(wav); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").reshape(-1, 2).astype(np.float32) / 32768
    x = x[: int((2 * L + 1.5) * sr)].copy()
    # seamless loop: the last 150 ms of cycle 2 become exactly the 150 ms that precede cycle 2,
    # reached through a 120 ms equal-power crossfade, so jumping from 2L back to L is continuous
    Ls, Ls2 = int(round(L * sr)), int(round(2 * L * sr)); g, f = int(.15 * sr), int(.12 * sr)
    x[Ls2 - g: Ls2] = x[Ls - g: Ls]
    a = np.linspace(0, 1, f)[:, None]
    x[Ls2 - g - f: Ls2 - g] = np.cos(a * np.pi / 2) * x[Ls2 - g - f: Ls2 - g] + np.sin(a * np.pi / 2) * x[Ls - g - f: Ls - g]
    rms = np.sqrt(np.mean(x[: int(2 * L * sr)] ** 2)); x *= min(.12 / max(rms, 1e-6), .95 / max(1e-6, np.abs(x).max()))
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2").tobytes()
    mp3 = os.path.join(OUT, f"{name}.mp3")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "2", "-i", "pipe:0", "-b:a", "128k", mp3], input=pcm, check=True)
    os.remove(wav)
    return {"start": round(Ls / sr, 6), "end": round(Ls2 / sr, 6), "bars": bars}

if __name__ == "__main__":
    names = sys.argv[1:] or list(CUES)
    meta = {}
    if os.path.exists(os.path.join(OUT, "meta.json")): meta = json.load(open(os.path.join(OUT, "meta.json")))
    for n in names: meta[n] = render(n); print(n, meta[n])
    json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"), indent=1)
