"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { HizmetKodu } from "@/site/icerik";
import type { Sahne } from "@/site/sahneler";
import SahneGorseli from "./SahneGorseli";

export type SahneOgesi = Sahne & { kod: HizmetKodu; ad: string; sayfa: string; fiyat: ReactNode };

/**
 * İlk ekrandaki beş hizmet. Geniş ekranda altta beş sütun: üzerine gelinen (ya da klavyeyle odaklanılan) hizmetin
 * gerçek işi fanusa gelir, görseli inene kadar eskisi yerinde kalır. Dar ekranda her hizmet kendi fanusuyla yana kayar
 * (sahne.css). JavaScript gelmeden de ilk sahne ve bütün bağlantılar çalışır.
 */
export default function SahneListesi({ ogeler }: { ogeler: SahneOgesi[] }) {
  const [secili, setSecili] = useState(0);
  const [gorunen, setGorunen] = useState(0);
  const [uyanik, setUyanik] = useState(false);
  const istenen = useRef(0);
  const inen = useRef(new Set([0]));
  const sayac = useRef<ReturnType<typeof setTimeout>>(undefined);

  const sec = (i: number) => {
    setUyanik(true);
    setSecili(i);
    istenen.current = i;
    if (inen.current.has(i)) setGorunen(i);
  };
  const indi = (i: number) => {
    if (i > 0 && !uyanik) return; // yer tutucu nokta
    inen.current.add(i);
    if (istenen.current === i) setGorunen(i);
  };

  return (
    <ul
      className="sahne-serit kaydirma-gizli"
      onPointerEnter={(olay) => olay.pointerType === "mouse" && setUyanik(true)}
      onPointerLeave={() => clearTimeout(sayac.current)}
    >
      {ogeler.map((o, i) => (
        <li
          key={o.kod}
          className="sahne-oge"
          data-secili={secili === i || undefined}
          data-gorunen={gorunen === i || undefined}
        >
          <figure className="sahne-figur">
            <SahneGorseli
              ad={o.kod}
              alt={o.alt}
              oncelikli={i === 0}
              genis={i === 0 || uyanik}
              kesim="kare"
              onYuklendi={() => indi(i)}
            />
            <a href={o.adres} target="_blank" rel="noopener" className="sahne-tabela">
              {o.is}
              <ArrowUpRight size="1em" weight="bold" aria-hidden="true" />
            </a>
          </figure>
          <Link
            href={o.sayfa}
            className="sahne-hucre"
            onPointerEnter={(olay) => {
              if (olay.pointerType !== "mouse") return;
              clearTimeout(sayac.current);
              sayac.current = setTimeout(() => sec(i), 90);
            }}
            onFocus={() => sec(i)}
          >
            <b className="baslik-4">{o.ad}</b>
            {o.fiyat}
            <span>{o.is}</span>
            <ArrowUpRight size={20} weight="bold" aria-hidden="true" className="sahne-ok" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
