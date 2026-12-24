"use client";

import { useEffect, useRef } from "react";
import { atesKur } from "./ates";

/*
  Girişin büyük işareti [ · ] (24 Aralık 2026; ana sayfadaki 3B fanusun yerine). İki köşeli parantez fanusun cam
  duvarları, ortadaki nokta içindeki mavi alevin ışığı (Logo.tsx ile aynı oranlar).

  Yük: WebGL yok, görsel dosya yok. İşaret SVG ve CSS; hareketleri transform ve saydamlık (ekran kartında döner, ana
  iş parçacığını meşgul etmez). Ateş küçük bir 2B tuval (ates.ts), yalnız yanarken çalışır. JavaScript şunları yapar:
  açılış perdesi kalkınca işareti yakar, fareyle üstüne gelince (telefonda dokununca) ateşi harlar, tıklayınca ışık
  halkası atar, fare hızlı geçince rüzgâr estirir. Hareket azaltma tercihinde ve JavaScript yokken işaret durağandır (bütün hareket `.hareket` altında).

  Ölçü: 1 em = parantezin 1 birimi (Logo.tsx'teki 32'lik kutuda). İşaret 18 x 22 em; yazı boyu globals.css'te.
*/

/** Köşeli parantezler, kendi kutularında (çizgi kalınlığı 2,2 birim, kutu çizginin taşan yarısını da kapsar). */
const SOL_PARANTEZ = "M5.5 0H2a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2h3.5";
const SAG_PARANTEZ = "M0 0h3.5a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H0";

function Parantez({ yon }: { yon: "sol" | "sag" }) {
  return (
    <div data-ruzgar-parantez={yon} className={`isaret-parantez isaret-parantez-${yon}`}>
      <div className="isaret-parantez-durum">
        <svg viewBox="-1.1 -1.1 7.7 24.2" fill="none" className="isaret-parantez-cizim">
          <path
            d={yon === "sol" ? SOL_PARANTEZ : SAG_PARANTEZ}
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default function IsikIsareti() {
  const kok = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isaret = kok.current!;
    const html = document.documentElement;
    const hareketAcik = html.classList.contains("hareket");
    const ates = atesKur(isaret.querySelector("canvas")!);
    let sondurmeSayaci = 0;

    // 1) Yanma: masaüstünde açılış perdesi kalkınca (perde yoksa hemen), ateş de kısa bir an parlar. Telefonda CSS
    //    beklemeden yakar; ateş dokununca gelir (sayfa açılırken ek iş olmasın).
    const yak = () => {
      if (isaret.classList.contains("yandi")) return;
      isaret.classList.add("yandi");
      if (!hareketAcik || !window.matchMedia("(min-width: 768px)").matches) return;
      ates.yak();
      sondurmeSayaci = window.setTimeout(ates.sondur, 550);
    };
    if (window.__fanusAcildi || !hareketAcik) yak();
    else window.addEventListener("fanus:acildi", yak, { once: true });
    const emniyet = window.setTimeout(yak, 6000);

    const temizlikler: (() => void)[] = [
      () => window.removeEventListener("fanus:acildi", yak),
      () => window.clearTimeout(emniyet),
      () => window.clearTimeout(sondurmeSayaci),
      () => ates.temizle(),
    ];
    if (!hareketAcik) return () => temizlikler.forEach((t) => t());

    // 2) Ateş: fareyle üstüne gelince harlanır; telefonda dokununca bir süre yanar
    const harla = () => {
      window.clearTimeout(sondurmeSayaci);
      isaret.classList.add("harli");
      ates.yak();
    };
    const sondur = () => {
      isaret.classList.remove("harli");
      ates.sondur();
    };
    const girdi = (e: PointerEvent) => e.pointerType === "mouse" && harla();
    const cikti = (e: PointerEvent) => e.pointerType === "mouse" && sondur();
    const halka = isaret.querySelector<HTMLElement>(".isaret-halka")!;
    const tiklandi = (e: PointerEvent) => {
      // Işık halkası (Web Animations: sınıf oyununa gerek yok)
      halka.animate(
        [
          { transform: "scale(0.5)", opacity: 0.55 },
          { transform: "scale(3.4)", opacity: 0 },
        ],
        { duration: 1100, easing: "cubic-bezier(0.2, 1, 0.3, 1)" },
      );
      if (e.pointerType !== "mouse") {
        harla();
        sondurmeSayaci = window.setTimeout(sondur, 2400);
      }
    };
    isaret.addEventListener("pointerenter", girdi);
    isaret.addEventListener("pointerleave", cikti);
    isaret.addEventListener("pointerdown", tiklandi);
    temizlikler.push(() => {
      isaret.removeEventListener("pointerenter", girdi);
      isaret.removeEventListener("pointerleave", cikti);
      isaret.removeEventListener("pointerdown", tiklandi);
    });

    // 3) Rüzgâr: yalnız fareli cihazda. Fare girişte hızlı geçince ateş rüzgârla savrulur, cam (parantezler) ışığı
    //    korumak için içeri kapanır, sonra durulur. Kare döngüsü yalnız hareket varken döner.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return () => temizlikler.forEach((t) => t());
    }
    const bolum = isaret.closest("section") ?? isaret;
    const isik = isaret.querySelector<HTMLElement>("[data-ruzgar-isik]")!;
    const sol = isaret.querySelector<HTMLElement>('[data-ruzgar-parantez="sol"]')!;
    const sag = isaret.querySelector<HTMLElement>('[data-ruzgar-parantez="sag"]')!;
    let sonX = 0;
    let sonZaman = 0;
    let hedef = 0; // rüzgârın gücü ve yönü (-1 sol, 1 sağ)
    let egim = 0; // o anki esinti, hedefe yaylanarak yaklaşır
    let kare = 0;

    const ciz = () => {
      egim += (hedef - egim) * 0.12;
      hedef *= 0.9;
      const kapanma = Math.min(Math.abs(egim), 1) * 0.7;
      ates.ruzgarVer(egim);
      isik.style.transform = `translateX(${egim * 0.45}em)`;
      sol.style.transform = `translateX(${kapanma}em)`;
      sag.style.transform = `translateX(${-kapanma}em)`;
      if (Math.abs(egim) > 0.003 || Math.abs(hedef) > 0.003) {
        kare = requestAnimationFrame(ciz);
      } else {
        kare = 0;
        ates.ruzgarVer(0);
        for (const oge of [isik, sol, sag]) oge.style.transform = "";
      }
    };
    const fareGecti = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const sure = e.timeStamp - sonZaman;
      if (sonZaman && sure > 0 && sure < 100) {
        const hiz = (e.clientX - sonX) / sure; // piksel / milisaniye
        hedef = Math.max(-1, Math.min(1, hedef + hiz * 0.06));
      }
      sonX = e.clientX;
      sonZaman = e.timeStamp;
      if (!kare) kare = requestAnimationFrame(ciz);
    };
    bolum.addEventListener("pointermove", fareGecti as EventListener, { passive: true });
    temizlikler.push(() => {
      bolum.removeEventListener("pointermove", fareGecti as EventListener);
      cancelAnimationFrame(kare);
    });

    return () => temizlikler.forEach((t) => t());
  }, []);

  return (
    <div ref={kok} aria-hidden="true" className="isaret">
      {/* Kâğıda vuran soluk ışık */}
      <div className="isaret-parilti" />
      <Parantez yon="sol" />
      <Parantez yon="sag" />
      <div data-ruzgar-isik className="isaret-isik">
        <div className="isaret-hale-durum">
          <div className="isaret-hale" />
        </div>
        <div className="isaret-halka" />
        <div className="isaret-cekirdek" />
        <span className="isaret-kivilcim" />
        <span className="isaret-kivilcim" />
        <span className="isaret-kivilcim" />
      </div>
      <canvas className="isaret-ates" />
    </div>
  );
}
