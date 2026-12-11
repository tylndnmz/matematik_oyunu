# -*- coding: utf-8 -*-
"""
Harezmi'nin Sandığı - 1. Ada seslendirmesi (133 satır) - Google Gemini
------------------------------------------------------------------------
Ek paket kurmaya gerek yok; sadece Python 3 yeterli.

KULLANIM (Terminal):
  cd ~/Downloads
  python3 ada1_sesleri.py

Betik Gemini API anahtarını sorar (AQ. ya da AIza ile başlar; yazarken ekranda görünmez, normaldir).
Bitince "ses-ada1.json" oluşur; Claude'a "bitti" demen yeterli.

- Ücretsiz planın günlük/dakikalık sınırına takılırsa betik bekler ya da durur.
  Durursa sesler kaydedilmiştir; aynı komutu yarın çalıştırınca kaldığı yerden devam eder.
"""
import base64, getpass, json, os, re, sys, time, urllib.request, urllib.error, urllib.parse

LINES = [
 {
  "key": "basamak|Harika Haritaya bir nokta koydun denizde bir liman buldun",
  "v": "basamak",
  "text": "Harika! Haritaya bir nokta koydun, denizde bir liman buldun!",
  "dir": ""
 },
 {
  "key": "meryem|Sırada B Limanı var",
  "v": "meryem",
  "text": "Sırada B Limanı var.",
  "dir": ""
 },
 {
  "key": "yusuf|Rota tamam gibi Ben hemen bir deneme seferi yapıp geliyorum",
  "v": "yusuf",
  "text": "Rota tamam gibi… Ben hemen bir deneme seferi yapıp geliyorum.",
  "dir": ""
 },
 {
  "key": "yusuf|Rotada sorun yok Çoktan gittim geldim bile",
  "v": "yusuf",
  "text": "Rotada sorun yok. Çoktan gittim geldim bile.",
  "dir": ""
 },
 {
  "key": "basamak|Gördün mü Işık fenerden başlıyor ama hiç bitmiyor ufka kadar sonsuza kadar gidiyor Başı var sonu yok işte ışın Her şeyi de biliyorum harika bir papağanım",
  "v": "basamak",
  "text": "Gördün mü? Işık fenerden başlıyor ama hiç bitmiyor, ufka kadar, sonsuza kadar gidiyor. Başı var, sonu yok: işte ışın! Her şeyi de biliyorum, harika bir papağanım.",
  "dir": ""
 },
 {
  "key": "yusuf|Üç tekne de sağ salim döndü evlat Balıkçılar sana bu akşam hamsi tava borçlu",
  "v": "yusuf",
  "text": "Üç tekne de sağ salim döndü evlat! Balıkçılar sana bu akşam hamsi tava borçlu.",
  "dir": ""
 },
 {
  "key": "meryem|İki kanalın kesiştiği bir nokta oluştu Orada iki gemi çarpışabilir Kesişme noktasına sarı uyarı şamandırası koy",
  "v": "meryem",
  "text": "İki kanalın kesiştiği bir nokta oluştu. Orada iki gemi çarpışabilir! Kesişme noktasına sarı uyarı şamandırası koy.",
  "dir": ""
 },
 {
  "key": "meryem|Üçüncü kanalın sadece bir şamandırasının yeri belli Diğer şamandıranın yerini biz belirlemeliyiz Neyse ki yine işimizi kolaylaştıracak bir bilgi var elimizde Mavi kanal ile kırmızı kanal birbirine paralelmiş yani hiçbir zaman kesişmemeli bunlar",
  "v": "meryem",
  "text": "Üçüncü kanalın sadece bir şamandırasının yeri belli. Diğer şamandıranın yerini biz belirlemeliyiz. Neyse ki yine işimizi kolaylaştıracak bir bilgi var elimizde: Mavi kanal ile kırmızı kanal birbirine paralelmiş, yani hiçbir zaman kesişmemeli bunlar...",
  "dir": ""
 },
 {
  "key": "meryem|Tıpkı tren raylarının iki yanı gibi hep yan yana hiç kesişmez",
  "v": "meryem",
  "text": "Tıpkı tren raylarının iki yanı gibi: hep yan yana, hiç kesişmez.",
  "dir": ""
 },
 {
  "key": "narr|Posta teknesi Haritacılar Adası nın rıhtımına yanaştı Burası haritacıların adasıydı neredeyse her evin çatısında rüzgar gülü vardı",
  "v": "narr",
  "text": "Posta teknesi Haritacılar Adası’nın rıhtımına yanaştı. Burası haritacıların adasıydı; neredeyse her evin çatısında rüzgar gülü vardı.",
  "dir": ""
 },
 {
  "key": "narrE|Posta teknesi Haritacılar Adası nın rıhtımına yanaştı Burası haritacıların adasıydı neredeyse her evin çatısında rüzgar gülü vardı",
  "v": "narrE",
  "text": "Posta teknesi Haritacılar Adası’nın rıhtımına yanaştı. Burası haritacıların adasıydı; neredeyse her evin çatısında rüzgar gülü vardı.",
  "dir": ""
 },
 {
  "key": "narr|İskeleye adım atar atmaz şapkası gözüne kadar inik bir adam bana çarptı Defter elimden düştü Adam eğilip aldı sayfalarını bir an karıştırdı sonra Dikkat et evlat deyip geri verdi ve aceleyle kalabalığa karıştı",
  "v": "narr",
  "text": "İskeleye adım atar atmaz şapkası gözüne kadar inik bir adam bana çarptı. Defter elimden düştü. Adam eğilip aldı, sayfalarını bir an karıştırdı, sonra “Dikkat et evlat” deyip geri verdi ve aceleyle kalabalığa karıştı.",
  "dir": ""
 },
 {
  "key": "narrE|İskeleye adım atar atmaz şapkası gözüne kadar inik bir adam bana çarptı Defter elimden düştü Adam eğilip aldı sayfalarını bir an karıştırdı sonra Dikkat et evlat deyip geri verdi ve aceleyle kalabalığa karıştı",
  "v": "narrE",
  "text": "İskeleye adım atar atmaz şapkası gözüne kadar inik bir adam bana çarptı. Defter elimden düştü. Adam eğilip aldı, sayfalarını bir an karıştırdı, sonra “Dikkat et evlat” deyip geri verdi ve aceleyle kalabalığa karıştı.",
  "dir": ""
 },
 {
  "key": "yusuf|Hey evlat şu kara yelkenliye bak Güpegündüz adadan kaçar gibi uzaklaşıyor",
  "v": "yusuf",
  "text": "Hey evlat, şu kara yelkenliye bak! Güpegündüz, adadan kaçar gibi uzaklaşıyor.",
  "dir": ""
 },
 {
  "key": "narr|Kaptan iskeleye atlayıp halatı bağladı Sonra elimdeki deri defteri fark etti",
  "v": "narr",
  "text": "Kaptan iskeleye atlayıp halatı bağladı. Sonra elimdeki deri defteri fark etti.",
  "dir": ""
 },
 {
  "key": "narrE|Kaptan iskeleye atlayıp halatı bağladı Sonra elimdeki deri defteri fark etti",
  "v": "narrE",
  "text": "Kaptan iskeleye atlayıp halatı bağladı. Sonra elimdeki deri defteri fark etti.",
  "dir": ""
 },
 {
  "key": "yusuf|Ben Yusuf bu posta teknesinin kaptanıyım Yol boyunca o deri deftere gömülüp durdun Nedir o öyle",
  "v": "yusuf",
  "text": "Ben Yusuf, bu posta teknesinin kaptanıyım. Yol boyunca o deri deftere gömülüp durdun. Nedir o öyle?",
  "dir": ""
 },
 {
  "key": "narr|Defteri açıp katlanmış haritayı gösterdim Kaptan sayfaya uzun uzun baktı sonra kaşları havaya kalktı",
  "v": "narr",
  "text": "Defteri açıp katlanmış haritayı gösterdim. Kaptan sayfaya uzun uzun baktı, sonra kaşları havaya kalktı.",
  "dir": ""
 },
 {
  "key": "narrE|Defteri açıp katlanmış haritayı gösterdim Kaptan sayfaya uzun uzun baktı sonra kaşları havaya kalktı",
  "v": "narrE",
  "text": "Defteri açıp katlanmış haritayı gösterdim. Kaptan sayfaya uzun uzun baktı, sonra kaşları havaya kalktı.",
  "dir": ""
 },
 {
  "key": "yusuf|Bu Harezmi nin haritası Böyle bir haritayı okuyabilecek tek kişi loncanın başı Meryem dir Gel evlat seni loncaya götüreyim",
  "v": "yusuf",
  "text": "Bu, Harezmi’nin haritası! Böyle bir haritayı okuyabilecek tek kişi loncanın başı Meryem’dir. Gel evlat, seni loncaya götüreyim.",
  "dir": ""
 },
 {
  "key": "narrE|Haritacılar loncasının büyük salonunda pencerenin önünde kocaman bir masa vardı Masanın üstünde pirinç pergeller cetveller mürekkep hokkaları",
  "v": "narrE",
  "text": "Haritacılar loncasının büyük salonunda, pencerenin önünde kocaman bir masa vardı. Masanın üstünde pirinç pergeller, cetveller, mürekkep hokkaları.",
  "dir": ""
 },
 {
  "key": "meryem|Hoş geldin Ben Meryem bu loncada çalışıyorum Harezmi nin haritası sende mi Aç bakalım masaya",
  "v": "meryem",
  "text": "Hoş geldin! Ben Meryem, bu loncada çalışıyorum. Harezmi’nin haritası sende mi? Aç bakalım masaya.",
  "dir": ""
 },
 {
  "key": "meryem|Eyvah Biri limanların yerini kazıyıp silmiş",
  "v": "meryem",
  "text": "Eyvah. Biri limanların yerini kazıyıp silmiş!",
  "dir": ""
 },
 {
  "key": "meryem|Kim olacak tabii ki Sıfır Hırsızı Dün gece loncaya girmiş az önce de kara yelkenlisiyle kaçtı Önce haritalardan noktaları siler sonra sayılardan sıfırları",
  "v": "meryem",
  "text": "Kim olacak, tabii ki Sıfır Hırsızı. Dün gece loncaya girmiş, az önce de kara yelkenlisiyle kaçtı. Önce haritalardan noktaları siler, sonra sayılardan sıfırları.",
  "dir": ""
 },
 {
  "key": "yusuf|Eksik haritayla ben bir mil gitmem evlat Önce limanları yerine koyun Sonra seni istediğin adaya götürürüm söz",
  "v": "yusuf",
  "text": "Eksik haritayla ben bir mil gitmem evlat. Önce limanları yerine koyun. Sonra seni istediğin adaya götürürüm, söz.",
  "dir": ""
 },
 {
  "key": "meryem|Neyse ki defterde tarifler duruyor Biz bu işi hallederiz",
  "v": "meryem",
  "text": "Neyse ki defterde tarifler duruyor. Biz bu işi hallederiz.",
  "dir": ""
 },
 {
  "key": "narrE|Gece posta teknesinin halatına iliştirilmiş bir not buldum Altında iki harf vardı S H",
  "v": "narrE",
  "text": "Gece, posta teknesinin halatına iliştirilmiş bir not buldum. Altında iki harf vardı: S. H.",
  "dir": ""
 },
 {
  "key": "narrE|Kayalıklarda açını kaybetme telsizci Ben kaybettirmeye geliyorum",
  "v": "narrE",
  "text": "“Kayalıklarda açını kaybetme, telsizci. Ben kaybettirmeye geliyorum.”",
  "dir": ""
 },
 {
  "key": "meryem|Haritadaki her liman bir noktayla gösterilmiş Nokta bir konum gösterir büyüklüğü yoktur Ne kadar küçük ya da büyük çizersen çiz yalnızca bir yeri gösterir",
  "v": "meryem",
  "text": "Haritadaki her liman bir noktayla gösterilmiş. Nokta bir konum gösterir; büyüklüğü yoktur. Ne kadar küçük ya da büyük çizersen çiz, yalnızca bir yeri gösterir.",
  "dir": ""
 },
 {
  "key": "narrE|Akşamüstü sis çöktü Telsizden balıkçıların sesi geliyordu üç tekne yolunu kaybetmişti",
  "v": "narrE",
  "text": "Akşamüstü sis çöktü. Telsizden balıkçıların sesi geliyordu: üç tekne yolunu kaybetmişti.",
  "dir": ""
 },
 {
  "key": "meryem|Büyük Fener in ışığı fenerden başlar ve hiç bitmeden gider Hüsnü Dede buna ışın diyor güzel isim Cetveli kullanarak fenerden teknelere doğru bir ışın çek",
  "v": "meryem",
  "text": "Büyük Fener’in ışığı fenerden başlar ve hiç bitmeden gider. Hüsnü Dede buna \"ışın\" diyor, güzel isim. Cetveli kullanarak fenerden teknelere doğru bir ışın çek!",
  "dir": ""
 },
 {
  "key": "narr|Sis dağıldığında gökyüzü yıldızlarla doldu Hüsnü Dede bizi loncanın çatısına çağırdı",
  "v": "narr",
  "text": "Sis dağıldığında gökyüzü yıldızlarla doldu. Hüsnü Dede bizi loncanın çatısına çağırdı.",
  "dir": ""
 },
 {
  "key": "narrE|Sis dağıldığında gökyüzü yıldızlarla doldu Hüsnü Dede bizi loncanın çatısına çağırdı",
  "v": "narrE",
  "text": "Sis dağıldığında gökyüzü yıldızlarla doldu. Hüsnü Dede bizi loncanın çatısına çağırdı.",
  "dir": ""
 },
 {
  "key": "husnu|Haritacı dediğin gökyüzünü de okur Masaya gökyüzü haritasını serdim Büyük Ayı yı bul bakalım",
  "v": "husnu",
  "text": "Haritacı dediğin gökyüzünü de okur. Masaya gökyüzü haritasını serdim; Büyük Ayı’yı bul bakalım.",
  "dir": ""
 },
 {
  "key": "meryem|Kötü bir haberim var kanalların çizgileri de silinmiş Neyse ki yolların üstündeki 2 şamandıranın konumu belli Bu iki şamandıradan yalnız bir kanal geçer",
  "v": "meryem",
  "text": "Kötü bir haberim var: kanalların çizgileri de silinmiş. Neyse ki yolların üstündeki 2 şamandıranın konumu belli. Bu iki şamandıradan yalnız bir kanal geçer.",
  "dir": ""
 },
 {
  "key": "meryem|Harezmi rotalarını defterine çizmezmiş sadece sembollerle yazarmış Haritaya bakan herkes çizgileri defteri okuyan herkes sembolleri anlarmış",
  "v": "meryem",
  "text": "Harezmi rotalarını defterine çizmezmiş, sadece sembollerle yazarmış. Haritaya bakan herkes çizgileri, defteri okuyan herkes sembolleri anlarmış.",
  "dir": ""
 },
 {
  "key": "basamak|Şifre gibi Ben şifreleri çok severim Çözemem ama severim",
  "v": "basamak",
  "text": "Şifre gibi! Ben şifreleri çok severim. Çözemem ama severim.",
  "dir": ""
 },
 {
  "key": "meryem|Büyük Fener in çanı 5 kare uzağa kadar duyulur Pergel açıklığı sabit tutularak çember çizen bir araçtır Sivri ucunu fenere koy 5 kare aç ve çevir",
  "v": "meryem",
  "text": "Büyük Fener’in çanı 5 kare uzağa kadar duyulur. Pergel, açıklığı sabit tutularak çember çizen bir araçtır. Sivri ucunu fenere koy, 5 kare aç ve çevir.",
  "dir": ""
 },
 {
  "key": "yusuf|Limana bir çan daha geldi Satıcı sesinin duyulduğu yerin bir ucundan öbür ucuna 8 kare olduğunu söyledi",
  "v": "yusuf",
  "text": "Limana bir çan daha geldi. Satıcı sesinin duyulduğu yerin bir ucundan öbür ucuna 8 kare olduğunu söyledi.",
  "dir": ""
 },
 {
  "key": "meryem|Bir ucundan öbür ucuna merkezden geçerek Buna çap denir Çanı rıhtımın ortasına asalım Pergeli kaç kare açacağına sen karar ver",
  "v": "meryem",
  "text": "Bir ucundan öbür ucuna, merkezden geçerek… Buna çap denir. Çanı rıhtımın ortasına asalım. Pergeli kaç kare açacağına sen karar ver.",
  "dir": ""
 },
 {
  "key": "narr|Ertesi sabah loncada bir telaş vardı",
  "v": "narr",
  "text": "Ertesi sabah loncada bir telaş vardı.",
  "dir": ""
 },
 {
  "key": "narrE|Ertesi sabah loncada bir telaş vardı",
  "v": "narrE",
  "text": "Ertesi sabah loncada bir telaş vardı.",
  "dir": ""
 },
 {
  "key": "meryem|Hırsız gece loncaya da girmiş Ölçülü cetvelimizi çalmış Elimizde yalnızca ölçü bölmeleri olmayan bu düz cetvel kaldı Ona çizgeç denir sadece düz çizgi çizmeye yarar",
  "v": "meryem",
  "text": "Hırsız gece loncaya da girmiş! Ölçülü cetvelimizi çalmış. Elimizde yalnızca ölçü bölmeleri olmayan bu düz cetvel kaldı. Ona çizgeç denir; sadece düz çizgi çizmeye yarar.",
  "dir": ""
 },
 {
  "key": "basamak|Bölmesiz cetvelle ölçü mü olur Hiç merak etme pergelimiz var",
  "v": "basamak",
  "text": "Bölmesiz cetvelle ölçü mü olur? Hiç merak etme, pergelimiz var!",
  "dir": ""
 },
 {
  "key": "narrE|Tam o sırada rıhtımdan bir çığlık geldi Sandık taşıyan bir tayfa denize düşmüştü",
  "v": "narrE",
  "text": "Tam o sırada rıhtımdan bir çığlık geldi. Sandık taşıyan bir tayfa denize düşmüştü!",
  "dir": ""
 },
 {
  "key": "meryem|Bir dakika Aynı tayfadan rıhtıma başka bir dikme daha çizebilir miydik Gönyeyi al ve bir dene",
  "v": "meryem",
  "text": "Bir dakika. Aynı tayfadan rıhtıma başka bir dikme daha çizebilir miydik? Gönyeyi al ve bir dene.",
  "dir": ""
 },
 {
  "key": "narr|Sandal daha rıhtıma dönmeden ikinci bir çığlık duyuldu",
  "v": "narr",
  "text": "Sandal daha rıhtıma dönmeden ikinci bir çığlık duyuldu!",
  "dir": ""
 },
 {
  "key": "narrE|Sandal daha rıhtıma dönmeden ikinci bir çığlık duyuldu",
  "v": "narrE",
  "text": "Sandal daha rıhtıma dönmeden ikinci bir çığlık duyuldu!",
  "dir": ""
 },
 {
  "key": "basamak|Bir tayfa daha düştü Bu sefer gönyeyi sen kendin dene",
  "v": "basamak",
  "text": "Bir tayfa daha düştü! Bu sefer gönyeyi sen kendin dene.",
  "dir": ""
 },
 {
  "key": "narr|Üçüncü bir tayfa ikisinin arasında suya düştü",
  "v": "narr",
  "text": "Üçüncü bir tayfa, ikisinin arasında suya düştü.",
  "dir": ""
 },
 {
  "key": "narrE|Üçüncü bir tayfa ikisinin arasında suya düştü",
  "v": "narrE",
  "text": "Üçüncü bir tayfa, ikisinin arasında suya düştü.",
  "dir": ""
 },
 {
  "key": "yusuf|Bugün herkes mi denize atlıyor Hadi son bir dikme",
  "v": "yusuf",
  "text": "Bugün herkes mi denize atlıyor? Hadi, son bir dikme!",
  "dir": ""
 },
 {
  "key": "yusuf|Gemiler sisli havada rıhtıma fazla yaklaşıp karaya sürtüyor",
  "v": "yusuf",
  "text": "Gemiler sisli havada rıhtıma fazla yaklaşıp karaya sürtüyor.",
  "dir": ""
 },
 {
  "key": "meryem|Rıhtımın önüne bir şamandıra hattı kuralım Her şamandıra rıhtımdan tam 2 kare uzakta olsun Nokta aracını al",
  "v": "meryem",
  "text": "Rıhtımın önüne bir şamandıra hattı kuralım. Her şamandıra rıhtımdan tam 2 kare uzakta olsun. Nokta aracını al.",
  "dir": ""
 },
 {
  "key": "narr|O gece iki fenerin bekçisi de aynı şeyi gördü feneri sönük kara bir yelkenli adaya sokuluyordu",
  "v": "narr",
  "text": "O gece iki fenerin bekçisi de aynı şeyi gördü: feneri sönük, kara bir yelkenli adaya sokuluyordu.",
  "dir": ""
 },
 {
  "key": "narrE|O gece iki fenerin bekçisi de aynı şeyi gördü feneri sönük kara bir yelkenli adaya sokuluyordu",
  "v": "narrE",
  "text": "O gece iki fenerin bekçisi de aynı şeyi gördü: feneri sönük, kara bir yelkenli adaya sokuluyordu.",
  "dir": ""
 },
 {
  "key": "meryem|İki bekçi de hangi yöne baktığını söyledi ben de haritaya çizdim Hırsız iki bakış yönünün de üstünde",
  "v": "meryem",
  "text": "İki bekçi de hangi yöne baktığını söyledi, ben de haritaya çizdim. Hırsız iki bakış yönünün de üstünde!",
  "dir": ""
 },
 {
  "key": "narr|Islak sayfayı masaya serdik Haritanın kuzeyinde koca bir leke vardı",
  "v": "narr",
  "text": "Islak sayfayı masaya serdik. Haritanın kuzeyinde koca bir leke vardı.",
  "dir": ""
 },
 {
  "key": "narrE|Islak sayfayı masaya serdik Haritanın kuzeyinde koca bir leke vardı",
  "v": "narrE",
  "text": "Islak sayfayı masaya serdik. Haritanın kuzeyinde koca bir leke vardı.",
  "dir": ""
 },
 {
  "key": "meryem|Hırsız son noktayı da kazımış Pusula Kayalıkları Ama Harezmi akıllıymış sayfanın kenarına bir not düşmüş",
  "v": "meryem",
  "text": "Hırsız son noktayı da kazımış: Pusula Kayalıkları. Ama Harezmi akıllıymış, sayfanın kenarına bir not düşmüş.",
  "dir": ""
 },
 {
  "key": "narr|Burası ailemle her yaz geldiğimiz büyükbabamın evi Yıllardır tavan arasında ne olduğunu merak ediyordum ve ilk fırsatta çıktım",
  "v": "narr",
  "text": "Burası, ailemle her yaz geldiğimiz büyükbabamın evi… Yıllardır tavan arasında ne olduğunu merak ediyordum ve ilk fırsatta çıktım.",
  "dir": ""
 },
 {
  "key": "narrE|Burası ailemle her yaz geldiğimiz büyükbabamın evi Yıllardır tavan arasında ne olduğunu merak ediyordum ve ilk fırsatta çıktım",
  "v": "narrE",
  "text": "Burası, ailemle her yaz geldiğimiz büyükbabamın evi… Yıllardır tavan arasında ne olduğunu merak ediyordum ve ilk fırsatta çıktım.",
  "dir": ""
 },
 {
  "key": "basamak|Hapşuu Porselen miii Ben hakiki papağanım Adım Algo Yüz yıldır kimse tozumu almadı ayıp değil mi",
  "v": "basamak",
  "text": "Hapşuu! Porselen miii? Ben hakiki papağanım! Adım Algo. Yüz yıldır kimse tozumu almadı, ayıp değil mi?",
  "dir": ""
 },
 {
  "key": "narr|Algo yla birlikte hemen sandığı açtık İçinde deri kaplı bir defter vardı İlk sayfasında kocaman harflerle Harezmi yazıyordu Nasıl yani Bu defter Harezmi ye mi aitti yoksa",
  "v": "narr",
  "text": "Algo'yla birlikte hemen sandığı açtık. İçinde deri kaplı bir defter vardı. İlk sayfasında kocaman harflerle “Harezmi” yazıyordu. Nasıl yani? Bu defter Harezmi’ye mi aitti yoksa?",
  "dir": ""
 },
 {
  "key": "narrE|Algo yla birlikte hemen sandığı açtık İçinde deri kaplı bir defter vardı İlk sayfasında kocaman harflerle Harezmi yazıyordu Nasıl yani Bu defter Harezmi ye mi aitti yoksa",
  "v": "narrE",
  "text": "Algo'yla birlikte hemen sandığı açtık. İçinde deri kaplı bir defter vardı. İlk sayfasında kocaman harflerle “Harezmi” yazıyordu. Nasıl yani? Bu defter Harezmi’ye mi aitti yoksa?",
  "dir": ""
 },
 {
  "key": "basamak|Benim de gitmem gerekiyordu",
  "v": "basamak",
  "text": "Benim de gitmem gerekiyordu",
  "dir": ""
 },
 {
  "key": "rifat|Kara yelkenliyi mi soruyorsun Dün gece ağlarımın yanından geçti Feneri sönüktü yelkeni kapkaraydı",
  "v": "rifat",
  "text": "Kara yelkenliyi mi soruyorsun? Dün gece ağlarımın yanından geçti. Feneri sönüktü, yelkeni kapkaraydı.",
  "dir": ""
 },
 {
  "key": "rifat|Bir tuhaflık daha var Geçtiği her yerde suya bir şamandıra bırakmış üstüne de birer harf kazımış A B C",
  "v": "rifat",
  "text": "Bir tuhaflık daha var. Geçtiği her yerde suya bir şamandıra bırakmış, üstüne de birer harf kazımış: A, B, C…",
  "dir": ""
 },
 {
  "key": "basamak|Harfli şamandıralar Haritadan sildiği limanların yerine kendi işaretlerini koyuyor",
  "v": "basamak",
  "text": "Harfli şamandıralar! Haritadan sildiği limanların yerine kendi işaretlerini koyuyor.",
  "dir": ""
 },
 {
  "key": "nesrin|Sabah fırına şapkası gözüne kadar inik bir adam geldi Ekmeğin parasını verirken sıfırları kullanmadı Ekmek ne kadar dedi 20 lira dedim Hmm demek 2 lira dedi 20 lira verdi bana ama 20 nin sıfırının üstünü karalamıştı",
  "v": "nesrin",
  "text": "Sabah fırına şapkası gözüne kadar inik bir adam geldi. Ekmeğin parasını verirken sıfırları kullanmadı. \"Ekmek ne kadar?\" dedi, \"20 lira\" dedim, \"Hmm demek 2 lira\" dedi. 20 lira verdi bana ama 20'nin sıfırının üstünü karalamıştı.",
  "dir": ""
 },
 {
  "key": "nesrin|Giderken cebinden bu kâğıt düştü Bak bir nokta o noktadan çıkan bir ok Okun ucu yok ufka kadar gidiyor",
  "v": "nesrin",
  "text": "Giderken cebinden bu kâğıt düştü. Bak: bir nokta, o noktadan çıkan bir ok. Okun ucu yok, ufka kadar gidiyor.",
  "dir": ""
 },
 {
  "key": "meryem|Bir başlangıç noktası ve hiç bitmeyen bir yol Hırsız ışınlarla bir iş çeviriyor",
  "v": "meryem",
  "text": "Bir başlangıç noktası ve hiç bitmeyen bir yol. Hırsız ışınlarla bir iş çeviriyor.",
  "dir": ""
 },
 {
  "key": "husnu|Ben Büyük Fener in bekçisiyim evlat Kırk yıldır ışığı ben yakarım",
  "v": "husnu",
  "text": "Ben Büyük Fener’in bekçisiyim, evlat. Kırk yıldır ışığı ben yakarım.",
  "dir": ""
 },
 {
  "key": "husnu|Dün gece biri fenerin merceğini çevirmeye kalkmış Işık hep fenerden başlar ve tek bir yöne gider Yönünü değiştirirsen gemileri yolundan edersin",
  "v": "husnu",
  "text": "Dün gece biri fenerin merceğini çevirmeye kalkmış. Işık hep fenerden başlar ve tek bir yöne gider. Yönünü değiştirirsen, gemileri yolundan edersin.",
  "dir": ""
 },
 {
  "key": "husnu|Yanıma gelmen iyi oldu Bu gece sis bastırırsa fener sana emanet Ben gözlerimi gökyüzünden ayırmayacağım",
  "v": "husnu",
  "text": "Yanıma gelmen iyi oldu. Bu gece sis bastırırsa fener sana emanet. Ben gözlerimi gökyüzünden ayırmayacağım.",
  "dir": ""
 },
 {
  "key": "meryem|Rotayı çizmeden önce kasabaya in Hırsızı gören olmuş mu bir sor bakalım",
  "v": "meryem",
  "text": "Rotayı çizmeden önce kasabaya in. Hırsızı gören olmuş mu, bir sor bakalım.",
  "dir": ""
 },
 {
  "key": "basamak|Ünlemli olanlar konuşmak istiyor Hadi ayaklarını kullan",
  "v": "basamak",
  "text": "Ünlemli olanlar konuşmak istiyor. Hadi, ayaklarını kullan!",
  "dir": ""
 },
 {
  "key": "basamak|Üç ipucu topladık harfli şamandıralar ucu sonsuza giden bir ok ve çevrilmeye çalışılan bir fener",
  "v": "basamak",
  "text": "Üç ipucu topladık: harfli şamandıralar, ucu sonsuza giden bir ok ve çevrilmeye çalışılan bir fener.",
  "dir": ""
 },
 {
  "key": "meryem|Hepsi haritayla ilgili Loncaya dönüyoruz posta teknesinin rotasını çizme zamanı",
  "v": "meryem",
  "text": "Hepsi haritayla ilgili. Loncaya dönüyoruz; posta teknesinin rotasını çizme zamanı.",
  "dir": ""
 },
 {
  "key": "meryem|Üçü de doğru Köşeli parantez çizginin bittiği yeri gösterir Parantez yoksa o taraf sonsuza gider",
  "v": "meryem",
  "text": "Üçü de doğru! Köşeli parantez çizginin bittiği yeri gösterir. Parantez yoksa o taraf sonsuza gider.",
  "dir": ""
 },
 {
  "key": "meryem|Bir de şunu bil bütün bu noktalar ve çizgiler bu dümdüz kâğıdın üstünde Her yöne sonsuza uzanan dümdüz yüzeye düzlem denir Haritamız da denizin bir düzlemdeki resmi",
  "v": "meryem",
  "text": "Bir de şunu bil: bütün bu noktalar ve çizgiler bu dümdüz kâğıdın üstünde. Her yöne sonsuza uzanan dümdüz yüzeye düzlem denir. Haritamız da denizin bir düzlemdeki resmi.",
  "dir": ""
 },
 {
  "key": "basamak|Yandık Hırsız defterin bir sayfasındaki sembolleri karıştırmış Hangi çizgi hangi sembol artık belli değil",
  "v": "basamak",
  "text": "Yandık! Hırsız defterin bir sayfasındaki sembolleri karıştırmış. Hangi çizgi hangi sembol, artık belli değil!",
  "dir": ""
 },
 {
  "key": "narr|Ama bu nasıl olabilirdi Defter bir an bile elimden çıkmamıştı ki",
  "v": "narr",
  "text": "Ama bu nasıl olabilirdi? Defter bir an bile elimden çıkmamıştı ki…",
  "dir": ""
 },
 {
  "key": "narrE|Ama bu nasıl olabilirdi Defter bir an bile elimden çıkmamıştı ki",
  "v": "narrE",
  "text": "Ama bu nasıl olabilirdi? Defter bir an bile elimden çıkmamıştı ki…",
  "dir": ""
 },
 {
  "key": "basamak|Çıktı Rıhtımda sana çarpan şapkalı adamı unuttun mu Defteri yerden o aldı sayfalarını da o karıştırdı",
  "v": "basamak",
  "text": "Çıktı! Rıhtımda sana çarpan şapkalı adamı unuttun mu? Defteri yerden o aldı, sayfalarını da o karıştırdı!",
  "dir": ""
 },
 {
  "key": "narr|Şapkası gözüne kadar inikti Tıpkı Fırıncı Nesrin in anlattığı adam gibi",
  "v": "narr",
  "text": "Şapkası gözüne kadar inikti… Tıpkı Fırıncı Nesrin’in anlattığı adam gibi!",
  "dir": ""
 },
 {
  "key": "narrE|Şapkası gözüne kadar inikti Tıpkı Fırıncı Nesrin in anlattığı adam gibi",
  "v": "narrE",
  "text": "Şapkası gözüne kadar inikti… Tıpkı Fırıncı Nesrin’in anlattığı adam gibi!",
  "dir": ""
 },
 {
  "key": "meryem|Demek Sıfır Hırsızı yla burun buruna gelmişsin O birkaç saniye ona yetmiş Üzülme sembolleri birlikte yerine koyacağız",
  "v": "meryem",
  "text": "Demek Sıfır Hırsızı’yla burun buruna gelmişsin. O birkaç saniye ona yetmiş. Üzülme, sembolleri birlikte yerine koyacağız.",
  "dir": ""
 },
 {
  "key": "basamak|Bir sayfa daha karışmış Bunda da başka işaretler var",
  "v": "basamak",
  "text": "Bir sayfa daha karışmış! Bunda da başka işaretler var.",
  "dir": ""
 },
 {
  "key": "meryem|Doğruları büyük harfle değil d ya da e gibi küçük bir harfle de adlandırabiliriz Bir doğru parçasının uzunluğunu yazarken de iki dik çizgi arasına alırız",
  "v": "meryem",
  "text": "Doğruları büyük harfle değil, d ya da e gibi küçük bir harfle de adlandırabiliriz. Bir doğru parçasının uzunluğunu yazarken de iki dik çizgi arasına alırız.",
  "dir": ""
 },
 {
  "key": "meryem|Tamam Dik paralel uzunluk ve yarıçap Defter artık eksiksiz",
  "v": "meryem",
  "text": "Tamam! Dik, paralel, uzunluk ve yarıçap. Defter artık eksiksiz.",
  "dir": ""
 },
 {
  "key": "meryem|Harika Sembolü okuyan haritayı da okur Defterine yazdım iki yanı köşeli parantezli AB doğru parçası tek parantezli AB ışın üstünde çift yönlü ok olan AB ise doğru",
  "v": "meryem",
  "text": "Harika! Sembolü okuyan, haritayı da okur. Defterine yazdım: iki yanı köşeli parantezli AB doğru parçası, tek parantezli AB ışın, üstünde çift yönlü ok olan AB ise doğru.",
  "dir": ""
 },
 {
  "key": "meryem|Gönye seni yine aynı noktaya indirdi değil mi Ne kadar denesen de değişmez bir noktadan bir doğruya yalnız bir dikme çizilebilir",
  "v": "meryem",
  "text": "Gönye seni yine aynı noktaya indirdi, değil mi? Ne kadar denesen de değişmez: bir noktadan bir doğruya yalnız bir dikme çizilebilir.",
  "dir": ""
 },
 {
  "key": "meryem|Üç tayfanın dikmelerine bak Birincisi 2 2 kare ikincisi 1 7 kare üçüncüsü yine 2 2 kare",
  "v": "meryem",
  "text": "Üç tayfanın dikmelerine bak. Birincisi 2,2 kare, ikincisi 1,7 kare, üçüncüsü yine 2,2 kare.",
  "dir": ""
 },
 {
  "key": "meryem|Bir noktanın bir doğruya uzaklığı o noktadan doğruya çizilen dikmenin uzunluğudur Farklı noktaların uzaklıkları farklı olabilir birinci ve üçüncü tayfa gibi eşit de olabilir",
  "v": "meryem",
  "text": "Bir noktanın bir doğruya uzaklığı, o noktadan doğruya çizilen dikmenin uzunluğudur. Farklı noktaların uzaklıkları farklı olabilir; birinci ve üçüncü tayfa gibi eşit de olabilir.",
  "dir": ""
 },
 {
  "key": "basamak|Gönyenin köşesine bak İki kenar tek bir noktadan çıkıyor O noktaya köşe kenarlara kol diyoruz Köşe ile iki kol birlikte bir açı oluşturur",
  "v": "basamak",
  "text": "Gönyenin köşesine bak! İki kenar tek bir noktadan çıkıyor. O noktaya köşe, kenarlara kol diyoruz. Köşe ile iki kol birlikte bir açı oluşturur.",
  "dir": ""
 },
 {
  "key": "meryem|Haritaya yazdım T H R açısı köşe harfi H ortada Bu açı dik açı 90 derece Dik kesişen doğruları da ters T ye benzeyen bu işaretle gösteririz Açıları Pusula Kayalıkları nda daha çok konuşacağız",
  "v": "meryem",
  "text": "Haritaya yazdım: T H R açısı, köşe harfi H ortada. Bu açı dik açı, 90 derece. Dik kesişen doğruları da ters T’ye benzeyen bu işaretle gösteririz. Açıları Pusula Kayalıkları’nda daha çok konuşacağız.",
  "dir": ""
 },
 {
  "key": "meryem|Üç şamandıra da rıhtımdan 2 kare uzakta Şimdi cetveli doğru ayarına al ve iki şamandıradan geçen doğruyu çiz",
  "v": "meryem",
  "text": "Üç şamandıra da rıhtımdan 2 kare uzakta. Şimdi cetveli doğru ayarına al ve iki şamandıradan geçen doğruyu çiz.",
  "dir": ""
 },
 {
  "key": "basamak|Bak Doğru üçüncü şamandıranın da tam üstünden geçti Hiçbirini kaçırmadı",
  "v": "basamak",
  "text": "Bak! Doğru, üçüncü şamandıranın da tam üstünden geçti. Hiçbirini kaçırmadı!",
  "dir": ""
 },
 {
  "key": "meryem|Bir doğrunun aynı tarafında ve ona eşit uzaklıktaki bütün noktalar o doğruya paralel bir doğru oluşturur Bu yeni doğruya küçük bir harfle d diyelim",
  "v": "meryem",
  "text": "Bir doğrunun aynı tarafında ve ona eşit uzaklıktaki bütün noktalar, o doğruya paralel bir doğru oluşturur. Bu yeni doğruya küçük bir harfle d diyelim.",
  "dir": ""
 },
 {
  "key": "yusuf|Gemiler artık şamandıra hattını izler rıhtıma hiç sürtmez Hat rıhtımla hiç kesişmeyecek ikisi de hep 2 kare aralıkla yan yana gidecek",
  "v": "yusuf",
  "text": "Gemiler artık şamandıra hattını izler, rıhtıma hiç sürtmez. Hat rıhtımla hiç kesişmeyecek; ikisi de hep 2 kare aralıkla yan yana gidecek.",
  "dir": ""
 },
 {
  "key": "meryem|Haritaya yazdım d doğrusu ile rıhtım paraleldir Paraleli iki eğik çizgiyle gösteririz Doğruları iki noktayla da d gibi tek bir küçük harfle de adlandırabiliriz",
  "v": "meryem",
  "text": "Haritaya yazdım: d doğrusu ile rıhtım paraleldir. Paraleli iki eğik çizgiyle gösteririz. Doğruları iki noktayla da, d gibi tek bir küçük harfle de adlandırabiliriz.",
  "dir": ""
 },
 {
  "key": "rifat|Hırsızın sandalı K den L ye gitmiş Sonra aynı uzunlukta bir yol daha almış ama bu kez Kuzey Fener den M yönüne Orada bir şey saklamış olmalı",
  "v": "rifat",
  "text": "Hırsızın sandalı K’den L’ye gitmiş. Sonra aynı uzunlukta bir yol daha almış, ama bu kez Kuzey Fener’den M yönüne. Orada bir şey saklamış olmalı.",
  "dir": ""
 },
 {
  "key": "meryem|Cetvelimizde bölme yok ölçemeyiz Ama pergel ölçmeden taşır Sivri ucu K ye koy kalem ucunu tam L ye getir",
  "v": "meryem",
  "text": "Cetvelimizde bölme yok, ölçemeyiz. Ama pergel ölçmeden taşır! Sivri ucu K’ye koy, kalem ucunu tam L’ye getir.",
  "dir": ""
 },
 {
  "key": "meryem|Tamam Pergelin açıklığı şimdi K ile L arasındaki uzunluk kadar Açıklığı hiç bozmadan sivri ucu Kuzey Fener e koy ve çemberini çiz",
  "v": "meryem",
  "text": "Tamam! Pergelin açıklığı şimdi K ile L arasındaki uzunluk kadar. Açıklığı hiç bozmadan sivri ucu Kuzey Fener’e koy ve çemberini çiz.",
  "dir": ""
 },
 {
  "key": "basamak|Çember ışını bir yerde kesiyor Hırsızın sakladığı şey tam orada olmalı",
  "v": "basamak",
  "text": "Çember ışını bir yerde kesiyor. Hırsızın sakladığı şey tam orada olmalı!",
  "dir": ""
 },
 {
  "key": "narr|Şamandıranın ipinde su geçirmez bir bohça vardı İçinden loncanın çalınan ölçülü cetveli çıktı",
  "v": "narr",
  "text": "Şamandıranın ipinde su geçirmez bir bohça vardı. İçinden loncanın çalınan ölçülü cetveli çıktı!",
  "dir": ""
 },
 {
  "key": "narrE|Şamandıranın ipinde su geçirmez bir bohça vardı İçinden loncanın çalınan ölçülü cetveli çıktı",
  "v": "narrE",
  "text": "Şamandıranın ipinde su geçirmez bir bohça vardı. İçinden loncanın çalınan ölçülü cetveli çıktı!",
  "dir": ""
 },
 {
  "key": "meryem|Hiç ölçmeden yalnızca pergelle uzunluğu taşıdık K ile L arasının uzunluğu Kuzey Fener ile N arasının uzunluğuna eşit Uzunluğu düz çizgilerin arasına yazarız",
  "v": "meryem",
  "text": "Hiç ölçmeden, yalnızca pergelle uzunluğu taşıdık. K ile L arasının uzunluğu, Kuzey Fener ile N arasının uzunluğuna eşit. Uzunluğu düz çizgilerin arasına yazarız.",
  "dir": ""
 },
 {
  "key": "yusuf|Cetvelimiz geri geldi Ama itiraf edeyim pergelle çok daha havalıydı",
  "v": "yusuf",
  "text": "Cetvelimiz geri geldi! Ama itiraf edeyim, pergelle çok daha havalıydı.",
  "dir": ""
 },
 {
  "key": "meryem|İşte Çember ile içindeki bölge birlikte daire oluşturur Çanın sesi dairenin içindeki her yerde duyulur",
  "v": "meryem",
  "text": "İşte! Çember ile içindeki bölge birlikte daire oluşturur. Çanın sesi dairenin içindeki her yerde duyulur.",
  "dir": ""
 },
 {
  "key": "meryem|Merkezden çembere giden her doğru parçası bir yarıçaptır ve küçük r harfiyle gösterilir Bir çemberin bütün yarıçapları eşittir Çap merkezden geçer uzunluğu yarıçapın iki katıdır",
  "v": "meryem",
  "text": "Merkezden çembere giden her doğru parçası bir yarıçaptır ve küçük r harfiyle gösterilir. Bir çemberin bütün yarıçapları eşittir. Çap merkezden geçer; uzunluğu yarıçapın iki katıdır.",
  "dir": ""
 },
 {
  "key": "basamak|Yani çap 8 ise yarıçap 4 Yarıçap 4 ise çap 8 Bu kadar basit ben zaten biliyordum",
  "v": "basamak",
  "text": "Yani çap 8 ise yarıçap 4. Yarıçap 4 ise çap 8. Bu kadar basit, ben zaten biliyordum!",
  "dir": ""
 },
 {
  "key": "meryem|Bu lonca yüz yıldır çırak yetiştirir Her çırak haritaya dokunmadan önce üç eski bulmacayı çözer",
  "v": "meryem",
  "text": "Bu lonca yüz yıldır çırak yetiştirir. Her çırak, haritaya dokunmadan önce üç eski bulmacayı çözer.",
  "dir": ""
 },
 {
  "key": "basamak|Bulmaca mı Ben bulmacaya bayılırım Sen çöz ben alkışlarım",
  "v": "basamak",
  "text": "Bulmaca mı? Ben bulmacaya bayılırım! Sen çöz, ben alkışlarım.",
  "dir": ""
 },
 {
  "key": "meryem|Çoğu kişi karenin içinde kalmaya çalışır ve çözemez Doğru parçası gerekirse noktaların dışına taşar",
  "v": "meryem",
  "text": "Çoğu kişi karenin içinde kalmaya çalışır ve çözemez. Doğru parçası, gerekirse noktaların dışına taşar.",
  "dir": ""
 },
 {
  "key": "basamak|Paralel doğrular hiç buluşmuyor kesişenler tek noktada buluşuyor Ne kadar çok doğru o kadar çok kesişme",
  "v": "basamak",
  "text": "Paralel doğrular hiç buluşmuyor, kesişenler tek noktada buluşuyor. Ne kadar çok doğru, o kadar çok kesişme!",
  "dir": ""
 },
 {
  "key": "meryem|Üç bulmaca da tamam Artık resmen loncanın çırağısın",
  "v": "meryem",
  "text": "Üç bulmaca da tamam. Artık resmen loncanın çırağısın!",
  "dir": ""
 },
 {
  "key": "yusuf|Çırak olduysan çanlara da bakarsın artık Hadi iş başına",
  "v": "yusuf",
  "text": "Çırak olduysan çanlara da bakarsın artık. Hadi, iş başına.",
  "dir": ""
 },
 {
  "key": "basamak|Bir kepçe Büyük Ayı aslında koca bir kepçeye benziyor",
  "v": "basamak",
  "text": "Bir kepçe! Büyük Ayı aslında koca bir kepçeye benziyor.",
  "dir": ""
 },
 {
  "key": "husnu|Kepçenin ucundaki iki yıldız Merak ile Dubhe bunlar kuzeyi gösterir Merak tan Dubhe ye bir ışın çek evlat",
  "v": "husnu",
  "text": "Kepçenin ucundaki iki yıldız, Merak ile Dubhe, bunlar kuzeyi gösterir. Merak’tan Dubhe’ye bir ışın çek evlat.",
  "dir": ""
 },
 {
  "key": "husnu|Şimdi Merak ile Dubhe arasını ölç Kutup Yıldızı Dubhe den aynı yönde bu uzaklığın yaklaşık beş katı ötededir",
  "v": "husnu",
  "text": "Şimdi Merak ile Dubhe arasını ölç. Kutup Yıldızı, Dubhe’den aynı yönde bu uzaklığın yaklaşık beş katı ötededir.",
  "dir": ""
 },
 {
  "key": "basamak|Merak ile Dubhe arası yaklaşık iki kare Beş katı hesap sende",
  "v": "basamak",
  "text": "Merak ile Dubhe arası yaklaşık iki kare. Beş katı… hesap sende!",
  "dir": ""
 },
 {
  "key": "basamak|İşte orada Kuzey Yıldızı hiç yerinden oynamaz Pusulan kaybolsa bile kuzeyi gökyüzünden bulursun",
  "v": "basamak",
  "text": "İşte orada! Kuzey Yıldızı hiç yerinden oynamaz. Pusulan kaybolsa bile kuzeyi gökyüzünden bulursun.",
  "dir": ""
 },
 {
  "key": "husnu|Aferin evlat Gökyüzü de bir haritadır yıldızlar da noktaları İster doğru çiz ister ışın istersen de doğru parçası",
  "v": "husnu",
  "text": "Aferin evlat. Gökyüzü de bir haritadır; yıldızlar da noktaları… İster doğru çiz, ister ışın, istersen de doğru parçası.",
  "dir": ""
 },
 {
  "key": "meryem|İki ışın bir noktada buluşuyor Kara yelkenli tam orada İşaretle fenerleri oraya çevirelim",
  "v": "meryem",
  "text": "İki ışın bir noktada buluşuyor. Kara yelkenli tam orada! İşaretle, fenerleri oraya çevirelim.",
  "dir": ""
 },
 {
  "key": "narr|İki fenerin ışığı aynı anda kara yelkenlinin üstünde buluştu Güvertede şapkalı bir adam gözlerini kapadı",
  "v": "narr",
  "text": "İki fenerin ışığı aynı anda kara yelkenlinin üstünde buluştu. Güvertede şapkalı bir adam gözlerini kapadı.",
  "dir": ""
 },
 {
  "key": "narrE|İki fenerin ışığı aynı anda kara yelkenlinin üstünde buluştu Güvertede şapkalı bir adam gözlerini kapadı",
  "v": "narrE",
  "text": "İki fenerin ışığı aynı anda kara yelkenlinin üstünde buluştu. Güvertede şapkalı bir adam gözlerini kapadı.",
  "dir": ""
 },
 {
  "key": "yusuf|Kaçıyor Ama bak kaçarken bir şey düşürdü Suyun üstünde bir kâğıt yüzüyor",
  "v": "yusuf",
  "text": "Kaçıyor! Ama bak, kaçarken bir şey düşürdü. Suyun üstünde bir kâğıt yüzüyor!",
  "dir": ""
 },
 {
  "key": "narr|Yusuf Kaptan sandalla gidip kâğıdı sudan çıkardı Harezmi nin defterinden koparılmış bir sayfaydı",
  "v": "narr",
  "text": "Yusuf Kaptan sandalla gidip kâğıdı sudan çıkardı. Harezmi’nin defterinden koparılmış bir sayfaydı.",
  "dir": ""
 },
 {
  "key": "narrE|Yusuf Kaptan sandalla gidip kâğıdı sudan çıkardı Harezmi nin defterinden koparılmış bir sayfaydı",
  "v": "narrE",
  "text": "Yusuf Kaptan sandalla gidip kâğıdı sudan çıkardı. Harezmi’nin defterinden koparılmış bir sayfaydı.",
  "dir": ""
 },
 {
  "key": "basamak|Hırsız haritadan son noktayı da kazımış Ama bu sayfada Harezmi nin el yazısıyla bir not var",
  "v": "basamak",
  "text": "Hırsız haritadan son noktayı da kazımış. Ama bu sayfada Harezmi’nin el yazısıyla bir not var!",
  "dir": ""
 },
 {
  "key": "basamak|Sesim nasıl yeterince güzel mi",
  "v": "basamak",
  "text": "Sesim nasıl, yeterince güzel mi?",
  "dir": ""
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
    "husnu":   ("Charon",    "Read as Hüsnü Dede, the old keeper of the Great Lighthouse, forty years on the job. Slow, deep, kind and a little mysterious, like a grandfather telling a sea story."),
    "rifat":   ("Alnilam",   "Read as Balıkçı Rıfat, a sun-burnt middle-aged Turkish fisherman mending his nets. Plain-spoken, slightly gossipy, lowering his voice when telling something strange."),
    "nesrin":  ("Despina",   "Read as Fırıncı Nesrin, a cheerful, chatty town baker woman. Quick, warm, a bit dramatic when telling what happened."),
    "saadet":  ("Gacrux",    "Read as Saadet teyze, a warm, chatty elderly Turkish landlady of a seaside guesthouse who adores puzzles. Motherly and cheerful."),
}
MODELS = ["gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts", "gemini-2.5-pro-preview-tts"]
OUT = "ses-ada1.json"
PRIORITY = ["narr", "narrE", "basamak", "meryem", "yusuf", "husnu", "rifat", "nesrin", "nazli", "riza", "leyla", "hasan", "ferit", "saadet", "kaptanE", "kaptanK"]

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
