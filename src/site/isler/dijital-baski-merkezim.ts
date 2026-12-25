// Kaynak: dijitalbaskimerkezim.com, 25 Aralık 2026'da ziyaretçi olarak gezildi (sepete eklenmedi, dosya yüklenmedi):
// Cunda 500 ml Termos ürün sayfası, /urun/dtf-metre, /studio, /teklif, kartvizit tasarım aracı, alt bilgideki ödeme notu.
import type { IsSayfasi } from "./turler";

const sayfa: IsSayfasi = {
  adres: "dijital-baski-merkezim",
  kod: "dijitalbaskimerkezim",
  ustBaslik: "E-ticaret sitesi örneği",
  seoBasligi: "E-ticaret Sitesi Örneği: Dijital Baskı Merkezim",
  aciklama:
    "Promosyon ürünü ve dijital baskı satan mağaza: KDV'li fiyat ve stok aynı kutuda, tarayıcıda tasarım ekranı, metreyle baskı satışı, kartla ödeme.",
  metin:
    "Promosyon ürünleri ve dijital baskı satan mağaza. Müşteri fiyatı teklif beklemeden görüyor, logosunu ürünün üzerinde kendisi yerleştiriyor, kartla ödüyor.",
  tarih: "2026-12-25",
  olgular: [
    { deger: "Fiyat baştan", ad: "Birim fiyat, KDV'li tutar, stok" },
    { deger: "Tasarım ekranı", ad: "Hesap açmadan denenir" },
    { deger: "Kartla ödeme", ad: "iyzico ve 3D Secure" },
  ],
  baglantilar: [{ ad: "Siteyi aç", adres: "https://dijitalbaskimerkezim.com", gosterim: "dijitalbaskimerkezim.com" }],
  bolumler: [
    {
      baslik: "Fiyat, KDV'li tutar ve stok aynı kutuda.",
      paragraflar: [
        "Bir termosun sayfasında birim fiyat, logo baskısının payı, KDV dahil tutar ve stoktaki adet alt alta yazıyor. Renk seçilince fotoğraf ve stok o renge geçiyor.",
        "Kaç iş gününde kargoya verileceği de aynı kutuda. Toplu alım yapan biri, kimseyi aramadan bütçesini çıkarabiliyor.",
      ],
      ekran: "dbm-urun",
      zemin: "koyu",
    },
    {
      baslik: "Tasarımı müşteri tarayıcıda yapıyor.",
      paragraflar: [
        "Kartvizitte hazır şablon seçiliyor; ad, unvan ve telefon yazılıyor; kart kesim ve taşma payıyla ekranda görünüyor. El ilanı, etiket ve pleksi QR menü de aynı ekranda açılıyor.",
        "Denemek için hesap açmak gerekmiyor. Taslaklar ayrı bir sayfada duruyor, müşteri kaldığı yerden devam ediyor.",
      ],
      ekran: "tasarim-araci",
      zemin: "mavi",
    },
    {
      baslik: "Metreyle satılan baskının ayrı düzeni var.",
      paragraflar: [
        "DTF baskı adetle değil metreyle satılıyor. Müşteri tasarım dosyasını yüklüyor, fiyatı hemen görüyor; metre arttıkça düşen birim fiyatlar aynı sayfada tablo hâlinde.",
        "Sayfanın düzeni de satışa göre: adet kutusu yerine yükleme alanı ve baskı önizlemesi var.",
      ],
      ekran: "dbm-metre",
      zemin: "acik",
    },
    {
      baslik: "Katalogda olmayan iş, teklif formuna gidiyor.",
      paragraflar: [
        "Özel ölçü ya da yüksek adet isteyen müşteri için ayrı bir form var: konu, açıklama, adet, teslim tarihi ve dosya. Böylece fiyatı belli ürünler doğrudan satılıyor, belli olmayanlar bilgisi tamamlanmış bir taleple geliyor.",
      ],
      ekran: "dbm-teklif",
      zemin: "koyu",
    },
  ],
  benzer: {
    baslik: "Siz de ürün satıyorsanız",
    metin:
      "Ürün, stok, sepet, kartla ödeme ve kargo takibi e-ticaret paketinin içinde. Ürününüz kişiye özel hazırlanıyorsa hesap ve tasarım ekranı ek iş olarak yazılı teklife girer.",
    paket: "e-ticaret",
    hizmet: "e-ticaret",
    satirlar: [
      ["Ürün, renk, stok ve kategori yönetimi", "E-ticaret paketinde"],
      ["Sepet, kartla ödeme, sipariş ve kargo takibi", "E-ticaret paketinde"],
      ["Baskı payını ekleyen fiyat hesabı", "Teklifle eklenir"],
      ["Tarayıcıda tasarım ekranı", "Teklifle eklenir"],
      ["Metreyle satış ve dosya yükleme", "Teklifle eklenir"],
    ],
  },
  rehber: ["e-ticaret-sitesi-maliyeti", "e-ticaret-sitesi-kurmak-icin-gerekenler"],
};

export default sayfa;
