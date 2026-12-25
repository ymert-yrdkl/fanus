// Yayındaki işlerin sayfaları (/isler/<adres>). Yalnız sitede bugün görülen yazılır; hangi parçayı kimin yaptığı, süre,
// ziyaret ya da satış sonucu yazılmaz. Sıra, sayfa sonundaki "öbür işler" sırasıdır.
import ayyildizRobotics from "./ayyildiz-robotics";
import dijitalBaskiMerkezim from "./dijital-baski-merkezim";
import emrePide from "./emre-pide";
import type { EkranKodu } from "./ekranlar";
import type { IsSayfasi } from "./turler";

export type { EkranKodu } from "./ekranlar";
export type { IsBolumu, IsSayfasi } from "./turler";

export const IS_SAYFALARI: IsSayfasi[] = [dijitalBaskiMerkezim, ayyildizRobotics, emrePide];

export function isSayfasiBul(adres: string) {
  return IS_SAYFALARI.find((s) => s.adres === adres);
}

/** İşin site içindeki adresi: kendi sayfası varsa orası, yoksa işler sayfasındaki yeri. */
export function isYolu(kod: string) {
  const sayfa = IS_SAYFALARI.find((s) => s.kod === kod);
  return sayfa ? `/isler/${sayfa.adres}` : `/isler#${kod}`;
}

/** Yakın çekimin hangi işin sayfasında geçtiği (rehber yazısındaki ekranın altyazısı için). */
export function ekraninIsi(kod: EkranKodu) {
  return IS_SAYFALARI.find((s) => s.bolumler.some((b) => b.ekran === kod));
}
