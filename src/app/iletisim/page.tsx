import type { Metadata } from "next";
import Link from "next/link";
import IletisimSahnesi from "@/bilesenler/IletisimSahnesi";
import Iz from "@/bilesenler/Iz";
import Teklif from "@/bilesenler/Teklif";
import { SITE } from "@/site/ayarlar";
import { jsonLd, sayfaMetasi, sayfaVerisi } from "@/site/seo";

/** Teklif mesajında olursa işe yarayanlar (rehberdeki "fiyatı ne belirler" listesinin kısası). */
const MESAJDA_OLSUN = [
  "İşletmenizin adı ve ne iş yaptığınız",
  "Varsa mevcut siteniz ya da kullandığınız program",
  "Olmasını istediğiniz başlıca bölümler ve işler",
  "Ürün, sayfa ya da kullanıcı sayısı hakkında kabaca bir fikir",
  "Ne zamana yetişmesi gerektiği",
];

const SEO = {
  baslik: "İletişim ve Teklif Al",
  aciklama:
    "Web sitesi, e-ticaret, QR menü, mobil uygulama ya da özel yazılım için teklif alın: ne istediğinizi seçin, mesajınız hazırlansın, e-postayla gönderin.",
  yol: "/iletisim",
};

export const metadata: Metadata = sayfaMetasi(SEO);

export default function IletisimSayfasi() {
  const kanallar = [
    { ad: "E-posta", deger: SITE.eposta, adres: `mailto:${SITE.eposta}` },
    ...(SITE.whatsapp ? [{ ad: "WhatsApp", deger: `+${SITE.whatsapp}`, adres: `https://wa.me/${SITE.whatsapp}` }] : []),
    ...(SITE.telefon ? [{ ad: "Telefon", deger: SITE.telefon, adres: `tel:${SITE.telefon.replace(/\s/g, "")}` }] : []),
  ];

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
          <p className="on-yazi mb-9">
            Ne istediğinizi seçin, mesajınız hazırlansın. Gerisini görüşmede birlikte netleştiririz.
          </p>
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
            Doğrudan da yazabilirsiniz
          </h2>
          <dl className="grid gap-9">
            {kanallar.map((k) => (
              <div key={k.ad}>
                <dt className="text-soluk">{k.ad}</dt>
                <dd>
                  <a
                    href={k.adres}
                    {...(k.adres.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                    className="baslik-2 text-[min(6.2vw,var(--text-bas-2))] whitespace-nowrap underline decoration-cizgi-guclu decoration-1 underline-offset-[0.18em] hover:decoration-current"
                  >
                    {k.deger}
                  </a>
                </dd>
              </div>
            ))}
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
