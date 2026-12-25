import Link from "next/link";
import type { RehberYazisi } from "@/site/rehber";
import RehberKarti from "./RehberKarti";

/** Sayfa sonlarında soruların yanında duran yazılar: ilki mavi, öbürleri açık gri karo */
export default function RehberListesi({ baslik, yazilar }: { baslik: string; yazilar: RehberYazisi[] }) {
  return (
    <div>
      <h2 className="baslik-2">{baslik}</h2>
      <ul className="rk-liste mt-8 md:mt-12">
        {yazilar.map((y, i) => (
          <li key={y.adres}>
            <RehberKarti yazi={y} zemin={i === 0 ? "mavi" : undefined} />
          </li>
        ))}
      </ul>
      <Link href="/rehber" className="bag mt-5 inline-flex min-h-11 items-center">
        Bütün rehber yazıları
      </Link>
    </div>
  );
}
