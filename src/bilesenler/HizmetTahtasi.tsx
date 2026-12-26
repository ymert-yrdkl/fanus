import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { HIZMETLER, YILLIK_YENILEME } from "@/site/icerik";
import EnDusukFiyat from "./EnDusukFiyat";
import PaketFiyati from "./PaketFiyati";
import Satir from "./Satir";

/** Ana sayfada hizmetler ve fiyatları: dolu mavi zeminde altı kutu. Paketlerin tam içeriği /fiyatlar sayfasında. */
export default function HizmetTahtasi() {
  return (
    <section data-zemin="mavi" aria-labelledby="fiyat-baslik" className="pt-[clamp(4.5rem,8.5vw,9.5rem)]">
      <div className="kap bas">
        <h2 id="fiyat-baslik" className="baslik-1">
          Fiyatı baştan yazıyoruz.
        </h2>
        <div>
          <p className="on-yazi">Teklifte olmayan bir kalem sonradan faturaya eklenmez.</p>
          <Link href="/fiyatlar" className="bag mt-3 inline-flex min-h-11 items-center">
            Paketlerin içindekiler
          </Link>
        </div>
      </div>
      <ul className="tahta mt-10 md:mt-16">
        {HIZMETLER.map((h) => (
          <li key={h.kod} className="tahta-kutu">
            <h3 className="baslik-3 pr-10">
              <Link href={`/hizmetler/${h.adres}`} className="kutu-bag">
                {h.ad}
              </Link>
            </h3>
            <p className="tahta-metin">
              <Satir metin={h.metin} />
            </p>
            <p className="tahta-fiyat">
              <EnDusukFiyat adres={h.adres} />
            </p>
            <p className="tahta-not">{h.fiyatNotu}</p>
            <ArrowUpRight size={24} weight="bold" aria-hidden="true" className="tahta-ok" />
          </li>
        ))}
        <li className="tahta-kutu">
          <h3 className="baslik-3 pr-10">
            <Link href="/fiyatlar#yenileme" className="kutu-bag">
              Yıllık yenileme
            </Link>
          </h3>
          <p className="tahta-metin">
            Sunucu, SSL, güvenlik güncellemeleri, yedek ve kesinti izleme. Küçük metin ve görsel değişiklikleri de
            içinde.
          </p>
          <p className="tahta-fiyat">
            <PaketFiyati fiyat={YILLIK_YENILEME} />
          </p>
          <p className="tahta-not">Yılda bir; site, mağaza ve QR menüde aynı</p>
          <ArrowUpRight size={24} weight="bold" aria-hidden="true" className="tahta-ok" />
        </li>
      </ul>
    </section>
  );
}
