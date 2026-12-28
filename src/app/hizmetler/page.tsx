import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Cagri from "@/bilesenler/Cagri";
import EnDusukFiyat from "@/bilesenler/EnDusukFiyat";
import Gorsel from "@/bilesenler/Gorsel";
import Satir from "@/bilesenler/Satir";
import SayfaBasi from "@/bilesenler/SayfaBasi";
import { dugmeSinifi } from "@/bilesenler/dugme";
import { HIZMETLER, hizmetYolu, SUREC } from "@/site/icerik";
import { SAHNELER } from "@/site/sahneler";
import { jsonLd, sayfaMetasi, sayfaVerisi, tamAdres } from "@/site/seo";

const SEO = {
  baslik: "Web Tasarım ve Yazılım Hizmetleri",
  aciklama:
    "Kurumsal web sitesi, e-ticaret, QR menü, mobil uygulama, özel yazılım ve otomasyon: her hizmetin canlı örneği, özellikleri ve fiyatı bir arada.",
  yol: "/hizmetler",
};

export const metadata: Metadata = sayfaMetasi(SEO);

const yapilandirilmisVeri = {
  "@context": "https://schema.org",
  "@graph": [
    sayfaVerisi({ ...SEO, tur: "CollectionPage" }),
    {
      "@type": "ItemList",
      name: "Hizmetler",
      itemListElement: HIZMETLER.map((h, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: tamAdres(hizmetYolu(h.adres)),
        name: h.ad,
      })),
    },
  ],
};

// Kare görsel kutuyu doldurur: çizildiği boy kutunun uzun kenarıdır, çift satırlarda bir de 1,33 kat büyür
// (sayfalar.css › .hs-gorsel). Yalnız en yazılırsa tarayıcı küçük dosyayı seçer ve içerideki iş yumuşak görünür.
const TEK_SATIR = "(min-width: 64rem) max(50vw, 100vh), (min-width: 48rem) 76vw, 100vw";
const BOYUTLAR = [TEK_SATIR, `(min-width: 80rem) max(67vw, 133vh), ${TEK_SATIR}`];

export default function HizmetlerSayfasi() {
  return (
    <main id="icerik">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yapilandirilmisVeri) }} />
      <SayfaBasi
        iz={[{ ad: "Hizmetler" }]}
        ustBaslik="Web tasarım ve yazılım hizmetleri"
        baslik="Beş hizmet, beş canlı örnek."
        metin="Her hizmetin yanındaki fanusta bugün yayında olan bir örnek duruyor. Tabelasına dokunun, kendiniz deneyin."
      >
        <ul className="sb-serit">
          {HIZMETLER.map((h) => (
            <li key={h.kod}>
              <a href={`#${h.adres}`} className="sb-hucre">
                <b className="baslik-4">{h.kisaAd}</b>
                <EnDusukFiyat adres={h.adres} />
              </a>
            </li>
          ))}
        </ul>
      </SayfaBasi>

      <div>
        {HIZMETLER.map((h, i) => {
          const sahne = SAHNELER[h.kod];
          return (
            <section key={h.kod} id={h.adres} aria-labelledby={`h-${h.kod}`} className="hs">
              <figure className="hs-gorsel" data-zemin="koyu">
                <Gorsel
                  yol={`/sahne/${h.kod}-kare`}
                  boylar={[750, 1120]}
                  boyut={BOYUTLAR[i % 2]}
                  alt={sahne.alt}
                  width={1120}
                  height={1120}
                  loading={i === 0 ? "eager" : "lazy"}
                />
                <a href={sahne.adres} target="_blank" rel="noopener" className="sahne-tabela">
                  {sahne.is}
                  <ArrowUpRight size="1em" weight="bold" aria-hidden="true" />
                </a>
              </figure>
              <div className="hs-yazi">
                <h2 id={`h-${h.kod}`} className="baslik-1">
                  {h.ad}
                </h2>
                <p className="on-yazi mt-6 max-w-[34em]">
                  <Satir metin={h.metin} />
                </p>
                <ul className="liste mt-8 mb-10">
                  {h.maddeler.map((m) => (
                    <li key={m}>
                      <Satir metin={m} />
                    </li>
                  ))}
                </ul>
                <div className="hs-eylem">
                  <p>
                    <EnDusukFiyat adres={h.adres} className="hs-fiyat" />
                    <span className="mt-2 block text-soluk">{h.fiyatNotu}</span>
                  </p>
                  <Link href={hizmetYolu(h.adres)} className={dugmeSinifi.dolu}>
                    {h.adres === "qr-menu" ? "QR menüyü deneyin" : `${h.kisaAd} ayrıntıları`}
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section data-zemin="mavi" aria-labelledby="surec-baslik" className="pt-[clamp(4.5rem,8.5vw,9.5rem)]">
        <div className="kap bas">
          <h2 id="surec-baslik" className="baslik-1 max-w-[9em]">
            Hangisi olursa olsun, dört adım.
          </h2>
          <p className="on-yazi">Her adımın sonunda elinizde görebileceğiniz bir şey olur.</p>
        </div>
        <ol className="izgara izgara-4 mt-10 md:mt-16">
          {SUREC.map((a) => (
            <li key={a.fiil} className="flex flex-col">
              <h3 className="baslik-3">{a.fiil}</h3>
              <p className="mt-4 mb-8 text-soluk">{a.metin}</p>
              <p className="mt-auto font-semibold">{a.elinizde}</p>
            </li>
          ))}
        </ol>
      </section>
      <Cagri />
    </main>
  );
}
