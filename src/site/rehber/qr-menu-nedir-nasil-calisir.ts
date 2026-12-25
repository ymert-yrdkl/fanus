import type { RehberYazisi } from "./turler";

// Fiyat, paket içeriği ve çalışma biçimi: src/site/icerik.ts › PAKETLER (qr-menu), HIZMETLER (qr-menu); KDV hariç.
// Dış bilgilerin kaynakları (hepsi 25 Aralık 2026'da okundu):
// - Fiyat listesi (giriş kapıları, masalar, karekod, istenince ayrıca verme): Fiyat Etiketi Yönetmeliği m.8, güncel metin
//   mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.19819.pdf ; değişiklik RG 11.10.2025/33044
//   resmigazete.gov.tr/eskiler/2025/10/20251011-6.htm
// - iPhone'da Kamera uygulaması kodu okur, çıkan bağlantıya dokunulur: support.apple.com/tr-tr/guide/iphone/iphe8bda8762/ios
// - Yerleşik kamera için Android 9 ve sonrası, kodu yaklaşık 30 cm uzaktan okutma:
//   support.google.com/accounts/answer/9283368?hl=tr&co=GENIE.Platform%3DAndroid
// - Kodun dört yanında en az dört kare boşluk, veri arttıkça karelerin çoğalması: qrcode.com/en/howto/code.html (DENSO WAVE)
// - Eldeki alana sığan en büyük boyda basmak, kareler büyüdükçe kolay okunması: qrcode.com/en/howto/cell.html (DENSO WAVE,
//   26 Aralık 2026'da okundu)
// - Abonelik ya da deneme bitince kodun çalışmaması ve kendi alan adının ayrıca ücretli olması: abonelikle çalışan bir menü ve
//   bir kod hizmetinin yardım ve fiyat sayfaları; adları bilerek yazılmadı. Metinde bu yüzden "genellikle" ve "çalışmayabilir"
// - Emre Pide'nin menüsü (beş kategori, 1 ve 1,5 porsiyon fiyatı, telefon ve WhatsApp): menu.emrepide.com.tr
const yazi: RehberYazisi = {
  adres: "qr-menu-nedir-nasil-calisir",
  baslik: "QR menü nedir, nasıl çalışır?",
  seoBasligi: "QR Menü Nedir, Nasıl Çalışır?",
  aciklama:
    "PDF menü, abonelikli menü ve kendi menünüz tek tabloda. Kodu okutunca ne olduğu, QR menünün adım adım yapılışı ve kodun masada konacağı yer.",
  ozet: "Restoran, kafe ve pastane sahipleri için: üç menü türünün farkı, kurulum adımları, kodu masaya yerleştirme ve basılı fiyat listesinin durumu.",
  kisaCevap:
    "QR menü, telefonda açılan menü sayfanız ile o sayfanın adresini taşıyan karekoddur. Müşteri masadaki kodu telefonunun kamerasıyla okutur, menü tarayıcıda açılır; uygulama indirmesi gerekmez. Fiyatı panelden değiştirirsiniz, masadaki kod aynı kalır.",
  tarih: "2026-10-26",
  guncelleme: "2026-12-25",
  okumaDakika: 5,
  ilgiliHizmet: "qr-menu",
  ilgiliIs: "emrepide",
  bolumler: [
    {
      baslik: "Müşteri kodu okutunca ne görür?",
      paragraflar: [
        "Kamerayı koda tutunca ekranda bir bağlantı belirir, dokununca menü açılır. iPhone'da Kamera uygulaması, Android 9 ve sonrasında telefonun kendi kamerası kodu okur.",
        "Kategoriler, ürün fotoğrafları, açıklamalar ve fiyatlar telefona uygun bir düzende görünür. Ürün fotoğrafı, menüyü ilk kez gören misafirin seçimini kolaylaştırır; içindekileri açıklamaya yazmak da garsona sorulan soruları azaltabilir.",
        "Menü internetten açıldığı için telefonun bağlantısı olmalıdır. İşletmenizde çekim zayıfsa misafir Wi-Fi bilgisini kodun yanına yazın. Yazılar telefonda rahat okunacak büyüklükte, fotoğraflar hızlı yüklenecek boyutta olsun.",
        "Menüye telefonla arama ve WhatsApp'tan sipariş düğmeleri de eklenebilir. Örneğin [Emre Pide'nin QR menüsünde](/isler/emre-pide) beş kategori, 1 ve 1,5 porsiyon fiyatları var; müşteri telefonla ya da WhatsApp'tan sipariş verir. İşletmenin tanıtım sitesi ayrı adreste durur; böyle bir site de düşünüyorsanız [tek sayfa mı, kurumsal site mi yazısı](/rehber/tek-sayfa-mi-kurumsal-site-mi) seçimi kolaylaştırır.",
      ],
    },
    {
      baslik: "Fiyatı değiştirince ne olur?",
      paragraflar: [
        "QR kod menünün kendisini değil, adresini taşır. Fiyatı ya da ürünü yönetim panelinden değiştirdiğinizde aynı kodla açılan menü güncel hâliyle görünür; kodu yeniden bastırmanız gerekmez.",
        "Masadaki kodların açtığı adres yıllarca aynı kalacağı için onu dikkatle seçin. Menü kendi alan adınızın (işletmenizin internet adresi) altında durursa, hizmet sağlayıcınızı değiştirseniz bile masadaki kodlar çalışmaya devam edebilir. Örneğin Emre Pide'nin menüsü menu.emrepide.com.tr adresinde açılır.",
        "Menü panelini seçerken şunları kendiniz yapabildiğinize bakın:",
      ],
      maddeler: [
        "Fiyatı anında değiştirmek",
        "Ürün eklemek, gizlemek ve sıralamak",
        "Porsiyona göre fiyat vermek (1 porsiyon, 1,5 porsiyon gibi)",
        "Günün önerisini ve tükenen ürünü işaretlemek",
        "Bunların hepsini telefondan da yapmak",
      ],
    },
    {
      baslik: "PDF menü mü, abonelikli menü mü, kendi menünüz mü?",
      paragraflar: [
        "Üçünde de masadaki kod aynı görünür; fark, kodun açtığı sayfanın kimin elinde durduğudur. PDF menü, basılı menünüzün internete yüklenen dosyasıdır. Abonelikli menü, hazır bir menü programını aylık ya da yıllık ücretle kullanmaktır. Kendi menünüz, işletmeniz için kurulan ve kendi adresinizde duran sayfadır.",
        "PDF seçerseniz dosyanın bağlantısına dikkat edin: dosya yenilenince adresi de değişebilir ve masadaki kod eski menüyü ya da boş bir sayfayı açar. Abonelik seçerseniz önce şunları sorun: ödeme biterse kod ne gösterir, ürün listesini dosya olarak alabilir miyim?",
        "Bizim [QR menü hizmetimizde](/hizmetler/qr-menu) kurulum bir kez ödenir ve ₺9.999 +KDV'den başlar; yıllık yenileme ₺2.399 +KDV'dir, sunucu, güncelleme ve yedeği kapsar. Başlangıç fiyatı tek dilli menü içindir, ürün sayısında sınır yoktur; dil, şube ve masadan sipariş fiyatı artırır.",
        "Masalar için baskıya hazır kodlar, işletmenizin logosu ve renkleriyle gelir. Menünüzü [iletişim sayfamızdan](/iletisim) gönderirseniz kapsamı birlikte belirleriz.",
      ],
      tablo: {
        ad: "PDF menü, abonelikli menü ve kendi menünüzün karşılaştırması",
        basliklar: ["Karşılaştırma", "PDF menü", "Abonelikli menü", "Kendi menünüz"],
        satirlar: [
          ["İlk ödeme", "Yok; dosya zaten sizde", "Genellikle düşük", "Kurulum ücreti"],
          ["Sonraki yıllar", "Dosyanın durduğu yerin ücreti", "Abonelik sürer", "Yıllık yenileme"],
          ["Fiyat değişince", "Dosyayı yeniden hazırlayıp yüklersiniz", "Panelden, hemen", "Aynı şekilde panelden"],
          [
            "Telefonda okuma",
            "Sayfayı büyütmek gerekebilir",
            "Telefona uygun, hazır kalıpta",
            "Telefona uygun, size göre",
          ],
          ["Kodun açtığı adres", "Dosyanın bağlantısı", "Genellikle hizmet firmasının adresi", "Kendi alan adınız"],
          [
            "Hizmetten ayrılırsanız",
            "Dosya durdukça kod açılır",
            "Kod çalışmayabilir",
            "Alan adı sizdeyse kod değişmez",
          ],
          [
            "Kime uyar",
            "Kısa menü, seyrek fiyat değişikliği",
            "Az ödemeyle denemek isteyen",
            "Sık değişen fiyat, kalıcı menü",
          ],
        ],
      },
    },
    {
      baslik: "QR menü nasıl yapılır?",
      paragraflar: [
        "Karekodu üretmeden önce ürün listesi ve menünün adresi hazır olmalı. Bizimle çalışırsanız ilk iki adım size düşer: ürün listenizi ve fotoğraflarınızı gönderirsiniz, menü bağlantıyla onayınıza gelir. Kendiniz yapacaksanız sırayla:",
      ],
      maddeler: [
        "Listeyi çıkarın: kategori, ürün adı, kısa açıklama, porsiyon ve vergiler dahil fiyat. Bir tabloya yazın; basılı listeyi de aynı tablodan hazırlarsınız.",
        "Fotoğrafları çekin: önce adından ne olduğu anlaşılmayan ürünleri, hepsini aynı ışıkta.",
        "Menü türünü ve adresini seçin: adres kısa olsun ve değişmesin. Adres uzadıkça koddaki kareler çoğalıp küçülür, okutmak zorlaşır.",
        "Ürünleri girin, sonra telefondaki fiyatları basılı listeyle satır satır karşılaştırın.",
        "Kodu üretin: kod menünün kendi adresini taşısın. Araya bir kod hizmetinin kısa adresi girerse o hizmetin aboneliği bitince kod çalışmayabilir.",
        "Tek bir kod basıp deneyin: masada, akşam ışığında, yaklaşık 30 cm uzaktan ve birkaç farklı telefonla.",
        "Hepsi okuyorsa bütün masaların kodunu bastırın, birkaç yedek ayırın.",
      ],
    },
    {
      baslik: "Kod masada nereye konur?",
      paragraflar: [
        "Kod, oturan birinin telefonu kaldırıp rahatça okutabileceği yerde ve yeterli büyüklükte olmalı. Masa standı, yapışkan etiket ya da masa kartı kullanılabilir; parlak yüzeyler ışığı yansıtıp okutmayı zorlaştırabilir.",
        "Aynı kodu vitrine ve paket servis poşetine de basabilir, menünün bağlantısını sosyal medya hesabınıza koyabilirsiniz; menüye evden bakan müşteri de aynı güncel fiyatları görür.",
      ],
      maddeler: [
        "Kodun yanına kısa bir yönlendirme yazın: “Menü için kameranızla okutun.”",
        "Kodu peçetelik ya da tuzluk gibi masadaki eşyaların arkasında kalmayacağı bir yere koyun.",
        "Kodun her yanında en az dört küçük kare (kodu oluşturan karelerden) genişliğinde boşluk bırakın; yazı, çerçeve ya da logo buraya girmesin.",
        "Karta logonuzu ve renklerinizi koyun; misafir kodun size ait olduğunu anlasın.",
        "Arada bir kodların üstüne başka bir etiket yapıştırılıp yapıştırılmadığına bakın; yabancı bir kod misafiri başka bir sayfaya götürür.",
      ],
    },
    {
      baslik: "Yabancı misafir için çok dilli menü",
      paragraflar: [
        "Turist ya da yabancı misafir ağırlıyorsanız menü birden çok dilde hazırlanabilir. Misafir dilini seçer, aynı ürünleri ve fiyatları kendi dilinde görür.",
        "Çeviride ürün adını birebir çevirmek yerine kısa bir açıklama eklemek daha anlaşılır olur: yöresel bir yemeğin adı çoğu zaman olduğu gibi kalır, altına içindekiler yazılır. Fiyat tek yerden yönetildiğinde her dilde aynı anda güncellenir.",
        "Dil seçimi menünün başında, kolay görülen bir yerde olmalı. Menünün misafirin telefonundaki dile göre kendiliğinden açılması da mümkündür; misafir isterse dili yine kendisi değiştirir.",
      ],
    },
    {
      baslik: "QR menü varken basılı fiyat listesi kalkar mı?",
      paragraflar: [
        "Kalkmaz. Fiyat Etiketi Yönetmeliği'ne göre fiyat listesi her giriş kapısının önünde durur; masadaki liste karekodla gösterilebilir, ama müşteri isterse liste ayrıca verilir. Menüde yazması zorunlu bilgileri ve tarihleri [QR menü zorunlu mu yazısı](/rehber/qr-menu-zorunlu-mu) anlatıyor.",
      ],
    },
  ],
  sss: [
    {
      soru: "Müşterinin telefonu kodu okumazsa ne yapmalıyım?",
      cevap:
        "Kamerayı koda biraz yaklaştırıp uzaklaştırmasını ve internetinin açık olduğuna bakmasını isteyin. Eski telefonlarda ayrı bir kod okuma uygulaması gerekebilir. Yine olmazsa basılı listeyi verin; kasada birkaç tane bulundurun.",
    },
    {
      soru: "Her masaya ayrı kod gerekir mi?",
      cevap:
        "Yalnız menüyü göstermek için gerekmez, bütün masalarda aynı kod kullanılır. Masadan sipariş alacaksanız siparişin hangi masadan geldiği bilinsin diye her masaya kendi numarasını taşıyan ayrı bir kod verilir.",
    },
    {
      soru: "Ücretsiz QR menü yapabilir miyim?",
      cevap:
        "Evet. Menünüzün PDF'ini internete yükleyip bağlantısından ücretsiz bir araçla kod oluşturabilirsiniz. Kodu bastırmadan önce aracın süre koyup koymadığına bakın; bazı araçların kodu deneme süresi bitince çalışmaz.",
    },
    {
      soru: "Karekodu kaç santim bastırmalıyım?",
      cevap:
        "Herkese uyan tek bir ölçü yok. QR kodu geliştiren DENSO WAVE, ayırdığınız alana sığan en büyük boyu öneriyor; kareler büyüdükçe kod daha kolay okunur. Kararsızsanız aynı kodu iki üç boyda basıp masada telefonla deneyin.",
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
        ad: "Resmî Gazete, 11 Ekim 2025, sayı 33044: fiyat listesi ve karekod",
        adres: "https://www.resmigazete.gov.tr/eskiler/2025/10/20251011-6.htm",
      },
      {
        ad: "Apple: iPhone kamerasıyla QR kodu okutma",
        adres: "https://support.apple.com/tr-tr/guide/iphone/iphe8bda8762/ios",
      },
      {
        ad: "Google: Android telefonla QR kodu okutma",
        adres: "https://support.google.com/accounts/answer/9283368?hl=tr&co=GENIE.Platform%3DAndroid",
      },
      {
        ad: "DENSO WAVE: QR kodun kenar boşluğu (İngilizce)",
        adres: "https://www.qrcode.com/en/howto/code.html",
      },
      {
        ad: "DENSO WAVE: QR kodun baskı boyu (İngilizce)",
        adres: "https://www.qrcode.com/en/howto/cell.html",
      },
    ],
  },
};

export default yazi;
