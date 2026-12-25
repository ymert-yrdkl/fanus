import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { RehberYazisi } from "@/site/rehber";

/** Bir rehber yazısının karosu: başlık, özet ve okuma süresi. `buyuk`: rehber sayfasının mozaiği. */
export default function RehberKarti({
  yazi,
  baslikSeviyesi: Baslik = "h3",
  zemin,
  buyuk = false,
}: {
  yazi: RehberYazisi;
  baslikSeviyesi?: "h2" | "h3";
  /** Verilmezse açık gri */
  zemin?: "mavi" | "koyu";
  buyuk?: boolean;
}) {
  return (
    <article data-zemin={zemin} className={`rk ${buyuk ? "rk-buyuk" : ""}`}>
      <Baslik className="baslik-3">
        <Link href={`/rehber/${yazi.adres}`} className="kutu-bag">
          {yazi.baslik}
        </Link>
      </Baslik>
      <p className="max-w-[40em]">{yazi.ozet}</p>
      <p className="text-[0.9375rem]">{yazi.okumaDakika} dakikada okunur</p>
      <ArrowUpRight size={24} weight="bold" aria-hidden="true" className="rk-ok" />
    </article>
  );
}
