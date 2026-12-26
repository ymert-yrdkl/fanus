# fanussoft tasarım dili

**Okuma:** yazılım ve teknoloji çözümleri firmasının tanıtım sitesi; kitle Türkiye'nin her yerinden küçük ve orta
işletme sahipleri ile üretim yapan firmalar. Dil sıcak, somut, abartısız. Sistem (25 Aralık 2026, sürüm 3): **gece,
dolu mavi ve beyaz, küçük yerlerde neon yeşil ışık**; keskin köşe, sert çizgi, sıkı ızgara. Sitede yuvarlak olan tek şey cam fanus; içinde
yayındaki gerçek işlerimiz durur.

## Neden bu sistem (Yusuf'un sözleri, 25 Aralık 2026)

| Söz                                                                | Karşılığı                                                                                      |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| "simit ne alaka"                                                   | Anlatılması gereken mecaz nesne yok; yalnız ad ve fanus                                        |
| "adımız zaten fanus, öyle bir şeyler düşünsek"                     | Cam fanus, içinde çalışan yazılım                                                              |
| "renkler kurumsal durmuyor", "renkler basit"                       | Pastel tonlar gitti: siyaha yakın gece, tek dolu mavi, beyaz                                   |
| "çok smooth geldi, daha ciddi mi olsa şekillerde renklerde"        | Yarıçap 0, hap düğme yok, gölge yok; 1 px çizgi ve blok zemin                                  |
| "canlı örneklerimizi getirsene, gerçek olmayan şeyler üreteceğine" | Uydurma mağaza, panel, kişi yok; bütün ekranlar yayındaki sitelerden                           |
| Önceki turlar: "Wikipedia gibi", "neden boşluk var"                | Salt çizgili satır listesi ve bölümler arasında boş bant yok; her blok dolu zemin ya da görsel |

## İşaret ve ışık

İşaret `[ · ]`: fanusun iki cam duvarı kare çerçeve kurar, ortadaki ışık eşkenar dörtgen (`Logo.tsx`, `icon.svg`). Düz metinde `[.]`. Yazım
**fanus**soft; "soft" düz mavi (`--color-logo` #4080ff). İşaretin ışığı neon yeşil (aşağıda "Neon ışık"). Ateş
(`ates.ts`): 2B tuvalde yukarı akan gürültü; kenarı mor, gövdesi mavi, tabanı beyaz-mavi, ışığı kaideye düşer. Yalnız
boş fanusta yanar (`AtesliFanus`: iletişim ve sayfa sonu çağrıları) ve yalnız ekrandayken çizilir; hareket azaltma
tercihinde tek kare durur, 404'te fanus ışıksızdır. Reddedilenler: turuncu alev, düz ikon gibi alev;
ana renk olarak yeşil, sarı, koyu petrol.

## Renk (yalnız token, `globals.css`)

| Zemin                 | Renk    | Yazı    | Nerede                                                                 |
| --------------------- | ------- | ------- | ---------------------------------------------------------------------- |
| `data-zemin="koyu"`   | #04070f | #f4f7ff | sayfa başları, sahneler, süreç, altbilgi, bazı satırlar                |
| `data-zemin="mavi"`   | #1f55e6 | #ffffff | hizmet ve fiyat tahtası, paket satırları, iş sayfasındaki teklif bandı |
| varsayılan (`"acik"`) | #ffffff | #070b16 | metin bölümleri                                                        |
| `data-zemin="gri"`    | #f1f3f8 | #070b16 | art arda gelen iki beyaz bölümü ayırmak için                           |

Bileşenler her zeminde aynı token adlarını kullanır (`zemin`, `kart`, `cizgi`, `yazi`, `soluk`, `silik`, `vurgu`,
`dugme`…); değerler zemine göre değişir. Sayfa başlarının ve sahnelerin arkası "ufuk": geceden maviye geçen dikey
ışık. Bütün yazı çiftleri WCAG AA'yı geçer (en az 4,5:1); görselin üstüne düşen yazılar da ölçüldü.

## Neon ışık (yayında, 26 Aralık 2026)

Yusuf, 26 Aralık 2026: "mavi, beyaz, siyah fazla düz kalıyor", "neonu serpiştir", "yayına alsana neonluyu". Tek dosya: `src/app/neon.css`; `layout.tsx`'teki import satırı silinince site mavi hâline döner.

Kural: fanusun ışığı neon yeşil (`--neon` #c6ff1a), "yanan" her şey de o renkte.

| Ne    | Nerede                                                                                                                                                                          |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Işık  | logonun ortası, tabelanın lambası, süreçte yürüyen ışık çizgisi, menüde bulunulan sayfanın imi: hepsi eşkenar dörtgen                                                           |
| Etkin | seçili hizmetin fiyatı ve oku, süreçte bulunulan adımın adı, açık sorunun artısı, işaretli kutunun imi                                                                          |
| Düğme | sayfanın asıl düğmesi; ekranda aynı anda yalnız biri yanar: sayfa sonundaki çağrı gelince üst menüdeki söner (bir anda; kaydırmaya bağlı yavaş geçişte yazı zemine karışıyordu) |
| Fiyat | gece ve mavi zeminde yazılı rakam (`fiyat` sınıfı) ve kutuların oku; "+KDV", "'dan", "Teklifle" beyaz                                                                           |
| Üzeri | fareyle gelinen, telefonda basılan: neon zemin, koyu yazı. Ekranı dolduran kutunun yalnız oku ya da adı yanar                                                                   |

- Dururken küçük kalır: sayfaların alanının binde 1 ile 5'i. İki bağımsız inceleme "neon yerinde, yayılmasın" dedi (26
  Aralık 2026); fazlalık fiyat olmayan yazılardaydı ("Teklifle", ekler), onlar beyaza döndü.
- Kutunun üst kenarında neon çizgi yok: seçili hizmet ve ilerleyen süreç adımı düz mavi (Yusuf, 26 Aralık 2026). Fanus
  seçen hücre (ilk ekranın şeridi, "Hizmetler" paneli) bakılınca da neon değil mavi dolar: orada yanan fanusun kendisi.
- Beyaz zeminde neon yazı yok (kontrast 1,2); orada yalnız koyu yazının ya da işaretin arkasında durur.
- Kontrast: gecede 17, mavide 5,1; neonun üstündeki koyu yazı 16,6. Neon turuncu mavide 1,9 çıktı, elendi.
- Sekme simgesi (`icon.svg`, `npm run simgeler`) ve paylaşım görseli de neon; mavi hâle dönülürse ikisi de geri alınır.

## Üst menü (26 Aralık 2026, Yusuf: "header çok standart duruyor")

Sahnenin altındaki şeridin ikizi (`UstMenu.tsx`, `UstMenuIcerik.tsx`, `ust-menu.css`): ekran on eşit parçaya bölünür,
alttaki beş hücrenin her birine tam iki parça düşer, çizgiler üstte ve altta aynı piksele oturur. Yazıların altında
havada duran düğme yok; "Teklif al" sağ köşede tam boy bir hücredir.

- Bulunulan sayfa düz mavi hücre, köşesinde logodaki ışık (yazıyı yerinden oynatmaz).
- Işık gezer: üzerine gelinen hücreye neon alttan dolar, sayfanın kısa bilgisi çıkar ("5 iş yayında", "₺9.999'dan +KDV"),
  o sırada "Teklif al" söner ve ilk ekrandaki fanusun tepesi yanar. Menüde aynı anda tek neon kutu vardır.
- Kısa bilgiler veriden gelir (`MENU_BILGILERI`), elle yazılmaz.
- "Hizmetler" ekranın enini kaplayan beş hücre açar: her hizmet kendi fanusuyla, kaidesinde içindeki işin adı. Bakılan
  büyür ve yanık kalır, altı şeridin seçili hücresi gibi düz mavi olur; ötekiler ve arkadaki sayfa kararır. Panel
  açıkken "Hizmetler" yazısı yanar; hücre mavi olsa bulunulan sayfayla karışırdı.
- Paneli fare biraz durunca açar (150 ms), çıkınca da biraz bekletip kapatır (300 ms): yoldan geçen fare açmaz, panele eğik
  inen fare kapatmaz (`data-fare`). Escape her durumda kapatır; sayfa kaydırılıp menü çekilince panel de kapanır.
- Paneldeki ve telefon menüsündeki fiyat, tıklanınca açılan hizmet sayfasındakiyle aynıdır: hizmetin en düşük fiyatı
  (`EnDusukFiyat`). İlk ekrandaki şerit ise fanusta duran işin paketini yazar.
- Telefonda aynı hücreler: logo, "Teklif al", "Menü" (üç çizgi değil, yazı). Açılan menü ekranı doldurur: beş hizmet
  fanusu, adı ve fiyatıyla beş satır (hepsi ilk bakışta görünür; yana kayan raf denendi, beşin ikisini gösteriyordu),
  öteki sayfalar ikişer hücre, iki numara (yanlarında WhatsApp), altta "Teklif al". 360 x 640'ta kaydırmadan sığar.
- 1280'den geniş ekranda logo üç parça, sağındaki yedi hücre (beş bağlantı, WhatsApp, "Teklif al") birer parçadır; 1440'tan
  dar ekranda WhatsApp yalnız simgedir. Numara üst menüde yazmaz (Yusuf: "orada numara durmasın").
- Yazılar alttaki şeridin hizmet adlarıyla aynı boydadır (1920'de 22 piksel), WhatsApp bir boy küçüktür. Logo hepsinden büyüktür (1,875 rem); işaretin kutusu 24 ya da 32 pikseldir ki duvarları tam piksele otursun.
- 2,5'ten geniş ekranda (en/boy) fanusun tepesi menünün arkasına girer: menü orada baştan gece zeminlidir.
- Panel görselleri ancak fare menüye girince iner (`-kare-480`, beşi yaklaşık 55 KB; keskin ekranda `-kare-750`).
- JavaScript kapalıyken panel yine açılır; telefonda beş bağlantı logonun altına ikinci satır olur.

## Yazı

Tek aile, **Pathway Extreme** (SIL OFL), kendi sunucumuzdan üç dosya (`scripts/yazitipi-uret.py`): başlıkta büyük boy
çizimi (120 punto, yarı kalın), metinde küçük boy çizimi (14 punto, 400 ve 600). Boylar `--text-bas-1..4` ve
`--text-on`; sınıflar `baslik-1..4`, `on-yazi`, `rakam`, `kdv`. Harf aralığı em ile, yazı boyunun verildiği öğede
yazılır. Gövde 17 px.

## Düzen

- Sayfa kenarı tek değer: `--kenar` (telefon 1,25 rem, tablet 2 rem). Genişlik `cqw` ile ölçülür (`main` bir kapsayıcı):
  `vw` Windows'taki kaydırma çubuğunu da sayıyor, yazılar 7,5 piksel kayıyordu.
- Yan yana hücreler (sahne ve süreç şeridi, fiyat tahtası, ızgaralar, işler duvarı, altbilgi): enleri eşit, **her hücrede
  yazının sol payı aynı** (`--hucre-pay`); ilk hücreye ayrı pay verilmez. Ayırıcı çizgi yer kaplamaz (`box-shadow`).
  1920 pikselden geniş ekranda şerit ortada toplanır (`--satir-yan`), satır çizgileri ekran boyunca uzanır. Denetim bunu
  2560 piksele kadar ölçer.
- Eşit kutu yetmez, **içindeki yazılar da aynı çizgiye oturur** (Yusuf: "mesafeler eşit değil"): fiyat
  tahtasında başlık, metin, fiyat ve not `subgrid` ile hizalanır; okun ortası başlığın büyük harflerinin ortasındadır;
  bölüm başlığının sağındaki yazı başlığın son satırıyla biter (`.bas`); konum yolu her sayfada aynı yerdedir.
- Satır sonu: "e-ticaret" gibi sözcükler tireden bölünmez (`Satir.tsx`), paragraf ve madde tek sözcükle bitmez
  (`text-wrap`).
- Sayfa açılırken hiçbir şey kaymaz: dik telefonda büyük başlığın satırları ucu ucuna sığmaz, kenarda pay kalır
  (`.sahne-satir`; denetim ölçer) ve yazı tipi gelene kadar görünen yedekler cihaza göre ölçülüdür (Arial, Android'de
  Roboto; `scripts/yazitipi-uret.py`).
- Kalıplar: tam genişlik sahne, blok zeminli satırlar (metin 5 pay, ekran 7 pay; yanlar sırayla değişir), 1 px çizgiyle
  ayrılan karolar, renkli rehber karoları. "Solda başlık, sağda telefon maketi" kalıbı ve üç eş kart yok.
- Fiyatı ya da tabloyu taşıyan ızgara sütunu `minmax(0, 1fr)`; dar telefonda taşmasın.
- Telefon ayrı tasarlanır: işler ve sahneler yana kayar, uzun ekran görüntülerinin telefondaki hâli gösterilir.
- Sınıf adında tek başına "ad" parçası olmaz (`is-ad` gibi): reklam engelleyiciler gizliyor.
- Müşteri ekranları her sayfada aynı kurala uyar: düz gece zeminde (`--vitrin`) durur, etrafı boştur, birbirine
  değmez. Ana sayfada (`duvar-ana`) üstte iki bilgisayar, altta üç telefon ekranı var. Ekranlar dip dibe ve tam boy
  durduğunda bölüm karışık görünüyordu (Yusuf).
- Aynı fanus üst üste aynı kadrajda durmaz: hizmetler sayfasında uzak ve yakın plan sırayla, sayfa sonunda ateşe yakın
  plan.

## Fanus sahneleri

Sitede 3B çalışmaz. Sahneler bu bilgisayarda ışın izlemeyle çizilir (`npm run sahneler`, `scripts/cam/`), sonra boylara
bölünür (`npm run gorseller sahne`): geniş (3000 x 1120), telefonda dik, ana sayfanın dar düzeninde ve menüde kare
(`SahneGorseli.tsx` › `KESIMLER`). Camın içindeki ekranlar
yayındaki sitelerin görüntüleridir (`kaynak/sahne/ekranlar/`). Ufukta duvarla zemin arasında çizgi olmaz: başlıkların
içinden geçiyordu, zeminin pürüzü ufka doğru sıfırlanınca kayboldu (`sahne.html`). Gerçek ekranlar 1,2 parlaklıkta
çizilir (`ciz.mjs` › `ISIK`): 1'de yanındaki beyaz başlıktan sönük kalıyorlardı, 1,3'te sitelerin krem zemini griye
dönüyordu. Yeni çizimden sonra ekranın rengi gerçek siteyle yan yana kontrol edilir. Dar düzende (telefon, dik ve
yatay tablet) ilk ekrandaki fanus kubbesinden kaidesine tam görünür. İşlerin uzun ekranları `npm run referanslar` (bilgisayar hâli 2160 piksel eninde, büyük ekranda
da keskin), iş sayfalarındaki yakın çekimler `npm run yakinlar`.

## Hareket

Tek kütüphane Lenis: fareyle kaydırma ve sayfa içi bağlantılar süzülür (`YumusakKaydirma.tsx`, lerp 0.085; Yusuf, 26
Aralık 2026). Telefonda ve hareket azaltmada yok; fare kıpırdayınca iner. GSAP ve three.js yok. Gerisi CSS:

Fanusun çevresinde tek bir kamera var; bütün hareket ona bağlı, solma ve süs yok:

- İlk ekran (`--ana`): kaydırınca yazı akar, fanus yerinde kalır, hizmet şeridi üstüne kapanır.
- Süreç (`--surec`): sahne sabit durur, boş fanusa plan, sonra gerçek site gelir; kamera ona yaklaşır (1,34).
- Sayfa sonu (`--cagri`): sayfa perde gibi kalkar, altından kaide, başlık ve en son ateş çıkar.
- Klavyeyle gelinen bağlantı perdenin ya da şeridin arkasında kalmaz: odak sahnenin içindeyken animasyon durur
  (`:has(:focus-visible)`, denetim ölçer).
- Yerinde duran fanus iki türlü yazılır: tarayıcının kendi kaydırmasında yalnız `translate` (`fanus-durur`), Lenis
  sürerken `clip-path` ile (`fanus-kalir`). Tersi kare kare titriyor.
- Yatay tablet gibi kareye yakın ekranda (en/boy 3/2'den az) kamera az yaklaşır, başlığa yer kalır.
- İş ekranları: kutu ekrandan geçerken uzun görüntü içeride kayar (`--is`).
- İlk ekranda üzerine gelinen hizmetin sahnesi fanusa gelir. Sayfa geçişi: `<ViewTransition>`, üst menü yerinde kalır.
- Zaman çizelgesine `0px` yazılır (`view-timeline: --cagri block 0px`): yoksa `html`'deki `scroll-padding` onu kısaltıyor.
- Hepsi `@supports (animation-timeline: view())` ve `prefers-reduced-motion: no-preference` içinde; desteklemeyen
  tarayıcıda ve hareket azaltma tercihinde içerik alt alta, eksiksiz durur.
- `overflow: hidden` zaman çizelgesini dondurur, Tab ile gezerken de kutu kendi içinde kayar; yanına `overflow: clip`
  yazılır (denetim ölçer).
- Fareyle gelince değişen kutu `@media (hover: hover)` içinde yazılır: telefonda dokunulan kutu yanık kalıyordu.

## Yasaklar

Uzun çizgi (—), 01-02-03 numaraları, büyük harfli mono etiketler, uydurma ekran ya da sayı, "devrim yaratın / sorunsuz
/ yeni nesil" gibi dolgu sözcükler, emoji ikon, özel imleç, imleci izleyen pencere, kayan yazı şeridi, mor gradyan, cam
efektli kart, hap menü, altbilgide dev marka adı, sıfırdan sayan fiyat.
