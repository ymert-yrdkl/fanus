"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, CopySimple, EnvelopeSimple, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { epostaBaglantisi, SITE, whatsappBaglantisi } from "@/site/ayarlar";
import { KDV_EKI, fiyatYaz, PAKETLER, type PaketKodu } from "@/site/icerik";
import { AD_SINIRI, useIsletmeAdi } from "./IsletmeAdi";
import { dugmeSinifi } from "./dugme";

type Secenek = PaketKodu | "emin-degilim";

/** Mesajda cümle içinde geçen adlar */
const MESAJ_ADLARI: Record<PaketKodu, string> = {
  "tek-sayfa": "tek sayfa kurumsal site",
  kurumsal: "tam paket kurumsal site",
  "e-ticaret": "e-ticaret sitesi",
  "qr-menu": "QR menü",
  otomasyon: "özel yazılım ve otomasyon",
  mobil: "mobil uygulama",
};

const SECENEKLER: { kod: Secenek; ad: string; fiyat?: string }[] = [
  ...PAKETLER.map((p) => ({
    kod: p.kod as Secenek,
    ad: p.ad,
    fiyat: p.fiyat !== null ? `${fiyatYaz(p.fiyat)}${p.baslangic ? "’dan" : ""} ${KDV_EKI}` : "Teklifle",
  })),
  { kod: "emin-degilim", ad: "Henüz emin değilim" },
];
const NOT_SINIRI = 600;

/** ["a", "b", "c"] → "a, b ve c" */
function veIleBagla(liste: string[]) {
  if (liste.length <= 1) return liste.join("");
  return `${liste.slice(0, -1).join(", ")} ve ${liste.at(-1)}`;
}

export function mesajYaz(ad: string, secilenler: Secenek[], not: string) {
  const isler = secilenler.filter((s): s is PaketKodu => s !== "emin-degilim").map((s) => MESAJ_ADLARI[s]);
  const kim = ad.trim() ? `${ad.trim()} için ` : "";
  const ne =
    isler.length > 0
      ? `${veIleBagla(isler)} hakkında teklif almak istiyorum.`
      : "bir web projesi hakkında görüşmek istiyorum.";
  const satirlar = [`Merhaba fanussoft, ${kim}${ne}`];
  if (not.trim()) satirlar.push("", not.trim());
  return satirlar.join("\n");
}

/**
 * Fiyat sayfasından gelindiyse (?paket=e-ticaret) o paket seçili gelir. Adres useSyncExternalStore ile okunur:
 * sunucuda ve ilk çizimde boş, hemen ardından gerçek değer.
 */
const adresAbone = (degisti: () => void) => {
  window.addEventListener("popstate", degisti);
  return () => window.removeEventListener("popstate", degisti);
};
function adrestekiPaket(arama: string): Secenek | null {
  const paket = new URLSearchParams(arama).get("paket");
  return SECENEKLER.find((s) => s.kod === paket)?.kod ?? null;
}

/** İletişim sayfasındaki teklif formu: seçimlerden WhatsApp ya da e-posta mesajı hazırlanır, hiçbir şey kaydedilmez. */
export default function Teklif() {
  const { ad, setAd } = useIsletmeAdi();
  const arama = useSyncExternalStore(
    adresAbone,
    () => window.location.search,
    () => "",
  );
  // Ziyaretçi bir seçime dokunana kadar (null) adresteki paket seçili sayılır
  const [elleSecilen, setElleSecilen] = useState<Secenek[] | null>(null);
  const adrestenGelen = adrestekiPaket(arama);
  const secilenler = elleSecilen ?? (adrestenGelen ? [adrestenGelen] : []);
  const [not, setNot] = useState("");
  const [kopya, setKopya] = useState<"" | "oldu" | "olmadi">("");

  const mesaj = mesajYaz(ad, secilenler, not);
  const whatsapp = whatsappBaglantisi(SITE.telefonlar[0], mesaj);
  const eposta = epostaBaglantisi(ad.trim() ? `${ad.trim()} için teklif` : "Teklif isteği", mesaj);

  const sec = (secenek: Secenek) =>
    setElleSecilen(secilenler.includes(secenek) ? secilenler.filter((s) => s !== secenek) : [...secilenler, secenek]);

  const kopyala = async () => {
    try {
      await navigator.clipboard.writeText(mesaj);
      setKopya("oldu");
      setTimeout(() => setKopya(""), 2500);
    } catch {
      setKopya("olmadi"); // tarayıcı panoya izin vermedi
    }
  };

  return (
    <form onSubmit={(olay) => olay.preventDefault()} aria-label="Teklif formu" className="grid gap-9">
      <fieldset>
        <legend className="baslik-3 mb-5">Ne yaptırmak istiyorsunuz?</legend>
        <div className="secenekler">
          {SECENEKLER.map((s) => (
            <label key={s.kod} className="secenek">
              <input type="checkbox" checked={secilenler.includes(s.kod)} onChange={() => sec(s.kod)} />
              <span className="secenek-im">
                <Check size={14} weight="bold" aria-hidden="true" />
              </span>
              <span>
                <b>{s.ad}</b>
                {s.fiyat && <small>{s.fiyat}</small>}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="teklif-ad" className="font-semibold">
          İşletmenizin adı
        </label>
        <input
          id="teklif-ad"
          type="text"
          value={ad}
          maxLength={AD_SINIRI}
          autoComplete="organization"
          onChange={(olay) => setAd(olay.target.value)}
          className="alan mt-2"
        />
      </div>

      <div>
        <label htmlFor="teklif-not" className="font-semibold">
          Kısaca anlatın <span className="font-normal text-soluk">(isteğe bağlı)</span>
        </label>
        <textarea
          id="teklif-not"
          rows={3}
          value={not}
          maxLength={NOT_SINIRI}
          onChange={(olay) => setNot(olay.target.value)}
          placeholder="Örneğin: 40 ürünlük bir mağaza, kapıda ödeme de olsun."
          className="alan mt-2 resize-y"
        />
      </div>

      <div>
        <p className="font-semibold">Gönderilecek mesaj</p>
        <p id="teklif-mesaj" className="mt-2 bg-kart p-5 whitespace-pre-line">
          {mesaj}
        </p>
        <div className="teklif-eylem mt-4 flex flex-wrap gap-3">
          <a href={whatsapp} target="_blank" rel="noopener" className={dugmeSinifi.dolu}>
            <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
            WhatsApp’tan gönder
          </a>
          <a href={eposta} className={dugmeSinifi.cerceve}>
            <EnvelopeSimple size={20} weight="bold" aria-hidden="true" />
            E-postayla gönder
          </a>
          <button type="button" onClick={kopyala} className={dugmeSinifi.cerceve}>
            {kopya === "oldu" ? (
              <Check size={20} weight="bold" aria-hidden="true" />
            ) : (
              <CopySimple size={20} weight="bold" aria-hidden="true" />
            )}
            <span aria-live="polite">{kopya === "oldu" ? "Kopyalandı" : "Mesajı kopyala"}</span>
          </button>
        </div>
        {kopya === "olmadi" && (
          <p role="alert" className="mt-4 font-semibold">
            Kopyalanamadı. Yukarıdaki mesajı seçip kendiniz kopyalayın.
          </p>
        )}
        <p className="mt-4 text-soluk">
          Mesaj kendi WhatsApp’ınızdan ya da <span className="whitespace-nowrap">e-postanızdan</span> gider, bu sayfada
          hiçbir bilgi saklanmaz. Adres:{" "}
          <a href={`mailto:${SITE.eposta}`} className="bag">
            {SITE.eposta}
          </a>
        </p>
      </div>
    </form>
  );
}
