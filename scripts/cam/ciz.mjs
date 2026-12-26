// Fanus sahnelerini çizer: npm run sahneler [sahne...] [--ornek=900] [--gecis=3]
//   Işın izleme, bu bilgisayarın ekran kartıyla (scripts/cam/sahne.html, WebGL2). Sitede 3B çalışmaz; yalnız çıkan
//   görseller kullanılır. Camın içindekiler yayındaki işlerin gerçek ekranlarıdır (kaynak/sahne/ekranlar/).
//   Sonuç kaynak/sahne/<sahne>.webp (3000 x 1120); ardından boyları üretmek için: npm run gorseller sahne
//   Bir sahne yaklaşık 40 sn sürer (3 geçiş; geçişlerin ortalaması greni azaltır).
import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { sekmeAc } from "../ekran.mjs";

const KOK = fileURLToPath(new URL("../..", import.meta.url));
const CHROME = process.env.CHROME_YOLU ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

// Camın içindeki levhalar: [x, y, z, ekran sırası, en, boy, köşe yarıçapı, kalınlık, dönüş (derece), arkaya yatış,
// ayak yüksekliği, parlaklık]
// Gerçek işin ekranı 1,2 parlaklıkta: 1'de yanındaki beyaz başlıktan sönük kalıyor; 1,3'te sitelerin krem zemini griye
// dönüyor, açık gri kutular siliniyordu (rotus.py 0,9'un üstünü sıkıştırır, ekran bunun altında kalsın).
const ISIK = 1.2;
const BILGISAYAR = (yon, isik = ISIK) => [0.16 * yon, 0.06, -0.34, 0, 1.36, 1.1, 0.02, 0.02, -8 * yon, 3, 0.03, isik];
const TELEFON = (yon, isik = ISIK) => [-0.98 * yon, 0.03, 0.66, 1, 0.4, 0.86, 0.07, 0.018, 18 * yon, 3, 0.03, isik];

/** ufuk: arka ışığın rengi; serit: camın kenarındaki yansıma; gece: köşelerin karanlığı */
const SAHNELER = {
  eticaret: { ufuk: "2a63ff", serit: "9fc0ff", gece: "02040a", levhalar: [BILGISAYAR(1), TELEFON(1)] },
  // Açık mavi: daha açığı ufka denk gelen küçük beyaz yazıyı okunmaz yapıyor (kontrast 4,5'in altı)
  kurumsal: { ufuk: "4681f0", serit: "e2edff", gece: "02050c", levhalar: [BILGISAYAR(-1), TELEFON(-1)] },
  qrmenu: {
    ufuk: "2440ff",
    serit: "c3bcff",
    gece: "03030c",
    ekranlar: ["qrmenu-masaustu", "qrmenu-telefon", "qrmenu-stand"],
    levhalar: [
      [0.12, 0.06, -0.46, 0, 1.34, 1.085, 0.02, 0.02, -6, 3, 0.03, ISIK],
      [-0.78, 0.03, 0.62, 1, 0.43, 0.925, 0.07, 0.018, 16, 3, 0.03, ISIK],
      [0.92, 0.03, 0.8, 2, 0.34, 0.443, 0.02, 0, -20, 8, 0.02, 0.92],
    ],
  },
  otomasyon: { ufuk: "128cff", serit: "b8dcff", gece: "02050b", levhalar: [BILGISAYAR(1), TELEFON(1)] },
  mobil: {
    ufuk: "4a4aff",
    serit: "d6c6ff",
    gece: "05030c",
    ekranlar: ["mobil-1", "mobil-2", "mobil-3"],
    levhalar: [
      [0, 0.03, 0.42, 0, 0.52, 1.125, 0.08, 0.02, 0, 3, 0.03, ISIK],
      [-1, 0.03, -0.22, 1, 0.47, 1.015, 0.075, 0.02, 26, 3, 0.03, ISIK],
      [1, 0.03, -0.22, 2, 0.47, 1.015, 0.075, 0.02, -26, 3, 0.03, ISIK],
    ],
  },
  // Taslak bilerek daha sönük: süreçte ardından gelen gerçek site parlayarak açılır
  plan: { ufuk: "2a63ff", serit: "9fc0ff", gece: "02040a", levhalar: [BILGISAYAR(1, 1), TELEFON(1, 1)] },
  bos: { ufuk: "2a63ff", serit: "9fc0ff", gece: "02040a", ekranlar: [], levhalar: [] },
};

const secenek = (ad, varsayilan) =>
  Number(process.argv.find((a) => a.startsWith(`--${ad}=`))?.split("=")[1] ?? varsayilan);
const ornek = secenek("ornek", 900);
const gecis = secenek("gecis", 3);
const istenen = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const adlar = istenen.length ? istenen : Object.keys(SAHNELER);

const bekle = (ms) => new Promise((coz) => setTimeout(coz, ms));
const TURLER = { ".html": "text/html", ".webp": "image/webp" };
const sunucu = createServer((istek, cevap) => {
  const dosya = join(KOK, decodeURIComponent(new URL(istek.url, "http://x").pathname));
  if (!existsSync(dosya)) return cevap.writeHead(404).end();
  cevap
    .writeHead(200, { "content-type": TURLER[extname(dosya)] ?? "application/octet-stream" })
    .end(readFileSync(dosya));
});
await new Promise((coz) => sunucu.listen(0, "127.0.0.1", coz));

const gecici = mkdtempSync(join(tmpdir(), "fanus-cam-"));
const port = 9700 + Math.floor(Math.random() * 140);
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${join(gecici, "profil")}`,
    "--no-first-run",
    "--force-color-profile=srgb",
    "--enable-gpu",
    "--ignore-gpu-blocklist",
    ...(process.platform === "win32" ? ["--use-angle=d3d11"] : []),
    "about:blank",
  ],
  { stdio: "ignore" },
);

/** Bir geçişi çizer; 16 bitlik ışığı iki PNG'ye (yüksek ve düşük bayt) böler */
async function gec(ad, tohum) {
  const { ufuk, serit, gece, levhalar, ekranlar = [`${ad}-masaustu`, `${ad}-telefon`] } = SAHNELER[ad];
  const sorgu = new URLSearchParams({
    g: 3000,
    y: 1120,
    ornek,
    zoom: 5.75,
    baky: 1.62,
    egim: 4,
    sahne: 0,
    pencere: 6,
    puruz: 0.035,
    zemin: "05080f",
    ekran: ekranlar.join(","),
    alet: JSON.stringify(levhalar),
    ufuk,
    serit,
    gece,
    parilti: "0.44,0.10,0.95,-0.005",
    tohum,
  });
  const sekme = await sekmeAc(port);
  await sekme.gonder("Page.navigate", {
    url: `http://127.0.0.1:${sunucu.address().port}/scripts/cam/sahne.html?${sorgu}`,
  });
  const son = Date.now() + 120_000;
  while (Date.now() < son) {
    await bekle(300);
    const { result } = await sekme.gonder("Runtime.evaluate", {
      expression: "window.__hata ? { hata: window.__hata } : (window.__sonuc ?? null)",
      returnByValue: true,
    });
    const sonuc = result?.value;
    if (!sonuc) continue;
    if (!sonuc.png) throw new Error(`${ad}: ${sonuc.hata}`);
    const yaz = (ek, veri) =>
      writeFileSync(join(gecici, `${ad}-${tohum}-${ek}.png`), Buffer.from(veri.split(",")[1], "base64"));
    yaz("y", sonuc.png);
    yaz("d", sonuc.png2);
    sekme.kapat?.();
    return;
  }
  throw new Error(`${ad}: süre doldu`);
}

try {
  for (let i = 0; i < 50; i++) {
    if (
      await fetch(`http://127.0.0.1:${port}/json/version`).then(
        () => true,
        () => false,
      )
    )
      break;
    await bekle(200);
  }
  for (const ad of adlar) {
    if (!SAHNELER[ad]) throw new Error(`Sahne yok: ${ad}. Olanlar: ${Object.keys(SAHNELER).join(", ")}`);
    const basla = Date.now();
    for (let tohum = 1; tohum <= gecis; tohum++) await gec(ad, tohum);
    const { status, stderr } = spawnSync(
      "python",
      [join(KOK, "scripts/cam/rotus.py"), join(gecici, ad), join(KOK, "kaynak/sahne", `${ad}.webp`)],
      { encoding: "utf8" },
    );
    if (status !== 0) throw new Error(stderr);
    console.log(ad.padEnd(12), `${Math.round((Date.now() - basla) / 1000)} sn`);
  }
} finally {
  chrome.kill();
  sunucu.close();
  await bekle(500);
  rmSync(gecici, { recursive: true, force: true, maxRetries: 5 });
}
