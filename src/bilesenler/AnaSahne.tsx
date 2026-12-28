import Link from "next/link";
import { HIZMETLER, hizmetYolu, paketBul } from "@/site/icerik";
import { SAHNELER } from "@/site/sahneler";
import { dugmeSinifi } from "./dugme";
import EnDusukFiyat from "./EnDusukFiyat";
import PaketFiyati from "./PaketFiyati";
import SahneListesi from "./SahneListesi";

/** Ana sayfanın ilk ekranı: ortada cam fanus, iki yanında başlık, altta beş hizmet, fiyatı ve fanustaki gerçek işi. */
export default function AnaSahne() {
  return (
    <section data-zemin="koyu" aria-labelledby="ana-baslik" className="sahne sahne-ana">
      <div className="sahne-yazi">
        <h1 id="ana-baslik" className="sahne-h">
          <span className="sahne-sol">
            <span className="sahne-ust">
              Web sitesi, e-ticaret ve özel yazılım <br />
              Türkiye’nin her yerine
            </span>{" "}
            <span className="baslik sahne-baslik">
              <span className="sahne-satir">
                <span>Web’den</span> <span>üretime,</span>
              </span>
            </span>
          </span>{" "}
          <span className="sahne-sag">
            <span className="baslik sahne-baslik">
              <span className="sahne-satir">
                <span>işinizi</span> <span>yürüten</span>
              </span>{" "}
              <span className="sahne-satir">
                <span>yazılım.</span>
              </span>
            </span>
          </span>
        </h1>
        <p className="sahne-sol sahne-metin">
          fanussoft web sitesi, <span className="whitespace-nowrap">e-ticaret</span>, QR menü, mobil uygulama ve özel
          yazılım yapar. Fanustaki işler gerçek, hepsi yayında.
        </p>
        <div className="sahne-dar-gizli sahne-sag flex flex-wrap items-start gap-3">
          <Link href="/iletisim" className={dugmeSinifi.dolu}>
            Teklif al
          </Link>
          <Link href="/isler" className={dugmeSinifi.cerceve}>
            İşlerimiz
          </Link>
        </div>
      </div>
      <SahneListesi
        ogeler={HIZMETLER.map((h) => {
          const { paket, ...sahne } = SAHNELER[h.kod];
          return {
            ...sahne,
            kod: h.kod,
            ad: h.kisaAd,
            sayfa: hizmetYolu(h.adres),
            fiyat: paket ? <PaketFiyati {...paketBul(paket)} /> : <EnDusukFiyat adres={h.adres} />,
          };
        })}
      />
    </section>
  );
}
