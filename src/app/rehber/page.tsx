import type { Metadata } from "next";
import Cagri from "@/bilesenler/Cagri";
import RehberKarti from "@/bilesenler/RehberKarti";
import SayfaBasi from "@/bilesenler/SayfaBasi";
import { REHBER } from "@/site/rehber";
import { jsonLd, sayfaMetasi, sayfaVerisi, tamAdres } from "@/site/seo";

const SEO = {
  baslik: "Web Sitesi, E-ticaret ve Yazılım Rehberi",
  aciklama:
    "E-ticaret sitesi kurmak, web sitesi fiyatları, QR menü, mobil uygulama ve özel yazılım üzerine sade yazılar: yaptırmadan önce bilinmesi gerekenler.",
  yol: "/rehber",
};

export const metadata: Metadata = sayfaMetasi(SEO);

const yapilandirilmisVeri = {
  "@context": "https://schema.org",
  "@graph": [
    sayfaVerisi({ ...SEO, tur: "CollectionPage" }),
    {
      "@type": "ItemList",
      name: "Rehber yazıları",
      itemListElement: REHBER.map((y, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: tamAdres(`/rehber/${y.adres}`),
        name: y.baslik,
      })),
    },
  ],
};

/** Mozaikte yan yana gelen karoların zemini hep farklı */
const ZEMINLER = [undefined, "koyu", "mavi", undefined, "koyu", "mavi"] as const;

export default function RehberSayfasi() {
  return (
    <main id="icerik">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yapilandirilmisVeri) }} />
      <SayfaBasi
        iz={[{ ad: "Rehber" }]}
        ustBaslik="Web sitesi, e-ticaret ve yazılım rehberi"
        baslik="Yaptırmadan önce bilinmesi gerekenler."
        metin="Her yazı vereceğiniz bir kararı kolaylaştırmak için. Yasal bilgiler resmi kaynaklardan, fiyatlar kendi listemizden."
      />
      <section aria-label="Yazılar">
        <ul className="mozaik">
          {REHBER.map((y, i) => (
            <li key={y.adres}>
              <RehberKarti yazi={y} baslikSeviyesi="h2" buyuk zemin={ZEMINLER[i % ZEMINLER.length]} />
            </li>
          ))}
        </ul>
      </section>
      <Cagri />
    </main>
  );
}
