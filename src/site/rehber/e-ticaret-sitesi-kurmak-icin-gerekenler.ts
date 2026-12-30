import type { RehberYazisi } from "./turler";

// Fiyatlar ve paket içeriği: src/site/icerik.ts › PAKETLER (KDV hariç).
// Dış bilgilerin kaynakları (hepsi 25 Aralık 2026'da okundu):
// - Ticaret Bakanlığı, sıkça sorulan sorular: ticaret.gov.tr/ic-ticaret/sikca-sorulan-sorular/elektronik-ticaret
//   ("iletişim" ve "işlem rehberi" başlıklarında ne yazacağı; ETBİS: kendi sitesinden satan satıştan önce kaydolur, önce
//   MERSİS ya da ESBİS kaydı ve KEP adresi, e-Devlet girişi, evrak ve ücret yok, bildirilecek bilgiler, değişiklik 30 günde;
//   yurt içi pazaryerinde ve sosyal medyada satana kayıt yok, yalnız yurt dışı pazaryerinde satan kaydolur)
// - Kaydın adresi, kimin kaydolacağı ve kaldırılan ETBİS karekodu (26 Aralık 2026'da okundu): etbis.ticaret.gov.tr › SSS ›
//   ETBİS Sistem Kullanımı, soru 1, 2 ve 10; Bakanlığın 20 Aralık 2026 duyurusu etbis.ticaret.gov.tr › Duyurular. Yukarıdaki
//   sayfa Ocak 2024'ten kaldığı için eski adresi (www.eticaret.gov.tr) yazıyor; o adres 26 Aralık 2026'da açılmadı.
// - KEP adresinin hizmet sağlayıcıdan alınması: aynı sorular sayfası, 13. soru; PTT'nin ücretli KEP hizmeti:
//   ptt.gov.tr/dijital-posta-kayitli-elektronik-posta (ücret tarifesi duyurusu 18 Aralık 2026)
// - ETBİS'e bildirilen alan adı ve 30 gün: ticaret.gov.tr/duyurular/elektronik-ticaret-bilgi-sistemine-etbis-kayit-ve-bildirim-esaslari
// - E-ticaret hizmet sağlayıcılar yönetmeliği (RG 29.12.2022/32058), güncel metin: mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39927.pdf
//   (m.5 "iletişim", m.7 "işlem rehberi", m.8 toplam bedel ödeme bilgisinden önce ve sözleşmenin alıcıya verilmesi, m.9 sipariş teyidi)
// - Mesafeli Sözleşmeler Yönetmeliği, güncel metin: mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=20237&mevzuatTur=KurumVeKurulusYonetmeligi&mevzuatTertip=5
//   (m.5 ön bilgilendirme, m.6 on iki punto ve ödemeden hemen önce gösterilecekler, m.7 teyit, m.8 ödeme yükümlülüğü, m.9 14 gün cayma,
//   m.10 eksik bilgilendirme, m.12 geri ödeme ve iade masrafı, m.15 istisnalar, m.16 en çok 30 gün teslim, m.20 üç yıl saklama)
// - İade kargosu, 1 Ocak 2026'da yürürlüğe giren değişiklik (RG 24.05.2025/32909): resmigazete.gov.tr/eskiler/2025/05/20250524-2.htm
// - Kusurlu üründe onarım, değişim, indirim, para iadesi: 6502 sayılı Kanun m.11, mevzuat.gov.tr/MevzuatMetin/1.5.6502.pdf
// - Kampanya iletisinde önceden onay ve İYS kaydı: Ticari İletişim ve Ticari Elektronik İletiler Hakkında Yönetmelik m.5,
//   mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=20914&mevzuatTur=KurumVeKurulusYonetmeligi&mevzuatTertip=5 ;
//   esnaf ve tacire onaysız gönderilebilmesi: 6563 sayılı Kanun m.6, mevzuat.gov.tr/MevzuatMetin/1.5.6563.pdf
// - KVKK aydınlatma: kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu- ; çerez: kvkk.gov.tr/Icerik/7595/2022-1358
// - Faturalar: VUK 509 sıra no.lu Tebliğ, son değişikliği RG 24.11.2026/33440 olan güncel metin (IV.2.4.5 internet satışı ifadesi
//   ve ek bilgiler; IV.2.4.3 işletme hesabı tutanlarda 1/1/2027'den itibaren tutarına bakılmaksızın e-Arşiv; IV.1.4 e-Fatura ciro sınırı)
//   mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=33905&mevzuatTur=Teblig&mevzuatTertip=5
// - Üye işyeri belgeleri ve site şartları: iyzico.com/destek/yardim-merkezi › Başvuru , paytr.com/paytr-sanal-pos
// - .com.tr belgesiz tahsis (14 Eylül 2022): trabis.gov.tr/content/belgesizeGecis
// - Dijital Baskı Merkezim ürün sayfası (birim fiyat, KDV dahil tutar, stok, renk ve adet seçimi): dijitalbaskimerkezim.com
const yazi: RehberYazisi = {
  adres: "e-ticaret-sitesi-kurmak-icin-gerekenler",
  baslik: "E-ticaret sitesi kurmak için neler gerekir?",
  seoBasligi: "E-ticaret Sitesi Kurmak İçin Gerekenler",
  aciklama:
    "Satıştan önce gereken belge, kayıt ve sayfaların kontrol tablosu; ETBİS, ödeme başvurusu, “İşlem rehberi”, yasal metinler ve 2026 iade kargosu kuralı.",
  ozet: "Vergi kaydından ETBİS'e, sanal POS başvurusundan mesafeli satış sözleşmesine kadar, kendi sitenizden satışa başlamadan önce hazırlamanız gerekenler; kontrol tablosu ve resmi kaynaklarıyla.",
  kisaCevap:
    "Kendi sitenizden satış için altı şey gerekir: vergi kaydı olan bir işletme, KEP (kayıtlı elektronik posta) adresi, ETBİS kaydı, kartla ödeme için üye işyeri hesabı, kargo anlaşması ve yasal sayfaları tamam bir site. ETBİS, Ticaret Bakanlığının e-ticaret kayıt sistemidir; kayıt ücretsizdir ve ilk satıştan önce yapılır.",
  tarih: "2026-10-26",
  guncelleme: "2026-12-25",
  okumaDakika: 6,
  ilgiliHizmet: "e-ticaret",
  ilgiliIs: "dijitalbaskimerkezim",
  bolumler: [
    {
      baslik: "Hangi belge ve sayfa, ne zaman gerekir?",
      paragraflar: [
        "Satırları yukarıdan aşağıya tamamlayın; sıra önemli. ETBİS kaydı KEP adresi ister, ödeme kuruluşu da başvuruda yasal sayfaları hazır bir site görmek ister.",
      ],
      tablo: {
        ad: "E-ticaret sitesi için belge ve sayfa kontrol listesi",
        basliklar: ["Ne", "Nerede durur", "Ne zaman gerekir"],
        satirlar: [
          ["Vergi levhası", "Sizde; ödeme kuruluşuna yüklenir", "En başta"],
          ["MERSİS (tacir) ya da ESBİS (esnaf) kaydı", "Resmi sicil kaydınızda", "ETBİS'ten önce"],
          ["KEP adresi", "Sitede, “İletişim” başlığında", "ETBİS'ten önce"],
          ["“İletişim” ve “İşlem rehberi” başlıkları", "Ana sayfada", "Site yayına girerken"],
          ["Teslimat ve iade koşulları", "Sitede ayrı sayfada", "Ödeme kuruluşuna başvurmadan önce"],
          [
            "Kişisel veri (KVKK) aydınlatma metni",
            "Üyelik, sipariş ve iletişim formlarında",
            "Kişisel bilgi istediğiniz her yerde",
          ],
          ["Çerez onayı", "Site ilk açıldığında ekranda", "Analiz ya da reklam çerezi varsa"],
          ["Üye işyeri hesabı", "Ödeme kuruluşunda", "Kartla ödeme açılmadan önce"],
          ["ETBİS kaydı", "Bakanlığın sitesinde: etbis.ticaret.gov.tr", "İlk satıştan önce"],
          ["Ön bilgilendirme formu", "Ödeme adımında, onay kutusuyla", "Her siparişte, ödemeden önce"],
          ["Mesafeli satış sözleşmesi", "Ödeme adımında; kopyası müşteride", "Her siparişte"],
          [
            "Kampanya izni ve İleti Yönetim Sistemi (İYS) kaydı",
            "Ayrı onay kutusunda ve İYS'de",
            "İlk kampanya iletisinden önce",
          ],
        ],
      },
    },
    {
      baslik: "Vergi kaydı ve ETBİS: satışa başlamadan önce",
      paragraflar: [
        "Kendi sitenizden düzenli satış yapacaksanız ilk adım bir vergi kaydıdır. Şahıs şirketi mi, limited şirket mi kuracağınız ciro beklentinize, ortaklık yapınıza ve sorumluluk tercihinize göre değişir. Bu kararı mali müşavirinizle birlikte verin.",
        "Hangi faturayı düzenleyeceğinizi de ona sorun; e-Fatura'ya geçiş zorunluluğu ciroya göre değişir. 1 Ocak 2027'den itibaren işletme hesabı defteri tutan küçük işletmeler de faturalarını, tutarına bakılmadan, e-Arşiv olarak düzenler. e-Arşiv Fatura uygulamasındaki işletmelerin internet satışı faturasında şunlar da yer alır: “Bu satış internet üzerinden yapılmıştır.” ifadesi, sitenin adresi, ödemenin şekli ve tarihi, gönderim tarihi, kargo firmasının unvanı ve vergi numarası, iade bölümü. Fatura programınızın bunları eklediğine bakın.",
        "Kendi internet sitesinden ya da mobil uygulamasından satış yapan işletmeler, Elektronik Ticaret Bilgi Sistemi'ne (ETBİS) kayıt olmak zorundadır. Kayıt etbis.ticaret.gov.tr adresinde, e-Devlet girişiyle yapılır; evrak istenmez. Adımları ve 2027 cezalarını [ETBİS kaydı](/rehber/etbis-kaydi) yazısında anlattık. Önce tacirin MERSİS'te (ticaret sicili sistemi), esnafın ESBİS'te (esnaf ve sanatkâr sistemi) kaydı olmalıdır. KEP adresini de PTT gibi bir hizmet sağlayıcıdan ücretle alırsınız. Eski listelerde geçen ETBİS karekodunu sitenize koymanız gerekmez; Bakanlık bu uygulamayı Ağustos 2025'te kaldırdı.",
        "Kayıt sırasında sitenizin alan adını, sattığınız ürün türlerini, ödeme yöntemlerinizi, çalıştığınız ödeme kuruluşunu ve kargo firmasını bildirirsiniz; kaydı bunlar belli olunca yapın. Bilgiler sonradan değişirse 30 gün içinde güncellemeniz istenir.",
      ],
    },
    {
      baslik: "Alan adı, SSL ve ödeme altyapısı",
      paragraflar: [
        "Alan adı kısa, kolay yazılan ve markanıza ait olmalı. .com.tr uzantısı Eylül 2022'den bu yana belge istenmeden, ilk başvurana verilir; markanızın adı boştaysa beklemeden alın. Alan adının işletmeniz adına kayıtlı olmasına dikkat edin.",
        "SSL sertifikası (adres çubuğundaki https) bilgilerin şifreli taşınmasını sağlar; ödeme kuruluşları da ödeme sayfasında SSL ister. Sitede kartla ödeme almanızı sağlayan hizmetin adı sanal POS'tur. Bunun için iyzico ya da PayTR gibi bir ödeme kuruluşunda üye işyeri hesabı açarsınız.",
        "Başvuru çevrim içi yapılır. iyzico gibi kuruluşlar, vergi levhasındaki ad ile paranın yatacağı banka hesabının sahibinin aynı olmasını ister. Başvuruda genellikle şunlar istenir:",
      ],
      maddeler: [
        "Vergi levhası",
        "İmza sirküleri (şahıs işletmelerinde imza beyannamesi)",
        "Yetkililerin ya da ortakların kimlik bilgileri",
        "IBAN; doğrulanamazsa hesap sahibini gösteren bir banka belgesi",
        "Ürünleri ve fiyatları girilmiş, yayında bir site",
        "Sitede hakkımızda, gizlilik, mesafeli satış ve teslimat-iade sayfaları",
        "Ürününüz izne bağlıysa onun belgesi; gıdada Tarım ve Orman Bakanlığı işletme kayıt belgesi gibi",
      ],
    },
    {
      baslik: "Ana sayfada iki zorunlu başlık: “İletişim” ve “İşlem rehberi”",
      paragraflar: [
        "E-ticaret yönetmeliği, kendi sitesinden satan işletmeden ana sayfasında doğrudan ulaşılan bu iki başlığı ister. Başlıkları aynı adlarla açın.",
        "“İletişim” başlığında KEP adresiniz, e-postanız, telefonunuz, varsa işletme adınız ve tescilli markanız, bağlı olduğunuz meslek odası ve mesleğinizin kurallarına internetten nereden ulaşılacağı yazar. Tacir bunlara ticaret unvanını, MERSİS numarasını ve merkez adresini ekler. Esnaf ise adını soyadını, vergi kimlik numarasını ve merkez adresini yazar. Hangisi sayıldığınızı mali müşavirinize sorun.",
        "“İşlem rehberi” müşteriye siparişin nasıl tamamlandığını anlatır. Ticaret Bakanlığına göre içinde şunlar bulunur:",
      ],
      maddeler: [
        "Sipariş adımları: ürünü seçme, teslimat ve ödeme bilgilerini girme, siparişi onaylama",
        "Sözleşmenin sitede saklanıp saklanmadığı, müşterinin ona sonradan ulaşıp ulaşamayacağı ve ne kadar süreyle",
        "Müşterinin yanlış yazdığı bilgiyi onaydan önce nasıl görüp düzelteceği: sipariş özeti, geri dönme düğmesi",
        "Müşteriden aldığınız kişisel bilgiler için gizlilik kurallarınız",
        "Varsa, anlaşmazlıkta mahkemeye gitmeden başvurulabilecek yol",
      ],
    },
    {
      baslik: "Yasal metinler: sitede olması gerekenler",
      paragraflar: [
        "Tüketiciye internetten satış yapan site Mesafeli Sözleşmeler Yönetmeliği'ne uymak zorundadır. Müşteri siparişi onaylamadan önce bilgilendirilmeli ve bu bilgileri aldığını onaylamalıdır; yönetmeliğe göre bu teyit alınmazsa sözleşme kurulmamış sayılır.",
        "Müşteri kart bilgisini girmeden önce vergi ve kargo dahil toplam tutarı görmeli; ürünün özellikleri ve cayma koşulları da ödemeden hemen önce gösterilmeli. Siparişi onaylayınca ödeme yükümlülüğü doğduğunu aynı yerde yazın. Siparişi aldığınızı hem sitede hem e-posta, SMS ya da telefonla hemen bildirin.",
        "[E-ticaret paketimizde](/hizmetler/e-ticaret) mesafeli satış ve KVKK sayfaları için taslak bulunur. Sitenizde en az şu metinler olmalı:",
      ],
      maddeler: [
        "Ön bilgilendirme formu, en az 12 punto: ürünün temel özellikleri, unvanınız, MERSİS ya da vergi numaranız, iletişim bilgileriniz, vergiler dahil toplam fiyat, kargo ücreti, teslim süresi, cayma koşulları, iade için kullanılacak kargo firması, tüketici hakem heyeti ve arabuluculuk bilgisi",
        "Mesafeli satış sözleşmesi: taraflar, ürün, fiyat, teslimat ve cayma şartları",
        "İade ve cayma koşulları: tüketici kural olarak ürünü teslim aldığı günden başlayarak 14 gün içinde gerekçe göstermeden cayabilir",
        "KVKK aydınlatma metni: işletmenizin kimliği, hangi kişisel verileri hangi amaçla işlediğiniz, kimlere ve neden aktardığınız, nasıl ve hangi hukuki sebeple topladığınız, müşterinin hakları",
        "Çerez bildirimi: analiz ve reklam gibi zorunlu olmayan çerezler için ziyaretçinin onayı",
        "Kampanya izni: tüketiciye kampanya e-postası ya da SMS'i göndermeden önce alınan onay ve İleti Yönetim Sistemi (İYS) kaydı",
      ],
    },
    {
      baslik: "Kargo ve iade: iade ücretini kim öder?",
      paragraflar: [
        "1 Ocak 2026'dan beri cayma hakkını kullanan müşteri, ürünü ön bilgilendirmede yazdığınız kargo firmasıyla geri gönderirse kargo ücreti ödemez. Firma yazmadıysanız da müşteriden iade ücreti isteyemezsiniz. Yazdığınız firmanın onun bulunduğu yerde şubesi yoksa ürünü ek ücret almadan aldırırsınız.",
        "Ürün bu firmaya teslim edildikten sonra 14 gün içinde ödemenin tamamını geri verirsiniz; ürünü yollarken aldığınız kargo ücreti de buna dahildir. Müşteri başka bir firmayla gönderirse süre, ürün size ulaşınca başlar.",
        "Eski bir sözleşme metni kullanıyorsanız “iade kargosu alıcıya aittir” gibi cümleleri düzeltin. Cayma hakkını gerektiği gibi anlatmazsanız müşteri 14 günle bağlı kalmaz, süre bir yıl daha uzayabilir. Bilgilendirme, teslimat ve cayma kayıtlarını üç yıl saklayın.",
        "Kargo ücreti genellikle paketin ağırlığına ve hacmine ([desi](/rehber/desi-hesaplama)) göre belirlenir; firmalardan teklif alırken iade gönderisinin fiyatını da sorun. Gönderim yaptığınız bölgeleri ve kabul ettiğiniz ödeme yöntemlerini müşteri siparişi vermeden önce açıkça yazın. Yönetmeliğe göre teslim süresi, kişiye özel ürünler dışında 30 günü geçemez.",
      ],
    },
    {
      baslik: "Ürün içeriği, yönetim paneli ve maliyet",
      paragraflar: [
        "Müşteri ürünü elle tutamadığı için karar fotoğraf ve açıklamayla verilir. Her ürün için aynı ışıkta, sade zeminde çekilmiş birkaç fotoğraf ve ölçü, malzeme, kullanım bilgisi yazılmış bir açıklama hazırlayın. Renk ve beden gibi seçenekleri ayrı ürün yerine aynı ürünün seçeneği (varyant) olarak girmek stok takibini kolaylaştırır; stok kodunu [barkod olarak](/rehber/barkod-olusturma) basıp koliye yapıştırabilirsiniz. Fiyatı vergiler dahil gösterin; [Dijital Baskı Merkezim'de](/isler/dijital-baski-merkezim) adet ve renk seçilince birim fiyat, KDV dahil tutar ve stok aynı yerde görünür.",
        "Bizim paketimizde ürün, varyant ve stok, kupon ve kampanya, sipariş durumu ve kargo takip numarası aynı paneldedir; yeni sipariş size e-posta ya da WhatsApp ile bildirilir. İlk ürünlerinizi bir tablo hâlinde gönderirseniz yayına alırken biz yükleriz.",
        "Pazaryerlerinde de satıyorsanız ürün ve stok eşitlemesi [özel yazılım ve otomasyon](/hizmetler/ozel-yazilim) olarak ayrıca kurulabilir; nasıl planlandığını [özel yazılım rehberinde](/rehber/ozel-yazilim-yaptirmak) anlattık.",
        "E-ticaret paketimiz ₺65.000 +KDV, yıllık yenileme ₺2.399 +KDV; paketin içindekiler [fiyatlar sayfasında](/fiyatlar). Ödeme kuruluşunun kesintisi, kargo ve ürün fotoğrafı gibi site dışındaki giderler için [e-ticaret sitesi maliyeti yazısına](/rehber/e-ticaret-sitesi-maliyeti) bakın.",
      ],
    },
  ],
  sss: [
    {
      soru: "Pazaryerinde ya da Instagram'da satıyorum, ETBİS kaydı gerekir mi?",
      cevap:
        "Ticaret Bakanlığının açıklamasına göre yalnız yurt içindeki pazaryerlerinde ya da sosyal medyada satanların kayıt yükümlülüğü yoktur. Yurt içinde e-ticaret yapmayıp yurt dışındaki bir pazaryeri üzerinden satıyorsanız kayıt gerekir. Kendi sitenizi açtığınızda da kaydolmanız gerekir.",
    },
    {
      soru: "Şirketim yokken kartla ödeme alabilir miyim?",
      cevap:
        "Sanal POS hizmetleri genellikle vergi kaydı olan bir işletme ister. iyzico bağlantıyla ödeme için şirket aramıyor, PayTR vergi levhası olmayanlardan bireysel başvuru alıyor; koşullar değişebildiği için başvurmadan önce güncel şartlara bakın. Ödeme alabilmeniz vergi yükümlülüğünüzü kaldırmaz, bunu mali müşavirinize sorun.",
    },
    {
      soru: "Yasal metinleri hazır bir şablondan alabilir miyim?",
      cevap:
        "Şablon iyi bir başlangıçtır, ama metinler ürününüze, kargo ve iade düzeninize ve işlediğiniz verilere göre uyarlanmalı. Başka bir sitenin metnini olduğu gibi kopyalamayın; onun unvanı ya da kargo firması sizin sayfanızda kalabilir. Doldurduğunuz metni bir hukukçuya ya da danışmana kontrol ettirmenizi öneririz.",
    },
    {
      soru: "Kişiye özel ürettiğim ürünü de geri almak zorunda mıyım?",
      cevap:
        "Müşteri yalnız vazgeçtiyse hayır: aksini kararlaştırmadıysanız isteğe göre hazırlanan ürünlerde, çabuk bozulanlarda ve ambalajı açılınca hijyen açısından iadesi uygun olmayanlarda cayma hakkı kullanılamaz. Bunu siparişten önce ön bilgilendirmede yazmanız gerekir. Ürün kusurluysa müşteri onarım, değişim, indirim ya da para iadesi isteyebilir.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      {
        ad: "Ticaret Bakanlığı: Elektronik ticaret, sıkça sorulan sorular",
        adres: "https://ticaret.gov.tr/ic-ticaret/sikca-sorulan-sorular/elektronik-ticaret",
      },
      {
        ad: "Ticaret Bakanlığı: ETBİS kayıt ve bildirim esasları",
        adres: "https://ticaret.gov.tr/duyurular/elektronik-ticaret-bilgi-sistemine-etbis-kayit-ve-bildirim-esaslari",
      },
      {
        ad: "ETBİS: Sıkça sorulan sorular (giriş adresi, kimler kaydolur, karekod)",
        adres: "https://etbis.ticaret.gov.tr/tr/SSS?category=/FAQ/etbis-sistem-kullan%C4%B1m%C4%B1-1",
      },
      {
        ad: "Elektronik Ticaret Aracı Hizmet Sağlayıcı ve Elektronik Ticaret Hizmet Sağlayıcılar Hakkında Yönetmelik",
        adres: "https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.39927.pdf",
      },
      {
        ad: "Mesafeli Sözleşmeler Yönetmeliği, güncel metin",
        adres:
          "https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=20237&mevzuatTur=KurumVeKurulusYonetmeligi&mevzuatTertip=5",
      },
      {
        ad: "Resmî Gazete, 24 Mayıs 2025, sayı 32909: iade kargosu değişikliği",
        adres: "https://www.resmigazete.gov.tr/eskiler/2025/05/20250524-2.htm",
      },
      {
        ad: "Tüketicinin Korunması Hakkında Kanun (sayı: 6502)",
        adres: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6502.pdf",
      },
      {
        ad: "Ticari İletişim ve Ticari Elektronik İletiler Hakkında Yönetmelik",
        adres:
          "https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=20914&mevzuatTur=KurumVeKurulusYonetmeligi&mevzuatTertip=5",
      },
      {
        ad: "Kişisel Verileri Koruma Kurumu: Aydınlatma yükümlülüğü",
        adres: "https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-",
      },
      {
        ad: "Kişisel Verileri Koruma Kurumu: Çerez kullanımı hakkında 2022/1358 sayılı karar",
        adres: "https://www.kvkk.gov.tr/Icerik/7595/2022-1358",
      },
      {
        ad: "Vergi Usul Kanunu Genel Tebliği (sıra no: 509): e-Arşiv Fatura",
        adres: "https://www.mevzuat.gov.tr/File/GeneratePdf?mevzuatNo=33905&mevzuatTur=Teblig&mevzuatTertip=5",
      },
      {
        ad: "PTT: Kayıtlı elektronik posta (KEP) hizmeti",
        adres: "https://www.ptt.gov.tr/dijital-posta-kayitli-elektronik-posta",
      },
      {
        ad: "TRABİS: .com.tr alan adlarında belgesiz tahsis",
        adres: "https://www.trabis.gov.tr/content/belgesizeGecis",
      },
      {
        ad: "iyzico: Yardım merkezi (başvuru koşulları ve evraklar)",
        adres: "https://www.iyzico.com/destek/yardim-merkezi",
      },
      { ad: "PayTR: Sanal POS başvurusu", adres: "https://www.paytr.com/paytr-sanal-pos" },
    ],
  },
};

export default yazi;
