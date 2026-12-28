import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Cagri from "@/bilesenler/Cagri";
import EkranGorseli from "@/bilesenler/EkranGorseli";
import { UcEkran } from "@/bilesenler/IsKutusu";
import Satir from "@/bilesenler/Satir";
import SayfaBasi from "@/bilesenler/SayfaBasi";
import { dugmeSinifi } from "@/bilesenler/dugme";
import { HIZMETLER, hizmetYolu, REFERANSLAR } from "@/site/icerik";
import { IS_SAYFALARI } from "@/site/isler";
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

/** Bilgi sütununun zemini, sırayla */
const ZEMINLER = ["mavi", "acik", "koyu", "acik", "mavi"] as const;
const sayi = new Intl.NumberFormat("tr-TR");

export default function IslerSayfasi() {
  return (
    <main id="icerik">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yapilandirilmisVeri) }} />
      <SayfaBasi
        iz={[{ ad: "İşler" }]}
        ustBaslik="Web sitesi örnekleri ve referanslar"
        baslik="Yayında olan işler."
        metin="Hepsi bugün çalışıyor. Ekranlar sitelerin ve mağazanın kendisinden; kaydırdıkça gezin, sonra açıp kullanın."
      >
        <ul className="sb-serit">
          {REFERANSLAR.map((r) => (
            <li key={r.kod}>
              <a href={`#${r.kod}`} className="sb-hucre">
                <b className="baslik-3">{r.ad}</b>
                <span>{r.tur}</span>
              </a>
            </li>
          ))}
        </ul>
      </SayfaBasi>

      {REFERANSLAR.map((r, i) => {
        const hizmet = HIZMETLER.find((h) => h.kod === r.hizmet)!;
        const sayfa = IS_SAYFALARI.find((s) => s.kod === r.kod);
        return (
          <article key={r.kod} id={r.kod} aria-labelledby={`is-${r.kod}`} data-zemin={ZEMINLER[i]} className="iss">
            <div className="iss-bilgi">
              <p className="font-semibold text-soluk">{r.tur}</p>
              <h2 id={`is-${r.kod}`} className="baslik-1 iss-baslik mt-2">
                {r.ad}
              </h2>
              <p className="on-yazi mt-6 max-w-[32em]">{r.ozet}</p>
              {r.sayi && (
                <p className="mt-8 flex items-baseline gap-3">
                  <span className="rakam text-(length:--text-bas-2)">
                    {sayi.format(r.sayi.deger)}
                    {r.sayi.sonEk}
                  </span>
                  <span className="font-semibold">{r.sayi.aciklama}</span>
                </p>
              )}
              <ul className="liste mt-8">
                {r.maddeler.map((m) => (
                  <li key={m}>
                    <Satir metin={m} />
                  </li>
                ))}
              </ul>
              <div className="iss-eylem flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={r.adres} target="_blank" rel="noopener" className={dugmeSinifi.dolu}>
                  {r.uygulama ? "App Store’da aç" : "Siteyi aç"}
                  <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                </a>
                {sayfa && (
                  <Link href={`/isler/${sayfa.adres}`} className={dugmeSinifi.cerceve}>
                    <span className="sr-only">{r.ad}: </span>
                    Nasıl çalışıyor?
                  </Link>
                )}
                <Link href={hizmetYolu(hizmet.adres)} className="bag inline-flex min-h-11 items-center">
                  {hizmet.ad} hizmeti
                </Link>
              </div>
            </div>
            <div className="iss-goruntu">
              {r.masaustu && (
                <div className="is-masaustu is-kay">
                  <EkranGorseli
                    bicim="masaustu"
                    yol={r.masaustu}
                    boyut="(min-width: 64rem) 58vw, (min-width: 48rem) 100vw, 1px"
                    alt={`${r.ad} sitesinin bilgisayardaki görünümü`}
                  />
                </div>
              )}
              {r.uygulama ? (
                <UcEkran ekranlar={r.uygulama} />
              ) : (
                <div className="is-dar-ekran">
                  <div className="is-kay" style={{ "--kay": 26 } as CSSProperties}>
                    <EkranGorseli bicim="telefon" yol={r.telefon!.yol} boyut="74vw" alt={r.telefon!.aciklama} />
                  </div>
                </div>
              )}
            </div>
          </article>
        );
      })}
      <Cagri sol={["Sıradaki", "iş"]} sag={["sizinki", "olsun."]} />
    </main>
  );
}
