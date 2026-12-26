import { ViewTransition } from "react";
import type { Metadata, Viewport } from "next";
import Alt from "@/bilesenler/Alt";
import { IsletmeAdiSaglayici } from "@/bilesenler/IsletmeAdi";
import UstMenu from "@/bilesenler/UstMenu";
import YumusakKaydirma from "@/bilesenler/YumusakKaydirma";
import { HizmetPaneli, MENU_BILGILERI, MenuPenceresi, MenuWhatsapp } from "@/bilesenler/UstMenuIcerik";
import { SITE } from "@/site/ayarlar";
import { YAZI_TIPI_DOSYALARI } from "@/site/yazitipleri";
import { cekirdekVeri, jsonLd, MARKA } from "@/site/seo";
import "./yazitipleri.css";
import "./globals.css";
import "./ust-menu.css";
import "./sahne.css";
import "./bolumler.css";
import "./sayfalar.css";
// Neon teması: bu satır silinirse site mavi hâline döner
import "./neon.css";

// Yazı tipleri kendi sunucumuzdan, küçültülmüş (scripts/yazitipi-uret.py › src/app/yazitipleri.css)

// Sayfaların kendi başlığı, açıklaması ve paylaşım etiketleri src/site/seo.ts › sayfaMetasi ile yazılır.
const { google, bing, yandex } = SITE.dogrulama;
export const metadata: Metadata = {
  metadataBase: new URL(SITE.adres),
  title: { default: SITE.baslik, template: `%s | ${MARKA}` },
  description: SITE.aciklama,
  applicationName: MARKA,
  creator: MARKA,
  publisher: MARKA,
  category: "technology",
  // Büyük görsel önizlemesi ve sınırsız alıntı: aramada ve yapay zekâ özetlerinde daha çok yer
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  verification: {
    ...(google ? { google } : {}),
    ...(yandex ? { yandex } : {}),
    ...(bing ? { other: { "msvalidate.01": bing } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#02040a",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" id="basla">
      <head>
        {/* Yazı tipleri ilk çizimde gerekli: başlık ve iki kalınlıkta metin */}
        {YAZI_TIPI_DOSYALARI.map((dosya) => (
          <link key={dosya} rel="preload" href={dosya} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
      </head>
      <body>
        {/* İşletme ve site: bütün sayfalarda aynı çekirdek (sayfalar kendi düğümlerini ekler) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@graph": cekirdekVeri() }) }}
        />
        <a href="#icerik" className="atla">
          İçeriğe geç
        </a>
        <YumusakKaydirma />
        <IsletmeAdiSaglayici>
          <UstMenu
            bilgiler={MENU_BILGILERI}
            hizmetler={<HizmetPaneli />}
            whatsapp={<MenuWhatsapp />}
            pencere={<MenuPenceresi />}
          />
          {/* Sayfa değişince tarayıcının kendi geçişi (globals.css › sayfa-gecisi) */}
          <ViewTransition default="sayfa-gecisi">{children}</ViewTransition>
          <Alt />
        </IsletmeAdiSaglayici>
      </body>
    </html>
  );
}
