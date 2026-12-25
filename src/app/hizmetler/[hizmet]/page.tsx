import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cagri from "@/bilesenler/Cagri";
import HizmetIsleri from "@/bilesenler/HizmetIsleri";
import HizmetSahnesi from "@/bilesenler/HizmetSahnesi";
import PaketSatiri from "@/bilesenler/PaketSatiri";
import RehberListesi from "@/bilesenler/RehberListesi";
import Sss from "@/bilesenler/Sss";
import { SITE } from "@/site/ayarlar";
import { HIZMETLER, hizmetBul, paketBul } from "@/site/icerik";
import { REHBER } from "@/site/rehber";
import { HIZMET_BOLGESI, ISLETME, jsonLd, sayfaMetasi, sayfaVerisi } from "@/site/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return HIZMETLER.map((h) => ({ hizmet: h.adres }));
}

export async function generateMetadata({ params }: PageProps<"/hizmetler/[hizmet]">): Promise<Metadata> {
  const { hizmet } = await params;
  const h = hizmetBul(hizmet);
  if (!h) return {};
  return sayfaMetasi({ baslik: h.seoBasligi, aciklama: h.seoAciklamasi, yol: `/hizmetler/${h.adres}` });
}

export default async function HizmetSayfasi({ params }: PageProps<"/hizmetler/[hizmet]">) {
  const { hizmet } = await params;
  const h = hizmetBul(hizmet);
  if (!h) notFound();
  const paketler = h.paketler.map(paketBul);
  // Önce bu hizmetin yazıları, yer kalırsa fiyat ve karar yazıları
  const yazilar = [
    ...REHBER.filter((y) => y.ilgiliHizmet === h.adres),
    ...REHBER.filter((y) => y.ilgiliHizmet !== h.adres),
  ].slice(0, 3);

  const yapilandirilmisVeri = {
    "@context": "https://schema.org",
    "@graph": [
      sayfaVerisi({ yol: `/hizmetler/${h.adres}`, baslik: h.seoBasligi, aciklama: h.seoAciklamasi }),
      {
        "@type": "Service",
        "@id": `${SITE.adres}/hizmetler/${h.adres}#hizmet`,
        name: h.ad,
        serviceType: h.seoBasligi,
        description: h.seoAciklamasi,
        url: `${SITE.adres}/hizmetler/${h.adres}`,
        areaServed: HIZMET_BOLGESI,
        provider: ISLETME,
        offers: paketler
          .filter((p) => p.fiyat !== null)
          .map((p) => ({
            "@type": "Offer",
            name: p.ad,
            price: p.fiyat,
            priceCurrency: "TRY",
            priceSpecification: {
              "@type": "PriceSpecification",
              price: p.fiyat,
              priceCurrency: "TRY",
              valueAddedTaxIncluded: false,
            },
          })),
      },
      {
        "@type": "FAQPage",
        mainEntity: h.sss.map((s) => ({
          "@type": "Question",
          name: s.soru,
          acceptedAnswer: { "@type": "Answer", text: s.cevap },
        })),
      },
    ],
  };

  return (
    <main id="icerik" key={h.adres}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yapilandirilmisVeri) }} />
      <HizmetSahnesi hizmet={h} />

      {/* Kısa tanım: aranan soruya ilk paragrafta cevap (Google ve yapay zekâ aramaları bu bloğu alıntılar) */}
      <section aria-labelledby="nedir" className="kap bolum grid gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]">
        <h2 id="nedir" className="baslik-2 max-w-[12em]">
          {h.nedir.baslik}
        </h2>
        <div className="grid max-w-[46rem] gap-5 text-(length:--text-on) leading-normal">
          {h.nedir.paragraflar.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="text-soluk">
            <b className="text-yazi">Kimler için:</b> {h.kimlerIcin.join(", ")}.
          </p>
        </div>
      </section>

      <section id="kapsam" aria-labelledby="kapsam-baslik" className="scroll-mt-(--ust-yukseklik)">
        <h2 id="kapsam-baslik" className="kap baslik-2 pb-8 md:pb-12">
          Neler yapılır?
        </h2>
        <ul className={`izgara ${h.ozellikler.length === 4 ? "izgara-4" : "izgara-3"}`}>
          {h.ozellikler.map((g) => (
            <li key={g.baslik}>
              <h3 className="baslik-3">{g.baslik}</h3>
              <ul className="liste mt-6">
                {g.maddeler.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="fiyat"
        data-zemin="mavi"
        aria-labelledby="fiyat-baslik"
        className="scroll-mt-(--ust-yukseklik) pt-[clamp(4.5rem,8.5vw,9.5rem)]"
      >
        <div className="kap bas pb-10 md:pb-16">
          <h2 id="fiyat-baslik" className="baslik-1 max-w-[9em]">
            {paketler.length > 1
              ? "İki paket, iki fiyat."
              : paketler[0]!.fiyat === null
                ? "Fiyat, işinize göre."
                : "Tek paket, tek fiyat."}
          </h2>
          <div>
            <p className="on-yazi">Teklifte olmayan bir kalem sonradan faturaya eklenmez.</p>
            <Link href="/fiyatlar" className="bag mt-3 inline-flex min-h-11 items-center">
              Bütün paketler
            </Link>
          </div>
        </div>
        {paketler.map((p) => (
          <PaketSatiri key={p.kod} paket={p} />
        ))}
      </section>

      <HizmetIsleri hizmet={h} />

      <section
        id="sorular"
        aria-label="Sorular"
        className="bolum kap grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-20 lg:grid-cols-2"
      >
        <div>
          <h2 className="baslik-2">{h.ad} hakkında sorular</h2>
          <div className="mt-8 md:mt-12">
            <Sss sorular={h.sss} />
          </div>
        </div>
        <RehberListesi baslik="Yaptırmadan önce okuyun" yazilar={yazilar} />
      </section>

      <Cagri
        birinci={{
          ad: "Teklif al",
          adres: paketler.length === 1 ? `/iletisim?paket=${paketler[0]!.kod}` : "/iletisim",
        }}
        ikinci={{ ad: "İşlerimiz", adres: "/isler" }}
        hizmetler={HIZMETLER.filter((d) => d.kod !== h.kod)}
      />
    </main>
  );
}
