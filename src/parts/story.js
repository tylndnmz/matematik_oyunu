/* =================== the game's opening story (v2: storyboard) =================== */
const STORY = [
  { sc:1, lines:[{ v:"narr", t:"Burası, ailemle her yaz geldiğimiz büyükbabamın evi… Ve tavan arasına çıkmak yasak. Peki ben ne yaptım? Bulduğum ilk fırsatta çıktım." },
    { v:"narr", t:"Her yer toz ve örümcek ağıydı. Köşede eski bir sandık duruyordu. Yanına yaklaşınca, bir direğin tepesinde porselen bir papağan gördüm." },
    { v:"algo", t:"Hapşuu! Porselen miii? Ben hakiki pirincim! Adım Algo. Yüz yıldır kimse tozumu almadı, ayıp değil mi?" }] },
  { sc:2, lines:[{ v:"narr", t:"Hemen sandığı açtım. İçinde deri kaplı bir defter vardı. İlk sayfasında kocaman harflerle “Harezmi” yazıyordu. Nasıl yani? Bu defter Harezmi’ye mi aitti yoksa?" },
    { v:"narr", t:"Sayfayı çevirdim. İlk cümle şuydu: “Bu defteri, insanların her gün ihtiyaç duyduğu hesaplar için yazdım.”" },
    { v:"narr", t:"Öbür sayfada haritaya benzeyen birkaç çizim vardı. Sayfayı inceleyince bunun üst üste katlanmış bir harita olduğunu fark ettim." },
    { v:"narr", t:"Kırmızı bir çizgi adaları birer birer birbirine bağlıyordu. En sondaki adanın üstünde ise bir sandık resmi vardı. Yoksa… yoksa bu bir…" },
    { v:"algo", t:"Hazine haritası! Bunu ben zaten biliyordum, söylemedim sadece." },
    { v:"narr", t:"Bu işin peşine düşmeliydim. Ama nasıl?" }] },
  { sc:3, lines:[{ v:"narr", t:"Bir hafta sonra elimde defter, başımın üstünde Algo, eski iskelede adalara giden posta teknesini bekliyordum. Haritaya göre önce Haritacılar Adası’na gitmem gerekiyordu." },
    { v:"narr", t:"Yalnız planda küçük bir sorun vardı: Gemim yoktu." },
    { v:"algo", t:"Evet, gerçekten çok küçük bir sorun!" }] }
];
const STORY_CUT = 9;   /* first line of the pier scene */
