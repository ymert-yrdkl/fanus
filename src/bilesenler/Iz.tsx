import Link from "next/link";
import { SITE } from "@/site/ayarlar";
import { jsonLd } from "@/site/seo";

export type IzParcasi = { ad: string; adres?: string };

/**
 * Konum yolu. Ekranda yalnız üst sayfalar yazar (bulunulan sayfayı başlık söyler); Google'a giden yol eksiksizdir:
 * Ana sayfa > Hizmetler > E-ticaret sitesi.
 */
export default function Iz({ iz }: { iz: IzParcasi[] }) {
  const yol = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ ad: "Ana sayfa", adres: "/" }, ...iz].map((i, sira) => ({
      "@type": "ListItem",
      position: sira + 1,
      name: i.ad,
      ...(i.adres ? { item: `${SITE.adres}${i.adres === "/" ? "" : i.adres}` } : {}),
    })),
  };
  return (
    <nav aria-label="Konum" className="iz">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yol) }} />
      <ol>
        <li>
          <Link href="/">Ana sayfa</Link>
        </li>
        {iz
          .filter((i) => i.adres)
          .map((i) => (
            <li key={i.ad}>
              <Link href={i.adres!}>{i.ad}</Link>
            </li>
          ))}
      </ol>
    </nav>
  );
}
