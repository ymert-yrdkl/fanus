// Rehberdeki araçların hesapları (src/bilesenler/Araclar.tsx). Testi: npm test

/** "1.250,50", "1250,5" ve "1250.5" → 1250.5; okunamayan ya da eksi değerde null */
export function sayiOku(yazi: string): number | null {
  const s = yazi.replace(/[\s₺%]/g, "");
  if (!s) return null;
  const nokta = s.includes(",") || /^\d{1,3}(\.\d{3})+$/.test(s) ? s.replace(/\./g, "").replace(",", ".") : s;
  return /^(\d+\.?\d*|\.\d+)$/.test(nokta) ? Number(nokta) : null;
}

export const kurusla = (tutar: number) => Math.round((tutar + Number.EPSILON) * 100) / 100;

/** `yon`: girilen tutar KDV hariç mi, dahil mi. Tutar + KDV her zaman kuruşu kuruşuna toplamı verir. */
export function kdvHesapla(tutar: number, oran: number, yon: "haric" | "dahil") {
  const haric = yon === "haric" ? kurusla(tutar) : kurusla(tutar / (1 + oran / 100));
  const dahil = yon === "haric" ? kurusla(tutar * (1 + oran / 100)) : kurusla(tutar);
  return { haric, kdv: kurusla(dahil - haric), dahil };
}

/** Komisyon, kargo ve hizmet bedeli faturalarının KDV oranı */
const HIZMET_KDV = 0.2;
/** E-ticaret stopajı: KDV hariç satış bedelinin %1'i */
const STOPAJ = 0.01;

export type PazaryeriGirdisi = {
  /** Müşterinin ödediği, KDV dahil */
  fiyat: number;
  /** Ürünün alış fiyatı, KDV dahil */
  maliyet: number;
  kdvOrani: number;
  komisyonOrani: number;
  /** Aşağıdaki üç gider KDV hariç */
  kargo: number;
  hizmetBedeli: number;
  diger: number;
};

/** Kâr KDV hariç ve vergi öncesidir; stopaj gelir vergisine sayıldığı için kârdan düşülmez, yatan tutardan düşülür. */
export function pazaryeriHesapla(g: PazaryeriGirdisi) {
  const kdv = g.kdvOrani / 100;
  const satis = g.fiyat / (1 + kdv);
  const komisyon = (g.fiyat * g.komisyonOrani) / 100;
  const stopaj = satis * STOPAJ;
  const sabitGider = g.maliyet / (1 + kdv) + g.kargo + g.hizmetBedeli + g.diger;
  const kar = satis - komisyon / (1 + HIZMET_KDV) - sabitGider;
  // Fiyatın her lirasından KDV ve komisyondan sonra kalan
  const liradanKalan = 1 / (1 + kdv) - g.komisyonOrani / 100 / (1 + HIZMET_KDV);
  return {
    satis,
    komisyon,
    stopaj,
    yatan: g.fiyat - komisyon - (g.kargo + g.hizmetBedeli) * (1 + HIZMET_KDV) - stopaj,
    kar,
    marj: satis > 0 ? (kar / satis) * 100 : 0,
    basabas: liradanKalan > 0 ? sabitGider / liradanKalan : null,
  };
}

/** Santimetre ve kilogram; ücrete esas değer kilo ile desinin büyüğü */
export function desiHesapla(en: number, boy: number, yukseklik: number, kilo: number, bolen: number) {
  const desi = (en * boy * yukseklik) / bolen;
  return { desi, esas: Math.max(desi, kilo) };
}

/** EAN-13'ün son basamağı: ilk 12 hane sırayla 1 ve 3 ile çarpılıp toplanır, 10'un katına tamamlanır */
export function kontrolBasamagi(onIkiHane: string) {
  const toplam = [...onIkiHane].reduce((t, h, i) => t + Number(h) * (i % 2 ? 3 : 1), 0);
  return (10 - (toplam % 10)) % 10;
}

const EAN_SOL = [
  "0001101",
  "0011001",
  "0010011",
  "0111101",
  "0100011",
  "0110001",
  "0101111",
  "0111011",
  "0110111",
  "0001011",
];
/** İlk hane çizilmez, sol yarının hangi düzenle çizildiğinden okunur (1: ters düzen) */
const EAN_ILK = ["000000", "001011", "001101", "001110", "010011", "011001", "011100", "010101", "010110", "011010"];
const tersi = (m: string) => [...m].map((b) => (b === "1" ? "0" : "1")).join("");

/** 13 hane → 95 modül ("1" siyah) */
export function ean13Modulleri(hane: string) {
  const sol = [...hane.slice(1, 7)].map((h, i) => {
    const m = EAN_SOL[Number(h)]!;
    return EAN_ILK[Number(hane[0])]![i] === "1" ? [...tersi(m)].reverse().join("") : m;
  });
  const sag = [...hane.slice(7)].map((h) => tersi(EAN_SOL[Number(h)]!));
  return `101${sol.join("")}01010${sag.join("")}101`;
}

/** Code 128 desenleri, değer sırasıyla: çubuk ve boşluk genişlikleri (103-105 başlangıç, 106 bitiş) */
const CODE128 = (
  "212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 " +
  "123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 " +
  "232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 " +
  "313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 " +
  "111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 " +
  "111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 " +
  "114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112"
).split(" ");

/** B düzeni: boşluktan ~ işaretine kadar ASCII karakterler */
export function code128Modulleri(metin: string) {
  const degerler = [...metin].map((k) => k.charCodeAt(0) - 32);
  const kontrol = degerler.reduce((t, d, i) => t + d * (i + 1), 104) % 103;
  return [104, ...degerler, kontrol, 106]
    .map((d) => [...CODE128[d]!].map((g, i) => (i % 2 ? "0" : "1").repeat(Number(g))).join(""))
    .join("");
}

export type Barkod = { moduller: string; yazi: string; tur: "ean13" | "code128" };

/** Girilen koddan barkod; olmuyorsa ziyaretçiye söylenecek neden */
export function barkodHazirla(tur: Barkod["tur"], kod: string): Barkod | { hata: string } {
  if (tur === "ean13") {
    const hane = kod.replace(/\s/g, "");
    if (!/^\d{12,13}$/.test(hane))
      return { hata: "12 ya da 13 rakam yazın. 12 yazarsanız son basamağı biz hesaplarız." };
    const son = kontrolBasamagi(hane.slice(0, 12));
    if (hane.length === 13 && Number(hane[12]) !== son)
      return { hata: `Son basamak tutmuyor: ${hane[12]} yerine ${son} olmalı. Numarayı yeniden kontrol edin.` };
    const tam = hane.slice(0, 12) + son;
    return { tur, yazi: tam, moduller: ean13Modulleri(tam) };
  }
  const metin = kod.trim();
  if (!/^[ -~]{1,40}$/.test(metin))
    return { hata: "En çok 40 karakter yazın; harf, rakam ve işaret olur, Türkçe harf (ç, ğ, ı, ö, ş, ü) olmaz." };
  return { tur, yazi: metin, moduller: code128Modulleri(metin) };
}
