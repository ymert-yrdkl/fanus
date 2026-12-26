/*
  fanus işareti, 32x32'lik kutuda: iki köşeli parantez (fanusun iki cam duvarı; aynı zamanda kod) kare bir çerçeve
  kurar, ortada camın içindeki ışık eşkenar dörtgen (Yusuf, 26 Aralık 2026). Klavyeyle yazılışı "[ · ]". Parantezler
  currentColor, ışık markanın rengi; zeminden bağımsızdır. Aynı çizim: src/app/icon.svg.
*/
const CIZGILER = ["M11.45 5.45H5.45V26.55H11.45", "M20.55 5.45H26.55V26.55H20.55"];

export function FanusIsareti({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      {CIZGILER.map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth={2.9} />
      ))}
      <path d="M16 9.4L22.6 16L16 22.6L9.4 16Z" fill="var(--color-isik)" opacity={0.4} className="isaret-hale" />
      <path d="M16 11.9L20.1 16L16 20.1L11.9 16Z" fill="var(--color-isik-koyu)" className="isaret-isik" />
    </svg>
  );
}

/** Yazı: "fanus" zeminin yazı renginde, "soft" düz mavi (Yusuf, 26 Aralık 2026) */
export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <FanusIsareti className="size-8" />
      <span className="baslik text-[1.5rem] leading-none">
        fanus<span className="text-logo">soft</span>
      </span>
    </span>
  );
}
