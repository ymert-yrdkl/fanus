import { fiyatYaz, PAKETLER, QR_MENU, type HizmetTanitimi } from "@/site/icerik";
import PaketFiyati from "./PaketFiyati";

/** Hizmetin en düşük paket fiyatı; birden çok paket varsa ya da fiyat kapsama göre artıyorsa "'dan". */
export default function EnDusukFiyat({
  adres,
  className = "",
}: {
  adres: HizmetTanitimi["adres"];
  className?: string;
}) {
  // QR menünün fiyatı yıllık ve KDV dahil, öteki paketlerden farklı: eki de ayrı
  if (adres === "qr-menu")
    return (
      <span className={`rakam fiyat fiyat-yillik ${className}`}>
        {fiyatYaz(QR_MENU.yillik)}
        <small className="kdv whitespace-nowrap">/yıl</small>{" "}
        <small className="kdv kdv-dahil whitespace-nowrap">KDV dahil</small>
      </span>
    );
  const paketler = PAKETLER.filter((p) => p.hizmet === adres);
  const fiyatlar = paketler.flatMap((p) => (p.fiyat === null ? [] : [p.fiyat]));
  return (
    <PaketFiyati
      fiyat={fiyatlar.length > 0 ? Math.min(...fiyatlar) : null}
      baslangic={paketler.length > 1 || paketler.some((p) => p.baslangic)}
      className={className}
    />
  );
}
