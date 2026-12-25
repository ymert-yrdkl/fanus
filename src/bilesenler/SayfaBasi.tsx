import type { ReactNode } from "react";
import Iz, { type IzParcasi } from "./Iz";

/**
 * Fanus sahnesi olmayan sayfaların başı: konum yolu, büyük başlık, sağında kısa metin. Gece başlar, alta doğru fanus
 * sahnesinin ufku gibi maviye açılır (sayfalar.css › .sb). `children`: altındaki sütunlar (fiyatlar, işlerin adları).
 */
export default function SayfaBasi({
  iz,
  ustBaslik,
  baslik,
  uzunBaslik = false,
  metin,
  zemin = "koyu",
  children,
}: {
  iz: IzParcasi[];
  /** H1'in küçük ilk satırı: sayfanın aranan kelimesi. Rehber yazılarında yok: başlığın kendisi aranan cümledir. */
  ustBaslik?: string;
  baslik: string;
  /** Cümle uzunluğunda başlık (rehber yazısı): bir boy küçük */
  uzunBaslik?: boolean;
  metin: ReactNode;
  zemin?: "koyu" | "mavi";
  children?: ReactNode;
}) {
  return (
    <section data-zemin={zemin} aria-labelledby="sayfa-basligi" className="sb">
      <div className="kap">
        <Iz iz={iz} />
        <div className="sb-ic bas">
          <h1 id="sayfa-basligi">
            {ustBaslik && <span className="sb-ust">{ustBaslik}</span>}{" "}
            <span className={`baslik-1 block ${uzunBaslik ? "sb-uzun" : "max-w-[10.5em]"}`}>{baslik}</span>
          </h1>
          <div className="on-yazi">{metin}</div>
        </div>
      </div>
      {children}
    </section>
  );
}
