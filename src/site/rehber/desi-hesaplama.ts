import type { RehberYazisi } from "./turler";

// Kaynaklar (30 Aralık 2026'da okundu):
// - Yurt içi 3000: yurticikargo.com fiyat-nasil-hesaplaniyor (dm³ ÷ 3), araskargo.com.tr operasyonel taşıma standartları,
//   dhlecommerce.com.tr/gonderi-sozlugu, suratkargo.com.tr FiyatHesaplama, Trendyol satıcı merkezi (kargo-baremi-uygulamasi).
//   Yurt dışı 5000: Aras, DHL eCommerce, Sürat. PTT ve HepsiJet'in resmî böleni bulunamadı, yazılmadı.
// - Kilo ile desinin büyüğü: Yurtiçi, Aras, Sürat. Çok parçada her parça ayrı: Yurtiçi, Sürat. Poşet: Trendyol.
// - Yuvarlama ve en az 1 desi kuralı için resmî kaynak bulunamadı: firmaya sorulması yazıldı.
const yazi: RehberYazisi = {
  adres: "desi-hesaplama",
  baslik: "Desi hesaplama: kargo desisi nasıl bulunur?",
  seoBasligi: "Desi Hesaplama: Kargo Desisi Nasıl Hesaplanır?",
  aciklama:
    "Desi hesaplama aracı: paketin enini, boyunu, yüksekliğini ve kilosunu yazın; kargonun ücreti desiden mi kilodan mı hesaplayacağını hemen görün.",
  ozet: "Desi hesaplama aracıyla paketinizin desisini bulun, kargo ücretinin desiden mi kilodan mı hesaplanacağını görün; yurt içi ve yurt dışı formülüyle.",
  kisaCevap:
    "Desi, paketin en, boy ve yüksekliğini santimetre olarak çarpıp 3000'e bölerek bulunur. 30 × 20 × 15 cm'lik bir kutu 9.000 ÷ 3000 = 3 desidir. Kargo firması desi ile kilodan hangisi büyükse onu esas alır. Yurt dışı gönderide genellikle 5000'e bölünür.",
  tarih: "2026-12-30",
  okumaDakika: 3,
  ilgiliHizmet: "e-ticaret",
  arac: "desi",
  bolumler: [
    {
      baslik: "Desi nedir, neden 3000'e bölünür?",
      paragraflar: [
        "Araç, ağır paketle olduğu kadar hacimli paketle de dolar. Desi bu yüzden kullanılır: paketin kapladığı yeri ağırlık gibi ücretlendirir. 3000 cm³, yani 3 litre, 1 desi sayılır.",
        "Yurtiçi, Aras, DHL eCommerce ve Sürat yurt içinde 3000'i kullanıyor; Aras, DHL eCommerce ve Sürat yurt dışında 5000'e bölüyor. Başka bir firmayla çalışacaksanız bölen sayıyı teklifinizde görün.",
      ],
    },
    {
      baslik: "Sık kullanılan kutular kaç desi?",
      paragraflar: ["Kutunun dış ölçüsünü alın. Yurt içi için hesaplanmış örnekler:"],
      tablo: {
        ad: "Kutu ölçüsüne göre yurt içi desi",
        basliklar: ["Kutu (cm)", "Hacim (cm³)", "Desi"],
        satirlar: [
          ["20 × 15 × 10", "3.000", "1"],
          ["30 × 20 × 10", "6.000", "2"],
          ["30 × 20 × 15", "9.000", "3"],
          ["40 × 30 × 15", "18.000", "6"],
          ["40 × 30 × 25", "30.000", "10"],
          ["50 × 40 × 30", "60.000", "20"],
          ["60 × 40 × 40", "96.000", "32"],
        ],
      },
    },
    {
      baslik: "Ücret desiden mi, kilodan mı hesaplanır?",
      paragraflar: [
        "İkisinden büyük olan geçerlidir. 3 desilik kutunun içinde yarım kiloluk bir ürün varsa 3 üzerinden, 5 kiloluk bir ürün varsa 5 üzerinden ödersiniz.",
        "Birden fazla parça gönderiyorsanız her parçayı ayrı hesaplayıp toplayın. Poşette, poşeti doldurduktan sonra uçtan uca en, boy ve yüksekliğini ölçün. Küsuratlı desinin nasıl yuvarlandığını kargo firmanıza sorun; firmaların sitelerinde açık bir kural bulamadık.",
      ],
    },
    {
      baslik: "Kargo gideri nasıl düşürülür?",
      paragraflar: [
        "Desiyi belirleyen ürün değil, kutudur. 40 × 30 × 25 yerine 30 × 20 × 15 kutuya sığan bir ürün 10 desi yerine 3 desi öder.",
      ],
      maddeler: [
        "En çok sattığınız üç ürüne göre kutu seçin, hepsine aynı büyük kutuyu kullanmayın.",
        "Kırılmayan yumuşak ürünlerde kutu yerine poşet deneyin.",
        "Ürün sayfasına paketli ölçüyü ve kiloyu girin; siteniz kargo ücretini doğru göstersin.",
        "Teklif alırken 1-5 desi arasındaki fiyatları ve iade ücretini ayrı isteyin.",
      ],
    },
    {
      baslik: "Desiyi satış fiyatına nasıl eklersiniz?",
      paragraflar: [
        "Bulduğunuz desinin kargo ücretini KDV hariç yazın ve öbür giderlere ekleyin. Trendyol'da satıyorsanız [Trendyol komisyon hesaplama](/rehber/trendyol-komisyon-hesaplama) aracı kargoyu komisyonla birlikte düşer; orada 350 TL altındaki siparişlerde desi yerine sabit fiyat uygulanır.",
        "Kendi sitenizde ücretsiz kargo sınırını belirlerken [e-ticaret sitesi maliyeti](/rehber/e-ticaret-sitesi-maliyeti) yazısındaki hesaba bakın. Kolilerinizi kodla takip etmek isterseniz [barkod oluşturma](/rehber/barkod-olusturma) aracını kullanabilirsiniz.",
      ],
    },
  ],
  sss: [
    {
      soru: "1 desi kaç kilo?",
      cevap:
        "Desi ağırlık değil hacim ölçüsüdür: yurt içinde 1 desi 3000 cm³ yer demektir. Ücret hesabında 1 desi 1 kilo gibi sayılır ve büyük olan alınır.",
    },
    {
      soru: "Rulo ya da silindir paketin desisi nasıl hesaplanır?",
      cevap:
        "Çapı hem en hem boy yerine yazıp ruloyu içine alan kutuyu hesaplayın. Bu bir tahmindir; firmanın kendi ölçüm kuralını sorun.",
    },
    {
      soru: "Kargo firması desiyi benden farklı ölçerse ne olur?",
      cevap:
        "Şubede yapılan ölçüm esas alınabilir. Paketin ölçülerini gösteren bir fotoğraf saklayın ve faturadaki desiyi kendi hesabınızla karşılaştırın.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-30",
    liste: [
      {
        ad: "Yurtiçi Kargo: Fiyat nasıl hesaplanıyor",
        adres: "https://www.yurticikargo.com/tr/gonderi-rehberleri/fiyat-nasil-hesaplaniyor",
      },
      {
        ad: "Aras Kargo: Operasyonel taşıma standartları",
        adres: "https://www.araskargo.com.tr/en/legal/operational-transportation-standards",
      },
      { ad: "DHL eCommerce: Gönderi sözlüğü", adres: "https://www.dhlecommerce.com.tr/gonderi-sozlugu" },
      {
        ad: "Sürat Kargo: Desi ve fiyat hesaplama",
        adres: "https://www.suratkargo.com.tr/BilgiHizmetleri/GonderiStandartlarimiz/FiyatHesaplama",
      },
    ],
  },
};

export default yazi;
