"use client";

import { useEffect, useRef, useState } from "react";
import { atesKur } from "./ates";
import SahneGorseli from "./SahneGorseli";

/**
 * Boş fanus ve içindeki ateş (ates.ts). Ateş yalnız fanus ekrandayken çizilir; hareket azaltma tercihinde kımıldamadan
 * durur.
 */
export default function AtesliFanus({
  tabela,
  oncelikli = false,
  alcak = false,
  sonuk = false,
}: {
  tabela: string;
  oncelikli?: boolean;
  /** Telefonda alçak bir yerde duruyor (iletişim sayfası): kesim yerine yatay çizim kullanılır */
  alcak?: boolean;
  /** Boş ve ışıksız fanus (404) */
  sonuk?: boolean;
}) {
  const kok = useRef<HTMLElement>(null);
  const tuval = useRef<HTMLCanvasElement>(null);
  const [yaniyor, setYaniyor] = useState(false);

  useEffect(() => {
    // Yarıya yakını görününce yanar; sayfanın en altında, altbilgi ekrana girmişken sönmez
    const izleyici = new IntersectionObserver(
      ([kayit]) => setYaniyor((yanik) => kayit.intersectionRatio >= (yanik ? 0.15 : 0.45)),
      { threshold: [0.15, 0.45] },
    );
    izleyici.observe(kok.current!);
    return () => izleyici.disconnect();
  }, []);

  useEffect(() => {
    if (!yaniyor || !tuval.current) return;
    // Telefonda daha az nokta: işlemci yavaş, görüntü zaten küçük
    const ates = atesKur(tuval.current, window.matchMedia("(min-width: 64rem)").matches ? 13 : 8);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ates.tekKare();
      return;
    }
    ates.yak();
    return () => ates.sondur();
  }, [yaniyor]);

  return (
    <figure ref={kok} className="sahne-figur" data-yaniyor={yaniyor || undefined} data-sonuk={sonuk || undefined}>
      <SahneGorseli
        ad="bos"
        alt={sonuk ? "Boş cam fanus" : "Boş cam fanus, içinde mavi bir ateş yanıyor"}
        oncelikli={oncelikli}
        kesim={alcak ? "yok" : "dik"}
        darBoyut={alcak ? "min(236vw, 70rem)" : undefined}
        yakin={alcak || sonuk ? 1 : 1.28}
      />
      {!sonuk && (
        <>
          <span className="sahne-isik" aria-hidden="true" />
          <canvas ref={tuval} className="sahne-ates" aria-hidden="true" />
        </>
      )}
      <span className="sahne-tabela">
        <span className="sahne-tabela-yazi">{tabela}</span>
      </span>
    </figure>
  );
}
