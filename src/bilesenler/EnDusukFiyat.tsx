import { PAKETLER, type HizmetAdresi } from "@/site/icerik";
import PaketFiyati from "./PaketFiyati";

/** Hizmetin en düşük paket fiyatı; birden çok paket varsa ya da fiyat kapsama göre artıyorsa "'dan". */
export default function EnDusukFiyat({ adres, className }: { adres: HizmetAdresi; className?: string }) {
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
