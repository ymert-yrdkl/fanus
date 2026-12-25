"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/**
 * Fare tekerleğini ve sayfa içi bağlantıları yumuşatır (Lenis). Yalnız fareli cihazda ve hareket açıkken çalışır;
 * dokunmatikte ve hareket azaltmada tarayıcının kendi kaydırması kalır. Paket fare ilk kez kıpırdayınca iner, sayfanın
 * açılışına yük olmaz. Kaydırmaya bağlı sahneler etkilenmez: sayfa gerçekten kayar, yalnız adımlar yumuşar.
 */
export default function YumusakKaydirma() {
  useEffect(() => {
    const uygun = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let lenis: Lenis | null = null;
    let kapandi = false;

    const kur = async () => {
      if (!uygun.matches || lenis) return;
      const { default: Lenis } = await import("lenis");
      if (kapandi || lenis || !uygun.matches) return;
      lenis = new Lenis({
        lerp: 0.085,
        anchors: true,
        stopInertiaOnNavigate: true,
        autoRaf: true,
        // Tekerlek ters yöne dönünce kalan kayma bırakılır: sayfa inerken yukarı çevirince hemen çıkar
        virtualScroll: ({ deltaY }) => {
          if (lenis && deltaY * (lenis.targetScroll - lenis.scroll) < 0) lenis.reset();
          return true;
        },
        // Kendi içi kayan yerler tarayıcıya kalır: telefon menüsü ve uzun mesaj kutusu
        prevent: (oge) => oge.matches("dialog") || (oge.matches("textarea") && oge.scrollHeight > oge.clientHeight + 1),
      });
    };
    const ilkHareket = () => {
      birak();
      kur();
    };
    const birak = () => {
      window.removeEventListener("pointermove", ilkHareket);
      window.removeEventListener("wheel", ilkHareket);
    };
    // Geri tuşunda süren kayma bırakılır, sayfa kaldığı yerden açılsın (sayfa içi bağlantılar da bu olayı verir)
    const geriGidildi = () => {
      if (!window.location.hash) lenis?.reset();
    };
    // Tab ile gezerken tarayıcı odaktaki öğeyi ekrana getirir; süren kayma onu geri itmesin
    const tusaBasildi = (olay: KeyboardEvent) => {
      if (olay.key === "Tab") lenis?.reset();
    };
    const tercihDegisti = () => {
      if (uygun.matches) return void kur();
      lenis?.destroy();
      lenis = null;
    };

    window.addEventListener("pointermove", ilkHareket, { passive: true });
    window.addEventListener("wheel", ilkHareket, { passive: true });
    window.addEventListener("popstate", geriGidildi);
    window.addEventListener("keydown", tusaBasildi);
    uygun.addEventListener("change", tercihDegisti);
    return () => {
      kapandi = true;
      birak();
      window.removeEventListener("popstate", geriGidildi);
      window.removeEventListener("keydown", tusaBasildi);
      uygun.removeEventListener("change", tercihDegisti);
      lenis?.destroy();
    };
  }, []);

  return null;
}
