/**
 * Dar ekranda çizimin ortasından alınan kesim ve kullanıldığı ekranlar.
 *   kare  başlığın fanusun üstünde durduğu bütün ekranlar (sahne.css'teki dar düzenin koşulu): alçak kutuda fanusun
 *         kubbesi kesilmez. Ana sayfanın ilk ekranı.
 *   dik   yalnız telefon: fanus ekranın enini kaplar, kutu yüksektir
 *   yok   telefonda da yatay çizim: kutu alçak ve geniş (iletişim sayfası)
 */
const KESIMLER = {
  kare: {
    kosul: "(max-width: 63.99rem), (aspect-ratio < 13/10)",
    enler: [750, 1120],
    boyut: "min(45rem, max(82vw, calc((100vh - 30.5rem) * 1.24)))",
  },
  dik: {
    kosul: "(max-width: 47.99rem)",
    enler: [560, 830],
    boyut: "max(82vw, calc((100vh - 27rem) * 0.74))",
  },
};
/** Görsel istenmediğinde yerini tutan saydam nokta */
const BOS = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

const GENIS = [1500, 2250, 3000];
const UZANTILAR = ["avif", "webp"];
const liste = (ad: string, enler: number[], uzanti: string) =>
  enler.map((en) => `/sahne/${ad}-${en}.${uzanti} ${en}w`).join(", ");

/**
 * Fanus sahnesi (scripts/gorsel-uret.mjs › sahne). Geniş ekranda 3000 x 1120 çizim, dar ekranda ortasından bir kesim.
 * `genis={false}` iken geniş ekranda dosya inmez: ana sayfadaki öbür dört hizmet ancak ilgi görünce yüklenir.
 */
export default function SahneGorseli({
  ad,
  alt,
  oncelikli = false,
  genis = true,
  kesim = "dik",
  darBoyut = "118rem",
  yakin = 1,
  onYuklendi,
}: {
  ad: string;
  alt: string;
  oncelikli?: boolean;
  genis?: boolean;
  kesim?: keyof typeof KESIMLER | "yok";
  /** Yatay çizimin dar ekrandaki eni (yüksekliğinin 2,68 katı) */
  darBoyut?: string;
  /** Geniş ekranda kameranın yaklaşma oranı (CSS ölçeği): görsel o kadar büyük seçilir */
  yakin?: number;
  onYuklendi?: () => void;
}) {
  const genisBoyut = `(max-width: 63.99rem) ${darBoyut}, (aspect-ratio < 13/10) ${darBoyut}, max(${Math.round(100 * yakin)}vw, calc((100vh - 8rem) * ${(2.68 * yakin).toFixed(2)}))`;
  const dar = kesim === "yok" ? null : KESIMLER[kesim];
  return (
    <picture>
      {dar &&
        UZANTILAR.map((uzanti) => (
          <source
            key={uzanti}
            media={dar.kosul}
            type={`image/${uzanti}`}
            srcSet={liste(`${ad}-${kesim}`, dar.enler, uzanti)}
            sizes={dar.boyut}
          />
        ))}
      {genis &&
        UZANTILAR.map((uzanti) => (
          <source key={uzanti} type={`image/${uzanti}`} srcSet={liste(ad, GENIS, uzanti)} sizes={genisBoyut} />
        ))}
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
