import { SSS } from "@/site/icerik";
import { REHBER } from "@/site/rehber";
import RehberListesi from "./RehberListesi";
import Sss from "./Sss";

/** Ana sayfadaki üç yazı: en çok sorulan üç karar */
const YAZILAR = [
  "web-sitesi-fiyatlari-neye-gore-degisir",
  "e-ticaret-sitesi-kurmak-icin-gerekenler",
  "web-sitesi-yaptirirken-dikkat-edilecekler",
];

/** Ana sayfa: solda sorular, sağda rehber yazıları */
export default function SorularBolumu() {
  return (
    <section
      aria-label="Sorular ve rehber"
      className="bolum kap grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-20 lg:grid-cols-2"
    >
      <div>
        <h2 className="baslik-2">Web sitesi yaptırmadan önce sorulanlar</h2>
        <div className="mt-8 md:mt-12">
          <Sss sorular={SSS} />
        </div>
      </div>
      <RehberListesi
        baslik="Yaptırmadan önce okuyun"
        yazilar={YAZILAR.map((adres) => REHBER.find((y) => y.adres === adres)!)}
      />
    </section>
  );
}
