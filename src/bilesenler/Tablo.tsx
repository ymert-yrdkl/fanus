import type { ReactNode } from "react";

/** Sade tablo: ilk sütun satır başlığı. Dar ekranda yana kayar. */
export default function Tablo({
  basliklar,
  satirlar,
  etiket,
  aciklama,
}: {
  basliklar: ReactNode[];
  satirlar: ReactNode[][];
  /** Ekran okuyucuya tablonun adı */
  etiket: string;
  /** Tablonun üstünde görünen açıklama (caption) */
  aciklama?: string;
}) {
  return (
    <div className="tablo" tabIndex={0} role="region" aria-label={etiket}>
      <table>
        {aciklama && <caption>{aciklama}</caption>}
        <thead>
          <tr>
            {basliklar.map((b, i) => (
              <th key={i} scope="col">
                {b}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {satirlar.map((s, i) => (
            <tr key={i}>
              {s.map((h, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    {h}
                  </th>
                ) : (
                  <td key={j}>{h}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
