import type { RehberYazisi } from "./turler";

// Örnek hesap (600 TL): scripts/hesap.test.mjs aynı sayıları denetler.
// Kaynaklar (30 Aralık 2026'da okundu), hepsi akademi.trendyol.com/satici-bilgi-merkezi/detay/ altında:
// - Komisyon KDV dahil satış fiyatından, KDV orana dahil: komisyon-tutari-hesaplama, trendyol-komisyonlari
// - Hizmet bedeli 10,99 TL + KDV, "Bugün Kargoda" 4,99 TL + KDV, iade olunca geri verilmez: platform-hizmet-bedeli
// - Kargo baremi (10 Ağustos 2026'dan beri, KDV hariç), 350 TL ve 10 desi sınırı: kargo-baremi-uygulamasi
// - Stopaj %1, KDV hariç bedel, kesintiler matrahtan düşülmez, mahsup: 330 seri no.lu Gelir Vergisi Genel Tebliği
//   (RG 30.12.2024 2. mükerrer); muaf olanlar: e-ticaret-stopaji
// Tutarlar değişir: kargo ve hizmet bedeli ayda bir yeniden okunmalı.
const yazi: RehberYazisi = {
  adres: "trendyol-komisyon-hesaplama",
  baslik: "Trendyol komisyon hesaplama: bir satıştan ne kalır?",
  seoBasligi: "Trendyol Komisyon Hesaplama ve Kâr Hesabı",
  aciklama:
    "Trendyol komisyon hesaplama aracı: satış fiyatını yazın; komisyon, kargo, hizmet bedeli, stopaj ve KDV'den sonra kalan kârı ve en düşük fiyatı görün.",
  ozet: "Trendyol komisyon hesaplama aracı satış fiyatından komisyonu, kargoyu, platform hizmet bedelini, stopajı ve KDV'yi düşer; bir satıştan kalan kârı ve zarar etmediğiniz en düşük fiyatı gösterir.",
  kisaCevap:
    "Trendyol komisyonu, müşterinin ödediği KDV dahil fiyat ile komisyon oranının çarpımıdır; komisyonun KDV'si bu oranın içindedir. 600 TL'lik satışta %20 komisyon 120 TL eder. Bunun dışında kargo, gönderi başına 10,99 TL + KDV hizmet bedeli ve %1 stopaj kesilir.",
  tarih: "2026-12-30",
  okumaDakika: 4,
  ilgiliHizmet: "e-ticaret",
  arac: "trendyol",
  bolumler: [
    {
      baslik: "Trendyol bir satıştan neleri keser?",
      paragraflar: ["Hesabınıza yatan tutar, satış fiyatından şu dört kalem düşülünce kalandır:"],
      tablo: {
        ad: "Trendyol'un bir satıştan yaptığı kesintiler",
        basliklar: ["Kesinti", "Neye göre", "Tutar"],
        satirlar: [
          ["Komisyon", "KDV dahil satış fiyatı", "Kategoriye ve satıcıya göre değişen oran"],
          ["Kargo", "Sipariş tutarı, desi, kargo firması", "Aşağıdaki tablo ya da desi tarifesi"],
          ["Platform hizmet bedeli", "Gönderi başına", "10,99 TL + KDV; “Bugün Kargoda” şartıyla 4,99 TL + KDV"],
          ["Stopaj", "KDV hariç satış bedeli", "%1"],
        ],
      },
    },
    {
      baslik: "Kendi komisyon oranınızı nereden öğrenirsiniz?",
      paragraflar: [
        "Oran kategoriye, markaya ve satıcı seviyenize göre değişir. Bu yüzden internetteki listelere değil, satıcı panelinizde “Ticari Şartlar” altındaki “Komisyon & Vade Tablosu”na bakın. Kampanyaya katılırsanız komisyon kampanyalı satış fiyatından hesaplanır.",
      ],
    },
    {
      baslik: "Örnek: 600 TL'lik satıştan ne kalır?",
      paragraflar: [
        "KDV dahil 240 TL'ye aldığınız bir ürünü 600 TL'ye satıyorsunuz. KDV %20, komisyon %20, kargo 100 TL + KDV. Araç bu değerlerle açılır:",
      ],
      tablo: {
        ad: "600 TL'lik satışın kâr hesabı, KDV hariç",
        basliklar: ["Kalem", "Tutar (KDV hariç)"],
        satirlar: [
          ["Satış", "500,00 TL"],
          ["Ürünün alışı", "− 200,00 TL"],
          ["Komisyon", "− 100,00 TL"],
          ["Kargo", "− 100,00 TL"],
          ["Hizmet bedeli", "− 10,99 TL"],
          ["Kalan kâr", "89,01 TL"],
        ],
      },
    },
    {
      baslik: "Kâr hesabında KDV ve stopaj neden karışır?",
      paragraflar: [
        "Hesabınıza 341,81 TL yatar, ama bu kâr değildir: içinden ürünün parası ve devlete ödeyeceğiniz KDV çıkar. Müşteriden aldığınız KDV'den, ürüne, komisyona ve kargoya ödediğiniz KDV'yi düşer, kalanı beyan edersiniz. Bu yüzden kârı bütün kalemleri KDV hariç yazarak hesaplamak en temizidir. Tek bir tutarı ayırmak için [KDV hesaplama aracını](/rehber/kdv-hesaplama) kullanın.",
        "%1 stopaj ek bir gider değildir. Trendyol bu tutarı sizin adınıza vergi dairesine yatırır, siz de gelir ya da kurumlar vergisinden düşersiniz. Bu nedenle araç onu yatan tutardan çıkarır, kârdan çıkarmaz. Esnaf muaflığından yararlananlardan ve basit usulde vergilendirilenlerden kesilmez.",
      ],
    },
    {
      baslik: "350 TL'nin altındaki siparişte kargo ne kadar?",
      paragraflar: [
        "Trendyol'un anlaşmalı kargosunu kullanıyorsanız 350 TL'nin altındaki siparişlerde sabit fiyat uygulanır. Aşağıdaki tutarlar KDV hariç ve 10 Ağustos 2026'dan beri geçerli. İlk iki sütun, ürünü bir gün terminle ya da hızlı teslimat etiketiyle zamanında kargoya verdiğiniz siparişler içindir; geç kalırsanız son iki sütun uygulanır.",
      ],
      tablo: {
        ad: "350 TL altındaki siparişlerde Trendyol anlaşmalı kargo fiyatları, KDV hariç TL",
        basliklar: [
          "Kargo",
          "Hızlı, 200 TL altı",
          "Hızlı, 200 TL ve üstü",
          "Diğer, 200 TL altı",
          "Diğer, 200 TL ve üstü",
        ],
        satirlar: [
          ["Trendyol Express, PTT", "38,74", "70,41", "73,33", "78,74"],
          ["Aras", "48,33", "79,16", "80,83", "86,24"],
          ["Sürat", "54,58", "85,41", "87,08", "92,49"],
          ["Kolay Gelsin", "55,83", "86,66", "88,33", "93,74"],
          ["DHL eCommerce", "57,08", "87,91", "89,58", "94,99"],
          ["Yurtiçi", "83,33", "113,33", "114,16", "119,16"],
        ],
      },
    },
    {
      baslik: "Fiyatı belirlerken nelere dikkat etmeli?",
      paragraflar: [
        "350 TL ve üzerindeki siparişler ile 10 desiden büyük paketlerde kargo, desi tarifesinden hesaplanır. Paketinizin desisini [desi hesaplama aracıyla](/rehber/desi-hesaplama) bulup paneldeki güncel fiyat listesine bakın. Ürünü eklerken gereken barkodu da [barkod oluşturma](/rehber/barkod-olusturma) aracıyla çizebilirsiniz.",
        "Araç iadeyi hesaba katmaz. Hizmet bedeli iade edilen siparişte geri verilmez, iade kargosu da ayrıca ücretlenebilir. On siparişten biri iade geliyorsa o siparişin giderini kalan dokuzuna bölüp “Paket, reklam gibi giderler” kutusuna ekleyin.",
        "Aynı ürünü kendi sitenizde sattığınızda pazaryeri komisyonu yerine kart komisyonu ödersiniz, ama müşteriyi siz getirirsiniz. İki yolu [e-ticaret sitesi kurmanın maliyeti](/rehber/e-ticaret-sitesi-maliyeti) yazısındaki tabloyla karşılaştırın. Kendi siteniz için [ETBİS kaydı](/rehber/etbis-kaydi) da gerekir.",
      ],
    },
  ],
  sss: [
    {
      soru: "Trendyol komisyonu KDV dahil fiyattan mı kesilir?",
      cevap: "Evet. Oran, müşterinin ödediği KDV dahil fiyata uygulanır. Çıkan tutara ayrıca KDV eklenmez, içindedir.",
    },
    {
      soru: "Bu hesap Hepsiburada ya da N11 için de çalışır mı?",
      cevap:
        "Komisyonu KDV dahil fiyattan ve KDV'si içinde kesen her pazaryeri için hesap aynıdır. Oranı, kargoyu ve hizmet bedelini o pazaryerinin panelindeki değerlerle değiştirin; komisyona ayrıca KDV ekleniyorsa oranı 1,20 ile çarpıp yazın.",
    },
    {
      soru: "Kesilen stopajı geri alabilir miyim?",
      cevap:
        "Beyannamede hesaplanan vergiden düşülür. Vergiden fazlaysa kalanın iadesi istenebilir; nasıl yapılacağını mali müşavirinize sorun.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-30",
    liste: [
      {
        ad: "Trendyol: Komisyon tutarı hesaplama",
        adres: "https://akademi.trendyol.com/satici-bilgi-merkezi/detay/komisyon-tutari-hesaplama",
      },
      {
        ad: "Trendyol: Platform hizmet bedeli",
        adres: "https://akademi.trendyol.com/satici-bilgi-merkezi/detay/platform-hizmet-bedeli",
      },
      {
        ad: "Trendyol: Kargo baremi uygulaması",
        adres: "https://akademi.trendyol.com/satici-bilgi-merkezi/detay/kargo-baremi-uygulamasi",
      },
      {
        ad: "Trendyol: E-ticaret stopajı",
        adres: "https://akademi.trendyol.com/satici-bilgi-merkezi/detay/e-ticaret-stopaji",
      },
      {
        ad: "Resmî Gazete, 30 Aralık 2024: Gelir Vergisi Genel Tebliği, seri no 330",
        adres: "https://www.resmigazete.gov.tr/eskiler/2024/12/20241230M2-13.htm",
      },
    ],
  },
};

export default yazi;
