import type { RehberYazisi } from "./turler";

// Dış bilgilerin kaynakları (hepsi 25 Aralık 2026'da okundu):
// - KVKK aydınlatma yükümlülüğü: kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-
// - Verileri sizin adınıza işleyen firmayla güvenlik önlemlerinden birlikte sorumluluk:
//   kvkk.gov.tr/Icerik/2040/Veri-Guvenligine-Iliskin-Yukumlulukler
// - Ayyıldız Robotics kataloğu ve teklif akışı (3.297 varyant; malzeme ve adet seçimi; hesap açmadan teklif listesi;
//   fiyatların onaylı firma üyelerine açılması): ayyildizrobotics.com/arac/sw20-parca-katalogu/pim/pim-din7-parallel-pin
//   ve ayyildizrobotics.com/teklif-listesi
// - Birçok programın dışa açık bağlantısı olduğu şu geliştirici sayfalarında görüldü: developers.trendyol.com (pazaryeri),
//   apizone.mngkargo.com.tr (kargo), developer.nes.com.tr (e-fatura), devhub.parasut.com (muhasebe), shopify.dev (mağaza)
// Sorulardaki “yılda yüz saati aşar”: günde yarım saat x yaklaşık 250 iş günü = 125 saat.
const yazi: RehberYazisi = {
  adres: "ozel-yazilim-yaptirmak",
  baslik: "Özel yazılım yaptırmak: ne zaman gerekir, nasıl başlanır?",
  seoBasligi: "Özel Yazılım Yaptırmak: Ne Zaman Gerekir?",
  aciklama:
    "Hazır program mı, özel yazılım mı, ikisi birlikte mi: karar tablosu, katalogdan teklife üretici örneği, hazırlanacaklar ve teklifte yazması gerekenler.",
  ozet: "Hazır programın yetmediği, programlar arasında elle taşınan işler için yazılan yazılım: hangi işler otomasyona uygun, nasıl başlanır, teklifte neye bakılır.",
  kisaCevap:
    "Özel yazılım, hazır programın yapamadığı bir adım ya da iki program arasında elle taşınan bilgi her gün zamanınızı alıyorsa gerekir. En çok tekrar eden tek bir işle başlayın; bugün kullandığınız programları değiştirmeniz çoğu zaman gerekmez. Fiyatı, yazılımın yapacağı işler ve bağlanacak programlar belirler; bu yüzden teklifle verilir.",
  tarih: "2026-12-17",
  guncelleme: "2026-12-25",
  okumaDakika: 5,
  ilgiliHizmet: "ozel-yazilim",
  ilgiliIs: "ayyildizrobotics",
  bolumler: [
    {
      baslik: "Özel yazılım nedir?",
      paragraflar: [
        "Özel yazılım, bir işletmenin kendi iş akışına göre yazılan yazılımdır. Muhasebe, e-ticaret ya da stok programı gibi hazır programlar birçok işletmenin ortak ihtiyacını karşılar; özel yazılım ise sizin işinize özgü kalan kısmı üstlenir.",
        "Bu çoğu zaman sıfırdan büyük bir sistem kurmak anlamına gelmez. İhtiyaç genellikle zaten kullanılan programları birbirine bağlamak ve elle yapılan tekrar eden işleri kendiliğinden yürütmektir: sipariş gelince stok düşsün, fatura kesilsin, kargo etiketi çıksın, müşteriye haber gitsin, gün sonunda rapor e-postanıza gelsin. Kendiliğinden yürüyen böyle bir zincire akış denir.",
      ],
    },
    {
      baslik: "Hazır program mı, özel yazılım mı, ikisi birlikte mi?",
      paragraflar: [
        "Hazır program işinizin büyük kısmını görüyorsa onu bırakmanız gerekmez; özel yazılım genellikle onun yerine değil yanına kurulur. Kuralı herkes için aynı olan işi hazır programda tutun, yalnız size özgü kalan adımı yazdırın.",
        "Aşağıdaki tablo hangi durumda hangi yolun uyduğunu, ne zaman beklemenin daha doğru olduğunu gösteriyor. Önce şu işaretlere bakın; biri sizde varsa özel yazılım işinize yarayabilir:",
      ],
      maddeler: [
        "Aynı bilgiyi her gün bir programdan alıp başka bir programa elle yazıyorsunuz",
        "Excel dosyasının birkaç kopyası dolaşıyor, hangisinin güncel olduğunu sormanız gerekiyor",
        "Tabloyu yalnız bir kişi anlıyor; o izne çıkınca iş duruyor",
        "Müşteriye sipariş, kargo ya da randevu bilgisini tek tek mesajla gönderiyorsunuz",
        "Gün sonu ya da hafta sonu raporunu elle hazırlıyorsunuz",
        "Pazaryeri ile kendi siteniz arasında stoku elle eşitliyorsunuz",
        "Atölyede hangi işin hangi aşamada olduğunu sormadan bilemiyorsunuz",
      ],
      tablo: {
        ad: "Duruma göre hazır program, özel yazılım ya da ikisi birlikte",
        basliklar: ["Durumunuz", "Uygun yol", "Neden"],
        satirlar: [
          ["Fatura, cari hesap ve bordro tutacaksınız", "Hazır program", "Kuralları mevzuat belirler, size özgü değil"],
          ["Siparişi muhasebe programına elle yazıyorsunuz", "İkisi birlikte", "Program kalır, elle yazma biter"],
          ["Stok hem sitede hem pazaryerinde tutuluyor", "İkisi birlikte", "Satış iki yerde de stoktan düşer"],
          ["Fiyat ölçüye, malzemeye ve adede bağlı", "Özel yazılım", "Hesabın kuralı size özgü"],
          ["İş emri atölyede elden ele geçiyor", "Özel yazılım", "Aşamalar her atölyede farklı"],
          [
            "Kendi sitenizden satışa yeni başlıyorsunuz",
            "Önce [e-ticaret sitesi kurun](/rehber/e-ticaret-sitesi-kurmak-icin-gerekenler)",
            "Otomatikleşecek sipariş henüz yok",
          ],
          ["İşin kuralı her ay değişiyor", "Şimdilik Excel", "Her değişiklikte yazılım da değişir"],
          ["İş yılda birkaç kez yapılıyor", "Elle sürdürün", "Kazanılacak süre çok az"],
        ],
      },
    },
    {
      baslik: "Üretici örneği: katalogdan teklife",
      paragraflar: [
        "Yayındaki işlerimizden biri, CNC torna ve membran pres yedek parçası üreten [Ayyıldız Robotics'in sitesi](/isler/ayyildiz-robotics). Kataloğunda 3.297 varyant (aynı parçanın ayrı ölçüleri) var. Müşteri aradığı parçayı buluyor, malzemeyi ve adedi seçiyor, teklif listesini hesap açmadan gönderiyor; fiyatı yalnız onaylı firma üyeleri görüyor. Böyle bir kataloğun nasıl hazırlandığını [üretici firma web sitesi yazısı](/rehber/uretici-firma-web-sitesi) anlatıyor.",
        "Yazılım için önemli olan, isteğin nasıl geldiğidir. E-postadaki “şu parçadan 100 tane” cümlesini birinin okuyup programa girmesi gerekir. Parça kodu, malzeme ve adet ayrı alanlarda gelirse yazılım listeyi kendisi işleyebilir.",
        "Bu akış uzatılabilir: onaylanan teklif iş emrine dönüşür, kullanılan malzeme stoktan düşer, kayıt muhasebe programına geçer. Kendi üretiminizde nereye kadar gideceğinize karar vermek için şu soruları yanıtlayın:",
      ],
      maddeler: [
        "Teklif istekleri bugün nereden geliyor: telefon, e-posta, WhatsApp, form?",
        "Fiyatı bir kurala bağlayabiliyor musunuz, yoksa her işi bir kişi mi hesaplıyor?",
        "Teklifi kim onaylıyor, onaydan sonra bilgi hangi programa yazılıyor?",
        "Malzeme stoktan ne zaman düşülüyor: sipariş gelince mi, üretim bitince mi?",
        "Müşteri, işinin hangi aşamada olduğunu bugün nasıl öğreniyor?",
      ],
      ekran: "ayyildiz-parca",
    },
    {
      baslik: "Mevcut programlara nasıl bağlanılır?",
      paragraflar: [
        "Bir programa bağlanmanın en düzgün yolu, programın dışa açık bağlantısıdır (API: başka bir yazılımın bilgi alıp verebildiği kapı). Birçok e-ticaret altyapısı, pazaryeri, kargo firması, e-fatura sağlayıcısı ve muhasebe programı böyle bir bağlantı sunar; yazılım bilgiyi bu bağlantı üzerinden kendisi alır ve gönderir.",
        "Programınızın böyle bir bağlantısı yoksa çoğu zaman yine bir yol vardır: dışa aktarılan Excel ya da CSV (düz tablo) dosyaları düzenli olarak okunabilir, ortak bir klasör ya da e-posta kutusu izlenebilir. Bu yöntemler anlık değildir, ama elle yazmayı ortadan kaldırır.",
        "Hangi yolun mümkün olduğunu görüşmeden önce öğrenebilirsiniz. Programınızı satan firmaya sorun: “Dışa açık bağlantınız (API) var mı, hangi bilgileri veriyor, ayrıca ücretli mi?”",
      ],
    },
    {
      baslik: "Nereden başlamalı, ne hazırlamalı?",
      paragraflar: [
        "En çok zaman alan ya da en sık hata çıkan işi seçin ve bugün günde kaç dakika tuttuğunu bir hafta not edin. İlk akış çalışınca ne kazandığınızı görür, sıradakine ona göre karar verirsiniz.",
        "İlk görüşmeyi verimli kılan, işin bugün nasıl yapıldığını anlatabilmektir. Belge hazırlamanız gerekmez; şunları not etmeniz yeter:",
      ],
      maddeler: [
        "Kullandığınız programlar ve tablolar, adlarıyla",
        "Elle yapılan işler: kim, ne sıklıkla, ne kadar sürede yapıyor?",
        "Bir işin baştan sona adımları (ör. sipariş geldiğinde neler oluyor?)",
        "Günde ya da ayda kaç sipariş, randevu ya da iş emri var?",
        "Kimler kullanacak, telefondan mı bilgisayardan mı?",
        "Sonunda hangi raporu görmek istiyorsunuz?",
      ],
    },
    {
      baslik: "Kişisel veriler ve güvenlik",
      paragraflar: [
        "Yazılım müşteri adı, telefon ya da adres gibi kişisel verileri işleyecekse KVKK'nın (Kişisel Verilerin Korunması Kanunu) aydınlatma yükümlülüğü sizin için de geçerlidir: veriyi alırken kim olduğunuzu, onu hangi amaçla, hangi yolla ve hangi hukuki sebeple topladığınızı, kimlere aktarabileceğinizi ve kişinin haklarını bildirmeniz gerekir. Bu metni danışmanınıza hazırlatın.",
        "Verileri yazılım firması sizin adınıza tutuyorsa güvenlik önlemlerinden onunla birlikte siz de sorumlusunuz. Verilerin nerede duracağını, kimin hangi bilgiyi göreceğini ve yedeğin nasıl alınacağını bu yüzden işin başında yazıya dökün. Yedeğin geri yüklendiğini bir kez görmek de isteyin; işe yaradığı ancak öyle anlaşılır.",
      ],
    },
    {
      baslik: "Fiyat ve yazılı teklif",
      paragraflar: [
        "Birkaç bildirim akışı ile muhasebe ve pazaryeri bağlantısı aynı iş değildir; bu yüzden ihtiyacı dinlemeden rakam vermiyoruz. Görüşmeden ve programlarınıza baktıktan sonra yazılı kapsam, fiyat ve takvim veririz. Teklifte olmayan bir kalem sonradan faturaya eklenmez.",
        "Örnek bir akışı [özel yazılım sayfamızda](/hizmetler/ozel-yazilim) görebilir, ihtiyacınızı [iletişim sayfasından](/iletisim) yazabilirsiniz. Mağazadan indirilen bir uygulamada fiyatı başka kalemler belirler; onları [mobil uygulama yazısında](/rehber/mobil-uygulama-yaptirmak) anlattık.",
        "Hangi firmayla çalışırsanız çalışın, teklifte şunlar yazılı olsun:",
      ],
      maddeler: [
        "Kurulacak akışlar ve her birinin ne yapacağı",
        "Bağlanılacak programlar ve bağlantının yolu (API ya da dosya)",
        "Yazılımın ve verilerin nerede çalışacağı, sunucu ücretinin kime ait olduğu",
        "Kaynak kodun (yazılımın düzenlenebilir hâli) ve verilerin kimde kalacağı",
        "Yayından sonra hata düzeltme ve değişikliklerin nasıl ücretlendirileceği",
        "Teslim takvimi ve deneme süreci",
      ],
    },
  ],
  sss: [
    {
      soru: "Özel yazılım ne kadar sürede hazır olur?",
      cevap:
        "Kapsama göre değişir: tek bir bildirim akışı ile birkaç sistemi birbirine bağlayan bir yapı aynı sürede bitmez. Akışlar genellikle tek tek kurulur ve denenir. Görüşmeden sonra yazılı bir takvim veririz.",
    },
    {
      soru: "Excel'deki eski kayıtlarım yeni yazılıma taşınır mı?",
      cevap:
        "Çoğu zaman taşınabilir. Önce aynı müşterinin iki kez yazıldığı satırları ayıklayın ve hangi yılların taşınacağına karar verin. Taşımanın fiyata dahil olup olmadığını teklifte yazılı isteyin.",
    },
    {
      soru: "Özel yazılım yalnız büyük şirketler için mi?",
      cevap:
        "Hayır. Küçük bir işletmede her iş günü yarım saat süren elle bir iş, yılda yüz saati aşar. Tek bir bildirim ya da rapor akışıyla başlayıp gerisini sonra ekleyebilirsiniz.",
    },
    {
      soru: "Telefondan da kullanılır mı?",
      cevap:
        "Evet. Panel tarayıcıda açılır, telefona ayrıca uygulama kurmak gerekmez; barkod okutmak gibi işler telefonun kamerasıyla yapılır. Sık bildirim göndermek ya da internetsiz çalışmak gerekiyorsa mağazadan indirilen ayrı bir uygulama daha uygundur.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      {
        ad: "Kişisel Verileri Koruma Kurumu: aydınlatma yükümlülüğü",
        adres: "https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-",
      },
      {
        ad: "Kişisel Verileri Koruma Kurumu: veri güvenliğine ilişkin yükümlülükler",
        adres: "https://www.kvkk.gov.tr/Icerik/2040/Veri-Guvenligine-Iliskin-Yukumlulukler",
      },
    ],
  },
};

export default yazi;
