import { fiyatYaz, KDV_EKI, type Paket } from "@/site/icerik";

/** Paketin fiyatı: "₺65.000 +KDV", "₺9.999'dan +KDV" ya da "Teklifle". Ek, rakamdan küçük yazılır; `fiyat` sınıfı yalnız
    yazılı fiyatta (neon.css onu yakar). */
export default function PaketFiyati({
  fiyat,
  baslangic = false,
  className = "",
}: Pick<Paket, "fiyat" | "baslangic"> & { className?: string }) {
  if (fiyat === null) return <span className={`rakam ${className}`}>Teklifle</span>;
  return (
    <span className={`rakam fiyat ${className}`}>
      {fiyatYaz(fiyat)}
      {baslangic && <small className="fiyat-ek">’dan</small>}
      <small className="kdv">{KDV_EKI}</small>
    </span>
  );
}
