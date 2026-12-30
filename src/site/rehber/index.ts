// Rehber yazıları: arama niyetine cevap veren, uydurma sayı içermeyen yazılar; her yazı kendi dosyasında, kaynakları
// dosyanın başında. Fiyat ve süreler src/site/icerik.ts ile aynı. Listedeki sıra, rehber sayfasındaki sıradır.
import barkodOlusturma from "./barkod-olusturma";
import desiHesaplama from "./desi-hesaplama";
import eTicaretIcinGerekenler from "./e-ticaret-sitesi-kurmak-icin-gerekenler";
import eTicaretMaliyeti from "./e-ticaret-sitesi-maliyeti";
import etbisKaydi from "./etbis-kaydi";
import kdvHesaplama from "./kdv-hesaplama";
import mobilUygulama from "./mobil-uygulama-yaptirmak";
import ozelYazilim from "./ozel-yazilim-yaptirmak";
import tekSayfaMi from "./tek-sayfa-mi-kurumsal-site-mi";
import trendyolKomisyon from "./trendyol-komisyon-hesaplama";
import type { RehberYazisi } from "./turler";
import ureticiFirma from "./uretici-firma-web-sitesi";
import webSitesiFiyatlari from "./web-sitesi-fiyatlari-neye-gore-degisir";
import yaptirirkenDikkat from "./web-sitesi-yaptirirken-dikkat-edilecekler";
import siteYenileme from "./web-sitesi-yenileme";

export type { AracKodu, RehberBolumu, RehberTablosu, RehberYazisi } from "./turler";

export const REHBER: RehberYazisi[] = [
  eTicaretIcinGerekenler,
  webSitesiFiyatlari,
  ureticiFirma,
  yaptirirkenDikkat,
  eTicaretMaliyeti,
  etbisKaydi,
  trendyolKomisyon,
  kdvHesaplama,
  desiHesaplama,
  barkodOlusturma,
  tekSayfaMi,
  siteYenileme,
  mobilUygulama,
  ozelYazilim,
];

export function rehberBul(adres: string) {
  return REHBER.find((y) => y.adres === adres);
}
