# Harezmi’nin Sandığı: Bir Matematik Hikayesi

5. sınıf matematik müfredatını 13 adalık bir hikâyeyle öğreten 3B macera oyunu (three.js).

## Oynamak

`docs/` klasörü oyunun kendisidir. GitHub Pages bu klasörden yayınlanır.

Bilgisayarda denemek için (tarayıcı dosyaları doğrudan `file://` ile açınca ses ve müzik yüklenmez):

```
cd docs
python3 -m http.server 8765
```

Sonra tarayıcıda: http://localhost:8765

## Klasörler

| Klasör | İçerik |
|---|---|
| `docs/` | Yayınlanan oyun: `ada1.html` … `ada6.html`, 3B modeller, sesler, müzikler |
| `src/` | Oyun motoru (`ada1_main.js`, `shared_ui.js`) ve adaların görev dosyaları |
| `tools/ses/` | Gemini ile seslendirme betikleri |
| `tools/muzik/` | Müziklerin bestesi (`compose.py`, MuseScore soundfont ile çalınır) |
| `tools/metin/` | Metinleri oyuna işleme ve sesleri bölme araçları |
| `tools/lab/` | Karakter yüzü/kıyafet deneme sayfası |
| `icerik/` | Ada metinlerinin (senaryo) kopyaları |

## Derleme

Motor `src/` içinde düzenlenir, sonra kök klasörde:

```
python3 build.py
```

Bu komut `docs/ada1.html` … `docs/ada6.html` dosyalarını yeniden üretir (Node.js varsa sözdizimini de kontrol eder).
