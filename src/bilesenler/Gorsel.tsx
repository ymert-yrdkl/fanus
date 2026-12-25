import type { ImgHTMLAttributes } from "react";

/**
 * Önceden boyutlandırılmış görsel (scripts/gorsel-uret.mjs): dosyalar `<yol>-<en>.avif` ve `.webp`. Tarayıcı ekrana
 * yeten en küçüğünü seçer. Sunucuda görsel işlenmez (next/image'ın iyileştiricisi canlıda bazı görsellerde takılıyordu).
 */
export default function Gorsel({
  yol,
  boylar,
  boyut,
  alt,
  telefon,
  ...ozellikler
}: {
  /** Uzantısız ve boysuz: "/urunler/cicek" */
  yol: string;
  /** Üretilmiş enler (piksel): [120, 240, 480] */
  boylar: readonly number[];
  /** Ekrandaki eni (img `sizes`): "(min-width: 64rem) 20rem, 90vw" */
  boyut: string;
  alt: string;
  /** Telefonda (dar ekranda) kullanılacak başka çekim */
  telefon?: { yol: string; boylar: readonly number[]; boyut: string };
} & Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "sizes" | "alt">) {
  const liste = (y: string, b: readonly number[], uzanti: string) =>
    b.map((en) => `${y}-${en}.${uzanti} ${en}w`).join(", ");
  return (
    <picture>
      {telefon &&
        (["avif", "webp"] as const).map((uzanti) => (
          <source
            key={uzanti}
            media="(max-width: 47.99rem)"
            type={`image/${uzanti}`}
            srcSet={liste(telefon.yol, telefon.boylar, uzanti)}
            sizes={telefon.boyut}
          />
        ))}
      <source type="image/avif" srcSet={liste(yol, boylar, "avif")} sizes={boyut} />
      <img
        src={`${yol}-${boylar.at(-1)}.webp`}
        srcSet={liste(yol, boylar, "webp")}
        sizes={boyut}
        alt={alt}
        decoding="async"
        {...ozellikler}
      />
    </picture>
  );
}
