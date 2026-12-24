import type { Metadata } from "next";
import CagriBandi from "@/bilesenler/CagriBandi";
import Isler from "@/bilesenler/Isler";
import SayfaBasi from "@/bilesenler/SayfaBasi";
import { REFERANSLAR } from "@/site/icerik";
import { jsonLd, sayfaMetasi, sayfaVerisi } from "@/site/seo";

const adlar = REFERANSLAR.map((r) => r.ad);
const SEO = {
  baslik: "Web Sitesi Örnekleri ve Referanslar",
  aciklama: `Yayındaki işlerimiz: ${adlar.slice(0, -1).join(", ")} ve ${adlar.at(-1)}. Görüntüler sitelerin ve mağazanın kendisinden.`,
  yol: "/isler",
};

export const metadata: Metadata = sayfaMetasi(SEO);

/** Her iş bir yaratıcı çalışma: adı, türü, adresi; yapan fanussoft. */
const yapilandirilmisVeri = {
  "@context": "https://schema.org",
  "@graph": [
    sayfaVerisi({ ...SEO, tur: "CollectionPage" }),
    {
      "@type": "ItemList",
      name: "Yayındaki işler",
      itemListElement: REFERANSLAR.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": r.uygulama ? "MobileApplication" : "WebSite",
          name: r.ad,
          url: r.adres,
          description: r.ozet,
          genre: r.tur,
          // Uygulama App Store'da ücretsiz iner (Premium abonelik uygulama içinde): fiyat 0 "ücretsiz" demektir
          ...(r.uygulama
            ? {
                operatingSystem: "iOS",
                applicationCategory: "LifestyleApplication",
                offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
              }
            : {}),
        },
      })),
    },
  ],
};

export default function IslerSayfasi() {
  return (
    <main id="icerik" data-zemin="acik">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yapilandirilmisVeri) }} />
      <SayfaBasi
        iz={[{ ad: "İşler" }]}
        ustBaslik="Web sitesi örnekleri ve referanslar"
        baslik="Yayında olan işler."
        metin="Hepsi bugün çalışıyor. Ekran görüntüleri sitelerin ve mağazanın kendisinden; kaydırdıkça gezin, tıklayıp açın."
      />
      <Isler baslik={null} />
      <CagriBandi baslik="Sıradaki iş sizinki olsun." />
    </main>
  );
}
