// İş sayfalarındaki yakın çekimler: yayındaki sitelerin bir parçası (parça sayfası, fiyat kutusu, menü...), yeniden
// boyutlanmış hâlde. Sitelere yalnız ziyaretçi olarak bakılır: sepete eklenmez, form gönderilmez, dosya yüklenmez.
//   npm run yakinlar [ad]
//   public/isler/yakin/<ad>-<en>.avif|webp       bilgisayar (5:4)
//   public/isler/yakin/<ad>-tel-<en>.avif|webp   telefon (390 x 600; menü 390 x 820)
// Boyları ve metinleri kullanan dosya: src/site/isler/ekranlar.ts.
import { mkdirSync } from "node:fs";
import sharp from "sharp";
import { chromeAc, HAM_GORSELLER, KATMANLARI_GIZLE, sekmeAc } from "./ekran.mjs";

const A = "https://ayyildizrobotics.com";
const D = "https://dijitalbaskimerkezim.com";
const E = "https://emrepide.com.tr";
const M = "https://menu.emrepide.com.tr";
const KATALOG = `${A}/arac/sw20-parca-katalogu`;
const TERMOS = `${D}/promosyon/termoslar-ve-mataralar/cunda-500-ml-termos-p620`;

// genis: [kesitin solu, üstü, eni], pencere eni `en`; boyu eninin 0,8'i. tel: telefonda kesitin üst kenarı (telAdres:
// telefonda başka sayfa). `capa`: verilirse üst kenar sayfanın başından değil, bu öğeden ölçülür ("table" ya da
// başlığın ilk sözcükleri). `hazirla`: çekimden önce sayfada çalışır. `ekran`: telefonun kendi ekranı (yapışkan üst
// çubuk yerinde), kesit değil. `pencere` ve `telPencere`: bölümleri ekran boyuna göre açılan sitede pencerenin boyu;
// sayfa hareketi azaltan ziyaretçinin gördüğü hâliyle, sahneler tek ekran.
const CEKIMLER = [
  { ad: "ayyildiz-katalog", adres: KATALOG, en: 1100, genis: [24, 176, 1052], tel: 215 },
  { ad: "ayyildiz-parca", adres: `${KATALOG}/pim/pim-din7-parallel-pin`, en: 1100, genis: [24, 236, 1052], tel: 1316 },
  {
    ad: "ayyildiz-almanca",
    adres: `${A}/de/arac/sw20-parca-katalogu/pim/pim-din7-parallel-pin`,
    telAdres: `${A}/de/arac/sw20-parca-katalogu`,
    en: 1000,
    capa: "table",
    genis: [24, -110, 952],
    tel: 215,
  },
  { ad: "ayyildiz-agirlik", adres: `${A}/arac/metal-agirlik-hesaplama`, en: 1000, genis: [24, 276, 952], tel: 676 },
  {
    ad: "dbm-urun",
    adres: TERMOS,
    en: 1100,
    genis: [20, 236, 1046],
    tel: 905,
    hazirla: `(() => {
      const mavi = [...document.querySelectorAll("button, label")].find((b) => b.textContent.trim() === "Mavi");
      mavi?.click();
    })()`,
  },
  { ad: "dbm-metre", adres: `${D}/urun/dtf-metre`, en: 760, genis: [0, 512, 760], tel: 580 },
  { ad: "dbm-teklif", adres: `${D}/teklif`, en: 1100, genis: [20, 216, 1046], tel: 120 },
  { ad: "emre-site", adres: `${E}/`, en: 1100, pencere: 880, telPencere: 672, genis: [0, 0, 1100], tel: 0 },
  { ad: "emre-lezzet", adres: `${E}/lezzetler`, en: 1100, capa: "Pideler", genis: [24, -40, 1052], tel: -28 },
  {
    ad: "emre-trabzon",
    adres: `${E}/`,
    en: 1100,
    pencere: 880,
    telPencere: 640,
    capa: ".trabzon",
    genis: [0, 0, 1100],
    tel: 0,
  },
  // Menü telefonda açılır: üç kategori, telefonun kendi ekranıyla
  ...["Pideler", "Kiremit", "İçecekler"].map((k, i) => ({
    ad: `emre-menu-${i + 1}`,
    adres: M,
    ekran: true,
    tel: 0,
    hazirla: `(async () => {
      const bas = (ad) => [...document.querySelectorAll("a, button")].find((b) => b.textContent.trim().startsWith(ad)).click();
      bas("Menüyü aç");
      await new Promise((r) => setTimeout(r, 1200));
      bas("${k}");
      await new Promise((r) => setTimeout(r, 1200));
    })()`,
  })),
];

const GENIS = [640, 960, 1440, 2000];
const TEL = [390, 780];
const KLASOR = "public/isler/yakin";
const bekle = (ms) => new Promise((coz) => setTimeout(coz, ms));

async function yaz(png, ad, enler) {
  await Promise.all(
    enler.map(async (en) => {
      const g = sharp(png).resize({ width: en, withoutEnlargement: true });
      await Promise.all([
        g.clone().avif({ quality: 55, effort: 5 }).toFile(`${KLASOR}/${ad}-${en}.avif`),
        g.clone().webp({ quality: 78, effort: 5 }).toFile(`${KLASOR}/${ad}-${en}.webp`),
      ]);
    }),
  );
}

async function cek(port, c, telefon) {
  const s = await sekmeAc(port);
  await s.gonder("Page.enable");
  const js = async (kod) =>
    (await s.gonder("Runtime.evaluate", { expression: kod, awaitPromise: true, returnByValue: true })).result?.value;
  const boyutla = (height) =>
    s.gonder("Emulation.setDeviceMetricsOverride", {
      width: telefon ? 390 : c.en,
      height,
      deviceScaleFactor: 2,
      mobile: telefon,
    });
  const boy = !telefon ? Math.round(c.genis[2] * 0.8) : c.ekran ? 820 : 600;
  const pencere = telefon ? c.telPencere : c.pencere;
  await boyutla(c.ekran ? boy : (pencere ?? 1700));
  if (pencere)
    await s.gonder("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  if (telefon) await s.gonder("Emulation.setTouchEmulationEnabled", { enabled: true });
  const yuklendi = s.olayiBekle("Page.loadEventFired", 15000);
  await s.gonder("Page.navigate", { url: (telefon && c.telAdres) || c.adres });
  await yuklendi;
  await bekle(1200);
  // Tembel yüklenen görseller gelsin
  await js(`(async () => {
    for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 7000); y += 700) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 100));
    }
    scrollTo(0, 0);
  })()`);
  await js(KATMANLARI_GIZLE);
  if (c.hazirla) await js(c.hazirla);
  await bekle(500);
  const capa =
    c.capa && !(telefon && c.telAdres)
      ? await js(`(() => {
          const aranan = ${JSON.stringify(c.capa)};
          const el = aranan === "table" || aranan[0] === "."
            ? document.querySelector("main " + aranan)
            : [...document.querySelectorAll("h1, h2, h3")].find((h) => h.textContent.trim().startsWith(aranan));
          return el ? el.getBoundingClientRect().top + scrollY : null;
        })()`)
      : 0;
  if (capa === null) throw new Error(`"${c.capa}" sayfada yok`);
  const ust = Math.max(0, Math.round(capa + (telefon ? c.tel : c.genis[1])));
  if (c.ekran) await js(`scrollTo(0, ${ust})`);
  // Kesit pencerenin içinde kalsın: yapışkan çubuklar kesitin dışında durur
  else if (!pencere && ust + boy + 160 > 1700) await boyutla(ust + boy + 160);
  // Görünen görseller inene kadar bekle (en çok 8 sn)
  await js(`(async () => {
    const son = Date.now() + 8000;
    const eksik = () => [...document.images].some((g) => {
      const r = g.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight && !(g.complete && g.naturalWidth);
    });
    while (eksik() && Date.now() < son) {
      ${HAM_GORSELLER}
      await new Promise((r) => setTimeout(r, 250));
    }
  })()`);
  await bekle(700);
  const clip = telefon
    ? { x: 0, y: c.ekran ? await js("scrollY") : ust, width: 390, height: boy, scale: 1 }
    : { x: c.genis[0], y: ust, width: c.genis[2], height: boy, scale: 1 };
  const { data } = await s.gonder("Page.captureScreenshot", {
    format: "png",
    clip,
    captureBeyondViewport: Boolean(pencere),
  });
  await s.gonder("Page.close").catch(() => {});
  s.kapat();
  return Buffer.from(data, "base64");
}

const secilen = process.argv[2];
const isler = CEKIMLER.filter((c) => !secilen || c.ad.startsWith(secilen)).flatMap((c) => [
  ...(c.genis ? [[c, false]] : []),
  [c, true],
]);
mkdirSync(KLASOR, { recursive: true });
let hata = 0;
// Üç tarayıcı yan yana, her birinde tek sekme: arkada kalan sekmede sayfa çizilmez, çekim bekler kalır
// Bir çekim 25 saniyede bitmezse yeni tarayıcıyla bir kez daha denenir
const sureyle = (soz, ms) => Promise.race([soz, bekle(ms).then(() => Promise.reject(new Error("süre doldu")))]);
await Promise.all(
  Array.from({ length: Math.min(3, isler.length) }, async () => {
    let chrome = await chromeAc();
    try {
      while (isler.length) {
        const [c, telefon, tekrar] = isler.shift();
        const ad = `${c.ad}${telefon ? " telefon" : ""}`;
        try {
          const resim = await sureyle(cek(chrome.port, c, telefon), 25000);
          await yaz(resim, telefon ? `${c.ad}-tel` : c.ad, telefon ? TEL : GENIS);
          console.log(ad);
        } catch (e) {
          console.error(`${ad}: ${e.message}${tekrar ? "" : ", yeniden deneniyor"}`);
          if (tekrar) hata += 1;
          else isler.push([c, telefon, true]);
          chrome.kapat();
          chrome = await chromeAc();
        }
      }
    } finally {
      chrome.kapat();
    }
  }),
);
process.exit(hata ? 1 : 0);
