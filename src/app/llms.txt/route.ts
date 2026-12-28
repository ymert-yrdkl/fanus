// /llms.txt: yapay zekâ aramaları (ChatGPT, Claude, Perplexity, Gemini) için sitenin düz metin özeti
// (llmstxt.org biçimi). Bütün bilgi src/site'tan okunur; sitede ne yazıyorsa burada da o yazar.

import { SITE } from "@/site/ayarlar";
import {
  fiyatYaz,
  HIZMETLER,
  hizmetYolu,
  PAKETLER,
  QR_MENU,
  REFERANSLAR,
  YENILEMEYE_DAHIL,
  YILLIK_YENILEME,
} from "@/site/icerik";
import { MARKA, tamAdres } from "@/site/seo";
import { IS_SAYFALARI } from "@/site/isler";
import { REHBER } from "@/site/rehber";

export const dynamic = "force-static";

export function GET() {
  const paketFiyati = (fiyat: number | null, baslangic?: boolean) =>
    fiyat === null ? "fiyat teklif üzerine" : `${fiyatYaz(fiyat)}${baslangic ? "'dan başlayan" : ""} (+KDV)`;

  const satirlar = [
    `# ${MARKA}`,
    "",
    `> ${SITE.aciklama}`,
    "",
    `${MARKA}, Türkiye'nin her yerindeki işletmelere uzaktan web sitesi, e-ticaret, QR menü, mobil uygulama ve özel yazılım kuran bir yazılım ve teknoloji stüdyosudur. Görüşmeler telefonla ya da görüntülü yapılır. Fiyatlar sitede açıkça yazılıdır ve KDV hariçtir. Adres: ${SITE.adres}`,
    "",
    "## Hizmetler",
    "",
    ...HIZMETLER.map((h) => `- [${h.ad}](${tamAdres(hizmetYolu(h.adres))}): ${h.metin}`),
    "",
    "## Paketler ve fiyatlar",
    "",
    ...PAKETLER.map((p) => `- ${p.ad}: ${paketFiyati(p.fiyat, p.baslangic)}. ${p.ozet}`),
    `- Yıllık yenileme: ${fiyatYaz(YILLIK_YENILEME)} (+KDV). Dahil olanlar: ${YENILEMEYE_DAHIL.join("; ")}.`,
    `- QR menü (${QR_MENU.site}): müşterinin kendi kurduğu ayrı ürün, yılda ${fiyatYaz(QR_MENU.yillik)}'dan başlar (KDV dahil), 5 gün ücretsiz deneme.`,
    `- Bütün paketler: ${tamAdres("/fiyatlar")}`,
    "",
    "## Yayındaki işler",
    "",
    ...REFERANSLAR.map((r) => `- [${r.ad}](${r.adres}) (${r.tur}${r.sehir ? `, ${r.sehir}` : ""}): ${r.ozet}`),
    "",
    "## İşlerin ayrıntılı sayfaları",
    "",
    ...IS_SAYFALARI.map((s) => `- [${s.seoBasligi}](${tamAdres(`/isler/${s.adres}`)}): ${s.aciklama}`),
    "",
    "## Rehber",
    "",
    ...REHBER.map((y) => `- [${y.baslik}](${tamAdres(`/rehber/${y.adres}`)}): ${y.aciklama}`),
    "",
    "## Sayfalar",
    "",
    `- [Ana sayfa](${tamAdres("/")})`,
    `- [Hizmetler](${tamAdres("/hizmetler")}): her hizmetin canlı örneği`,
    `- [Fiyatlar](${tamAdres("/fiyatlar")})`,
    `- [İşler](${tamAdres("/isler")}): yayındaki siteler ve uygulamalar`,
    `- [Rehber](${tamAdres("/rehber")}): web sitesi, e-ticaret, mobil uygulama ve özel yazılım üzerine yazılar`,
    `- [İletişim ve teklif](${tamAdres("/iletisim")})`,
    "",
    "## İletişim",
    "",
    `- E-posta: ${SITE.eposta}`,
    ...SITE.telefonlar.map((t) => `- Telefon ve WhatsApp: ${t}`),
    `- Teklif formu: ${tamAdres("/iletisim")}`,
    "",
  ];

  return new Response(satirlar.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
