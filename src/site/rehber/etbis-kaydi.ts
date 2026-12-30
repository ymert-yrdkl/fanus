import type { RehberYazisi } from "./turler";

// Kaynaklar (30 Aralık 2026'da okundu):
// - Kimler kaydolur, tacir / esnaf / öbür kişiler için ön kayıt, giriş, karekod, yurt dışı satışın Mart sonuna kadar bildirimi,
//   siteyi kapatma ve devir: etbis.ticaret.gov.tr › SSS › ETBİS Sistem Kullanımı
// - Faaliyetten önce kayıt, bildirilecek bilgiler, 30 günlük süreler:
//   ticaret.gov.tr/duyurular/elektronik-ticaret-bilgi-sistemine-etbis-kayit-ve-bildirim-esaslari
// - Kayıt ücretsiz, evrak yok, sosyal medya satıcıları: ticaret.gov.tr/ic-ticaret/sikca-sorulan-sorular/elektronik-ticaret
// - Ceza: 6563 sayılı Kanun m.12/1-d (m.11/1 kapsamındaki düzenlemelere uymayanlara, her aykırılık için), 2027 tutarları
//   Resmî Gazete 16.12.2026/33462 (tablo görsel olarak yayımlandı; kanun metninin sonundaki tabloyla aynı)
// - "Son gün 31 Aralık" iddiası: Bakanlığın 20 Aralık 2026 duyurusu (etbis.ticaret.gov.tr › Duyurular). Sayfa 30 Aralık'ta
//   açılmadı; içerik 26 Aralık'taki okumamızdan ve 24 Aralık tarihli haberlerden.
// - KEP ücreti: PTT'nin 18 Aralık 2026 duyurusu
const yazi: RehberYazisi = {
  adres: "etbis-kaydi",
  baslik: "ETBİS kaydı nasıl yapılır, kimler için zorunlu?",
  seoBasligi: "ETBİS Kaydı Nasıl Yapılır, Kimlere Zorunlu? (2027)",
  aciklama:
    "ETBİS kaydı kimler için zorunlu, e-Devlet ile adım adım nasıl yapılır, son gün var mı, 2027 cezası ne kadar? Resmi kaynaklarıyla sade anlatım.",
  ozet: "ETBİS kaydının kimler için zorunlu olduğu, e-Devlet girişiyle nasıl yapıldığı, kayıttan önce neyin hazır olması gerektiği ve 2027 cezaları; resmi kaynaklarıyla.",
  kisaCevap:
    "ETBİS kaydı, kendi internet sitesinden ya da mobil uygulamasından satış yapan işletmeler için zorunludur. Kayıt etbis.ticaret.gov.tr adresinde e-Devlet girişiyle yapılır, ücretsizdir ve satışa başlamadan önce tamamlanır. 31 Aralık 2026 genel bir son gün değildir. Yalnız Türkiye'deki pazaryerlerinde ya da sosyal medyada satıyorsanız kaydolmanız gerekmez.",
  tarih: "2026-12-30",
  okumaDakika: 5,
  ilgiliHizmet: "e-ticaret",
  ilgiliIs: "dijitalbaskimerkezim",
  bolumler: [
    {
      baslik: "ETBİS kaydı kimler için zorunlu?",
      paragraflar: [
        "ETBİS, Ticaret Bakanlığının Elektronik Ticaret Bilgi Sistemi'dir. İnternetten satan işletmeler sitelerini ve satış biçimlerini buraya bildirir. Kaydın gerekip gerekmediğini nerede sattığınız belirler:",
      ],
      tablo: {
        ad: "Satış yaptığınız yere göre ETBİS kaydı",
        basliklar: ["Nerede satıyorsunuz?", "Kayıt gerekir mi?"],
        satirlar: [
          ["Kendi internet siteniz ya da uygulamanız", "Evet, satıştan önce"],
          ["Yalnız Türkiye'deki pazaryerleri", "Hayır"],
          ["Yalnız sosyal medya", "Hayır"],
          ["Hem pazaryeri hem kendi siteniz", "Evet, siteniz için"],
          ["Yalnız yurt dışındaki pazaryerleri", "Evet"],
          ["Başkalarının sattığı bir pazaryeri işletiyorsunuz", "Evet; ayrıca aylık bildirim"],
        ],
      },
    },
    {
      baslik: "Kayıttan önce neler hazır olmalı?",
      paragraflar: [
        "Sistem, giriş yapan kişinin işletmenin yetkilisi olduğunu resmi kayıtlardan doğrular. Bu yüzden önce işletmenizin kaydı tamam olmalı. Şahıs şirketiniz varsa tacir mi esnaf mı sayıldığınızı mali müşavirinize sorun.",
      ],
      maddeler: [
        "Tacirseniz MERSİS kaydı. Ticaret ve sanayi odası üzerinden yapılır.",
        "Esnaf ya da sanatkârsanız ESBİS kaydı. Esnaf ve sanatkâr odası üzerinden yapılır.",
        "İkisi de değilseniz ayrı bir ön kayıt yok; vergi kimlik numaranızla kaydolursunuz.",
        "KEP (kayıtlı elektronik posta) adresi. PTT gibi bir hizmet sağlayıcıdan alınır; PTT'nin 4 Ocak 2027'de başlayan tarifesinde yıllık abonelik 265 TL.",
        "Sitenizin alan adı, sattığınız ürün türleri, ödeme yöntemleriniz, ödeme kuruluşunuz ve kargo firmanız.",
      ],
    },
    {
      baslik: "ETBİS kaydı adım adım nasıl yapılır?",
      paragraflar: [
        "Kayıt için evrak yüklemezsiniz, ücret ödemezsiniz. Sizden kayıt parası isteyen bir telefon ya da mesaj gelirse işlemi doğrudan resmi adresten kendiniz yapın.",
      ],
      maddeler: [
        "[etbis.ticaret.gov.tr](https://etbis.ticaret.gov.tr/tr) adresini açın, “ETBİS'e giriş yap” düğmesinden “İşletme Girişi”ni seçin.",
        "Açılan e-Devlet sayfasında işletmenin yetkilisi kendi T.C. kimlik numarası ve şifresiyle giriş yapar.",
        "Listeden işletmenizi seçin, KEP adresinizi ve iletişim bilgilerinizi girin.",
        "Sitenizin ya da uygulamanızın adresini ekleyin.",
        "Ürün türlerini, ödeme yöntemlerini, ödeme kuruluşunu ve kargo firmasını işaretleyip kaydı tamamlayın.",
        "Takibi başka biri yapacaksa aynı ekrandan alt yetkili atayın.",
      ],
    },
    {
      baslik: "Son gün var mı, 2027 cezası ne kadar?",
      paragraflar: [
        "31 Aralık 2026'ya kadar kaydolmayan herkese ceza kesileceği doğru değil. Bakanlık 20 Aralık 2026'da yaptığı duyuruda yıl sonuna özgü bir süre olmadığını açıkladı. Kural 2017'den beri aynı: kayıt, satışa başlamadan önce yapılır. Siteniz satıştaysa ve kaydınız yoksa beklemeyin.",
        "Kayıt ve bildirim yükümlülüğüne uymamanın cezası 6563 sayılı Kanunun 12. maddesinde, birinci fıkranın (d) bendindedir. 1 Ocak 2027'den itibaren her aykırılık için 36.584 TL ile 365.857 TL arasında uygulanır.",
        "Haberlerde geçen 914.644 TL aynı maddenin başka bentlerinin üst sınırıdır; denetimde istenen bilgi ve belgeyi vermemek bunlardan biridir. Kayıt yaptırmamanın cezası değildir.",
      ],
    },
    {
      baslik: "Kayıttan sonra neleri bildirmeniz gerekir?",
      paragraflar: [
        "Kayıt bir kez yapılıp unutulacak bir işlem değil. Kendi sitesinden satan bir işletmenin takip edeceği süreler şunlar:",
      ],
      tablo: {
        ad: "ETBİS kaydından sonraki bildirimler",
        basliklar: ["Ne oldu?", "Ne zaman bildirilir?"],
        satirlar: [
          ["Alan adı, ödeme kuruluşu gibi bir bilgi değişti", "30 gün içinde"],
          ["İnternetten satışı bıraktınız", "30 gün içinde"],
          ["Yurt dışına satış yaptınız", "Her yıl Mart sonuna kadar"],
          ["Siteyi başka işletmeye devrettiniz", "Aynı ekrandan; yeni işletme onaylar"],
        ],
      },
    },
    {
      baslik: "Bir sitenin ETBİS kaydı nasıl sorgulanır?",
      paragraflar: [
        "[etbis.ticaret.gov.tr](https://etbis.ticaret.gov.tr/tr) sayfasının üst menüsünde “Site Sorgulama” bölümü var. Kendi kaydınızın göründüğünü buradan kontrol edebilir, alışveriş yapacağınız siteye de bakabilirsiniz.",
        "Sitenin altına ETBİS karekodu koymanız gerekmez. Bakanlık bu uygulamayı Ağustos 2025'te bitirdi; eski karekodunuz duruyorsa kaldırın, artık bir yere yönlendirmiyor.",
        "ETBİS yalnız bir adım. Sitede bulunması gereken sayfalar, ödeme başvurusu ve iade kuralları için [e-ticaret sitesi kurmak için gerekenler](/rehber/e-ticaret-sitesi-kurmak-icin-gerekenler) yazısındaki kontrol tablosunu izleyin. Ürünlerinizin fiyatını belirlerken [KDV hesaplama](/rehber/kdv-hesaplama) ve [desi hesaplama](/rehber/desi-hesaplama) araçlarını kullanabilirsiniz.",
      ],
    },
  ],
  sss: [
    {
      soru: "ETBİS kaydı ücretli mi?",
      cevap:
        "Hayır, kayıt ücretsizdir. Kayıtta istenen KEP adresi ücretlidir; PTT'de yıllık abonelik 4 Ocak 2027'den itibaren 265 TL.",
    },
    {
      soru: "Trendyol'da satıyorum, ETBİS kaydı yaptırmalı mıyım?",
      cevap:
        "Yalnız Trendyol gibi Türkiye'deki pazaryerlerinde satıyorsanız hayır. Kendi sitenizi açtığınızda kaydolmanız gerekir.",
    },
    {
      soru: "Instagram'dan satış için ETBİS gerekir mi?",
      cevap:
        "Bakanlığın açıklamasına göre yalnız sosyal medyadan satanların kayıt yükümlülüğü yok. Sipariş kendi sitenizde tamamlanıyorsa kayıt gerekir.",
    },
    {
      soru: "Kaydı siteyi yapan firma benim yerime yapabilir mi?",
      cevap:
        "İlk girişi işletmenin yetkilisi kendi e-Devlet hesabıyla yapar; şifrenizi kimseyle paylaşmayın. Yetkili daha sonra bir alt yetkili atayabilir.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-30",
    liste: [
      { ad: "ETBİS: Sıkça sorulan sorular", adres: "https://etbis.ticaret.gov.tr/tr/SSS" },
      {
        ad: "ETBİS: Kayıt yükümlülüğüne ilişkin duyuru",
        adres:
          "https://etbis.ticaret.gov.tr/tr/Gonderi/postelektronik-ticaret-bilgi-sistemi-etbis-kayit-yukumlulugune-iliskin-duyuru",
      },
      {
        ad: "Ticaret Bakanlığı: ETBİS kayıt ve bildirim esasları",
        adres: "https://ticaret.gov.tr/duyurular/elektronik-ticaret-bilgi-sistemine-etbis-kayit-ve-bildirim-esaslari",
      },
      {
        ad: "Ticaret Bakanlığı: Elektronik ticaret, sıkça sorulan sorular",
        adres: "https://ticaret.gov.tr/ic-ticaret/sikca-sorulan-sorular/elektronik-ticaret",
      },
      {
        ad: "Resmî Gazete, 16 Aralık 2026, sayı 33462: 2027 cezaları",
        adres: "https://www.resmigazete.gov.tr/eskiler/2026/12/20261216-7.htm",
      },
      {
        ad: "6563 sayılı Kanun, güncel metin (m. 11, 12)",
        adres: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6563.pdf",
      },
      {
        ad: "PTT: KEP ücret tarifesi duyurusu, 18 Aralık 2026",
        adres:
          "https://www.ptt.gov.tr/duyurular/kep-ucret-tarifesi-guncellemesi-hakkinda-bilgilendirme-bf44017a9b244fd487514612fb498b66",
      },
    ],
  },
};

export default yazi;
