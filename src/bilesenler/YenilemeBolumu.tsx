import { fiyatYaz, KDV_EKI, YENILEMEYE_DAHIL, YILLIK_YENILEME } from "@/site/icerik";

/** Yıllık yenileme: rakam ve içindekiler, gece zeminde altı kutu. */
export default function YenilemeBolumu() {
  return (
    <section
      id="yenileme"
      data-zemin="koyu"
      aria-labelledby="yenileme-baslik"
      className="pt-[clamp(4.5rem,8.5vw,9.5rem)]"
    >
      <div className="kap bas">
        <h2 id="yenileme-baslik">
          <span className="sb-ust">Yıllık yenileme</span>{" "}
          <span className="rakam block text-[clamp(min(4rem,16.5vw),11vw,12.5rem)]">
            {fiyatYaz(YILLIK_YENILEME)}
            <small className="kdv text-[max(0.16em,1rem)]!">{KDV_EKI}</small>
          </span>
        </h2>
        <p className="on-yazi">
          Site yayına girdikten sonra her yıl ödenir. Site, mağaza ve QR menü paketlerinde aynıdır, özel yazılım ve
          mobil uygulamada teklifte yazar. Siteniz yayında kaldığı sürece güncel ve güvende kalır.
        </p>
      </div>
      <ul className="izgara izgara-3 mt-10 md:mt-16">
        {YENILEMEYE_DAHIL.map((m) => (
          <li key={m} className="baslik-3 max-md:py-5 md:min-h-[11rem]">
            {m}
          </li>
        ))}
      </ul>
    </section>
  );
}
