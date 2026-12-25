// Kaynak: ayyildizrobotics.com, 25 Aralık 2026'da ziyaretçi olarak gezildi: /arac/sw20-parca-katalogu (24 kategori, 335
// aile, 3.297 varyant), /pim/pim-din7-parallel-pin (varyant seçince ölçü şeması değişiyor; PNG, STEP, DXF, PDF indirme),
// /de/ sürümü, /arac/metal-agirlik-hesaplama, /arac/membran-pres-teshis.
import type { IsSayfasi } from "./turler";

const sayfa: IsSayfasi = {
  adres: "ayyildiz-robotics",
  kod: "ayyildizrobotics",
  ustBaslik: "Üretici firma web sitesi örneği",
  seoBasligi: "Üretici Firma Sitesi Örneği: Ayyıldız Robotics",
  aciklama:
    "CNC torna ve membran pres yedek parçası üreten firmanın sitesi: 3.297 varyantlı parça kataloğu, ölçü şeması, CAD indirme, üç dil ve teklif listesi.",
  metin:
    "CNC hassas torna ve membran pres yedek parçası üreten bir firmanın sitesi. Alıcı 3.297 varyant içinden parçasını ölçüsüyle buluyor, teknik dosyasını indiriyor, teklif listesine ekliyor.",
  tarih: "2026-12-25",
  olgular: [
    { deger: "3.297", ad: "varyant katalogda" },
    { deger: "335", ad: "parça ailesi, ölçü şemasıyla" },
    { deger: "3 dil", ad: "Türkçe, İngilizce, Almanca" },
  ],
  baglantilar: [{ ad: "Siteyi aç", adres: "https://ayyildizrobotics.com", gosterim: "ayyildizrobotics.com" }],
  bolumler: [
    {
      baslik: "Parça koduyla da ölçüsüyle de bulunuyor.",
      paragraflar: [
        "Katalog 24 kategoriye ayrılıyor: pim, burç, mil, bağlantı elemanı, rakor, nozul ve diğerleri. Alıcı parça kodunu, adını ya da doğrudan çap ve boyu yazıyor.",
        "Malzeme, çap, tolerans ve DIN / ISO süzgeçleri listeyi daraltıyor. Her kategoride kaç aile ve kaç çeşit olduğu yazdığı için alıcı, firmanın neyi üretebildiğini aramaya başlamadan görüyor.",
      ],
      ekran: "ayyildiz-katalog",
      zemin: "koyu",
    },
    {
      baslik: "Ölçü şeması, seçilen varyanta göre değişiyor.",
      paragraflar: [
        "Parça sayfasında ölçü şeması ve 3B model var. Listeden başka bir varyant seçilince şemadaki çap ve boy da onun ölçüsüne dönüyor.",
      ],
      maddeler: [
        "Teknik resim PNG, model STEP, çizim DXF, teknik föy PDF olarak iniyor",
        "Malzeme ve adet seçimi aynı sayfada",
        "Fiyatlar yalnız onaylı firma üyelerine açılıyor",
        "Birden çok parça tek teklif listesinde toplanıyor",
      ],
      ekran: "ayyildiz-parca",
      zemin: "gri",
    },
    {
      baslik: "Almanca sürüm menüyle sınırlı değil.",
      paragraflar: [
        "Türkçe, İngilizce ve Almanca sayfaların her birinin kendi adresi var. Kategori adları, süzgeçler, tablo başlıkları ve malzeme açıklamaları da o dilde yazıyor.",
        "Yurt dışındaki alıcı aramayı kendi dilinde yapıp aynı parça koduna geliyor.",
      ],
      ekran: "ayyildiz-almanca",
      zemin: "mavi",
    },
    {
      baslik: "Hesap araçları da sitenin parçası.",
      paragraflar: [
        "Metal ağırlık hesaplama aracı; mil, boru, sac, lama, kare ve altıgen kesitin ağırlığını ölçüden buluyor. Koniklik ve devir hesaplama ile membran pres teşhis aracı da ücretsiz.",
        "Bu sayfaları mühendis ve ustabaşı, parça aramadığı gün de açabiliyor. Sonucun hemen altında parçayı ürettirmek için teklif bağlantısı duruyor.",
      ],
      ekran: "ayyildiz-agirlik",
      zemin: "acik",
    },
  ],
  benzer: {
    baslik: "Siz de üretiyorsanız",
    metin:
      "Tanıtım, diller ve teklif formu kurumsal tam paketin içinde. Ürün listeniz büyükse katalog ve hesap araçları buna ek iş olarak yazılı teklife girer.",
    paket: "kurumsal",
    hizmet: "kurumsal-site",
    satirlar: [
      ["Kurumsal sayfalar, blog, iletişim ve teklif formu", "Kurumsal tam pakette"],
      ["İngilizce ve Almanca sürüm", "Kurumsal tam pakette"],
      ["Ölçü süzgeçli katalog ve varyant tabloları", "Teklifle eklenir"],
      ["Onaylı üyelere açılan fiyat, teklif listesi", "Teklifle eklenir"],
      ["CAD ve PDF indirme, hesap araçları", "Teklifle eklenir"],
    ],
  },
  rehber: ["uretici-firma-web-sitesi", "tek-sayfa-mi-kurumsal-site-mi"],
};

export default sayfa;
