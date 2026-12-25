"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretDown, List, X } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";
import { dugmeSinifi } from "./dugme";

const BAGLANTILAR = [
  { ad: "Hizmetler", adres: "/hizmetler" },
  { ad: "İşlerimiz", adres: "/isler" },
  { ad: "Fiyatlar", adres: "/fiyatlar" },
  { ad: "Rehber", adres: "/rehber" },
  { ad: "İletişim", adres: "/iletisim" },
];

/**
 * Üst menü. Her sayfa gece zeminle başladığı için menü hep koyu: sayfanın başında zeminsiz durur, kaydırınca gece
 * zemin alır, aşağı inerken gizlenir, yukarı çıkarken gelir. `hizmetler` (açılır panel) ve `pencere` (telefon
 * menüsünün içi) sunucuda hazırlanır (UstMenuIcerik.tsx).
 */
export default function UstMenu({ hizmetler, pencere }: { hizmetler: ReactNode; pencere: ReactNode }) {
  const kok = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [acik, setAcik] = useState(false);
  // Açılır panel, bağlantıya tıklanınca kapanır ve fare menüden çıkana kadar kapalı kalır
  const [panelKapali, setPanelKapali] = useState(false);
  const yol = usePathname();
  const etkin = (adres: string) => yol === adres || yol.startsWith(`${adres}/`);

  // Sayfa değişince (geri gidilince de) menü kapanır, odak bırakılır: açılır panel açık kalmasın
  useEffect(() => {
    dialog.current?.close();
    const odak = document.activeElement;
    if (odak instanceof HTMLElement && kok.current?.contains(odak)) odak.blur();
  }, [yol]);

  useEffect(() => {
    let onceki = window.scrollY;
    const kaydi = () => {
      const y = window.scrollY;
      const ust = kok.current;
      if (!ust) return;
      ust.toggleAttribute("data-dolu", y > 24);
      if (Math.abs(y - onceki) < 6) return;
      ust.toggleAttribute("data-gizli", y > onceki && y > 480);
      onceki = y;
    };
    kaydi();
    window.addEventListener("scroll", kaydi, { passive: true });
    return () => window.removeEventListener("scroll", kaydi);
  }, []);

  const kapat = () => dialog.current?.close();

  return (
    <>
      <header ref={kok} data-zemin="koyu" className="ust">
        <nav aria-label="Ana menü" className="kap flex h-full items-center gap-6 max-lg:gap-3">
          <Link href="/" aria-label="fanussoft ana sayfa" className="mr-auto lg:mr-6">
            <Logo />
          </Link>

          <ul className="mr-auto hidden items-center font-semibold md:flex">
            {BAGLANTILAR.map((b) =>
              b.adres === "/hizmetler" ? (
                <li
                  key={b.adres}
                  className="ust-acilir group/acilir"
                  onClick={(olay) => {
                    if ((olay.target as Element).closest("a")) setPanelKapali(true);
                  }}
                  onKeyDown={(olay) => {
                    if (olay.key === "Escape") setPanelKapali(true);
                  }}
                  onPointerLeave={(olay) => {
                    // Sayfa geçişi sürerken tarayıcı yerinde duran fareyi de "çıktı" sayar: gerçekten çıktıysa açılsın
                    const r = olay.currentTarget.getBoundingClientRect();
                    const yanda = olay.clientX < r.left || olay.clientX > r.right;
                    const altta = olay.clientY < r.top || olay.clientY > r.bottom;
                    if (yanda || altta) setPanelKapali(false);
                  }}
                >
                  <Link href={b.adres} aria-current={etkin(b.adres) ? "page" : undefined} className="ust-bag">
                    {b.ad}
                    <CaretDown
                      size={13}
                      weight="bold"
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/acilir:rotate-180"
                    />
                  </Link>
                  <div
                    className={`ust-panel invisible opacity-0 transition-[opacity,visibility] duration-200 ${
                      panelKapali
                        ? ""
                        : "group-focus-within/acilir:visible group-focus-within/acilir:opacity-100 group-hover/acilir:visible group-hover/acilir:opacity-100"
                    }`}
                  >
                    {hizmetler}
                  </div>
                </li>
              ) : (
                <li key={b.adres}>
                  <Link href={b.adres} aria-current={etkin(b.adres) ? "page" : undefined} className="ust-bag">
                    {b.ad}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-3">
            <Link href="/iletisim" className={dugmeSinifi.kucuk}>
              Teklif al
            </Link>
            <button
              type="button"
              onClick={() => {
                dialog.current?.showModal();
                setAcik(true);
              }}
              aria-haspopup="dialog"
              aria-expanded={acik}
              className="-mr-2.5 inline-flex size-11 items-center justify-center md:hidden"
            >
              <List size={28} aria-hidden="true" />
              <span className="sr-only">Menüyü aç</span>
            </button>
          </div>
        </nav>
      </header>

      <dialog
        ref={dialog}
        aria-label="Menü"
        data-zemin="koyu"
        className="menu-pencere"
        onClose={() => setAcik(false)}
        onClick={(olay) => {
          if ((olay.target as Element).closest("a")) kapat();
        }}
      >
        <div className="flex min-h-full flex-col px-5 pb-6">
          <div className="flex h-(--ust-yukseklik) shrink-0 items-center justify-between">
            <Logo />
            <button type="button" onClick={kapat} className="-mr-2.5 inline-flex size-11 items-center justify-center">
              <X size={28} aria-hidden="true" />
              <span className="sr-only">Menüyü kapat</span>
            </button>
          </div>
          {pencere}
        </div>
      </dialog>
    </>
  );
}
