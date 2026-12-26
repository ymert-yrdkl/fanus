// Sitedeki metinler. Referans bilgileri sitelerin kendisinden alındı (20 Ekim 2026);
// sayı ya da iddia eklerken kaynağını bu dosyaya not düşün. Fiyatlar Yusuf'tan (20 Ekim 2026).

export type HizmetKodu = "eticaret" | "kurumsal" | "otomasyon" | "qrmenu" | "mobil";
export type HizmetAdresi = "e-ticaret" | "kurumsal-site" | "qr-menu" | "ozel-yazilim" | "mobil-uygulama";
export type PaketKodu = "tek-sayfa" | "kurumsal" | "e-ticaret" | "qr-menu" | "otomasyon" | "mobil";

export type OzellikGrubu = { baslik: string; maddeler: string[] };
export type Soru = { soru: string; cevap: string };

export type Hizmet = {
  kod: HizmetKodu;
  /** Sayfa adresi: /hizmetler/<adres> */
  adres: HizmetAdresi;
  ad: string;
  /** Dar yerlerde (karo, menü) */
  kisaAd: string;
  baslik: string;
  metin: string;
  /** Hizmetler sayfasındaki kısa liste */
  maddeler: string[];
  /** Hizmet sayfasının üst bölümü. ustBaslik H1'in küçük ilk satırı: aranan kelime (ör. "E-ticaret sitesi yaptırma") */
  ustBaslik: string;
  sayfaBasligi: string;
  sayfaMetni: string;
  seoBasligi: string;
  seoAciklamasi: string;
  /**
   * Sayfa başının hemen altındaki kısa tanım: aranan soruya ilk cümlede cevap verir. Google ve yapay zekâ aramaları
   * sayfanın başındaki, kendi başına anlaşılan bu tür paragrafları alıntılar.
   */
  nedir: { baslik: string; paragraflar: string[] };
  kimlerIcin: string[];
  ozellikler: OzellikGrubu[];
  paketler: PaketKodu[];
  /** Fiyatın altındaki kısa açıklama: paketin sınırı ya da teklifin nasıl çıktığı */
  fiyatNotu: string;
  /** Sayfanın sonunda önerilen rehber yazıları (adresleri) */
  okumalar: string[];
  /** İlgili referansların kodları (REFERANSLAR) */
  referanslar?: string[];
  sss: Soru[];
};

/** Bütün paketlerde yıllık yenileme ücreti (TL). */
export const YILLIK_YENILEME = 2399;

export type Paket = {
  kod: PaketKodu;
  ad: string;
  hizmet: HizmetAdresi;
  /** TL; null ise teklif üzerine */
  fiyat: number | null;
  /** "...'dan başlayan" */
  baslangic?: boolean;
  /** TL/yıl; null ise teklif üzerine */
  yenileme: number | null;
  ozet: string;
  maddeler: string[];
  /** Pakette olmayanlar ya da fiyatı artıranlar: müşteri sonradan öğrenmesin */
  disinda?: { baslik: string; maddeler: string[] };
};

export const PAKETLER: Paket[] = [
  {
    kod: "tek-sayfa",
    ad: "Tek sayfa kurumsal site",
    hizmet: "kurumsal-site",
    fiyat: 9999,
    yenileme: YILLIK_YENILEME,
    ozet: "Yeni açılan ya da kendini kısaca tanıtmak isteyen işletmeler için, her şeyi tek sayfada anlatan site.",
    maddeler: [
      "Size özel tek sayfa tasarım",
      "Telefon, tablet ve bilgisayara uyumlu",
      "Hakkımızda, hizmetler, galeri ve iletişim bölümleri",
      "Tek dokunuşla arama ve WhatsApp düğmesi",
      "Google Haritalar konumu",
      "Temel SEO, site haritası ve paylaşım görseli",
      "SSL sertifikası (https)",
    ],
    disinda: {
      baslik: "Bu pakette yok",
      maddeler: ["Yönetim paneli: içeriği biz güncelleriz", "Birden çok sayfa", "Blog ve haber bölümü", "İkinci dil"],
    },
  },
  {
    kod: "kurumsal",
    ad: "Kurumsal site, tam paket",
    hizmet: "kurumsal-site",
    fiyat: 45000,
    yenileme: YILLIK_YENILEME,
    ozet: "Birden çok sayfası olan, içeriğini yönetim panelinden kendiniz değiştirdiğiniz, çok dilli kurumsal site.",
    maddeler: [
      "İhtiyaca göre çok sayfalı yapı",
      "Yönetim paneli: sayfa, metin ve görsel düzenleme",
      "Blog, haber ve referans bölümleri",
      "Teklif ve iletişim formları, gelen mesaj kutusu",
      "Türkçe, İngilizce ve istenen diğer diller",
      "Gelişmiş SEO, site haritası ve Search Console kurulumu",
      "Ziyaret istatistikleri",
      "WhatsApp, harita ve sosyal medya bağlantıları",
      "SSL sertifikası ve düzenli yedek",
    ],
    disinda: { baslik: "Bu pakette yok", maddeler: ["Sepet ve online ödeme: e-ticaret paketinde"] },
  },
  {
    kod: "e-ticaret",
    ad: "E-ticaret sitesi",
    hizmet: "e-ticaret",
    fiyat: 65000,
    yenileme: YILLIK_YENILEME,
    ozet: "Ürünlerinizi kendiniz yönettiğiniz panelli online mağaza: sepet, ödeme, sipariş ve kargo bir arada.",
    maddeler: [
      "Ürün, kategori ve varyant (renk, beden) yönetimi",
      "Stok takibi ve tükenen ürün uyarısı",
      "Sepet ve hızlı ödeme adımı",
      "iyzico ya da PayTR ile kartla ödeme",
      "Havale / EFT ve kapıda ödeme seçenekleri",
      "Kupon, indirim ve kampanya",
      "Sipariş paneli, durum ve kargo takip numarası",
      "Sipariş bildirimleri (e-posta, WhatsApp)",
      "Ürün sayfalarında SEO ve paylaşım görselleri",
      "Mesafeli satış ve KVKK sayfaları için taslak",
    ],
    disinda: {
      baslik: "Fiyata dahil değil",
      maddeler: [
        "Ödeme kuruluşunun (iyzico, PayTR) işlem kesintisi",
        "Üye işyeri hesabı ve ETBİS kaydı: işletmenizin adına açılır",
        "Pazaryeri ürün ve stok eşitlemesi: istenirse ayrıca kurulur",
      ],
    },
  },
  {
    kod: "qr-menu",
    ad: "QR menü",
    hizmet: "qr-menu",
    fiyat: 9999,
    baslangic: true,
    yenileme: YILLIK_YENILEME,
    ozet: "Restoran, kafe ve pastaneler için masadan okutulan dijital menü; fiyatları panelden anında değiştirirsiniz.",
    maddeler: [
      "Sınırsız ürün ve kategori",
      "Ürün fotoğrafları ve açıklamaları",
      "Porsiyona göre fiyat (1 porsiyon, 1,5 porsiyon gibi)",
      "Panelden anında fiyat ve ürün güncelleme",
      "Masalar için baskıya hazır QR kodlar",
      "Arama ve WhatsApp sipariş düğmeleri",
      "İşletmenizin logosu ve renkleri",
    ],
    disinda: {
      baslik: "Fiyatı artıranlar",
      maddeler: ["Birden çok dil", "Birden çok şube", "Masadan sipariş alma"],
    },
  },
  {
    kod: "otomasyon",
    ad: "Özel yazılım ve otomasyon",
    hizmet: "ozel-yazilim",
    fiyat: null,
    yenileme: null,
    ozet: "Sipariş, fatura, randevu, bildirim ve üretim takibi gibi tekrar eden işler için kurulan özel yazılım. Fiyat, bağlanacak sistemlere göre belirlenir.",
    maddeler: [
      "WhatsApp, SMS ve e-posta bildirimleri",
      "Muhasebe, e-fatura ve ERP bağlantısı",
      "Pazaryeri ürün ve stok eşitleme",
      "Üretim takibi, iş emirleri ve stok sayımı",
      "Size özel yönetim panelleri ve raporlar",
      "Mevcut sitenize ya da programınıza eklenebilir",
    ],
  },
  {
    kod: "mobil",
    ad: "Mobil uygulama",
    hizmet: "mobil-uygulama",
    fiyat: null,
    yenileme: null,
    ozet: "iOS ve Android için uygulama, mağaza yayını ve arkasındaki yönetim paneli. Fiyat, özelliklere göre belirlenir.",
    maddeler: [
      "iPhone ve Android için tek kod tabanı",
      "App Store ve Google Play yayın süreci",
      "Üyelik, bildirim, harita ve kamera",
      "Uygulama içi abonelik ve ödeme",
      "Yönetim paneli ve API",
      "Yayından sonra güncelleme ve sürüm takibi",
    ],
    disinda: {
      baslik: "Mağazalara ödenen",
      maddeler: ["Apple geliştirici hesabı: yılda 99 USD", "Google Play geliştirici hesabı: bir kez 25 USD"],
    },
  },
];

/** Yıllık yenilemeye dahil olanlar (fiyatlar sayfası). */
export const YENILEMEYE_DAHIL = [
  "Sunucu (barındırma) ve trafik",
  "SSL sertifikasının yenilenmesi",
  "Güvenlik ve yazılım güncellemeleri",
  "Yedekleme",
  "Erişim kesintisi izleme",
  "Küçük metin ve görsel değişiklikleri için destek",
];

export function paketBul(kod: PaketKodu) {
  return PAKETLER.find((p) => p.kod === kod)!;
}

const tl = new Intl.NumberFormat("tr-TR");
/** 9999 → "₺9.999" */
export function fiyatYaz(tutar: number) {
  return `₺${tl.format(tutar)}`;
}

// Fiyatlar KDV hariç; görünen her fiyatın yanına "+KDV" yazılır (Yusuf, 22 Ekim 2026).
export const KDV_EKI = "+KDV";

/** Fiyatın arkasındaki ek: "+KDV", başlangıç fiyatında "+KDV'den" (ek "KDV" ile bittiği için "'den"). */
export function kdvEki(baslangic = false) {
  return baslangic ? `${KDV_EKI}'den` : KDV_EKI;
}

/** 9999 → "₺9.999 +KDV"; başlangıç fiyatında "₺9.999 +KDV'den". Arada kırılmaz boşluk: ikisi ayrı satıra düşmez. */
export function kdvHaricYaz(tutar: number, baslangic = false) {
  return `${fiyatYaz(tutar)} ${kdvEki(baslangic)}`;
}

/** Paketin fiyatı metin olarak: "₺65.000 +KDV" (fiyatlar metinlere elle yazılmaz). */
const paketFiyati = (kod: PaketKodu) => kdvHaricYaz(paketBul(kod).fiyat!, paketBul(kod).baslangic);

// Kaynaklar (17 Aralık 2026'da okundu):
// - Google'ın tarama süresi ("birkaç günden birkaç haftaya"): developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
// - Apple Developer Program yıllık 99 USD: developer.apple.com/support/enrollment
// - Google Play tek seferlik 25 USD kayıt ücreti: support.google.com/googleplay/android-developer/answer/6112435
export const HIZMETLER: Hizmet[] = [
  {
    kod: "eticaret",
    adres: "e-ticaret",
    ad: "E-ticaret sitesi",
    kisaAd: "E-ticaret sitesi",
    baslik: "Gece yarısı da satış yapan mağaza.",
    metin:
      "Ürün, sepet, ödeme ve kargo tek yerde. Müşteriniz telefondan birkaç dokunuşla sipariş verir, siz siparişi panelden anında görürsünüz.",
    maddeler: [
      "iyzico ya da PayTR ile kartla ödeme",
      "Varyant, stok ve kampanya yönetimi",
      "Sipariş, kargo ve iade takibi",
      "Ürünleri kendiniz eklediğiniz panel",
    ],
    ustBaslik: "E-ticaret sitesi yaptırma",
    sayfaBasligi: "Uyurken de satan mağaza.",
    sayfaMetni:
      "Ürünlerinizi kendiniz eklediğiniz, kartla ödeme alan, siparişi ve kargoyu tek panelden yönettiğiniz e-ticaret sitesi.",
    seoBasligi: "E-ticaret Sitesi Yaptırma ve Fiyatı",
    seoAciklamasi: `Kendi alan adınızda satan online mağaza: ürün ve stok paneli, iyzico ya da PayTR ile kartla ödeme, kargo takibi. ${paketFiyati("e-ticaret")}, Türkiye geneli.`,
    nedir: {
      baslik: "E-ticaret sitesi nedir, kimler yaptırmalı?",
      paragraflar: [
        "E-ticaret sitesi, ürünlerinizi kendi alan adınızda satan online mağazadır: müşteri ürünü seçer, sepete ekler, kartla, havaleyle ya da kapıda öder; sipariş yönetim panelinize düşer. Pazaryerinden farkı, mağazanın, müşteri listesinin ve kampanyaların sizin elinizde olması ve satış başına pazaryeri komisyonu ödememenizdir. Kartla ödemede yalnız ödeme kuruluşunun (iyzico, PayTR) kesintisi kalır.",
        "Kendi ürününü üreten markalar, butik mağazalar, baskı ve promosyon işletmeleri ve pazaryerinin yanında kendi sitesini de açmak isteyenler için kurulur. Türkiye'nin neresinde olursanız olun iş uzaktan yürür: görüşmeler telefonla ya da görüntülü yapılır, tasarım bağlantıyla onayınıza gelir, ürünleriniz panelden ya da gönderdiğiniz tablodan yüklenir.",
      ],
    },
    kimlerIcin: ["Üretici markalar", "Butik mağazalar", "Baskı ve promosyon", "Pazaryerinden kendi sitesine geçenler"],
    ozellikler: [
      {
        baslik: "Ürün ve stok",
        maddeler: [
          "Sınırsız ürün ve kategori",
          "Renk, beden gibi varyantlar",
          "Stok takibi, tükenen ürün uyarısı",
          "Toplu fiyat güncelleme",
        ],
      },
      {
        baslik: "Ödeme ve sepet",
        maddeler: [
          "iyzico ya da PayTR ile kartla ödeme",
          "Havale / EFT ve kapıda ödeme",
          "Kupon, indirim ve kampanya",
          "Ücretsiz kargo eşiği",
        ],
      },
      {
        baslik: "Sipariş ve kargo",
        maddeler: [
          "Sipariş paneli ve durum takibi",
          "Kargo takip numarası müşteriye gider",
          "Sipariş bildirimleri (e-posta, WhatsApp)",
          "İade ve iptal kayıtları",
        ],
      },
      {
        baslik: "Bulunurluk",
        maddeler: [
          "Ürün sayfalarında SEO",
          "Paylaşım görselleri",
          "Site haritası ve Search Console",
          "Telefonda hızlı açılan sayfalar",
        ],
      },
    ],
    paketler: ["e-ticaret"],
    fiyatNotu: "Sınırsız ürün ve kategori, panel ve ödeme içinde",
    okumalar: ["e-ticaret-sitesi-kurmak-icin-gerekenler", "e-ticaret-sitesi-maliyeti"],
    referanslar: ["dijitalbaskimerkezim", "nfcqrkartim"],
    sss: [
      {
        soru: "Kartla ödeme için ne gerekiyor?",
        cevap:
          "iyzico ya da PayTR'de işletmeniz adına bir üye işyeri hesabı açılması gerekir. Başvuruyu birlikte yaparız; para doğrudan sizin hesabınıza geçer.",
      },
      {
        soru: "Ürünleri kim yükleyecek?",
        cevap:
          "Panelden kendiniz ekleyebilirsiniz. İlk ürünlerinizi bir tablo hâlinde gönderirseniz yayına alırken biz yükleriz.",
      },
      {
        soru: "Pazaryerlerinde de satıyorum, ikisi birlikte olur mu?",
        cevap: "Olur. Trendyol ya da Hepsiburada ile ürün ve stok eşitlemesi özel yazılım işi olarak ayrıca kurulur.",
      },
      {
        soru: "Satışa başlamak için hangi kayıtlar gerekir?",
        cevap:
          "Vergi kaydı olan bir işletme ve satışa başlamadan önce ETBİS kaydı gerekir. Sitede ön bilgilendirme formu, mesafeli satış sözleşmesi, iade koşulları ve KVKK aydınlatma metni bulunmalıdır; paketimizde bu sayfaların taslağı var. Ayrıntılı liste ve resmi kaynaklar [e-ticaret sitesi kurmak için gerekenler](/rehber/e-ticaret-sitesi-kurmak-icin-gerekenler) yazısında.",
      },
      {
        soru: "Abonelikli hazır mağaza altyapısından farkı ne?",
        cevap: `Hazır mağaza altyapılarında abonelik ücreti ödenir ve tasarım çoğunlukla temalarla sınırlıdır. Bizde site bir kez ödenir; yıllık yenileme (${kdvHaricYaz(YILLIK_YENILEME)}) sunucu, SSL, güncelleme ve yedeği kapsar. Tasarım ve özellikler işletmenize göre yapılır.`,
      },
    ],
  },
  {
    kod: "kurumsal",
    adres: "kurumsal-site",
    ad: "Kurumsal web sitesi",
    kisaAd: "Kurumsal site",
    baslik: "Firmanızı ilk bakışta doğru anlatan site.",
    metin:
      "Hazır tema yerine size göre çizilen, telefonda hızlı açılan, teknik SEO'su baştan yapılan bir site. Tam pakette metinleri ve görselleri panelden kendiniz değiştirirsiniz.",
    maddeler: [
      "Sektörünüze göre sıfırdan tasarım",
      "Teknik SEO ve site haritası",
      "Tam pakette Türkçe, İngilizce ve başka diller",
      "Tam pakette teklif ve iletişim formları",
    ],
    ustBaslik: "Kurumsal web sitesi yaptırma",
    sayfaBasligi: "İlk bakışta güven veren site.",
    sayfaMetni:
      "Tek sayfalık bir tanıtım sitesinden yönetim panelli, çok dilli kurumsal siteye kadar. Firmanızı doğru anlatan, telefonda hızlı açılan, teknik SEO'su baştan yapılan bir site.",
    seoBasligi: "Kurumsal Web Sitesi Yaptırma ve Fiyatları",
    seoAciklamasi: `Sektörünüze göre sıfırdan tasarlanan, telefonda hızlı açılan site. Tek sayfa ${paketFiyati("tek-sayfa")}, yönetim panelli tam paket ${paketFiyati("kurumsal")}.`,
    nedir: {
      baslik: "Kurumsal web sitesi ne işe yarar?",
      paragraflar: [
        "Kurumsal web sitesi, firmanızı, hizmetlerinizi ya da ürünlerinizi, referanslarınızı ve iletişim bilgilerinizi anlatan sitedir. Sizi ilk kez duyan biri genellikle önce adınızı ya da işinizi internette arar; karşısına çıkan site, arayıp aramayacağına ya da teklif isteyip istemeyeceğine karar verdiği ilk izlenimdir. Bu yüzden telefonda hızlı açılmalı, ne yaptığınızı ilk ekranda söylemeli ve aranan kelimelerle bulunmalıdır.",
        "İki yol var: her şeyi tek sayfada anlatan, içeriğini bizim güncellediğimiz tek sayfa site ya da istediğiniz kadar sayfası, yönetim paneli, blogu ve çok dili olan tam paket. İkisinde de hazır tema kullanılmaz, tasarım sektörünüze göre çizilir. Türkiye'nin her yerinden çalışıyoruz; görüşmeler telefonla ya da görüntülü yapılır.",
      ],
    },
    kimlerIcin: ["Üretim ve sanayi", "Klinik ve ofisler", "Restoran ve kafeler", "Hizmet işletmeleri"],
    ozellikler: [
      {
        baslik: "Tasarım",
        maddeler: [
          "Hazır tema yok, size göre çizilir",
          "Telefon, tablet ve bilgisayara uyumlu",
          "Kurumsal renk ve yazı düzeni",
          "Fotoğraf ve galeri düzenlemesi",
        ],
      },
      {
        baslik: "Yönetim paneli",
        maddeler: [
          "Sayfa, metin ve görsel düzenleme",
          "Blog, haber ve referanslar",
          "Gelen form mesajları",
          "Teknik bilgi gerekmez",
        ],
      },
      {
        baslik: "Google'da bulunmak",
        maddeler: [
          "Başlıklar, açıklamalar ve site haritası",
          "Search Console ve işletme profili bağlantısı",
          "Paylaşım görselleri",
          "Hızlı açılan sayfalar",
        ],
      },
      {
        baslik: "İletişim",
        maddeler: [
          "Teklif ve iletişim formları",
          "WhatsApp ve tek dokunuşla arama",
          "Google Haritalar konumu",
          "Çok dilli sayfalar",
        ],
      },
    ],
    paketler: ["tek-sayfa", "kurumsal"],
    fiyatNotu: `Tek sayfa. Panelli tam paket ${paketFiyati("kurumsal")}`,
    okumalar: ["web-sitesi-fiyatlari-neye-gore-degisir", "uretici-firma-web-sitesi"],
    referanslar: ["ayyildizrobotics"],
    sss: [
      {
        soru: "Tek sayfa ile tam paket arasındaki fark ne?",
        cevap:
          "Tek sayfa site işletmenizi tek, uzun bir sayfada anlatır ve içeriği biz güncelleriz. Tam pakette istediğiniz kadar sayfa, yönetim paneli, blog ve çok dil vardır; içeriği kendiniz değiştirirsiniz.",
      },
      {
        soru: "Tek sayfayla başlayıp sonra büyütebilir miyim?",
        cevap:
          "Evet. Tek sayfa site, ileride tam pakete geçerken yeni tasarımın temeli olur; aradaki fark üzerinden ilerleriz.",
      },
      {
        soru: "Mevcut sitemin Google sıralaması kaybolur mu?",
        cevap:
          "Adresi değişen sayfaları yenilerine kalıcı yönlendiririz, çok ziyaret alanların başlığını ve metnini koruruz. Sıralama geçişte birkaç hafta oynayabilir. Ayrıntısı [site yenileme yazısında](/rehber/web-sitesi-yenileme).",
      },
      {
        soru: "Kurumsal web sitesi fiyatı neye göre değişir?",
        cevap: `Sayfa sayısına, yönetim paneli ve çok dil isteyip istemediğinize, içeriği kimin hazırlayacağına göre. Tek sayfa site ${paketFiyati("tek-sayfa")}, tam paket ${paketFiyati("kurumsal")}; paketin dışında kalan istekler için yazılı teklif verilir, teklifte olmayan bir kalem sonradan faturaya eklenmez.`,
      },
      {
        soru: "Site yayına girince Google'da ne zaman görünür?",
        cevap:
          "Yayından sonra site haritası Search Console'a gönderilir. Google'a göre taramanın tamamlanması birkaç günden birkaç haftaya kadar sürebilir. Sıralama ise rekabete, içeriğe ve sitenin geçmişine bağlıdır; hiç kimse belirli bir sırayı garanti edemez.",
      },
    ],
  },
  {
    kod: "qrmenu",
    adres: "qr-menu",
    ad: "QR menü",
    kisaAd: "QR menü",
    baslik: "Masadaki kod, telefondaki menü.",
    metin:
      "Müşteri masadaki QR kodu okutur, menünüz telefonunda açılır. Fiyatı panelden değiştirirsiniz; menüyü yeniden bastırmanız gerekmez.",
    maddeler: [
      "Kategoriler, fotoğraflar ve porsiyonlar",
      "Panelden anında fiyat güncelleme",
      "Telefonla ve WhatsApp'tan sipariş",
      "Birden çok dil (fiyatı artırır)",
    ],
    ustBaslik: "QR menü sistemi",
    sayfaBasligi: "Masadaki kod, telefondaki menü.",
    sayfaMetni:
      "Restoran, kafe ve pastaneler için dijital menü. Müşteri okutur, menü açılır; fiyatı panelden değiştirirsiniz, kod aynı kalır.",
    seoBasligi: "QR Menü Sistemi ve Fiyatları: Restoran ve Kafe",
    seoAciklamasi: `Masadan okutulan dijital menü: kategoriler, fotoğraflar, porsiyon fiyatları, panelden anında güncelleme, baskıya hazır kodlar. Fiyatı: ${paketFiyati("qr-menu")}.`,
    nedir: {
      baslik: "QR menüyle masada ne değişir?",
      paragraflar: [
        "QR menü, müşterinin masadaki kodu telefonunun kamerasıyla okutup menünüzü tarayıcıda açtığı dijital menüdür; uygulama indirmek gerekmez. Fiyatı, fotoğrafı ya da tükenen ürünü panelden değiştirirsiniz; değişiklik aynı kodla açılan menüde hemen görünür, menüyü yeniden bastırmazsınız.",
        "Restoran, kafe, pastane ve otel işletmeleri için logonuz ve renklerinizle kurulur; isterseniz birden çok dilde ve telefonla ya da WhatsApp'tan sipariş düğmesiyle. Masalar için kodlar baskıya hazır teslim edilir. Türkiye'nin her yerine uzaktan kurulur: ürün listenizi ve fotoğraflarınızı gönderirsiniz, menü bağlantıyla onayınıza gelir.",
      ],
    },
    kimlerIcin: ["Restoranlar", "Kafeler", "Pastaneler", "Otel ve plaj işletmeleri"],
    ozellikler: [
      {
        baslik: "Menü",
        maddeler: [
          "Kategoriler ve ürün sıralaması",
          "Ürün fotoğrafları ve açıklamaları",
          "Porsiyona göre fiyat",
          "Günün önerisi ve tükendi işareti",
        ],
      },
      {
        baslik: "Panel",
        maddeler: [
          "Fiyatı anında değiştirme",
          "Ürün ekleme, gizleme, sıralama",
          "Telefondan da kullanılır",
          "Kod değişmez, yeniden baskı yok",
        ],
      },
      {
        baslik: "Masada",
        maddeler: [
          "Baskıya hazır QR kodlar",
          "İşletmenizin logosu ve renkleri",
          "Arama ve WhatsApp sipariş düğmesi",
          "Birden çok dil (fiyatı artırır)",
        ],
      },
    ],
    paketler: ["qr-menu"],
    fiyatNotu: "Sınırsız ürün. Dil, şube ve masadan sipariş artırır",
    okumalar: ["qr-menu-zorunlu-mu", "qr-menu-nedir-nasil-calisir"],
    referanslar: ["emrepide", "nfcqrkartim"],
    sss: [
      {
        soru: "Fiyatı değiştirince QR kodu yeniden bastırmam gerekir mi?",
        cevap:
          "Hayır. Kod menünün adresini taşır; panelden değiştirdiğiniz fiyat aynı kodla açılan menüde hemen görünür.",
      },
      {
        soru: "QR menü fiyatı neden ₺9.999'dan başlıyor?",
        cevap:
          "Başlangıç fiyatı tek şube ve tek dilde bir menü içindir; ürün sayısında sınır yoktur. Birden çok dil, birden çok şube ya da masadan sipariş istenince fiyat artar; tutarı işe başlamadan yazılı söyleriz.",
      },
      {
        soru: "Müşterinin uygulama indirmesi gerekir mi?",
        cevap: "Hayır. Telefonun kamerasıyla okutmak yeterli; menü tarayıcıda açılır.",
      },
      {
        soru: "QR menü varken basılı fiyat listesi de gerekir mi?",
        cevap:
          "Evet. Fiyat Etiketi Yönetmeliği'ne göre lokanta, restoran, kafe ve pastanelerde giriş kapısına fiyat listesi konur. Masalardaki liste karekodla gösterilebilir, ama müşteri isterse listeyi ayrıca vermeniz gerekir. Ayrıntılar ve kaynaklar [QR menü zorunlu mu?](/rehber/qr-menu-zorunlu-mu) yazısında.",
      },
      {
        soru: "Menü birden çok dilde olur mu?",
        cevap:
          "Olur. Ürün adları ve açıklamaları istediğiniz dillerde girilir, müşteri menüde dilini seçer. Çok dilli menüde fiyat, dil sayısına göre başlangıç fiyatının üstüne çıkar.",
      },
    ],
  },
  {
    kod: "otomasyon",
    adres: "ozel-yazilim",
    ad: "Özel yazılım ve otomasyon",
    kisaAd: "Özel yazılım",
    baslik: "Tekrar eden işi yazılıma devredin.",
    metin:
      "Sipariş gelince stok düşsün, fatura kesilsin, kargo etiketi çıksın, müşteriye WhatsApp'tan haber gitsin; atölyede iş emri açılsın, rapor kendiliğinden gelsin. Siz yalnız sonucu görün.",
    maddeler: [
      "WhatsApp, SMS ve e-posta bildirimleri",
      "Muhasebe, e-fatura ve ERP bağlantısı",
      "Üretim takibi, iş emirleri ve stok sayımı",
      "Size özel yönetim panelleri ve raporlar",
    ],
    ustBaslik: "Özel yazılım yaptırma ve iş otomasyonu",
    sayfaBasligi: "Tekrar eden işi yazılıma devredin.",
    sayfaMetni:
      "Her gün elle yaptığınız işleri birbirine bağlayan özel yazılım: sipariş, fatura, kargo, randevu ve bildirimlerden üretim takibine; mevcut sistemlerinize eklenir, kendiliğinden yürür.",
    seoBasligi: "Özel Yazılım Yaptırma ve İş Otomasyonu",
    seoAciklamasi:
      "Sipariş, fatura, kargo ve WhatsApp bildirimlerini birbirine bağlayan, üretim ve stok takibi yapan, ERP ve muhasebeye bağlanan size özel yazılım. Fiyat teklifle.",
    nedir: {
      baslik: "Özel yazılım nedir, ne zaman gerekir?",
      paragraflar: [
        "Özel yazılım, hazır programların karşılamadığı ya da birkaç program arasında elle taşınan işler için işletmenize göre yazılan yazılımdır. Çoğu zaman sıfırdan büyük bir sistem değildir, var olanları birbirine bağlayan akışlardır: sipariş gelince stok düşer, fatura kesilir, müşteriye WhatsApp'tan haber gider, gün sonunda rapor e-postanıza gelir.",
        "Gerekip gerekmediğini anlamanın kısa yolu şu: her gün aynı bilgiyi bir yerden alıp başka bir yere elle yazıyorsanız ya da aynı tabloyu her hafta yeniden dolduruyorsanız, o iş yazılıma devredilebilir. İhtiyacı dinler, bağlanacak sistemlere bakar ve yazılı fiyat veririz; iş Türkiye'nin her yerinden uzaktan yürür.",
      ],
    },
    kimlerIcin: ["E-ticaret siteleri", "Üretim ve atölyeler", "Randevulu işletmeler", "Ofis ve muhasebe işleri"],
    ozellikler: [
      {
        baslik: "Üretim ve stok",
        maddeler: [
          "İş emirleri ve üretim takibi",
          "Barkod / QR ile stok sayımı",
          "Vardiya, makine ve fire raporları",
          "Mevcut ERP ve muhasebeye bağlantı",
        ],
      },
      {
        baslik: "Bildirimler",
        maddeler: [
          "WhatsApp, SMS ve e-posta",
          "Sipariş ve kargo durumları",
          "Randevu hatırlatmaları",
          "Size ve ekibinize anlık uyarı",
        ],
      },
      {
        baslik: "Bağlantılar",
        maddeler: [
          "Muhasebe ve e-fatura",
          "Pazaryeri ürün ve stok eşitleme",
          "Kargo firmaları",
          "Google Takvim ve E-Tablolar",
        ],
      },
      {
        baslik: "Raporlar",
        maddeler: [
          "Günlük, haftalık satış özetleri",
          "Stok ve sipariş raporları",
          "E-posta ya da WhatsApp ile gönderim",
          "Elle tablo doldurmaya son",
        ],
      },
    ],
    paketler: ["otomasyon"],
    fiyatNotu: "Bağlanacak sistemlere göre yazılı fiyat",
    okumalar: ["ozel-yazilim-yaptirmak", "uretici-firma-web-sitesi"],
    sss: [
      {
        soru: "Özel yazılımın fiyatı neden yazmıyor?",
        cevap:
          "Her akış farklı sistemlere bağlanır; birkaç bildirim ile muhasebe ve pazaryeri bağlantısı aynı iş değildir. İhtiyacı dinledikten sonra yazılı fiyat veririz.",
      },
      {
        soru: "Mevcut siteme ya da programıma eklenebilir mi?",
        cevap:
          "Çoğu zaman evet. Sitenizin, muhasebe programınızın ya da ERP'nizin dışa açık bir bağlantısı varsa ona bağlanırız; yoksa dosya alışverişiyle (Excel, CSV) de kurulabilir. Önce altyapıya bakar, eklenebilecek akışları birlikte belirleriz.",
      },
      {
        soru: "Yalnız web mi, telefon uygulaması da olur mu?",
        cevap:
          "Akışlar tarayıcıda çalışan panellerle kurulur; telefonda da kullanılır, barkod okuma gibi işler telefonun kamerasıyla yapılır. Mağazadan indirilen ayrı bir uygulama gerekiyorsa (bildirim, çevrimdışı çalışma, abonelik) onu da yaparız: [mobil uygulama hizmeti](/hizmetler/mobil-uygulama).",
      },
      {
        soru: "Hazır program varken neden özel yazılım?",
        cevap:
          "Hazır program işinizin çoğunu görüyorsa onu kullanmaya devam edin; özel yazılım çoğu zaman onun yerine değil yanına kurulur. Hazır programın yapamadığı ya da programlar arasında elle taşınan işler, size özel küçük akışlarla kendiliğinden yürür hâle gelir.",
      },
      {
        soru: "Nasıl başlıyoruz?",
        cevap:
          "Önce bir görüşmede bugün elle yaptığınız işleri ve kullandığınız programları konuşuruz. Bağlanacak sistemlere baktıktan sonra hangi akışların kurulacağını ve fiyatını yazılı olarak veririz; onaydan sonra akışlar tek tek kurulur ve sizinle birlikte denenir.",
      },
    ],
  },
  {
    // Referans: PatiSkor, App Store id6777159876 (mağaza kaydı 22 Ekim 2026'da okundu)
    kod: "mobil",
    adres: "mobil-uygulama",
    ad: "Mobil uygulama",
    kisaAd: "Mobil uygulama",
    baslik: "Mağazada yayınlanan, cepte duran uygulama.",
    metin:
      "iPhone ve Android için tek kod tabanıyla yazılan, App Store ve Google Play'de yayınlanan uygulama: üyelik, bildirim, harita, kamera, abonelik; arkasında yönetim paneli ve API.",
    maddeler: [
      "App Store ve Google Play'de yayın",
      "Üyelik, bildirim, harita ve kamera",
      "Uygulama içi abonelik (Apple ve Google)",
      "Yönetim paneli ve API ile birlikte",
    ],
    ustBaslik: "Mobil uygulama yaptırma",
    sayfaBasligi: "Mağazada yayınlanan, cepte duran uygulama.",
    sayfaMetni:
      "iPhone ve Android için tek kod tabanıyla yazılan, App Store ve Google Play'de yayınlanan mobil uygulamalar: üyelik, bildirim, harita, kamera, abonelik ve yapay zekâ destekli özellikler; arkasında yönetim paneli ve API.",
    seoBasligi: "Mobil Uygulama Yaptırma: iOS ve Android",
    seoAciklamasi:
      "iPhone ve Android için tek kod tabanıyla yazılan uygulama: App Store ve Google Play yayını, bildirim, abonelik, yönetim paneli ve API. Fiyat teklifle.",
    nedir: {
      baslik: "Mobil uygulama mı, mobil uyumlu site mi?",
      paragraflar: [
        "Mobil uygulama, App Store ya da Google Play'den indirilip telefona kurulan yazılımdır; mobil uyumlu site ise tarayıcıda açılır, kurulum istemez. Anlık bildirim göndermek, çevrimdışı çalışmak, kamerayı ve konumu sık kullanmak ya da uygulama içi abonelik satmak istiyorsanız uygulama doğru seçimdir. Amacınız tanıtım ve satışsa çoğu zaman iyi bir site yeter.",
        "Uygulamaları iPhone ve Android için tek kod tabanıyla yazarız; iki mağazaya aynı sürüm gider, arkasında yönetim paneli ve API bulunur. Mağaza hesapları sizin adınıza açılır, uygulama sizin adınızla yayınlanır. Görüşmeler Türkiye'nin her yerinden uzaktan yapılır.",
      ],
    },
    kimlerIcin: [
      "Abonelikli hizmetler",
      "Sadakat ve kampanya uygulamaları",
      "Randevu ve saha takibi",
      "İçerik ve ürün platformları",
    ],
    ozellikler: [
      {
        baslik: "Uygulama",
        maddeler: [
          "iPhone ve Android için tek kod tabanı",
          "Üyelik ve giriş (telefon, e-posta, Apple, Google)",
          "Anlık bildirimler ve hatırlatmalar",
          "Çevrimdışı çalışma ve eşitleme",
        ],
      },
      {
        baslik: "Mağaza ve gelir",
        maddeler: [
          "App Store ve Google Play yayın süreci",
          "Uygulama içi abonelik: aylık, yıllık",
          "Ücretsiz ve premium planlar",
          "Mağaza görselleri ve açıklaması",
        ],
      },
      {
        baslik: "Arka plan",
        maddeler: [
          "Yönetim paneli ve API",
          "Harita, kamera ve yapay zekâ bağlantıları",
          "Kullanım ve çökme raporları",
          "Güncelleme ve sürüm yönetimi",
        ],
      },
    ],
    paketler: ["mobil"],
    fiyatNotu: "Ekranlara ve özelliklere göre yazılı fiyat",
    okumalar: ["mobil-uygulama-yaptirmak", "ozel-yazilim-yaptirmak"],
    referanslar: ["patiskor"],
    sss: [
      {
        soru: "Hem iPhone hem Android'de çalışır mı?",
        cevap:
          "Evet. Uygulama tek kod tabanıyla yazılır; iki mağazaya da aynı sürüm gider. İsterseniz önce birinde yayınlanıp diğeri sonra eklenebilir.",
      },
      {
        soru: "Mağazaya kim yükler, uygulama kimin adına yayınlanır?",
        cevap:
          "Apple ve Google geliştirici hesapları sizin adınıza açılır; Apple'ın yıllık, Google Play'in tek seferlik kayıt ücretini mağazalara siz ödersiniz. Yayın sürecini, görselleri ve açıklamayı biz hazırlarız; uygulama sizin hesabınızda, sizin adınızla yayınlanır.",
      },
      {
        soru: "Abonelik ya da ücretli özellik satabilir miyim?",
        cevap:
          "Evet. App Store ve Google Play'in uygulama içi abonelik sistemi kurulur; ücretler mağaza üzerinden tahsil edilir, ücretsiz ve premium planlar ayrılır.",
      },
      {
        soru: "Mobil uygulama fiyatı neye göre değişir?",
        cevap:
          "Ekran sayısına, üyelik, bildirim, ödeme ve abonelik gibi özelliklere, arkasında yönetim paneli gerekip gerekmediğine ve hangi sistemlere bağlanacağına göre. Bu yüzden sabit paket yerine ihtiyacı dinledikten sonra yazılı fiyat veririz.",
      },
    ],
  },
];

/** Cevaplardaki "[metin](/yol)" bağlantılarının düz hâli (yapılandırılmış veri için) */
export const duzMetin = (metin: string) => metin.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");

export function hizmetBul(adres: string) {
  return HIZMETLER.find((h) => h.adres === adres);
}

export type Referans = {
  kod: string;
  ad: string;
  alanAdi: string;
  /** Bağlantı listelerinde alan adı yerine gösterilecek kısa ad (alan adı geçici bir demo adresiyse). */
  gosterim?: string;
  adres: string;
  tur: string;
  /** Şehir; mağazadaki bir uygulama için yazılmaz. */
  sehir?: string;
  ozet: string;
  maddeler: string[];
  /** Öne çıkan sayı (sitedeki bilgiden). */
  sayi?: { deger: number; onEk?: string; sonEk?: string; aciklama: string };
  /** İşin hangi hizmetten olduğu: karonun zemin rengi ve hizmet sayfasındaki yeri. */
  hizmet: HizmetKodu;
  /**
   * Ekran görüntüleri (public/isler): dosyanın uzantısız ve boysuz yolu, boyları EkranGorseli.tsx bilir. Web sitesinde
   * masaüstü ve telefon, mobil uygulamada mağazadaki telefon ekranları.
   */
  masaustu?: string;
  telefon?: { yol: string; aciklama: string };
  uygulama?: { yol: string; aciklama: string }[];
};

export const REFERANSLAR: Referans[] = [
  {
    kod: "dijitalbaskimerkezim",
    hizmet: "eticaret",
    ad: "Dijital Baskı Merkezim",
    alanAdi: "dijitalbaskimerkezim.com",
    adres: "https://dijitalbaskimerkezim.com",
    tur: "E-ticaret",
    ozet: "Promosyon ürünleri, UV, DTF ve dijital baskı için online mağaza. Müşteri logosunu yükler, ürünün üzerinde görür, fiyatı teklif beklemeden öğrenir.",
    maddeler: [
      "Logonuzla deneyin: ürün üzerinde önizleme",
      "Adet seçince anında fiyat",
      "iyzico ve 3D Secure ile ödeme",
      "Kargo takibi ve aynı gün kargo bilgisi",
    ],
    masaustu: "/isler/dijitalbaskimerkezim-masaustu",
    telefon: { yol: "/isler/dijitalbaskimerkezim-telefon", aciklama: "Dijital Baskı Merkezim'in telefondaki görünümü" },
  },
  {
    // Yusuf'un kendi ürünü ve sitesi (Projeler/nfcqrkartim; 2 Ekim 2026). Kendi alan adı henüz alınmadı; 27 Aralık 2026'dan beri fanussoft alt adresinde.
    kod: "nfcqrkartim",
    hizmet: "eticaret",
    ad: "NFC QR Kartım",
    alanAdi: "nfcqrkartim.fanussoft.com",
    gosterim: "nfcqrkartim",
    adres: "https://nfcqrkartim.fanussoft.com",
    tur: "Kendi ürünümüz: stand ve satış sitesi",
    ozet: "İşletmelerin kasasına konan NFC ve dinamik QR'lı pleksi standlar (Google yorum, Instagram takip) için ürün ve satış sitesi: sepet, ödeme, sipariş takibi ve yönetim paneli.",
    maddeler: [
      "NFC ve dinamik QR: tek dokunuşla yorum ya da takip",
      "Kutu içeriği, kurulum ve ölçüler ürün sayfasında",
      "Sipariş takibi, stok ve kargo yönetim paneli",
      "Kod değişmez; yönlendirme panelden güncellenir",
    ],
    masaustu: "/isler/nfcqrkartim-masaustu",
    telefon: { yol: "/isler/nfcqrkartim-telefon", aciklama: "NFC QR Kartım'ın telefondaki görünümü" },
  },
  {
    kod: "ayyildizrobotics",
    hizmet: "kurumsal",
    ad: "Ayyıldız Robotics",
    alanAdi: "ayyildizrobotics.com",
    adres: "https://ayyildizrobotics.com",
    tur: "Kurumsal site ve parça kataloğu",
    ozet: "Membran pres yedek parça ve CNC hassas torna üreticisi için kurumsal site ve ölçü şemalı parça kataloğu. Fiyatlar onaylı firma üyelerine açılır.",
    maddeler: [
      "335 parça ailesi, ölçü şemasıyla",
      "Varyant tabloları ve kategori gezinmesi",
      "Türkçe, İngilizce ve Almanca",
      "Çizime göre üretim için teklif formu",
    ],
    sayi: { deger: 3297, aciklama: "varyant katalogda" },
    masaustu: "/isler/ayyildizrobotics-masaustu",
    telefon: { yol: "/isler/ayyildizrobotics-telefon", aciklama: "Ayyıldız Robotics'in telefondaki görünümü" },
  },
  {
    kod: "emrepide",
    hizmet: "qrmenu",
    ad: "Emre Pide Salonu",
    alanAdi: "emrepide.com.tr",
    adres: "https://emrepide.com.tr",
    tur: "Kurumsal site ve QR menü",
    ozet: "25 yılı aşkın süredir çalışan taş fırın pide salonu için site, blog ve masadan okutulan QR menü. Müşteri menüden seçer, telefonla ya da WhatsApp'tan sipariş verir.",
    maddeler: [
      "QR menü: menu.emrepide.com.tr",
      "Porsiyona göre fiyatlar ve kategoriler",
      "Telefonla ve WhatsApp'tan sipariş",
      "Blog ve sıkça sorulan sorular",
    ],
    sayi: { deger: 40, sonEk: "+", aciklama: "çeşit ürün menüde" },
    masaustu: "/isler/emrepide-masaustu",
    telefon: { yol: "/isler/emrepide-menu-telefon", aciklama: "Emre Pide'nin QR menüsü telefonda" },
  },
  {
    // Kaynak: App Store kaydı id6777159876 (22 Ekim 2026): PatiSkor 1.0.2, ücretsiz + Premium abonelik, iOS 15.5+;
    // açıklama ve ekran görüntüleri mağazadan. Ahmet'in (ortak) uygulaması.
    kod: "patiskor",
    hizmet: "mobil",
    ad: "PatiSkor",
    alanAdi: "apps.apple.com",
    gosterim: "PatiSkor (App Store)",
    adres: "https://apps.apple.com/tr/app/patiskor/id6777159876",
    tur: "Mobil uygulama · App Store",
    ozet: "Kedi ve köpek sahipleri için yapay zekâ destekli sağlık uygulaması: sağlık puanı, aşı, ilaç ve tahlil kayıtları, kilo grafiği, hatırlatmalar, yakındaki veterinerler. Ücretsiz plan ve Premium abonelik.",
    maddeler: [
      "App Store'da yayında (iOS 15.5 ve üstü)",
      "Pati-AI asistanı: fotoğrafla görsel analiz (Premium)",
      "Uygulama içi abonelik: aylık ve yıllık",
      "Yakındaki klinikler haritada, tek dokunuşla arama",
    ],
    uygulama: [
      { yol: "/isler/patiskor-3", aciklama: "PatiSkor kilo takibi grafiği" },
      { yol: "/isler/patiskor-2", aciklama: "PatiSkor sağlık raporu" },
      { yol: "/isler/patiskor-1", aciklama: "PatiSkor ana ekranı: sağlık puanı" },
    ],
  },
];

export const SUREC = [
  {
    fiil: "Dinliyoruz",
    metin: "İşinizi, müşterinizi ve hedefinizi konuşuruz.",
    elinizde: "Yazılı kapsam ve fiyat",
  },
  {
    fiil: "Çiziyoruz",
    metin: "Hazır tema kullanmadan ilk taslağı sizin için çizeriz. Siz onaylamadan kodlamaya geçmeyiz.",
    elinizde: "Bağlantıyla açtığınız taslak",
  },
  {
    fiil: "Kodluyoruz",
    metin: "Onaylanan tasarım koda dönüşür; telefonda, tablette ve bilgisayarda tek tek denenir.",
    elinizde: "Kendiniz deneyebildiğiniz çalışan sürüm",
  },
  {
    fiil: "Yayında tutuyoruz",
    metin: "Sunucu, SSL, yedek ve güncellemeler bizde. Bir değişiklik istediğinizde yazmanız yeter.",
    elinizde: "Yayında olan, bakımı yapılan yazılım",
  },
];

export const SSS = [
  {
    soru: "Fiyatlar neye göre belirleniyor?",
    cevap:
      "Paket fiyatlarımız sitede açıkça yazılı. Paketin dışında kalan bir istek olursa görüşmeden sonra yazılı teklif alırsınız; teklifte olmayan bir kalem sonradan faturaya eklenmez.",
  },
  {
    soru: "Hangi işleri yapıyorsunuz?",
    cevap:
      "Beş iş: e-ticaret sitesi, kurumsal web sitesi, QR menü, mobil uygulama, özel yazılım ve otomasyon. Mevcut sitenizi ya da programınızı da yenileriz.",
  },
  {
    soru: "Bir site ne kadar sürede hazır olur?",
    cevap:
      "Kapsama göre değişir: tek sayfalık bir tanıtım sitesiyle yüzlerce ürünlü bir mağaza aynı sürede bitmez. Görüşmeden sonra yazılı bir takvim verir, ona göre ilerleriz.",
  },
  {
    soru: "Yıllık yenileme ne demek?",
    cevap: `Site yayına girdikten sonra her yıl ödenen ücrettir: ${kdvHaricYaz(YILLIK_YENILEME)}. Sunucu, SSL sertifikası, güvenlik güncellemeleri, yedekleme ve küçük değişiklikler için destek bu ücrete dahildir.`,
  },
  {
    soru: "Siteyi kendim güncelleyebilir miyim?",
    cevap:
      "Tam paket kurumsal sitede, e-ticaret sitesinde ve QR menüde evet: metin, görsel, ürün ve fiyatları yönetim panelinden teknik bilgi gerekmeden değiştirirsiniz. Tek sayfa sitede panel yoktur; içeriği biz güncelleriz, küçük değişiklikler yıllık yenilemeye dahildir.",
  },
  {
    soru: "QR menüdeki fiyatı değiştirince kodu yeniden bastırmak gerekir mi?",
    cevap:
      "Hayır. QR kod menünün adresini taşır; panelden değiştirdiğiniz fiyat aynı kodla açılan menüde hemen görünür.",
  },
  {
    soru: "Türkiye'nin her yerinde çalışıyor musunuz?",
    cevap:
      "Evet. Görüşmeler telefonla ya da görüntülü yapılır, taslaklar bağlantıyla paylaşılır, site yayına uzaktan alınır. İşin hiçbir adımı aynı şehirde olmayı gerektirmez.",
  },
];
