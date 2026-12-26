import type { CSSProperties } from "react";
import { SUREC } from "@/site/icerik";
import SahneGorseli from "./SahneGorseli";

/** Her adımda fanusun içi: boş, gerçek mağazanın planı, mağazanın kendisi. Son adımda tabelası yanar. */
const GORSELLER = ["bos", "plan", "eticaret", "eticaret"];
const sira = (i: number) => ({ "--i": i + 1 }) as CSSProperties;

/**
 * Dört adım. Geniş ekranda sahne sabit durur, sayfa kaydıkça boş fanusa önce plan, sonra gerçek site gelir ve
 * kamera ona yaklaşır; hareket yalnız CSS'tir (bolumler.css › .surec, kaydırma zaman çizelgesi). Dar ekranda dört satır, her birinin kendi görseli.
 */
export default function SurecSahnesi() {
  return (
    <section data-zemin="koyu" aria-labelledby="surec-baslik" className="surec pt-[clamp(4.5rem,8.5vw,9.5rem)]">
      <div className="surec-sahne">
        <div className="surec-bas kap bas mb-10 md:mb-16">
          <h2 id="surec-baslik" className="baslik-1">
            Dört adımda yayında.
          </h2>
          <p className="on-yazi">Her adımın sonunda elinizde somut bir şey olur.</p>
        </div>
        <ol className="surec-adimlar">
          {SUREC.map((adim, i) => (
            <li key={adim.fiil} className="surec-adim" style={sira(i)}>
              <div className="surec-gorsel">
                <SahneGorseli ad={GORSELLER[i]} alt="" darBoyut="70rem" yakin={1.34} />
              </div>
              <div className="surec-yazi">
                <h3 className="baslik-3">{adim.fiil}</h3>
                <p className="surec-metin">{adim.metin}</p>
                <p className="surec-elde">
                  <span className="block font-normal text-silik">Elinizde olan</span>
                  {adim.elinizde}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <span className="sahne-tabela surec-tabela" aria-hidden="true">
          dijitalbaskimerkezim.com
        </span>
        <ul className="surec-serit">
          {SUREC.map((adim, i) => (
            <li key={adim.fiil} style={sira(i)}>
              <span className="text-[0.9375rem]">Elinizde olan</span>
              <b>{adim.elinizde}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
