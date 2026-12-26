import type { HizmetKodu, PaketKodu } from "./icerik";

/** Fanusta duran gerçek iş: ekran görüntüleri yayındaki sitelerden (25 Aralık 2026), çizim scripts/cam. */
export type Sahne = {
  /** Tabelada yazan ad */
  is: string;
  /** Tabelanın açtığı adres: ekranda görünen sayfanın kendisi */
  adres: string;
  /** Görselin yazılı karşılığı */
  alt: string;
  /** Gösterilen işin paketi: ana sayfada altında bu paketin fiyatı yazar */
  paket: PaketKodu;
};

export const SAHNELER: Record<HizmetKodu, Sahne> = {
  eticaret: {
    is: "dijitalbaskimerkezim.com",
    paket: "e-ticaret",
    adres: "https://dijitalbaskimerkezim.com/promosyon/termoslar-ve-mataralar",
    alt: "Cam fanusun içinde dijitalbaskimerkezim.com mağazası: bilgisayar ekranında fiyatlı termos ve matara listesi, önünde aynı sayfanın telefondaki görünümü",
  },
  kurumsal: {
    is: "ayyildizrobotics.com",
    paket: "kurumsal",
    adres: "https://ayyildizrobotics.com",
    alt: "Cam fanusun içinde Ayyıldız Robotics'in kurumsal sitesi: bilgisayarda ana sayfa, telefonda parça kataloğu",
  },
  qrmenu: {
    is: "menu.emrepide.com.tr",
    paket: "qr-menu",
    adres: "https://menu.emrepide.com.tr",
    alt: "Cam fanusun içinde Emre Pide'nin QR menüsü: telefonda fiyatlı pide listesi, arkada restoranın sitesi, önde menüyü açan QR kod",
  },
  otomasyon: {
    is: "Online tasarım aracı",
    paket: "otomasyon",
    adres: "https://dijitalbaskimerkezim.com/studio",
    alt: "Cam fanusun içinde dijitalbaskimerkezim.com'un kartvizit tasarım aracı: bilgisayarda şablonlar ve bilgi alanları, telefonda kartın baskı önizlemesi",
  },
  mobil: {
    is: "PatiSkor, App Store",
    paket: "mobil",
    adres: "https://apps.apple.com/tr/app/patiskor/id6777159876",
    alt: "Cam fanusun içinde PatiSkor uygulamasının üç ekranı: sağlık raporu, ana ekran ve kilo takibi",
  },
};

export type SayfaSahnesi = {
  /** Hizmet sayfasının başlığı (icerik.ts › sayfaBasligi) fanusun iki yanına bölünür. Geniş ekranda her parça bir
      satırdır; dik telefonda aynı köşeli parantezdekiler tek satırda durur (sahne.css › .sahne-satir). */
  sol: string[][];
  sag: string[][];
  /** Bir yarının en uzun sözcüğünün eni (em); yazı boyu bundan çıkar (sahne.css) */
  harf: number;
  /** Dar ekranda bir satırın eni (em) */
  harfDar: number;
  /** Alttaki şeritte fiyatın yanında duran bilgiler; hepsi sayfanın kendi metninde de geçer */
  bilgiler: { ad: string; deger: string }[];
};

export const SAYFA_SAHNELERI: Record<HizmetKodu, SayfaSahnesi> = {
  eticaret: {
    sol: [["Uyurken", "de satan"]],
    sag: [["mağaza."]],
    harf: 4.35,
    harfDar: 8.65,
    bilgiler: [
      { ad: "Ürün ve kategori", deger: "Sınırsız" },
      { ad: "Kartla ödeme", deger: "iyzico, PayTR" },
    ],
  },
  kurumsal: {
    sol: [["İlk", "bakışta"]],
    sag: [["güven", "veren", "site."]],
    harf: 3.65,
    harfDar: 8.35,
    bilgiler: [
      { ad: "Hazır tema", deger: "Yok" },
      { ad: "Tam pakette", deger: "Panel ve çok dil" },
    ],
  },
  qrmenu: {
    sol: [["Masadaki", "kod,"]],
    sag: [["telefondaki", "menü."]],
    harf: 5.55,
    harfDar: 8.95,
    bilgiler: [
      { ad: "Uygulama indirme", deger: "Gerekmez" },
      { ad: "Fiyat değişince", deger: "Kod aynı kalır" },
    ],
  },
  otomasyon: {
    sol: [["Tekrar", "eden işi"]],
    sag: [["yazılıma", "devredin."]],
    harf: 4.6,
    harfDar: 8.85,
    bilgiler: [
      { ad: "Teklif", deger: "Yazılı" },
      { ad: "Bağlanır", deger: "ERP, muhasebe" },
      { ad: "Çalışır", deger: "Tarayıcı, telefon" },
    ],
  },
  mobil: {
    sol: [["Mağazada"], ["yayınlanan,"]],
    sag: [["cepte", "duran"], ["uygulama."]],
    harf: 5.5,
    harfDar: 7.6,
    bilgiler: [
      { ad: "Tek kod tabanı", deger: "iPhone, Android" },
      { ad: "Mağaza hesapları", deger: "Sizin adınıza" },
      { ad: "Yanında", deger: "Panel ve API" },
    ],
  },
};
