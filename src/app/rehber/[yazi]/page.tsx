import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CaretDown } from "@phosphor-icons/react/dist/ssr";
import Arac from "@/bilesenler/Araclar";
import Cagri from "@/bilesenler/Cagri";
import EnDusukFiyat from "@/bilesenler/EnDusukFiyat";
import IlgiliIs from "@/bilesenler/IlgiliIs";
import RehberKarti from "@/bilesenler/RehberKarti";
import RehberMetni from "@/bilesenler/RehberMetni";
import Satir from "@/bilesenler/Satir";
import SayfaBasi from "@/bilesenler/SayfaBasi";
import Sss from "@/bilesenler/Sss";
import { dugmeSinifi } from "@/bilesenler/dugme";
import { duzMetin, hizmetBul } from "@/site/icerik";
import { REHBER, rehberBul } from "@/site/rehber";
import { ISLETME, jsonLd, sayfaMetasi, sayfaVerisi, tamAdres } from "@/site/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return REHBER.map((y) => ({ yazi: y.adres }));
}

export async function generateMetadata({ params }: PageProps<"/rehber/[yazi]">): Promise<Metadata> {
  const { yazi } = await params;
  const y = rehberBul(yazi);
  if (!y) return {};
  const meta = sayfaMetasi({ baslik: y.seoBasligi, aciklama: y.aciklama, yol: `/rehber/${y.adres}` });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: y.tarih, modifiedTime: y.guncelleme ?? y.tarih },
  };
}

const tarihBicimi = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" });

export default async function RehberYazisiSayfasi({ params }: PageProps<"/rehber/[yazi]">) {
  const { yazi } = await params;
  const y = rehberBul(yazi);
  if (!y) notFound();
  const hizmet = hizmetBul(y.ilgiliHizmet)!;
  const yol = `/rehber/${y.adres}`;
  const tarih = y.guncelleme ?? y.tarih;
  // Önce hizmetin önerdikleri, sonra aynı hizmetin öbür yazıları, en son her işe uyan iki yazı
  const oneriler = [
    ...hizmet.okumalar,
    ...REHBER.filter((d) => d.ilgiliHizmet === y.ilgiliHizmet).map((d) => d.adres),
    "web-sitesi-yaptirirken-dikkat-edilecekler",
    "web-sitesi-fiyatlari-neye-gore-degisir",
  ];
  const digerleri = [...new Set(oneriler)]
    .filter((adres) => adres !== y.adres)
    .slice(0, 3)
    .map((adres) => rehberBul(adres)!);

  const yapilandirilmisVeri = {
    "@context": "https://schema.org",
    "@graph": [
      sayfaVerisi({ yol, baslik: y.seoBasligi, aciklama: y.aciklama }),
      {
        "@type": "Article",
        "@id": `${tamAdres(yol)}#yazi`,
        headline: y.baslik,
        description: y.aciklama,
        datePublished: y.tarih,
        dateModified: tarih,
        // Rehberin parçası (yazılar rehber sayfasından ve birbirinden bağlantı alır)
        isPartOf: { "@id": `${tamAdres("/rehber")}#sayfa` },
        inLanguage: "tr-TR",
        author: ISLETME,
        publisher: ISLETME,
        mainEntityOfPage: { "@id": `${tamAdres(yol)}#sayfa` },
        image: tamAdres("/opengraph-image.png"),
        about: { "@type": "Service", name: hizmet.ad, url: tamAdres(`/hizmetler/${hizmet.adres}`) },
        ...(y.kaynaklar
          ? { citation: y.kaynaklar.liste.map((k) => ({ "@type": "WebPage", name: k.ad, url: k.adres })) }
          : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: y.sss.map((s) => ({
          "@type": "Question",
          name: s.soru,
          acceptedAnswer: { "@type": "Answer", text: duzMetin(s.cevap) },
        })),
      },
    ],
  };

  const icindekiler = (
    <ol>
      {y.bolumler.map((b, i) => (
        <li key={b.baslik}>
          <a href={`#bolum-${i + 1}`}>{b.baslik}</a>
        </li>
      ))}
      <li>
        <a href="#sorular">Sorular</a>
      </li>
    </ol>
  );

  return (
    <main id="icerik" key={y.adres}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yapilandirilmisVeri) }} />
      <SayfaBasi
        iz={[{ ad: "Rehber", adres: "/rehber" }, { ad: y.baslik }]}
        baslik={y.baslik}
        uzunBaslik
        metin={
          <>
            {y.ozet}
            <span className="mt-4 block text-[0.9375rem]">
              {y.guncelleme ? "Güncelleme" : "Yayın"}:{" "}
              <time dateTime={tarih}>{tarihBicimi.format(new Date(tarih))}</time>, {y.okumaDakika} dakikada okunur
            </span>
          </>
        }
      />

      <div className="kap bolum yazi">
        <nav aria-label="Bu yazıda" className="icindekiler yazi-yan max-xl:hidden">
          <p className="pb-3 font-semibold">Bu yazıda</p>
          {icindekiler}
        </nav>
        <article className="yazi-govde">
          <details className="icindekiler icindekiler-kutu xl:hidden">
            <summary>
              Bu yazıda
              <CaretDown size={18} weight="bold" aria-hidden="true" />
            </summary>
            {icindekiler}
          </details>
          {y.arac && <Arac kod={y.arac} />}
          <p className="kisa-cevap">
            <b>Kısa cevap:</b> <Satir metin={y.kisaCevap} />
          </p>
          <RehberMetni bolumler={y.bolumler} />
          <section id="sorular" aria-labelledby="sorular-baslik">
            <h2 id="sorular-baslik" className="baslik">
              Bu yazıyla ilgili sorular
            </h2>
            <Sss sorular={y.sss} />
          </section>
          {y.kaynaklar && (
            <section id="kaynaklar" aria-labelledby="kaynaklar-baslik" className="kaynaklar">
              <h2 id="kaynaklar-baslik" className="baslik-4">
                Kaynaklar
              </h2>
              <p>
                Son kontrol: {tarihBicimi.format(new Date(y.kaynaklar.kontrol))}. Yazı bilgi vermek içindir, hukuki
                danışmanlık değildir.
              </p>
              <ul>
                {y.kaynaklar.liste.map((k) => (
                  <li key={k.adres}>
                    <a href={k.adres} target="_blank" rel="noopener">
                      {k.ad}
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" className="ml-1 inline" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
        <aside aria-label="İlgili hizmet" className="yazi-yan">
          <div data-zemin="mavi" className="p-6 pb-7">
            <p className="font-semibold text-soluk">İlgili hizmet</p>
            <p className="baslik-3 mt-2">{hizmet.ad}</p>
            <p className="mt-3 text-soluk">{hizmet.baslik}</p>
            <EnDusukFiyat adres={hizmet.adres} className="mt-6 block text-(length:--text-bas-3)" />
            <div className="mt-6 grid gap-3">
              <Link href={`/hizmetler/${hizmet.adres}`} className={dugmeSinifi.dolu}>
                Hizmetin ayrıntıları
              </Link>
              <Link href="/iletisim" className={dugmeSinifi.cerceve}>
                Teklif al
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {y.ilgiliIs && <IlgiliIs kod={y.ilgiliIs} />}

      <section aria-labelledby="diger-yazilar" className={y.ilgiliIs ? "pt-[clamp(4.5rem,8.5vw,9.5rem)]" : ""}>
        <h2 id="diger-yazilar" className="kap baslik-2 pb-8 md:pb-12">
          Sıradaki yazılar
        </h2>
        <ul className="rk-sira grid lg:grid-cols-3">
          {digerleri.map((d, i) => (
            <li key={d.adres}>
              <RehberKarti yazi={d} buyuk zemin={(["mavi", undefined, "koyu"] as const)[i]} />
            </li>
          ))}
        </ul>
      </section>
      <Cagri />
    </main>
  );
}
