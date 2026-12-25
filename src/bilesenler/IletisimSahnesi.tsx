"use client";

import AtesliFanus from "./AtesliFanus";
import { useIsletmeAdi } from "./IsletmeAdi";

/** İletişim sayfasındaki fanus: ziyaretçi formda işletmesinin adını yazdıkça tabelada o ad görünür. */
export default function IletisimSahnesi() {
  const { ad } = useIsletmeAdi();
  return <AtesliFanus tabela={ad.trim() || "Sizin işiniz"} oncelikli alcak />;
}
