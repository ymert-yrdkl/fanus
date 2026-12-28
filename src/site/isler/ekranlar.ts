// Yayındaki işlerin sitelerinden yakın çekimler (npm run yakinlar › scripts/yakin-cekim.mjs, 25 Aralık 2026). Dosyalar
// public/isler/yakin/<kod>-<en>: bilgisayarda 5:4, telefonda <kod>-tel (390 x 600).

type Ekran = { alt: string; altTelefon?: string };

const hepsi = {
  "ayyildiz-katalog": {
    alt: "Ayyıldız Robotics parça kataloğu: kod, isim ya da ölçüyle arama kutusu, malzeme, çap ve tolerans süzgeçleri, ölçü şemalı 24 kategori",
  },
  "ayyildiz-parca": {
    alt: "DIN 7 silindirik pim sayfası: ölçü şeması, varyant kodları, malzeme ve adet seçimi, teklif listesine ekle düğmesi, STEP ve DXF indirme",
  },
  "ayyildiz-almanca": {
    alt: "Aynı parçanın Almanca sayfasında kod ve ölçü tablosu: Durchmesser, Länge, Toleranz sütunları",
    altTelefon: "Parça kataloğunun Almanca sürümü telefonda: Werkstoff, Durchmesser, Toleranz süzgeçleri",
  },
  "ayyildiz-agirlik": {
    alt: "Metal ağırlık hesaplama aracı: kesit biçimi, malzeme, çap ve boy alanları, sonuç 2,47 kg",
  },
  "dbm-urun": {
    alt: "Dijital Baskı Merkezim'de bir termosun sayfası: birim fiyat, KDV dahil tutar, stok, renk ve adet seçimi",
  },
  "dbm-metre": {
    alt: "DTF baskı sayfası: tasarım yükleme alanı ve metreye göre fiyat tablosu",
  },
  "dbm-teklif": {
    alt: "Özel teklif formu: konu, işin açıklaması, adet, teslim tarihi ve dosya ekleme",
  },
  "emre-site": {
    alt: "Emre Pide Salonu'nun ana sayfası: “Hamuru bizden, içi sizden.” başlığı, taş tezgâhta kaşarlı yumurtalı pide ve fiyatı",
  },
  "emre-lezzet": {
    alt: "Emre Pide'nin menü sayfası: taş tezgâhta çekilmiş pideler, 1 ve 1,5 porsiyon fiyatlarıyla",
  },
  "emre-trabzon": {
    alt: "Emre Pide'nin ana sayfasından Trabzon pidesi bölümü: kırmızı zeminde bütün pide, tarifi ve fiyatı",
  },
} satisfies Record<string, Ekran>;

export type EkranKodu = keyof typeof hepsi;
export const EKRANLAR: Record<EkranKodu, Ekran> = hepsi;

/** Telefonda açılan menünün üç kategorisi (390 x 820): public/isler/yakin/emre-menu-<n>-tel-<en> */
export const MENU_EKRANLARI = [
  { yol: "/isler/yakin/emre-menu-1-tel", aciklama: "Emre Pide QR menüsü: pideler, 1 ve 1,5 porsiyon fiyatlarıyla" },
  { yol: "/isler/yakin/emre-menu-2-tel", aciklama: "Emre Pide QR menüsü: kiremit yemekleri" },
  { yol: "/isler/yakin/emre-menu-3-tel", aciklama: "Emre Pide QR menüsü: içecekler" },
];
