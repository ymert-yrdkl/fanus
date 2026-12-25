import type { RehberYazisi } from "./turler";

// Kaynaklar (hepsi 25 Aralık 2026'da açılıp okundu):
// - Fiyat Etiketi Yönetmeliği, güncel metin (son değişiklik 30.01.2026):
//   mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.19819.pdf
//   m.4 satış fiyatı vergiler dahildir; m.5/2 ve 5/7 Türkçe yazım, fiyatın uygulanmaya başlandığı tarih; m.8/1 her
//   giriş kapısı ve masalar; m.8/2 masada karekod, isteyene liste; m.8/3 sunulan bütün ürünler; m.8/4 aykırılık sayısı
//   eksik ya da hatalı ürün sayısına göre; m.8/5 Bakanlık sistemine veri; m.8/6 servis, masa, kuver ve İş Kanunu m.51
//   kaydı; m.9/4 TL; m.10/2 porsiyon
// - Değişiklikler (yayım günü yürürlüğe girdi): Resmî Gazete 11.10.2025, sayı 33044 ve 30.01.2026, sayı 33153
//   resmigazete.gov.tr/eskiler/2025/10/20251011-6.htm ve resmigazete.gov.tr/eskiler/2026/01/20260130-2.htm
// - Karekodla gösterilse de basılı liste bulundurulur: Ticaret Bakanlığı, 28.07.2026 ve 22.06.2026
//   ticaret.gov.tr/haberler/tuketici-haklarini-bilmek-guvenli-ve-adil-ticaretin-en-onemli-guvencesidir
//   tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/fiyat-etiketleri-hakkinda-bilgilendirme
// - Döner, iskender ve hamburgerde gramaj: Ticaret Bakanlığı, 20.11.2024; Kasım 2026'da hâlâ denetleniyordu
//   ticaret.gov.tr/haberler/ticaret-bakanligi-yiyecek-ve-icecek-sektorunde-doner-iskender-ve-hamburger-urunlerinde-
//   menude-gramaj-bilgisi-verme-zorunlulugu-getirdi-gramaj-bilgisi-vermeyenlere-denetim-baslatti
// - Ek ücret ibaresi, istenmeden getirilen aperatif, bahşiş: Ticaret Bakanlığı, 30.01.2026
//   ticaret.gov.tr/haberler/ticaret-bakanligi-tarafindan-fiyat-etiketi-yonetmeliginde-degisiklik-yapildi
// - Hesaptan yüzde dağıtan işletmeler: İş Kanunu m.51, mevzuat.gov.tr/MevzuatMetin/1.5.4857.pdf
// - İçerik, kalori, alerjen, alkol, domuz: Gıda Etiketleme Kılavuzu, revizyon 002, 10.03.2026
//   kms.kaysis.gov.tr/Home/Goster/204259
//   m.18.7 tereyağında bileşenin kendisini vurgulamak yeter; m.19.7 paketli gıda bölümü; m.20.2 14 alerjen ve yemek x
//   alerjen çizelgesi; m.22.24 ürün adı; m.41 karekod notu, vurgulama, porsiyon kalorisi örneği; m.43.5 uzaktan satış;
//   m.47 süreler, yalnız m.41 için (aynısı Tarım ve Orman Bakanlığının 17.06.2026 yazısında:
//   tesk.org.tr/resimler/2026095.pdf)
// - Alerjen, alkol ve domuzda 1.1.2020: tarimorman.gov.tr/Konu/2023/Toplu_Tuketim_Yerlerinde_Alerjen_Bildirimi ; Gıda
//   Etiketleme Yönetmeliği m.15/5 (simge de olur), m.17/3 (uzaktan satış), geçici m.1 (uyum 31.12.2019), Ek-2 satır 6
//   ve 7: mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.23282.pdf ; ilk metin ve eki Resmî Gazete 26.01.2017, sayı 29960
//   mükerrer: resmigazete.gov.tr/eskiler/2017/01/20170126M1-6.htm
// - TÜRKOMP koşulları (ticari kullanım ücretli): turkomp.tarimorman.gov.tr/about
// - Self servis ve alışveriş merkezindeki ortak yemek alanı: Ticaret Bakanlığı uygulama genelgesi, 05.01.2024 duyurusu;
//   yalnız il müdürlüklerinin sitesinde bulundu, adresinde şehir adı geçtiği için aşağıdaki listede yok:
//   usak.ticaret.gov.tr/haberler/yiyecek-ve-icecek-sektorunde-uygulanan-tarife-ve-fiyat-listeleri-uygulama-usul-ve-
//   esaslarina-iliskin-genelgeyi-gormek-icin-tiklayiniz
// - Süre uzatması ve fiyat verisi sistemi: 26 Aralık 2026'da yeniden bakıldı. Kılavuzun sistemdeki sürümü hâlâ 002;
//   Resmî Gazete'nin 1-26 Aralık fihristlerinde ve iki Bakanlığın duyurularında erteleme ya da sistem ilanı yok.
//   Yayından önce ikisine yeniden bakılmalı.
// Emre Pide menüsü: menu.emrepide.com.tr, 25 Aralık 2026'da bakıldı (1 ve 1,5 porsiyon fiyatı ayrı).
const yazi: RehberYazisi = {
  adres: "qr-menu-zorunlu-mu",
  baslik: "QR menü zorunlu mu? Menüde neler yazmalı?",
  seoBasligi: "QR Menü Zorunlu mu? Fiyat, İçerik ve Kalori",
  aciklama:
    "QR menü zorunlu değil; fiyat listesi, alerjen, içerik ve kalori bilgisi zorunlu. İşletme türüne göre son günler, asılacak not ve menü kontrol listesi.",
  ozet: "Restoran ve kafe menüsünün yasal tarafı: hangi bilgi ne zaman zorunlu, karekod nerede yeter, müşteri isteyince ne vermeniz gerekir.",
  kisaCevap:
    "Hayır, QR menü zorunlu değil. Menüde fiyat ve alerjen bilgisi zorunlu; içerik ve kalori bilgisinin son günü işletme türüne göre değişiyor. Bunları karekodla, yani QR kodla da gösterebilirsiniz, ama basılı fiyat listesini kaldıramazsınız.",
  tarih: "2026-12-25",
  okumaDakika: 6,
  ilgiliHizmet: "qr-menu",
  ilgiliIs: "emrepide",
  bolumler: [
    {
      baslik: "Karekod nerede yeter, nerede yetmez?",
      paragraflar: [
        "Menünüzü iki ayrı kural bağlıyor. Fiyatı Ticaret Bakanlığının Fiyat Etiketi Yönetmeliği, yemeğin içinde ne olduğunu Tarım ve Orman Bakanlığının gıda etiketleme yönetmeliği ile kılavuzu düzenliyor. Aşağıda “yönetmelik” derken fiyat yönetmeliğini, “kılavuz” derken Gıda Etiketleme Kılavuzu'nu kastediyoruz.",
        "“QR menü zorunlu oldu” da yanlış, “karekod yasaklandı” da. Yönetmelik 11 Ekim 2025'ten beri masadaki fiyat listesinin karekodla da gösterilmesine izin veriyor; kapıdaki liste için böyle bir izin yazmıyor. Ticaret Bakanlığının 28 Temmuz 2026 tarihli açıklamasına göre menü yalnız karekodla sunulamaz, basılı liste de bulunmalı. Karekodlu menünün nasıl kurulduğunu [QR menü nedir, nasıl çalışır yazısında](/rehber/qr-menu-nedir-nasil-calisir) anlattık.",
        "Aşağıdaki tabloda net olmayan tek satır alerjen. Kılavuzun 20. maddesi karekodu afişe ve yazı tahtasına ek yol sayıyor, 41. maddesi bütün araçları yan yana sıralıyor. En güvenlisi bu bilgiyi basılı da bulundurmak.",
      ],
      tablo: {
        ad: "Menüdeki zorunlu bilgilerde karekodun tek başına yetip yetmediği",
        basliklar: ["Zorunlu bilgi", "Karekod tek başına yeter mi?", "Yanında ne gerekir?"],
        satirlar: [
          ["Masadaki fiyat listesi", "Hayır", "İsteyene verilecek basılı liste"],
          ["Kapıdaki fiyat listesi", "Hayır", "Kapının önünde okunan liste"],
          ["Alerjen, alkol ve domuz bilgisi", "Kılavuzda net değil", "Afiş ya da basılı menü"],
          ["İçerik ve kalori bilgisi", "Evet", "Görünen bir not; cihazı olmayana bilgi"],
        ],
      },
    },
    {
      baslik: "İçerik ve kalori için son gün ne zaman?",
      paragraflar: [
        "Zincire bağlı olmayan tek bir işletmeniz varsa içerik bilgisi için son gün 31 Aralık 2026, kalori için 31 Aralık 2027. İçerik, yemeğe giren malzemelerin listesi; kalori, bir porsiyonun toplam enerji değeri. Ulusal zincirlerde ve aynı ilde üç ya da daha çok şubesi olanlarda kalori için son gün daha erken; satırınızı aşağıdaki tablodan bulun.",
        "Alerjen, alkol ve domuz kaynaklı bileşen bilgisi bu takvimin dışında; 1 Ocak 2020'den beri zorunlu. Yükümlülük restoran ve kafeyle sınırlı değil: kantin, okul ve hastane yemekhanesi, yemek arabası ve tezgâh da içerik, kalori ve alerjen bilgisini vermek zorunda.",
        "Kılavuz, kaç şubenin “ulusal çapta zincir” sayılacağını yazmıyor. Birden çok ilde şubeniz varsa ya da bir zincirin bayisiyseniz hangi satıra girdiğinizi il tarım ve orman müdürlüğünüze sorun. Tarihler kılavuzun 10 Mart 2026 tarihli sürümünden; 25 Aralık 2026'da bunları erteleyen bir karar bulamadık.",
      ],
      tablo: {
        ad: "İşletme türüne göre içerik ve kalori bilgisi için son gün",
        basliklar: ["İşletme", "İçerik", "Kalori"],
        satirlar: [
          ["Ulusal çapta zincir", "1 Temmuz 2026", "1 Temmuz 2026"],
          ["Tek ilde üç ya da daha çok şube", "31 Aralık 2026", "31 Aralık 2026"],
          ["Diğer bütün işletmeler", "31 Aralık 2026", "31 Aralık 2027"],
        ],
      },
    },
    {
      baslik: "Fiyat listesinde ne yazar, ne yazamaz?",
      paragraflar: [
        "Fiyat listesinin iki yeri var: giriş kapısının önü ve masalar. Birden çok girişiniz varsa her kapıya ayrı liste konur; müşteri fiyatı içeri girmeden görebilmeli. Listede eksik ya da yanlış yazılan her ürün aykırılık sayısını artırıyor.",
        "30 Ocak 2026'dan beri servis, masa, kuver ya da başka bir ad altında ek ücret istenemez; böyle bir ücreti listeye yazmak da yasak. Sipariş öncesinde, müşteri istemeden masaya koyduğunuz aperatifin bedeli de istenemez. Bahşiş müşterinin isteğine bağlıdır. Yönetmelik, çalışanlarına hesaptan yüzde dağıtan işletmeler için İş Kanunu'nun 51. maddesini ayrı tutuyor; böyle çalışıyorsanız danışmanınıza sorun.",
        "Listede şunlar bulunur:",
      ],
      maddeler: [
        "Sunduğunuz bütün ürünler, günün yemeği dahil",
        "Vergiler dahil fiyat, “TL” ya da “₺” ile",
        "Porsiyon ya da boy farkı varsa her birinin fiyatı; [Emre Pide'nin QR menüsünde](/isler/emre-pide) 1 ve 1,5 porsiyon ayrı ayrı yazar",
        "Döner, iskender ve hamburgerin gramajı; Ticaret Bakanlığı bunu Kasım 2024'ten beri istiyor",
        "Fiyatın uygulanmaya başladığı gün; örneğin “Fiyatlar 5 Ocak 2027'den itibaren geçerlidir”",
        "Türkçe metin; yabancı dil yanına eklenir, yerine geçmez",
      ],
    },
    {
      baslik: "Alerjen, içerik ve kalori nasıl yazılır?",
      paragraflar: [
        "Kılavuz 14 alerjen sayıyor: buğday gibi gluten içeren tahıllar, süt, yumurta, balık, karides gibi kabuklular, midye gibi yumuşakçalar, yer fıstığı, ceviz ve fındık gibi sert kabuklu meyveler, soya, susam, hardal, kereviz, acı bakla ve sülfit koruyucular. “Tüm ürünler tüm alerjenleri içerebilir” gibi bir cümle paketli üründe bildirim sayılmıyor; menüde de hangi yemekte hangisi varsa tek tek yazın.",
        "Alerjeni yemeğin adıyla birlikte, içeriğin kalanından kalın yazı ya da renkli zeminle ayırarak yazın; sözcük yerine simge de olur. Menünüz uzunsa kılavuzdaki çizelgeyi örnek alın: satırlarda yemekler, sütunlarda 14 alerjen. Yemekte alkol ya da domuz kaynaklı bileşen varsa o da aynı belirginlikte yazılır: “Alkol içerir”, “Domuzdan elde edilen jelatin içerir” gibi. Sosa konan şarap ve hazır tatlıdaki jelatin kolay atlanır; dışarıdan aldığınız ürünlerin etiketine bakın.",
        "Ürünün adı içindekini doğru söylemeli. Yer fıstığıyla yapılan baklavaya “fıstıklı” değil “yer fıstıklı” yazılır; eritme peyniri kullandığınız ürünü “kaşarlı” diye sunamazsınız.",
        "Kalori için laboratuvar gerekmiyor; kılavuz, malzemelerin ortalama değerleriyle hesap yapmanızı ve bir porsiyonun toplamını yazmanızı istiyor. 100 gramdaki kalori paketli ürünlerin çoğunda etikette yazar. Kılavuzdaki örnek Tarım ve Orman Bakanlığının besin değerleri veri tabanı TÜRKOMP'u kullanıyor: bakmak ücretsiz, ama koşullarında ticari kullanımın ücretli olduğu yazıyor. Menünüz için ücret gerekip gerekmediğini sitede yazan enstitüye sorun. Hesap şöyle:",
      ],
      maddeler: [
        "Bir porsiyona giren her malzemeyi gramla yazın; yağı ve sosu atlamayın.",
        "Her malzemenin gramını, 100 gramındaki kaloriyle çarpıp 100'e bölün. 100 gramı 136 kcal olan dana etinin 120 gramı 163 kcal eder.",
        "Sonuçları toplayıp yemeğin yanına tek sayı yazın. Kılavuzdaki örnek, menüde şöyle durabilir: “Et yemeği, 1 porsiyon, 312 kcal. İçerik: et, soğan, domates, sivri biber, tereyağı, sarımsak, pul biber, karabiber, kekik, tuz.” Buradaki alerjen tereyağı; onu kalın yazın.",
      ],
    },
    {
      baslik: "Karekod kullanıyorsanız hangi notu asmalısınız?",
      paragraflar: [
        "İçerik ve kaloriyi karekodla veriyorsanız müşterinin kolayca göreceği bir yere iki şeyi yazmanız zorunlu: bilginin karekodla açıldığı ve karekod okutacak cihazı olmayana istediğinde verileceği. Masadaki kodun altına koyabileceğiniz bir örnek:",
        "“Ürünlerimizin içerik ve kalori bilgisine bu karekodla ulaşabilirsiniz. Karekod okutacak cihazınız yoksa isteyin, bilgiyi size sunalım. Basılı fiyat listemizi de isteyebilirsiniz.”",
        "Son cümleyi biz ekledik; fiyat listesi için böyle bir not zorunlu değil, ama basılı listeyi isteyene vermek zorunlu. Basılı içerik ve fiyat listesini kasada hazır tutun, karekodlu menüyle aynı gün yenileyin.",
        "QR menü yaptırıyorsanız içerik, alerjen ve kalori için ayrı alan olup olmadığını sorun, cevabı teklife yazdırın. Bizim [QR menü hizmetimizin kapsamı ve fiyatı](/hizmetler/qr-menu) kendi sayfasında yazılı; aynı soruyu bize de sorun.",
      ],
    },
    {
      baslik: "Menü kontrol listesi",
      paragraflar: [
        "Kapıdan girin, masaya oturun, adisyonu isteyin. “Hayır” dediğiniz her soru düzeltilecek bir iştir:",
      ],
      maddeler: [
        "Her giriş kapısının önünde, içeri girmeden okunan bir fiyat listesi var mı?",
        "Adisyondaki her ürün, porsiyonu ve fiyatıyla listede yazıyor mu?",
        "Basılı listedeki fiyatlar karekodla açılan menüyle aynı mı?",
        "Fiyatın uygulanmaya başladığı gün yazıyor mu?",
        "Döner, iskender ve hamburgerin gramajı yazıyor mu?",
        "Servis, masa ve kuver ücreti satırları silindi mi?",
        "Alerjen, alkol ve domuz kaynaklı bileşen yemeğin yanında ayırt ediliyor mu?",
        "Ürünün adı içindekiyle uyuşuyor mu?",
        "Tablodaki son gününüz geldiyse içerik ve porsiyon kalorisi yazıyor mu?",
        "Karekodun yanında not, kasada basılı içerik ve fiyat listesi duruyor mu?",
      ],
    },
    {
      baslik: "Kural değişirse nereden öğrenirsiniz?",
      paragraflar: [
        "Kılavuzun bağlantısı aşağıda, kaynaklarda; her sayfasının altında revizyon numarası ve tarihi yazar. Buradaki takvim 002 numaralı revizyondan. Daha büyük bir numara görürseniz son günleri yeniden okuyun. Fiyat listesi ve ek ücret kurallarındaki değişiklikler Resmî Gazete'de yayımlanır.",
        "Fiyat, karekod ve ek ücreti il ticaret müdürlüğünüze; alerjen, içerik ve kaloriyi il tarım ve orman müdürlüğünüze sorun, cevabı yazılı isteyin.",
      ],
    },
  ],
  sss: [
    {
      soru: "Basılı menümü yeniden bastırmam gerekir mi?",
      cevap:
        "İçerik ve kalori için şart değil: kılavuz bu bilgiyi broşürle, yazı tahtasıyla, dijital ekranla ya da karekodla vermenize de izin veriyor. Alerjen için ayrı bir afiş de olur. Menüde servis, masa ya da kuver ücreti yazıyorsa o menüyü kullanmayın.",
    },
    {
      soru: "Self servis çalışıyorum, masaya fiyat listesi koymam gerekir mi?",
      cevap:
        "Ticaret Bakanlığının Ocak 2024'te duyurulan genelgesine göre liste sipariş ve ödeme noktasında açıkça okunuyorsa masada gerekmez, kapıda yine durur. Alışveriş merkezinde ortak yemek alanını kullanan işletmeden kapı listesi istenmez. Yönetmeliğin bu maddesi Ekim 2025'te yeniden yazıldı; genelgenin hâlâ geçerli olup olmadığını il ticaret müdürlüğünüze sorun.",
    },
    {
      soru: "Paket sipariş alıyorum, bu bilgiler orada da gerekir mi?",
      cevap:
        "Evet. Kılavuz, uzaktan satılan yemeğin içerik ve kalori bilgisinin satın alma aşamasında verilmesini istiyor; alerjen, alkol ve domuz bilgisi de sipariş tamamlanmadan görünmeli. Kılavuzdaki takvim paket siparişi ayrıca anmıyor; son günü il tarım ve orman müdürlüğünüze sorun.",
    },
    {
      soru: "Fiyat listemi Ticaret Bakanlığının sistemine yüklemem gerekir mi?",
      cevap:
        "Yönetmelik bunu yalnız Bakanlığın belirleyeceği ölçütlere giren işletmelerden istiyor; kurallar Bakanlığın sitesinde ilan edilince üç aylık süre başlıyor. 25 Aralık 2026'da böyle bir ilan bulamadık.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      {
        ad: "Fiyat Etiketi Yönetmeliği, güncel metin",
        adres: "https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.19819.pdf",
      },
      {
        ad: "Resmî Gazete, 11 Ekim 2025, sayı 33044: kapı ve masa listesi, karekod",
        adres: "https://www.resmigazete.gov.tr/eskiler/2025/10/20251011-6.htm",
      },
      {
        ad: "Resmî Gazete, 30 Ocak 2026, sayı 33153: servis, masa ve kuver ücreti",
        adres: "https://www.resmigazete.gov.tr/eskiler/2026/01/20260130-2.htm",
      },
      {
        ad: "Ticaret Bakanlığı, 30 Ocak 2026: ek ücret değişikliğinin açıklaması",
        adres:
          "https://ticaret.gov.tr/haberler/ticaret-bakanligi-tarafindan-fiyat-etiketi-yonetmeliginde-degisiklik-yapildi",
      },
      {
        ad: "Ticaret Bakanlığı, 28 Temmuz 2026: menü yalnız karekodla sunulamaz",
        adres:
          "https://ticaret.gov.tr/haberler/tuketici-haklarini-bilmek-guvenli-ve-adil-ticaretin-en-onemli-guvencesidir",
      },
      {
        ad: "Ticaret Bakanlığı, 20 Kasım 2024: döner, iskender ve hamburgerde gramaj",
        adres:
          "https://ticaret.gov.tr/haberler/ticaret-bakanligi-yiyecek-ve-icecek-sektorunde-doner-iskender-ve-hamburger-urunlerinde-menude-gramaj-bilgisi-verme-zorunlulugu-getirdi-gramaj-bilgisi-vermeyenlere-denetim-baslatti",
      },
      {
        ad: "Ticaret Bakanlığı, fiyat etiketleri hakkında sorular ve cevaplar",
        adres:
          "https://tuketici.ticaret.gov.tr/yayinlar/tuketici-bilgi-rehberi/fiyat-etiketleri-hakkinda-bilgilendirme",
      },
      {
        ad: "Tarım ve Orman Bakanlığı, Gıda Etiketleme Kılavuzu, revizyon 002, 10 Mart 2026",
        adres: "https://kms.kaysis.gov.tr/Home/Goster/204259",
      },
      {
        ad: "Tarım ve Orman Bakanlığının 17 Haziran 2026 tarihli yazısı: içerik ve kalori süreleri",
        adres: "https://www.tesk.org.tr/resimler/2026095.pdf",
      },
      {
        ad: "Gıda Etiketleme ve Tüketicileri Bilgilendirme Yönetmeliği, güncel metin",
        adres: "https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.23282.pdf",
      },
      {
        ad: "Tarım ve Orman Bakanlığı, toplu tüketim yerlerinde alerjen bildirimi ve afişi",
        adres: "https://www.tarimorman.gov.tr/Konu/2023/Toplu_Tuketim_Yerlerinde_Alerjen_Bildirimi",
      },
      {
        ad: "TÜRKOMP Ulusal Gıda Kompozisyon Veri Tabanı, kullanım koşulları",
        adres: "https://turkomp.tarimorman.gov.tr/about",
      },
    ],
  },
};

export default yazi;
