// Kaynak: 28 Aralık 2026'da yayına giren yeni site (emrepide.com.tr) ve menü (menu.emrepide.com.tr, menu.fanussoft.com'da).
// Menüde beş kategoride 60 ürün, Türkçe ve İngilizce; pidelerde 1 ve 1,5 porsiyon fiyatı; menünün girişinde telefon ve
// WhatsApp. "25 yılı aşkın" sitenin kendi ifadesi.
import type { IsSayfasi } from "./turler";

const sayfa: IsSayfasi = {
  adres: "emre-pide",
  kod: "emrepide",
  ustBaslik: "Restoran web sitesi ve QR menü örneği",
  seoBasligi: "Restoran Web Sitesi ve QR Menü Örneği: Emre Pide",
  aciklama:
    "Taş fırın pide salonunun sitesi ve masadan okutulan QR menüsü: 60 ürün, porsiyona göre fiyat, Türkçe ve İngilizce, telefon ve WhatsApp.",
  metin:
    "Taş fırın pide salonunun sitesi ve masadan okutulan menüsü. İkisinin adresi ayrı: menü masadaki müşteriye fiyatı gösteriyor, site henüz gelmemiş olana salonu anlatıyor.",
  tarih: "2026-12-28",
  olgular: [
    { deger: "60", ad: "ürün menüde, fiyatıyla" },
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
        "Masadaki kod, menüyü telefonun kendi tarayıcısında açıyor. Üstte kategoriler, altında ürünün fotoğrafı, adı ve fiyatı duruyor. Pidelerde 1 ve 1,5 porsiyonun fiyatı ayrı ayrı yazıyor; aynı menünün İngilizcesi tek dokunuş uzakta.",
        "Fiyat değişince yeniden baskı gerekmiyor: panelden düzeltiliyor, masadaki kod aynı kalıyor.",
      ],
      ekran: "menu",
      zemin: "acik",
    },
    {
      baslik: "Hamur yerinde duruyor, içi değişiyor.",
      paragraflar: [
        "Site tek bir pideyle açılıyor. Sayfa kaydıkça hamur kıpırdamıyor, içi değişiyor: kaşarlıdan sucukluya, oradan kıymalıya. Altındaki ad ve fiyat da onunla birlikte değişiyor.",
      ],
      ekran: "emre-site",
      zemin: "mavi",
    },
    {
      baslik: "Bütün menü, fiyatıyla sitede.",
      paragraflar: [
        "Evden bakan, fiyatı öğrenmek için salonu aramak zorunda kalmıyor. Fotoğrafı olan ürünler aynı taş tezgâhta, aynı ışıkta duruyor; geri kalanı altlarında düz bir liste.",
      ],
      ekran: "emre-lezzet",
      zemin: "koyu",
    },
    {
      baslik: "Trabzon pidesi ekranı tek başına dolduruyor.",
      paragraflar: [
        "Üç renk var: tezgâhın taşı, logonun kırmızısı ve beyaz. Süs yok; dikkati çeken tek şey pidenin kendisi. Yanında içinde ne olduğu ve fiyatı yazıyor.",
      ],
      ekran: "emre-trabzon",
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
      ["Ayrı restoran sitesi: menü, hikâye, iletişim", "Kurumsal tam pakette"],
    ],
  },
  rehber: ["tek-sayfa-mi-kurumsal-site-mi", "web-sitesi-yaptirirken-dikkat-edilecekler"],
};

export default sayfa;
