import type { RehberYazisi } from "./turler";

// Dış bilgiler ve kaynakları (hepsi 25 Aralık 2026'da okundu):
// - Her dil sürümüne ayrı adres, tahmin edilen dile göre kendiliğinden yönlendirmeme, sürümler arasında bağlantı (Google):
//   developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=tr
// - PDF'in de dizine eklenebilmesi (Google): developers.google.com/search/docs/crawling-indexing/indexable-file-types?hl=tr
// - Görmek için giriş isteyen sayfanın taranmaması (Google): developers.google.com/search/docs/essentials/technical?hl=tr
// - Excel'in baştaki sıfırları silmesi: support.microsoft.com/tr-tr/excel/keeping-leading-zeros-and-large-numbers
// - Excel'in 2/12'yi 2 Aralık yapması, Metin biçiminin bunu önlemesi:
//   support.microsoft.com/tr-tr/excel/stop-automatically-changing-numbers-to-dates
// - “Yinelenen Değerler” menüsü: support.microsoft.com/tr-tr/excel/find-and-remove-duplicates
// - Formla kişisel veri toplayanın aydınlatma yükümlülüğü: kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-
// - Tüketiciye gösterilen fiyatın bütün vergiler dahil olması: Fiyat Etiketi Yönetmeliği m.4/1-h, m.5/2-c; toptan ve
//   perakende birlikteyse perakende için m.12 (son değişiklik 30.01.2026): mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.19819.pdf
// - Denetime tabi sermaye şirketinin internet sitesi: 6102 sayılı Türk Ticaret Kanunu m.1524/1 ve 1524/6 (m.124/2,
//   m.397/4 ile birlikte): mevzuat.gov.tr/MevzuatMetin/1.5.6102.pdf
// - Ayyıldız Robotics: ayyildizrobotics.com/arac/sw20-parca-katalogu ve DIN 7 pim sayfası, ziyaretçi olarak. Parça
//   sayfasında inen dosyalar: teknik föy PDF, teknik resim PNG, 3B model STEP, 2B çizim DXF
// Fiyatlar ve paket içeriği src/site/icerik.ts › PAKETLER. Kaynaksız öneriler (sayfa listesi, fiyat yolu) çıkarımdır.
const yazi: RehberYazisi = {
  adres: "uretici-firma-web-sitesi",
  baslik: "Üretici firma web sitesi nasıl olmalı?",
  seoBasligi: "Üretici Firma Web Sitesi Nasıl Olmalı?",
  aciklama:
    "Üretici sitesinde hangi sayfalar olmalı, ürün sayfasında ne yazmalı, fiyat açık mı olmalı, kaç dil gerekir, Excel'deki ürün listesi nasıl hazırlanır?",
  ozet: "Hangi sayfalar gerekir, ürün sayfasında ne yazar, fiyatı kim görür, Excel'deki ürün listesi siteye nasıl geçer? Yayındaki bir üretici kataloğu üzerinden anlatıyoruz.",
  kisaCevap:
    "Üretici firma sitesi, alıcının ürünü koduyla ya da ölçüsüyle bulup aynı sayfadan teklif isteyebileceği bir katalog gibi çalışmalı. Her ürün grubunun ayrı sayfası, her ürün sayfasında da ölçü tablosu ve teklif düğmesi olur. Fiyatı herkese mi, yalnız onayladığınız firmalara mı göstereceğinize, yoksa teklifle mi çalışacağınıza baştan karar verin.",
  tarih: "2026-12-25",
  okumaDakika: 6,
  ilgiliHizmet: "kurumsal-site",
  ilgiliIs: "ayyildizrobotics",
  bolumler: [
    {
      baslik: "Üretici sitesinde hangi sayfalar olmalı?",
      paragraflar: [
        "Alıcı sitenize elinde bir ipucuyla gelir: satın almacıda bir kod, bakımcıda kırık bir parça, mühendiste teknik resim vardır. Site üçünü de doğru ürüne götürmeli; firma tanıtımı ondan sonra gelir.",
        "Alıcının sonraki sorusu, gerçekten üretici olup olmadığınızdır. Kendi fabrikanızın, atölyenizin, tezgâhınızın fotoğrafını koyun; satın alınmış görseller bu soruyu cevapsız bırakır. Ticaret unvanınızı ve açık adresinizi de yazın; satın almacı firmayı bunlarla kontrol eder.",
        "Her sayfa alıcının bir sorusunu cevaplasın; cevapladığı soru yoksa o sayfayı açmayın.",
      ],
      tablo: {
        ad: "Üretici sitesinde bulunacak sayfalar",
        basliklar: ["Sayfa", "Alıcının sorusu", "Kimde olmalı?"],
        satirlar: [
          ["Ürün grupları", "Aradığım ürünü yapıyor musunuz?", "Kendi ürününü satanlarda"],
          ["Ürün sayfası", "Kodu, ölçüsü, malzemesi ne?", "Standart ürünü olanlarda"],
          ["Üretim olanakları", "Benim çizimimi üretebilir misiniz?", "Fason üretim yapanlarda"],
          ["Kullanım alanları", "Benim makineme hangisi uyar?", "Alıcısı ürün adını bilmeyenlerde"],
          ["Belgeler", "Hangi standarda uygun?", "Belge istenen sektörlerde"],
          ["Referanslar", "Benim sektörüme iş yaptınız mı?", "Müşterisi izin verenlerde"],
          ["Bayiler", "Yakınımda kim satıyor?", "Bayiyle satanlarda"],
          ["Firma ve tesis", "Kiminle çalışacağım?", "Herkeste"],
          ["Teklif ve iletişim", "Kaça ve ne zaman alırım?", "Herkeste"],
          ["Aydınlatma metni (KVKK)", "Bilgilerimi ne yapacaksınız?", "Formu olan herkeste"],
        ],
      },
    },
    {
      baslik: "PDF ürün kataloğu neden yetmez?",
      paragraflar: [
        "PDF kataloğu bırakmayın: basılıp fuarda dağıtılır, e-postaya eklenir, internetin çekmediği yerde de açılır. Ama ölçüye göre süzülmez, telefonda büyütüp kaydırarak okunur. Siz bir ölçüyü değiştirdiğinizde alıcının bilgisayarındaki dosya eski kalır.",
        "Google, PDF dosyalarını da arama sonuçlarında gösterebilir. Fark tıklayınca çıkar: PDF'ye tıklayan bütün kataloğu açar, ürünü sayfalar arasında kendisi arar; ürün sayfasına tıklayan doğrudan ürüne gelir.",
        "Yayındaki işlerimizden [Ayyıldız Robotics'in parça kataloğunda](/isler/ayyildiz-robotics) Aralık 2026 itibarıyla 24 kategori, 335 parça ailesi ve 3.297 varyant var. Aile dediğimiz, aynı parçanın bütün boyları; varyant ise bu boylardan biri. Alıcı kodu, adı ya da ölçüyü yazıp arıyor; sonuçları malzemeye, çapa ve toleransa (izin verilen ölçü sapması) göre süzüyor.",
        "Siteyle PDF'yi ayrı ayrı güncellemeyin. Ürün listesi tek yerde dursun, ikisi de oradan hazırlansın; yoksa aynı kodun karşısında bir süre sonra iki farklı ölçü görünür.",
      ],
      ekran: "ayyildiz-katalog",
    },
    {
      baslik: "Ürün sayfasında neler olmalı?",
      paragraflar: [
        "Yalnız ölçüsü değişen ürünlere ayrı ayrı sayfa açmayın. Aynı pimin on boyu tek sayfada, tek tabloda dursun; alıcı boyları bir arada görüp kodunu seçer. Ürününüz parça değilse tablonun sütunları değişir: gıdada gramaj ve koli adedi, tekstilde kumaş ve beden, kimyasalda ambalaj hacmi.",
        "Ayyıldız Robotics'te bir parçanın sayfasında ölçü şeması, 3B model, kod ve ölçü tablosu bir arada. Alıcı malzemeyi ve adedi seçip parçayı teklif listesine ekliyor. Teknik bilgi sayfasını PDF olarak, 3B modeli ve çizimi de tasarım programında açılan STEP ve DXF dosyaları olarak indiriyor.",
        "Teklif listesi sepet gibi çalışır: alıcı on parçayı bir arada sorar, size on ayrı e-posta yerine tek talep gelir. Alıcınız genellikle tek ürün soruyorsa sade bir teklif düğmesi yeter.",
        "Ürün sayfanızda şunlar bulunsun:",
      ],
      maddeler: [
        "Başlıkta ürünün adı, varsa standardı ve ölçü aralığı; örneğin “DIN 7 silindirik pim, 2-16 mm”",
        "Fotoğraf ve hangi ölçünün nereden alındığını gösteren şema",
        "Her boyu bir satırda, kendi koduyla veren tablo; resim olarak koyarsanız sitedeki arama kodu bulamaz",
        "Malzeme, yüzey işlemi ve tolerans",
        "Kullanım yeri ve sınırları: uyduğu makine, sıcaklık, basınç, yük",
        "En az sipariş adedi; ürünün stokta mı olduğu, siparişle mi üretildiği",
        "İndirilecek dosyalar: teknik bilgi sayfası, çizim, uygunluk belgesi",
        "Seçilen kodu ve adedi forma kendiliğinden yazan teklif düğmesi; formda ad, firma, e-posta, telefon ve dosya alanı yeter",
      ],
      ekran: "ayyildiz-parca",
    },
    {
      baslik: "Sitede fiyat gösterilsin mi?",
      paragraflar: [
        "Karar, fiyatınızın nasıl oluştuğuna bağlı: herkese aynı mı, müşteriye göre mi değişiyor, her iş için ayrı mı hesaplanıyor? Tablodan size uyan satırı seçin. Bu yolları aynı sitede birleştirebilirsiniz: standart pimin fiyatı açık, özel ölçününki teklifle.",
        "Üyelik istiyorsanız yalnız fiyatı kapatın. Google, giriş isteyen sayfayı taramaz; ürün sayfasını tümüyle kapatırsanız o ürün aramada çıkmaz. Ayyıldız Robotics'te kodu, ölçüleri ve şemayı herkes görüyor, fiyat yalnız onaylı firma üyelerine açılıyor.",
        "Fiyatın yanına KDV'nin dahil olup olmadığını ve son güncelleme tarihini yazın. Tüketiciye de satıyorsanız ona gösterdiğiniz fiyat, Fiyat Etiketi Yönetmeliği'ne göre bütün vergiler dahil olmalı. Fiyat adet arttıkça düşüyorsa kademeleri de gösterin. Fiyat göstermiyorsanız alıcı ne yapacağını görsün: “Adet seçin, teklif isteyin” gibi tek cümle yeter.",
      ],
      tablo: {
        ad: "Fiyatı göstermenin üç yolu",
        basliklar: ["Yol", "Ne zaman uygun?", "Alıcı ne yapar?", "Size düşen iş"],
        satirlar: [
          [
            "Herkese açık fiyat",
            "Standart ürün, herkese aynı liste",
            "Fiyatı görür, hemen karşılaştırır",
            "Zam gelince siteyi de güncellemek",
          ],
          [
            "Üyeye açık fiyat",
            "Bayiye, müşteriye göre değişen fiyat",
            "Firmasını kaydeder, onay bekler",
            "Üyelik başvurularını bekletmeden incelemek",
          ],
          [
            "Teklifle fiyat",
            "Çizime göre üretim, özel ölçü",
            "Adet ve çizimle form gönderir",
            "Her talebi yazılı fiyatla yanıtlamak",
          ],
        ],
      },
    },
    {
      baslik: "Kaç dil gerekir, neler çevrilir?",
      paragraflar: [
        "Bir kâğıda bugün teklif verdiğiniz ülkeleri yazın, yanına da yazışabildiğiniz dilleri. Siteyi ikisinin kesiştiği dillerde açın; cevap yazamayacağınız bir dilde sayfa açarsanız gelen talep yanıtsız kalır.",
        "Her dilin kendi adresi olsun, örneğin siteniz.com/en; Google da bunu öneriyor. Ziyaretçiyi diline bakıp kendiliğinden yönlendirmeyin; öbür sürümler hem alıcıdan hem aramadan saklı kalabilir. Dil düğmesini her sayfada görünen bir yere koyun, seçimi alıcı yapsın.",
        "Ayyıldız Robotics'in sitesi Türkçe, İngilizce ve Almanca yayında; parça adları ve tablo başlıkları da çevrili. Siz de menüyle yetinmeyin, çeviri listesine şunları yazın:",
      ],
      maddeler: [
        "Ürün adları: o ülkedeki alıcının kullandığı ad; emin değilseniz oradaki bir üreticinin kataloğuna bakın",
        "Tablo başlıkları, malzeme ve yüzey işlemi adları",
        "Teknik bilgi sayfaları, teklif formu ve formdan sonra giden otomatik yanıt",
        "Ondalık işareti: Türkçedeki 1,250 İngilizce okuyana bin iki yüz elli görünür, İngilizce sayfada 1.250 yazılır",
        "Çevrilmeyecekler: ürün kodu ve standart numarası her dilde aynı kalır",
      ],
    },
    {
      baslik: "Excel'deki ürün listesi siteye nasıl hazırlanır?",
      paragraflar: [
        "Her satıra tek ürün boyu, her sütuna tek bilgi yazın. “Ø8x30 h8 çelik” gibi birleşik bir hücreyi insan okur, sitedeki süzgeç okuyamaz.",
        "Kod sütununu ayrıca kontrol edin: Excel 0045 kodunu 45, 2/12 kodunu 2 Aralık yapmış olabilir. Sütunu Metin biçimine alın, bozulan kodları yeniden yazın. Aynı kodun iki satırda geçip geçmediğini Koşullu Biçimlendirme menüsündeki “Yinelenen Değerler” gösterir.",
        "Fiyat ve stok muhasebe programınızda her gün değişiyorsa tabloyla yükleme yetişmez; siteyle programın birbirine bağlanması gerekir. Bunun yollarını [özel yazılım rehberinde](/rehber/ozel-yazilim-yaptirmak) anlattık.",
        "Tablonuzu şu sütunlarla gönderirseniz ilk ürünleri yayına alırken biz yükleriz:",
      ],
      tablo: {
        ad: "Siteye yüklenecek ürün tablosunun sütunları",
        basliklar: ["Sütun", "Kural", "Örnek"],
        satirlar: [
          ["Ürün kodu", "Her boya ayrı kod, sonradan değişmez", "PIM-08-30"],
          ["Ürün grubu", "Her satırda aynı yazım", "Silindirik pim"],
          ["Çap ve boy (mm)", "Ayrı sütunlar, yalnız sayı, birim başlıkta", "8 ve 30"],
          ["Malzeme", "Kısaltma yok, hep aynı yazım", "Paslanmaz çelik"],
          ["Görsel adı", "Ürün koduyla aynı; boşluk, Türkçe harf yok", "PIM-08-30.jpg"],
          ["Durum", "Üretimi biten silinmez, yerine geçen kod yazılır", "Üretimde"],
        ],
      },
    },
    {
      baslik: "Ne kadar tutar, nereden başlanır?",
      paragraflar: [
        "Bizde çok sayfalı, yönetim panelli [kurumsal site](/hizmetler/kurumsal-site) ₺45.000 +KDV; teklif formu ve çok dil bu fiyatın içinde. Yıllık yenileme ₺2.399 +KDV. Ölçü süzgeçli katalog, üyeye açık fiyat, teklif listesi ve çizim indirme buna ek iştir; kapsamı konuşup yazılı teklif veririz.",
        "Birkaç çeşit ürününüz varsa ve alıcı sizi zaten telefonla arıyorsa tek sayfa da yetebilir; iki yapının farkını [tek sayfa mı, kurumsal site mi yazısında](/rehber/tek-sayfa-mi-kurumsal-site-mi) anlattık. Yayında eski bir siteniz varsa önce [web sitesi yenileme yazısını](/rehber/web-sitesi-yenileme) okuyun; adresi değişen ürün sayfalarını yenilerine yönlendirmek gerekir.",
        "Bütün kataloğun hazır olmasını beklemeyin. En çok sorulan ürün grubunu bütün ölçüleriyle girip yayına alın, öbürlerini sırayla ekleyin. Yayından önce kendi telefonunuzdan deneyin: bir ürünü yalnız ölçüsüyle bulup teklif isteyebiliyor musunuz?",
        "Hangi firmayla görüşürseniz görüşün, teklif istemeden önce şunları hazırlayın:",
      ],
      maddeler: [
        "Kaç ürün grubu ve yaklaşık kaç kod olduğu",
        "Ürün tablonuzdan yirmi satırlık örnek",
        "Teknik resimlerin türü: PDF, çizim dosyası ya da kâğıt",
        "Fiyatı kimin göreceği, teklifleri kimin yanıtlayacağı",
        "Diller ve çeviriyi kimin yapacağı",
        "Siteye bağlanacak muhasebe ya da stok programının adı",
      ],
    },
  ],
  sss: [
    {
      soru: "Ölçüleri ve çizimleri yayınlarsam rakibim kopyalamaz mı?",
      cevap:
        "Satılan bir parçanın dış ölçüsünü rakip zaten parçanın kendisinden alabilir. Korumanız gereken, imalat resmi ile işlem sırasıdır; onları siteye koymayın. Çizim dosyalarını yalnız onayladığınız firmalara açmak da mümkün.",
    },
    {
      soru: "Standart ürünüm yok, çizime göre üretiyorum. Siteye ne koymalıyım?",
      cevap:
        "Neyi üretebildiğinizi yazın: tezgâhlarınız, kullandığınız malzemeler, işleyebildiğiniz en küçük ve en büyük ölçü, kabul ettiğiniz en az adet. Müşteriniz izin verdiyse bitmiş işlerden fotoğraf ekleyin. Teklif formuna çizim yüklenebilsin.",
    },
    {
      soru: "Üretici firmaya e-ticaret sitesi mi, kurumsal site mi gerekir?",
      cevap:
        "Müşteriniz teklifle ya da vadeyle alıyorsa ürün kataloğu ve teklif formu olan kurumsal site yeter. Stoktaki standart ürünü kartla ödeyip hemen almak isteyen müşteriniz varsa e-ticaret sitesi gerekir.",
    },
    {
      soru: "Şirketimin internet sitesi açması zorunlu mu?",
      cevap:
        "Bağımsız denetime tabi anonim ve limited şirketler için evet: Türk Ticaret Kanunu hem site açmalarını hem sitenin bir bölümünü yasal ilanlara ayırmalarını ister. Denetime tabi olmayan şirkete bu kural uygulanmaz; hangi grupta olduğunuzu mali müşavirinize sorun.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      {
        ad: "Google Arama Merkezi: Çok bölgeli ve çok dilli siteleri yönetme",
        adres: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=tr",
      },
      {
        ad: "Google Arama Merkezi: Google tarafından dizine eklenebilen dosya türleri",
        adres: "https://developers.google.com/search/docs/crawling-indexing/indexable-file-types?hl=tr",
      },
      {
        ad: "Google Arama Merkezi: Google Arama teknik koşulları",
        adres: "https://developers.google.com/search/docs/essentials/technical?hl=tr",
      },
      {
        ad: "Microsoft Destek: Baştaki sıfırları ve büyük sayıları tutma",
        adres: "https://support.microsoft.com/tr-tr/excel/keeping-leading-zeros-and-large-numbers",
      },
      {
        ad: "Microsoft Destek: Sayıların otomatik olarak tarihe dönüştürülmesini engelleme",
        adres: "https://support.microsoft.com/tr-tr/excel/stop-automatically-changing-numbers-to-dates",
      },
      {
        ad: "Microsoft Destek: Yinelenenleri bulma ve kaldırma",
        adres: "https://support.microsoft.com/tr-tr/excel/find-and-remove-duplicates",
      },
      {
        ad: "Fiyat Etiketi Yönetmeliği, güncel metin (m. 4, 5, 12)",
        adres: "https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.19819.pdf",
      },
      {
        ad: "Kişisel Verileri Koruma Kurumu: Aydınlatma yükümlülüğü",
        adres: "https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-",
      },
      {
        ad: "6102 sayılı Türk Ticaret Kanunu, madde 1524",
        adres: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6102.pdf",
      },
    ],
  },
};

export default yazi;
