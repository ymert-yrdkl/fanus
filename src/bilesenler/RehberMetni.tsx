import { Fragment } from "react";
import Link from "next/link";
import { REFERANSLAR } from "@/site/icerik";
import { ekraninIsi, type EkranKodu } from "@/site/isler";
import type { RehberBolumu } from "@/site/rehber";
import Tablo from "./Tablo";
import YakinEkran from "./YakinEkran";

/** "e-ticaret", "e-posta" gibi sözcükler satır sonunda tireden bölünmesin */
function bolunmez(metin: string) {
  return metin.split(/(\be-\p{L}+)/giu).map((parca, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {parca}
      </span>
    ) : (
      parca
    ),
  );
}

/** Metindeki "[bağlantı metni](/yol)" parçalarını site içi bağlantıya çevirir. */
export function Satir({ metin }: { metin: string }) {
  const parcalar = metin.split(/(\[[^\]]+\]\(\/[^)]*\))/g);
  return (
    <>
      {parcalar.map((parca, i) => {
        const eslesme = parca.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
        if (!eslesme) return <Fragment key={i}>{bolunmez(parca)}</Fragment>;
        return (
          <Link key={i} href={eslesme[2]!}>
            {eslesme[1]}
          </Link>
        );
      })}
    </>
  );
}

/** Yazının içinde, yayındaki bir işten gerçek ekran; altında hangi iş olduğu ve sayfasına bağlantı. */
function YaziEkrani({ kod }: { kod: EkranKodu }) {
  const sayfa = ekraninIsi(kod);
  const is = REFERANSLAR.find((r) => r.kod === sayfa?.kod);
  return (
    <figure className="yazi-ekran">
      <div>
        <YakinEkran kod={kod} boyut="(min-width: 64rem) 46rem, 90vw" />
      </div>
      {sayfa && is && (
        <figcaption>
          Yayındaki bir işten: <Link href={`/isler/${sayfa.adres}`}>{is.ad} sitesinin parçaları</Link>
        </figcaption>
      )}
    </figure>
  );
}

/** Rehber yazısının bölümleri: H2, paragraflar, isteğe bağlı madde listesi, tablo ve gerçek ekran. */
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
      {b.ekran && <YaziEkrani kod={b.ekran} />}
    </section>
  ));
}
