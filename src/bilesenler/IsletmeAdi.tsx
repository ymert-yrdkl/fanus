"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/** Ziyaretçinin teklif formuna yazdığı işletme adı: mesajda ve fanusun tabelasında bu ad görünür. */
const IsletmeAdiBaglami = createContext<{ ad: string; setAd: (ad: string) => void } | null>(null);

export const AD_SINIRI = 80;

export function IsletmeAdiSaglayici({ children }: { children: ReactNode }) {
  const [ad, setAd] = useState("");
  return <IsletmeAdiBaglami.Provider value={{ ad, setAd }}>{children}</IsletmeAdiBaglami.Provider>;
}

export function useIsletmeAdi() {
  const baglam = useContext(IsletmeAdiBaglami);
  if (!baglam) throw new Error("useIsletmeAdi, IsletmeAdiSaglayici içinde kullanılmalı");
  return baglam;
}
