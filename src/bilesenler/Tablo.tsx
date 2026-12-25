import type { ReactNode } from "react";

/** Sade tablo: ilk sütun satır başlığı. Telefonda her satır alt alta bir kutu olur. */
export default function Tablo({
  basliklar,
  satirlar,
  etiket,
  aciklama,
  darBasliklar,
}: {
  basliklar: ReactNode[];
  satirlar: ReactNode[][];
  /** Ekran okuyucuya tablonun adı */
  etiket: string;
  /** Tablonun üstünde görünen açıklama (caption) */
  aciklama?: string;
  /** Başlıklar düz yazı değilse telefonda kullanılacak karşılıkları */
  darBasliklar?: string[];
}) {
  // Telefonda sütun başlığı her hücrenin üstüne yazılır (sayfalar.css › .tablo). role'ler, satırlar kutuya dönünce
  // tablo anlamının ekran okuyucuda kaybolmaması için.
  const darBaslik = (j: number) => {
    const baslik = basliklar[j];
    return darBasliklar?.[j] ?? (typeof baslik === "string" ? baslik : undefined);
  };
  return (
    <div className="tablo" tabIndex={0} role="region" aria-label={etiket}>
      <table role="table">
        {aciklama && <caption>{aciklama}</caption>}
        <thead>
          <tr role="row">
            {basliklar.map((b, i) => (
              <th key={i} scope="col" role="columnheader">
                {b}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {satirlar.map((s, i) => (
            <tr key={i} role="row">
              {s.map((h, j) =>
                j === 0 ? (
                  <th key={j} scope="row" role="rowheader">
                    {h}
                  </th>
                ) : (
                  <td key={j} role="cell" data-baslik={darBaslik(j)}>
                    {h}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
