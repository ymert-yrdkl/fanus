"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { barkodHazirla, desiHesapla, kdvHesapla, pazaryeriHesapla, sayiOku, type Barkod } from "@/site/hesap";
import type { AracKodu } from "@/site/rehber";
import { dugmeSinifi } from "./dugme";

const lira = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" });
const sayi = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });

function Girdi({
  ad,
  not,
  deger,
  yaz,
  metin = false,
}: {
  ad: string;
  not?: string;
  deger: string;
  yaz: (deger: string) => void;
  /** Sayı değil serbest yazı */
  metin?: boolean;
}) {
  const id = useId();
  const hatali = !metin && deger.trim() !== "" && sayiOku(deger) === null;
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {ad}
      </label>
      <input
        id={id}
        type="text"
        inputMode={metin ? "text" : "decimal"}
        autoComplete="off"
        value={deger}
        aria-invalid={hatali || undefined}
        aria-describedby={not || hatali ? `${id}-not` : undefined}
        onChange={(olay) => yaz(olay.target.value)}
        className="alan mt-2"
      />
      {(not || hatali) && (
        <p id={`${id}-not`} className="arac-not">
          {hatali ? "Yalnız sayı yazın, örneğin 1.250,50" : not}
        </p>
      )}
    </div>
  );
}

function Secim<T extends string>({
  ad,
  secenekler,
  deger,
  sec,
}: {
  ad: string;
  secenekler: [T, string][];
  deger: T;
  sec: (deger: T) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {ad}
      </label>
      <select id={id} value={deger} onChange={(olay) => sec(olay.target.value as T)} className="alan mt-2">
        {secenekler.map(([kod, yazi]) => (
          <option key={kod} value={kod}>
            {yazi}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Mavi sonuç kutusu: ilk satır büyük */
function Sonuc({ satirlar, not }: { satirlar: [string, string][] | null; not?: ReactNode }) {
  return (
    <div data-zemin="mavi" className="arac-sonuc" role="status">
      {satirlar ? (
        <dl>
          {satirlar.map(([ad, deger]) => (
            <div key={ad}>
              <dt>{ad}</dt>
              <dd>{deger}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p>Sonuç için kutulara sayı yazın.</p>
      )}
      {satirlar && not && <p className="mt-4 text-[0.9375rem]">{not}</p>}
    </div>
  );
}

function Kdv() {
  const [yon, setYon] = useState<"haric" | "dahil">("haric");
  const [oran, setOran] = useState<"20" | "10" | "1">("20");
  const [tutar, setTutar] = useState("1.000");
  const t = sayiOku(tutar);
  const s = t === null ? null : kdvHesapla(t, Number(oran), yon);
  const haric: [string, string] | null = s && ["KDV hariç (matrah)", lira.format(s.haric)];
  const dahil: [string, string] | null = s && ["KDV dahil tutar", lira.format(s.dahil)];
  return (
    <>
      <div className="arac-alanlar">
        <Girdi ad="Tutar (TL)" deger={tutar} yaz={setTutar} />
        <Secim
          ad="Yazdığınız tutar"
          deger={yon}
          sec={setYon}
          secenekler={[
            ["haric", "KDV hariç, üstüne ekle"],
            ["dahil", "KDV dahil, içinden ayır"],
          ]}
        />
        <Secim
          ad="KDV oranı"
          deger={oran}
          sec={setOran}
          secenekler={[
            ["20", "%20"],
            ["10", "%10"],
            ["1", "%1"],
          ]}
        />
      </div>
      <Sonuc
        satirlar={
          s && haric && dahil
            ? [yon === "haric" ? dahil : haric, [`KDV (%${oran})`, lira.format(s.kdv)], yon === "haric" ? haric : dahil]
            : null
        }
      />
    </>
  );
}

function Desi() {
  const [en, setEn] = useState("30");
  const [boy, setBoy] = useState("20");
  const [yukseklik, setYukseklik] = useState("15");
  const [kilo, setKilo] = useState("0,5");
  const [bolen, setBolen] = useState<"3000" | "5000">("3000");
  const [e, b, y] = [sayiOku(en), sayiOku(boy), sayiOku(yukseklik)];
  const k = sayiOku(kilo) ?? 0;
  const s = e && b && y ? desiHesapla(e, b, y, k, Number(bolen)) : null;
  return (
    <>
      <div className="arac-alanlar">
        <Girdi ad="En (cm)" deger={en} yaz={setEn} />
        <Girdi ad="Boy (cm)" deger={boy} yaz={setBoy} />
        <Girdi ad="Yükseklik (cm)" deger={yukseklik} yaz={setYukseklik} />
        <Girdi ad="Ağırlık (kg)" deger={kilo} yaz={setKilo} />
        <Secim
          ad="Gönderi"
          deger={bolen}
          sec={setBolen}
          secenekler={[
            ["3000", "Yurt içi (3000'e bölünür)"],
            ["5000", "Yurt dışı (5000'e bölünür)"],
          ]}
        />
      </div>
      <Sonuc
        satirlar={
          s && [
            ["Desi", sayi.format(s.desi)],
            ["Ağırlık", `${sayi.format(k)} kg`],
            ["Ücrete esas değer", sayi.format(s.esas)],
          ]
        }
        not={
          s &&
          (s.desi > k
            ? "Desi kilodan büyük: ücret paketin hacmine göre hesaplanır."
            : "Ağırlık desiden küçük değil: ücret kiloya göre hesaplanır.")
        }
      />
    </>
  );
}

function Trendyol() {
  const [fiyat, setFiyat] = useState("600");
  const [maliyet, setMaliyet] = useState("240");
  const [kdvOrani, setKdvOrani] = useState<"20" | "10" | "1">("20");
  const [komisyon, setKomisyon] = useState("20");
  const [kargo, setKargo] = useState("100");
  const [hizmet, setHizmet] = useState("10,99");
  const [diger, setDiger] = useState("0");
  const f = sayiOku(fiyat);
  const k = sayiOku(komisyon);
  const s =
    f && k !== null
      ? pazaryeriHesapla({
          fiyat: f,
          komisyonOrani: k,
          kdvOrani: Number(kdvOrani),
          maliyet: sayiOku(maliyet) ?? 0,
          kargo: sayiOku(kargo) ?? 0,
          hizmetBedeli: sayiOku(hizmet) ?? 0,
          diger: sayiOku(diger) ?? 0,
        })
      : null;
  return (
    <>
      <div className="arac-alanlar">
        <Girdi ad="Satış fiyatı (TL)" not="KDV dahil, müşterinin ödediği" deger={fiyat} yaz={setFiyat} />
        <Girdi ad="Ürünün alış fiyatı (TL)" not="KDV dahil" deger={maliyet} yaz={setMaliyet} />
        <Girdi ad="Komisyon oranı (%)" not="Kendi panelinizdeki oran" deger={komisyon} yaz={setKomisyon} />
        <Secim
          ad="Ürünün KDV oranı"
          deger={kdvOrani}
          sec={setKdvOrani}
          secenekler={[
            ["20", "%20"],
            ["10", "%10"],
            ["1", "%1"],
          ]}
        />
        <Girdi ad="Kargo (TL)" not="KDV hariç" deger={kargo} yaz={setKargo} />
        <Girdi ad="Platform hizmet bedeli (TL)" not="KDV hariç" deger={hizmet} yaz={setHizmet} />
        <Girdi ad="Paket, reklam gibi giderler (TL)" not="Bir satışa düşen, KDV hariç" deger={diger} yaz={setDiger} />
      </div>
      <Sonuc
        satirlar={
          s && [
            [s.kar < 0 ? "Bu satıştan zararınız" : "Bu satıştan kârınız", lira.format(Math.abs(s.kar))],
            ["Kâr marjı (KDV hariç satışa göre)", `%${sayi.format(s.marj)}`],
            ["Komisyon (KDV dahil)", lira.format(s.komisyon)],
            ["Stopaj (%1)", lira.format(s.stopaj)],
            ["Hesabınıza yatan", lira.format(s.yatan)],
            ["Zarar etmediğiniz en düşük fiyat", s.basabas === null ? "Yok" : lira.format(s.basabas)],
          ]
        }
        not="Kâr, gelir ya da kurumlar vergisinden öncedir. İadeler hesaba katılmadı."
      />
    </>
  );
}

const MM = 0.33; // bir modülün %100 boydaki genişliği

function BarkodCizimi({ barkod, svg }: { barkod: Barkod; svg: React.Ref<SVGSVGElement> }) {
  const ean = barkod.tur === "ean13";
  const [solBosluk, sagBosluk] = ean ? [11, 7] : [10, 10];
  const genislik = solBosluk + barkod.moduller.length + sagBosluk;
  const yukseklik = 79;
  // Yan yana siyah modüller tek dikdörtgen: aralarında ince beyaz çizgi görünmesin
  const cubuklar = [...barkod.moduller.matchAll(/1+/g)].map((m) => {
    const x = m.index;
    const uzun = ean && (x < 3 || (x > 44 && x < 50) || x > 91);
    return `M${solBosluk + x} 0h${m[0].length}v${uzun ? 74 : 69}h-${m[0].length}z`;
  });
  const yazilar: [number, string][] = ean
    ? [
        [5, barkod.yazi[0]!],
        [solBosluk + 24, barkod.yazi.slice(1, 7)],
        [solBosluk + 71, barkod.yazi.slice(7)],
      ]
    : [[genislik / 2, barkod.yazi]];
  return (
    <svg
      ref={svg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${genislik} ${yukseklik}`}
      width={`${(genislik * MM).toFixed(2)}mm`}
      height={`${(yukseklik * MM).toFixed(2)}mm`}
      role="img"
      aria-label={`Barkod: ${barkod.yazi}`}
    >
      <path fill="#ffffff" d={`M0 0h${genislik}v${yukseklik}h-${genislik}z`} />
      <path fill="#000000" d={cubuklar.join("")} />
      {yazilar.map(([x, yazi]) => (
        <text
          key={x}
          x={x}
          y={77.5}
          fill="#000000"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize={9}
          textAnchor="middle"
          {...(ean && yazi.length > 1 ? { textLength: 38 } : {})}
        >
          {yazi}
        </text>
      ))}
    </svg>
  );
}

function indir(adres: string, ad: string) {
  const a = document.createElement("a");
  a.href = adres;
  a.download = ad;
  a.click();
}

function BarkodAraci() {
  const [tur, setTur] = useState<Barkod["tur"]>("ean13");
  const [kod, setKod] = useState("400638133393");
  const [hata, setHata] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const barkod = barkodHazirla(tur, kod);

  const kaydet = async (bicim: "svg" | "png") => {
    if (!svg.current || "hata" in barkod) return;
    const ad = `barkod-${barkod.yazi.replace(/[^\w-]+/g, "_")}.${bicim}`;
    const veri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg.current))}`;
    if (bicim === "svg") return indir(veri, ad);
    setHata(false);
    try {
      const resim = new Image();
      resim.src = veri;
      await resim.decode();
      const { width, height } = svg.current.viewBox.baseVal;
      const tuval = document.createElement("canvas");
      tuval.width = width * 10; // modül başına tam 10 piksel: çubuk kenarı bulanıklaşmaz
      tuval.height = height * 10;
      tuval.getContext("2d")!.drawImage(resim, 0, 0, tuval.width, tuval.height);
      indir(tuval.toDataURL("image/png"), ad);
    } catch {
      setHata(true);
    }
  };

  return (
    <>
      <div className="arac-alanlar">
        <Secim
          ad="Barkod türü"
          deger={tur}
          sec={(yeni) => {
            setTur(yeni);
            setKod(yeni === "ean13" ? "400638133393" : "URUN-0001");
          }}
          secenekler={[
            ["ean13", "EAN-13 (satılan ürün)"],
            ["code128", "Code 128 (kendi stok kodunuz)"],
          ]}
        />
        <Girdi
          ad={tur === "ean13" ? "Barkod numarası" : "Stok kodu"}
          not={tur === "ean13" ? "12 ya da 13 rakam" : "Harf, rakam ve işaret; en çok 40 karakter"}
          deger={kod}
          yaz={setKod}
          metin
        />
      </div>
      <div className="arac-barkod" role="status">
        {"hata" in barkod ? <p>{barkod.hata}</p> : <BarkodCizimi barkod={barkod} svg={svg} />}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" disabled={"hata" in barkod} onClick={() => kaydet("png")} className={dugmeSinifi.dolu}>
          <DownloadSimple size={20} weight="bold" aria-hidden="true" />
          PNG indir
        </button>
        <button type="button" disabled={"hata" in barkod} onClick={() => kaydet("svg")} className={dugmeSinifi.cerceve}>
          <DownloadSimple size={20} weight="bold" aria-hidden="true" />
          SVG indir
        </button>
      </div>
      {hata && (
        <p role="alert" className="mt-4 font-semibold">
          PNG hazırlanamadı. SVG dosyasını indirin.
        </p>
      )}
    </>
  );
}

const ARACLAR: Record<AracKodu, { ad: string; Bilesen: () => ReactNode }> = {
  kdv: { ad: "KDV hesaplama aracı", Bilesen: Kdv },
  desi: { ad: "Desi hesaplama aracı", Bilesen: Desi },
  trendyol: { ad: "Trendyol komisyon ve kâr hesaplama aracı", Bilesen: Trendyol },
  barkod: { ad: "Barkod oluşturma aracı", Bilesen: BarkodAraci },
};

/** Rehber yazısının başındaki araç. Hesap tarayıcıda yapılır, yazılan hiçbir şey gönderilmez ya da saklanmaz. */
export default function Arac({ kod }: { kod: AracKodu }) {
  const { ad, Bilesen } = ARACLAR[kod];
  return (
    <form aria-label={ad} className="arac" onSubmit={(olay) => olay.preventDefault()}>
      <Bilesen />
      <p className="arac-not">
        Örnek değerlerle açılır, üstüne kendinizinkini yazın. Yazdıklarınız bu sayfadan çıkmaz.
      </p>
    </form>
  );
}
