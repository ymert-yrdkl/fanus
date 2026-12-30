import type { HizmetAdresi } from "../icerik";
import type { EkranKodu } from "../isler/ekranlar";

export type RehberTablosu = {
  /** Tablonun adı (ekran okuyucu) */
  ad: string;
  basliklar: string[];
  /** Her satırın ilk hücresi satır başlığıdır */
  satirlar: string[][];
};

/** Yazının başında çalışan hesap aracı (src/bilesenler/Araclar.tsx) */
export type AracKodu = "kdv" | "desi" | "trendyol" | "barkod";

/** Metinlerde iç bağlantı: [metin](/yol) */
export type RehberBolumu = {
  baslik: string;
  paragraflar: string[];
  maddeler?: string[];
  tablo?: RehberTablosu;
  /** Yayındaki bir işten gerçek ekran (src/site/isler/ekranlar.ts) */
  ekran?: EkranKodu;
};

export type RehberYazisi = {
  adres: string;
  baslik: string;
  seoBasligi: string;
  aciklama: string;
  ozet: string;
  /** Yazının başındaki kutu: başlıktaki soruya iki üç cümlelik cevap */
  kisaCevap: string;
  /** ISO tarih: yayın */
  tarih: string;
  /** ISO tarih: gövde metni sonradan değiştiyse (site haritası ve dateModified bunu kullanır) */
  guncelleme?: string;
  okumaDakika: number;
  ilgiliHizmet: HizmetAdresi;
  /** Yazının anlattığını yapan, yayındaki iş (REFERANSLAR kodu) */
  ilgiliIs?: string;
  arac?: AracKodu;
  bolumler: RehberBolumu[];
  sss: { soru: string; cevap: string }[];
  /** Yasal yazılarda görünen kaynak listesi ve bilgilerin son kontrol edildiği gün */
  kaynaklar?: { kontrol: string; liste: { ad: string; adres: string }[] };
};
