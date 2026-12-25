import type { HizmetAdresi, PaketKodu } from "../icerik";
import type { EkranKodu } from "./ekranlar";

export type IsBolumu = {
  baslik: string;
  /** Metinlerde iç bağlantı: [metin](/yol) */
  paragraflar: string[];
  maddeler?: string[];
  /** Yanındaki gerçek ekran: yakın çekim, QR menünün üç telefon ekranı ya da kartvizit tasarım aracı */
  ekran: EkranKodu | "menu" | "tasarim-araci";
  /** Yazının zemini (globals.css › data-zemin) */
  zemin: "acik" | "gri" | "mavi" | "koyu";
};

/** Yayındaki bir işin sayfası: /isler/<adres>. Yalnız sitede bugün görülen yazılır; süre, ziyaret, satış yok. */
export type IsSayfasi = {
  adres: string;
  /** REFERANSLAR kodu: adı, adresi ve ekranları oradan gelir */
  kod: string;
  /** H1'in küçük ilk satırı: aranan kelime. Büyük satır işin adıdır. */
  ustBaslik: string;
  seoBasligi: string;
  aciklama: string;
  metin: string;
  /** ISO tarih */
  tarih: string;
  guncelleme?: string;
  /** Sayfa başının altındaki sütunlar */
  olgular: { deger: string; ad: string }[];
  /** Sayfa başından açılan canlı adresler */
  baglantilar: { ad: string; adres: string; gosterim: string }[];
  bolumler: IsBolumu[];
  /** "Böyle bir site için": sitedeki parçaların hangisi pakette var, hangisi teklifle eklenir */
  benzer: { baslik: string; metin: string; paket: PaketKodu; hizmet: HizmetAdresi; satirlar: [string, string][] };
  /** İlgili rehber yazılarının adresleri */
  rehber: string[];
};
