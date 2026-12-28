import Link from "next/link";
import { hizmetYolu, type HizmetTanitimi } from "@/site/icerik";
import AtesliFanus from "./AtesliFanus";
import { dugmeSinifi } from "./dugme";
import EnDusukFiyat from "./EnDusukFiyat";
import SahneHucresi from "./SahneHucresi";

type Bag = { ad: string; adres: string };

/** Sayfa sonundaki çağrı: ilk ekrandaki fanus bu kez boş, kamera içinde yanan ateşe yaklaşmış. */
export default function Cagri({
  sol = ["Sıradaki", "fanus"],
  sag = ["sizin", "olsun."],
  metin = "Ne istediğinizi birkaç cümleyle yazın. Kapsamı ve fiyatı birlikte netleştirelim.",
  birinci = { ad: "Teklif al", adres: "/iletisim" },
  ikinci = { ad: "Fiyatlar", adres: "/fiyatlar" },
  tabela = "Sizin işiniz",
  sonuk = false,
  hizmetler = [],
  baslikSeviyesi: Baslik = "h2",
}: {
  /** Başlığın fanusun solunda ve sağında duran satırları */
  sol?: string[];
  sag?: string[];
  metin?: string;
  /** Hizmet sayfasında paket seçili gider: "/iletisim?paket=e-ticaret" */
  birinci?: Bag;
  ikinci?: Bag;
  tabela?: string;
  /** Fanusta ateş yanmaz (404) */
  sonuk?: boolean;
  /** Altta duran öbür hizmetler (hizmet sayfası) */
  hizmetler?: HizmetTanitimi[];
  /** 404 sayfasında sahne sayfanın kendisidir: h1 */
  baslikSeviyesi?: "h1" | "h2";
}) {
  const satirlar = (liste: string[]) => liste.map((s) => <span key={s}>{s} </span>);
  return (
    <section
      data-zemin="koyu"
      aria-labelledby="cagri-baslik"
      className={`sahne sahne-tek ${hizmetler.length === 0 ? "sahne-seritsiz" : ""}`}
    >
      <div className="sahne-yazi">
        <Baslik id="cagri-baslik" className="sahne-h">
          <span className="sahne-sol baslik sahne-baslik">{satirlar(sol)}</span>
          <span className="sahne-sag baslik sahne-baslik">{satirlar(sag)}</span>
        </Baslik>
        <p className="sahne-sol sahne-metin">{metin}</p>
        <div className="sahne-sag sahne-eylem flex flex-wrap items-start gap-3">
          <Link href={birinci.adres} className={dugmeSinifi.dolu}>
            {birinci.ad}
          </Link>
          <Link href={ikinci.adres} className={dugmeSinifi.cerceve}>
            {ikinci.ad}
          </Link>
        </div>
      </div>
      <AtesliFanus tabela={tabela} sonuk={sonuk} />
      {hizmetler.length > 0 && (
        <ul className="sahne-serit" aria-label="Diğer hizmetler">
          {hizmetler.map((h) => (
            <SahneHucresi key={h.kod} ad={h.ad} adres={hizmetYolu(h.adres)}>
              <EnDusukFiyat adres={h.adres} />
            </SahneHucresi>
          ))}
        </ul>
      )}
    </section>
  );
}
