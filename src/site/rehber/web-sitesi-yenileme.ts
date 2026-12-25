import type { RehberYazisi } from "./turler";

// Kaynaklar (hepsi 25 Aralık 2026'da okundu; Google'ın Türkçe sayfaları makine çevirisi olduğu için taşıma, barındırma,
// adres değişikliği, sahiplik, DNS ve MX sayfalarından alınanlar İngilizce asıllarıyla karşılaştırıldı):
// - Google Arama Merkezi, site taşıma: developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=tr
//   (eski-yeni adres listesi; 301/308 kalıcı yönlendirme ve PageRank kaybı olmaması; toplu ana sayfa yönlendirmesinin
//   "soft 404" sayılabilmesi; karşılığı olmayan sayfada 404/410; zincir yönlendirmeden kaçınma; değişiklikleri sırayla
//   yapma; az ziyaretli zamanı seçme; noindex/robots.txt engelini kaldırma; PDF ve görseller; site haritası; profil ve
//   reklam bağlantıları; küçük ve orta sitede birkaç hafta, geçici dalgalanma; yönlendirmelerin genellikle en az 1 yıl kalması)
// - Google Arama Merkezi, barındırma değişikliği: developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes?hl=tr
//   (yeni kopyanın önce denenmesi, eski sunucunun ziyaret sıfıra inince kapatılması)
// - Adres değişikliği aracı: support.google.com/webmasters/answer/9370220?hl=tr (yalnız alan adı değişince; alan adı,
//   içerik ve adres düzeni birlikte değişirse muhtemel ziyaret kaybı; eski alan adını en az bir yıl daha ödeme)
// - Performans raporu: support.google.com/webmasters/answer/7576553?hl=tr (son üç ayla açılır, dışa aktarılır)
// - Bağlantı raporu: support.google.com/webmasters/answer/9049606?hl=tr (bağlantıların hepsi değil, bir örneği)
// - Sayfa dizine ekleme raporu: support.google.com/webmasters/answer/7440203?hl=tr (tek sayfayı "site:" ile arama;
//   Bulunamadı (404)); URL Denetleme aracı: support.google.com/webmasters/answer/9012289?hl=tr (canlı test, noindex ve
//   robots.txt engelini gösterir)
//   "site:" araması kayıtlı bütün sayfaları göstermez, bu yüzden yazıda sayı karşılaştırması için önerilmez:
//   developers.google.com/search/docs/monitor-debug/search-operators/all-search-site?hl=tr
// - Search Console ücretsiz: support.google.com/webmasters/answer/9128668?hl=tr ; sahiplik doğrulaması, veri toplamanın
//   site eklenince başlaması: support.google.com/webmasters/answer/9008080?hl=tr
// - DNS, MX ve ad sunucusu: knowledge.workspace.google.com/admin/domains/dns-basics?hl=tr ; MX değişikliği 72 saate kadar:
//   knowledge.workspace.google.com/admin/domains/set-up-mx-records-for-google-workspace?hl=tr
// - .tr alan adı sorgusu ve kayıt kuruluşunu değiştirme hakkı: trabis.gov.tr/whois , trabis.gov.tr/FAQ/1
// Kendi deneyimimiz: next.config.ts › /hizmetler/web-otomasyonu → /hizmetler/ozel-yazilim (kalıcı, 26 Ekim 2026).
const yazi: RehberYazisi = {
  adres: "web-sitesi-yenileme",
  baslik: "Web sitesi yenileme: Google'daki yeriniz nasıl korunur?",
  seoBasligi: "Web Sitesi Yenileme: Sıralamayı Koruma Listesi",
  aciklama:
    "Web sitesi yenilerken alınacak listeler, eski adreslerin yönlendirilmesi, e-posta kesintisine karşı önlem, yayın günü kontrolleri ve beklenen dalgalanma.",
  ozet: "Sitesini değiştirecek işletme sahibi için: hangi belirti yeni site ister, eski site kapanmadan neler alınır, yayın günü ve sonraki haftalarda nereye bakılır.",
  kisaCevap:
    "Google'daki yerinizi korumak için adresi değişen her sayfayı, yeni sitede aynı konuyu anlatan sayfaya kalıcı olarak yönlendirin; çok ziyaret alan sayfaların başlığını ve metnini değiştirmeden taşıyın. Google'a göre sıralama bu sırada geçici olarak oynayabilir, küçük ve orta sitelerde geçiş birkaç hafta sürebilir. Sunucu ya da alan adı ayarı da değişiyorsa e-posta ayarlarını önceden kopyalayın, yoksa e-postanız kesilebilir.",
  tarih: "2026-12-25",
  okumaDakika: 6,
  ilgiliHizmet: "kurumsal-site",
  bolumler: [
    {
      baslik: "Sitenizi yenilemeniz gerekiyor mu?",
      paragraflar: [
        "Tablodaki ilk üç belirti yeni site ister. Öbürlerinde önce son sütundaki işi yaptırın; düzeltme var olan sitede yapılınca sayfa adresleriniz değişmez, aşağıdaki taşıma işi de gerekmez.",
      ],
      tablo: {
        ad: "Site yenileme belirtileri: ne anlama gelir, ne yapılır",
        basliklar: ["Belirti", "Ne anlama gelir", "Ne yapılır"],
        satirlar: [
          ["Telefonda yazılar küçük, sayfa yana kayıyor", "Site telefona göre yapılmamış", "Yenileyin"],
          ["Siteyi yapan “altyapı güncelleme almıyor” diyor", "Güvenlik açıkları kapatılamıyor", "Yenileyin"],
          ["Yeni dil ya da ürün kataloğu eklenemiyor", "Altyapı işinize dar geliyor", "Yenileyin"],
          [
            "Her metin değişikliği için birini arıyorsunuz",
            "Panel yok ya da girişi sizde değil",
            "Önce girişi isteyin; panel yoksa yenileyin",
          ],
          [
            "Yalnız görünüşü eski",
            "Adresler ve metinler iş görüyor olabilir",
            "Adresleri değiştirmeden tasarımı yenileyin",
          ],
          [
            "Google'da yalnız firma adınızla çıkıyorsunuz",
            "Hizmetlerin ayrı sayfası olmayabilir",
            "Önce hizmet sayfalarını ekletin",
          ],
          ["Sayfalar geç açılıyor", "Görseller ağır, sunucu yavaş olabilir", "Önce bu ikisini düzelttirin"],
          [
            "Tarayıcı “güvenli değil” uyarısı veriyor",
            "Güvenlik (SSL) sertifikası yok ya da bitmiş",
            "Sertifikayı kurdurun",
          ],
          ["Fiyat, adres ya da telefon eski", "Siteyle ilgilenen kimse yok", "Metni düzelttirin"],
        ],
      },
    },
    {
      baslik: "Eski site kapanmadan bu listeleri alın",
      paragraflar: [
        "Eski site kapanınca panel girişi, dosyalar ve sayfa listesi de gider. Aşağıdaki listelerin ikisi Search Console'dan çıkar: Google'ın bu ücretsiz aracı, hangi sayfanızın hangi aramada göründüğünü ve kaç kez tıklandığını gösterir. Siteniz orada ekli değilse bugün ekletin; Google veriyi site eklendikten sonra toplamaya başlar.",
        "Eski adresleri kimin yönlendireceği, metin ve dosyaları kimin taşıyacağı, e-posta ayarlarını kimin yapacağı teklifte yazsın. Teklifte bakılacak öbür maddeleri [web sitesi yaptırırken nelere dikkat edilmeli yazısı](/rehber/web-sitesi-yaptirirken-dikkat-edilecekler) sıralıyor. Siteyi yapacak kişiyle görüşmeye şu listelerle gidin:",
      ],
      maddeler: [
        "Adresler: alan adınızın sonuna /sitemap.xml yazıp deneyin; site haritası, yani sayfa listesi açılabilir. Açılmazsa yönetim panelindeki sayfa listesini alın.",
        "Çok ziyaret alan sayfalar: Search Console'un Performans raporunda Sayfalar sekmesini dışa aktarın. Rapor son üç ayla açılır; işiniz mevsimlikse tarih aralığını uzatın.",
        "Başlıklar ve metinler: çok ziyaret alan sayfaların başlığını, Google'da çıkan açıklamasını ve metnini bir belgeye kopyalayın.",
        "Dosyalar: PDF kataloğu, fiyat listesini ve fotoğrafları indirin. Google'a göre bunlar da aramadan ya da başka sitelerden ziyaret alıyor olabilir.",
        "Size bağlantı veren siteler: bir bölümü Search Console'un Bağlantılar raporunda görünür. Adresiniz değişince yenisini bu sitelere yazarsınız.",
        "Erişimler: alan adı, barındırma (sitenin durduğu sunucu), yönetim paneli, Search Console, ziyaret istatistiği ve e-posta hesapları. Her birinin kimin adına açıldığını yanına yazın.",
      ],
    },
    {
      baslik: "Her eski adrese bir karşılık yazın",
      paragraflar: [
        "Adres listesini üç sütunlu bir tabloya çevirin: eski adres, yeni sitedeki karşılığı, yapılacak iş. Aşağıda bir kombi servisi için doldurulmuş örnek var. Değişmesi gerekmeyen adresi aynen bırakın; ona yönlendirme gerekmez.",
        "Değişen adrese kalıcı yönlendirme kurulur: eski bağlantıya tıklayan kişi de Google da yeni sayfaya gider. Siteyi yapan kişiden geçici değil kalıcı yönlendirme isteyin; sunucu bunu 301 ya da 308 koduyla bildirir. Google'a göre kalıcı yönlendirme, başka sitelerden aldığınız bağlantıların değerini düşürmez. Kendi sitemizde [özel yazılım](/hizmetler/ozel-yazilim) sayfamızın adresini değiştirdik, eskisini kalıcı olarak yenisine yönlendirdik.",
        "Bütün eski adresleri ana sayfaya yollamayın. “Kombi bakımı” arayıp gelen kişi ana sayfada aradığını bulamaz, Google da bunu “sayfa bulunamadı” sayabilir.",
        "Siteyi daha önce de yenilediyseniz o günkü yönlendirmeler duruyor olabilir. Onları da doğrudan son adrese çevirtin; Google art arda dizilen yönlendirmelerden kaçınmanızı öneriyor.",
      ],
      tablo: {
        ad: "Bir kombi servisi için örnek yönlendirme tablosu",
        basliklar: ["Eski adres", "Yeni sitede", "Yapılacak iş"],
        satirlar: [
          ["/iletisim", "Aynı adreste", "Bir şey yapılmaz"],
          ["/hizmet.php?id=3", "/kombi-bakimi", "Kalıcı yönlendirme"],
          ["/petek-temizleme, /tesisat-yikama", "İkisi /tesisat-temizligi sayfasında", "İkisi de oraya yönlenir"],
          ["/katalog-2024.pdf", "/katalog.pdf", "Kalıcı yönlendirme"],
          ["/2019-yaz-kampanyasi", "Karşılığı yok", "“Sayfa bulunamadı” (404) yanıtı verir"],
        ],
      },
    },
    {
      baslik: "Başlıkları ve metinleri değiştirmeden taşıyın",
      paragraflar: [
        "Çok ziyaret alan sayfanın başlığı, metni ve fotoğrafları yeni tasarıma olduğu gibi geçsin. Ziyaretçi o sayfayı oradaki sözcükleri arayarak buldu; yeni tasarımda metin iki satıra inerse aradığı cevap da sayfadan çıkar. Bizde [kurumsal web sitesi](/hizmetler/kurumsal-site) taslağı onaya bağlantıyla gelir; eski sitenizle yan yana açıp eksik metin arayabilirsiniz.",
        "Alan adını da değiştirecekseniz önce yeni ada taşının, tasarımı sonra değiştirin. Google da değişiklikleri arka arkaya yapmanızı öneriyor; alan adı, içerik ve adres düzeni birlikte değişirse büyük olasılıkla ziyaret kaybedeceğinizi yazıyor.",
        "Metinleri düzeltmek istiyorsanız yeni site yerine oturduktan sonra sayfa sayfa düzeltin. Ziyaret değişirse sebebinin tasarım mı, metin mi olduğunu ancak böyle ayırırsınız.",
        "Çok sayfalı siteyi tek sayfaya indirirseniz hizmetlerinizin Google'da ayrı ayrı bulunan sayfaları kalkar. Hangi yapının size uyduğunu [tek sayfa mı, kurumsal site mi yazısı](/rehber/tek-sayfa-mi-kurumsal-site-mi) anlatıyor.",
      ],
    },
    {
      baslik: "Alan adınız ve e-postanız kesilmesin",
      paragraflar: [
        "Alan adınızın arkasında DNS kayıtları denen bir ayar listesi durur ve telefon rehberi gibi çalışır. Bir satır sitenizin hangi sunucuda olduğunu, MX adlı satır size yazılan e-postaların hangi sunucuya gideceğini söyler.",
        "Yeni site başka bir sunucuya kurulursa yalnız siteyi gösteren satırlar değişmelidir. Listenin durduğu yer (ad sunucusu) de değişecekse MX dahil bütün satırlar yeni yerde önceden hazır olsun. MX unutulursa site açılır ama e-posta gelmez; site düzgün göründüğü için bunu hemen fark etmeyebilirsiniz.",
      ],
      maddeler: [
        "DNS kayıtlarının tamamının ekran görüntüsünü alın, değişiklikten sonra satır satır karşılaştırın.",
        "Posta kutularınızın nerede durduğunu sorun. Eski barındırma paketinin içindeyse kutuları ve eski yazışmaları paket kapanmadan taşıtın.",
        "MX satırı değişecekse bunu yazışmanın az olduğu bir güne koyun; Google'a göre yeni kaydın tanınması 72 saati bulabilir.",
        "Eski barındırmayı yayın günü kapatmayın. Google, eski sunucuya gelen ziyaret sıfıra inince kapatabileceğinizi yazıyor.",
        "Alan adının bitiş tarihine bakın; iş sürerken süresi dolmasın.",
      ],
    },
    {
      baslik: "Yayın günü neleri kontrol edeceksiniz?",
      paragraflar: [
        "Google, taşımayı ziyaretin az olduğu bir zamana denk getirmenizi öneriyor; aksaklık olursa daha az kişi etkilenir. Siteyi yapan kişi o gün ve ertesi gün ulaşılabilir olsun. Yeni site açılınca şunları sırayla deneyin:",
      ],
      maddeler: [
        "Arama engeli: deneme sırasında siteyi Google'a kapatan ayar (noindex ya da robots.txt kuralı) kalırsa yeni sayfalar Google'a girmeyebilir. Search Console'daki URL Denetleme aracının canlı testi, engel sürüyorsa söyler.",
        "Eski adresler: çok ziyaret alan sayfaların eski adreslerini telefonda tek tek açın; her biri doğru sayfaya gitsin.",
        "Site içi bağlantılar: menüdeki ve metinlerdeki bağlantılar doğrudan yeni adresi açsın.",
        "Güvenli bağlantı: adres çubuğunda “güvenli değil” uyarısı çıkmasın.",
        "Formlar ve düğmeler: kendinize bir form gönderin, telefon ve WhatsApp düğmelerine basın.",
        "E-posta: şirket adresinize dışarıdan bir ileti gönderin, gelen iletiyi yanıtlayın.",
        "Search Console: yeni site haritasını gönderin. Sitenin size ait olduğunu gösteren doğrulama dosyası ya da etiketi yeni siteye geçmemişse erişiminiz bir süre sonra kapanır.",
        "Dışarıdaki bağlantılar: Google İşletme Profili, sosyal medya hesapları ve reklamlar yeni adresi açsın.",
      ],
    },
    {
      baslik: "Yayından sonra ne kadar dalgalanma beklenir?",
      paragraflar: [
        "Google'a göre küçük ve orta büyüklükteki sitelerde sayfaların çoğunun yeni adresine geçmesi birkaç hafta sürebilir, büyük sitelerde süre uzar; bu arada aramadaki görünürlüğünüz inip çıkabilir. Süre büyük ölçüde adres sayısına ve sunucunun hızına bağlıdır. Kesin tarih ya da belirli bir sıra sözü veren olursa dayanağını sorun.",
        "Yönlendirmeleri dalgalanma geçince kaldırtmayın. Google genellikle en az bir yıl tutulmasını öneriyor; eski adresiniz kartvizitte, katalogda ya da başka bir sitede duruyorsa süresiz bırakın. İlk haftalarda şunlara bakın:",
      ],
      maddeler: [
        "Önemli sayfalar: Google'ın arama kutusuna site: yazıp bitişiğine sayfanın yeni adresini ekleyin. Sayfa çıkıyorsa Google onu kaydetmiştir.",
        "Çıkmayan sayfa: adresini yine URL Denetleme aracına yazın; kayıtlı değilse sebebi çoğu zaman orada yazar.",
        "Bulunamadı hataları: Search Console'da, Google'ın hangi sayfalarınızı kaydettiğini gösteren sayfa dizine ekleme raporunu açın. “Bulunamadı (404)” satırındaki adresin yeni sitede karşılığı varsa yönlendirmesi eksiktir.",
        "Tıklamalar: çok ziyaret alan sayfaların tıklamasını yenilemeden önce aldığınız listeyle karşılaştırın. Tek bir sayfa düştüyse önce yönlendirmesine, sonra metnine bakın.",
      ],
    },
  ],
  sss: [
    {
      soru: "Site yenilenirken yayından kalkar mı?",
      cevap:
        "Kalkması gerekmez. Yeni site ayrı bir deneme adresinde, Google'a kapalı olarak hazırlanır; eski site o sırada yayında kalır. Siz onaylayınca alan adı yeni siteye çevrilir.",
    },
    {
      soru: "Alan adım da değişirse Google'a bildirmem gerekir mi?",
      cevap:
        "Evet, yönlendirmeler kurulduktan sonra Search Console'daki Adres değişikliği aracıyla bildirilir. Alan adı aynı kalıp yalnız sayfa adresleri değişiyorsa bu araç kullanılmaz. Google, eski alan adının ücretini de en az bir yıl daha ödemenizi öneriyor; başkası alıp kötüye kullanmasın.",
    },
    {
      soru: "Eski siteyi yapan kişiye ulaşamıyorum, ne yapabilirim?",
      cevap:
        "Yeni site o kişi olmadan da kurulabilir, yeter ki alan adına erişin. Alan adı sizin ya da şirketinizin adınaysa kayıt kuruluşuna (alan adını satan firma) başvurun; .tr uzantılarda bu kuruluşu TRABİS'in alan adı sorgusu gösterir, isterseniz başka kuruluşa da geçebilirsiniz. Yayındaki metinleri, fotoğrafları ve sayfa adreslerini bugün bilgisayarınıza kaydedin.",
    },
    {
      soru: "Yıllık yenileme ücreti sitenin baştan yapılmasını kapsar mı?",
      cevap:
        "Hayır, ikisi ayrı iştir. Bizde yıllık yenileme ₺2.399 +KDV'dir ve yayındaki siteyi ayakta tutan işleri kapsar: sunucu, SSL, güvenlik ve yazılım güncellemeleri, yedekleme, kesinti izleme, küçük değişiklikler için destek. Siteyi baştan tasarlamak ayrıca fiyatlanır.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      {
        ad: "Google Arama Merkezi: Bir siteyi taşıma",
        adres: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=tr",
      },
      {
        ad: "Google Arama Merkezi: Barındırma hizmetinizi değiştirme",
        adres: "https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes?hl=tr",
      },
      {
        ad: "Search Console Yardımı: Adres değişikliği aracı",
        adres: "https://support.google.com/webmasters/answer/9370220?hl=tr",
      },
      {
        ad: "Search Console Yardımı: Performans raporu",
        adres: "https://support.google.com/webmasters/answer/7576553?hl=tr",
      },
      {
        ad: "Search Console Yardımı: Bağlantı raporu",
        adres: "https://support.google.com/webmasters/answer/9049606?hl=tr",
      },
      {
        ad: "Search Console Yardımı: Sayfa dizine ekleme raporu",
        adres: "https://support.google.com/webmasters/answer/7440203?hl=tr",
      },
      {
        ad: "Search Console Yardımı: URL Denetleme aracı",
        adres: "https://support.google.com/webmasters/answer/9012289?hl=tr",
      },
      {
        ad: "Search Console Yardımı: Sitenin sahibi olduğunuzu doğrulama",
        adres: "https://support.google.com/webmasters/answer/9008080?hl=tr",
      },
      {
        ad: "Google Workspace Yardım: DNS ile ilgili temel bilgiler",
        adres: "https://knowledge.workspace.google.com/admin/domains/dns-basics?hl=tr",
      },
      {
        ad: "Google Workspace Yardım: MX kayıtlarını ayarlama",
        adres: "https://knowledge.workspace.google.com/admin/domains/set-up-mx-records-for-google-workspace?hl=tr",
      },
      { ad: "TRABİS: Alan adı sorgusu (.tr)", adres: "https://www.trabis.gov.tr/whois" },
      { ad: "TRABİS: Sıkça sorulan sorular", adres: "https://www.trabis.gov.tr/FAQ/1" },
    ],
  },
};

export default yazi;
