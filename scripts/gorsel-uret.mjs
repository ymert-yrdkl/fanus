// Sitede kullanılan görselleri ekran boylarına göre küçültüp AVIF ve WebP yazar: npm run gorseller [sahne|isler] [ad]
//   kaynak/sahne/*.webp → public/sahne/<ad>-<en>.*       fanus sahnelerinin geniş hâli (3000 x 1120, scripts/cam)
//                         public/sahne/<ad>-dik-<en>.*   dar ekran için ortasından dik kesim (830 x 1120)
//                         public/sahne/<ad>-kare-<en>.*  hizmetler sayfasının ve üst menünün kareleri (1120 x 1120)
//   public/isler/*.webp → public/isler/<ad>-<en>.*       referansların ekran görüntüleri (npm run referanslar)
// Boyları kullanan bileşenler: SahneGorseli.tsx, EkranGorseli.tsx.
import { mkdirSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const [secilen, yalniz] = process.argv.slice(2);

async function yaz(kaynak, klasor, enler, { avif, webp, kirp, kes, ek = "" } = {}) {
  mkdirSync(klasor, { recursive: true });
  const ad = basename(kaynak, extname(kaynak)) + ek;
  const { width, height } = await sharp(kaynak).metadata();
  const satir = await Promise.all(
    enler.map(async (en) => {
      let g = sharp(kaynak);
      // Uzun sayfa görüntüleri: yalnız üstten istenen kadarı (en x kirp)
      if (kirp && height > width * kirp) g = g.extract({ left: 0, top: 0, width, height: Math.round(width * kirp) });
      if (kes) g = g.extract({ left: Math.round((width - kes) / 2), top: 0, width: kes, height });
      g = g.resize({ width: en, withoutEnlargement: true });
      const hedef = join(klasor, `${ad}-${en}`);
      await Promise.all([g.clone().avif(avif).toFile(`${hedef}.avif`), g.clone().webp(webp).toFile(`${hedef}.webp`)]);
      return `${en}: ${["avif", "webp"].map((u) => Math.round(statSync(`${hedef}.${u}`).size / 1024)).join("/")} KB`;
    }),
  );
  console.log(ad.padEnd(32), satir.join("  "));
}

const dosyalar = (klasor, desen) =>
  readdirSync(klasor)
    .filter((d) => desen.test(d) && (!yalniz || d.startsWith(yalniz)))
    .map((d) => join(klasor, d));

if (!secilen || secilen === "sahne") {
  const kalite = { avif: { quality: 64, effort: 5 }, webp: { quality: 84, effort: 5 } };
  for (const d of dosyalar("kaynak/sahne", /\.webp$/)) {
    await yaz(d, "public/sahne", [1500, 2250, 3000], kalite);
    await yaz(d, "public/sahne", [560, 830], { ...kalite, kes: 830, ek: "-dik" });
    // Kare kesim yalnız beş hizmetin: ilk ekran, menü paneli, hizmetler sayfası
    if (!/(bos|plan)\.webp$/.test(d))
      await yaz(d, "public/sahne", [480, 750, 1120], { ...kalite, kes: 1120, ek: "-kare" });
  }
}
if (!secilen || secilen === "isler") {
  const kalite = { avif: { quality: 52, effort: 6 }, webp: { quality: 74, effort: 6 } };
  // Üretilenlerin adı "-<en>" ile biter; yalnız asılları al
  const asil = (d) => !/-\d{3,}\.webp$/.test(d);
  for (const d of dosyalar("public/isler", /-masaustu\.webp$/).filter(asil)) {
    await yaz(d, "public/isler", [720, 1440], { ...kalite, kirp: 2.6 });
    // En büyük boy yalnız kendi sitesinin sayfasında ve sık pikselli ekranda iner
    const { width } = await sharp(d).metadata();
    const hafif = { avif: { quality: 44, effort: 6 }, webp: { quality: 66, effort: 6 } };
    if (width >= 2160) await yaz(d, "public/isler", [2160], { ...hafif, kirp: 2.6 });
  }
  for (const d of dosyalar("public/isler", /-telefon\.webp$/).filter(asil))
    await yaz(d, "public/isler", [390, 780], { ...kalite, kirp: 4.6 });
  for (const d of dosyalar("public/isler", /^patiskor-\d\.webp$/)) await yaz(d, "public/isler", [390, 616], kalite);
}
