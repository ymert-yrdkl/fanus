import Link from "next/link";
import { REFERANSLAR } from "@/site/icerik";
import IsKutusu from "./IsKutusu";

/** Ana sayfadaki yer ve en (12 sütun). is-ilk / is-son: kutu ekranın sol / sağ kenarında, yazısı sayfa kenarına hizalı */
const YERLER: { kod: string; bicim: "yarim" | "dar"; sutun: string }[] = [
  { kod: "dijitalbaskimerkezim", bicim: "yarim", sutun: "is-ilk lg:col-span-6" },
  { kod: "ayyildizrobotics", bicim: "yarim", sutun: "is-son lg:col-span-6" },
  { kod: "emrepide", bicim: "dar", sutun: "is-ilk lg:col-span-4" },
  { kod: "patiskor", bicim: "dar", sutun: "lg:col-span-4" },
  { kod: "nfcqrkartim", bicim: "dar", sutun: "is-son lg:col-span-4" },
];

/** Ana sayfada yayındaki işler: üstte iki bilgisayar, altta üç telefon ekranı. Telefonda kutular yana kayar. */
export default function IslerDuvari() {
  return (
    <section data-zemin="koyu" aria-labelledby="isler-baslik" className="pt-[clamp(4.5rem,8.5vw,9.5rem)]">
      <div className="kap bas">
        <h2 id="isler-baslik" className="baslik-1">
          Yayında olan işler.
        </h2>
        <div>
          <p className="on-yazi">Ekranlar sitelerin ve mağazanın kendisinden. Hepsini açıp kullanabilirsiniz.</p>
          <Link href="/isler" className="bag mt-3 inline-flex min-h-11 items-center">
            Bütün işler
          </Link>
        </div>
      </div>
      <div className="duvar duvar-ana kaydirma-gizli mt-10 md:mt-16">
        {YERLER.map(({ kod, bicim, sutun }) => (
          <IsKutusu key={kod} is={REFERANSLAR.find((r) => r.kod === kod)!} bicim={bicim} className={sutun} />
        ))}
      </div>
    </section>
  );
}
