import QRCode from "qrcode";
import { QR_MENU_ADRESI } from "./qr-adres";

export { QR_MENU_ADRESI };

/** Derleme anında SVG olarak üretilir (sunucu bileşenlerinde kullanılır). */
export function qrSvgUret(adres = QR_MENU_ADRESI) {
  return QRCode.toString(adres, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#070b16", light: "#00000000" },
  });
}
