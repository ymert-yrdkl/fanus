import { EKRANLAR, MENU_EKRANLARI, type EkranKodu } from "@/site/isler/ekranlar";
import Gorsel from "./Gorsel";
import { UcEkran } from "./IsKutusu";

// Boylar scripts/yakin-cekim.mjs ile aynı
const BOYLAR = [640, 960, 1440, 2000];
const TELEFON_BOYLARI = [390, 780];

/** Yayındaki bir işin sitesinden yakın çekim: bilgisayarda 5:4, telefonda sitenin telefondaki hâli. */
export default function YakinEkran({ kod, boyut }: { kod: EkranKodu | "menu" | "tasarim-araci"; boyut: string }) {
  if (kod === "menu") return <UcEkran bicim="menu" ekranlar={MENU_EKRANLARI} />;
  if (kod === "tasarim-araci")
    return (
      <Gorsel
        yol="/isler/tasarim-araci-masaustu"
        boylar={[720, 1440]}
        boyut={boyut}
        telefon={{ yol: "/isler/tasarim-araci-telefon", boylar: TELEFON_BOYLARI, boyut: "100vw" }}
        alt="Kartvizit tasarım aracı: hazır şablonlar, ad, unvan ve telefon alanları, kartın kesim payıyla önizlemesi"
        width={1440}
        height={1160}
        loading="lazy"
        className="yakin-ekran"
      />
    );
  const ekran = EKRANLAR[kod];
  return (
    <Gorsel
      yol={`/isler/yakin/${kod}`}
      boylar={BOYLAR}
      boyut={boyut}
      telefon={{ yol: `/isler/yakin/${kod}-tel`, boylar: TELEFON_BOYLARI, boyut: "100vw" }}
      alt={ekran.alt}
      width={2000}
      height={1600}
      loading="lazy"
      className="yakin-ekran"
    />
  );
}
