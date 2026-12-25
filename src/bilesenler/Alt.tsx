import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/site/ayarlar";
import { HIZMETLER, REFERANSLAR } from "@/site/icerik";
import { Logo } from "./Logo";
import Telefon from "./Telefon";

const SAYFALAR = [
  { ad: "Ana sayfa", adres: "/" },
  { ad: "Hizmetler", adres: "/hizmetler" },
  { ad: "İşlerimiz", adres: "/isler" },
  { ad: "Fiyatlar", adres: "/fiyatlar" },
  { ad: "Rehber", adres: "/rehber" },
  { ad: "İletişim", adres: "/iletisim" },
];

const BAG = "inline-flex min-h-10 items-center gap-1.5 text-soluk transition-colors duration-200 hover:text-yazi";

/** Altbilgi: gece zemin. Bütün sayfalarda aynı, sunucuda hazırlanır. */
export default function Alt() {
  return (
    <footer data-zemin="koyu" className="kap relative border-t border-cizgi pt-16 pb-8 md:pt-20">
      <div className="grid gap-x-8 gap-y-12 max-md:grid-cols-2 md:grid-cols-6 lg:grid-cols-12">
        <div className="max-md:col-span-2 md:col-span-6 lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-[26em] text-soluk">
            Web tasarım, e-ticaret, QR menü, mobil uygulama, özel yazılım ve otomasyon. Türkiye’nin her yerine.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6">
            {SITE.telefonlar.map((t) => (
              <Telefon key={t} numara={t} className="bag inline-flex min-h-11 items-center" />
            ))}
            <a href={`mailto:${SITE.eposta}`} className="bag inline-flex min-h-11 items-center">
              {SITE.eposta}
            </a>
            {SITE.instagram && (
              <a
                href={`https://www.instagram.com/${SITE.instagram}/`}
                target="_blank"
                rel="noopener"
                className="bag inline-flex min-h-11 items-center"
              >
                Instagram
              </a>
            )}
          </div>
        </div>
        <nav aria-label="Hizmetler" className="max-md:col-span-2 md:col-span-2 lg:col-span-3">
          <p className="font-semibold">Hizmetler</p>
          <ul className="mt-2 max-md:columns-2">
            {HIZMETLER.map((h) => (
              <li key={h.kod}>
                <Link href={`/hizmetler/${h.adres}`} className={BAG}>
                  {h.kisaAd}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Sayfalar" className="md:col-span-2">
          <p className="font-semibold">Sayfalar</p>
          <ul className="mt-2">
            {SAYFALAR.map((s) => (
              <li key={s.adres}>
                <Link href={s.adres} className={BAG}>
                  {s.ad}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2 lg:col-span-3">
          <p className="font-semibold">Yayındaki işler</p>
          <ul className="mt-2">
            {REFERANSLAR.map((r) => (
              <li key={r.kod}>
                <a
                  href={r.adres}
                  target="_blank"
                  rel="noopener"
                  className="inline-block py-[0.46875rem] leading-snug text-soluk transition-colors duration-200 hover:text-yazi"
                >
                  {/* Ok, adın son sözcüğünden ayrılıp alt satıra düşmez */}
                  {r.ad.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="whitespace-nowrap">
                    {r.ad.split(" ").at(-1)}
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" className="ml-1.5 inline" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-cizgi pt-6 text-[0.9375rem] text-silik">
        <p>© {new Date().getFullYear()} fanussoft</p>
        <p>Bu site çerez kullanmaz, ziyaretinizi izlemez.</p>
        <a href="#basla" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-yazi">
          Başa dön
          <ArrowUp size={15} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
