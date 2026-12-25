import AnaSahne from "@/bilesenler/AnaSahne";
import Cagri from "@/bilesenler/Cagri";
import HizmetTahtasi from "@/bilesenler/HizmetTahtasi";
import IslerDuvari from "@/bilesenler/IslerDuvari";
import SorularBolumu from "@/bilesenler/SorularBolumu";
import SurecSahnesi from "@/bilesenler/SurecSahnesi";
import type { Metadata } from "next";
import { SITE } from "@/site/ayarlar";
import { REFERANSLAR } from "@/site/icerik";
import { jsonLd, sayfaMetasi, sayfaVerisi } from "@/site/seo";

export const metadata: Metadata = sayfaMetasi({
  baslik: SITE.baslik,
  aciklama: SITE.aciklama,
  yol: "/",
  tamBaslik: true,
});

export default function AnaSayfa() {
  const yapilandirilmisVeri = {
    "@context": "https://schema.org",
    "@graph": [
      sayfaVerisi({ yol: "/", baslik: SITE.baslik, aciklama: SITE.aciklama }),
      {
        "@type": "ItemList",
        "@id": `${SITE.adres}/#isler`,
        name: "Yayındaki işler",
        itemListElement: REFERANSLAR.map((r, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: r.adres,
          name: r.ad,
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yapilandirilmisVeri) }} />
      <main id="icerik">
        <AnaSahne />
        <IslerDuvari />
        <HizmetTahtasi />
        <SurecSahnesi />
        <SorularBolumu />
        <Cagri />
      </main>
    </>
  );
}
