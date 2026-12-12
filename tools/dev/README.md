# Geliştirme ve test betikleri

Oyunu başsız (headless) Chromium ile açıp ekran görüntüsü alan Playwright betikleri. Hepsi `docs/` klasöründe
`python3 -m http.server 8765 --bind 127.0.0.1` ile açılmış bir sunucu bekler ve Chromium'u `--no-proxy-server` ile başlatır.

| Betik | Ne yapar |
|---|---|
| beatcap.py | Giriş hikâyesinin istenen sahnesini (beat) kare kare yakalar |
| introcap.py | Giriş hikâyesinin tamamını yakalar |
| attic.py | Tavan arası / ev / koridor setlerine kamera koyup görüntü alır |
| title.py, cr.py | Giriş ekranı ve karakter seçme ekranı |
| w2.py, w3.py | Kasaba yürüyüşü: sahne nesneleri, engeller, NPC'lere ulaşma testi |
| mus.py | Müziklerin tarayıcıda çalıp döngüye girdiğini kontrol eder |
| fl.py | `tools/lab/facelab.html` ile karakter yüzü / şapka yakın çekimi |
