// Sitenin bütün iletişim ve kimlik ayarları tek yerde.
// "ONAY BEKLİYOR" yazanlar Yusuf'un kararı; liste docs/acik-kararlar.md.

type SiteAyarlari = {
  ad: string;
  alanAdi: string;
  adres: string;
  baslik: string;
  aciklama: string;
  /** Görünen telefonlar ("0552 577 14 11" biçiminde); ikisinde de WhatsApp var, teklif formu ilkine gider. */
  telefonlar: string[];
  eposta: string;
  instagram: string;
  /** Arama motoru doğrulama kodları (Search Console, Bing, Yandex); boşken etiket yazılmaz. Rehber: docs/seo.md */
  dogrulama: { google: string; bing: string; yandex: string };
};

export const SITE: SiteAyarlari = {
  ad: "fanus",
  alanAdi: "fanussoft.com",
  adres: process.env.NEXT_PUBLIC_SITE_ADRESI ?? "https://fanussoft.com",
  // Ana sayfanın arama başlığı ve açıklaması (anahtar kelime planı docs/seo.md)
  baslik: "Web Sitesi Yaptırma, E-ticaret ve Özel Yazılım | fanussoft",
  aciklama:
    "Kurumsal web sitesi, e-ticaret, QR menü, mobil uygulama ve özel yazılım; Türkiye'nin her yerine uzaktan. Paket fiyatları ve yayındaki işler sitede.",

  // Yusuf, 26 Aralık 2026
  telefonlar: ["0552 577 14 11", "0552 553 43 40"],
  // ONAY BEKLİYOR: e-posta kutusunun açılmış olması gerekir.
  eposta: "merhaba@fanussoft.com",
  // ONAY BEKLİYOR: Instagram kullanıcı adı (ör. "fanussoft"). Boşken gösterilmez.
  instagram: "",
  // Search Console › Ayarlar › Sahiplik doğrulama › HTML etiketi: content="..." içindeki değer.
  // Bing Webmaster › msvalidate.01, Yandex Webmaster › yandex-verification. Doldurup yayına alın.
  // Search Console (softfanus@gmail.com, URL ön eki https://fanussoft.com/; 26 Ekim 2026)
  dogrulama: { google: "YyTz-9kRKzPGPCYAkW6GNwL9h9lzVzSk82qaMucIq1Q", bing: "", yandex: "" },
};

/** "0552 577 14 11" → "+905525771411": arama bağlantısında ve arama motorlarına verilen işletme bilgisinde. */
export function uluslararasiNumara(telefon: string): string {
  return `+9${telefon.replace(/\D/g, "")}`;
}

/** Numaranın WhatsApp sohbeti; `metin` verilirse mesaj hazır gelir. */
export function whatsappBaglantisi(telefon: string, metin?: string): string {
  const sohbet = `https://wa.me/${uluslararasiNumara(telefon).slice(1)}`;
  return metin ? `${sohbet}?text=${encodeURIComponent(metin)}` : sohbet;
}

/** Hazır konu ve metinle e-posta bağlantısı. */
export function epostaBaglantisi(konu: string, metin: string): string {
  return `mailto:${SITE.eposta}?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(metin)}`;
}
