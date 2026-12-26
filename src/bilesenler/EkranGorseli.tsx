import Gorsel from "./Gorsel";

// Boylar scripts/gorsel-uret.mjs ile aynı. Uzun sayfa görüntüleri üstten kesilmiştir (masaüstü eninin 2,6 katı,
// telefon 4,6 katı).
const BICIMLER = {
  masaustu: { boylar: [720, 1440, 2160], en: 1440, boy: 3744 },
  telefon: { boylar: [390, 780], en: 780, boy: 3588 },
  uygulama: { boylar: [390, 616], en: 616, boy: 1334 },
  arac: { boylar: [720, 1440], en: 1440, boy: 1160 },
  aracTelefon: { boylar: [390, 780], en: 780, boy: 1688 },
  menu: { boylar: [390, 780], en: 780, boy: 1640 },
} as const;

/** Bir referansın ekran görüntüsü: sitenin masaüstü ya da telefon hâli, mobil uygulamanın mağaza ekranı. */
export default function EkranGorseli({
  bicim,
  yol,
  boyut,
  alt,
  className,
}: {
  bicim: keyof typeof BICIMLER;
  yol: string;
  /** Ekrandaki eni (img `sizes`) */
  boyut: string;
  alt: string;
  className?: string;
}) {
  const { boylar, en, boy } = BICIMLER[bicim];
  return (
    <Gorsel
      yol={yol}
      boylar={boylar}
      boyut={boyut}
      alt={alt}
      width={en}
      height={boy}
      loading="lazy"
      className={className}
    />
  );
}
