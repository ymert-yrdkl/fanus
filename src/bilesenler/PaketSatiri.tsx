import Link from "next/link";
import { fiyatYaz, KDV_EKI, type Paket } from "@/site/icerik";
import { dugmeSinifi } from "./dugme";

/** Bir paket: solda ad ve büyük fiyat, ortada içindekiler, sağda pakette olmayanlar ya da fiyatı artıranlar. */
export default function PaketSatiri({
  paket,
  detayLinki = false,
}: {
  paket: Paket;
  /** Hizmet sayfasına bağlantı (hizmet sayfasının kendisinde yok) */
  detayLinki?: boolean;
}) {
  return (
    <article id={paket.kod} aria-labelledby={`paket-${paket.kod}`} className="paket">
      <div className="paket-ana">
        <h3 id={`paket-${paket.kod}`} className="baslik-3">
          {paket.ad}
        </h3>
        <p className="mt-2 max-w-[32em] text-soluk">{paket.ozet}</p>
        <p className="rakam paket-fiyat">
          {paket.fiyat === null ? (
            "Teklifle"
          ) : (
            <>
              {fiyatYaz(paket.fiyat)}
              {paket.baslangic && "’dan"}
              <small className="kdv">{KDV_EKI}</small>
            </>
          )}
        </p>
        <p className="paket-alt mb-8">
          {paket.yenileme === null ? (
            "Görüşmeden sonra yazılı kapsam ve fiyat."
          ) : (
            <>
              Yıllık yenileme{" "}
              <b className="whitespace-nowrap">
                {fiyatYaz(paket.yenileme)} {KDV_EKI}
              </b>
            </>
          )}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={`/iletisim?paket=${paket.kod}`} className={dugmeSinifi.dolu}>
            Bu paketle başla
          </Link>
          {detayLinki && (
            <Link href={`/hizmetler/${paket.hizmet}`} className="bag inline-flex min-h-11 items-center">
              Ayrıntılar
            </Link>
          )}
        </div>
      </div>
      <div>
        <h4 className="font-semibold">Pakette olanlar</h4>
        <ul className="liste mt-5">
          {paket.maddeler.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
      <div>
        {paket.disinda && (
          <>
            <h4 className="font-semibold">{paket.disinda.baslik}</h4>
            <ul className="liste liste-bos mt-5 text-soluk">
              {paket.disinda.maddeler.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </article>
  );
}
