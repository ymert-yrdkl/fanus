// Etkileşim senaryoları: gerçek fare, dokunma ve klavye girdisiyle kullanıcı yolları. Her senaryo bir dizi
// beklenti dener; tutmayan her beklenti bir bulgudur. Yeni bir hata türü yakalandığında buraya senaryo eklenir.

import { bekle } from "./cdp.mjs";

/** Sayfa değişti ve yeni sayfanın başlığı görünür oldu mu (React geçişi bitene kadar bekler)? */
const sayfaAcildi = (sekme, yol) =>
  sekme.olanaKadar(`location.pathname + location.search === ${JSON.stringify(yol)} && !!document.querySelector("h1") &&
    !document.documentElement.matches(":active-view-transition")`);

const adresi = (sekme) => sekme.degerlendir("location.pathname + location.search");
// Açılır panelin görünen oranı (0-1). Panelin kutusu hep tam boydur, görünen kısmı içindeki listenin kırpması belirler;
// kutuya bakan ölçü yanılır.
const PANEL_ORANI = `(() => {
  const panel = document.querySelector(".ust-panel");
  if (getComputedStyle(panel).display === "none") return 0;
  const kirpma = getComputedStyle(panel.firstElementChild).clipPath.match(/(-?[\\d.]+)%/);
  return kirpma ? 1 - parseFloat(kirpma[1]) / 100 : 1;
})()`;
const panelAcildi = (sekme) => sekme.olanaKadar(`${PANEL_ORANI} > 0.5`, 3000);
/** Panel kapandı ve kapalı kaldı mı? */
const panelKapandi = async (sekme) => {
  const kapandi = await sekme.olanaKadar(`${PANEL_ORANI} < 0.02`, 3000);
  await bekle(400);
  return kapandi && sekme.degerlendir(`${PANEL_ORANI} < 0.02`);
};
const seciliPaketler = (sekme) =>
  sekme.degerlendir(
    `[...document.querySelectorAll(".secenek input:checked")].map((i) => i.closest("label").querySelector("b").textContent)`,
  );

export const SENARYOLAR = [
  {
    ad: "Masaüstü menü: Hizmetler'e tıklayınca sayfa açılır, açılır panel yeni sayfada kapalı kalır",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/fiyatlar`);
      await sekme.hazirBekle();
      await sekme.fareyle('header a[href="/hizmetler"]', false);
      beklenti(await panelAcildi(sekme), "Fare üstündeyken açılır panel açılmalı");
      await sekme.fareyle('header a[href="/hizmetler"]');
      beklenti(await sayfaAcildi(sekme, "/hizmetler"), `Hizmetler sayfası açılmalı (açılan: ${await adresi(sekme)})`);
      beklenti(await panelKapandi(sekme), "Yeni sayfada açılır panel kapalı olmalı (fare hâlâ üstünde)");
      beklenti((await sekme.degerlendir("scrollY")) === 0, "Yeni sayfa baştan başlamalı");
    },
  },
  {
    ad: "Tıklayıp fareyi sayfa geçişi sürerken çeken, “Hizmetler”e dönünce paneli ilk gelişte açık bulur",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      const git = (x, y) => sekme.gonder("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
      for (const ara of [30, 150, 400]) {
        await git(700, 850);
        await sekme.git(`${kok}/`);
        await sekme.hazirBekle();
        await sekme.fareyle('header a[href="/hizmetler"]');
        await bekle(ara);
        await git(900, 600);
        await git(905, 640);
        beklenti(await sayfaAcildi(sekme, "/hizmetler"), `Hizmetler sayfası açılmalı (${ara} ms sonra çekilince)`);
        beklenti(await panelKapandi(sekme), `Fare uzaktayken panel kapalı olmalı (${ara} ms)`);
        await sekme.fareyle('header a[href="/hizmetler"]', false);
        beklenti(await panelAcildi(sekme), `Geri gelince panel ilk seferde açılmalı (${ara} ms)`);
      }
    },
  },
  {
    ad: "Açılır menüden hizmet sayfasına gidilir",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/`);
      await sekme.hazirBekle();
      await sekme.fareyle('header a[href="/hizmetler"]', false);
      beklenti(await sekme.olanaKadar(`${PANEL_ORANI} === 1`, 3000), "Panel açılmalı");
      await sekme.fareyle('.ust-panel a[href="/hizmetler/e-ticaret"]');
      beklenti(
        await sayfaAcildi(sekme, "/hizmetler/e-ticaret"),
        `E-ticaret sayfası açılmalı (açılan: ${await adresi(sekme)})`,
      );
      beklenti(await panelKapandi(sekme), "Açılır panel kapanmalı");
    },
  },
  {
    ad: "Üst menüde aynı anda tek kutu yanar: başka hücreye gelince “Teklif al” söner, ayrılınca yeniden yanar",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/`);
      await sekme.hazirBekle();
      const sonuk = `/[/,] 0\\)$/.test(getComputedStyle(document.querySelector(".ust-teklif")).backgroundColor)`;
      beklenti(await sekme.olanaKadar(`!${sonuk}`, 2000), "Dururken “Teklif al” yanmalı");
      await sekme.fareyle('header a[href="/fiyatlar"]', false);
      beklenti(await sekme.olanaKadar(sonuk, 3000), "Fiyatlar'ın üstündeyken “Teklif al” sönmeli");
      await sekme.fareyle("header .ust-teklif", false);
      beklenti(await sekme.olanaKadar(`!${sonuk}`, 3000), "Kendi üstüne gelince “Teklif al” yeniden yanmalı");
    },
  },
  {
    ad: "“Hizmetler” paneli: fare geçerken açılmaz, eğik inerken kapanmaz, başka hücrede durunca ve Escape'le kapanır",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/`);
      await sekme.hazirBekle();
      const git = (x, y) => sekme.gonder("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
      const [x, y] = await sekme.degerlendir(
        `(() => { const k = document.querySelector('header a[href="/hizmetler"]').getBoundingClientRect(); return [k.x + k.width / 2, k.y + k.height / 2]; })()`,
      );
      // Fare "Hizmetler"in üstünden aşağı, sayfaya geçer. Bilgisayar yavaşken iki olayın arası açılabilir: hücrede geçen
      // süre sayfanın kendi saatiyle ölçülür, uzun kaldıysa bu bir "geçiş" değildir ve yeniden denenir.
      await sekme.degerlendir(`(() => {
        const hucre = document.querySelector(".ust-acilir");
        hucre.addEventListener("pointerenter", (o) => { window.__gecis = { giris: o.timeStamp }; });
        hucre.addEventListener("pointerleave", (o) => { window.__gecis.sure = o.timeStamp - window.__gecis.giris; });
        window.__enCok = 0;
        const bak = () => { window.__enCok = Math.max(window.__enCok, ${PANEL_ORANI}); requestAnimationFrame(bak); };
        bak();
      })()`);
      let gecti = false;
      for (let deneme = 0; deneme < 6 && !gecti; deneme++) {
        await sekme.degerlendir("window.__gecis = {}, window.__enCok = 0");
        await Promise.all([git(x, y), git(x, y + 300)]);
        await bekle(400);
        gecti = await sekme.degerlendir("window.__gecis.sure < 70");
        const enCok = await sekme.degerlendir("window.__enCok");
        if (gecti)
          beklenti(enCok < 0.02, `Fare yoldan geçerken panel görünmemeli (en çok %${Math.round(enCok * 100)})`);
        await git(x, 880);
        await bekle(700);
      }
      beklenti(gecti, "Farenin geçişi altı denemede de ölçülemedi");
      await git(x, y);
      beklenti(await panelAcildi(sekme), "Panel üzerinde durunca açılmalı");
      // Yol, yandaki iki hücrenin üstünden geçip panelin son sütununa iner
      for (const [k, dy] of [
        [0.2, 8],
        [0.4, 18],
        [1, 90],
      ])
        await git(x + (1280 - x) * k, y + dy);
      await bekle(500);
      beklenti(
        await sekme.degerlendir(
          `document.querySelector('.ust-panel a[href="/hizmetler/mobil-uygulama"]').matches(":hover")`,
        ),
        "Eğik yolun sonunda son hizmetin üstünde olunmalı",
      );
      await sekme.fareyle('header a[href="/rehber"]', false);
      beklenti(await panelKapandi(sekme), "Başka hücrede durunca panel kapanmalı");
      await git(x, y);
      beklenti(await panelAcildi(sekme), "Panele geri gelince yeniden açılmalı");
      await sekme.tus("Escape", 27);
      beklenti(await panelKapandi(sekme), "Escape fareyle açılan paneli kapatmalı");
    },
  },
  {
    ad: "Açık panel ekranda asılı kalmaz: kaydırınca çubukla gider, sağ tuşla basılan bağlantıdan fare çekilince kapanır",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      const fare = (type, x, y, ek) => sekme.gonder("Input.dispatchMouseEvent", { type, x, y, ...ek });
      const karartma = `getComputedStyle(document.querySelector("header.ust"), "::after").opacity`;
      for (const adim of ["kaydir", "sag-tus"]) {
        await sekme.git(`${kok}/hizmetler/e-ticaret`);
        await sekme.hazirBekle();
        const [x, y] = await sekme.degerlendir(
          `(() => { const k = document.querySelector('header a[href="/hizmetler"]').getBoundingClientRect(); return [k.x + k.width / 2, k.y + k.height / 2]; })()`,
        );
        await fare("mouseMoved", x, y);
        beklenti(await panelAcildi(sekme), `Panel üzerinde durunca açılmalı (${adim})`);
        await fare("mouseMoved", x, y + 150);
        if (adim === "kaydir") {
          for (let i = 0; i < 3; i++)
            await fare("mouseWheel", x, y + 150, { deltaX: 0, deltaY: 300 }).then(() => bekle(120));
        } else {
          for (const tur of ["mousePressed", "mouseReleased"])
            await fare(tur, x, y + 150, { button: "right", clickCount: 1 });
          await fare("mouseMoved", x, 860);
        }
        beklenti(await panelKapandi(sekme), `Panel ekranda asılı kalmamalı (${adim})`);
        beklenti(await sekme.olanaKadar(`${karartma} === "0"`, 2000), `Sayfanın karartması kalkmalı (${adim})`);
      }
    },
  },
  {
    ad: "Menü klavyeyle: önce “içeriğe geç”, sonra açılır panel odakla açılır",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/hizmetler`);
      await sekme.hazirBekle();
      await sekme.tus("Tab", 9);
      const ilk = await sekme.degerlendir(`(() => {
        const r = document.activeElement.getBoundingClientRect();
        return { hedef: document.activeElement.getAttribute("href"), gorunur: r.width > 30 && r.top >= 0 && r.bottom > 10 };
      })()`);
      beklenti(
        ilk.hedef === "#icerik" && ilk.gorunur,
        `İlk odak görünen “içeriğe geç” olmalı (${JSON.stringify(ilk)})`,
      );
      await sekme.tus("Tab", 9); // logo
      await sekme.tus("Tab", 9); // Hizmetler
      beklenti(await panelAcildi(sekme), "Hizmetler odaktayken panel açılmalı");
      await sekme.tus("Tab", 9);
      const icinde = await sekme.degerlendir(`!!document.activeElement.closest(".ust-panel")`);
      beklenti(icinde, "Sekme tuşu panelin içine girmeli");
    },
  },
  {
    ad: "Menü çubuğu aşağı inerken gizlenir, yukarı çıkınca gelir; klavye odağı çubuğun altında kalmaz",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/hizmetler/e-ticaret`);
      await sekme.hazirBekle();
      const ust = `document.querySelector("header.ust").getBoundingClientRect().bottom`;
      const kaydir = (dy) =>
        sekme.gonder("Input.dispatchMouseEvent", { type: "mouseWheel", x: 700, y: 500, deltaX: 0, deltaY: dy });
      for (let i = 0; i < 4; i++) await kaydir(400).then(() => bekle(120));
      beklenti(await sekme.olanaKadar(`${ust} <= 1`, 2000), "Aşağı inerken çubuk gizlenmeli");
      await kaydir(-300);
      beklenti(await sekme.olanaKadar(`${ust} > 40`, 2000), "Yukarı çıkınca çubuk gelmeli");

      // Sayfadaki her bağlantı ve düğmeye klavyeyle gelindiğinde ekranda ve çubuğun dışında görünmeli
      await sekme.degerlendir(`scrollTo({ top: 0, behavior: "instant" })`);
      const kapananlar = [];
      for (let i = 0; i < 60; i++) {
        await sekme.tus("Tab", 9);
        await bekle(30);
        const d = await sekme.degerlendir(`(() => {
          const el = document.activeElement;
          if (!el || el === document.body) return { bitti: true };
          if (el.closest("header, dialog, .atla")) return {};
          const r = el.getBoundingClientRect();
          const ust = document.querySelector("header.ust").getBoundingClientRect().bottom;
          return { kapali: r.bottom <= Math.max(0, ust) + 4 || r.top >= innerHeight - 4, ad: el.textContent.trim().slice(0, 30) };
        })()`);
        if (d.bitti) break;
        if (d.kapali) kapananlar.push(d.ad);
      }
      beklenti(kapananlar.length === 0, `Odaktaki öğe görünmüyor: ${kapananlar.slice(0, 4).join(", ")}`);
    },
  },
  {
    ad: "Klavyeyle gelinen bağlantı kaydırma sahnelerinin arkasında kalmaz: sayfa sonu ve ilk ekran",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      // Odaktaki bağlantının ortasında gerçekten kendisi mi var, yoksa üstünü başka bir bölüm mü örtüyor
      const gorunur = () =>
        sekme.degerlendir(`(() => {
          const oge = document.activeElement;
          const k = oge.getBoundingClientRect();
          const ustteki = document.elementFromPoint(k.x + k.width / 2, k.y + k.height / 2);
          return { ad: oge.textContent.trim().slice(0, 30), gorunur: !!ustteki && (oge.contains(ustteki) || ustteki.contains(oge)) };
        })()`);
      // Verilen seçicinin hemen öncesindeki son bağlantıya odaklanır
      const oncesineOdaklan = (secici) =>
        sekme.degerlendir(`(() => {
          const hedef = document.querySelector(${JSON.stringify(secici)});
          const onceki = [...document.querySelectorAll("a[href], button, summary, input")]
            .filter((o) => o.offsetParent && hedef.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_PRECEDING)
            .at(-1);
          onceki.scrollIntoView({ block: "center", behavior: "instant" });
          onceki.focus({ preventScroll: true });
        })()`);
      for (const yol of ["/", "/fiyatlar"]) {
        await sekme.git(`${kok}${yol}`);
        await sekme.hazirBekle();
        await oncesineOdaklan('[aria-labelledby="cagri-baslik"]');
        for (let k = 0; k < 2; k++) {
          await sekme.tus("Tab", 9);
          await bekle(600);
          const durum = await gorunur();
          beklenti(durum.gorunur, `${yol}: sayfa sonundaki “${durum.ad}” klavyeyle gelince görünmeli`);
        }
      }
      // İlk ekranın son hizmetinden geriye: önce kaidedeki adres, sonra bir önceki hizmet
      await sekme.git(`${kok}/`);
      await sekme.hazirBekle();
      await oncesineOdaklan(".sahne-ana + *");
      for (let k = 0; k < 2; k++) {
        await sekme.tus("Tab", 9, { shift: true });
        await bekle(600);
        const durum = await gorunur();
        beklenti(durum.gorunur, `İlk ekrandaki “${durum.ad}” klavyeyle gelince görünmeli`);
      }
    },
  },
  {
    ad: "Yumuşak kaydırma: tekerlek süzülür, sayfa içi bağlantı yerine oturur, sayfa değişince en üstten başlar",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      const fare = (type, ek = {}) =>
        sekme.gonder("Input.dispatchMouseEvent", { type, x: 700, y: 500, button: "none", ...ek });
      const lenisVar = `document.documentElement.classList.contains("lenis")`;
      await sekme.git(`${kok}/hizmetler`);
      await sekme.hazirBekle();
      beklenti(!(await sekme.degerlendir(lenisVar)), "Fare kıpırdamadan Lenis inmemeli");
      await fare("mouseMoved");
      beklenti(await sekme.olanaKadar(lenisVar, 4000), "Fareyle Lenis başlamalı");

      // Tekerlek: konum ara değerlerden geçer, istenen yere varır
      await sekme.degerlendir(`(() => {
        window.__iz = [];
        const son = performance.now() + 1500;
        const yaz = () => { window.__iz.push(scrollY); if (performance.now() < son) requestAnimationFrame(yaz); };
        requestAnimationFrame(yaz);
      })()`);
      await fare("mouseWheel", { deltaX: 0, deltaY: 600 });
      await bekle(1700);
      const iz = await sekme.degerlendir("window.__iz");
      const ara = new Set(iz.filter((y) => y > 5 && y < 595).map(Math.round)).size;
      beklenti(ara >= 8, `Kayma ara adımlardan geçmeli (ara adım: ${ara})`);
      beklenti(Math.abs(iz.at(-1) - 600) < 5, `600 piksel inmeli (inen: ${Math.round(iz.at(-1))})`);

      // Sayfa içi bağlantı: bölüm üst çubuğun hemen altına gelir
      await sekme.degerlendir(`scrollTo({ top: 0, behavior: "instant" })`);
      await bekle(200);
      await sekme.fareyle('main a[href^="#"]');
      const fark = `(() => {
        const pay = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const bolum = document.getElementById(location.hash.slice(1));
        const kenar = parseFloat(getComputedStyle(bolum).scrollMarginTop) || 0;
        return Math.abs(bolum.getBoundingClientRect().top - pay - kenar);
      })()`;
      beklenti(await sekme.olanaKadar(`!!location.hash && ${fark} < 4`, 5000), "Bağlantı bölümün başına gitmeli");

      // Kayma sürerken başka sayfaya geçilir: yeni sayfa en üstte açılır ve orada kalır
      await fare("mouseWheel", { deltaX: 0, deltaY: 2500 });
      await bekle(80);
      await sekme.degerlendir(`document.querySelector('header a[href="/fiyatlar"]').click()`);
      beklenti(await sayfaAcildi(sekme, "/fiyatlar"), "Fiyatlar sayfası açılmalı");
      await bekle(600);
      const y = await sekme.degerlendir("scrollY");
      beklenti(y < 2, `Yeni sayfa en üstte olmalı (konum: ${Math.round(y)})`);
    },
  },
  {
    ad: "Geri tuşu: önceki sayfa kaldığı yerden açılır",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/isler`);
      await sekme.hazirBekle();
      await sekme.degerlendir(`scrollTo({ top: 1500, behavior: "instant" })`);
      await bekle(300);
      await sekme.degerlendir(`document.querySelector('main a[href^="/isler/"]').click()`);
      beklenti(await sekme.olanaKadar(`location.pathname.startsWith("/isler/")`), "İş sayfası açılmalı");
      await bekle(700);
      await sekme.degerlendir("history.back()");
      beklenti(await sayfaAcildi(sekme, "/isler"), `İşler sayfasına dönülmeli (açılan: ${await adresi(sekme)})`);
      beklenti(await sekme.olanaKadar("Math.abs(scrollY - 1500) < 60", 3000), "Kaldığı yere dönülmeli");
    },
  },
  {
    ad: "Telefon menüsü: açılır, sayfaya gider, kapanır, sayfa kaydırılabilir",
    genislik: 390,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/isler`);
      await sekme.hazirBekle();
      await sekme.fareyle('header button[aria-haspopup="dialog"]');
      beklenti(await sekme.olanaKadar(`document.querySelector("dialog").open`, 2000), "Menü penceresi açılmalı");
      await bekle(500);
      const sigiyor = await sekme.degerlendir(
        `document.querySelector("dialog").scrollWidth <= document.querySelector("dialog").clientWidth + 1`,
      );
      beklenti(sigiyor, "Menü penceresi yana taşmamalı");
      await sekme.fareyle('dialog a[href="/fiyatlar"]');
      beklenti(await sayfaAcildi(sekme, "/fiyatlar"), `Fiyatlar açılmalı (açılan: ${await adresi(sekme)})`);
      beklenti(!(await sekme.degerlendir(`document.querySelector("dialog").open`)), "Menü penceresi kapanmalı");
      await sekme.gonder("Input.synthesizeScrollGesture", { x: 200, y: 600, yDistance: -500, speed: 2000 });
      await bekle(400);
      beklenti((await sekme.degerlendir("scrollY")) > 100, "Sayfa parmakla kaydırılabilmeli");
    },
  },
  {
    ad: "Telefon menüsü Escape ile kapanır, odak menü düğmesine döner",
    genislik: 390,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/`);
      await sekme.hazirBekle();
      await sekme.fareyle('header button[aria-haspopup="dialog"]');
      await sekme.olanaKadar(`document.querySelector("dialog").open`, 2000);
      await sekme.tus("Escape", 27);
      beklenti(await sekme.olanaKadar(`!document.querySelector("dialog").open`, 2000), "Escape menüyü kapatmalı");
      const odak = await sekme.degerlendir(`document.activeElement?.getAttribute("aria-haspopup")`);
      beklenti(odak === "dialog", "Odak menü düğmesine dönmeli");
    },
  },
  {
    ad: "Telefonda büyük başlığın satırları ucu ucuna sığmaz: yazı tipi geç gelince bölünüp altındaki fanusu kaydırmaz",
    genislik: 412,
    async calistir(sekme, kok, beklenti) {
      for (const yol of ["/", "/hizmetler/qr-menu", "/hizmetler/mobil-uygulama"]) {
        await sekme.git(`${kok}${yol}`);
        await sekme.hazirBekle();
        // Her satırın yazısı kutusunun yüzde kaçını kaplıyor?
        const doluluk =
          await sekme.degerlendir(`Math.max(0, ...[...document.querySelectorAll("h1 .sahne-satir")].map((satir) => {
          const yazi = document.createRange();
          yazi.selectNodeContents(satir);
          return (100 * yazi.getBoundingClientRect().width) / satir.clientWidth;
        }))`);
        beklenti(
          doluluk > 0 && doluluk < 97,
          `${yol}: en uzun satır kutusunun %${Math.round(doluluk)} kadarını kaplıyor`,
        );
      }
    },
  },
  {
    ad: "İlk ekran: hizmetin üstüne gelince o işin sahnesi fanusa gelir",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/`);
      await sekme.hazirBekle();
      for (const i of [3, 5, 1]) {
        await sekme.fareyle(`.sahne-oge:nth-child(${i}) .sahne-hucre`, false);
        const geldi = await sekme.olanaKadar(
          `(() => {
            const oge = document.querySelector(".sahne-oge:nth-child(${i})");
            const gorsel = oge.querySelector("img");
            return oge.hasAttribute("data-gorunen") && gorsel.complete && gorsel.naturalWidth > 200 &&
              Number(getComputedStyle(oge.querySelector(".sahne-figur")).opacity) > 0.9;
          })()`,
          6000,
        );
        beklenti(geldi, `${i}. hizmetin sahnesi görünmeli`);
        const kac = await sekme.degerlendir(`document.querySelectorAll(".sahne-oge[data-gorunen]").length`);
        beklenti(kac === 1, `Aynı anda tek sahne görünmeli (görünen: ${kac})`);
      }
    },
  },
  {
    ad: "Süreç sahnesi: kaydırdıkça dört adım sırayla görünür",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/`);
      await sekme.hazirBekle();
      for (let i = 1; i <= 4; i++) {
        await sekme.degerlendir(`(() => {
          const s = document.querySelector(".surec");
          const bas = s.getBoundingClientRect().top + scrollY;
          const yol = s.offsetHeight - innerHeight;
          scrollTo({ top: bas + yol * ${(i - 0.5) / 4}, behavior: "instant" });
        })()`);
        await bekle(300);
        const gorunen = await sekme.degerlendir(`[...document.querySelectorAll(".surec-yazi")].map((y) => {
          const st = getComputedStyle(y);
          return st.visibility === "visible" && Number(st.opacity) > 0.9;
        })`);
        beklenti(
          gorunen[i - 1] && gorunen.filter(Boolean).length === 1,
          `${i}. adımda yalnız ${i}. yazı görünmeli (görünen: ${gorunen.join(", ")})`,
        );
      }
    },
  },
  {
    ad: "Teklif formu: ?paket= ile paket seçili gelir; ad mesaja, WhatsApp ve e-posta bağlantısına, tabelaya girer",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/iletisim?paket=kurumsal`);
      await sekme.hazirBekle();
      const secili = await seciliPaketler(sekme);
      beklenti(
        secili.length === 1 && secili[0].includes("Kurumsal"),
        `Yalnız kurumsal paket seçili gelmeli (seçili: ${secili.join(", ") || "yok"})`,
      );
      await sekme.fareyle("#teklif-ad");
      await sekme.yaz("Deneme Fırın");
      await sekme.fareyle("#teklif-not");
      await sekme.yaz("Üç dilde olsun");
      await bekle(300);
      const m = await sekme.degerlendir(`({
        mesaj: document.querySelector('#teklif-mesaj').textContent,
        whatsapp: decodeURIComponent(document.querySelector('form a[href^="https://wa.me/90"]')?.getAttribute("href") ?? ""),
        eposta: decodeURIComponent(document.querySelector('form a[href^="mailto:"]').getAttribute("href")),
        tabela: document.querySelector(".sahne-tabela").textContent,
      })`);
      beklenti(m.mesaj.includes("Deneme Fırın") && m.mesaj.includes("Üç dilde olsun"), "Ad ve not mesaja girmeli");
      beklenti(m.mesaj.includes("tam paket kurumsal site"), `Paket mesaja girmeli (${m.mesaj})`);
      beklenti(m.eposta.includes("Deneme Fırın") && m.eposta.includes("Üç dilde olsun"), "Ad ve not e-postaya girmeli");
      beklenti(
        m.whatsapp.includes("Deneme Fırın") && m.whatsapp.includes("Üç dilde olsun"),
        "Ad ve not WhatsApp'a girmeli",
      );
      beklenti(m.tabela === "Deneme Fırın", `Tabelada ad görünmeli (görünen: ${m.tabela})`);
      // İkinci paket eklenince ikisi de mesajda olur; seçim kaldırılınca çıkar
      await sekme.fareyle(".secenek:not(:has(input:checked))");
      await bekle(200);
      beklenti((await seciliPaketler(sekme)).length === 2, "İkinci paket de seçilebilmeli");
    },
  },
  {
    ad: "Fiyat düğmesinden teklif formuna: paket seçili, form görünür",
    genislik: 390,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/fiyatlar`);
      await sekme.hazirBekle();
      await sekme.fareyle('a[href="/iletisim?paket=e-ticaret"]');
      beklenti(
        await sayfaAcildi(sekme, "/iletisim?paket=e-ticaret"),
        `Teklif sayfası açılmalı (açılan: ${await adresi(sekme)})`,
      );
      await sekme.olanaKadar(`document.querySelectorAll(".secenek input:checked").length > 0`, 3000);
      const secili = await seciliPaketler(sekme);
      beklenti(
        secili.length === 1 && secili[0].includes("E-ticaret"),
        `E-ticaret seçili gelmeli (seçili: ${secili.join(", ") || "yok"})`,
      );
    },
  },
  {
    ad: "Sorular: aynı anda tek cevap açık kalır",
    genislik: 390,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/`);
      await sekme.hazirBekle();
      const acik = `[...document.querySelectorAll("details.sss")].flatMap((d, i) => (d.open ? [i] : []))`;
      await sekme.fareyle("details.sss:not([open]) summary");
      await bekle(700);
      const once = await sekme.degerlendir(acik);
      beklenti(once.length === 1, `Tek soru açık olmalı (açık: ${once.join(", ")})`);
    },
  },
  {
    ad: "Canlı menü: düğmeye basınca yayındaki menü telefon ekranında açılır",
    genislik: 390,
    async calistir(sekme, kok, beklenti) {
      await sekme.git(`${kok}/hizmetler/qr-menu`);
      await sekme.hazirBekle();
      beklenti(!(await sekme.degerlendir(`!!document.querySelector("iframe")`)), "Basmadan önce dış site yüklenmemeli");
      await sekme.fareyle(".canli-ac button");
      beklenti(await sekme.olanaKadar(`!!document.querySelector(".canli-ekran iframe")`, 3000), "Menü açılmalı");
      const boy = await sekme.degerlendir(
        `(() => { const r = document.querySelector(".canli-ekran iframe").getBoundingClientRect(); return [r.width, r.height]; })()`,
      );
      beklenti(boy[0] > 200 && boy[1] > 400, `Menü telefon ekranını doldurmalı (${boy.map(Math.round).join(" x ")})`);
    },
  },
  {
    ad: "Hareket azaltma tercihi: süreç sabitlenmeden dört adım alt alta, ateş kımıldamaz, her yazı görünür",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      await sekme.gonder("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: "reduce" }],
      });
      await sekme.git(`${kok}/`);
      await sekme.hazirBekle();
      const d = await sekme.degerlendir(`({
        gizli: [...document.querySelectorAll(".surec-yazi")].filter((y) => getComputedStyle(y).visibility !== "visible" || Number(getComputedStyle(y).opacity) < 0.9).length,
        yapiskan: getComputedStyle(document.querySelector(".surec-sahne")).position,
        calisan: document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getTiming().duration > 200).length,
      })`);
      beklenti(d.gizli === 0, `Bütün adımlar görünmeli (gizli: ${d.gizli})`);
      beklenti(d.yapiskan !== "sticky", "Süreç sahnesi sabitlenmemeli");
      beklenti(d.calisan === 0, `Çalışan animasyon olmamalı (çalışan: ${d.calisan})`);
      await sekme.gonder("Input.dispatchMouseEvent", { type: "mouseMoved", x: 600, y: 400, button: "none" });
      await bekle(500);
      const yumusak = await sekme.degerlendir(`document.documentElement.classList.contains("lenis")`);
      beklenti(!yumusak, "Hareket azaltmada yumuşak kaydırma çalışmamalı");
      const ates = await sekme.degerlendir(`(async () => {
        const bekle = (ms) => new Promise((coz) => setTimeout(coz, ms));
        const t = document.querySelector(".sahne-ates");
        t.scrollIntoView({ block: "center", behavior: "instant" });
        await bekle(700);
        const ilk = t.toDataURL();
        const dolu = t.getContext("2d").getImageData(0, 0, t.width, t.height).data.some((v) => v > 0);
        await bekle(300);
        return { dolu, ayni: ilk === t.toDataURL() };
      })()`);
      beklenti(ates.dolu, "Ateş çizilmiş olmalı");
      beklenti(ates.ayni, "Ateş kımıldamamalı");
      await sekme.gonder("Emulation.setEmulatedMedia", { features: [] });
    },
  },
  {
    ad: "JavaScript kapalıyken sayfalar okunur: başlık, fiyat, işler ve sorular yerinde",
    genislik: 390,
    async calistir(sekme, kok, beklenti) {
      await sekme.gonder("Emulation.setScriptExecutionDisabled", { value: true });
      for (const [yol, aranan] of [
        ["/", "65.000"],
        ["/fiyatlar", "45.000"],
        ["/isler/ayyildiz-robotics", "Ayyıldız Robotics"],
        ["/rehber/qr-menu-nedir-nasil-calisir", "QR"],
      ]) {
        await sekme.git(kok + yol);
        await bekle(300);
        const { root } = await sekme.gonder("DOM.getDocument", { depth: 0 });
        const { nodeId } = await sekme.gonder("DOM.querySelector", { nodeId: root.nodeId, selector: "main h1" });
        beklenti(nodeId > 0, `${yol} başlığı olmalı`);
        const { outerHTML } = await sekme.gonder("DOM.getOuterHTML", { nodeId: root.nodeId });
        beklenti(outerHTML.includes(aranan), `${yol} içinde “${aranan}” olmalı`);
        if (nodeId > 0) {
          const { model } = await sekme.gonder("DOM.getBoxModel", { nodeId }).catch(() => ({ model: null }));
          beklenti(!!model && model.width > 100, `${yol} başlığı ekranda yer kaplamalı`);
        }
      }
      await sekme.gonder("Emulation.setScriptExecutionDisabled", { value: false });
    },
  },
  {
    ad: "Eski adresler ve olmayan sayfa: kalıcı yönlenir, 404 Türkçe sayfa gösterir",
    genislik: 1440,
    async calistir(sekme, kok, beklenti) {
      const eski = await fetch(`${kok}/hizmetler/web-otomasyonu`, { redirect: "manual" });
      beklenti(eski.status === 308, `Eski otomasyon adresi 308 dönmeli (gelen: ${eski.status})`);
      beklenti(
        (eski.headers.get("location") ?? "").endsWith("/hizmetler/ozel-yazilim"),
        `Eski adres özel yazılıma gitmeli (gelen: ${eski.headers.get("location")})`,
      );
      for (const yol of ["/olmayan-bir-sayfa", "/isler/olmayan-is", "/rehber/olmayan-yazi", "/hizmetler/olmayan"]) {
        const yanit = await fetch(kok + yol, { redirect: "manual" });
        beklenti(yanit.status === 404, `${yol} 404 dönmeli (gelen: ${yanit.status})`);
        beklenti((await yanit.text()).includes("Aradığınız sayfa yok"), `${yol} Türkçe 404 sayfası göstermeli`);
      }
    },
  },
];

/** Yalnız canlı sitede: diğer alan adları asıl adrese kalıcı yönlenmeli. */
export const yonlendirmeSenaryosu = (asilAdres, digerleri) => ({
  ad: "Yönlendirmeler: www ve eski adresler asıl adrese kalıcı yönlenir",
  genislik: 1440,
  async calistir(sekme, kok, beklenti) {
    for (const adres of digerleri) {
      const yanit = await fetch(`${adres}/fiyatlar`, { redirect: "manual" }).catch(() => null);
      if (!yanit) {
        beklenti(false, `${adres} açılamadı`);
        continue;
      }
      beklenti([301, 308].includes(yanit.status), `${adres} kalıcı yönlenmeli (gelen: ${yanit.status})`);
      beklenti(
        yanit.headers.get("location") === `${asilAdres}/fiyatlar`,
        `${adres} → ${asilAdres}/fiyatlar olmalı (gelen: ${yanit.headers.get("location")})`,
      );
    }
  },
});
