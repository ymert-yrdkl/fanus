import type { RehberYazisi } from "./turler";

// Fiyatlar, iki paketin içeriği ve tek sayfa pakette olmayanlar: src/site/icerik.ts › PAKETLER (KDV hariç).
// Ayyıldız'daki süzgeçli katalog tam pakete teklifle eklenir: src/site/isler/ayyildiz-robotics.ts › benzer
// Dış bilgilerin kaynakları (hepsi 25 Aralık 2026'da okundu):
// - Sıralama sistemleri sayfa düzeyinde çalışır: developers.google.com/search/docs/ranking/ranking-systems-guide?hl=tr
// - Her sayfanın içeriğini anlatan ayrı bir başlığı olmalı: developers.google.com/search/docs/appearance/title-link?hl=tr
// - Google Arama URL parçalarını (adreste # sonrası) genellikle desteklemez:
//   developers.google.com/search/docs/crawling-indexing/url-structure?hl=tr
// - Bilgileri eksiksiz ve doğru işletmelerin yerel sonuçlarda gösterilme olasılığı daha yüksek: support.google.com/business/answer/7091?hl=tr
// - Profildeki ad, işletmenin tabelada ve sitede kullandığı ad olmalı; müşterinin yanına giden işletme de profil açabilir:
//   support.google.com/business/answer/3038177?hl=tr
// - Ayyıldız Robotics kataloğu (335 parça ailesi, her ailede ölçü şeması; Türkçe, İngilizce, Almanca):
//   ayyildizrobotics.com/arac/sw20-parca-katalogu ve aynı sayfanın /en, /de sürümleri
const yazi: RehberYazisi = {
  adres: "tek-sayfa-mi-kurumsal-site-mi",
  baslik: "Tek sayfa site mi, çok sayfalı kurumsal site mi?",
  seoBasligi: "Tek Sayfa Site mi, Kurumsal Site mi?",
  aciklama:
    "Karar tablosu: hangi işletmeye tek sayfa yeter, hangisine çok sayfalı site gerekir? İki yapının farkı, Google'da bulunmak ve sonradan büyütmek.",
  ozet: "Durumunuza göre hangisini seçeceğinizi gösteren bir karar tablosu; ardından iki yapının Google açısından farkı ve tek sayfadan tam pakete geçiş.",
  kisaCevap:
    "Az sayıda hizmeti tek dilde anlatacaksanız ve içerik seyrek değişecekse tek sayfa site yeter. Google'da ayrı ayrı aranan hizmetleriniz, kataloğunuz, ikinci diliniz ya da blogunuz varsa çok sayfalı kurumsal siteyi seçin. Bizde ilki ₺9.999 +KDV, ikincisi ₺45.000 +KDV.",
  tarih: "2026-10-26",
  guncelleme: "2026-12-25",
  okumaDakika: 4,
  ilgiliHizmet: "kurumsal-site",
  ilgiliIs: "ayyildizrobotics",
  bolumler: [
    {
      baslik: "Hangi durumda hangisi?",
      paragraflar: [
        "Tablodaki “tam paket”, yönetim panelli ve çok sayfalı kurumsal sitemizin adıdır. Size uyan satırları bulun; biri bile tam paketi gösteriyorsa onu seçin.",
      ],
      tablo: {
        ad: "Duruma göre tek sayfa site ile kurumsal site arasında seçim",
        basliklar: ["Durumunuz", "Önerilen paket", "Neden"],
        satirlar: [
          ["Yeni açtınız, bir iki hizmetiniz var", "Tek sayfa", "Hizmetler ve iletişim birkaç ekrana sığar"],
          ["Müşteriden telefon ya da ziyaret bekliyorsunuz", "Tek sayfa", "Arama düğmesi, harita ve fotoğraf yeter"],
          ["Tek bir ürünü ya da etkinliği tanıtacaksınız", "Tek sayfa", "Bütün bilgi tek bağlantıda durur"],
          [
            "Kafe, pastane ya da restoran işletiyorsunuz",
            "Tek sayfa ve [QR menü](/rehber/qr-menu-nedir-nasil-calisir)",
            "Menü ayrı durur, fiyatı panelden değişir",
          ],
          ["Her hizmetiniz Google'da ayrı aranıyor", "Tam paket", "Her hizmetin kendi sayfası olur"],
          ["Kataloğunuz ya da teknik tablolarınız var", "Tam paket", "Her ürün grubu ayrı sayfa ister"],
          ["Yurt dışına satıyorsunuz, ikinci dil gerekiyor", "Tam paket", "Tek sayfa pakette ikinci dil yok"],
          ["Haber, blog ya da sık değişen içerik var", "Tam paket", "Yönetim paneli ve blog tam pakette"],
          ["Formla teklif ve talep toplayacaksınız", "Tam paket", "Form ve mesaj kutusu tam pakette"],
          [
            "Sitede kartla satış yapacaksınız",
            "[E-ticaret sitesi](/hizmetler/e-ticaret)",
            "Sepet ve ödeme iki pakette de yok",
          ],
        ],
      },
    },
    {
      baslik: "İki yapı arasındaki fark ne?",
      paragraflar: [
        "Tek sayfa sitede bütün içerik tek, uzun bir sayfadadır: hakkımızda, hizmetler, galeri ve iletişim alt alta sıralanır, menüdeki bağlantılar sayfanın ilgili bölümüne kaydırır.",
        "Çok sayfalı kurumsal sitede her konu kendi adresinde durur: her hizmetin, ürün grubunun, referansın ve haberin ayrı sayfası olur. Ziyaretçi yalnız ilgilendiği sayfaya gider.",
        "Bu yapı genellikle bir yönetim paneliyle birlikte gelir; sayfa, metin ve görselleri kendiniz değiştirirsiniz.",
      ],
    },
    {
      baslik: "Tek sayfa kimlere uygun?",
      paragraflar: [
        "Ziyaretçi sizi aramak, yol tarifi almak ya da birkaç fotoğrafa bakmak için geliyorsa tek sayfa yeter. Birkaç paragraf metni, bir hizmet listesini ve fotoğrafları ayrı sayfalara bölmek ona bir şey kazandırmaz.",
        "Bizim tek sayfa sitemizde hakkımızda, hizmetler, galeri ve iletişim bölümleri, tek dokunuşla arama ve WhatsApp düğmesi, Google Haritalar konumu ve temel SEO (Google'a hazırlık) bulunur. Bir usta, kuaför ya da randevuyla çalışan bir ofis için bu çoğu zaman yeter.",
      ],
    },
    {
      baslik: "Çok sayfalı kurumsal site kimlere uygun?",
      paragraflar: [
        "Birden çok hizmeti, ürün grubu ya da dili olan işletmelere uygundur. Kurumsal müşteriye, bayiye ya da ihaleye teklif verirken bir yararı daha olur: konuştuğunuz hizmetin ya da ürünün bağlantısını doğrudan gönderebilirsiniz.",
        "Yayındaki işlerimizden [Ayyıldız Robotics'in sitesi](/isler/ayyildiz-robotics), ölçü şemalı 335 parça ailesini Türkçe, İngilizce ve Almanca sunuyor; bu içerik tek bir sayfaya sığmazdı. Bu büyüklükte bir katalog ve ölçüyle arama tam pakete dahil değildir; yazılı teklifle eklenir.",
        "Siz de üretici firmaysanız kataloğun ve teklif isteme düzeninin nasıl kurulacağını [üretici firma web sitesi yazısında](/rehber/uretici-firma-web-sitesi) bulursunuz.",
      ],
    },
    {
      baslik: "Tek sayfa site Google'da çıkar mı?",
      paragraflar: [
        "Çıkabilir. Google'ın sıralama sistemleri esas olarak sayfa düzeyinde çalışır, tek sayfa sitenin ise tek bir başlığı vardır; bu yüzden en çok işletmenizin adıyla ve ana işinizle yapılan aramalarda iş görür. Menüden gidilen bölümler (adreste # işaretinden sonrası) Google için genellikle ayrı sayfa sayılmaz.",
        "Çok sayfalı sitede her hizmete ayrı bir sayfa açarak her birini kendi aramasına hazırlayabilirsiniz: “kurumsal web sitesi” arayan ile “e-ticaret sitesi” arayan farklı sayfalara gelebilir. Blog yazıları da müşterilerinizin sorduğu sorulara cevap verir.",
        "Müşteriyle yüz yüze çalışıyorsanız (dükkânınızda ya da müşterinin yanında) Google İşletme Profili de açın. Google'a göre bilgileri eksiksiz ve doğru olan işletmelerin yerel sonuçlarda görünme olasılığı daha yüksektir. Adınız, telefonunuz ve varsa dükkân adresiniz profilde ve sitede aynı yazılsın; tek sayfa site, profilden bağlantı vereceğiniz adres olarak da iş görür.",
      ],
    },
    {
      baslik: "Kararsızsanız sayfa listesi çıkarın",
      paragraflar: [
        "Her hizmeti, her ürün grubunu ve göstermek istediğiniz referansları alt alta yazın. Her satıra bir paragraf yetiyorsa tek sayfa yeter. Satırların kendi fotoğrafları, tablosu ya da uzun açıklaması varsa çok sayfalı yapı gerekir.",
        "Bütçe de hesaba girer: çok sayfalı site daha çok emek ve daha çok içerik ister. Paketleri [web sitesi fiyatları](/fiyatlar) sayfasında, fiyatı belirleyen kalemleri [ayrı bir yazıda](/rehber/web-sitesi-fiyatlari-neye-gore-degisir) sıraladık.",
        "Listenin altına şu soruların cevabını da yazın:",
      ],
      maddeler: [
        "Google'da hangi sözcüklerle bulunmak istiyorsunuz?",
        "İçeriği kim, ne sıklıkla güncelleyecek?",
        "Ziyaretçiden ne bekliyorsunuz: arama, form, teklif talebi?",
        "Önümüzdeki bir iki yılda siteye neler eklemek istiyorsunuz?",
      ],
    },
    {
      baslik: "Tek sayfayla başlayıp sonra büyütmek",
      paragraflar: [
        "Tek sayfadan tam pakete geçerken yalnız aradaki farkı ödersiniz; tek sayfa site yeni tasarımın temeli olur. Alan adınızı değiştirmeniz gerekmez.",
        "Zaten bir siteniz varsa ve onu yeniletiyorsanız, adresi değişen sayfalar için eski adreslerden yenilerine yönlendirme kurarız. Eski site kapanmadan neleri almanız gerektiği [web sitesi yenileme yazısında](/rehber/web-sitesi-yenileme).",
        "Blog ya da haber bölümü de sonradan eklenebilir; ama baştan planlanırsa menü, tasarım ve adres yapısı ona göre kurulur. İki paketin ayrıntılarını [kurumsal site sayfamızda](/hizmetler/kurumsal-site) karşılaştırabilir, kararsız kalırsanız çıkardığınız listeyi [iletişim sayfasından](/iletisim) gönderebilirsiniz.",
      ],
    },
  ],
  sss: [
    {
      soru: "Kurumsal sitede kaç sayfa olmalı?",
      cevap:
        "Sayıyı hizmetleriniz belirler: ana sayfa, hakkımızda ve iletişimin yanına her hizmet ya da ürün grubu için bir sayfa ekleyin. Tam pakette sayfa sayısı ihtiyacınıza göre belirlenir.",
    },
    {
      soru: "Tek sayfa sitede içeriği kim değiştirir?",
      cevap:
        "Biz değiştiririz; istediğiniz değişikliği yazmanız yeter. İçeriği kendiniz sık sık değiştirmek istiyorsanız yönetim panelli tam paket daha uygundur.",
    },
    {
      soru: "Tek sayfa sitenin de yıllık ücreti var mı?",
      cevap:
        "Evet, iki pakette de aynı: ₺2.399 +KDV. Sunucu, güvenlik sertifikası (SSL), güncellemeler, yedekleme ve küçük değişiklikler için destek bu ücretin içindedir.",
    },
    {
      soru: "Çok sayfalı site daha mı uzun sürede hazır olur?",
      cevap:
        "Genellikle evet, çünkü her sayfa ayrı tasarlanır ve ayrı içerik ister. Kesin süre kapsama göre değişir; görüşmeden sonra yazılı bir takvim veririz.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      {
        ad: "Google Arama Merkezi: Arama sıralama sistemleri kılavuzu",
        adres: "https://developers.google.com/search/docs/ranking/ranking-systems-guide?hl=tr",
      },
      {
        ad: "Google Arama Merkezi: Başlık bağlantılarını etkileme",
        adres: "https://developers.google.com/search/docs/appearance/title-link?hl=tr",
      },
      {
        ad: "Google Arama Merkezi: sayfa adreslerinin (URL) yapısı",
        adres: "https://developers.google.com/search/docs/crawling-indexing/url-structure?hl=tr",
      },
      {
        ad: "Google İşletme Profili Yardım: Yerel sıralama ipuçları",
        adres: "https://support.google.com/business/answer/7091?hl=tr",
      },
      {
        ad: "Google İşletme Profili Yardım: İşletmenizin gösterilmesiyle ilgili kurallar",
        adres: "https://support.google.com/business/answer/3038177?hl=tr",
      },
    ],
  },
};

export default yazi;
