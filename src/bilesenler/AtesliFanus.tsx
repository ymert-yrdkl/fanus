"use client";

import { useEffect, useRef, useState } from "react";
import { atesKur } from "./ates";
import SahneGorseli from "./SahneGorseli";

/**
 * Boş fanus ve içindeki ateş (ates.ts). Ateş yalnız fanus ekrandayken çizilir; hareket azaltma tercihinde yalnız
 * ışığı görünür.
 */
export default function AtesliFanus({
  tabela,
  oncelikli = false,
  alcak = false,
}: {
  tabela: string;
  oncelikli?: boolean;
  /** Telefonda alçak bir yerde duruyor (iletişim sayfası): dik kesim yerine yatay çizim kullanılır */
  alcak?: boolean;
}) {
  const kok = useRef<HTMLElement>(null);
  const tuval = useRef<HTMLCanvasElement>(null);
  const [yaniyor, setYaniyor] = useState(false);

  useEffect(() => {
    const izleyici = new IntersectionObserver(([kayit]) => setYaniyor(kayit.isIntersecting), { threshold: 0.45 });
    izleyici.observe(kok.current!);
    return () => izleyici.disconnect();
  }, []);

  useEffect(() => {
    if (!yaniyor || !tuval.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Telefonda daha az nokta: işlemci yavaş, görüntü zaten küçük
    const ates = atesKur(tuval.current, window.matchMedia("(min-width: 64rem)").matches ? 13 : 8);
    ates.yak();
    return () => ates.sondur();
  }, [yaniyor]);

  return (
    <figure ref={kok} className="sahne-figur" data-yaniyor={yaniyor || undefined}>
      <SahneGorseli
        ad="bos"
        alt="Boş cam fanus, içinde mavi bir ateş yanıyor"
        oncelikli={oncelikli}
        dik={alcak ? "yok" : "telefon"}
        darBoyut={alcak ? "min(236vw, 70rem)" : undefined}
      />
      <span className="sahne-isik" aria-hidden="true" />
      <canvas ref={tuval} className="sahne-ates" aria-hidden="true" />
      <span className="sahne-tabela">{tabela}</span>
    </figure>
  );
}
