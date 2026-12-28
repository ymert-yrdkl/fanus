// Kaynak: emrepide.com.tr ve menu.emrepide.com.tr, 25 Aralık 2026'da ziyaretçi olarak gezildi. Menüde beş kategori;
// pidelerde 1 ve 1,5 porsiyon fiyatı; sipariş düğmeleri telefon ve WhatsApp. "40+ çeşit ürün" ve "11-00 açık saat" sitenin
// kendi ifadesi.
import type { IsSayfasi } from "./turler";

const sayfa: IsSayfasi = {
  adres: "emre-pide",
  kod: "emrepide",
  ustBaslik: "Restoran web sitesi ve QR menü örneği",
  seoBasligi: "Restoran Web Sitesi ve QR Menü Örneği: Emre Pide",
  aciklama:
    "Taş fırın pide salonunun sitesi ve masadan okutulan QR menüsü: beş kategori, porsiyona göre fiyat, telefonla ve WhatsApp'tan sipariş, blog.",
  metin:
    "Taş fırın pide salonunun sitesi ve masadan okutulan menüsü. İkisinin adresi ayrı: menü masadaki müşteriye fiyatı gösteriyor, site henüz gelmemiş olana salonu anlatıyor.",
  tarih: "2026-12-25",
  olgular: [
    { deger: "40+", ad: "çeşit ürün menüde" },
    { deger: "5", ad: "kategori, tek dokunuşla" },
  ],
  baglantilar: [
    { ad: "Menüyü aç", adres: "https://menu.emrepide.com.tr", gosterim: "menu.emrepide.com.tr" },
    { ad: "Siteyi aç", adres: "https://emrepide.com.tr", gosterim: "emrepide.com.tr" },
  ],
  bolumler: [
    {
      baslik: "Menü, uygulama indirmeden açılıyor.",
      paragraflar: [
        "Masadaki kod, menüyü telefonun kendi tarayıcısında açıyor. Üstte kategoriler, altında ürünün adı ve fiyatı duruyor. Pidelerde 1 ve 1,5 porsiyonun fiyatı ayrı ayrı yazıyor.",
        "Evden bakan müşteri aynı menüden telefonla arıyor ya da WhatsApp'tan sipariş veriyor.",
      ],
      ekran: "menu",
      zemin: "acik",
    },
    {
      baslik: "Site, yola çıkmadan sorulanı ilk ekranda söylüyor.",
      paragraflar: [
        "Açık saatler, çeşit sayısı ve öne çıkan pideler ilk ekranda. “QR menü” düğmesi masadakiyle aynı menüyü açıyor; fiyatlara bakmak için salona gitmek gerekmiyor.",
      ],
      ekran: "emre-site",
      zemin: "mavi",
    },
    {
      baslik: "Öne çıkanlar fotoğrafı ve fiyatıyla.",
      paragraflar: [
        "Lezzetler sayfası bütün listeyi tekrar etmiyor: salonun öne çıkardığı pideleri büyük fotoğraf, kısa açıklama ve fiyatla gösteriyor. Tamamını görmek isteyen menüye geçiyor.",
      ],
      ekran: "emre-lezzet",
      zemin: "koyu",
    },
    {
      baslik: "Blog, salonun bildiği işi anlatıyor.",
      paragraflar: [
        "Taş fırında pide nasıl yapılır, Trabzon pidesi nedir: yazıların konusu işletmenin zaten her gün yaptığı iş. Pide hakkında bir şey arayan okur, salonun adıyla da burada karşılaşıyor.",
      ],
      ekran: "emre-blog",
      zemin: "acik",
    },
  ],
  benzer: {
    baslik: "Restoranınız varsa",
    metin:
      "Yalnız masadaki menü yetiyorsa [menu.fanussoft.com](https://menu.fanussoft.com) adresinde kendiniz kurarsınız. Salonunuzu anlatan ayrı bir site de istiyorsanız onu biz yaparız; ikisi birbirine bağlanır.",
    paket: "kurumsal",
    hizmet: "kurumsal-site",
    satirlar: [
      ["Kategorili menü, fotoğraf, porsiyona göre fiyat", "QR menüde"],
      ["Masalar için baskıya hazır QR kod", "QR menüde"],
      ["Arama ve WhatsApp düğmeleri", "QR menüde"],
      ["Ayrı restoran sitesi, lezzetler ve blog", "Kurumsal tam pakette"],
    ],
  },
  rehber: ["tek-sayfa-mi-kurumsal-site-mi", "web-sitesi-yaptirirken-dikkat-edilecekler"],
};

export default sayfa;
