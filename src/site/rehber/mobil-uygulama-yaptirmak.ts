import type { RehberYazisi } from "./turler";

// Dış bilgilerin kaynakları (hepsi 25 Aralık 2026'da okundu; Google'ın Türkçe yardım sayfaları yapay zekâ çevirisi
// olduğu için kullanılan cümleler İngilizce asıllarıyla karşılaştırıldı):
// Apple:
// - Yıllık 99 USD, tutarın bölgeye göre değişebilmesi ve vergi; şahıs işletmesinin kişi adıyla kaydı; şirket için tüzel
//   kişilik, D-U-N-S numarası, alan adlı e-posta ve yayında site: developer.apple.com/support/enrollment
// - Kişi adına açılan hesapta eklenen kullanıcı ekip üyesi sayılmaz, yalnız mağaza yönetim ekranına (App Store Connect)
//   girer: developer.apple.com/help/account/access/roles
// - Üyelik bitince uygulamanın indirilememesi, kurulu olanın çalışması: developer.apple.com/support/renewal
// - App Store inceleme kuralları 2.1(a) deneme hesabı, 3.1.1 ve 3.1.3(e) dijital ve fiziksel satış, 4.2 paketlenmiş site,
//   5.1.1(i) gizlilik politikası, 5.1.1(v) uygulamadan hesap silme, 5.1.1(ix) finans ve sağlıkta tüzel kişi:
//   developer.apple.com/app-store/review/guidelines
// - İnceleme süresi (en az %50'si 24, %90'ı 48 saatten kısa), rette uyulmayan kuralın yazılması, itiraz:
//   developer.apple.com/distribute/app-review
// - Abonelik payı ilk yıl %30, abone bir yılı doldurunca %15: developer.apple.com/app-store/subscriptions
// - Küçük işletme programı %15, gelir sınırı 1 milyon USD, başvuruyla: developer.apple.com/app-store/small-business-program
// - Üç yıldır güncellenmeyen ve çok az indirilen uygulamanın 90 gün sonra kaldırılması:
//   developer.apple.com/support/app-store-improvements
// - iPhone'da siteyi ana ekrana ekleme: support.apple.com/tr-tr/guide/iphone/iph42ab2f3a7/ios; ana ekrana eklenen sitenin
//   bildirim gönderebilmesi (iOS 16.4'ten beri): webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados ve
//   developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers
// Android'de site bildirimi ve ana ekran kısayolu: support.google.com/chrome/answer/3220216 ve 15085120
// Uygulamanın tek kod tabanından iki sisteme çıkarılması: flutter.dev
// Google Play (support.google.com/googleplay/android-developer/answer/ + numara):
// - 6112435: tek seferlik 25 USD kayıt ücreti; test şartı yalnız kişisel hesaplarda
// - 14151465: 13 Kasım 2023'ten sonra açılan kişisel hesapta kapalı test (12 kişi, kesintisiz 14 gün), başvuru soruları,
//   incelemenin genellikle yedi gün ya da daha az sürmesi
// - 13634885 ve 13628312: işletmenin kurumsal, kişisel kullanımın kişisel hesap seçmesi; D-U-N-S numarası (30 güne
//   kadar); mağazada görünen bilgiler; kurumsal hesabın zorunlu olduğu alanlar (finans, sağlık…)
// - 13327111: hesap açılabilen uygulamada, uygulama içinden silmenin yanında web adresinden de silme isteği
// - 9858738 ve 112622: dijital satışta Google'ın ödeme sistemi, abonelikten %15
// - 17161464 (İngilizcesi güncel, Türkçesinde Türkiye henüz yok): faturalandırma tercihi programı, Türkiye için
//   31 Aralık 2026, abonelikten %10; Türkçe duyurusu (20 Kasım 2026):
//   blog.google/intl/tr-tr/sirket-haberleri/google-play-is-modeli-ile-ilgili-guncellemeler
// - 11926878: hedef Android sürümü (31 Ağustos 2025'te Android 15, 31 Ağustos 2026'da Android 16)
// PatiSkor: App Store kaydı id6777159876 (ücretsiz indirilir, Premium abonelik). Yazıda yalnız “yayında olan bir örnek”
// denir; yapımındaki payımız söylenmez.
const yazi: RehberYazisi = {
  adres: "mobil-uygulama-yaptirmak",
  baslik: "Mobil uygulama yaptırmadan önce bilinmesi gerekenler",
  seoBasligi: "Mobil Uygulama Yaptırmak: Süreç ve Maliyet",
  aciklama:
    "Mobil uygulamada fiyatı büyüten özellikler, App Store ve Google Play ücretleri, uygulama mı site mi kararı, 14 günlük test şartı ve abonelik payı.",
  ozet: "Uygulamaya gerçekten ihtiyacınız var mı, fiyatı hangi özellikler büyütür, mağaza hesapları kimin adına açılır ve yayından önce hangi şartlar aranır.",
  kisaCevap:
    "Mobil uygulamada iki ayrı gider vardır: geliştirme ücreti kapsama göre teklifle belirlenir; mağaza hesabı için Apple'a her yıl 99, Google Play'e bir kez 25 ABD doları ödenir. Geliştirme için rakam yazmıyoruz, çünkü içerik gösteren bir uygulama ile üyelik, ödeme ve yönetim paneli isteyen bir uygulama aynı iş değildir. Önce uygulamaya ihtiyacınız olup olmadığına bakın: tanıtım ve sipariş için çoğu zaman bir site yeter.",
  tarih: "2026-12-17",
  guncelleme: "2026-12-25",
  okumaDakika: 6,
  ilgiliHizmet: "mobil-uygulama",
  ilgiliIs: "patiskor",
  bolumler: [
    {
      baslik: "Önce karar: uygulama mı, site mi?",
      paragraflar: [
        "Mobil uygulama, App Store ya da Google Play'den indirilip telefona kurulan yazılımdır. Mobil uyumlu bir site ise her telefonun tarayıcısında açılır ve kurulum istemez. Site de bildirim gönderebilir, ama iPhone'da bunun için kullanıcının siteyi önce ana ekranına eklemesi gerekir.",
        "Ziyaretçi sizi bir kez bulup ürünlerinize bakacak, teklif isteyecek ya da sipariş verecekse siteyle başlayın; mağazadan indirme adımı araya girmez. Restoranda menü göstermek için de uygulama gerekmez: [QR menü](/rehber/qr-menu-nedir-nasil-calisir) telefonun tarayıcısında açılır. Siteye karar verirseniz sıradaki soru [tek sayfa mı, kurumsal site mi](/rehber/tek-sayfa-mi-kurumsal-site-mi) olur; hangisinin ne kadar tuttuğunu [web sitesi fiyatları yazısı](/rehber/web-sitesi-fiyatlari-neye-gore-degisir) gösteriyor.",
        "Uygulama, kullanıcının sık sık döndüğü işler içindir. Müşteriniz onu ayda kaç kez açacak, önce bunu sorun. Şu durumlarda uygulama doğru seçimdir:",
      ],
      maddeler: [
        "Kullanıcıya anlık bildirim göndermek (randevu hatırlatması, sipariş durumu, kampanya)",
        "İnternet yokken de çalışmak ve bağlantı gelince eşitlemek",
        "Kamerayı, konumu ya da telefonun diğer donanımlarını sık kullanmak",
        "Uygulama içi abonelik ya da ücretli özellik satmak",
        "Üyelerin her gün açtığı bir sadakat, takip ya da içerik uygulaması",
      ],
    },
    {
      baslik: "iPhone ve Android: iki uygulama mı, tek kod mu?",
      paragraflar: [
        "iPhone'larda iOS, diğer telefonların çoğunda Android çalışır ve iki sistemin mağazası ayrıdır. Her sistem için ayrı bir uygulama yazılabilir ya da uygulama bir kez yazılıp ikisine birden çıkarılır. İkincisine tek kod tabanı denir: iki mağazaya aynı sürüm gider, düzeltme bir kez yapılır.",
        "Biz uygulamaları tek kod tabanıyla yazarız. Kamera, konum, bildirim ve uygulama içi satın alma gibi telefon özellikleri bu yolda da kullanılır. Bütçe sınırlıysa önce tek mağazada yayınlanır, diğeri sonra eklenir; ikinci mağaza için uygulama baştan yazılmaz.",
        "Teklif alırken fiyatın iki mağazayı da kapsayıp kapsamadığını sorun. İki ayrı uygulama yazılacaksa her yeni özellik de iki kez yazılır.",
      ],
    },
    {
      baslik: "Fiyatı ne belirler?",
      paragraflar: [
        "Fiyat, web sitesinde olduğu gibi kapsamdan gelir. Ekranda tek düğme gibi duran bir özelliğin arkasında başka işler de vardır: “üye girişi” yazdığınızda kayıt, şifre yenileme ve hesap silme de yapılır. Aşağıdaki tablo her özelliğin işe ne eklediğini ve ilk sürümde neyle yetinebileceğinizi gösterir.",
        "Teklif isterken size gereken satırları seçin, kullanıcının uygulamada adım adım ne yapacağını yazın. Aynı listeyi gönderdiğiniz firmalardan birbiriyle karşılaştırılabilir fiyatlar alırsınız. Uygulama stok ya da muhasebe programınıza bağlanacaksa bağlantının nasıl kurulduğunu [özel yazılım yazısı](/rehber/ozel-yazilim-yaptirmak) anlatıyor.",
        "Biz de listenizi konuştuktan sonra yazılı kapsam, fiyat ve takvim veririz. Neler yaptığımızı [mobil uygulama sayfamızda](/hizmetler/mobil-uygulama) görebilir, fikrinizi [iletişim sayfasından](/iletisim) yazabilirsiniz.",
      ],
      tablo: {
        ad: "Mobil uygulamada özelliklerin işe ne eklediği ve ilk sürümde ne yettiği",
        basliklar: ["Özellik", "İşe ne ekler", "İlk sürümde ne yeter"],
        satirlar: [
          ["Ekran sayısı", "Her ekranın tasarımı, metni ve denemesi", "Kullanıcının asıl işini bitirdiği ekranlar"],
          ["Üyelik ve giriş", "Kayıt, şifre yenileme, hesap silme", "Tek giriş yolu: telefon ya da e-posta"],
          ["Anlık bildirim", "Gönderim düzeni, izin ekranı, metinler", "Yalnız randevu ya da sipariş bildirimi"],
          ["İnternetsiz çalışma", "Telefonda saklama, sonradan eşitleme", "Son açılan bilgiyi göstermek"],
          ["Harita ve konum", "Harita hizmeti, konum izni", "Adresi telefonun haritasında açmak"],
          ["Sipariş ve kartla ödeme", "Ödeme, sipariş takibi ve iade ekranları", "Önce sipariş, sonraki sürümde ödeme"],
          ["Abonelik", "Mağaza ödemesi, planlar, yenileme ve iptal", "Tek ücretli plan"],
          ["Yönetim paneli", "Ayrı web ekranları, yetkiler, raporlar", "Yalnız sık değişen içeriği yönetmek"],
          ["Başka programa bağlantı", "Bilgi alışverişi, hata takibi", "Tek programla başlamak"],
        ],
      },
    },
    {
      baslik: "Mağaza hesapları ve ücretleri",
      paragraflar: [
        "Geliştirici hesabını (mağazada yayın yapma yetkisi veren hesap) siz açın, uygulamayı yazan firmaya bu hesapta yetki verin. Böylece firma değiştirseniz de uygulama sizin hesabınızda kalır. Ücretleri doğrudan mağazalara siz ödersiniz; yazılım firmasına ödenen ücretin parçası değildir. Apple'da tutar ülkeye göre değişebilir, vergi eklenebilir.",
        "Şahıs işletmeleri Apple'a kişi olarak kaydolur ve mağazada satıcı yerinde sahibinin adı soyadı yazar. Bu hesaba ekip üyesi eklenemez, yalnız mağaza yönetim ekranı paylaşılır; yayını kimin yapacağını firmayla baştan konuşun. Şirket unvanıyla görünmek için limited ya da anonim şirket gibi bir tüzel kişiliğiniz ve D-U-N-S numaranız (şirketleri tanıtan, ücretsiz alınan dokuz haneli numara) olmalı.",
        "Google Play işletmelerden kurumsal hesap açmasını ister; kişisel hesap öğrenciler ve amatör geliştiriciler içindir. Kurumsal hesapta da D-U-N-S numarası gerekir ve başvuru 30 günü bulabilir; numarayı uygulama yazılırken alın. Mağaza sayfasında kurumsal hesabın unvanı, D-U-N-S numarası, adresi, e-postası ve telefonu görünür. Kişisel hesapta adınız, ülkeniz ve e-postanız yazar; uygulamadan para kazanıyorsanız tam adresiniz de eklenir.",
        "Her uygulama yayından önce mağazanın incelemesinden geçer. Gizlilik politikasının adresi, ekran görüntüleri, uygulamanın ne yaptığını anlatan açıklama ve üyelik isteyen uygulamada inceleme için bir deneme hesabı hazır olsun. Uygulamada hesap açılabiliyorsa kullanıcı hesabını da oradan silebilmelidir; Google Play, silme isteği için ayrıca bir web sayfası ister.",
      ],
      tablo: {
        ad: "App Store ve Google Play'de hesap ücreti, şartlar ve abonelik payı",
        basliklar: ["Kalem", "App Store", "Google Play"],
        satirlar: [
          ["Hesap ücreti", "Her yıl 99 ABD doları", "Bir kez 25 ABD doları"],
          ["Yenilenmezse", "Uygulama indirilemez, kurulu olan çalışır", "Yenileme ücreti yok"],
          [
            "Şirket hesabı için",
            "Tüzel kişilik, D-U-N-S, alan adlı e-posta, site",
            "D-U-N-S, web sitesi, adres, telefon",
          ],
          ["Kişisel hesapta dikkat", "Satıcı yerinde adınız soyadınız yazar", "Yeni hesapta kapalı test şartı var"],
          ["Abonelikten kesilen pay", "İlk yıl %30, sonra %15; küçük işletmede %15", "Google'ın ödeme sistemiyle %15"],
        ],
      },
    },
    {
      baslik: "Google Play'in kapalı test şartı",
      paragraflar: [
        "Google Play bu testi yalnız kişisel hesaplardan ister; kurumsal hesapta test şartı yoktur. 13 Kasım 2023'ten sonra açılan kişisel hesaplarda uygulama, herkese açılmadan önce kapalı bir testten geçer; deneme sürümünü yalnız davet ettiğiniz kişiler kurar. Yayın izni istendiğinde en az 12 test kullanıcısı, önceki 14 gün boyunca kesintisiz olarak teste katılmış olmalıdır.",
        "Takvimde iki haftadan fazlasına yer açın: testten sonra Google'ın sorularını yanıtlayıp yayın için başvurursunuz. Google bu incelemenin genellikle yedi gün ya da daha az sürdüğünü yazıyor. Testi yarıda bırakan kişi sayılmaz; 12 kişinin yanına birkaç yedek ekleyin.",
        "Test kullanıcılarını (çalışanlarınız, yakın müşterileriniz) baştan belirleyin ve söylediklerini not edin. Hatalar yayından önce düzelir, başvuru sorularının cevabı da hazır olur.",
      ],
    },
    {
      baslik: "Uygulama içi satış ve abonelik",
      paragraflar: [
        "Uygulamada dijital bir özellik ya da içerik satacaksanız (premium üyelik, aylık abonelik, kilitli içerik gibi) ödeme mağazanın kendi sistemiyle alınır ve mağaza bu satıştan pay keser. Uygulama dışında kullanılan ürün ya da hizmette (kıyafet, yemek siparişi, randevu) kendi ödeme altyapınız kullanılır; sanal POS (kartla ödeme almanızı sağlayan hizmet) başvurusunu [e-ticaret rehberi](/rehber/e-ticaret-sitesi-kurmak-icin-gerekenler) anlatıyor.",
        "Apple abonelikten ilk yıl %30, aynı abone bir yılı doldurunca %15 pay alır. Önceki takvim yılında uygulama geliri 1 milyon ABD dolarını aşmayan geliştiriciler ve yeni başlayanlar, küçük işletme programında baştan %15 öder. Bu oran kendiliğinden uygulanmaz; hesap sahibinin başvurması gerekir.",
        "Google Play'de Türkiye için bir seçenek daha var. Google'ın takvimine göre 31 Aralık 2026'dan itibaren faturalandırma tercihi programına kaydolan uygulamalar, Google'ın sisteminin yanında kendi ödeme sistemini ya da kendi sitesine giden bir bağlantıyı da sunabilir. Google bu satışlardan da pay alır (abonelikte %10); iade ve müşteri desteği ise size kalır. Küçük bir uygulamada aradaki farkın bu yüke değip değmediğini hesaplayın.",
        "Ücretsiz ve premium planları ayırmak, deneme süresi tanımlamak ve aboneliği yenilemek mağazanın sisteminde yapılır. App Store'da yayında olan bir örnek: [PatiSkor](/isler) ücretsiz indirilir, Premium özellikler abonelikle açılır.",
      ],
    },
    {
      baslik: "Yayından sonra ne olur, teklifte ne yazmalı?",
      paragraflar: [
        "Yayındaki uygulamanın da düzenli güncellenmesi gerekir. Google Play, yeni uygulamaların ve güncellemelerin güncel bir Android sürümüne göre hazırlanmasını ister; alt sınır Ağustos 2025'te Android 15, Ağustos 2026'da Android 16 oldu. Eski bir sürüme göre hazırlanmış uygulama, daha yeni Android sürümlü telefonlardaki yeni kullanıcılara gösterilmez. Apple da üç yıldır güncellenmeyen ve çok az indirilen uygulamaları, 90 gün süre tanıdıktan sonra mağazadan kaldırabilir.",
        "Çökme ve kullanım raporlarına bakmak, kullanıcı yorumlarını izlemek ve yeni özellikleri planlamak da bu dönemin işidir. Hangi firmayla çalışırsanız çalışın, teklifte şunlar yazılı olsun:",
      ],
      maddeler: [
        "Uygulamanın hangi mağazalarda yayınlanacağı, mağaza metnini ve görsellerini kimin hazırlayacağı",
        "Ekran ekran kapsam ve sonraki sürüme bırakılan özellikler",
        "Mağaza eksik bulursa düzeltmenin fiyata dahil olup olmadığı",
        "Sunucunun ve yönetim panelinin yıllık ücreti",
        "Yeni iOS ve Android sürümleri için güncellemeyi kimin yapacağı ve nasıl ücretlendirileceği",
        "Kaynak kodun (uygulamanın düzenlenebilir hâli) ve kullanıcı verilerinin kimde kalacağı",
      ],
    },
  ],
  sss: [
    {
      soru: "Uygulama yaptırmak için şirketim olması gerekir mi?",
      cevap:
        "Uygulamayı kişi olarak yayınlayacaksanız gerekmez; iki mağazada da kişi adına hesap açılır. Finans ve sağlık gibi alanlarda ise iki mağaza da uygulamayı şirket hesabından ister. Uygulamadan gelir elde edecekseniz vergi tarafını hesabı açmadan önce mali müşavirinize sorun.",
    },
    {
      soru: "Sitemi olduğu gibi uygulamaya çevirebilir miyim?",
      cevap:
        "Yalnız sitenizi açan bir uygulama incelemeden dönebilir: Apple, uygulamanın paketlenmiş bir siteden fazlasını sunmasını ister. Müşterinizin sitenize çabuk dönmesi yetiyorsa siteyi telefonunun ana ekranına ekletin; iPhone'da da Android'de de bunun için mağaza gerekmez.",
    },
    {
      soru: "Mağaza uygulamayı reddederse ne olur?",
      cevap:
        "Apple hangi kurala uyulmadığını yazar; eksik düzeltilir, uygulama yeniden gönderilir. Kararı yanlış buluyorsanız itiraz da edebilirsiniz.",
    },
    {
      soru: "Uygulama ne kadar sürede yayına girer?",
      cevap:
        "Yazım süresi kapsama göre değişir; görüşmeden sonra yazılı bir takvim veririz. Mağaza tarafında Apple, başvuruların %90'ını genellikle 48 saatten kısa sürede incelediğini yazıyor. Şirket hesabı ya da Google Play'in kapalı testi gerekiyorsa onların süresini de takvime ekleyin.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      {
        ad: "Apple: geliştirici programına kayıt ve yıllık ücret",
        adres: "https://developer.apple.com/support/enrollment/",
      },
      {
        ad: "Apple: hesaptaki roller, kişi ve şirket hesabının farkı",
        adres: "https://developer.apple.com/help/account/access/roles/",
      },
      { ad: "Apple: üyeliğin yenilenmesi", adres: "https://developer.apple.com/support/renewal/" },
      { ad: "Apple: App Store inceleme kuralları", adres: "https://developer.apple.com/app-store/review/guidelines/" },
      { ad: "Apple: inceleme süresi ve itiraz", adres: "https://developer.apple.com/distribute/app-review/" },
      { ad: "Apple: abonelikten alınan pay", adres: "https://developer.apple.com/app-store/subscriptions/" },
      {
        ad: "Apple: küçük işletme programı",
        adres: "https://developer.apple.com/app-store/small-business-program/",
      },
      {
        ad: "Apple: güncellenmeyen uygulamaların kaldırılması",
        adres: "https://developer.apple.com/support/app-store-improvements/",
      },
      {
        ad: "Google Play: hesap açma ve kayıt ücreti",
        adres: "https://support.google.com/googleplay/android-developer/answer/6112435?hl=tr",
      },
      {
        ad: "Google Play: hesap için istenen ve mağazada görünen bilgiler",
        adres: "https://support.google.com/googleplay/android-developer/answer/13628312?hl=tr",
      },
      {
        ad: "Google Play: kişisel hesap mı, kurumsal hesap mı",
        adres: "https://support.google.com/googleplay/android-developer/answer/13634885?hl=tr",
      },
      {
        ad: "Google Play: yeni kişisel hesaplarda test şartı",
        adres: "https://support.google.com/googleplay/android-developer/answer/14151465?hl=tr",
      },
      {
        ad: "Google Play: uygulamada hesap silme şartı",
        adres: "https://support.google.com/googleplay/android-developer/answer/13327111?hl=tr",
      },
      {
        ad: "Google Play: uygulama içi ödemeler politikası",
        adres: "https://support.google.com/googleplay/android-developer/answer/9858738?hl=tr",
      },
      {
        ad: "Google Play: hizmet ücretleri",
        adres: "https://support.google.com/googleplay/android-developer/answer/112622?hl=tr",
      },
      {
        ad: "Google: Türkiye'de Google Play ödeme seçenekleri (20 Kasım 2026)",
        adres: "https://blog.google/intl/tr-tr/sirket-haberleri/google-play-is-modeli-ile-ilgili-guncellemeler/",
      },
      {
        ad: "Google Play: faturalandırma tercihi programı ve ülke takvimi (İngilizce)",
        adres: "https://support.google.com/googleplay/android-developer/answer/17161464?hl=en",
      },
      {
        ad: "Google Play: hedef Android sürümü şartı",
        adres: "https://support.google.com/googleplay/android-developer/answer/11926878?hl=tr",
      },
    ],
  },
};

export default yazi;
