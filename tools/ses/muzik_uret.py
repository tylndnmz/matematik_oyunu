# -*- coding: utf-8 -*-
"""
Harezmi'nin Sandığı - İntro ve giriş ekranı müziği (Google Lyria 3.5, Gemini API)
--------------------------------------------------------------------------------
KULLANIM (Terminal):
  cd ~/Downloads
  python3 muzik_uret.py

- Seslendirmede kullandığın Gemini API anahtarı yeterli (yazarken ekranda görünmez).
- Lyria ücretsiz planda yok: anahtarın bağlı olduğu projede faturalandırma açık olmalı.
  Her parça yaklaşık 0,08 dolar; bu betik 6 parça üretir (yaklaşık 0,50 dolar).
- Bitince "muzik" klasöründe mp3 dosyaları oluşur. Dinleyip beğendiklerini Claude'a söyle.
"""
import base64, getpass, json, os, sys, time, urllib.request, urllib.error

MODEL = "lyria-3.5"
CUES = {
  "intro": """Instrumental only, no vocals. An original orchestral score for a whimsical animated family adventure film, warm and magical, about 2 minutes 10 seconds long, 44.1 kHz.
[0:00 - 0:12] Sunny summer afternoon at grandpa's house: light acoustic guitar, soft strings, birdsong feel, gentle and nostalgic.
[0:12 - 0:40] Sneaking into the forbidden attic: playful tiptoe pizzicato strings, curious clarinet, a hint of mystery with celesta and soft harp glissandos.
[0:40 - 0:50] A comic surprise: a short brassy sting, then a cheeky bassoon motif for a funny mechanical parrot.
[0:50 - 1:35] Opening an old chest and a secret notebook: sense of wonder, music box melody, warm choir pad, slowly building; a treasure map unfolds and a red line travels island to island with bright glockenspiel steps; build suspense and pause on a held breath.
[1:35 - 1:40] Comic punchline: playful woodwind flourish.
[1:40 - 2:10] Sunset on an old pier by the sea: the main adventure theme in full sweeping strings and French horns, hopeful and emotional, ending with a gentle uplifting resolution.""",
  "title": """Instrumental only, no vocals. A gentle, loopable main menu theme for a cozy animated sea adventure game about maps and math, about 1 minute 30 seconds. Sunset by the sea: soft strings, warm French horn melody, harp, light percussion, a music box countermelody, calm, hopeful, magical. Smooth ending that can loop back to the start.""",
}
VARIANTS = 3
OUTDIR = "muzik"

def call(key, prompt):
    body = {"contents": [{"parts": [{"text": prompt}]}]}
    req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",
        data=json.dumps(body).encode("utf-8"), headers={"Content-Type": "application/json", "x-goog-api-key": key})
    with urllib.request.urlopen(req, timeout=600) as r:
        d = json.loads(r.read())
    for p in d["candidates"][0]["content"]["parts"]:
        if "inlineData" in p:
            return base64.b64decode(p["inlineData"]["data"]), p["inlineData"].get("mimeType", "audio/mpeg")
    raise RuntimeError("Yanıtta ses yok: " + json.dumps(d)[:300])

def main():
    key = os.environ.get("GEMINI_API_KEY") or getpass.getpass("Gemini API anahtarını yapıştır ve Enter'a bas: ").strip()
    os.makedirs(OUTDIR, exist_ok=True)
    for name, prompt in CUES.items():
        for v in range(1, VARIANTS + 1):
            ext = "wav" if False else "mp3"; out = os.path.join(OUTDIR, f"{name}_{v}.{ext}")
            if os.path.exists(out): print("zaten var:", out); continue
            for attempt in range(4):
                try:
                    data, mt = call(key, prompt)
                    if "wav" in mt: out = out[:-3] + "wav"
                    open(out, "wb").write(data); print(f"tamam: {out} ({len(data)//1024} KB)"); break
                except urllib.error.HTTPError as e:
                    msg = e.read().decode("utf-8", "ignore")
                    if e.code in (400, 403) and ("billing" in msg.lower() or "free tier" in msg.lower() or "FAILED_PRECONDITION" in msg):
                        print("\nLyria ücretsiz planda kullanılamıyor. Google AI Studio'da bu anahtarın projesi için faturalandırmayı açman gerekiyor.\n" + msg[:300]); return
                    if e.code == 429:
                        if "free" in msg.lower() or "limit: 0" in msg or "limit\": 0" in msg or "billing" in msg.lower():
                            print("\nLyria bu anahtarın ücretsiz planında kapalı (kota 0). Google AI Studio'da bu anahtarın projesi için faturalandırmayı açman gerekiyor.\nGoogle'ın mesajı: " + msg[:400]); return
                        print("  sınıra takıldı, 30 sn bekleniyor... (" + msg[:160].replace("\n", " ") + ")"); time.sleep(30); continue
                    print(f"  hata {e.code}: {msg[:200]}"); time.sleep(10)
                except Exception as e:
                    print("  bağlantı hatası, tekrar deneniyor:", str(e)[:120]); time.sleep(10)
    got = [f for f in os.listdir(OUTDIR) if f.endswith((".mp3", ".wav"))]
    if got: print(f"\nBitti. '{OUTDIR}' klasöründe {len(got)} parça var: dinle, beğendiklerini Claude'a yaz.")
    else: print("\nHiç parça üretilemedi. Yukarıdaki hata mesajını Claude'a gönder.")

if __name__ == "__main__":
    main()
