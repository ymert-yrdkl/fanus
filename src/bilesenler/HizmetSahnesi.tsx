import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { paketBul, type Hizmet } from "@/site/icerik";
import { SAHNELER, SAYFA_SAHNELERI } from "@/site/sahneler";
import Satir from "./Satir";
import { dugmeSinifi } from "./dugme";
import EnDusukFiyat from "./EnDusukFiyat";
import Iz from "./Iz";
import PaketFiyati from "./PaketFiyati";
import SahneGorseli from "./SahneGorseli";
import SahneHucresi from "./SahneHucresi";

/** Hizmet sayfasının ilk ekranı: fanusta o hizmetin yayındaki işi, iki yanında başlık, altta fiyat ve kısa yollar. */
export default function HizmetSahnesi({ hizmet }: { hizmet: Hizmet }) {
  const sahne = SAHNELER[hizmet.kod];
  const { sol, sag, harf, harfDar, bilgiler } = SAYFA_SAHNELERI[hizmet.kod];
  if ([...sol, ...sag].flat().join(" ") !== hizmet.sayfaBasligi) throw new Error(`Başlık bölümü eski: ${hizmet.kod}`);
  const satirlar = (liste: string[][]) =>
    liste.map((satir) => (
      <span key={satir[0]} className="sahne-satir">
        {satir.map((s) => (
          <span key={s}>{s} </span>
        ))}
      </span>
    ));
  const paketler = hizmet.paketler.map(paketBul);
  const yenileme = paketler[0]!.yenileme;

  return (
    <section
      data-zemin="koyu"
      aria-labelledby="sayfa-basligi"
      className="sahne sahne-tek"
      style={{ "--harf": harf, "--harf-dar": harfDar } as CSSProperties}
    >
      <div className="sahne-yazi">
        <div className="sahne-iz">
          <Iz iz={[{ ad: "Hizmetler", adres: "/hizmetler" }, { ad: hizmet.ad }]} />
        </div>
        <h1 id="sayfa-basligi" className="sahne-h">
          <span className="sahne-sol">
            <span className="sahne-ust">{hizmet.ustBaslik}</span>{" "}
            <span className="baslik sahne-baslik">{satirlar(sol)}</span>
          </span>
          <span className="sahne-sag">
            <span className="baslik sahne-baslik">{satirlar(sag)}</span>
          </span>
        </h1>
        <p className="sahne-sol sahne-metin">
          <Satir metin={hizmet.sayfaMetni} />
        </p>
        <div className="sahne-sag sahne-eylem flex flex-wrap items-start gap-3">
          <Link
            href={paketler.length === 1 ? `/iletisim?paket=${paketler[0]!.kod}` : "/iletisim"}
            className={dugmeSinifi.dolu}
          >
            Teklif al
          </Link>
          <a href="#fiyat" className={dugmeSinifi.cerceve}>
            Fiyatı gör
          </a>
        </div>
      </div>
      <figure className="sahne-figur">
        <SahneGorseli ad={hizmet.kod} alt={sahne.alt} oncelikli />
        <a href={sahne.adres} target="_blank" rel="noopener" className="sahne-tabela">
          {sahne.is}
          <ArrowUpRight size="1em" weight="bold" aria-hidden="true" />
        </a>
      </figure>
      <ul className="sahne-serit">
        <SahneHucresi ad="Fiyat" adres="#fiyat">
          <EnDusukFiyat adres={hizmet.adres} />
        </SahneHucresi>
        {yenileme !== null && (
          <SahneHucresi ad="Yıllık yenileme" adres="/fiyatlar#yenileme">
            <PaketFiyati fiyat={yenileme} />
          </SahneHucresi>
        )}
        {bilgiler.map((b) => (
          <SahneHucresi key={b.ad} ad={b.ad} adres="#kapsam">
            <span className="rakam">{b.deger}</span>
          </SahneHucresi>
        ))}
      </ul>
    </section>
  );
}
