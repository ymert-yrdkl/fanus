import type { Metadata } from "next";
import Link from "next/link";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import IletisimSahnesi from "@/bilesenler/IletisimSahnesi";
import Iz from "@/bilesenler/Iz";
import Teklif from "@/bilesenler/Teklif";
import Telefon from "@/bilesenler/Telefon";
import { SITE, whatsappBaglantisi } from "@/site/ayarlar";
import { jsonLd, sayfaMetasi, sayfaVerisi } from "@/site/seo";

/** Teklif mesajında olursa işe yarayanlar (rehberdeki "fiyatı ne belirler" listesinin kısası). */
const MESAJDA_OLSUN = [
  "İşletmenizin adı ve ne iş yaptığınız",
  "Varsa mevcut siteniz ya da kullandığınız program",
  "Olmasını istediğiniz başlıca bölümler ve işler",
  "Ürün, sayfa ya da kullanıcı sayısı hakkında kabaca bir fikir",
  "Ne zamana yetişmesi gerektiği",
];

/** "Doğrudan" bölümündeki iri adresler */
const ADRES =
  "baslik-2 ilt-adres underline decoration-cizgi-guclu decoration-1 underline-offset-[0.18em] hover:decoration-current";

const SEO = {
  baslik: "İletişim ve Teklif Al",
  aciklama:
    "Web sitesi, e-ticaret, QR menü, mobil uygulama ya da özel yazılım için teklif alın: isteğinizi seçin, hazırlanan mesajı WhatsApp'tan ya da e-postayla gönderin.",
  yol: "/iletisim",
};

export const metadata: Metadata = sayfaMetasi(SEO);

export default function IletisimSayfasi() {
  return (
    <main id="icerik">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({ "@context": "https://schema.org", ...sayfaVerisi({ ...SEO, tur: "ContactPage" }) }),
        }}
      />
      <div className="ilt">
        <section data-zemin="koyu" aria-labelledby="sayfa-basligi" className="ilt-sahne">
          <div className="ilt-yazi">
            <Iz iz={[{ ad: "İletişim" }]} />
            <h1 id="sayfa-basligi">
              <span className="sb-ust">Teklif ve iletişim</span>{" "}
              <span className="baslik-1 ilt-baslik block">Sıradaki fanus sizin olsun.</span>
            </h1>
          </div>
          <IletisimSahnesi />
        </section>
        <div className="ilt-form">
          <div className="on-yazi mb-9">
            <p>Ne istediğinizi seçin, mesajınız hazırlansın. Gerisini görüşmede birlikte netleştiririz.</p>
            <p className="mt-3 flex flex-wrap items-center gap-x-6">
              <span className="max-sm:w-full">Aramak isterseniz:</span>
              {SITE.telefonlar.map((t) => (
                <Telefon key={t} numara={t} className="bag inline-flex min-h-11 items-center text-yazi" />
              ))}
            </p>
          </div>
          <Teklif />
        </div>
      </div>

      <section data-zemin="mavi" aria-labelledby="nasil-ilerler" className="bolum">
        <div className="kap grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <h2 id="nasil-ilerler" className="baslik-1">
            Teklif nasıl ilerler?
          </h2>
          <div className="grid max-w-[46rem] gap-6 text-(length:--text-on) leading-normal">
            <p>
              Mesajınızı aldıktan sonra işinizi, müşterinizi ve hedefinizi konuşuruz. Görüşmenin sonunda kapsamı ve
              fiyatı yazılı olarak alırsınız.
            </p>
            <p>Mesajınızda şunlar olursa teklif daha net olur:</p>
            <ul className="liste">
              {MESAJDA_OLSUN.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p>
              Paketlerin içeriği ve fiyatları{" "}
              <Link href="/fiyatlar" className="bag">
                fiyatlar sayfasında
              </Link>
              ; fiyatı neyin değiştirdiği{" "}
              <Link href="/rehber/web-sitesi-fiyatlari-neye-gore-degisir" className="bag">
                web sitesi fiyatları yazısında
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section data-zemin="koyu" aria-labelledby="kanallar" className="bolum">
        <div className="kap grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <h2 id="kanallar" className="baslik-2">
            Doğrudan arayın ya da yazın
          </h2>
          <dl className="grid gap-9">
            <div>
              <dt className="text-soluk">Telefon ve WhatsApp</dt>
              {SITE.telefonlar.map((t) => (
                <dd key={t} className="flex flex-wrap items-center gap-x-8">
                  <Telefon numara={t} className={ADRES} />
                  <a
                    href={whatsappBaglantisi(t)}
                    target="_blank"
                    rel="noopener"
                    aria-label={`WhatsApp’tan yazın: ${t}`}
                    className="bag inline-flex min-h-11 items-center gap-2"
                  >
                    <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                    WhatsApp
                  </a>
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-soluk">E-posta</dt>
              <dd>
                <a href={`mailto:${SITE.eposta}`} className={ADRES}>
                  {SITE.eposta}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-soluk">Görüşme</dt>
              <dd className="baslik-3 mt-1 max-w-[24em]">
                Türkiye’nin her yerinden çalışıyoruz; görüşmeler telefonla ya da görüntülü yapılır.
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
