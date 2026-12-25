import Cagri from "@/bilesenler/Cagri";

export default function BulunamadiSayfasi() {
  return (
    <main id="icerik">
      <Cagri
        baslikSeviyesi="h1"
        sol={["Bu", "fanus"]}
        sag={["boş", "çıktı."]}
        metin="Aradığınız sayfa yok: adres yanlış yazılmış ya da sayfa kaldırılmış olabilir."
        birinci={{ ad: "Ana sayfaya dön", adres: "/" }}
        ikinci={{ ad: "Hizmetler", adres: "/hizmetler" }}
        tabela="404"
      />
    </main>
  );
}
