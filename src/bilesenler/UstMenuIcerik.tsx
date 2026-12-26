import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { SITE, whatsappBaglantisi } from "@/site/ayarlar";
import { fiyatYaz, HIZMETLER, KDV_EKI, PAKETLER, REFERANSLAR, type HizmetKodu } from "@/site/icerik";
import { SAYFALAR } from "@/site/menu";
import { REHBER } from "@/site/rehber";
import { SAHNELER } from "@/site/sahneler";
import EnDusukFiyat from "./EnDusukFiyat";
import Gorsel from "./Gorsel";
import MenuBaglantisi from "./MenuBaglantisi";
import Telefon from "./Telefon";

const enDusukFiyat = Math.min(...PAKETLER.flatMap((p) => p.fiyat ?? []));

/** Sayfanın kısa bilgisi: telefon menüsünde adının altında yazar, bilgisayarda üzerine gelince çıkar. */
export const MENU_BILGILERI: Record<string, string> = {
  "/hizmetler": `${HIZMETLER.length} canlı örnek`,
  "/isler": `${REFERANSLAR.length} iş yayında`,
  "/fiyatlar": `${fiyatYaz(enDusukFiyat)}’dan ${KDV_EKI}`,
  "/rehber": `${REHBER.length} yazı`,
  "/iletisim": "Türkiye geneli",
};

/** Hizmetin kendi fanusu, kaidesinde içindeki işin adı. Hizmetin adı yanında yazdığı için alt metni boş. */
function HizmetFanusu({ kod, boyut }: { kod: HizmetKodu; boyut: string }) {
  return (
    <span className="menu-fanus">
      <Gorsel
        yol={`/sahne/${kod}-kare`}
        boylar={[480, 750, 1120]}
        boyut={boyut}
        alt=""
        width={1120}
        height={1120}
        loading="lazy"
      />
      <span className="menu-tabela" aria-hidden="true">
        {SAHNELER[kod].is}
      </span>
    </span>
  );
}

function Whatsapp({ numara, className, children }: { numara: string; className: string; children?: ReactNode }) {
  return (
    <a
      href={whatsappBaglantisi(numara)}
      target="_blank"
      rel="noopener"
      aria-label={`WhatsApp: ${numara}`}
      className={className}
    >
      <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
      {children}
    </a>
  );
}

/** "Hizmetler"in açılır paneli: ekranın enini kaplayan beş hücre; fanus, ad, fiyat. */
export function HizmetPaneli() {
  return (
    <ul>
      {HIZMETLER.map((h) => (
        <li key={h.kod}>
          <MenuBaglantisi adres={`/hizmetler/${h.adres}`}>
            <HizmetFanusu kod={h.kod} boyut="min(24vw, 29rem)" />
            <span className="ust-panel-yazi">
              <b className="baslik-4">{h.kisaAd}</b>
              <EnDusukFiyat adres={h.adres} />
              <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
            </span>
          </MenuBaglantisi>
        </li>
      ))}
    </ul>
  );
}

/** Üst menünün sağındaki iki hücre: numara ve WhatsApp. */
export function MenuIletisim() {
  const numara = SITE.telefonlar[0];
  return (
    <>
      <Telefon numara={numara} className="ust-hucre ust-tel" />
      <Whatsapp numara={numara} className="ust-hucre ust-wa">
        <span>WhatsApp</span>
      </Whatsapp>
    </>
  );
}

/** Telefon menüsü: beş hizmet fanusu ve fiyatıyla beş satır, öteki sayfalar ikişer hücre, iki numara, teklif düğmesi. */
export function MenuPenceresi() {
  const [hizmetler, ...sayfalar] = SAYFALAR;
  return (
    <>
      <MenuBaglantisi adres={hizmetler.adres} className="menu-sayfa menu-ilk">
        <b className="baslik">{hizmetler.ad}</b>
        <small>{MENU_BILGILERI[hizmetler.adres]}</small>
      </MenuBaglantisi>
      <ul className="menu-hizmetler">
        {HIZMETLER.map((h) => (
          <li key={h.kod}>
            <MenuBaglantisi adres={`/hizmetler/${h.adres}`} className="menu-hizmet">
              <HizmetFanusu kod={h.kod} boyut="6.5rem" />
              <b>{h.kisaAd}</b>
              <EnDusukFiyat adres={h.adres} />
            </MenuBaglantisi>
          </li>
        ))}
      </ul>
      <ul className="menu-sayfalar">
        {sayfalar.map((s) => (
          <li key={s.adres}>
            <MenuBaglantisi adres={s.adres} className="menu-sayfa">
              <b className="baslik">{s.ad}</b>
              <small>{MENU_BILGILERI[s.adres]}</small>
            </MenuBaglantisi>
          </li>
        ))}
      </ul>
      <ul className="menu-telefonlar">
        {SITE.telefonlar.map((numara) => (
          <li key={numara}>
            <Telefon numara={numara} />
            <Whatsapp numara={numara} className="menu-wa" />
          </li>
        ))}
      </ul>
      <Link href="/iletisim" className="menu-teklif">
        Teklif al
        <ArrowRight size={22} weight="bold" aria-hidden="true" />
      </Link>
    </>
  );
}
