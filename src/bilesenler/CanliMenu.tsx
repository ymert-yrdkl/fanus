import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { QR_MENU_ADRESI, qrSvgUret } from "@/site/qr";
import CanliTelefon from "./CanliTelefon";

/** Emre Pide Salonu'nun masadaki menüsü: solda gerçek QR kod, sağda telefon ekranında menünün kendisi. */
export default async function CanliMenu() {
  const kod = await qrSvgUret();
  return (
    <div className="canli">
      <CanliTelefon />
      <div className="canli-yazi">
        <div
          role="img"
          aria-label="Emre Pide Salonu'nun menüsünü açan QR kod"
          className="canli-kod max-lg:hidden"
          dangerouslySetInnerHTML={{ __html: kod }}
        />
        <h3 className="baslik-2 lg:mt-10">Emre Pide Salonu</h3>
        <p className="mt-4 max-w-[30em] text-(length:--text-on) leading-normal text-soluk">
          <span className="max-lg:hidden">Kodu telefonunuzun kamerasıyla okutun; menü tarayıcıda açılır. </span>
          Kategoriler, porsiyon fiyatları ve WhatsApp’tan sipariş düğmesi müşterinin gördüğüyle aynı.
        </p>
        <a
          href={QR_MENU_ADRESI}
          target="_blank"
          rel="noopener"
          className="bag mt-6 inline-flex min-h-11 items-center gap-2 self-start"
        >
          menu.emrepide.com.tr
          <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
