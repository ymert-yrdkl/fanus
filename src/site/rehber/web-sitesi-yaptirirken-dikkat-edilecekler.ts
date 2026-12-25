import type { RehberYazisi } from "./turler";

// Kaynaklar (hepsi 25 Aralık 2026'da okundu; Google'ın Türkçe sayfaları İngilizce asıllarıyla karşılaştırıldı):
// - .tr alan adının sahibi: trabis.gov.tr/whois ; İnternet Alan Adları Tebliği m.19 (mevzuat.gov.tr, no 18752): şirket ve
//   kurum adı rehberde yayımlanır, gerçek kişinin bilgisi açık rızası yoksa yayımlanmaz. "Registrant" ve "Registrar"
//   başlıkları whois.trabis.gov.tr çıktısından (on bir alan adına bakıldı; onunda sahip adı açık, birinde gizliydi)
// - .tr yenileme uyarısı (en az üç ay kala, e-postayla), süre bitince iki ay durdurma, sonra yeniden tahsis: İnternet Alan
//   Adları Yönetmeliği m.9 (mevzuat.gov.tr, no 14416) ve trabis.gov.tr/FAQ/1 . Yetki 31 Temmuz 2026'da Siber Güvenlik
//   Başkanlığı'na geçti (7590 sayılı Kanun, Resmî Gazete 33326); yeni düzenleme çıkana kadar bu yönetmelik ve tebliğ
//   uygulanıyor (7545 sayılı Kanun geçici m.2). Yenisi çıkarsa üç ay ve iki ay süreleri yeniden kontrol edilmeli
// - .tr devri kayıt kuruluşunun formu ve belgelerle: trabis.gov.tr/FAQ/1 , Yönetmelik m.13, Tebliğ m.22
// - .com sorgusu ve başlıkları: lookup.icann.org , lookup.icann.org/en/faq ; sahip adının gizlenebilmesi (9.2) ve "kuruluş"
//   alanında yazanın sahip sayılması (6.6.2): icann.org/en/contracted-parties/consensus-policies/registration-data-policy
// - Parasını müşteri ödese de geliştiricinin sahip görünebilmesi, kayıt kuruluşuna ödeme belgesi göstermek:
//   icann.org/resources/pages/faqs-84-2012-02-25-en
// - Alan adı hesabının parolasını web tasarımcısına vermemek: icann.org/en/blogs/details/
//   do-you-have-a-domain-name-heres-what-you-need-to-know-26-3-2018-en
// - Telif: Fikir ve Sanat Eserleri Kanunu m.48 (yapılmamış eserin devri geçersiz), m.50 (devir taahhüdü geçerli), m.52
//   (yazılı, haklar ayrı ayrı): mevzuat.gov.tr/MevzuatMetin/1.3.5846.pdf
// - Şekil serbestliği ve güvenli elektronik imza: Türk Borçlar Kanunu m.12, 14, 15: mevzuat.gov.tr/MevzuatMetin/1.5.6098.pdf
// - Birinci sıra sözü, "özel ilişki" uyarısı, para karşılığında sıralama değişmemesi, firmanın yapacaklarını açıklaması:
//   developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=tr
// - Search Console'da sahip yetkisi, "Kullanıcılar ve izinler" sayfasını yalnız sahibin görmesi:
//   support.google.com/webmasters/answer/7687615?hl=tr
// - İşletme Profili'nde sahipliğin işletmede kalması, ajansın yönetici olması; profil ücretsiz; Google gibi tanıtma ve
//   "profiliniz silinir" tehdidi yasak: support.google.com/business/answer/7353941?hl=tr ; parola paylaşmadan kullanıcı
//   ekleme: support.google.com/business/answer/3403100?hl=tr
// - Yapay zekâyla üretilen içerik: developers.google.com/search/docs/fundamentals/using-gen-ai-content?hl=tr
// - Formla kişisel veri toplarken aydınlatma (KVKK m.10): kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-
const yazi: RehberYazisi = {
  adres: "web-sitesi-yaptirirken-dikkat-edilecekler",
  baslik: "Web sitesi yaptırırken nelere dikkat edilmeli?",
  seoBasligi: "Web Sitesi Yaptırırken Nelere Dikkat Edilmeli?",
  aciklama:
    "Alan adının kimin adına kayıtlı olduğu nereden görülür, teklifte ve sözleşmede ne yazmalı, teslimde hangi hesaplar alınır: tablo ve listelerle.",
  ozet: "Firma seçerken, sözleşme yaparken ve siteyi teslim alırken neye bakacağınızı sırayla anlatıyoruz. Siteyi kendiniz yapmanızın ne zaman yettiğini de yazdık.",
  kisaCevap:
    "Alan adının sizin ya da şirketinizin adına kayıtlı olmasına, kapsamın ve yıllık giderin teklifte yazmasına, teslimde hangi hesap ve dosyaları alacağınızın baştan belli olmasına dikkat edin. Bu üçü tamamsa firmayla yollarınız ayrıldığında başka biriyle devam edebilirsiniz. Google'da birinci sıra sözü veren teklifi eleyin.",
  tarih: "2026-12-25",
  okumaDakika: 6,
  ilgiliHizmet: "kurumsal-site",
  bolumler: [
    {
      baslik: "Alan adı kimin adına kayıtlı, nereden görürsünüz?",
      paragraflar: [
        "Alan adı sitenizin adresidir; resmi sahibi, parasını ödeyen değil kayıtta adı yazandır. Web firması alan adını kendi bilgileriyle kaydettirdiyse ücretini siz vermiş olsanız bile sahip o görünür. En sade yol, siteyi yaptırmadan önce alan adını kendiniz almaktır: bir kayıt kuruluşunda (alan adını satan ve kaydını tutan firma) kendi hesabınızı açarsınız. Siteyi yapan kişiye parolanızı vermeniz gerekmez; bağlantı ayarını görüntülü görüşmede birlikte girebilirsiniz.",
        "Kayıttaki e-posta da sizin olsun. Uzantısı .tr ile biten adreslerde kayıt kuruluşu, sürenin bitmesine en az üç ay kala bu adrese e-posta gönderir. Uyarıyı kaçırıp yenilemezseniz süre bitince alan adının kullanımı durdurulur; iki ay içinde de yenilenmezse yeniden herkese açılır.",
        "Kaydı tablodaki iki resmi sorgudan kendiniz kontrol edin; sonuçta sahibi “Registrant”, kayıt kuruluşunu “Registrar” başlığının altında arayın. Ad gizliyse firmadan, alan adı hesabındaki sahip bilgisinin ekran görüntüsünü isteyin. Orada kuruluş (firma adı) alanına da bakın: .com'da o alana hangi firma yazıldıysa sahip o sayılır.",
      ],
      tablo: {
        ad: "Alan adının sahibi nereden öğrenilir",
        basliklar: ["Uzantı", "Nereye bakılır", "Sahip adı görünür mü?"],
        satirlar: [
          [
            ".com.tr ve öbür .tr uzantıları",
            "trabis.gov.tr, Alan Adı Sorgusu",
            "Şirket adı yayımlanır, kişi adı gizli olabilir",
          ],
          [".com, .net, .org", "lookup.icann.org (İngilizce)", "Gizli olabilir; kayıt kuruluşu görünür"],
          ["Hepsi", "Kayıt kuruluşundaki hesabınız", "Evet, sahip bilgisinde yazar"],
        ],
      },
    },
    {
      baslik: "Teklifleri hangi kalemlerle karşılaştırmalı?",
      paragraflar: [
        "Toplam tutara bakmadan önce her teklifi bu tabloyla okuyun; teklifte cevabı olmayan satırı firmaya yazıyla sorun. Kalemlerin fiyatı nasıl değiştirdiğini [fiyatı neyin değiştirdiği yazısı](/rehber/web-sitesi-fiyatlari-neye-gore-degisir) anlatıyor; bizim paketlerimizde nelerin dahil olduğu [web sitesi fiyatları sayfasında](/fiyatlar) yazılı.",
      ],
      tablo: {
        ad: "Web sitesi tekliflerini karşılaştırma tablosu",
        basliklar: ["Kalem", "Teklifte ne yazmalı", "Yazmıyorsa ne sorulur"],
        satirlar: [
          ["KDV", "Tutarın KDV dahil mi, hariç mi olduğu", "Faturada hangi tutarı göreceğim?"],
          ["Kapsam", "Sayfa, dil ve işlevlerin tek tek listesi", "Bu tutara tam olarak neler giriyor?"],
          ["Tasarım", "Hazır tema mı, size özel çizim mi", "Aynı görünüm başka sitelerde var mı?"],
          ["Düzeltme", "Kaç tur düzeltmenin dahil olduğu", "Taslağı beğenmezsem kaç kez değiştirtebilirim?"],
          ["İçerik girişi", "Metni, fotoğrafı, ürünü kimin gireceği", "Ben neyi, ne zamana kadar hazırlayacağım?"],
          ["Alan adı", "Kimin adına alınacağı, ücretini kimin ödeyeceği", "Kayıtta kimin adı ve e-postası yazacak?"],
          [
            "Barındırma (sitenin duracağı sunucu)",
            "Kimin hesabında, ne kadar süreyle",
            "Siteyi başka sunucuya taşıyabilir miyim?",
          ],
          [
            "Yıllık ücret",
            "Tutarı, kapsamı ve ilk ödeme tarihi",
            "Gelecek yıl ne ödeyeceğim, karşılığında ne alacağım?",
          ],
          ["Yayından sonra", "Hangi değişikliklerin ücretsiz olduğu", "Telefon numaramı değiştirmek ücretli mi?"],
          ["Takvim", "Taslak, deneme ve yayın tarihleri", "Taslağı hangi gün göreceğim?"],
        ],
      },
    },
    {
      baslik: "Web sitesi sözleşmesinde hangi maddeler olmalı?",
      paragraflar: [
        "Onayladığınız teklifi sözleşmeye ek yapın; kapsam iki belgede ayrı ayrı yazılırsa hangisinin geçerli olduğu tartışılır.",
        "Haklar maddesinde “site müşteriye aittir” cümlesiyle yetinmeyin. Fikir ve Sanat Eserleri Kanunu, telif haklarının yazılı devredilmesini ve devredilen hakların tek tek yazılmasını ister; henüz yapılmamış bir tasarımın ya da yazılımın önceden devrini geçersiz sayar. Bu yüzden başta devir sözü, teslimde ayrı bir devir belgesi gerekebilir.",
        "İmzalamadan önce metni avukatınıza okutun. Şu maddelerin hepsi yazılı olsun:",
      ],
      maddeler: [
        "Kapsam dışı iş: listede olmayan bir istek geldiğinde fiyatın nasıl belirleneceği",
        "Ödeme: hangi ödemenin hangi adım bitince yapılacağı",
        "Takvim: firmanın teslim tarihleri, sizin içerik göndereceğiniz son gün, gecikirse ne olacağı",
        "Kontrol süresi: teslimden sonra eksikleri bildirmek için kaç gününüz olduğu",
        "Vazgeçme: iş yarıda kalırsa ödenen paranın ve o güne kadar yapılanın ne olacağı",
        "Haklar: tasarımın, metnin, fotoğrafın ve yazılımın size devredildiği ya da yalnız kullanımına izin verildiği",
        "Kaynak kod: yazılımın değiştirilebilir halinin size verilip verilmeyeceği",
        "Ayrılma: başka firmaya geçerken hangi dosya ve hesapları kaç gün içinde alacağınız",
        "Kişisel veriler: formdan gelen ad ve telefonların nerede tutulduğu, kimlerin görebildiği",
      ],
    },
    {
      baslik: "Uzaktan çalışmada iş nasıl yürür?",
      paragraflar: [
        "Her adımın sonunda açıp bakabileceğiniz bir şey olmalı: görüşmeden sonra yazılı teklif, ardından bağlantıyla açılan taslak, yayından önce telefonunuzda gezdiğiniz deneme sitesi. Yalnız “çalışıyoruz” haberi geliyorsa taslağın bağlantısını isteyin. Sözleşme de uzaktan imzalanabilir: Türk Borçlar Kanunu'na göre güvenli elektronik imza (e-imza), elle atılan imzayla aynı sonucu doğurur.",
        "Kararları yazıya dökün. Telefonda konuştuğunuz değişikliği aynı gün e-postayla özetleyin. Düzeltmeyi ekran görüntüsünün üstünde işaretleyin; “biraz daha canlı olsun” yerine neyin nasıl değişeceğini yazın. Onayladığınız taslağın bağlantısını ve tarihini saklayın, iki tarafta da son sözü tek kişi söylesin.",
        "Firmayı yayındaki işlerinden tanıyın: üç sitesini telefonunuzda açın, sahiplerinden birini arayıp işin söylenen günde bitip bitmediğini ve sonradan firmaya ulaşıp ulaşamadığını sorun.",
        "Biz de uzaktan çalışıyoruz: telefonla ya da görüntülü görüştükten sonra kapsamı, fiyatı ve takvimi yazılı veririz. Taslak onayınıza bağlantıyla gelir, siteyi yayından önce kendiniz denersiniz, teklifte olmayan bir kalem sonradan faturaya eklenmez. [Yayındaki işlerimize](/isler) bakabilir, ihtiyacınızı [iletişim sayfasından](/iletisim) yazabilirsiniz.",
      ],
    },
    {
      baslik: "Teslim günü neleri almalısınız?",
      paragraflar: [
        "Listedeki hesaplara teslim günü kendiniz girin; çalışmayan parola, firma hâlâ işin başındayken ortaya çıksın. Eksik kalanı aynı gün yazıyla bildirin.",
      ],
      maddeler: [
        "Alan adı hesabı: kendi e-postanızla girin; sahip bilgisine ve bitiş tarihine bakın.",
        "Yönetim paneli (metin ve görselleri değiştirdiğiniz ekran): size ait, yönetici yetkili bir kullanıcı. Bir metni değiştirip geri alarak deneyin.",
        "Search Console (Google'ın, sitenizin aramada nasıl göründüğünü gösteren aracı): Google hesabınız “sahip” olarak eklensin. Ayarlar altında Kullanıcılar ve izinler sayfasını görüyorsanız sahipsiniz.",
        "Google İşletme Profili: sahibi siz olun, firma yönetici olarak eklensin. Google, sahipliğin işletmede kalmasını şart koşar; parolanızı vermeniz de gerekmez.",
        "İçerik: metinler, çeviriler, logo ve fotoğrafların asıl dosyaları. Sitedeki küçültülmüş kopyalar baskıda işe yaramayabilir.",
        "Formlar: bir deneme mesajı gönderin, hangi e-postaya düştüğünü görün.",
        "Yedek: sitenin dosyalarının ve verisinin bir kopyası; yedeği kimin, ne sıklıkla aldığı.",
        "Barındırma: hesabın kimin adına açıldığı ve bitiş tarihi.",
        "Devir belgesi: sözleşmede hak devri varsa, biten iş için imzalı belge.",
      ],
    },
    {
      baslik: "Hangi işaretlerde başka firmaya bakmalısınız?",
      paragraflar: [
        "Google'ın kendi belgesine göre kimse arama sonuçlarında birinci sıra sözü veremez, para karşılığında da sıralama değişmez. Belge, Google'la özel ilişkisi olduğunu söyleyen firmalara karşı da uyarıyor. Firmaya “Google için tam olarak ne yapacaksınız?” diye sorun; işleri tek tek sayamıyorsa o teklifi eleyin. Öbür işaretler:",
      ],
      maddeler: [
        "Alan adını kendi adına kaydettiriyor ya da kimin adına olacağını yazmaktan kaçınıyor.",
        "Teklifi tek satır: “kurumsal web sitesi” ve bir tutar.",
        "Yıllık ücreti ancak siz sorunca söylüyor.",
        "Yaptığını söylediği site açılmıyor ya da sitenin en altında başka firmanın adı yazıyor.",
        "“Google'dan arıyoruz” diyor, İşletme Profili'nizin silineceğini söylüyor ya da profil için Google adına para istiyor. Profil ücretsizdir; Google, ajansların kendini Google gibi tanıtmasını yasaklıyor.",
      ],
    },
    {
      baslik: "Siteyi kendiniz yapmanız ne zaman yeter?",
      paragraflar: [
        "Tek sayfa, tek dil, birkaç fotoğraf ve bir telefon düğmesi işinizi görüyorsa siteyi hazır bir site aracıyla ya da yapay zekâyla kendiniz yapabilirsiniz. Yeni açtığınız işi denerken bu makul bir başlangıçtır.",
        "Kalan işler size düşer. Yapay zekânın yazdığı adresi, saati ve fiyatı tek tek doğrulayın, uydurduğu müşteri yorumu varsa silin. Formla ad ve telefon topluyorsanız KVKK aydınlatma metnini (bilgiyi neden topladığınızı anlatan yazı) hazırlatın. Aboneliği ve alan adını günü gelince yenileyin. Aracı seçmeden önce kendi alan adınızı bağlayıp bağlayamadığınızı ve aboneliği bırakınca sitenin kapanıp kapanmadığını öğrenin.",
        "Google'dan müşteri getiren bir siteyi değiştirecekseniz önce [web sitesi yenileme yazısını](/rehber/web-sitesi-yenileme) okuyun. Tek sayfanın size yetip yetmeyeceğini [tek sayfa mı, kurumsal site mi yazısı](/rehber/tek-sayfa-mi-kurumsal-site-mi) anlatıyor. Kararsızsanız aşağıdaki tabloda durumunuzu bulun.",
      ],
      tablo: {
        ad: "Duruma göre siteyi kendiniz yapmak ya da yaptırmak",
        basliklar: ["Durumunuz", "Hangi yol", "Neden"],
        satirlar: [
          ["Yeni iş, tek sayfalık tanıtım", "Kendiniz yapabilirsiniz", "Değişecek az şey olur"],
          ["Kısa süreli kampanya sayfası", "Kendiniz yapabilirsiniz", "İşi bitince kapatırsınız"],
          [
            "Az ürünle satış denemesi",
            "Hazır mağaza altyapısı kiralayabilirsiniz",
            "Ödeme ve sipariş ekranı hazır gelir",
          ],
          ["Çok sayfa ya da birden çok dil", "Yaptırın", "Her sayfa her dilde ayrı hazırlanır"],
          ["Muhasebe ya da stok programına bağlantı", "Yaptırın", "Hata faturaya ve stoka yansır"],
          ["Google'dan müşteri getiren eski site", "Yaptırın", "Yönlendirme eksik kalırsa ziyaret azalabilir"],
        ],
      },
    },
  ],
  sss: [
    {
      soru: "Alan adım web firmasının adına kayıtlıysa ne yapmalıyım?",
      cevap:
        "Firmadan devri yazıyla isteyin; ödeme belgelerinizi ve yazışmaları saklayın. Yanıt gelmezse alan adının kayıt kuruluşuna başvurun: hak sahibinin siz olduğunu göstermek için ödeme belgesi gerekebilir, .tr uzantılarında devir kuruluşun formu ve istediği belgelerle yapılır. Sonuç alamazsanız avukatınıza danışın.",
    },
    {
      soru: "Siteyi yapan firma kapanırsa ne olur?",
      cevap:
        "Alan adı sizin adınıza kayıtlıysa ve elinizde içerikle yedek varsa başka bir firma siteyi yeniden kurabilir. Barındırma hesabı kapanan firmadaysa ücreti ödenmeyince site yayından kalkar; hesabın kimde olduğunu bugünden öğrenin.",
    },
    {
      soru: "Yazılı sözleşme şart mı, onayladığım teklif yetmez mi?",
      cevap:
        "Türk Borçlar Kanunu'na göre sözleşmeler, kanunda aksi yazmadıkça belirli bir şekle bağlı değildir; e-postayla onayladığınız teklif de anlaşma sayılabilir. Telif devri gibi konularda ise imzalı belge gerekir. Sizin işinizde hangisinin gerektiğini avukatınıza sorun.",
    },
    {
      soru: "Yapay zekâyla yapılan site Google'da çıkar mı?",
      cevap:
        "Çıkabilir. Google'ın kılavuzu yapay zekâ kullanmayı yasaklamıyor; ziyaretçiye bir şey katmayan çok sayıda sayfa üretmenin spam kurallarına aykırı olabileceğini yazıyor. Yapay zekânın yazdığı bilgilerin yayından önce elle kontrol edilmesini de istiyor.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      { ad: "TRABİS: Alan adı sorgusu (.tr)", adres: "https://www.trabis.gov.tr/whois" },
      { ad: "TRABİS: Sıkça sorulan sorular", adres: "https://www.trabis.gov.tr/FAQ/1" },
      {
        ad: "İnternet Alan Adları Yönetmeliği (m. 9)",
        adres: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=14416&MevzuatTur=7&MevzuatTertip=5",
      },
      {
        ad: "İnternet Alan Adları Tebliği (m. 19)",
        adres: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=18752&MevzuatTur=9&MevzuatTertip=5",
      },
      { ad: "ICANN: Alan adı sorgusu (.com, .net, .org; İngilizce)", adres: "https://lookup.icann.org/" },
      {
        ad: "ICANN: Alan adlarıyla ilgili genel sorular (İngilizce)",
        adres: "https://www.icann.org/resources/pages/faqs-84-2012-02-25-en",
      },
      {
        ad: "ICANN: Kayıt verisi politikası (İngilizce)",
        adres: "https://www.icann.org/en/contracted-parties/consensus-policies/registration-data-policy",
      },
      {
        ad: "Fikir ve Sanat Eserleri Kanunu (m. 48, 50, 52)",
        adres: "https://www.mevzuat.gov.tr/MevzuatMetin/1.3.5846.pdf",
      },
      { ad: "Türk Borçlar Kanunu (m. 12, 14, 15)", adres: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6098.pdf" },
      {
        ad: "Kişisel Verileri Koruma Kurumu: Aydınlatma yükümlülüğü",
        adres: "https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-",
      },
      {
        ad: "Google Arama Merkezi: SEO'ya ihtiyacınız var mı?",
        adres: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=tr",
      },
      {
        ad: "Google Arama Merkezi: Üretken yapay zekâ içeriği kılavuzu",
        adres: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content?hl=tr",
      },
      {
        ad: "Search Console Yardımı: Sahipleri, kullanıcıları ve izinleri yönetme",
        adres: "https://support.google.com/webmasters/answer/7687615?hl=tr",
      },
      {
        ad: "Google İşletme Profili Yardımı: Üçüncü taraf politikaları",
        adres: "https://support.google.com/business/answer/7353941?hl=tr",
      },
    ],
  },
};

export default yazi;
