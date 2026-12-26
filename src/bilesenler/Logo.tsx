/*
  fanus işareti: iki köşeli parantez (fanusun iki cam duvarı; aynı zamanda kod) kare bir çerçeve kurar, ortada camın
  içindeki ışık eşkenar dörtgen (Yusuf, 26 Aralık 2026). Klavyeyle yazılışı "[ · ]". Parantezler currentColor, ışık
  markanın rengi; zeminden bağımsızdır. Kutunun kenarı parantezin dış kenarıdır: 24 ve 32 pikselde duvar tam 3 ve 4
  piksele oturur, kenarı bulanmaz. Sekme simgesi (src/app/icon.svg) aynı çizimin etrafı boşluklu hâli.
*/
const CIZGILER = ["M11.5 5.5H5.5V26.5H11.5", "M20.5 5.5H26.5V26.5H20.5"];

export function FanusIsareti({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="4 4 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      {CIZGILER.map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth={3} />
      ))}
      <path d="M16 9.4L22.6 16L16 22.6L9.4 16Z" fill="var(--color-isik)" opacity={0.4} className="isaret-hale" />
      <path d="M16 11.9L20.1 16L16 20.1L11.9 16Z" fill="var(--color-isik-koyu)" className="isaret-isik" />
    </svg>
  );
}

/** Yazı: "fanus" zeminin yazı renginde, "soft" düz mavi (Yusuf, 26 Aralık 2026) */
export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <FanusIsareti />
      <span className="baslik text-[1.5rem]">
        fanus<span className="text-logo">soft</span>
      </span>
    </span>
  );
}
