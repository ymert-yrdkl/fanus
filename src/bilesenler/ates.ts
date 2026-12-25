/*
  Fanusun içindeki ateş (24 Aralık 2026, Yusuf: düz alev yerine ateş). Küçük bir 2B tuvale her karede piksel piksel
  çizilir, CSS büyütür. Yöntem: damla biçimli bir gövdenin "ısısı" hesaplanır; yukarı akan
  gürültü gövdeyi kıvırır ve üstünü dillere böler; ısı renge çevrilir (kenar mor, gövde mavi, taban beyaz-mavi).

  Yük: WebGL ve görsel yok. Döngü yalnız ateş yanarken döner; kimse dokunmadıysa hiçbir şey çalışmaz.
*/

// Tuval 14 x 18 birimdir (fanus.css › .fanus-ates); bir birim `nokta` piksel
/** Ateşin tabanı: ışık noktasının merkezi, tuvalin üstünden birim olarak. */
const TABAN = 14.67;
/** Dillerin ulaştığı en büyük yükseklik (birim). */
const YUKSEKLIK = 14.2;

/** Isıya göre renk durakları: [ısı, kırmızı, yeşil, mavi]. */
const DURAKLAR = [
  [0, 124, 92, 246],
  [0.14, 84, 82, 243],
  [0.34, 47, 114, 245],
  [0.6, 104, 158, 255],
  [0.9, 205, 222, 255],
  [1.25, 250, 252, 255],
];
const EN_SICAK = 1.25;

/** 256 basamaklı renk tablosu: karede ara renk hesabı yapılmaz. */
function renkTablosu() {
  const tablo = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const isi = (i / 255) * EN_SICAK;
    const ust = Math.max(
      1,
      DURAKLAR.findIndex((d) => d[0] >= isi),
    );
    const [a, b] = [DURAKLAR[ust - 1], DURAKLAR[ust]];
    const oran = (isi - a[0]) / (b[0] - a[0]);
    for (let k = 0; k < 3; k++) tablo[i * 3 + k] = a[k + 1] + (b[k + 1] - a[k + 1]) * oran;
  }
  return tablo;
}

/** Kendini yineleyen 64 x 64'lük rastgele tablo ve aradaki değerleri yumuşatan okuma: 0 ile 1 arası gürültü. */
const gurultuTablosu = Float32Array.from({ length: 64 * 64 }, Math.random);
function gurultu(x: number, y: number) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  let fx = x - x0;
  let fy = y - y0;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  const ust = (y0 & 63) * 64;
  const alt = ((y0 + 1) & 63) * 64;
  const sol = x0 & 63;
  const sag = (x0 + 1) & 63;
  const a = gurultuTablosu[ust + sol] * (1 - fx) + gurultuTablosu[ust + sag] * fx;
  const b = gurultuTablosu[alt + sol] * (1 - fx) + gurultuTablosu[alt + sag] * fx;
  return a * (1 - fy) + b * fy;
}

/** `nokta`: birim başına piksel. 10 → 140 x 180 (karede ~1,2 ms); büyüdükçe keskinleşir, işi karesiyle artar. */
export function atesKur(tuval: HTMLCanvasElement, nokta = 10) {
  const EN = 14 * nokta;
  const BOY = 18 * nokta;
  let c: CanvasRenderingContext2D | null = null;
  let resim: ImageData;
  let renkler: Uint8ClampedArray;
  let guc = 0; // 0 sönük, 1 harlı; hedefe yumuşak gider
  let hedef = 0;
  let ruzgar = 0; // -1 sol, 1 sağ
  let saat = 0;
  let sonZaman = 0;
  let kare = 0;

  const boya = () => {
    const veri = resim.data;
    veri.fill(0);
    const yukseklik = YUKSEKLIK * (0.25 + 0.75 * guc);
    for (let satir = 0; satir < BOY; satir++) {
      const y = (TABAN - satir / nokta) / yukseklik; // 0 taban, 1 uç
      if (y < -0.16 || y > 1) continue;
      const yukari = Math.max(y, 0);
      const genislik = 1.15 * guc * Math.sqrt(Math.min(1, (y + 0.16) / 0.34)) * Math.pow(1 - yukari, 0.38) + 0.001;
      const savrulma = ruzgar * 1.3 * Math.pow(yukari, 1.4);
      const kivrim = 1.4 * Math.pow(yukari, 0.8);
      const ucSonmesi = Math.min(1, (1 - yukari) / 0.2);
      const soguma = yukari * 0.95 + Math.max(0, -y) * 6; // uçta ve ışık noktasının altında soğur
      for (let sutun = 0; sutun < EN; sutun++) {
        const x = (sutun / nokta - 7) / 4 - savrulma;
        if (Math.abs(x) > genislik + kivrim) continue;
        const n1 = gurultu(x * 1.5 + 11, y * 2.6 + saat * 2.4);
        const n2 = gurultu(x * 3.4 + 37, y * 5 + saat * 4);
        const n3 = gurultu(x * 7 + 3, y * 9 + saat * 6.5);
        const kayik = Math.abs(x + (n1 - 0.5) * kivrim + (n2 - 0.5) * 0.6 * yukari) / genislik;
        const oynama = n1 * 0.5 + n2 * 0.33 + n3 * 0.17 - 0.5;
        const isi = (1 - kayik * Math.sqrt(kayik)) * 1.2 - soguma + oynama * 4.4 * (0.1 + yukari);
        if (isi <= 0) continue;
        const renk = Math.min(255, Math.round((isi / EN_SICAK) * 255)) * 3;
        const i = (satir * EN + sutun) * 4;
        veri[i] = renkler[renk];
        veri[i + 1] = renkler[renk + 1];
        veri[i + 2] = renkler[renk + 2];
        veri[i + 3] = 255 * Math.min(1, isi / 0.18) * ucSonmesi;
      }
    }
    c!.putImageData(resim, 0, 0);
  };

  const dongu = (zaman: number) => {
    const sure = sonZaman ? Math.min((zaman - sonZaman) / 1000, 0.05) : 0.016;
    sonZaman = zaman;
    saat -= sure; // gürültü yukarı aksın
    guc += (hedef - guc) * Math.min(1, sure * (hedef ? 9 : 6));
    if (hedef || guc > 0.04) {
      boya();
      kare = requestAnimationFrame(dongu);
    } else {
      c!.clearRect(0, 0, EN, BOY);
      guc = sonZaman = kare = 0;
    }
  };

  return {
    yak() {
      if (!c) {
        tuval.width = EN;
        tuval.height = BOY;
        c = tuval.getContext("2d");
        if (!c) return;
        resim = c.createImageData(EN, BOY);
        renkler = renkTablosu();
      }
      hedef = 1;
      if (!kare) kare = requestAnimationFrame(dongu);
    },
    sondur() {
      hedef = 0;
    },
    ruzgarVer(yeni: number) {
      ruzgar = yeni;
    },
    temizle() {
      cancelAnimationFrame(kare);
      kare = 0;
    },
  };
}
