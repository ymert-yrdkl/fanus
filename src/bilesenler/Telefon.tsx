import { uluslararasiNumara } from "@/site/ayarlar";

/** Dokununca arayan telefon numarası. Numara satır sonunda bölünmez. */
export default function Telefon({ numara, className = "" }: { numara: string; className?: string }) {
  return (
    <a href={`tel:${uluslararasiNumara(numara)}`} className={`whitespace-nowrap ${className}`}>
      {numara}
    </a>
  );
}
