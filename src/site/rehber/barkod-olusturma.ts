import type { RehberYazisi } from "./turler";

// Kaynaklar (30 Aralık 2026'da okundu):
// - 868/869, menşe göstermez, numara alma, ücretin neye göre belirlendiği: gs1tr.org (tutarlar hesaplayıcı form ister, alınamadı)
// - Ölçüler (%100: 37,29 mm genişlik, çubuk 22,85 mm; %80-200) ve sessiz bölge (sol 11, sağ 7 modül):
//   gs1ca.org EAN-UPC Symbol Reference, gs1.se size guide
// - Kontrol basamağı ve örnek 4006381333931: en.wikipedia.org/wiki/International_Article_Number
// - Trendyol: akademi.trendyol.com urun-girisinde-barkodla-ilgili-sikca-sorulan-sorular ; en çok 40 karakter, özel işaret
//   yalnız . - _ : developers.trendyol.com/v3.0/docs/product-create-v2
const yazi: RehberYazisi = {
  adres: "barkod-olusturma",
  baslik: "Barkod oluşturma: ürün ve stok barkodu",
  seoBasligi: "Barkod Oluşturma: Ücretsiz EAN-13 ve Code 128",
  aciklama:
    "Ücretsiz barkod oluşturma aracı: EAN-13 ürün barkodunu ya da kendi stok kodunuzu yazın, baskıya uygun PNG ve SVG indirin. Üyelik gerekmez.",
  ozet: "Barkod oluşturma aracına numaranızı yazın, EAN-13 ya da Code 128 barkodunu PNG veya SVG olarak indirin; hangisini ne zaman kullanacağınız ve numarayı nereden alacağınız aşağıda.",
  kisaCevap:
    "Kendi deponuzda ya da mağazanızda kullanacaksanız Code 128 seçip istediğiniz kodu yazın; izin gerekmez. Ürün başka mağazaların kasasında okutulacaksa EAN-13 gerekir ve numarası GS1 Türkiye'den alınır. Bu araç barkodun görselini çizer, size numara vermez.",
  tarih: "2026-12-30",
  okumaDakika: 4,
  ilgiliHizmet: "e-ticaret",
  arac: "barkod",
  bolumler: [
    {
      baslik: "EAN-13 mü, Code 128 mi?",
      paragraflar: ["Barkodu kimin okutacağına göre seçin:"],
      tablo: {
        ad: "EAN-13 ve Code 128 karşılaştırması",
        basliklar: ["Özellik", "EAN-13", "Code 128"],
        satirlar: [
          ["Nerede kullanılır", "Market ve mağaza kasası", "Kendi deponuz, raf ve koli"],
          ["Ne yazılır", "13 rakam", "Harf, rakam ve işaret"],
          ["Numarayı kim verir", "GS1 Türkiye", "Siz"],
          ["Örnek", "4006381333931", "URUN-0001"],
        ],
      },
    },
    {
      baslik: "Barkod numarası nereden alınır?",
      paragraflar: [
        "Türkiye'de EAN-13 numarasını GS1 Türkiye verir. Firmanız adına başvurur, bir firma öneki alırsınız; sonra her ürüne ve her çeşidine (renk, beden, gramaj) ayrı numara verirsiniz. Başvuru ücreti cironuza ve ürün sayınıza göre belirlenir, ayrıca yıllık bedel vardır. Güncel tutarı GS1 Türkiye'nin sitesindeki hesaplayıcıdan öğrenin.",
        "868 ve 869 ile başlayan numaralar GS1 Türkiye'ye ayrılmıştır. Bu, numaranın Türkiye'den alındığını gösterir; ürünün Türkiye'de üretildiğini göstermez.",
        "Rastgele bir EAN-13 uydurmayın: aynı numara başka bir firmanın ürününe ait olabilir ve kasada o ürün çıkar.",
      ],
    },
    {
      baslik: "Son basamak nasıl hesaplanır?",
      paragraflar: [
        "EAN-13'ün son rakamı kontrol basamağıdır; okuyucu numaranın doğru okunduğunu bununla anlar. İlk 12 rakamı soldan sağa sırayla 1 ve 3 ile çarpıp toplayın. Toplamı 10'un bir sonraki katına tamamlayan sayı son basamaktır.",
        "400638133393 için toplam 89 çıkar, 90'a tamamlamak için 1 gerekir: 4006381333931. Araca 12 rakam yazarsanız son basamağı o ekler, 13 rakam yazarsanız doğru mu diye bakar.",
      ],
    },
    {
      baslik: "Barkod hangi boyda basılmalı?",
      paragraflar: [
        "EAN-13'ün standart boyu, kenarlardaki boşluklarla birlikte 37,29 mm genişlik ve 22,85 mm çubuk yüksekliğidir. Bunun %80'i ile %200'ü arasında basılabilir. İndirdiğiniz SVG standart boydadır ve büyütünce bozulmaz.",
      ],
      maddeler: [
        "Matbaaya SVG verin; ofis yazıcısı ve etiket programı için PNG yeter.",
        "Barkodun iki yanındaki beyaz boşluğu kırpmayın, okuyucu başlangıcı oradan bulur.",
        "Siyah çubuk ve beyaz zemin kullanın. Kırmızı çubuk çoğu kasada okunmaz.",
        "Enini boyundan ayrı uzatmayın, orantılı büyütün.",
        "Toplu baskıdan önce bir tane basıp okutun.",
      ],
    },
    {
      baslik: "Trendyol'da barkod zorunlu mu?",
      paragraflar: [
        "Evet, Trendyol'a eklediğiniz her ürün için bir barkod yazmanız gerekir ve onaydan sonra değiştiremezsiniz. Barkod alanı en çok 40 karakterdir; harf ve rakam dışında yalnız nokta, tire ve alt çizgi kabul edilir. Satacağınız ürünün üzerinde üreticinin barkodu varsa onu kullanın.",
        "Fiyatı girmeden önce [Trendyol komisyon hesaplama](/rehber/trendyol-komisyon-hesaplama) aracıyla ne kalacağına, [desi hesaplama](/rehber/desi-hesaplama) aracıyla kargo ölçüsüne bakın. Kendi sitenizi kuracaksanız [e-ticaret sitesi kurmak için gerekenler](/rehber/e-ticaret-sitesi-kurmak-icin-gerekenler) yazısı sırayı gösterir.",
      ],
    },
  ],
  sss: [
    {
      soru: "Oluşturduğum barkodu ticari olarak kullanabilir miyim?",
      cevap:
        "Çizdiğiniz görsel sizindir, ücret ve üyelik istemiyoruz. Mağazalarda satılacak üründe kullanacağınız EAN-13 numarasını GS1 Türkiye'den almış olmanız gerekir.",
    },
    {
      soru: "Bu araç karekod da yapıyor mu?",
      cevap:
        "Hayır, çizgi barkod yapar. Karekod bağlantı ya da uzun metin taşımak içindir, market kasasındaki ürün barkodunun yerine geçmez.",
    },
    {
      soru: "Telefonla okutunca ürün bilgisi neden çıkmıyor?",
      cevap:
        "Barkodun içinde yalnız numara vardır. Ürünün adı ve fiyatı, numarayı tanıyan mağaza ya da stok programının kayıtlarından gelir.",
    },
  ],
  kaynaklar: {
    kontrol: "2026-12-30",
    liste: [
      { ad: "GS1 Türkiye: Barkod nasıl alınır", adres: "https://gs1tr.org/view/barkod/barkodNasilAlinir.php" },
      { ad: "GS1 Türkiye: Sıkça sorulan sorular", adres: "https://gs1tr.org/view/sss/sss.php" },
      {
        ad: "GS1: EAN/UPC barkod ölçüleri (PDF, İngilizce)",
        adres: "https://www.gs1ca.org/gs1ca-components/documents/EAN-UPC-Symbol-Reference.pdf",
      },
      {
        ad: "Trendyol: Ürün girişinde barkod soruları",
        adres:
          "https://akademi.trendyol.com/satici-bilgi-merkezi/detay/urun-girisinde-barkodla-ilgili-sikca-sorulan-sorular",
      },
    ],
  },
};

export default yazi;
