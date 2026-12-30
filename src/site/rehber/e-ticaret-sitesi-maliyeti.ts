import type { RehberYazisi } from "./turler";

// Fiyatlar, paket içeriği ve yenilemenin kapsamı: src/site/icerik.ts › PAKETLER, YENILEMEYE_DAHIL (KDV hariç).
// Dış bilgilerin kaynakları (hepsi 25 Aralık 2026'da okundu):
// - iyzico: başlangıç ve aylık sabit ücret yok; aylık 20.000 TL üzeri satışta %4,29 + 0,25 TL (iyzico.com/isim-icin/sanal-pos).
//   Oran BSMV dahil; taksitte bankanın vade farkını satıcı üstlenebilir; taksitli satışta kesintiden kalan tutarın tamamı
//   aktarılır (iyzico.com/destek/yardim-merkezi).
// - PayTR: başlangıç, kurulum, yıllık ve aylık sabit ücret yok; 7 gün valörle %2,19'dan başlayan, işletmeye göre belirlenen
//   oran (paytr.com/paytr-sanal-pos). İki kuruluşun oranı da değişebilir, yayından önce yeniden bakılmalı.
// - Desi (en x boy x yükseklik / 3000), mesafe; kilo ile desiden yüksek olanın alınması tek firmanın sayfasından, metinde "genellikle":
//   suratkargo.com.tr/BilgiHizmetleri/GonderiStandartlarimiz/FiyatHesaplama ; formül ayrıca dhlecommerce.com.tr/sikca-sorulan-sorular
// - İade kargosu ve teslimat ücretinin geri verilmesi: Mesafeli Sözleşmeler Yönetmeliği m.9, m.12/1 ve m.12/5, güncel metin
//   (mevzuat.gov.tr/mevzuat?MevzuatNo=20237&MevzuatTur=7&MevzuatTertip=5). m.12/5'i değiştiren yönetmelik: Resmî Gazete
//   24.05.2025, sayı 32909, m.2 ve m.5 (yürürlük 1 Ocak 2026): resmigazete.gov.tr/eskiler/2025/05/20250524-2.htm
// - ETBİS kaydı ücretsiz, KEP adresi gerekir: ticaret.gov.tr/ic-ticaret/sikca-sorulan-sorular/elektronik-ticaret
// - KEP yıllık abonelik ücreti 265 TL: PTT'nin 4 Ocak 2027'de başlayan tarifesi, 18 Aralık 2026 duyurusu
//   (ptt.gov.tr › Duyurular › KEP Ücret Tarifesi Güncellemesi Hakkında Bilgilendirme).
// - Hazır mağaza altyapıları: üç yerli, bir yabancı altyapının paket sayfası; adları ve fiyatları bilerek yazılmadı. Üç yerli
//   sayfada da indirimli fiyat ve iki yıl alana bir yıl ekleyen kampanya vardı, yenileme tutarı yoktu (birinin soruları arasında
//   yenileme fiyatı var, cevabında tutar yok). İkisinde fiyat KDV dahildi, ikisinde alt paketin ürün sınırı vardı, üçünde de
//   pazaryeri bağlantısı üst pakette başlıyordu, üçü de anlaşmalı kargo ve kart oranı duyuruyordu; ikisi yıllık paketi 12
//   taksitle satıyordu. Satıştan pay alan ve aylık ödenebilen yabancı olandı. Yayından önce yeniden bakılmalı.
// - Dijital Baskı Merkezim: dijitalbaskimerkezim.com, /studio, /sss ve /katalog/dtf-baski
const yazi: RehberYazisi = {
  adres: "e-ticaret-sitesi-maliyeti",
  baslik: "E-ticaret sitesi kurmanın maliyeti ne kadar?",
  seoBasligi: "E-ticaret Sitesi Kurma Maliyeti: Kalem Kalem",
  aciklama:
    "Bizde e-ticaret sitesi ₺65.000 +KDV. Kart komisyonu, kargo, ürün fotoğrafı ve reklam kime, ne zaman ödenir; hazır mağaza aboneliği hangi durumda uygun?",
  ozet: "E-ticaret sitesinin giderlerini kime, ne zaman ödeyeceğiniz, hazır mağaza aboneliğinin hangi durumda yettiği ve iki seçeneği kendi rakamlarınızla karşılaştıracağınız tablo.",
  kisaCevap:
    "fanussoft'ta bir e-ticaret sitesi ₺65.000 +KDV, yıllık yenilemesi ₺2.399 +KDV. Kart komisyonu, kargo, ürün fotoğrafı, muhasebe ve reklam bunun dışındadır; onlara ayrı bütçe ayırın. Ürününüzün satıp satmayacağını henüz bilmiyorsanız hazır mağaza aboneliğiyle başlamak daha mantıklı olabilir.",
  tarih: "2026-12-25",
  okumaDakika: 6,
  ilgiliHizmet: "e-ticaret",
  ilgiliIs: "dijitalbaskimerkezim",
  bolumler: [
    {
      baslik: "Hangi gideri kime, ne zaman ödersiniz?",
      paragraflar: [
        "E-ticaret sitesinin maliyetini üçe ayırın: bir kez ödenenler, düzenli ödenenler, sattıkça ödenenler. İlk iki grubun tutarını bugünden öğrenebilirsiniz. Üçüncüsü satışla birlikte büyür; ürünün fiyatını belirlerken hesaba katmazsanız kârınızdan gider.",
        "Tutarını yazmadığımız satırlarda fiyat size göre değişir. İlgili firmadan teklif isterken son sütundaki bilgileri verin; alan adı ücretinin site teklifine dahil olup olmadığını da sorun.",
      ],
      tablo: {
        ad: "E-ticaret sitesinin giderleri: kime ve ne zaman ödenir",
        basliklar: ["Gider", "Kime", "Ne zaman", "Tutarı ne belirler"],
        satirlar: [
          ["Site", "Siteyi yapan firmaya", "Bir kez", "Kapsam; bizde ₺65.000 +KDV"],
          ["Yıllık yenileme", "Siteyi yapan firmaya", "Yılda bir", "Neleri kapsadığı; bizde ₺2.399 +KDV"],
          ["Alan adı", "Kayıt firmasına", "Yılda bir", "Uzantı (.com, .com.tr) ve kayıt firması"],
          [
            "Kart komisyonu",
            "iyzico, PayTR gibi ödeme kuruluşuna",
            "Kartlı her satışta",
            "Aylık satış, taksit, paranın yatma günü",
          ],
          ["Kargo", "Kargo firmasına", "Her gönderide, her iadede", "Paketin ağırlığı, hacmi, gideceği yer"],
          [
            "Ürün fotoğrafı",
            "Fotoğrafçıya; kendiniz de çekebilirsiniz",
            "Yayından önce, yeni üründe",
            "Ürün ve kare sayısı",
          ],
          [
            "Muhasebe ve e-belge",
            "Mali müşavire, e-belge hizmetine",
            "Çoğunlukla her ay",
            "Şirket türü, aylık fatura sayısı",
          ],
          ["Reklam", "Google, Instagram gibi yerlere", "Reklam yayındayken", "Sizin belirlediğiniz bütçe"],
        ],
      },
    },
    {
      baslik: "Site bedelinin içinde ne var, dışında ne kalıyor?",
      paragraflar: [
        "[E-ticaret paketimizde](/hizmetler/e-ticaret) ürün, stok, kupon, sipariş ve kargo takibi aynı paneldedir. Müşteri kartla, havaleyle ya da kapıda öder. Ürün sayısına sınır koymuyoruz; ilk ürünlerinizi tabloyla gönderirseniz yayına alırken biz yükleriz. Paketin bütün maddeleri [fiyatlar sayfasında](/fiyatlar).",
        "Yıllık yenileme sunucuyu, SSL'i (bağlantının şifrelenmesi), güncellemeleri, yedeklemeyi, kesinti izlemeyi ve küçük değişiklikleri karşılar.",
        "Pazaryeriyle stok eşitlemesi ve muhasebe programı bağlantısı pakette yok, isterseniz ayrıca fiyatlarız. Ödeme kuruluşundaki üye işyeri hesabı ve ETBİS (Ticaret Bakanlığının e-ticaret sistemi) kaydı işletmenizin adına açılır. Mesafeli satış ve KVKK sayfalarını taslak olarak veririz; bir hukukçuya okutacaksanız onu da bütçeye yazın.",
        "Standart mağazada bulunmayan her işlev site bedelini artırır. Baskı ve promosyon ürünleri satan [Dijital Baskı Merkezim](/isler/dijital-baski-merkezim) buna örnek: müşteri kartvizitini hesap açmadan sitede tasarlıyor, metreyle satılan baskıda dosyasını yükleyip fiyatını görüyor. Böyle işlevler bizde yazılı teklifle eklenir; teklifte yazmayan bir kalem sonradan faturanıza girmez. Kimden teklif alırsanız alın, bu bedeli ayrı satırda isteyin.",
      ],
      ekran: "dbm-metre",
    },
    {
      baslik: "Kart komisyonu: her satıştan ne kadar gider?",
      paragraflar: [
        "Sitede kartla ödemeyi bir ödeme kuruluşunun sanal POS'u (internetten kart çekme hizmeti) sağlar. Kuruluş her kartlı satıştan komisyon keser; havaleyle ödenen siparişte bu kesinti olmaz. iyzico ve PayTR kurulum ücreti ya da aylık sabit ücret istemiyor.",
        "25 Aralık 2026'da PayTR'nin sitesinde oran %2,19'dan başlıyordu; bu, paranın yedi gün sonra yattığı seçenek. iyzico'nun sitesinde aylık 20.000 TL üzeri satış için %4,29, üstüne işlem başına 0,25 TL yazıyordu: 1.000 TL'lik bir satıştan 43,15 TL kesilir. Koşulları farklı olduğu için bu iki oranı birbiriyle karşılaştırmayın; ikisi de işletmenize göre teklif veriyor.",
        "Teklifte orandan başka şunlara bakın:",
      ],
      maddeler: [
        "Taksitte oran ne kadar artıyor? Peşin fiyatına taksit yaparsanız bankanın vade farkını da siz ödersiniz.",
        "Para kaç gün sonra hesabınıza geçiyor, daha erken isterseniz oran değişiyor mu?",
        "Müşteri ürünü iade ederse kesilen komisyon geri veriliyor mu? PayTR'nin sitesinde verildiği yazıyor.",
      ],
    },
    {
      baslik: "Kargo ve iadeden sonra bir siparişten size ne kalır?",
      paragraflar: [
        "Satış fiyatından [KDV'yi](/rehber/kdv-hesaplama), ürünün maliyetini, kart komisyonunu, kargoyu, paketi ve o satışa düşen reklam giderini çıkarın. Kalanı yıllık sipariş sayınızla çarpın; muhasebe, yenileme ve alan adı gibi sabit giderleri karşılamıyorsa ürün fiyatını ya da ücretsiz kargo sınırını yükseltin.",
        "Kargoda paketin kapladığı yer de ücretlenir. Kutunun enini, boyunu ve yüksekliğini santimetre olarak çarpıp 3000'e bölün; çıkan sayı [desidir](/rehber/desi-hesaplama). Firmalar genellikle kilo ile desiden büyük olanı esas alır: 30 × 20 × 15 cm'lik bir kutu, içindeki ürün yarım kilo olsa bile 3 desi sayılır.",
        "İadede bu gider ikiye katlanabilir. 1 Ocak 2026'dan beri bireysel müşteri, 14 gün içinde vazgeçtiği ürünü sizin belirttiğiniz kargo firmasıyla geri gönderirse kargo ücreti ödemez. Siparişte ondan aldığınız kargo ücretini de geri verirsiniz. Kuralın ayrıntısı [satışa başlamadan önce gerekenler yazısında](/rehber/e-ticaret-sitesi-kurmak-icin-gerekenler). Kargo firmasından teklif alırken gönderinin, iadenin ve kapıda ödeme tahsilatının ücretini ayrı ayrı sorun.",
      ],
    },
    {
      baslik: "Hazır mağaza aboneliği mi, size özel site mi?",
      paragraflar: [
        "Hazır mağaza altyapısını aylık ya da yıllık ücretle kiralarsınız: ortak sistemde tema seçer, ürünlerinizi girersiniz. Size özel sitede site bedelini bir kez, yenilemeyi yılda bir ödersiniz; tasarım ve işlevler işletmenize göre yapılır.",
        "Biz size özel site yapıyoruz, ama bazı işletmeler için abonelik daha mantıklı. Satıp satmayacağını bilmediğiniz bir ürünü denemek için hazır mağaza yeter: tema, panel ve ödeme adımı hazır gelir, ürün tutmazsa aboneliği yenilemezsiniz. Aylık ödenebilen bir paket arayın; yıllık pakette, taksitle ödeseniz bile, bütün yılı baştan satın alırsınız.",
        "Siparişlerinizin çoğu pazaryerinden geliyorsa da önce bağlantısı hazır bir altyapıya bakın. Paketin sınırını kontrol edin: pazaryeri bağlantısı ve sınırsız ürün çoğunlukla üst pakette başlıyor, temanın dışında bir tasarım da ayrıca ücretli olabiliyor.",
      ],
      tablo: {
        ad: "Hangi durumda abonelik, hangi durumda size özel site",
        basliklar: ["Durumunuz", "Uygun olan", "Neden"],
        satirlar: [
          ["Ürünün satacağından emin değilsiniz", "Abonelik", "Tutmazsa yenilemezsiniz"],
          ["Siparişlerin çoğu pazaryerinden geliyor", "Abonelik", "Bağlantı hazır; hangi pakette, sorun"],
          ["Fiyatlar sabit, hazır tema yetiyor", "Abonelik", "Size özel işlev gerekmiyor"],
          ["Fiyat ölçüye ya da yüklenen dosyaya bağlı", "Özel site", "Hesap sizin kuralınızla yapılır"],
          ["Müşteri ürünü sitede kendi tasarlıyor", "Özel site", "Tasarım ekranı sepete bağlanır"],
          ["Siparişin üretim adımlarını da izleyeceksiniz", "Özel site", "Panel iş akışınıza göre kurulur"],
          ["Siteyi uzun yıllar kullanacaksınız", "İkisini de hesaplayın", "Sonuç yıl sayısına ve pakete bağlı"],
        ],
      },
    },
    {
      baslik: "Kendi toplamınızı nasıl hesaplarsınız?",
      paragraflar: [
        "Kaç yılı hesaplayacağınıza karar verin, iki seçenekte de aynı sayıyı kullanın. Sonra tablodaki satırları aldığınız tekliflerle doldurup her sütunu toplayın. Bizde satırlar şöyle: site ₺65.000 +KDV, yıllık yenileme ₺2.399 +KDV, varsa teklifle eklenen işlevin bedeli. İlk yenilemenin hangi tarihte ödeneceğini her firmaya, bize de sorun; teklifte yazılı olsun.",
        "Abonelikte ilk yılın fiyatını bütün yıllara yaymayın. 25 Aralık 2026'da üç yerli altyapının paket sayfasına baktık: üçünde de indirimli fiyat ve iki yıl alana bir yıl ekleyen kampanya vardı, yenileme tutarı hiçbirinde yazmıyordu. Kampanyanın kaç yılı kapsadığına bakın, sonraki yılların fiyatını yazılı isteyin.",
        "KDV'ye de dikkat edin: bizim fiyatlarımız KDV hariçtir, bazı altyapılar KDV dahil yazıyor. İki sütunu da aynı biçimde doldurun.",
        "Fotoğraf, muhasebe ve reklamı bu tabloya koymayın; iki seçenekte de sizin gideriniz oldukları için sonucu değiştirmezler. Kart komisyonunu ve kargoyu yazın: altyapının anlaşmalı oranı ya da kargo fiyatı olabilir, ne kadar süre geçerli olduğunu sorun. Altyapı satıştan ayrıca pay alıyorsa onu da ekleyin.",
      ],
      tablo: {
        ad: "Karşılaştırma için toplanacak satırlar",
        basliklar: ["Satır", "Hazır mağaza aboneliği", "Size özel site"],
        satirlar: [
          ["Başlangıçta, bir kez", "Kurulum ve tema ücreti (varsa)", "Site bedeli"],
          ["Yıllık ücret", "İlk dönemin fiyatı + yenileme × kalan yıl", "Yenileme × ödenecek yıl"],
          ["Eklenen işlevler", "Üst paket ya da eklenti farkı × yıl", "Teklifteki bedel, bir kez"],
          ["Satıştan kesilen", "Yıllık satış × (komisyon + altyapı payı) × yıl", "Yıllık satış × komisyon × yıl"],
          ["Kargo", "Altyapının kargo fiyatı × yıllık gönderi × yıl", "Sizin kargo fiyatınız × yıllık gönderi × yıl"],
        ],
      },
    },
    {
      baslik: "Teklif isterken bu beş soruyu sorun",
      paragraflar: [
        "Sayfa, dil, KDV ve takvim gibi genel kalemler için [web sitesi yaptırırken dikkat edilecekler yazısındaki karşılaştırma tablosunu](/rehber/web-sitesi-yaptirirken-dikkat-edilecekler) kullanın. Mağazaya özel olanlar aşağıda; cevapları teklife yazdırın:",
      ],
      maddeler: [
        "İlk ürünleri kim yüklüyor, kaç ürüne kadar, listeyi hangi biçimde istiyorsunuz?",
        "Kargo, e-fatura ve pazaryeri bağlantılarından hangileri bu fiyatın içinde?",
        "Hangi ödeme kuruluşlarıyla çalışıyor, ileride değiştirirsem ne öderim?",
        "Kart komisyonu dışında satışlarımdan pay alan var mı?",
        "Ayrılırsam ürün, müşteri ve sipariş listemi hangi biçimde alırım?",
      ],
    },
  ],
  sss: [
    {
      soru: "Taksitli satışta para bana da taksit taksit mi gelir?",
      cevap:
        "iyzico'da hayır: komisyon kesildikten sonra kalan tutarın tamamı hesabınıza aktarılır. Başka bir kuruluşla çalışacaksanız taksitli satışın ödeme gününü teklifinde kontrol edin.",
    },
    {
      soru: "ETBİS kaydı ve KEP adresi için ne öderim?",
      cevap:
        "[ETBİS kaydı](/rehber/etbis-kaydi) ücretsizdir. Kayıttan önce almanız gereken KEP (kayıtlı elektronik posta) adresi ise ücretlidir; PTT'nin 4 Ocak 2027'de başlayan tarifesinde yıllık abonelik 265 TL.",
    },
    {
      soru: "Pazaryerinde satıyorum, kendi sitemde komisyon öder miyim?",
      cevap:
        "[Pazaryeri komisyonu](/rehber/trendyol-komisyon-hesaplama) ödemezsiniz, kart komisyonu kalır. Buna karşılık müşteriyi siteye siz getirirsiniz; pazaryerine vermediğiniz payın bir kısmı reklama gidebilir.",
    },
    {
      soru: "Abonelikle başlayıp sonra kendi siteme geçebilir miyim?",
      cevap:
        "Evet. Baştan iki şeye dikkat edin: alan adı işletmenizin adına olsun, altyapı ürün listenizi dışa aktarmanıza izin versin. Geçişte eski adresleri yenilerine yönlendiririz, müşterinin kaydettiği bağlantı çalışmaya devam eder.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-25",
    liste: [
      { ad: "iyzico: Sanal POS ücretleri", adres: "https://www.iyzico.com/isim-icin/sanal-pos" },
      { ad: "iyzico: Yardım merkezi (komisyon ve taksit)", adres: "https://www.iyzico.com/destek/yardim-merkezi" },
      { ad: "PayTR: Sanal POS ücretleri", adres: "https://www.paytr.com/paytr-sanal-pos" },
      {
        ad: "Sürat Kargo: Desi ve fiyat hesaplama",
        adres: "https://www.suratkargo.com.tr/BilgiHizmetleri/GonderiStandartlarimiz/FiyatHesaplama",
      },
      {
        ad: "Mesafeli Sözleşmeler Yönetmeliği, güncel metin (m. 9, 12)",
        adres: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=20237&MevzuatTur=7&MevzuatTertip=5",
      },
      {
        ad: "Resmî Gazete, 24 Mayıs 2025, sayı 32909: iade kargosu değişikliği",
        adres: "https://www.resmigazete.gov.tr/eskiler/2025/05/20250524-2.htm",
      },
      {
        ad: "Ticaret Bakanlığı: Elektronik ticaret, sıkça sorulan sorular",
        adres: "https://ticaret.gov.tr/ic-ticaret/sikca-sorulan-sorular/elektronik-ticaret",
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
