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
**fanus**soft; "soft" düz mavi (`--color-logo` #4080ff; mavi başlayan sayfanın saydam menüsünde soluk). İşaretin ışığı neon yeşil (aşağıda "Neon ışık"). Ateş (`ates.ts`): 2B
tuvalde yukarı akan gürültü; kenarı mor, gövdesi mavi, tabanı beyaz-mavi. Yalnız boş fanusta yanar (`AtesliFanus`:
iletişim, sayfa sonu çağrıları, 404) ve yalnız ekrandayken çizilir. Reddedilenler: turuncu alev, düz ikon gibi alev;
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

| Ne    | Nerede                                                                                                             |
| ----- | ------------------------------------------------------------------------------------------------------------------ |
| Işık  | logonun ortası, tabelanın lambası, süreçte yürüyen ışık çizgisi                                                    |
| Etkin | menüde bulunulan sayfa, seçili hizmet, açık soru, işaretli kutu, asıl düğme (üst menü, telefon menüsü, sayfa sonu) |
| Fiyat | gece ve mavi zemindeki rakamlar; en yakın `data-zemin` karar verir (`--fiyat`)                                     |
| Üzeri | fareyle gelinen kutu, düğme, bağlantı: neon zemin, koyu yazı. Rehber karosu büyük olduğu için yalnız oku yanar     |

- Dururken küçük kalır: sayfaların alanının binde 1 ile 5'i. Fiyatlar sayfasındaki dev yenileme rakamı bu yüzden beyaz.
- Kutunun üst kenarında neon çizgi yok: seçili hizmet ve ilerleyen süreç adımı düz mavi (Yusuf, 26 Aralık 2026).
- Beyaz zeminde neon yazı yok (kontrast 1,2); orada yalnız koyu yazının ya da işaretin arkasında durur.
- Kontrast: gecede 17, mavide 5,1; neonun üstündeki koyu yazı 16,6. Neon turuncu mavide 1,9 çıktı, elendi.
- Sekme simgesi (`icon.svg`, `npm run simgeler`) ve paylaşım görseli de neon; mavi hâle dönülürse ikisi de geri alınır.

## Yazı

Tek aile, **Pathway Extreme** (SIL OFL), kendi sunucumuzdan üç dosya (`scripts/yazitipi-uret.py`): başlıkta büyük boy
çizimi (120 punto, yarı kalın), metinde küçük boy çizimi (14 punto, 400 ve 600). Boylar `--text-bas-1..4` ve
`--text-on`; sınıflar `baslik-1..4`, `on-yazi`, `rakam`, `kdv`. Harf aralığı em ile, yazı boyunun verildiği öğede
yazılır. Gövde 17 px.

## Düzen

- Sayfa kenarı tek değer: `max(2.5rem, calc(50vw - 55rem))` (telefon 1,25 rem, tablet 2 rem). Tam genişlikteki
  ızgaraların ilk ve son sütunu da bu payı kullanır, böylece yazılar üst üste hizalanır.
- Kalıplar: tam genişlik sahne, blok zeminli satırlar (metin 5 pay, ekran 7 pay; yanlar sırayla değişir), 1 px çizgiyle
  ayrılan karolar, renkli rehber karoları. "Solda başlık, sağda telefon maketi" kalıbı ve üç eş kart yok.
- Fiyatı ya da tabloyu taşıyan ızgara sütunu `minmax(0, 1fr)`; dar telefonda taşmasın.
- Telefon ayrı tasarlanır: işler ve sahneler yana kayar, uzun ekran görüntülerinin telefondaki hâli gösterilir.
- Sınıf adında tek başına "ad" parçası olmaz (`is-ad` gibi): reklam engelleyiciler gizliyor.

- Ana sayfadaki işler (`duvar-ana`): üstte iki bilgisayar, altta üç telefon ekranı; hepsi aynı düz zeminde, kenarları
  boşluklu. Ekranlar dip dibe ve tam boy durduğunda bölüm karışık görünüyordu (Yusuf).

## Fanus sahneleri

Sitede 3B çalışmaz. Sahneler bu bilgisayarda ışın izlemeyle çizilir (`npm run sahneler`, `scripts/cam/`), sonra boylara
bölünür (`npm run gorseller sahne`): geniş (3000 x 1120), telefonda dik, karoda kare. Camın içindeki ekranlar
yayındaki sitelerin görüntüleridir (`kaynak/sahne/ekranlar/`). İşlerin uzun ekranları `npm run referanslar`, iş
sayfalarındaki yakın çekimler `npm run yakinlar`.

## Hareket

Tek kütüphane Lenis: fareyle kaydırma ve sayfa içi bağlantılar süzülür (`YumusakKaydirma.tsx`, lerp 0.085; Yusuf, 26
Aralık 2026). Telefonda ve hareket azaltmada yok; fare kıpırdayınca iner. GSAP ve three.js yok. Gerisi CSS:

- Süreç (ana sayfa): sahne sabit durur, kaydırdıkça boş fanusa plan, sonra gerçek site gelir (`view-timeline: --surec`).
- İş ekranları: kutu ekrandan geçerken uzun görüntü içeride kayar (`--is`).
- İlk ekran: üzerine gelinen hizmetin sahnesi fanusa gelir. Sayfa geçişi: `<ViewTransition>`.
- Hepsi `@supports (animation-timeline: view())` ve `prefers-reduced-motion: no-preference` içinde; desteklemeyen
  tarayıcıda ve hareket azaltma tercihinde içerik alt alta, eksiksiz durur.
- `overflow: hidden` zaman çizelgesini dondurur; yanına `overflow: clip` yazılır.

## Yasaklar

Uzun çizgi (—), 01-02-03 numaraları, büyük harfli mono etiketler, uydurma ekran ya da sayı, "devrim yaratın / sorunsuz
/ yeni nesil" gibi dolgu sözcükler, emoji ikon, özel imleç, imleci izleyen pencere, kayan yazı şeridi, mor gradyan, cam
efektli kart, hap menü, altbilgide dev marka adı, sıfırdan sayan fiyat.
