"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CaretDown } from "@phosphor-icons/react/dist/ssr";
import { SAYFALAR } from "@/site/menu";
import { Logo } from "./Logo";
import MenuBaglantisi from "./MenuBaglantisi";

/** Fare menüye girince açılır paneldeki fanus görselleri inmeye başlar: panel açılınca hazır olurlar. */
const fanuslariIndir = (olay: PointerEvent<HTMLElement>) => {
  if (olay.pointerType !== "mouse") return;
  for (const gorsel of olay.currentTarget.querySelectorAll("img")) gorsel.loading = "eager";
};

/**
 * Üst menü: sahnenin altındaki şeridin ikizi, çizgilerle bölünmüş hücreler (ust-menu.css). Sayfanın başında zeminsiz
 * durur, kaydırınca gece zemin alır, aşağı inerken gizlenir, yukarı çıkarken gelir. `bilgiler` (sayfaların kısa
 * bilgisi), `hizmetler` (açılır panel), `iletisim` (numara ve WhatsApp) ve `pencere` (telefon menüsünün içi) sunucuda
 * hazırlanır (UstMenuIcerik.tsx).
 */
export default function UstMenu({
  bilgiler,
  hizmetler,
  iletisim,
  pencere,
}: {
  bilgiler: Record<string, string>;
  hizmetler: ReactNode;
  iletisim: ReactNode;
  pencere: ReactNode;
}) {
  const kok = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [acik, setAcik] = useState(false);
  const acilir = useRef<HTMLLIElement>(null);
  // Fare "Hizmetler"in üstünde biraz durunca panel açılır: yoldan geçerken açılmaz. Çıkınca da biraz bekler: panele eğik
  // inen fare yandaki hücrelerin üstünden geçer. JavaScript yokken `data-fare` de yoktur, paneli :hover açar.
  const [fare, setFare] = useState<"disarida" | "acik">();
  const sayac = useRef(0);
  const fareBeklet = (durum: "disarida" | "acik", sure: number) => {
    window.clearTimeout(sayac.current);
    sayac.current = window.setTimeout(() => setFare(durum), sure);
  };
  // Bağlantıya tıklanınca ya da Escape'e basılınca kapanır; fare uzaklaşıp "Hizmetler"e yeniden gelene ya da klavyeyle
  // yeniden odaklanana kadar kapalı kalır
  const [panelKapali, setPanelKapali] = useState(false);
  const uzaklasti = useRef(false);
  const yol = usePathname();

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
      const gizli = y > onceki && y > 480;
      // Fare açık panelin üstündeyken tekerlek çevrildi: panel çubukla birlikte gider
      if (gizli && !ust.hasAttribute("data-gizli")) {
        window.clearTimeout(sayac.current);
        setFare("disarida");
      }
      ust.toggleAttribute("data-gizli", gizli);
      onceki = y;
    };
    kaydi();
    window.addEventListener("scroll", kaydi, { passive: true });
    return () => window.removeEventListener("scroll", kaydi);
  }, []);

  // Escape açık paneli kapatır. Fareyle açıldıysa odak menüde değildir, o yüzden tuş belgeden dinlenir.
  useEffect(() => {
    const tus = (olay: KeyboardEvent) => {
      const hucre = acilir.current;
      if (olay.key !== "Escape" || !hucre?.matches('[data-fare="acik"], :hover, :focus-within')) return;
      if (hucre.contains(document.activeElement)) hucre.querySelector("a")?.focus();
      setPanelKapali(true);
    };
    document.addEventListener("keydown", tus);
    return () => document.removeEventListener("keydown", tus);
  }, []);

  // Panel kapandıktan sonra farenin uzaklaştığı an. Hücrenin "çıktı" olayına güvenilmez: sayfa geçişi sürerken tarayıcı
  // yerinde duran fareyi de çıkmış sayar, o sırada çekilen fareyi ise bildirmez.
  useEffect(() => {
    if (!panelKapali) return;
    uzaklasti.current = false;
    const oynadi = (olay: MouseEvent) => {
      const r = acilir.current!.getBoundingClientRect();
      const yanda = olay.clientX < r.left || olay.clientX > r.right;
      const altta = olay.clientY < r.top || olay.clientY > r.bottom;
      if (yanda || altta) uzaklasti.current = true;
    };
    const pencereden = () => {
      uzaklasti.current = true;
    };
    document.addEventListener("pointermove", oynadi);
    document.documentElement.addEventListener("pointerleave", pencereden);
    return () => {
      document.removeEventListener("pointermove", oynadi);
      document.documentElement.removeEventListener("pointerleave", pencereden);
    };
  }, [panelKapali]);

  const ac = () => {
    dialog.current?.showModal();
    setAcik(true);
  };
  const kapat = () => dialog.current?.close();

  return (
    <>
      <header ref={kok} data-zemin="koyu" className="ust" onPointerEnter={fanuslariIndir}>
        <nav aria-label="Ana menü" className="ust-izgara">
          <Link href="/" aria-label="fanussoft ana sayfa" className="ust-logo">
            <Logo />
          </Link>

          <ul className="ust-baglar">
            {SAYFALAR.map((s) =>
              s.adres === "/hizmetler" ? (
                <li
                  key={s.adres}
                  ref={acilir}
                  className="ust-acilir"
                  data-kapali={panelKapali || undefined}
                  data-fare={fare}
                  onPointerEnter={(olay) => {
                    const fareyle = olay.pointerType === "mouse";
                    // Kapanmakta olan panel bir an farenin altında kalır: kilit yalnız "Hizmetler" hücresinden girince açılır
                    const hucrede = olay.clientY < olay.currentTarget.getBoundingClientRect().bottom;
                    if (hucrede && (uzaklasti.current || !fareyle)) setPanelKapali(false);
                    if (!fareyle) return;
                    setFare((onceki) => onceki ?? "disarida");
                    fareBeklet("acik", 150);
                  }}
                  onPointerLeave={(olay) => {
                    if (olay.pointerType === "mouse") fareBeklet("disarida", 300);
                  }}
                  // Fareyle basılan bağlantı (orta ve sağ tuş da) odak almasın: panel odakla da açık durur
                  onMouseDown={(olay) => olay.preventDefault()}
                  onClick={(olay) => {
                    if (!(olay.target as Element).closest("a")) return;
                    // Klavyeyle panele girip fareyle tıklayanın odağı da bırakılır
                    if (olay.detail > 0) (document.activeElement as HTMLElement | null)?.blur();
                    setPanelKapali(true);
                  }}
                  onFocus={(olay) => {
                    const disaridan = !olay.currentTarget.contains(olay.relatedTarget);
                    if (disaridan && olay.target.matches(":focus-visible")) setPanelKapali(false);
                  }}
                >
                  <MenuBaglantisi adres={s.adres} className="ust-hucre ust-bag" bilgi={bilgiler[s.adres]}>
                    <span>
                      {s.ad}
                      <CaretDown size={13} weight="bold" aria-hidden="true" />
                    </span>
                  </MenuBaglantisi>
                  <div className="ust-panel">{hizmetler}</div>
                </li>
              ) : (
                <li key={s.adres}>
                  <MenuBaglantisi adres={s.adres} className="ust-hucre ust-bag" bilgi={bilgiler[s.adres]}>
                    <span>{s.ad}</span>
                  </MenuBaglantisi>
                </li>
              ),
            )}
          </ul>

          {iletisim}

          <MenuBaglantisi adres="/iletisim" className="ust-hucre ust-teklif">
            Teklif al
            <ArrowRight size={20} weight="bold" aria-hidden="true" />
          </MenuBaglantisi>
          <button type="button" onClick={ac} aria-haspopup="dialog" aria-expanded={acik} className="ust-hucre ust-ac">
            Menü
          </button>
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
        <div className="menu-govde">
          <div className="menu-bas">
            <Logo />
            <button type="button" onClick={kapat} className="menu-kapat">
              Kapat
            </button>
          </div>
          {pencere}
        </div>
      </dialog>
    </>
  );
}
