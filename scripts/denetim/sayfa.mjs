// Tek sayfanın denetimi: konsol ve ağ hataları, yatay taşma, ekranda olduğu hâlde görünmeyen yazılar, görseller
// (alt metni, bozuk, bulanık), SEO etiketleri ve erişilebilirlik (axe-core). Her bulgu { onem, tur, mesaj, genislik }.

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { bekle } from "./cdp.mjs";

const AXE = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");

/** Headless Chrome'un yazılım çizicisinden gelen, siteyle ilgisi olmayan konsol satırları. */
const GURULTU = [/GL Driver Message/i, /GPU stall/i, /WebGL/i, /swiftshader/i, /Automatic fallback to software/i];

/**
 * Bilerek gizli duran yazılar: kapalı pencere ve açılır panel, seçili olmayan sahnenin tabelası, sırası gelmemiş
 * süreç adımı (ikisi ayrı senaryoda denenir) ve ekran okuyucu metinleri.
 */
const BILEREK_GIZLI = [
  "script, style, noscript, template",
  "dialog:not([open])",
  "details:not([open]) > :not(summary)",
  "[aria-hidden=true]",
  ".sr-only",
  ".ust-panel",
  ".sahne-serit .sahne-figur",
  ".surec-adimlar",
  ".surec-serit",
].join(", ");

/** Ekranda yer kaplayan ama saydam ya da gizli kalan yazılar */
const GORUNMEYEN_YAZILAR = `(() => {
  const sonuc = [];
  const gezgin = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (gezgin.nextNode()) {
    const metin = gezgin.currentNode.textContent.trim();
    if (metin.length < 2) continue;
    const el = gezgin.currentNode.parentElement;
    if (el.closest(${JSON.stringify(BILEREK_GIZLI)})) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight * 0.85) continue;
    let saydam = 1;
    for (let a = el; a; a = a.parentElement) saydam *= Number(getComputedStyle(a).opacity);
    if (getComputedStyle(el).visibility === "hidden" || saydam < 0.1) sonuc.push(el.tagName.toLowerCase() + " «" + metin.slice(0, 40) + "»");
  }
  return sonuc.slice(0, 6);
})()`;

/** Yatay taşma: sayfa ekrandan geniş mi, ekranın dışına taşan görünür öğe var mı */
const TASMA = `(() => {
  const gen = document.documentElement.clientWidth;
  // Ekrana sığan bir atası taşanı kırpıyorsa (hidden/clip) ya da yana kaydırılan bir vitrinse (auto/scroll) taşma değildir
  const kirpan = (el) => {
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const st = getComputedStyle(a);
      if (/(hidden|clip|auto|scroll)/.test(st.overflowX) && a.getBoundingClientRect().right <= gen + 1) return true;
    }
    return false;
  };
  const tasanlar = [...document.querySelectorAll("body *")]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || r.right <= gen + 1) return false;
      const st = getComputedStyle(el);
      if (st.position === "fixed" || st.visibility === "hidden" || Number(st.opacity) === 0) return false;
      if (el.closest("[aria-hidden=true], dialog:not([open]), .ust-panel")) return false;
      return !kirpan(el);
    })
    .slice(0, 5)
    .map((el) => el.tagName.toLowerCase() + "." + String(el.className).split(" ").slice(0, 3).join(".") + " (sağ kenar " + Math.round(el.getBoundingClientRect().right) + "px)");
  // Kutusundan taşan yazı: tek satırlık başlık ve fiyatlar dar ekranda komşusunun üstüne biner
  const tasanYazilar = [...document.querySelectorAll("h1, h2, h3, h4, p, b, span, a, button, td, th, dt, dd")]
    .filter((el) => {
      if (!el.childElementCount && el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0) {
        const st = getComputedStyle(el);
        return st.display !== "inline" && st.overflowX === "visible" && st.visibility !== "hidden" && !el.closest("[aria-hidden=true], dialog:not([open]), .sr-only");
      }
      return false;
    })
    .slice(0, 5)
    .map((el) => el.tagName.toLowerCase() + " «" + el.textContent.trim().slice(0, 40) + "»");
  return { sayfaGenis: document.documentElement.scrollWidth > gen + 1, tasanlar, tasanYazilar };
})()`;

/**
 * Yan yana duran şerit hücreleri: aynı satırdakilerin eni ve yazısının kenara uzaklığı eşit olmalı, yazı hücresinden
 * taşmamalı (geniş ekranda ilk hücrenin payı büyüyüp yazıyı komşusunun üstüne itmişti).
 */
const SERITLER = `(() => {
  const sonuc = [];
  for (const serit of document.querySelectorAll(".sahne-serit, .surec-serit, .sb-serit, .izgara, .tahta")) {
    if (!serit.getClientRects().length) continue;
    const satirlar = new Map();
    for (const hucre of serit.children) {
      const r = hucre.getBoundingClientRect();
      if (!r.width) continue;
      const gezgin = document.createTreeWalker(hucre, NodeFilter.SHOW_TEXT);
      let sol = Infinity;
      let sag = 0;
      while (gezgin.nextNode()) {
        if (!gezgin.currentNode.textContent.trim() || gezgin.currentNode.parentElement.closest(".sahne-figur, .sr-only")) continue;
        const a = document.createRange();
        a.selectNodeContents(gezgin.currentNode);
        const y = a.getBoundingClientRect();
        // Dev fiyatın ₺ işareti, mürekkebi yazılarla hizalansın diye bilerek birkaç piksel solda durur
        const fiyat = gezgin.currentNode.parentElement.closest(".fiyat");
        if (y.width) { sol = fiyat ? sol : Math.min(sol, y.left); sag = Math.max(sag, y.right); }
      }
      if (sol === Infinity) continue;
      const satir = Math.round(r.top);
      satirlar.set(satir, [...(satirlar.get(satir) ?? []), { en: r.width, pay: sol - r.left, bosluk: r.right - sag }]);
    }
    const ad = "." + serit.className.split(" ")[0];
    const fark = (d) => Math.max(...d) - Math.min(...d);
    for (const h of satirlar.values()) {
      if (fark(h.map((x) => x.en)) > 1.5) sonuc.push(ad + " hücrelerinin eni eşit değil: " + h.map((x) => Math.round(x.en)).join(", "));
      if (fark(h.map((x) => x.pay)) > 1.5) sonuc.push(ad + " hücrelerinde yazının sol payı eşit değil: " + h.map((x) => Math.round(x.pay)).join(", "));
      if (h.some((x) => x.bosluk < -1)) sonuc.push(ad + " hücresindeki yazı komşusuna taşıyor");
    }
  }
  return sonuc;
})()`;

/**
 * İçinde bağlantı ya da düğme olan kırpılmış kutu `overflow: clip` olmalı: `hidden` yine bir kaydırma kabıdır, Tab ile
 * gezerken tarayıcı içini kaydırır ve ziyaretçi onu geri alamaz.
 */
const IC_KAYMA = `[...new Set([...document.querySelectorAll("body *")].filter((e) => {
  const s = getComputedStyle(e);
  return [s.overflowX, s.overflowY].includes("hidden") && e.querySelector("a[href], button, input, textarea, summary");
}).map((e) => e.className || e.tagName.toLowerCase()))]`;

/**
 * @param {object} sekme cdp.mjs › sekmeAc
 * @param {string} adres tam adres
 * @param {{ genislikler: number[], seo: boolean, koken: string, asilAdres: string }} secenek Sayfa ilk genişlikte
 *   açılıp baştan sona gezilir; öbür genişliklere yeniden yüklemeden geçilir, yalnız taşma ve görseller denenir.
 */
export async function sayfayiDenetle(sekme, adres, secenek) {
  const bulgular = [];
  let genislik = secenek.genislikler[0];
  const ekle = (onem, tur, mesaj) => bulgular.push({ onem, tur, mesaj, genislik });
  const koken = secenek.koken;
  const yukseklik = (g) => (g < 768 ? 844 : g > 2000 ? 1300 : 900);

  await sekme.gonder("Page.enable");
  await sekme.gonder("Runtime.enable");
  await sekme.gonder("Log.enable");
  await sekme.gonder("Network.enable");
  const istekler = new Map(); // istek kimliği → adres (yüklenemeyen dosyayı adıyla yazmak için)
  const birak = [
    sekme.dinle("Network.requestWillBeSent", (p) => istekler.set(p.requestId, p.request.url)),
    sekme.dinle("Runtime.exceptionThrown", (p) =>
      ekle(
        "hata",
        "JS",
        `Yakalanmamış hata: ${(p.exceptionDetails.exception?.description ?? p.exceptionDetails.text).split("\n")[0]}`,
      ),
    ),
    sekme.dinle("Runtime.consoleAPICalled", (p) => {
      const metin = p.args.map((a) => a.value ?? a.description ?? "").join(" ");
      if (GURULTU.some((g) => g.test(metin))) return;
      if (p.type === "error") ekle("hata", "Konsol", metin.slice(0, 220));
      else if (p.type === "warning") ekle("uyari", "Konsol", metin.slice(0, 220));
    }),
    sekme.dinle("Log.entryAdded", ({ entry }) => {
      if (entry.level !== "error" || GURULTU.some((g) => g.test(entry.text))) return;
      // Ağ hataları ayrıca yazılır; burada yalnız tarayıcının kendi hataları
      if (entry.source === "network") return;
      ekle("hata", "Konsol", entry.text.slice(0, 220));
    }),
    sekme.dinle("Network.responseReceived", ({ response }) => {
      if (response.status >= 400 && response.url.startsWith(koken)) {
        ekle("hata", "Ağ", `${response.status}: ${response.url.replace(koken, "")}`);
      }
    }),
    sekme.dinle("Network.loadingFailed", (p) => {
      const url = istekler.get(p.requestId) ?? p.requestId;
      if (!p.canceled && p.type !== "Ping")
        ekle("hata", "Ağ", `Yüklenemedi (${p.errorText}): ${url.replace(koken, "")}`);
    }),
  ];

  try {
    await sekme.boyut(genislik, yukseklik(genislik));
    await sekme.git(adres);
    await sekme.hazirBekle();
    await bastanSonaGez(sekme, yukseklik(genislik), (yazi) =>
      ekle("hata", "Görünmeyen yazı", `Ekrana girdiği hâlde görünmüyor: ${yazi}`),
    );

    for (genislik of secenek.genislikler) {
      if (genislik !== secenek.genislikler[0]) {
        await sekme.boyut(genislik, yukseklik(genislik));
        await bekle(350);
      }
      const tasma = await sekme.degerlendir(TASMA);
      if (tasma.sayfaGenis) ekle("hata", "Taşma", "Sayfa ekrandan geniş: yana kaydırma çıkıyor");
      tasma.tasanlar.forEach((t) => ekle("hata", "Taşma", `Ekran dışına taşan öğe: ${t}`));
      tasma.tasanYazilar.forEach((t) => ekle("hata", "Taşma", `Kutusundan taşan yazı: ${t}`));
      if (genislik >= 1024) (await sekme.degerlendir(SERITLER)).forEach((s) => ekle("hata", "Şerit", s));
      (await sekme.degerlendir(IC_KAYMA)).forEach((k) => ekle("hata", "İç kayma", `overflow: clip olmalı: ${k}`));
    }
    genislik = secenek.genislikler[0];
    if (secenek.genislikler.length > 1) {
      await sekme.boyut(genislik, yukseklik(genislik));
      await bekle(250);
      // Boy değişince başlayan geçişler bitsin: ana sayfada gizlenen sahnelerin tabelaları 0,55 sn üst üste durur
      await sekme.olanaKadar(
        `document.getAnimations().every((a) => !(a instanceof CSSTransition) || a.playState !== "running")`,
        2000,
      );
    }

    // Görseller: alt metni olmayan, yüklenemeyen, gösterildiği boya göre küçük kalan (bulanık)
    const gorseller = await sekme.degerlendir(`[...document.images].map((i) => {
      const r = i.getBoundingClientRect();
      const st = getComputedStyle(i);
      // srcset'li görselde naturalWidth dosyanın eni değil, ekrana göre küçültülmüş hâlidir; gerçek en dosya adında (-830.avif)
      const en = Number((i.currentSrc.match(/-(\\d+)\\.(avif|webp)$/) ?? [])[1] ?? i.naturalWidth);
      const boy = (en * i.naturalHeight) / i.naturalWidth;
      const olcekler = [r.width / en, r.height / boy];
      const buyutme = (st.objectFit === "cover" ? Math.max(...olcekler) : Math.min(...olcekler)) * devicePixelRatio;
      const ekranda = r.width > 0 && st.visibility !== "hidden";
      return {
        src: i.currentSrc || i.src, alt: i.hasAttribute("alt"), ekranda, buyutme,
        svg: /\\.svg|^data:/.test(i.currentSrc || i.src),
        bozuk: i.complete && i.naturalWidth === 0 && !!i.src && !(i.currentSrc || i.src).startsWith("data:"),
      };
    })`);
    const kisa = (g) => g.src.replace(koken, "").slice(0, 120);
    gorseller.filter((g) => !g.alt).forEach((g) => ekle("hata", "Görsel", `alt metni yok: ${kisa(g)}`));
    gorseller.filter((g) => g.bozuk).forEach((g) => ekle("hata", "Görsel", `Yüklenemedi: ${kisa(g)}`));
    gorseller
      .filter((g) => g.ekranda && !g.bozuk && !g.svg && g.buyutme > 1.4)
      .forEach((g) => ekle("uyari", "Görsel", `Bulanık olabilir, ${g.buyutme.toFixed(1)} kat büyütülüyor: ${kisa(g)}`));

    if (secenek.seo) for (const b of await seoDenetle(sekme, adres, secenek)) bulgular.push({ ...b, genislik });
    for (const b of await erisilebilirlik(sekme)) bulgular.push({ ...b, genislik });

    // Taramada kullanılacak site içi bağlantılar
    const baglantilar = await sekme.degerlendir(`[...document.querySelectorAll("a[href]")].map((a) => a.href)`);
    return { bulgular, baglantilar };
  } finally {
    birak.forEach((b) => b());
  }
}

/** Sayfayı ekran ekran gezer: geç yüklenen görseller insin, ekrana giren her yazı görünsün. */
async function bastanSonaGez(sekme, yukseklik, takildi) {
  const takilanlar = new Set();
  const adim = Math.round(yukseklik * 0.7);
  for (let y = 0; ; y += adim) {
    const toplam = await sekme.degerlendir(
      `(scrollTo({ top: ${y}, behavior: "instant" }), document.documentElement.scrollHeight)`,
    );
    if (y > toplam) break;
    await bekle(140);
    if ((await sekme.degerlendir(GORUNMEYEN_YAZILAR)).length === 0) continue;
    await bekle(1500); // geçişi süren yazı olabilir; bir daha bak
    (await sekme.degerlendir(GORUNMEYEN_YAZILAR)).forEach((g) => takilanlar.add(g));
  }
  takilanlar.forEach(takildi);
  // Görseller insin, sonra başa dön
  await sekme.olanaKadar(`[...document.images].every((i) => i.complete || i.getClientRects().length === 0)`, 6000);
  await sekme.degerlendir(`scrollTo({ top: 0, behavior: "instant" })`);
  await bekle(250);
}

async function seoDenetle(sekme, adres, secenek) {
  const b = [];
  const ekle = (onem, mesaj) => b.push({ onem, tur: "SEO", mesaj });
  const s = await sekme.degerlendir(`(() => {
    const meta = (ad) => document.querySelector('meta[name="' + ad + '"], meta[property="' + ad + '"]')?.content ?? null;
    const jsonld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
      try { const j = JSON.parse(s.textContent); return { tur: j["@type"] ?? (j["@graph"] ? "graph" : null) }; }
      catch (h) { return { hata: String(h).slice(0, 80) }; }
    });
    return {
      baslik: document.title, aciklama: meta("description"), kanonik: document.querySelector('link[rel="canonical"]')?.href ?? null,
      dil: document.documentElement.lang, h1: document.querySelectorAll("h1").length,
      ogBaslik: meta("og:title"), ogAciklama: meta("og:description"), ogGorsel: meta("og:image"), ogAdres: meta("og:url"),
      twitter: meta("twitter:card"), robots: meta("robots"), jsonld,
      basliklar: [...document.querySelectorAll("h1, h2, h3, h4")].filter((h) => !h.closest("dialog")).map((h) => Number(h.tagName[1])),
    };
  })()`);
  const yol = new URL(adres).pathname;
  if (!s.baslik) ekle("hata", "Sayfa başlığı (title) yok");
  else if (s.baslik.length < 25 || s.baslik.length > 65)
    ekle("uyari", `Başlık uzunluğu ${s.baslik.length} (önerilen 25-65): «${s.baslik}»`);
  if (!s.aciklama) ekle("hata", "Meta açıklama yok");
  else if (s.aciklama.length < 70 || s.aciklama.length > 165)
    ekle("uyari", `Açıklama uzunluğu ${s.aciklama.length} (önerilen 70-165)`);
  if (!s.kanonik) ekle("hata", "Kanonik adres yok");
  else if (new URL(s.kanonik).pathname.replace(/\/$/, "") !== yol.replace(/\/$/, ""))
    ekle("hata", `Kanonik adres başka sayfayı gösteriyor: ${s.kanonik}`);
  else if (secenek.asilAdres && !s.kanonik.startsWith(secenek.asilAdres))
    ekle("uyari", `Kanonik adres asıl alan adında değil: ${s.kanonik}`);
  if (s.dil !== "tr") ekle("hata", `html lang "${s.dil}" (tr olmalı)`);
  if (s.h1 !== 1) ekle("hata", `Sayfada ${s.h1} tane h1 var (1 olmalı)`);
  for (const [ad, deger] of [
    ["og:title", s.ogBaslik],
    ["og:description", s.ogAciklama],
    ["og:image", s.ogGorsel],
    ["og:url", s.ogAdres],
    ["twitter:card", s.twitter],
  ]) {
    if (!deger) ekle("uyari", `${ad} yok`);
  }
  if (s.robots && /noindex/i.test(s.robots)) ekle("hata", `Sayfa noindex: ${s.robots}`);
  s.jsonld.filter((j) => j.hata).forEach((j) => ekle("hata", `JSON-LD okunamıyor: ${j.hata}`));
  // Başlık sırası: bir seviye atlanmasın (h2'den h4'e gibi)
  for (let i = 1; i < s.basliklar.length; i++) {
    if (s.basliklar[i] > s.basliklar[i - 1] + 1) {
      ekle("uyari", `Başlık seviyesi atlıyor: h${s.basliklar[i - 1]} → h${s.basliklar[i]}`);
      break;
    }
  }
  return b;
}

async function erisilebilirlik(sekme) {
  await sekme.degerlendir(AXE + ";true");
  const ihlaller = await sekme.degerlendir(`axe.run(document, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
    resultTypes: ["violations"],
  }).then((r) => r.violations.map((v) => ({
    id: v.id, etki: v.impact, yardim: v.help, sayi: v.nodes.length,
    ornek: v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" | "),
  })))`);
  return ihlaller.map((v) => ({
    onem: v.etki === "critical" || v.etki === "serious" ? "hata" : "uyari",
    tur: "Erişilebilirlik",
    mesaj: `${v.id} (${v.etki}, ${v.sayi} öğe): ${v.yardim}. Örnek: ${v.ornek}`,
  }));
}
