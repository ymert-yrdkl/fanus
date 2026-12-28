// Referans sitelerin gerçek ekran görüntülerini `public/isler/` altına çeker.
//   node scripts/referans-gorselleri.mjs
// Her site için: masaüstü tam sayfa (1440 genişlik, 1,5x: iş sayfasında 1760 piksel eninde durur, bulanık kalmasın) ve
// telefon ilk ekranları (390 genişlik, 2x).
// Çerez bandı ve sohbet balonu gibi sabit katmanlar yalnız görüntüde gizlenir; sitede hiçbir şey kabul edilmez.

import { ekranGoruntusu, KATMANLARI_GIZLE } from "./ekran.mjs";

const SITELER = [
  { ad: "dijitalbaskimerkezim", adres: "https://dijitalbaskimerkezim.com/" },
  { ad: "ayyildizrobotics", adres: "https://ayyildizrobotics.com/" },
  { ad: "emrepide", adres: "https://emrepide.com.tr/", durgun: true },
  // Menü telefonda açılır: "Menüyü aç"a dokunulmuş hâli, uzun bir telefon ekranında
  {
    ad: "emrepide-menu",
    adres: "https://menu.emrepide.com.tr/",
    yalnizTelefon: true,
    ekranBoyu: 1794,
    ac: `(async () => {
      [...document.querySelectorAll("a, button")].find((b) => b.textContent.trim().startsWith("Menüyü aç")).click();
      await new Promise((r) => setTimeout(r, 1500));
    })()`,
  },
  { ad: "nfcqrkartim", adres: "https://nfcqrkartim.fanussoft.com/" },
];

const secilen = process.argv[2];
for (const site of SITELER.filter((s) => !secilen || s.ad === secilen)) {
  const masaustu =
    !site.yalnizTelefon &&
    (await ekranGoruntusu({
      adres: site.adres,
      cikti: `public/isler/${site.ad}-masaustu.webp`,
      genislik: 1440,
      yukseklik: 900,
      olcek: 1.5,
      tam: true,
      enCokYukseklik: 5200,
      durgun: site.durgun,
      bekle: 6000,
      betik: KATMANLARI_GIZLE,
    }));
  if (masaustu) console.log(masaustu);

  const telefon = await ekranGoruntusu({
    adres: site.adres,
    cikti: `public/isler/${site.ad}-telefon.webp`,
    genislik: 390,
    yukseklik: site.ekranBoyu ?? 844,
    telefon: true,
    tam: !site.ekranBoyu,
    enCokYukseklik: 2600,
    durgun: site.durgun,
    bekle: 6000,
    betik: [KATMANLARI_GIZLE, site.ac].filter(Boolean).join(";"),
  });
  console.log(telefon);
}
