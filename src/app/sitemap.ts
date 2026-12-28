import type { MetadataRoute } from "next";
import { HIZMET_SAYFALARI, REFERANSLAR } from "@/site/icerik";
import { IS_SAYFALARI } from "@/site/isler";
import { REHBER } from "@/site/rehber";
import { SAYFALARIN_GUNCELLENMESI, tamAdres } from "@/site/seo";

/** Bir referansın görselleri (site ekranları ya da mağaza görselleri), tam adresle. */
function referansGorselleri(kodlar: string[]) {
  return REFERANSLAR.filter((r) => kodlar.includes(r.kod)).flatMap((r) =>
    [
      ...(r.masaustu ? [`${r.masaustu}-1440.webp`] : []),
      ...(r.telefon ? [`${r.telefon.yol}-780.webp`] : []),
      ...(r.uygulama ?? []).map((e) => `${e.yol}-616.webp`),
    ].map(tamAdres),
  );
}

/**
 * Site haritası: her sayfa, içeriğinin son değiştiği gün ve sayfadaki görseller (Google Görseller için).
 * Tarih derleme anı değildir: Google lastmod'u ancak doğruysa dikkate alır. priority ve changefreq yazılmaz (Google
 * ikisini de okumuyor).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const butunIsler = REFERANSLAR.map((r) => r.kod);
  const paylasimGorseli = tamAdres("/opengraph-image.png");

  const t = SAYFALARIN_GUNCELLENMESI;
  // Rehber sayfasının tarihi: en son değişen yazı ya da sayfaların kendisi, hangisi yeniyse
  const rehberTarihi = [t, ...REHBER.map((y) => y.guncelleme ?? y.tarih)].sort().at(-1)!;

  const sayfalar: { yol: string; tarih: string; gorseller: string[] }[] = [
    { yol: "/", tarih: t, gorseller: [paylasimGorseli, ...referansGorselleri(butunIsler)] },
    { yol: "/hizmetler", tarih: t, gorseller: [] },
    ...HIZMET_SAYFALARI.map((h) => ({
      yol: `/hizmetler/${h.adres}`,
      tarih: t,
      gorseller: [tamAdres(`/sahne/${h.kod}-1500.webp`), ...referansGorselleri(h.referanslar ?? [])],
    })),
    { yol: "/fiyatlar", tarih: t, gorseller: [] },
    { yol: "/isler", tarih: t, gorseller: referansGorselleri(butunIsler) },
    ...IS_SAYFALARI.map((s) => ({
      yol: `/isler/${s.adres}`,
      tarih: s.guncelleme ?? s.tarih,
      gorseller: [
        ...referansGorselleri([s.kod]),
        ...s.bolumler.flatMap((b) =>
          b.ekran === "menu" || b.ekran === "tasarim-araci" ? [] : [tamAdres(`/isler/yakin/${b.ekran}-1440.webp`)],
        ),
      ],
    })),
    // İletişim sayfasına "Teklif nasıl ilerler?" bölümü eklendi
    { yol: "/iletisim", tarih: "2026-12-24", gorseller: [] },
    { yol: "/rehber", tarih: rehberTarihi, gorseller: [] },
    ...REHBER.map((y) => ({ yol: `/rehber/${y.adres}`, tarih: y.guncelleme ?? y.tarih, gorseller: [] as string[] })),
  ];

  return sayfalar.map((s) => ({
    url: tamAdres(s.yol),
    lastModified: s.tarih,
    ...(s.gorseller.length ? { images: s.gorseller } : {}),
  }));
}
