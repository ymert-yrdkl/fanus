import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, EnvelopeSimple, Phone, WhatsappLogo, VideoCamera } from "@phosphor-icons/react/dist/ssr";
import BolumBasi from "@/bilesenler/BolumBasi";
import Teklif from "@/bilesenler/Teklif";
import FanusSahnesi from "@/sahne/FanusSahnesi";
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
    { ad: "E-posta", deger: SITE.eposta, adres: `mailto:${SITE.eposta}`, Ikon: EnvelopeSimple },
    ...(SITE.whatsapp
      ? [{ ad: "WhatsApp", deger: `+${SITE.whatsapp}`, adres: `https://wa.me/${SITE.whatsapp}`, Ikon: WhatsappLogo }]
      : []),
    ...(SITE.telefon
      ? [{ ad: "Telefon", deger: SITE.telefon, adres: `tel:${SITE.telefon.replace(/\s/g, "")}`, Ikon: Phone }]
      : []),
  ];

  return (
    <>
      <FanusSahnesi poz="son" />
      <main id="icerik" data-zemin="acik">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({ "@context": "https://schema.org", ...sayfaVerisi({ ...SEO, tur: "ContactPage" }) }),
          }}
        />
        <Teklif />
        {/* Teklifin nasıl ilerlediği: sayfa yalnız formdan ibaret kalmasın (arayanın sorusu: "teklif nasıl alınır?") */}
        <section
          data-zemin="acik"
          aria-labelledby="nasil-ilerler"
          className="relative z-10 bg-gece px-4 pt-10 sm:px-6 md:pt-14 lg:px-10"
        >
          <div className="mx-auto grid max-w-[90rem] gap-6 border-t border-cizgi-guclu pt-8 md:grid-cols-12 md:gap-8 md:pt-10">
            <h2 id="nasil-ilerler" data-belir className="ara-baslik md:col-span-4">
              Teklif nasıl ilerler?
            </h2>
            <div className="grid gap-5 md:col-span-8 lg:col-span-7">
              <p data-belir className="max-w-[44rem] text-lg leading-relaxed text-soluk">
                Yukarıda hizmeti ve paketi seçip işinizi kısaca anlatın; mesajınız hazırlanır, kendi e-postanızdan
                gönderirsiniz. Sonra işinizi, müşterinizi ve hedefinizi konuşuruz. Görüşmenin sonunda kapsamı ve fiyatı
                yazılı olarak alırsınız.
              </p>
              <p data-belir data-gecikme="0.08" className="max-w-[44rem] text-lg leading-relaxed text-soluk">
                Mesajınızda şunlar olursa teklif daha net olur:
              </p>
              <ul data-belir data-gecikme="0.12" className="grid gap-3 text-lg leading-relaxed text-krem">
                {MESAJDA_OLSUN.map((m) => (
                  <li key={m} className="flex gap-3.5">
                    <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-vurgu" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
              <p data-belir data-gecikme="0.16" className="max-w-[44rem] text-lg leading-relaxed text-soluk">
                Paketlerin içeriği ve fiyatları{" "}
                <Link
                  href="/fiyatlar"
                  className="text-vurgu underline decoration-current/35 underline-offset-4 transition-colors hover:decoration-current"
                >
                  fiyatlar sayfasında
                </Link>
                ; fiyatı neyin değiştirdiğini{" "}
                <Link
                  href="/rehber/web-sitesi-fiyatlari-neye-gore-degisir"
                  className="text-vurgu underline decoration-current/35 underline-offset-4 transition-colors hover:decoration-current"
                >
                  web sitesi fiyatları yazısında
                </Link>{" "}
                bulabilirsiniz.
              </p>
            </div>
          </div>
        </section>
        <section
          data-zemin="acik"
          aria-labelledby="kanallar"
          className="relative z-10 bg-gece px-4 pt-10 pb-20 sm:px-6 md:pt-14 md:pb-28 lg:px-10"
        >
          <div className="mx-auto max-w-[90rem]">
            <BolumBasi id="kanallar" etiket="Doğrudan" baslik="Doğrudan da yazabilirsiniz.">
              <ul className="mt-10 border-t border-cizgi-guclu md:mt-14">
                {kanallar.map((k, i) => (
                  <li key={k.ad} data-belir data-gecikme={String(i * 0.07)} className="border-b border-cizgi-guclu">
                    <a
                      href={k.adres}
                      {...(k.adres.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                      className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-5"
                    >
                      <span className="flex size-12 items-center justify-center rounded-full border border-cizgi-guclu text-vurgu transition-colors duration-500 group-hover:border-vurgu group-hover:bg-vurgu group-hover:text-gece">
                        <k.Ikon size={22} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="etiket block">{k.ad}</span>
                        <span className="mt-1 block font-baslik text-xl font-semibold tracking-[-0.015em] break-all md:text-2xl">
                          {k.deger}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                        className="text-soluk transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vurgu"
                      />
                    </a>
                  </li>
                ))}
                <li data-belir data-gecikme="0.2" className="border-b border-cizgi-guclu">
                  <div className="grid grid-cols-[auto_1fr] items-center gap-5 py-5">
                    <span className="flex size-12 items-center justify-center rounded-full border border-cizgi-guclu text-vurgu">
                      <VideoCamera size={22} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="etiket block">Görüşme</span>
                      <span className="mt-1 block leading-relaxed">
                        Türkiye&apos;nin her yerinden çalışıyoruz; görüşmeler telefonla ya da görüntülü yapılır.
                      </span>
                    </span>
                  </div>
                </li>
              </ul>
            </BolumBasi>
          </div>
        </section>
      </main>
    </>
  );
}
