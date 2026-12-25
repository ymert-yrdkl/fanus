import { fiyatYaz, KDV_EKI, PAKETLER, type HizmetAdresi } from "@/site/icerik";

/** Hizmetin en düşük paket fiyatı: "₺65.000 +KDV"; birden çok paket varsa ya da fiyat kapsama göre artıyorsa "'dan". */
export default function EnDusukFiyat({ adres, className = "" }: { adres: HizmetAdresi; className?: string }) {
  const paketler = PAKETLER.filter((p) => p.hizmet === adres);
  const fiyatlar = paketler.flatMap((p) => (p.fiyat === null ? [] : [p.fiyat]));
  if (fiyatlar.length === 0) return <span className={`rakam ${className}`}>Teklifle</span>;
  const baslangic = paketler.length > 1 || paketler.some((p) => p.baslangic);
  return (
    <span className={`rakam ${className}`}>
      {fiyatYaz(Math.min(...fiyatlar))}
      {baslangic && "’dan"}
      <small className="kdv">{KDV_EKI}</small>
    </span>
  );
}
