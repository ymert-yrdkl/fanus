/** Görselin ortasından dik kesimi hangi ekranlarda kullanılır. "dar": başlığın fanusun üstünde durduğu bütün ekranlar
    (sahne.css ile aynı koşul); "telefon": yalnız telefon. Alçak ve geniş yerde dik kesim fanusun kubbesini keser. */
const DIK_KOSUL = {
  dar: "(max-width: 63.99rem), (max-aspect-ratio: 13/10)",
  telefon: "(max-width: 47.99rem)",
};
/** Görsel istenmediğinde yerini tutan saydam nokta */
const BOS = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

const GENIS = [1500, 2250, 3000];
const DIK = [560, 830];
const liste = (ad: string, enler: number[], uzanti: string) =>
  enler.map((en) => `/sahne/${ad}-${en}.${uzanti} ${en}w`).join(", ");

/**
 * Fanus sahnesi (scripts/gorsel-uret.mjs › sahne). Geniş ekranda 3000 x 1120 çizim, dar ekranda ortasından dik kesim.
 * `genis={false}` iken geniş ekranda dosya inmez: ana sayfadaki öbür dört hizmet ancak ilgi görünce yüklenir.
 */
export default function SahneGorseli({
  ad,
  alt,
  oncelikli = false,
  genis = true,
  dik = "dar",
  darBoyut = "118rem",
  onYuklendi,
}: {
  ad: string;
  alt: string;
  oncelikli?: boolean;
  genis?: boolean;
  /** Dik kesimin kullanıldığı ekranlar; "yok": telefonda da yatay çizim */
  dik?: "dar" | "telefon" | "yok";
  /** Yatay çizimin dar ekrandaki eni (yüksekliğinin 2,68 katı) */
  darBoyut?: string;
  onYuklendi?: () => void;
}) {
  const dikBoyut = "max(82vw, calc((100vh - 27rem) * 0.74))";
  const genisBoyut = `(max-width: 63.99rem) ${darBoyut}, (max-aspect-ratio: 13/10) ${darBoyut}, max(100vw, calc((100vh - 8rem) * 2.68))`;
  const kosul = dik === "yok" ? null : DIK_KOSUL[dik];
  return (
    <picture>
      {kosul && <source media={kosul} type="image/avif" srcSet={liste(`${ad}-dik`, DIK, "avif")} sizes={dikBoyut} />}
      {kosul && <source media={kosul} type="image/webp" srcSet={liste(`${ad}-dik`, DIK, "webp")} sizes={dikBoyut} />}
      {genis && <source type="image/avif" srcSet={liste(ad, GENIS, "avif")} sizes={genisBoyut} />}
      {genis && <source type="image/webp" srcSet={liste(ad, GENIS, "webp")} sizes={genisBoyut} />}
      <img
        src={genis ? `/sahne/${ad}-1500.webp` : BOS}
        alt={alt}
        width={3000}
        height={1120}
        decoding="async"
        loading={oncelikli ? "eager" : "lazy"}
        fetchPriority={oncelikli ? "high" : "auto"}
        onLoad={onYuklendi}
      />
    </picture>
  );
}
