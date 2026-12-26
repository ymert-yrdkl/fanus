import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Referans } from "@/site/icerik";
import { isYolu } from "@/site/isler";
import EkranGorseli from "./EkranGorseli";

/** Bilgisayar ekranının sayfadaki eni (img `sizes`); telefonda bu görüntü indirilmez */
const MASAUSTU_BOYUTU = {
  genis: "(min-width: 64rem) 66vw, (min-width: 48rem) 100vw, 1px",
  yarim: "(min-width: 64rem) 46vw, 1px",
  tam: "(min-width: 48rem) 100vw, 1px",
};

const kaydir = (yuzde: number) => ({ "--kay": yuzde }) as CSSProperties;

/**
 * Yayındaki bir iş: üstte adı ve türü, altında sitenin gerçek ekranı. Ekran, sayfa kaydıkça kutunun içinde de kayar
 * (bolumler.css › .is-kay). `bicim`: "genis", "yarim" ve "tam" bilgisayar ekranını, "dar" telefon ekranını, "uc" uygulamanın üç
 * ekranını gösterir. Yana kayan dar duvarda ilk dördü telefon ekranına döner.
 */
export default function IsKutusu({
  is,
  bicim,
  baslikSeviyesi: Baslik = "h3",
  className = "",
}: {
  is: Referans;
  bicim: "genis" | "yarim" | "tam" | "dar" | "uc";
  baslikSeviyesi?: "h2" | "h3";
  className?: string;
}) {
  const telefon = is.uygulama?.[0] ?? is.telefon;
  return (
    <article className={`is-kutu is-${bicim} ${className}`}>
      <div className="is-isim">
        <Baslik className="baslik-3">
          <Link href={isYolu(is.kod)} className="kutu-bag">
            {is.ad}
          </Link>
        </Baslik>
        <p>{is.tur}</p>
        <ArrowUpRight size={24} weight="bold" aria-hidden="true" className="is-ok" />
      </div>
      <div className="is-sahne">
        {(bicim === "genis" || bicim === "yarim" || bicim === "tam") && is.masaustu && (
          <div className="is-masaustu is-kay" style={kaydir(bicim === "tam" ? 22 : 32)}>
            <EkranGorseli
              bicim="masaustu"
              yol={is.masaustu}
              boyut={MASAUSTU_BOYUTU[bicim]}
              alt={`${is.ad} sitesinin bilgisayardaki görünümü`}
            />
          </div>
        )}
        {bicim === "uc" && is.uygulama ? (
          <UcEkran ekranlar={is.uygulama} />
        ) : (
          telefon && (
            <div className="is-dar-ekran">
              {/* Uygulamanın ekran görüntüsü tek ekran boyunda: az kayar */}
              <div className="is-kay" style={kaydir(is.uygulama ? 9 : 26)}>
                <EkranGorseli
                  bicim={is.uygulama ? "uygulama" : "telefon"}
                  yol={telefon.yol}
                  boyut="(min-width: 64rem) 20vw, 60vw"
                  alt={telefon.aciklama}
                />
              </div>
            </div>
          )
        )}
      </div>
    </article>
  );
}

/** Üç telefon ekranı (mobil uygulama, QR menü): geniş ekranda basamaklı durur, dar ekranda yana kayar */
export function UcEkran({
  ekranlar,
  bicim = "uygulama",
}: {
  ekranlar: { yol: string; aciklama: string }[];
  bicim?: "uygulama" | "menu";
}) {
  return (
    <div className="uc-ekran kaydirma-gizli" tabIndex={0} role="group" aria-label="Ekran görüntüleri">
      {ekranlar.map((e) => (
        <EkranGorseli key={e.yol} bicim={bicim} yol={e.yol} boyut="(min-width: 64rem) 24vw, 60vw" alt={e.aciklama} />
      ))}
    </div>
  );
}
