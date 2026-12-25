import Link from "next/link";
import type { RehberBolumu } from "@/site/rehber";
import Tablo from "./Tablo";

/** Metindeki "[bağlantı metni](/yol)" parçalarını site içi bağlantıya çevirir. */
export function Satir({ metin }: { metin: string }) {
  const parcalar = metin.split(/(\[[^\]]+\]\(\/[^)]*\))/g);
  return (
    <>
      {parcalar.map((parca, i) => {
        const eslesme = parca.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
        if (!eslesme) return parca;
        return (
          <Link key={i} href={eslesme[2]!}>
            {eslesme[1]}
          </Link>
        );
      })}
    </>
  );
}

/** Rehber yazısının bölümleri: H2, paragraflar, isteğe bağlı madde listesi ve tablo. */
export default function RehberMetni({ bolumler }: { bolumler: RehberBolumu[] }) {
  return bolumler.map((b, i) => (
    <section key={b.baslik} id={`bolum-${i + 1}`} aria-labelledby={`bolum-${i + 1}-baslik`}>
      <h2 id={`bolum-${i + 1}-baslik`} className="baslik">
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
      {b.tablo && (
        <Tablo
          etiket={b.tablo.ad}
          basliklar={b.tablo.basliklar}
          satirlar={b.tablo.satirlar.map((satir) => satir.map((h) => <Satir key={h} metin={h} />))}
        />
      )}
    </section>
  ));
}
