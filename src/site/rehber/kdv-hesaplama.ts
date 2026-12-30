import type { RehberYazisi } from "./turler";

// Oranlar ve örnek ürünler: Gelir İdaresi Başkanlığının "KDV oranları" metni (dosya tarihi 17.02.2025), 30 Aralık 2026'da
// okundu; 2026 sonuna kadar genel oranlarda değişiklik bulunmadı.
const yazi: RehberYazisi = {
  adres: "kdv-hesaplama",
  baslik: "KDV hesaplama: KDV dahil ve KDV hariç tutar",
  seoBasligi: "KDV Hesaplama: KDV Dahil ve Hariç Tutar Bulma",
  aciklama:
    "KDV hesaplama aracı: tutarı yazın; %1, %10 ve %20 için KDV dahil fiyatı ya da KDV hariç matrahı anında görün. Formüller ve hazır tabloyla.",
  ozet: "KDV hesaplama aracıyla %1, %10 ve %20 için KDV dahil fiyattan matrahı ya da KDV hariç tutardan toplamı bulun; formüller ve hazır tablo aşağıda.",
  kisaCevap:
    "KDV eklemek için tutarı 1,20 ile çarpın: 1.000 TL + KDV = 1.200 TL. KDV dahil fiyattan KDV hariç tutarı bulmak için 1,20'ye bölün: 1.200 ÷ 1,20 = 1.000 TL. Oran %10 ise 1,10, %1 ise 1,01 kullanın.",
  tarih: "2026-12-30",
  okumaDakika: 3,
  ilgiliHizmet: "e-ticaret",
  arac: "kdv",
  bolumler: [
    {
      baslik: "KDV formülleri",
      paragraflar: ["Matrah, KDV'nin hesaplandığı tutardır; yani ürünün KDV hariç fiyatı."],
      tablo: {
        ad: "KDV oranına göre formüller",
        basliklar: ["Oran", "Hariçten dahile", "Dahilden hariçe", "Dahil fiyatın içindeki KDV"],
        satirlar: [
          ["%20", "Tutar × 1,20", "Tutar ÷ 1,20", "Tutar × 20 ÷ 120"],
          ["%10", "Tutar × 1,10", "Tutar ÷ 1,10", "Tutar × 10 ÷ 110"],
          ["%1", "Tutar × 1,01", "Tutar ÷ 1,01", "Tutar × 1 ÷ 101"],
        ],
      },
    },
    {
      baslik: "KDV dahil fiyattan KDV nasıl ayrılır?",
      paragraflar: [
        "En sık yapılan hata, KDV dahil fiyattan %20 düşmektir. 1.200 TL'nin %20'si 240 TL'dir ve sonuç 960 TL çıkar; oysa doğrusu 1.000 TL'dir. Çünkü %20, büyük tutara değil matraha uygulanmıştır. Çıkarmak yerine bölün.",
        "Hazır karşılıklar, %20 KDV için:",
      ],
      tablo: {
        ad: "%20 KDV dahil fiyatların KDV hariç karşılığı",
        basliklar: ["KDV dahil", "KDV hariç", "KDV"],
        satirlar: [
          ["100 TL", "83,33 TL", "16,67 TL"],
          ["250 TL", "208,33 TL", "41,67 TL"],
          ["500 TL", "416,67 TL", "83,33 TL"],
          ["1.000 TL", "833,33 TL", "166,67 TL"],
          ["5.000 TL", "4.166,67 TL", "833,33 TL"],
          ["10.000 TL", "8.333,33 TL", "1.666,67 TL"],
        ],
      },
    },
    {
      baslik: "Hangi üründe KDV yüzde kaç?",
      paragraflar: [
        "Genel oran %20'dir. İndirimli oranlar listede adı geçen ürün ve hizmetlere uygulanır; listede olmayan her şey %20'dir. Aynı mağazada farklı oranlı ürünler bulunabilir, faturada her satırın oranı ayrı yazılır.",
      ],
      tablo: {
        ad: "KDV oranları ve örnek ürünler",
        basliklar: ["Oran", "Örnekler"],
        satirlar: [
          ["%1", "Buğday, pirinç, zeytinyağı, yumurta"],
          ["%10", "Giyim, ayakkabı, çanta"],
          ["%20", "İndirimli listelerde olmayan ürün ve hizmetler"],
        ],
      },
    },
    {
      baslik: "Fiyat belirlerken KDV'yi nereye koymalı?",
      paragraflar: [
        "Kârınızı KDV hariç tutarlarla hesaplayın. KDV dahil 600 TL'ye sattığınız üründe elinize geçen satış bedeli 500 TL'dir; kalan 100 TL'yi, alışlarınızda ödediğiniz KDV'yi düşerek devlete aktarırsınız.",
        "Tüketiciye gösterdiğiniz fiyat vergiler dahil olmalı; işletmelere verdiğiniz teklifte “+KDV” yazabilirsiniz. Pazaryerinde satıyorsanız komisyon KDV dahil fiyattan kesilir; kalan kârı [Trendyol komisyon hesaplama](/rehber/trendyol-komisyon-hesaplama) aracıyla görün. Kendi sitenizde satacaksanız öbür giderler [e-ticaret sitesi maliyeti](/rehber/e-ticaret-sitesi-maliyeti) yazısında.",
      ],
    },
  ],
  sss: [
    {
      soru: "1.000 TL'nin KDV'si ne kadar?",
      cevap:
        "Tutar KDV hariçse %20'de 200 TL, %10'da 100 TL, %1'de 10 TL eklenir. 1.000 TL KDV dahilse içindeki KDV %20'de 166,67 TL'dir.",
    },
    {
      soru: "KDV matrahı nedir?",
      cevap:
        "KDV'nin üzerinden hesaplandığı tutardır. KDV dahil fiyatı 1,20'ye böldüğünüzde %20 oranlı satışın matrahını bulursunuz.",
    },
    {
      soru: "Faturadaki kuruş farkı neden çıkar?",
      cevap:
        "Program her satırın KDV'sini ayrı yuvarlıyorsa, satırların toplamı ile tek seferde yapılan hesap arasında bir iki kuruş oynayabilir.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-30",
    liste: [
      {
        ad: "Gelir İdaresi Başkanlığı: KDV oranları (PDF)",
        adres:
          "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fkdv-oranlari.pdf",
      },
    ],
  },
};

export default yazi;
