import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Cagri from "@/bilesenler/Cagri";
import Gorsel from "@/bilesenler/Gorsel";
import IsKutusu from "@/bilesenler/IsKutusu";
import RehberKarti from "@/bilesenler/RehberKarti";
import Satir from "@/bilesenler/Satir";
import PaketFiyati from "@/bilesenler/PaketFiyati";
import SayfaBasi from "@/bilesenler/SayfaBasi";
import Tablo from "@/bilesenler/Tablo";
import YakinEkran from "@/bilesenler/YakinEkran";
import { dugmeSinifi } from "@/bilesenler/dugme";
import { paketBul, REFERANSLAR } from "@/site/icerik";
import { IS_SAYFALARI, isSayfasiBul } from "@/site/isler";
import { rehberBul } from "@/site/rehber";
import { ISLETME, jsonLd, sayfaMetasi, sayfaVerisi, tamAdres } from "@/site/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return IS_SAYFALARI.map((s) => ({ is: s.adres }));
}

export async function generateMetadata({ params }: PageProps<"/isler/[is]">): Promise<Metadata> {
  const s = isSayfasiBul((await params).is);
  if (!s) return {};
  return sayfaMetasi({ baslik: s.seoBasligi, aciklama: s.aciklama, yol: `/isler/${s.adres}` });
}

/** Dar sütunda alan adı uzantısından bölünür: "ayyildizrobotics" / ".com" */
function AlanAdi({ adres }: { adres: string }) {
  const nokta = adres.indexOf(".", adres.startsWith("menu.") ? 5 : 0);
  return (
    <>
      {adres.slice(0, nokta)}
      <wbr />
      {adres.slice(nokta)}
    </>
  );
}

const referans = (kod: string) => REFERANSLAR.find((r) => r.kod === kod)!;

export default async function IsinSayfasi({ params }: PageProps<"/isler/[is]">) {
  const s = isSayfasiBul((await params).is);
  if (!s) notFound();
  const is = referans(s.kod);
  const yol = `/isler/${s.adres}`;
  const paket = paketBul(s.benzer.paket);
  const digerleri = IS_SAYFALARI.filter((d) => d.adres !== s.adres).map((d) => referans(d.kod));
  const yazilar = s.rehber.flatMap((adres) => rehberBul(adres) ?? []);

  const yapilandirilmisVeri = {
    "@context": "https://schema.org",
    "@graph": [
      sayfaVerisi({ yol, baslik: s.seoBasligi, aciklama: s.aciklama }),
      {
        "@type": "Article",
        "@id": `${tamAdres(yol)}#yazi`,
        headline: `${is.ad}: ${s.ustBaslik.toLocaleLowerCase("tr").replace("qr", "QR")}`,
        description: s.aciklama,
        datePublished: s.tarih,
        dateModified: s.guncelleme ?? s.tarih,
        isPartOf: { "@id": `${tamAdres("/isler")}#sayfa` },
        inLanguage: "tr-TR",
        author: ISLETME,
        publisher: ISLETME,
        mainEntityOfPage: { "@id": `${tamAdres(yol)}#sayfa` },
        image: tamAdres(`${is.masaustu}-1440.webp`),
        about: { "@type": "WebSite", name: is.ad, url: is.adres },
      },
    ],
  };

  return (
    <main id="icerik" key={s.adres}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yapilandirilmisVeri) }} />
      <SayfaBasi
        iz={[{ ad: "İşler", adres: "/isler" }, { ad: is.ad }]}
        ustBaslik={s.ustBaslik}
        baslik={is.ad}
        metin={s.metin}
      >
        <ul className="sb-serit sb-serit-is">
          {s.olgular.map((o) => (
            <li key={o.ad}>
              <div className="sb-hucre sb-olgu">
                <b className="rakam">{o.deger}</b>
                <span>{o.ad}</span>
              </div>
            </li>
          ))}
          {s.baglantilar.map((b) => (
            <li key={b.adres}>
              <a href={b.adres} target="_blank" rel="noopener" className="sb-hucre">
                <b className="rakam flex items-center gap-2">
                  {b.ad}
                  <ArrowUpRight size="0.75em" weight="bold" aria-hidden="true" />
                </b>
                <span className="sb-site">
                  <AlanAdi adres={b.gosterim} />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="vk-ekran">
          <div className="vk-cerceve">
            <div className="is-kay" style={{ "--kay": 34 } as CSSProperties}>
              <Gorsel
                yol={is.masaustu!}
                boylar={[720, 1440, 2160]}
                boyut="(min-width: 48rem) 94vw, 74vw"
                telefon={{ yol: is.telefon!.yol, boylar: [390, 780], boyut: "74vw" }}
                alt={`${is.ad} sitesinin kendi ekranı`}
                width={1440}
                height={3744}
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </SayfaBasi>

      {s.bolumler.map((b, i) => (
        <section key={b.baslik} data-zemin={b.zemin} aria-labelledby={`bolum-${i + 1}`} className="vk">
          <div className="vk-yazi">
            <h2 id={`bolum-${i + 1}`} className="baslik-2">
              {b.baslik}
            </h2>
            {b.paragraflar.map((p) => (
              <p key={p}>
                <Satir metin={p} />
              </p>
            ))}
            {b.maddeler && (
              <ul className="liste">
                {b.maddeler.map((m) => (
                  <li key={m}>
                    <Satir metin={m} />
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className={`vk-gorsel ${b.ekran === "menu" ? "vk-uc" : ""}`}>
            <YakinEkran kod={b.ekran} boyut="(min-width: 64rem) 59vw, 100vw" />
          </div>
        </section>
      ))}

      <section data-zemin="mavi" aria-labelledby="benzer-baslik" className="bolum kap">
        <div className="vk-benzer">
          <div>
            <h2 id="benzer-baslik" className="baslik-1">
              {s.benzer.baslik}
            </h2>
            <p className="on-yazi mt-6 max-w-[30em]">
              <Satir metin={s.benzer.metin} />
            </p>
          </div>
          <div>
            <p className="font-semibold text-soluk">{paket.ad}</p>
            <p className="vk-fiyat">
              <PaketFiyati {...paket} />
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={`/iletisim?paket=${paket.kod}`} className={dugmeSinifi.dolu}>
                Teklif al
              </Link>
              <Link href={`/hizmetler/${s.benzer.hizmet}`} className="bag inline-flex min-h-11 items-center">
                Pakette neler var
              </Link>
            </div>
          </div>
          <div className="vk-tablo">
            <Tablo
              etiket={`${is.ad} sitesindeki parçalar ve karşılığı`}
              basliklar={["Bu sitede olan", "Sizin sitenizde"]}
              satirlar={s.benzer.satirlar}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="diger-isler">
        <h2 id="diger-isler" className="kap baslik-1 pt-[clamp(4.5rem,8.5vw,9.5rem)] pb-10 md:pb-16">
          Diğer işler
        </h2>
        <div className="duvar duvar-iki kaydirma-gizli">
          <IsKutusu is={digerleri[0]!} bicim="genis" className="is-ilk lg:col-span-8" />
          <IsKutusu is={digerleri[1]!} bicim="dar" className="is-son lg:col-span-4" />
        </div>
        {yazilar.length > 0 && (
          <ul aria-label="İlgili rehber yazıları" className="rk-sira grid md:grid-cols-2">
            {yazilar.map((y, i) => (
              <li key={y.adres}>
                <RehberKarti yazi={y} buyuk zemin={i === 0 ? "mavi" : undefined} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <Cagri />
    </main>
  );
}
