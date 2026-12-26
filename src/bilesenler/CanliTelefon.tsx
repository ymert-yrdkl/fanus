"use client";

import { useState } from "react";
import { QR_MENU_ADRESI } from "@/site/qr-adres";
import { dugmeSinifi } from "./dugme";
import EkranGorseli from "./EkranGorseli";

/** Telefon ekranı: önce menünün görüntüsü, düğmeye basılınca yayındaki menünün kendisi yüklenir. */
export default function CanliTelefon() {
  const [acik, setAcik] = useState(false);
  return (
    <div className="canli-telefon">
      <div className="canli-ekran">
        {acik ? (
          <iframe src={QR_MENU_ADRESI} title="Emre Pide Salonu'nun QR menüsü" />
        ) : (
          <>
            <EkranGorseli
              bicim="telefon"
              yol="/isler/emrepide-menu-telefon"
              boyut="24rem"
              alt="Emre Pide Salonu'nun QR menüsü telefonda: kategoriler, ürün fotoğrafları ve porsiyon fiyatları"
            />
            <div className="canli-ac">
              <button type="button" className={dugmeSinifi.dolu} onClick={() => setAcik(true)}>
                Menüyü burada açın
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
