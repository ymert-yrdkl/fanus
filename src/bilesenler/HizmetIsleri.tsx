import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { REFERANSLAR, type Hizmet, type HizmetKodu } from "@/site/icerik";
import { SAHNELER } from "@/site/sahneler";
import CanliMenu from "./CanliMenu";
import EkranGorseli from "./EkranGorseli";
import IsKutusu from "./IsKutusu";

const isBul = (kod: string) => REFERANSLAR.find((r) => r.kod === kod)!;

/** Hizmet sayfasında o hizmetin yayındaki işleri. QR menüde işin kendisi sayfada çalışır. */
const ISLER: Record<
  HizmetKodu,
  { baslik: string; metin: string; icerik: ReactNode; bag?: { ad: string; adres: string } }
> = {
  eticaret: {
    baslik: "Bu işi yapan mağazalar.",
    metin: "İkisi de yayında; ekranlar sitelerin kendisinden.",
    icerik: (
      <div className="duvar duvar-iki kaydirma-gizli">
        <IsKutusu is={isBul("dijitalbaskimerkezim")} bicim="genis" className="is-ilk lg:col-span-8" />
        <IsKutusu is={isBul("nfcqrkartim")} bicim="dar" className="is-son lg:col-span-4" />
      </div>
    ),
  },
  kurumsal: {
    baslik: "Yayındaki kurumsal site.",
    metin: "Ekranlar sitenin kendisinden: kurumsal sayfalar ve ölçü şemalı parça kataloğu.",
    icerik: (
      <div className="duvar duvar-tek kaydirma-gizli">
        <IsKutusu is={isBul("ayyildizrobotics")} bicim="genis" className="is-ilk lg:col-span-8" />
        <IsKutusu is={isBul("ayyildizrobotics")} bicim="dar" className="is-son max-lg:hidden lg:col-span-4" />
      </div>
    ),
  },
  qrmenu: {
    baslik: "Gerçek menü, şu an burada.",
    metin: "Emre Pide Salonu’nun masalarında okutulan menü. Telefonunuzla okutun ya da sayfada açın.",
    icerik: <CanliMenu />,
    bag: { ad: "Emre Pide’nin sitesi ve menüsü", adres: "/isler/emre-pide" },
  },
  otomasyon: {
    baslik: "Bir mağazaya eklenen tasarım aracı.",
    metin: "Müşteri baskı dosyasını sipariş verirken tarayıcıda kendisi hazırlıyor. Yayında, siz de deneyebilirsiniz.",
    icerik: (
      <div className="duvar duvar-tek kaydirma-gizli">
        <TasarimAraci />
      </div>
    ),
    bag: { ad: "Aracın çalıştığı mağazanın tamamı", adres: "/isler/dijital-baski-merkezim" },
  },
  mobil: {
    baslik: "App Store’da yayında.",
    metin: "PatiSkor bugün App Store’da. Ekranlar mağaza sayfasından.",
    icerik: (
      <div className="duvar duvar-tek kaydirma-gizli">
        <IsKutusu is={isBul("patiskor")} bicim="uc" className="is-ilk is-son lg:col-span-12" />
      </div>
    ),
  },
};

/** Dijital Baskı Merkezim'in kartvizit tasarım aracı: iş kutusuyla aynı düzen, bağlantısı aracın kendisine gider */
function TasarimAraci() {
  return (
    <article className="is-kutu is-arac is-ilk is-son lg:col-span-12">
      <div className="is-isim">
        <h3 className="baslik-3">
          <a href={SAHNELER.otomasyon.adres} target="_blank" rel="noopener" className="kutu-bag">
            Kartvizit tasarım aracı
          </a>
        </h3>
        <p>Dijital Baskı Merkezim: şablon seç, bilgini yaz, kartı kesim ve taşma payıyla gör, sepete ekle</p>
        <ArrowUpRight size={24} weight="bold" aria-hidden="true" className="is-ok" />
      </div>
      <div className="is-sahne">
        <div className="is-masaustu">
          <EkranGorseli
            bicim="arac"
            yol="/isler/tasarim-araci-masaustu"
            boyut="(min-width: 48rem) 72vw, 1px"
            alt="Kartvizit tasarım aracı bilgisayarda: hazır şablonlar, ad, unvan ve telefon alanları, kartın baskı önizlemesi"
          />
        </div>
        <div className="is-dar-ekran">
          <EkranGorseli
            bicim="aracTelefon"
            yol="/isler/tasarim-araci-telefon"
            boyut="(min-width: 48rem) 20vw, 74vw"
            alt="Aynı araç telefonda: kesim ve taşma çizgili kart önizlemesi, sepete ekle düğmesi"
          />
        </div>
      </div>
    </article>
  );
}

export default function HizmetIsleri({ hizmet }: { hizmet: Hizmet }) {
  const { baslik, metin, icerik, bag } = ISLER[hizmet.kod];
  return (
    <section data-zemin="koyu" aria-labelledby="ornek-baslik" className="pt-[clamp(4.5rem,8.5vw,9.5rem)]">
      <div className="kap bas pb-10 md:pb-16">
        <h2 id="ornek-baslik" className="baslik-1 max-w-[10em]">
          {baslik}
        </h2>
        <div>
          <p className="on-yazi">{metin}</p>
          {bag && (
            <Link href={bag.adres} className="bag mt-3 inline-flex min-h-11 items-center">
              {bag.ad}
            </Link>
          )}
        </div>
      </div>
      {icerik}
    </section>
  );
}
