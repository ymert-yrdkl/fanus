import Link from "next/link";
import { HIZMETLER } from "@/site/icerik";
import { SAHNELER } from "@/site/sahneler";
import { dugmeSinifi } from "./dugme";
import EnDusukFiyat from "./EnDusukFiyat";
import SahneListesi from "./SahneListesi";

/** Ana sayfanın ilk ekranı: ortada cam fanus, iki yanında başlık, altta beş hizmet, fiyatı ve fanustaki gerçek işi. */
export default function AnaSahne() {
  return (
    <section data-zemin="koyu" aria-labelledby="ana-baslik" className="sahne sahne-ana">
      <div className="sahne-yazi">
        <h1 id="ana-baslik" className="sahne-h">
          <span className="sahne-sol">
            <span className="sahne-ust">
              Web sitesi, e-ticaret ve özel yazılım <br className="max-lg:hidden" />
              <span className="lg:hidden">· </span>Türkiye’nin her yerine
            </span>{" "}
            <span className="baslik sahne-baslik">
              <span>Web’den</span> <span>üretime,</span>
            </span>
          </span>{" "}
          <span className="sahne-sag">
            <span className="baslik sahne-baslik">
              <span>işinizi</span> <span>yürüten</span> <span>yazılım.</span>
            </span>
          </span>
        </h1>
        <p className="sahne-dar-gizli sahne-sol sahne-metin">
          Fanustaki siteler gerçek, hepsi yayında. Sizinkini de kurar, yayına alır ve yayında tutarız.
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
        ogeler={HIZMETLER.map((h) => ({
          ...SAHNELER[h.kod],
          kod: h.kod,
          ad: h.kisaAd,
          sayfa: `/hizmetler/${h.adres}`,
          fiyat: <EnDusukFiyat adres={h.adres} />,
        }))}
      />
    </section>
  );
}
