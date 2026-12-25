import { Plus } from "@phosphor-icons/react/dist/ssr";
import type { Soru } from "@/site/icerik";
import { Satir } from "./RehberMetni";

/**
 * Sorular: <details> ile JavaScript'siz açılır. İlk soru açık gelir: en önemli cevap kapalı kutuda kalmasın. Başlık
 * yazmaz; bölüm başlığını kullanan sayfa koyar.
 */
export default function Sss({ sorular, ilkAcik = true }: { sorular: Soru[]; ilkAcik?: boolean }) {
  return (
    <ul>
      {sorular.map((s, i) => (
        <li key={s.soru}>
          <details className="sss" name="sss" open={ilkAcik && i === 0}>
            <summary>
              <h3 className="baslik-4">{s.soru}</h3>
              <Plus size={22} weight="bold" aria-hidden="true" className="sss-isaret" />
            </summary>
            <p>
              <Satir metin={s.cevap} />
            </p>
          </details>
        </li>
      ))}
    </ul>
  );
}
