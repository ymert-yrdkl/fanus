import { Fragment } from "react";
import Link from "next/link";

/** Satır sonunda bölünmeyenler: "e-ticaret", "₺9.999 +KDV", "1,5 porsiyon" */
const BOLUNMEZ = /(\be-\p{L}+|₺[\d.]+ \+KDV(?:['’]\p{L}+)?|\d+(?:,\d+)? porsiyon\p{L}*)/giu;

function bolunmez(metin: string) {
  return metin.split(BOLUNMEZ).map((parca, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {parca}
      </span>
    ) : (
      parca
    ),
  );
}

/** İçerik dosyalarındaki düz metni basar; "[bağlantı metni](/yol)" parçalarını site içi bağlantıya çevirir. */
export default function Satir({ metin }: { metin: string }) {
  const parcalar = metin.split(/(\[[^\]]+\]\((?:\/|https:)[^)]*\))/g);
  return (
    <>
      {parcalar.map((parca, i) => {
        const eslesme = parca.match(/^\[([^\]]+)\]\(((?:\/|https:)[^)]*)\)$/);
        if (!eslesme) return <Fragment key={i}>{bolunmez(parca)}</Fragment>;
        return (
          <Link key={i} href={eslesme[2]!}>
            {bolunmez(eslesme[1]!)}
          </Link>
        );
      })}
    </>
  );
}
