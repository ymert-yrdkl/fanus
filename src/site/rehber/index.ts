// Rehber yazıları: arama niyetine cevap veren, uydurma sayı içermeyen yazılar; her yazı kendi dosyasında, kaynakları
// dosyanın başında. Fiyat ve süreler src/site/icerik.ts ile aynı. Listedeki sıra, rehber sayfasındaki sıradır.
import eTicaretIcinGerekenler from "./e-ticaret-sitesi-kurmak-icin-gerekenler";
import eTicaretMaliyeti from "./e-ticaret-sitesi-maliyeti";
import mobilUygulama from "./mobil-uygulama-yaptirmak";
import ozelYazilim from "./ozel-yazilim-yaptirmak";
import qrMenuNedir from "./qr-menu-nedir-nasil-calisir";
import qrMenuZorunluMu from "./qr-menu-zorunlu-mu";
import tekSayfaMi from "./tek-sayfa-mi-kurumsal-site-mi";
import type { RehberYazisi } from "./turler";
import ureticiFirma from "./uretici-firma-web-sitesi";
import webSitesiFiyatlari from "./web-sitesi-fiyatlari-neye-gore-degisir";
import yaptirirkenDikkat from "./web-sitesi-yaptirirken-dikkat-edilecekler";
import siteYenileme from "./web-sitesi-yenileme";

export type { RehberBolumu, RehberTablosu, RehberYazisi } from "./turler";

export const REHBER: RehberYazisi[] = [
  qrMenuZorunluMu,
  eTicaretIcinGerekenler,
  webSitesiFiyatlari,
  qrMenuNedir,
  ureticiFirma,
  yaptirirkenDikkat,
  eTicaretMaliyeti,
  tekSayfaMi,
  siteYenileme,
  mobilUygulama,
  ozelYazilim,
];

export function rehberBul(adres: string) {
  return REHBER.find((y) => y.adres === adres);
}
