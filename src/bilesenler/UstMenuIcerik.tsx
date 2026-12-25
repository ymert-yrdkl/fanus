import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/site/ayarlar";
import { HIZMETLER } from "@/site/icerik";
import { SAHNELER } from "@/site/sahneler";
import { dugmeSinifi } from "./dugme";
import EnDusukFiyat from "./EnDusukFiyat";
import Telefon from "./Telefon";

/** Menüde "Hizmetler"in açılır paneli: ekranın enini kaplayan beş sütun; ad, fiyat, yayındaki örnek. */
export function HizmetPaneli() {
  return (
    <ul>
      {HIZMETLER.map((h) => (
        <li key={h.kod}>
          <Link href={`/hizmetler/${h.adres}`}>
            <b className="baslik-4">{h.kisaAd}</b>
            <EnDusukFiyat adres={h.adres} className="text-[1.0625rem]" />
            <span className="text-[0.9375rem] text-soluk">{SAHNELER[h.kod].is}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const SAYFALAR = [
  { ad: "Hizmetler", adres: "/hizmetler" },
  { ad: "İşlerimiz", adres: "/isler" },
  { ad: "Fiyatlar", adres: "/fiyatlar" },
  { ad: "Rehber", adres: "/rehber" },
  { ad: "İletişim", adres: "/iletisim" },
];

/** Telefon menüsü: önce sayfalar, sonra beş hizmet ve fiyatı. */
export function MenuPenceresi() {
  return (
    <>
      <ul className="border-b border-cizgi pt-2 pb-5">
        {SAYFALAR.map((s) => (
          <li key={s.adres}>
            <Link href={s.adres} className="baslik block py-1.5 text-[2.5rem]">
              {s.ad}
            </Link>
          </li>
        ))}
      </ul>
      <ul>
        {HIZMETLER.map((h) => (
          <li key={h.kod}>
            <Link
              href={`/hizmetler/${h.adres}`}
              className="flex min-h-13 items-center justify-between gap-4 border-b border-cizgi font-semibold"
            >
              {h.kisaAd}
              <EnDusukFiyat adres={h.adres} className="text-soluk" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <div className="mb-3 flex flex-wrap justify-between gap-x-6">
          {SITE.telefonlar.map((t) => (
            <Telefon key={t} numara={t} className="bag inline-flex min-h-11 items-center" />
          ))}
        </div>
        <Link href="/iletisim" className={`${dugmeSinifi.dolu} w-full`}>
          Teklif al
          <ArrowRight size={18} weight="bold" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
