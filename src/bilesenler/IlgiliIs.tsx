import type { CSSProperties } from "react";
import Link from "next/link";
import { REFERANSLAR } from "@/site/icerik";
import { IS_SAYFALARI, isYolu } from "@/site/isler";
import EkranGorseli from "./EkranGorseli";
import { UcEkran } from "./IsKutusu";
import YakinEkran from "./YakinEkran";
import { dugmeSinifi } from "./dugme";

/** Yazının anlattığını yapan, yayındaki iş: yarısı yazı, yarısı o işin gerçek ekranı. */
export default function IlgiliIs({ kod }: { kod: string }) {
  const is = REFERANSLAR.find((r) => r.kod === kod);
  if (!is) return null;
  const sayfa = IS_SAYFALARI.find((s) => s.kod === kod);
  const boyut = "(min-width: 64rem) 59vw, 100vw";
  return (
    <section data-zemin="koyu" aria-labelledby="ilgili-is" className="vk">
      <div className="vk-yazi">
        <h2 id="ilgili-is">
          <span className="block font-semibold text-soluk">Bunu yapan, yayındaki bir iş</span>
          <span className="baslik-2 mt-3 block">{is.ad}</span>
        </h2>
        <p>{sayfa?.metin ?? is.ozet}</p>
        <div className="mt-8">
          <Link href={isYolu(kod)} className={dugmeSinifi.dolu}>
            {sayfa ? "Nasıl çalıştığına bakın" : "İşler sayfasında görün"}
          </Link>
        </div>
      </div>
      {sayfa ? (
        <div className={`vk-gorsel ${sayfa.bolumler[0]!.ekran === "menu" ? "vk-uc" : ""}`}>
          <YakinEkran kod={sayfa.bolumler[0]!.ekran} boyut={boyut} />
        </div>
      ) : (
        <div className="vk-gorsel vk-uc is-sinir">
          {is.uygulama ? (
            <UcEkran ekranlar={is.uygulama} />
          ) : (
            <div className="is-kay" style={{ "--kay": 30 } as CSSProperties}>
              <EkranGorseli bicim="masaustu" yol={is.masaustu!} boyut={boyut} alt={`${is.ad} sitesinin kendi ekranı`} />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
