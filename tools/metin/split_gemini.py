# Split Gemini batch audio into per-line clips using the N-1 longest pauses.
import json, base64, sys, subprocess, os
import numpy as np
SRC, OUTDIR = sys.argv[1], sys.argv[2]
os.makedirs(OUTDIR, exist_ok=True)
d = json.load(open(SRC))
res = []
for bi, b in enumerate(d["batches"]):
    sr = b["rate"]; x = np.frombuffer(base64.b64decode(b["pcm"]), dtype="<i2").astype(np.float32) / 32768
    n = len(b["keys"]); hop = int(sr * .02)
    fr = np.sqrt(np.mean(x[: len(x) // hop * hop].reshape(-1, hop) ** 2, axis=1))
    thr = max(.006, np.percentile(fr, 95) * .06)
    sil = fr < thr
    runs = []; i = 0
    while i < len(sil):
        if sil[i]:
            j = i
            while j < len(sil) and sil[j]: j += 1
            runs.append((i, j)); i = j
        else: i += 1
    inner = [r for r in runs if r[0] > 0 and r[1] < len(sil) and r[1] - r[0] >= 4]
    # speech start/end
    sp = np.where(~sil)[0]; s0, s1 = (sp[0], sp[-1]) if len(sp) else (0, len(sil))
    L = np.array([max(4, len(t)) for t in b["texts"]], float)
    gaps_est = sum(r[1] - r[0] for r in inner) * 0 + (n - 1) * 40
    speech = max(1, (s1 - s0) - gaps_est); E = speech * L / L.sum()
    C = [(-1, s0, 0)] + [((r[0] + r[1]) // 2, r[0], r[1]) for r in inner] + [(len(sil), s1, 0)]
    m = len(C); INF = 1e18
    # dp[k][j]: best cost placing line k ending at candidate j (k lines done)
    dp = [[INF] * m for _ in range(n + 1)]; bk = [[-1] * m for _ in range(n + 1)]; dp[0][0] = 0
    for k in range(1, n + 1):
        for j in range(1, m):
            if k < n and j == m - 1: continue
            if k == n and j != m - 1: continue
            for i in range(j):
                if dp[k - 1][i] >= INF: continue
                start = C[i][2] if i else s0; end = C[j][1] if j < m - 1 else s1
                dur = end - start
                if dur <= 2: continue
                gap = (C[j][2] - C[j][1]) if j < m - 1 else 0
                c = dp[k - 1][i] + 3 * np.log(dur / E[k - 1]) ** 2 - .04 * min(gap, 60)
                if c < dp[k][j]: dp[k][j] = c; bk[k][j] = i
    path = []; j = m - 1
    for k in range(n, 0, -1): path.append(j); j = bk[k][j]
    path = path[::-1][:-1]
    bounds = [0] + [C[j][0] for j in path] + [len(sil)]
    ok = len(path) == n - 1
    for k in range(n):
        a, c = bounds[k] * hop, bounds[k + 1] * hop
        seg = x[a:c]; idx = np.where(np.abs(seg) > thr * 1.5)[0]
        if len(idx): seg = seg[max(0, idx[0] - int(sr * .05)) : idx[-1] + int(sr * .12)]
        dur = len(seg) / sr; txt = b["texts"][k]
        ratio = dur / max(1, len(txt))
        fn = f"{bi:02d}_{k:02d}.mp3"
        pcm = (np.clip(seg, -1, 1) * 32767).astype("<i2").tobytes()
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0", "-b:a", "64k", os.path.join(OUTDIR, fn)], input=pcm, check=True)
        res.append({"key": b["keys"][k], "v": b["v"], "text": txt, "file": fn, "dur": round(dur, 2), "ratio": round(ratio, 3), "batch_ok": ok})
json.dump(res, open(os.path.join(OUTDIR, "index.json"), "w"), ensure_ascii=False, indent=1)
r = np.array([x["ratio"] for x in res])
print(len(res), "clips; s/char median", np.median(r).round(3))
for x in res:
    if x["ratio"] < np.median(r) * .45 or x["ratio"] > np.median(r) * 2.2 or not x["batch_ok"]: print("SUSPECT", x["file"], x["dur"], x["text"][:60])
