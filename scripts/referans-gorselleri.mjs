// Referans sitelerin gerçek ekran görüntülerini `public/isler/` altına çeker.
//   node scripts/referans-gorselleri.mjs
// Her site için: masaüstü tam sayfa (1440 genişlik, 1,5x: iş sayfasında 1760 piksel eninde durur, bulanık kalmasın) ve
// telefon ilk ekranları (390 genişlik, 2x).
// Çerez bandı ve sohbet balonu gibi sabit katmanlar yalnız görüntüde gizlenir; sitede hiçbir şey kabul edilmez.

import { ekranGoruntusu, KATMANLARI_GIZLE } from "./ekran.mjs";

const SITELER = [
  { ad: "dijitalbaskimerkezim", adres: "https://dijitalbaskimerkezim.com/" },
  { ad: "ayyildizrobotics", adres: "https://ayyildizrobotics.com/" },
  { ad: "emrepide", adres: "https://emrepide.com.tr/" },
  { ad: "emrepide-menu", adres: "https://menu.emrepide.com.tr/" },
  { ad: "nfcqrkartim", adres: "https://nfcqrkartimcom.ahmcloud.com/" },
];

const secilen = process.argv[2];
for (const site of SITELER.filter((s) => !secilen || s.ad === secilen)) {
  const masaustu = await ekranGoruntusu({
    adres: site.adres,
    cikti: `public/isler/${site.ad}-masaustu.webp`,
    genislik: 1440,
    yukseklik: 900,
    olcek: 1.5,
    tam: true,
    enCokYukseklik: 5200,
    bekle: 6000,
    betik: KATMANLARI_GIZLE,
  });
  console.log(masaustu);

  const telefon = await ekranGoruntusu({
    adres: site.adres,
    cikti: `public/isler/${site.ad}-telefon.webp`,
    genislik: 390,
    yukseklik: 844,
    telefon: true,
    tam: true,
    enCokYukseklik: 2600,
    bekle: 6000,
    betik: KATMANLARI_GIZLE,
  });
  console.log(telefon);
}
