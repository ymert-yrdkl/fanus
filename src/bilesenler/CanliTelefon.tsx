import EkranGorseli from "./EkranGorseli";

/**
 * Telefon ekranında menünün görüntüsü. Menünün kendisini burada açan düğme 26 Aralık 2026'da kaldırıldı: müşterinin
 * menüsünde fotoğrafların çoğu açılmıyor. Düzelince geri alınabilir (git: 87bbb98).
 */
export default function CanliTelefon() {
  return (
    <div className="canli-telefon">
      <div className="canli-ekran">
        <EkranGorseli
          bicim="telefon"
          yol="/isler/emrepide-menu-telefon"
          boyut="24rem"
          alt="Emre Pide Salonu'nun QR menüsü telefonda: kategoriler, ürün fotoğrafları ve porsiyon fiyatları"
        />
      </div>
    </div>
  );
}
