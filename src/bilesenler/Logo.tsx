/*
  fanus işareti, 32x32'lik kutuda: [ · ] — iki köşeli parantez (fanusun iki cam duvarı; aynı zamanda kod) ve ortada
  camın içindeki ışık. Klavyeyle yazılışı "[ · ]". Parantezler currentColor, nokta markanın ışık rengi; zeminden
  bağımsızdır.
*/
const CIZGILER = ["M12.5 5H7V27H12.5", "M19.5 5H25V27H19.5"];

export function FanusIsareti({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      {CIZGILER.map((d) => (
        <path key={d} d={d} stroke="currentColor" strokeWidth={2.9} />
      ))}
      <circle cx={16} cy={16} r={5} fill="var(--color-isik)" opacity={0.4} className="isaret-hale" />
      <circle cx={16} cy={16} r={2.9} fill="var(--color-isik-koyu)" className="isaret-isik" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <FanusIsareti className="size-8" />
      <span className="baslik text-[1.5rem] leading-none">
        fanus<span className="text-soluk">soft</span>
      </span>
    </span>
  );
}
