# -*- coding: utf-8 -*-
"""
Harezmi'nin Sandığı - İntro seslendirmesi (12 satır, kız ve erkek anlatıcı) - Google Gemini
------------------------------------------------------------------------
Ek paket kurmaya gerek yok; sadece Python 3 yeterli.

KULLANIM (Terminal):
  cd ~/Downloads
  python3 intro_sesleri.py

Betik Gemini API anahtarını sorar (AQ. ya da AIza ile başlar; yazarken ekranda görünmez, normaldir).
Bitince "ses-intro.json" oluşur; Claude'a "bitti" demen yeterli.

- Ücretsiz planın günlük/dakikalık sınırına takılırsa betik bekler ya da durur.
  Durursa sesler kaydedilmiştir; aynı komutla daha sonra kaldığı yerden devam eder.
- Aynı klasörde "eksikler.txt" varsa sadece o satırları tek tek üretir.
"""
import base64, getpass, json, os, re, sys, time, urllib.request, urllib.error, urllib.parse

LINES = [
 {
  "key": "narr|Burası ailemle her yaz geldiğimiz büyükbabamın evi Ve tavan arasına çıkmak yasak Peki ben ne yaptım Bulduğum ilk fırsatta çıktım",
  "v": "narr",
  "text": "Burası, ailemle her yaz geldiğimiz büyükbabamın evi… Ve tavan arasına çıkmak yasak. Peki ben ne yaptım? Bulduğum ilk fırsatta çıktım.",
  "dir": "Start warm and nostalgic on 'Burası…', short pause after 'büyükbabamın evi…'. Then a conspiratorial half-whisper on 'Ve tavan arasına çıkmak yasak.' Mischievous rhetorical question, and a proud little grin on the last sentence."
 },
 {
  "key": "narrE|Burası ailemle her yaz geldiğimiz büyükbabamın evi Ve tavan arasına çıkmak yasak Peki ben ne yaptım Bulduğum ilk fırsatta çıktım",
  "v": "narrE",
  "text": "Burası, ailemle her yaz geldiğimiz büyükbabamın evi… Ve tavan arasına çıkmak yasak. Peki ben ne yaptım? Bulduğum ilk fırsatta çıktım.",
  "dir": "Start warm and nostalgic on 'Burası…', short pause after 'büyükbabamın evi…'. Then a conspiratorial half-whisper on 'Ve tavan arasına çıkmak yasak.' Mischievous rhetorical question, and a proud little grin on the last sentence."
 },
 {
  "key": "narr|Her yer toz ve örümcek ağıydı Köşede eski bir sandık duruyordu Yanına yaklaşınca bir direğin tepesinde porselen bir papağan gördüm",
  "v": "narr",
  "text": "Her yer toz ve örümcek ağıydı. Köşede eski bir sandık duruyordu. Yanına yaklaşınca, bir direğin tepesinde porselen bir papağan gördüm.",
  "dir": "Hushed, slightly spooked and curious, like tiptoeing in a dusty attic. Slow down on 'porselen bir papağan gördüm'."
 },
 {
  "key": "narrE|Her yer toz ve örümcek ağıydı Köşede eski bir sandık duruyordu Yanına yaklaşınca bir direğin tepesinde porselen bir papağan gördüm",
  "v": "narrE",
  "text": "Her yer toz ve örümcek ağıydı. Köşede eski bir sandık duruyordu. Yanına yaklaşınca, bir direğin tepesinde porselen bir papağan gördüm.",
  "dir": "Hushed, slightly spooked and curious, like tiptoeing in a dusty attic. Slow down on 'porselen bir papağan gördüm'."
 },
 {
  "key": "basamak|Hapşuu Porselen miii Ben hakiki pirincim Adım Algo Yüz yıldır kimse tozumu almadı ayıp değil mi",
  "v": "basamak",
  "text": "Hapşuu! Porselen miii? Ben hakiki pirincim! Adım Algo. Yüz yıldır kimse tozumu almadı, ayıp değil mi?",
  "dir": "A big comic sneeze 'Hapşuu!'. Then offended and indignant: 'Porselen miii?' stretching the last vowel. Proud on 'Ben hakiki pirincim!', grand on 'Adım Algo.', and a whiny, theatrical complaint at the end."
 },
 {
  "key": "narr|Hemen sandığı açtım İçinde deri kaplı bir defter vardı İlk sayfasında kocaman harflerle Harezmi yazıyordu Nasıl yani Bu defter Harezmi ye mi aitti yoksa",
  "v": "narr",
  "text": "Hemen sandığı açtım. İçinde deri kaplı bir defter vardı. İlk sayfasında kocaman harflerle “Harezmi” yazıyordu. Nasıl yani? Bu defter Harezmi’ye mi aitti yoksa?",
  "dir": "Excited and quick on 'Hemen sandığı açtım.' An awed near-whisper when reading the word Harezmi. Puzzled disbelief on the two questions at the end."
 },
 {
  "key": "narrE|Hemen sandığı açtım İçinde deri kaplı bir defter vardı İlk sayfasında kocaman harflerle Harezmi yazıyordu Nasıl yani Bu defter Harezmi ye mi aitti yoksa",
  "v": "narrE",
  "text": "Hemen sandığı açtım. İçinde deri kaplı bir defter vardı. İlk sayfasında kocaman harflerle “Harezmi” yazıyordu. Nasıl yani? Bu defter Harezmi’ye mi aitti yoksa?",
  "dir": "Excited and quick on 'Hemen sandığı açtım.' An awed near-whisper when reading the word Harezmi. Puzzled disbelief on the two questions at the end."
 },
 {
  "key": "narr|Sayfayı çevirdim İlk cümle şuydu Bu defteri insanların her gün ihtiyaç duyduğu hesaplar için yazdım",
  "v": "narr",
  "text": "Sayfayı çevirdim. İlk cümle şuydu: “Bu defteri, insanların her gün ihtiyaç duyduğu hesaplar için yazdım.”",
  "dir": "Slow and reverent. Read the quotation as if reading old handwriting aloud for the first time."
 },
 {
  "key": "narrE|Sayfayı çevirdim İlk cümle şuydu Bu defteri insanların her gün ihtiyaç duyduğu hesaplar için yazdım",
  "v": "narrE",
  "text": "Sayfayı çevirdim. İlk cümle şuydu: “Bu defteri, insanların her gün ihtiyaç duyduğu hesaplar için yazdım.”",
  "dir": "Slow and reverent. Read the quotation as if reading old handwriting aloud for the first time."
 },
 {
  "key": "narr|Öbür sayfada haritaya benzeyen birkaç çizim vardı Sayfayı inceleyince bunun üst üste katlanmış bir harita olduğunu fark ettim",
  "v": "narr",
  "text": "Öbür sayfada haritaya benzeyen birkaç çizim vardı. Sayfayı inceleyince bunun üst üste katlanmış bir harita olduğunu fark ettim.",
  "dir": "Curious, building up to a small 'aha!' moment on 'fark ettim'."
 },
 {
  "key": "narrE|Öbür sayfada haritaya benzeyen birkaç çizim vardı Sayfayı inceleyince bunun üst üste katlanmış bir harita olduğunu fark ettim",
  "v": "narrE",
  "text": "Öbür sayfada haritaya benzeyen birkaç çizim vardı. Sayfayı inceleyince bunun üst üste katlanmış bir harita olduğunu fark ettim.",
  "dir": "Curious, building up to a small 'aha!' moment on 'fark ettim'."
 },
 {
  "key": "narr|Kırmızı bir çizgi adaları birer birer birbirine bağlıyordu En sondaki adanın üstünde ise bir sandık resmi vardı Yoksa yoksa bu bir",
  "v": "narr",
  "text": "Kırmızı bir çizgi adaları birer birer birbirine bağlıyordu. En sondaki adanın üstünde ise bir sandık resmi vardı. Yoksa… yoksa bu bir…",
  "dir": "Build suspense: get slower and quieter toward the end, and trail off on 'Yoksa… yoksa bu bir…' as if holding your breath. Do not finish the sentence."
 },
 {
  "key": "narrE|Kırmızı bir çizgi adaları birer birer birbirine bağlıyordu En sondaki adanın üstünde ise bir sandık resmi vardı Yoksa yoksa bu bir",
  "v": "narrE",
  "text": "Kırmızı bir çizgi adaları birer birer birbirine bağlıyordu. En sondaki adanın üstünde ise bir sandık resmi vardı. Yoksa… yoksa bu bir…",
  "dir": "Build suspense: get slower and quieter toward the end, and trail off on 'Yoksa… yoksa bu bir…' as if holding your breath. Do not finish the sentence."
 },
 {
  "key": "basamak|Hazine haritası Bunu ben zaten biliyordum söylemedim sadece",
  "v": "basamak",
  "text": "Hazine haritası! Bunu ben zaten biliyordum, söylemedim sadece.",
  "dir": "Burst in loudly and excitedly on 'Hazine haritası!', then switch to smug, casual know-it-all on the rest."
 },
 {
  "key": "narr|Bu işin peşine düşmeliydim Ama nasıl",
  "v": "narr",
  "text": "Bu işin peşine düşmeliydim. Ama nasıl?",
  "dir": "Determined on the first sentence, then a small thoughtful pause and a soft, wondering 'Ama nasıl?'"
 },
 {
  "key": "narrE|Bu işin peşine düşmeliydim Ama nasıl",
  "v": "narrE",
  "text": "Bu işin peşine düşmeliydim. Ama nasıl?",
  "dir": "Determined on the first sentence, then a small thoughtful pause and a soft, wondering 'Ama nasıl?'"
 },
 {
  "key": "narr|Bir hafta sonra elimde defter başımın üstünde Algo eski iskelede adalara giden posta teknesini bekliyordum Haritaya göre önce Haritacılar Adası na gitmem gerekiyordu",
  "v": "narr",
  "text": "Bir hafta sonra elimde defter, başımın üstünde Algo, eski iskelede adalara giden posta teknesini bekliyordum. Haritaya göre önce Haritacılar Adası’na gitmem gerekiyordu.",
  "dir": "Brighter, adventurous storytelling tone, a warm sunset mood, confident."
 },
 {
  "key": "narrE|Bir hafta sonra elimde defter başımın üstünde Algo eski iskelede adalara giden posta teknesini bekliyordum Haritaya göre önce Haritacılar Adası na gitmem gerekiyordu",
  "v": "narrE",
  "text": "Bir hafta sonra elimde defter, başımın üstünde Algo, eski iskelede adalara giden posta teknesini bekliyordum. Haritaya göre önce Haritacılar Adası’na gitmem gerekiyordu.",
  "dir": "Brighter, adventurous storytelling tone, a warm sunset mood, confident."
 },
 {
  "key": "narr|Yalnız planda küçük bir sorun vardı Gemim yoktu",
  "v": "narr",
  "text": "Yalnız planda küçük bir sorun vardı: Gemim yoktu.",
  "dir": "Comic deadpan: light at first, then a clear beat of silence before 'Gemim yoktu.' said flatly."
 },
 {
  "key": "narrE|Yalnız planda küçük bir sorun vardı Gemim yoktu",
  "v": "narrE",
  "text": "Yalnız planda küçük bir sorun vardı: Gemim yoktu.",
  "dir": "Comic deadpan: light at first, then a clear beat of silence before 'Gemim yoktu.' said flatly."
 },
 {
  "key": "basamak|Evet gerçekten çok küçük bir sorun",
  "v": "basamak",
  "text": "Evet, gerçekten çok küçük bir sorun!",
  "dir": "Heavy, dry sarcasm, as if rolling his eyes."
 }
]
REDO = []

# karakter: (Gemini sesi, oyunculuk tarifi)
VOICES = {
    "narr":    ("Leda",      "Read like a playful, curious 11-year-old Turkish kid telling a funny adventure to a friend. Natural, warm, smiling, not like a news reader."),
    "basamak": ("Puck",      "Read as Algo, a cheeky, fast-talking, slightly know-it-all mechanical parrot in a children's cartoon. Lively and funny."),
    "nazli":   ("Kore",      "Read as Nazlı, a busy, energetic harbour master woman who is always in a hurry but kind. Brisk and warm."),
    "riza":    ("Algenib",   "Read as Rıza dede, a warm, slow-talking old Turkish grandfather and retired radio operator. Gentle, wise, a little humorous."),
    "leyla":   ("Zephyr",    "Read as Leyla, a brave young woman radio operator who was just rescued. Bright, relieved, excited."),
    "hasan":   ("Fenrir",    "Read as Hasan, a big-hearted, easily flustered dock worker. Loud, excitable, friendly."),
    "ferit":   ("Sadachbia", "Read as Ferit usta, a jolly, bargaining old shipwright who loves his ships. Playful and theatrical."),
    "kaptanE": ("Iapetus",   "Read as a ship captain speaking over a marine radio. Clear, natural, everyday speech, numbers pronounced carefully."),
    "kaptanK": ("Callirrhoe","Read as a woman ship captain speaking over a marine radio. Clear, natural, everyday speech, numbers pronounced carefully."),
    "narrE":   ("Achird",    "Read like a playful, curious 11-year-old Turkish boy telling a funny adventure to a friend. Natural, warm, smiling, not like a news reader."),
    "meryem":  ("Sulafat",   "Read as Meryem, the warm, clever head of an old mapmakers' guild. Calm, encouraging, a little mysterious, like a favourite teacher."),
    "yusuf":   ("Orus",      "Read as Yusuf Kaptan, a gruff but kind old post-boat captain with a deep sea-weathered voice. Short sentences, humorous, warm underneath."),
    "saadet":  ("Gacrux",    "Read as Saadet teyze, a warm, chatty elderly Turkish landlady of a seaside guesthouse who adores puzzles. Motherly and cheerful."),
}
MODELS = ["gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts", "gemini-2.5-pro-preview-tts"]
OUT = "ses-intro.json"
PRIORITY = ["narr", "narrE", "basamak", "meryem", "yusuf", "nazli", "riza", "leyla", "hasan", "ferit", "saadet", "kaptanE", "kaptanK"]

def is_word(t): return len(t.split()) == 1 and t[:1].islower()

def make_batches(lines, done):
    return [[l] for l in lines if l["key"] not in done]
    todo = [l for l in lines if l["key"] not in done]
    todo.sort(key=lambda l: (is_word(l["text"]), PRIORITY.index(l["v"])))
    batches, cur = [], []
    for l in todo:
        if cur and (cur[0]["v"] != l["v"] or len(cur) >= 32 or sum(len(x["text"]) for x in cur) + len(l["text"]) > 2600 or is_word(cur[0]["text"]) != is_word(l["text"])):
            batches.append(cur); cur = []
        cur.append(l)
    if cur: batches.append(cur)
    return batches

AUTH = {"mode": "header"}
def call(key, model, voice, prompt):
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    headers = {"Content-Type": "application/json"}
    if AUTH["mode"] == "header": headers["x-goog-api-key"] = key
    else: url += "?key=" + urllib.parse.quote(key)
    req = urllib.request.Request(url, data=json.dumps(body).encode("utf-8"), headers=headers)
    with urllib.request.urlopen(req, timeout=180) as r:
        d = json.loads(r.read())
    part = d["candidates"][0]["content"]["parts"][0]["inlineData"]
    rate = int(re.search(r"rate=(\d+)", part.get("mimeType", "rate=24000")).group(1))
    return part["data"], rate

def prompt_for(v, texts):
    style = VOICES[v][1]
    if len(texts) == 1:
        d = next((l.get("dir", "") for l in LINES if l["text"] == texts[0]), "")
        return f"{style}\n{d}\nSay in Turkish:\n{texts[0]}"
    words = is_word(texts[0])
    return (f"{style}\nRead the following Turkish {'words' if words else 'lines'} aloud, one after another, "
            f"with a clear pause of about one and a half seconds between each. Read only the {'words' if words else 'lines'} themselves.\n\n"
            + "\n\n".join(texts))

def load():
    if os.path.exists(OUT):
        try: return json.load(open(OUT, encoding="utf-8"))
        except Exception: pass
    return {"batches": []}

def save(db):
    tmp = OUT + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f: json.dump(db, f, ensure_ascii=False, separators=(",", ":"))
    os.replace(tmp, OUT)

def main():
    key = os.environ.get("GEMINI_API_KEY") or getpass.getpass("Gemini API anahtarını yapıştır ve Enter'a bas: ").strip()
    if not (key.startswith("AIza") or key.startswith("AQ.")):
        print("Bu bir Gemini API anahtarı gibi görünmüyor (AQ. ya da AIza ile başlamalı)."); return
    db = load()
    only = None
    if os.path.exists("eksikler.txt"):
        only = set(x.strip() for x in open("eksikler.txt", encoding="utf-8") if x.strip())
        db["batches"] = [b for b in db["batches"] if not set(b["keys"]) & only]
        print(f"eksikler.txt bulundu: {len(only)} satır tek tek üretilecek.")
    done = {k for b in db["batches"] for k in b["keys"]}
    done -= set(REDO)  # bunlar bozuk çıktı, yeniden üretilecek
    if only is not None:
        lines = [l for l in LINES if l["key"] in only]
        batches = [[l] for l in lines if l["key"] not in done]
    else:
        batches = make_batches(LINES, done)
    total = len(batches)
    print(f"{sum(len(b) for b in batches)} satır, {total} istekte üretilecek.\n")
    model_i = 0
    for i, batch in enumerate(batches, 1):
        v = batch[0]["v"]; texts = [l["text"] for l in batch]
        while True:
            try:
                data, rate = call(key, MODELS[model_i], VOICES[v][0], prompt_for(v, texts))
                db["batches"].append({"v": v, "keys": [l["key"] for l in batch], "texts": texts, "rate": rate, "pcm": data}); db["auth_ok"] = True
                save(db)
                print(f"[{i}/{total}] {v:8s} {len(batch)} satır: {texts[0][:55]}")
                break
            except urllib.error.HTTPError as e:
                msg = e.read().decode("utf-8", "ignore")
                if e.code == 404 and model_i + 1 < len(MODELS):
                    model_i += 1; print(f"  model bulunamadı, {MODELS[model_i]} deneniyor..."); continue
                if e.code == 401 and not db.get("auth_ok"):
                    if AUTH["mode"] == "header":
                        AUTH["mode"] = "query"; print("  anahtar başka yöntemle deneniyor..."); continue
                    if model_i + 1 < len(MODELS):
                        AUTH["mode"] = "header"; model_i += 1; print(f"  {MODELS[model_i]} modeliyle deneniyor..."); continue
                if e.code in (400, 401, 403) and ("API key" in msg or "PERMISSION" in msg or "API_KEY" in msg):
                    print("\nAPI anahtarı reddedildi. Google AI Studio'dan aldığın anahtarı tam kopyaladığından emin ol.\n" + msg[:300]); return
                if e.code == 401:
                    print("\nAnahtar hiçbir yöntemle kabul edilmedi. Ekrandaki mesajı Claude'a gönder.\n" + msg[:400]); return
                if e.code == 429:
                    if ("PerDay" in msg or "per day" in msg.lower()) and model_i + 1 < len(MODELS):
                        model_i += 1; print(f"  bu modelin günlük sınırı doldu, {MODELS[model_i]} ile devam ediliyor..."); continue
                    if "PerDay" in msg or "per day" in msg.lower():
                        print(f"\nÜcretsiz planın günlük sınırı doldu. {len(db['batches'])} parça kaydedildi.\nYarın aynı komutu çalıştırınca kaldığı yerden devam eder."); return
                    m = re.search(r'"retryDelay":\s*"(\d+)', msg); wait = int(m.group(1)) + 2 if m else 30
                    print(f"  dakikalık sınır, {wait} sn bekleniyor..."); time.sleep(wait); continue
                print(f"  hata {e.code}, tekrar deneniyor... {msg[:150]}"); time.sleep(10)
            except Exception as e:
                print(f"  bağlantı/yanıt hatası, tekrar deneniyor... {str(e)[:120]}"); time.sleep(10)
    if only is not None:
        try: os.remove("eksikler.txt")
        except Exception: pass
    kb = os.path.getsize(OUT) // 1024
    print(f"\nTamam! {OUT} hazır ({kb} KB). Claude'a 'bitti' yazabilirsin.")

if __name__ == "__main__":
    main()
