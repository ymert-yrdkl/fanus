"use client";

import { useEffect, useRef } from "react";

/*
  Girişin büyük işareti [ · ] (24 Aralık 2026; ana sayfadaki 3B fanusun yerine). İki köşeli parantez fanusun cam
  duvarları, ortadaki nokta içindeki mavi alevin ışığı (Logo.tsx ile aynı oranlar).

  Yük: WebGL yok, görsel dosya yok. Çizim SVG ve CSS; bütün hareketler transform ve saydamlık (ekran kartında döner,
  ana iş parçacığını meşgul etmez). JavaScript yalnız şunları yapar: açılış perdesi kalkınca işareti yakar, fareyle
  üstüne gelince (telefonda dokununca) alevi büyütür, tıklayınca ışık halkası atar, fare hızlı geçince rüzgâr
  estirir. Hareket azaltma tercihinde ve JavaScript yokken işaret durağandır (bütün hareket `.hareket` altında).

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

/** Jet alevi: alttan beyaza yakın çekirdek, mavi gövde, mor uç; eksende üç şok elması. */
function Alev() {
  return (
    <svg viewBox="0 0 40 120" className="size-full">
      <defs>
        <linearGradient id="isaret-alev-dis" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="var(--color-isik-koyu)" />
          <stop offset="0.5" stopColor="var(--color-isik-koyu)" />
          <stop offset="0.8" stopColor="var(--color-isik)" stopOpacity="0.8" />
          <stop offset="1" stopColor="var(--color-isik)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="isaret-alev-ic" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#eef3ff" />
          <stop offset="0.55" stopColor="#a9c4ff" />
          <stop offset="1" stopColor="#a9c4ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M20 0C26 28 36 50 36 76C36 96 29 110 20 110C11 110 4 96 4 76C4 50 14 28 20 0Z"
        fill="url(#isaret-alev-dis)"
      />
      <path
        d="M20 28C22 48 27 64 27 83C27 97 24 106 20 106C16 106 13 97 13 83C13 64 18 48 20 28Z"
        fill="url(#isaret-alev-ic)"
      />
      {[60, 76, 90].map((y) => (
        <path key={y} d={`M20 ${y - 4}L22 ${y}L20 ${y + 4}L18 ${y}Z`} fill="#eef3ff" opacity={0.85} />
      ))}
    </svg>
  );
}

export default function IsikIsareti() {
  const kok = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isaret = kok.current!;
    const html = document.documentElement;
    const hareketAcik = html.classList.contains("hareket");

    // 1) Yanma: masaüstünde açılış perdesi kalkınca (perde yoksa hemen). Telefonda CSS beklemeden yakar.
    const yak = () => isaret.classList.add("yandi");
    if (window.__fanusAcildi || !hareketAcik) yak();
    else window.addEventListener("fanus:acildi", yak, { once: true });
    const emniyet = window.setTimeout(yak, 6000);

    const temizlikler: (() => void)[] = [
      () => window.removeEventListener("fanus:acildi", yak),
      () => window.clearTimeout(emniyet),
    ];
    if (!hareketAcik) return () => temizlikler.forEach((t) => t());

    // 2) Alev: fareyle üstüne gelince büyür; telefonda dokununca bir süre yanar
    let sondurmeSayaci = 0;
    const harla = () => isaret.classList.add("harli");
    const sondur = () => isaret.classList.remove("harli");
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
        window.clearTimeout(sondurmeSayaci);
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
      window.clearTimeout(sondurmeSayaci);
    });

    // 3) Rüzgâr: yalnız fareli cihazda. Fare girişte hızlı geçince alev rüzgârla eğilir, cam (parantezler) ışığı
    //    korumak için içeri kapanır, sonra durulur. Kare döngüsü yalnız hareket varken döner.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return () => temizlikler.forEach((t) => t());
    }
    const bolum = isaret.closest("section") ?? isaret;
    const alev = isaret.querySelector<HTMLElement>("[data-ruzgar-alev]")!;
    const isik = isaret.querySelector<HTMLElement>("[data-ruzgar-isik]")!;
    const sol = isaret.querySelector<HTMLElement>('[data-ruzgar-parantez="sol"]')!;
    const sag = isaret.querySelector<HTMLElement>('[data-ruzgar-parantez="sag"]')!;
    let sonX = 0;
    let sonZaman = 0;
    let hedef = 0; // rüzgârın gücü ve yönü (-1 sol, 1 sağ)
    let egim = 0; // alevin o anki eğimi, hedefe yaylanarak yaklaşır
    let kare = 0;

    const ciz = () => {
      egim += (hedef - egim) * 0.12;
      hedef *= 0.9;
      const kapanma = Math.min(Math.abs(egim), 1) * 0.7;
      alev.style.transform = `rotate(${egim * 16}deg)`;
      isik.style.transform = `translateX(${egim * 0.45}em)`;
      sol.style.transform = `translateX(${kapanma}em)`;
      sag.style.transform = `translateX(${-kapanma}em)`;
      if (Math.abs(egim) > 0.003 || Math.abs(hedef) > 0.003) {
        kare = requestAnimationFrame(ciz);
      } else {
        kare = 0;
        for (const oge of [alev, isik, sol, sag]) oge.style.transform = "";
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
      <div data-ruzgar-alev className="isaret-alev">
        <div className="isaret-alev-durum">
          <div className="isaret-alev-titre">
            <Alev />
          </div>
        </div>
      </div>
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
    </div>
  );
}
