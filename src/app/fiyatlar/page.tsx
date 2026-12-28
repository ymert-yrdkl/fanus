import type { Metadata } from "next";
import Cagri from "@/bilesenler/Cagri";
import EnDusukFiyat from "@/bilesenler/EnDusukFiyat";
import PaketFiyati from "@/bilesenler/PaketFiyati";
import PaketSatiri from "@/bilesenler/PaketSatiri";
import RehberListesi from "@/bilesenler/RehberListesi";
import SayfaBasi from "@/bilesenler/SayfaBasi";
import Sss from "@/bilesenler/Sss";
import Tablo from "@/bilesenler/Tablo";
import YenilemeBolumu from "@/bilesenler/YenilemeBolumu";
import { SITE } from "@/site/ayarlar";
import {
  fiyatYaz,
  HIZMET_SAYFALARI,
  kdvHaricYaz,
  PAKETLER,
  QR_MENU,
  paketBul,
  SSS,
  YILLIK_YENILEME,
  type PaketKodu,
} from "@/site/icerik";
import { REHBER } from "@/site/rehber";
import { jsonLd, sayfaMetasi, sayfaVerisi } from "@/site/seo";

// Başlıkta yıl yazıyor: sayfa günde bir yeniden üretilir ki 1 Ocak'ta eski yıl kalmasın
export const revalidate = 86400;

const fiyat = (kod: PaketKodu) => fiyatYaz(paketBul(kod).fiyat ?? 0);
const seoYaz = () => ({
  baslik: `Web Sitesi Fiyatları ${new Date().getFullYear()}: Kurumsal ve E-ticaret`,
  aciklama: `Tek sayfa site ${fiyat("tek-sayfa")}, kurumsal site ${fiyat("kurumsal")}, e-ticaret ${fiyat("e-ticaret")} (+KDV). Her paketin içeriği ve yıllık yenileme bir arada.`,
  yol: "/fiyatlar",
});

export function generateMetadata(): Metadata {
  return sayfaMetasi(seoYaz());
}

/** Dar sütunda okunan kısa adlar */
const KISA_ADLAR: Record<PaketKodu, string> = {
  "tek-sayfa": "Tek sayfa site",
  kurumsal: "Kurumsal site",
  "e-ticaret": "E-ticaret sitesi",
  otomasyon: "Özel yazılım",
  mobil: "Mobil uygulama",
};

/** Alt alta altı paket birbirinden zeminiyle ayrılır */
const ZEMINLER: Partial<Record<PaketKodu, "koyu" | "mavi" | "gri">> = {
  kurumsal: "koyu",
  "e-ticaret": "mavi",
  otomasyon: "gri",
  mobil: "mavi",
};

/** Satın almadan önce sorulanlar: genel sorulardan ve hizmet sayfalarından, fiyatla ilgili olanlar */
const SORULAR = [
  "Fiyatlar neye göre belirleniyor?",
  "Yıllık yenileme ne demek?",
  "Tek sayfayla başlayıp sonra büyütebilir miyim?",
  "QR menüyü nasıl alırım?",
  "Özel yazılımın fiyatı neden yazmıyor?",
  "Bir site ne kadar sürede hazır olur?",
].map((soru) => [...SSS, ...HIZMET_SAYFALARI.flatMap((h) => h.sss)].find((s) => s.soru === soru)!);

const YAZILAR = ["web-sitesi-fiyatlari-neye-gore-degisir", "tek-sayfa-mi-kurumsal-site-mi"].map((adres) =>
  REHBER.find((y) => y.adres === adres)!,
);

export default function FiyatlarSayfasi() {
  // Paketler ve fiyatları (KDV hariç)
  const katalog = {
    "@type": "OfferCatalog",
    name: "fanussoft paketleri",
    url: `${SITE.adres}/fiyatlar`,
    itemListElement: PAKETLER.filter((p) => p.fiyat !== null).map((p) => ({
      "@type": "Offer",
      name: p.ad,
      description: p.ozet,
      price: p.fiyat,
      priceCurrency: "TRY",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: p.fiyat,
        priceCurrency: "TRY",
        valueAddedTaxIncluded: false,
      },
      url: `${SITE.adres}/hizmetler/${p.hizmet}`,
    })),
  };
  const yapilandirilmisVeri = { "@context": "https://schema.org", "@graph": [sayfaVerisi(seoYaz()), katalog] };
  // QR menü ayrı ürün: hücresi dördüncü sırada, kendi sitesine gider
  const qrMenuHucresi = (
    <li key="qr-menu">
      <a href={QR_MENU.site} className="sb-hucre">
        <b className="baslik-4">QR menü</b>
        <EnDusukFiyat adres="qr-menu" />
      </a>
    </li>
  );
  const paketAdi = (kod: PaketKodu) => <a href={`#${kod}`}>{KISA_ADLAR[kod]}</a>;

  return (
    <main id="icerik">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(yapilandirilmisVeri) }} />
      <SayfaBasi
        zemin="mavi"
        iz={[{ ad: "Fiyatlar" }]}
        ustBaslik={`Web sitesi fiyatları ${new Date().getFullYear()}`}
        baslik="Fiyatı baştan söylüyoruz."
        metin={`Her paketin içeriği bu sayfada. Site ve mağazada yayından sonra bize yılda bir yenileme ödersiniz: ${kdvHaricYaz(YILLIK_YENILEME)}.`}
      >
        <ul className="sb-serit sb-serit-fiyat">
          {PAKETLER.map((p) => (
            <li key={p.kod}>
              <a href={`#${p.kod}`} className="sb-hucre">
                <b className="baslik-4">{KISA_ADLAR[p.kod]}</b>
                <PaketFiyati {...p} />
              </a>
            </li>
          )).toSpliced(3, 0, qrMenuHucresi)}
        </ul>
      </SayfaBasi>

      <section aria-labelledby="hangisi" className="kap bolum">
        <div className="bas">
          <h2 id="hangisi" className="baslik-1 max-w-[9em]">
            Hangi paket size uyar?
          </h2>
          <p className="on-yazi">İki soru yeter: sitede satış yapacak mısınız, içeriği kim değiştirecek?</p>
        </div>
        <div className="mt-10 md:mt-16">
          <Tablo
            etiket="Paketlerin karşılaştırması"
            darBasliklar={["", KISA_ADLAR["tek-sayfa"], KISA_ADLAR.kurumsal, KISA_ADLAR["e-ticaret"], "QR menü"]}
            basliklar={[
              <span key="konu" className="sr-only">
                Konu
              </span>,
              paketAdi("tek-sayfa"),
              paketAdi("kurumsal"),
              paketAdi("e-ticaret"),
              <a key="qr-menu" href={QR_MENU.site}>
                QR menü
              </a>,
            ]}
            satirlar={[
              [
                "Kimin için",
                "Kendini kısaca tanıtmak isteyen işletme",
                "Hizmetleri, ürünleri ve referansları olan firma",
                "Ürününü kendi sitesinden satacak marka",
                "Restoran, kafe, pastane",
              ],
              ["Yapı", "Tek uzun sayfa", "İhtiyaca göre çok sayfa", "Sınırsız ürün ve kategori", "Kategorili menü"],
              ["İçeriği kim değiştirir", "Biz", "Siz, panelden", "Siz, panelden", "Siz, panelden"],
              [
                "Sipariş ve ödeme",
                "Arama ve WhatsApp düğmesi",
                "Teklif ve iletişim formları",
                "Kart, havale, kapıda ödeme",
                "Yok, siparişi garson alır",
              ],
              [
                "Fiyat",
                ...(["tek-sayfa", "kurumsal", "e-ticaret"] as const).map((k) => (
                  <PaketFiyati key={k} {...paketBul(k)} />
                )),
                <EnDusukFiyat key="qr-menu" adres="qr-menu" />,
              ],
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="paketler-baslik">
        <h2 id="paketler-baslik" className="kap baslik-1 pb-10 md:pb-16">
          Paketlerin içindekiler
        </h2>
        {PAKETLER.map((p) => (
          <PaketSatiri key={p.kod} paket={p} detayLinki zemin={ZEMINLER[p.kod]} />
        ))}
      </section>

      <YenilemeBolumu />

      <section aria-label="Sorular" className="bolum kap grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-20 lg:grid-cols-2">
        <div>
          <h2 className="baslik-2">Fiyatla ilgili sorular</h2>
          <div className="mt-8 md:mt-12">
            <Sss sorular={SORULAR} />
          </div>
        </div>
        <RehberListesi baslik="Fiyatı ne değiştirir?" yazilar={YAZILAR} />
      </section>
      <Cagri ikinci={{ ad: "Hizmetler", adres: "/hizmetler" }} />
    </main>
  );
}
