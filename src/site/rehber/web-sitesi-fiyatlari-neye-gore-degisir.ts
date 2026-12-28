import type { RehberYazisi } from "./turler";

// Fiyatlar, paket içerikleri ve yenilemenin kapsamı: src/site/icerik.ts › PAKETLER, YENILEMEYE_DAHIL (KDV hariç).
// Pakete teklifle eklenen işler (ölçüyle arama, tasarım ekranı): src/site/isler/*.ts › benzer
// QR menü fiyatı: icerik.ts › QR_MENU (ayrı ürün, KDV dahil)
// Dış bilgilerin kaynakları (hepsi 25 Aralık 2026'da okundu):
// - Her sayfanın içeriğini anlatan ayrı bir başlığı olmalı: developers.google.com/search/docs/appearance/title-link?hl=tr
// - Sayfanın dil sürümleri Google'a bildirilir: developers.google.com/search/docs/specialty/international/localized-versions?hl=tr
// - Search Console, Google'ın ücretsiz hizmetidir: support.google.com/webmasters/answer/9128668?hl=tr
// - Alan adında yenileme ücreti kayıt firmasına göre değişir, ilk yılın ücreti kampanyayla yenilemeden düşük olabilir:
//   icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en
// - Alan adı ücretinin uzantıya göre de değiştiği, bir kayıt kuruluşunun fiyat listesinde görüldü:
//   ihs.com.tr/domain/domain-fiyatlari.html
// - .tr alan adında tahsis ve yenileme ücreti kayıt kuruluşuna ödenir: trabis.gov.tr/FAQ/1
// - Ödeme kuruluşu başarılı kart işleminden komisyon keser: iyzico.com/isim-icin/sanal-pos, paytr.com/paytr-sanal-pos
// - Ayyıldız Robotics kataloğu (24 kategori, 335 parça ailesi, 3.297 varyant; Türkçe, İngilizce, Almanca):
//   ayyildizrobotics.com/arac/sw20-parca-katalogu ve aynı sayfanın /en, /de sürümleri
// - Emre Pide'nin QR menüsü (5 kategori, siteden ayrı adres): menu.emrepide.com.tr
const yazi: RehberYazisi = {
  adres: "web-sitesi-fiyatlari-neye-gore-degisir",
  baslik: "Web sitesi fiyatları neye göre değişir?",
  seoBasligi: "Web Sitesi Fiyatları Neye Göre Değişir?",
  aciklama:
    "Tek sayfa, kurumsal site, e-ticaret ve QR menü fiyatları tek tabloda; fiyatı ne artırır, ne artırmaz, her yıl ne ödenir, teklif isterken ne yazılır.",
  ozet: "Aynı “web sitesi” sözü birbirinden çok farklı işleri anlatır. Hangi sitenin ne kadar olduğunu, fiyatı artıran ve artırmayan işleri, teklif isterken yazacaklarınızı sıraladık.",
  kisaCevap:
    "Web sitesinin fiyatını kapsamı belirler: sayfa sayısı, yönetim paneli, sitede satış yapılıp yapılmayacağı, dil sayısı ve içeriği kimin hazırlayacağı. Bizde tek sayfa site ₺9.999 +KDV, çok sayfalı kurumsal site ₺45.000 +KDV, e-ticaret sitesi ₺65.000 +KDV. Yıllık yenileme üçünde de ₺2.399 +KDV.",
  tarih: "2026-10-26",
  guncelleme: "2026-12-28",
  okumaDakika: 5,
  ilgiliHizmet: "kurumsal-site",
  ilgiliIs: "emrepide",
  bolumler: [
    {
      baslik: "Hangi site ne kadar?",
      paragraflar: [
        "Fiyatlarımız aşağıdaki tabloda ve hepsi KDV hariçtir. Her paketin içinde ne olduğu [fiyatlar sayfasında](/fiyatlar) madde madde yazılı.",
        "Kapsamın ne kadar değişebildiğini yayındaki iki işimiz gösteriyor. [Emre Pide'nin QR menüsünde](/isler/emre-pide) beş kategori var. [Ayyıldız Robotics'in parça kataloğunda](/isler/ayyildiz-robotics) 24 kategori, 335 parça ailesi ve 3.297 varyant (aynı parçanın ayrı ölçüleri) var; hepsi üç dilde.",
      ],
      tablo: {
        ad: "Site türüne göre fiyat, yıllık yenileme ve kime uygun olduğu",
        basliklar: ["Site türü", "Fiyat", "Yıllık yenileme", "Kime uygun"],
        satirlar: [
          [
            "[Tek sayfa site](/hizmetler/kurumsal-site)",
            "₺9.999 +KDV",
            "₺2.399 +KDV",
            "Kendini kısaca tanıtmak isteyen işletme",
          ],
          [
            "[Kurumsal site, tam paket](/hizmetler/kurumsal-site)",
            "₺45.000 +KDV",
            "₺2.399 +KDV",
            "Hizmetleri, ürünleri ve referansları olan firma",
          ],
          [
            "[E-ticaret sitesi](/hizmetler/e-ticaret)",
            "₺65.000 +KDV",
            "₺2.399 +KDV",
            "Ürününü kendi sitesinden satacak işletme",
          ],
          [
            "[QR menü](https://menu.fanussoft.com)",
            "₺2.990, KDV dahil",
            "₺2.990, KDV dahil",
            "Restoran, kafe ve pastane",
          ],
          [
            "[Özel yazılım](/hizmetler/ozel-yazilim), [mobil uygulama](/hizmetler/mobil-uygulama)",
            "Teklifle",
            "Teklifle",
            "İşine hazır program yetmeyen işletme",
          ],
        ],
      },
    },
    {
      baslik: "Sayfa sayısı ve yönetim paneli fiyatı neden artırır?",
      paragraflar: [
        "Her sayfa ayrı bir tasarım, metin ve görsel düzeni demektir; sayfa arttıkça iş de artar. Google'da ayrı ayrı bulunmak istediğiniz her hizmet, kendi başlığı ve açıklaması olan ayrı bir sayfa ister. Size hangi yapının uyduğunu [tek sayfa mı, kurumsal site mi yazısındaki](/rehber/tek-sayfa-mi-kurumsal-site-mi) karar tablosu gösterir.",
        "Çok dil de sayfaları çoğaltır: her sayfa her dilde yeniden hazırlanır, hangi sayfanın hangi dilde olduğu Google'a ayrıca bildirilir. Dil sayısı arttıkça hem çeviri hem kontrol işi büyür.",
        "İkinci büyük kalem yönetim panelidir. Panel, metni, görseli ve haberleri teknik bilgi olmadan kendiniz değiştirmenizi sağlar; panelsiz sitede bu değişiklikleri siteyi yapan kişi yapar. Bizim tek sayfa sitemizde panel yoktur, içeriği biz güncelleriz. Tam pakette panelin yanında blog, teklif formu ve çok dil de vardır; bunlara ihtiyacınız yoksa tek sayfa site işinizi görür.",
      ],
    },
    {
      baslik: "Satış yapan site neden daha pahalı?",
      paragraflar: [
        "Satış yapan bir sitede sepet, kartla ödeme, stok, renk ve beden seçenekleri, kupon, sipariş ve kargo takibi devreye girer. Her biri hem yazılım hem deneme süresi ister; bu yüzden e-ticaret sitesi, benzer büyüklükteki bir tanıtım sitesinden genellikle daha pahalıdır.",
        "Ürün sayısı da hazırlığı büyütür. Bizim paketimizde ürün ve kategori sınırı yoktur; ilk ürünlerinizi tabloyla gönderirseniz yayına alırken biz yükleriz.",
        "Mağazanın site dışında da giderleri olur: ödeme kuruluşunun (iyzico, PayTR gibi) kartla yapılan her satıştan kestiği komisyon, kargo, ürün fotoğrafı. Bunları [e-ticaret sitesi maliyeti yazısında](/rehber/e-ticaret-sitesi-maliyeti) tek tek sıraladık; satıştan önce gereken kayıtlar ise [e-ticaret rehberinde](/rehber/e-ticaret-sitesi-kurmak-icin-gerekenler).",
        "Pazaryerine, muhasebe programına ya da ERP'ye (stok, üretim ve muhasebeyi bir arada tutan program) bağlantı işletmeden işletmeye değişir ve genellikle ayrı fiyatlanır. Ne zaman gerektiğini [özel yazılım yazısı](/rehber/ozel-yazilim-yaptirmak) anlatıyor. Bu işlerde ve [mobil uygulamada](/rehber/mobil-uygulama-yaptirmak) ihtiyacı dinledikten sonra yazılı teklif veririz.",
      ],
    },
    {
      baslik: "Tasarım, içerik ve SEO fiyata nasıl yansır?",
      paragraflar: [
        "Hazır temayla kurulan bir site daha hızlı başlar, ama tema izin verdiği kadar değişir. Size göre çizilen tasarımda önce taslak hazırlanır, siz onaylayınca kodlanır; bu emek fiyata yansır. Biz hazır tema kullanmıyoruz; taslak bağlantıyla onayınıza gelir.",
        "Siteyi Google'a hazırlamak (SEO) da emek ister: her sayfaya başlık ve açıklama yazılır, site haritası (sayfaların listesi) Google'a verilir, Search Console (Google'ın ücretsiz izleme aracı) kurulur. Teklifte bunların ayrı ücretli olup olmadığına bakın; bizim tam paketimizde fiyata dahildir.",
        "İçerik de fiyatı etkiler. Şu işleri kimin yapacağı teklifte açıkça yazmalı:",
      ],
      maddeler: [
        "Metin yazımı ya da mevcut metinlerin düzenlenmesi",
        "Ürün ya da mekân fotoğrafı çekimi",
        "Çok sayıda ürünün siteye girilmesi",
        "İkinci, üçüncü dil için çeviri",
        "Logo ya da kurumsal kimlik çalışması",
      ],
    },
    {
      baslik: "Fiyatı ne artırır, ne artırmaz?",
      paragraflar: [
        "Tablo bizim paketlerimize göre. Başka bir firmadan teklif alıyorsanız aynı satırları ona da sorun; iki teklifin neden farklı olduğu ortaya çıkar.",
      ],
      tablo: {
        ad: "Fiyatı artıran ve artırmayan işler",
        basliklar: ["İstediğiniz", "Fiyatı artırır mı?", "Bizde nasıl?"],
        satirlar: [
          ["Tek sayfa siteye blog, panel, yeni sayfa", "Evet", "Üçü de tam pakette var"],
          ["Sepet ve kartla ödeme", "Evet", "E-ticaret paketinde var"],
          ["Pazaryeri, muhasebe ya da ERP bağlantısı", "Evet", "Ayrıca kurulur, yazılı teklifle"],
          ["Pakette olmayan işlev: ölçüyle arama, tasarım ekranı", "Evet", "Yazılı teklifle eklenir"],
          ["Tam pakette ikinci, üçüncü dil", "Hayır", "Pakete dahil; çeviriyi kimin yapacağı teklifte yazılır"],
          ["Tam pakette yeni blog yazısı, haber, referans", "Hayır", "Panelden siz eklersiniz"],
          ["Mağazaya yeni ürün ve kategori", "Hayır", "Panelden siz eklersiniz, sınır yok"],
          ["Telefona uyum ve güvenlik sertifikası (SSL)", "Hayır", "Bütün site paketlerinde var"],
          ["Küçük metin ve görsel değişiklikleri", "Hayır", "Yıllık yenilemenin içinde"],
        ],
      },
    },
    {
      baslik: "Her yıl ne ödenir?",
      paragraflar: [
        "Yayındaki bir site için her yıl iki şey ödenir: alan adı (sitenizin adresi) ve siteyi yayında tutan bakım.",
        "Alan adının ücreti kayıt kuruluşuna (alan adını satan firma) ödenir; uzantıya ve firmaya göre değişir. İlk yıl indirimli olabilir, bu yüzden yenileme fiyatını da sorun. Bu ücretin teklife dahil olup olmadığı yazılı olsun.",
        "Bakım, site yayında kaldıkça sürer. Bizde bunun karşılığı yıllık yenilemedir; tek sayfa, tam paket ve e-ticarette aynıdır: ₺2.399 +KDV. Yenileme şunları kapsar:",
      ],
      maddeler: [
        "Sunucu (sitenin çalıştığı bilgisayar) ve trafik",
        "SSL sertifikasının yenilenmesi",
        "Güvenlik ve yazılım güncellemeleri",
        "Yedekleme",
        "Erişim kesintisi izleme",
        "Küçük metin ve görsel değişiklikleri için destek",
      ],
    },
    {
      baslik: "Karşılaştırılabilir teklif nasıl alınır?",
      paragraflar: [
        "Her firmaya aynı bilgiyi verin; kapsam aynı olmadan iki tutar karşılaştırılamaz. Gelen fiyatın kaç sayfayı ve kaç dili kapsadığına, KDV'nin dahil olup olmadığına bakın. Yalnız ilk ödeme de yanıltabilir: yıllık ücretin ne kadar olduğunu ve hangi yıl başladığını sorun, sonra birkaç yılın toplamını yan yana koyun.",
        "Gelen teklifleri [web sitesi yaptırırken dikkat edilecekler yazısındaki](/rehber/web-sitesi-yaptirirken-dikkat-edilecekler) tabloyla satır satır karşılaştırın. Alan adının sahibi, sözleşme ve teslim günü alınacaklar da o yazıda.",
        "Bizde kapsam ve fiyat yazılı verilir; teklifte olmayan bir kalem sonradan faturaya eklenmez. Teklif isterken [iletişim sayfasından](/iletisim) şunları yazmanız yeter:",
      ],
      maddeler: [
        "Tanıtacağınız hizmetler ya da satacağınız ürünler",
        "Sitede satış olup olmayacağı, olacaksa yaklaşık ürün sayısı",
        "Yaklaşık kaç sayfa ve kaç dil gerektiği",
        "İçeriği sonradan kimin değiştireceği",
        "Elinizde hazır olan metin, fotoğraf ve logo",
        "Bağlanması gereken programlar: muhasebe, pazaryeri, kargo",
        "Varsa bugünkü sitenizin adresi",
      ],
    },
  ],
  sss: [
    {
      soru: "Küçük başlayıp siteyi sonra büyütebilir miyim?",
      cevap:
        "Evet. Tek sayfa siteyle başlayıp sonra tam pakete geçebilirsiniz; tek sayfa site yeni tasarımın temeli olur ve yalnız aradaki farkı ödersiniz.",
    },
    {
      soru: "Restoranım için QR menü mü, web sitesi mi yaptırmalıyım?",
      cevap:
        "Masadaki müşteri için QR menü, sizi henüz tanımayan kişi için web sitesi gerekir; biri öbürünün yerini tutmaz. Emre Pide'de ikisi de var ve ayrı adreslerde duruyor.",
    },
    {
      soru: "Tam paket sayfa başına mı fiyatlanıyor?",
      cevap:
        "Hayır, tam paketin fiyatı sabittir. Kaç sayfa olacağı görüşmede ihtiyacınıza göre belirlenir ve teklifte yazılır; büyük bir katalog ya da pakette olmayan bir işlev ayrıca fiyatlanır.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      {
        ad: "Google Arama Merkezi: Başlık bağlantılarını etkileme",
        adres: "https://developers.google.com/search/docs/appearance/title-link?hl=tr",
      },
      {
        ad: "Google Arama Merkezi: Sayfaların yerelleştirilmiş sürümleri",
        adres: "https://developers.google.com/search/docs/specialty/international/localized-versions?hl=tr",
      },
      {
        ad: "Google: Search Console hakkında",
        adres: "https://support.google.com/webmasters/answer/9128668?hl=tr",
      },
      {
        ad: "ICANN: Alan adı yenileme ve süre bitimi soruları (İngilizce)",
        adres: "https://www.icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en",
      },
      { ad: "TRABİS: .tr alan adları, sıkça sorulan sorular", adres: "https://www.trabis.gov.tr/FAQ/1" },
    ],
  },
};

export default yazi;
