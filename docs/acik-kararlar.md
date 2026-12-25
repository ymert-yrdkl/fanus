# Açık kararlar (Yusuf)

Sitede yer tutucu olan ya da onay bekleyen bilgiler. İletişim değerleri `src/site/ayarlar.ts`, fiyat ve paket metinleri
`src/site/icerik.ts` içinde. Son güncelleme 25 Aralık 2026 (yeni tasarım).

## Önce bunlar

| Konu                | Şu an                                             | Not                                                                                      |
| ------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| E-posta kutusu      | `merhaba@fanussoft.com`, alan adının MX kaydı yok | Siteden gönderilen teklifler ulaşmıyor. Kutu açılmalı ya da çalışan bir adres yazılmalı. |
| Telefon ve WhatsApp | 0552 577 14 11 ve 0552 553 43 40 (26 Aralık 2026) | İkisinde de WhatsApp var. Teklif formu ilk numaraya gider (`telefonlar` sırası).         |

## Metinlerdeki taahhütler

| Konu                                    | Şu an                                            | Not                                                                                                                                                                                                            |
| --------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Süreç ve sorular                        | taslak                                           | "Görüşmeden sonra yazılı teklif ve takvim", "teklifte olmayan bir kalem sonradan faturaya eklenmez", "alan adı, sunucu, yedek ve güncellemeler bizde" birer taahhüttür; doğru değilse `icerik.ts`'te düzeltin. |
| Fiyatlar                                | Yusuf'un verdiği (21 Ekim 2026)                  | Tek sayfa ₺9.999, tam paket ₺45.000, e-ticaret ₺65.000, QR menü ₺9.999'dan; yenileme ₺2.399/yıl. Özel yazılım ve mobil uygulama teklifle; başlangıç fiyatı verilirse güçlü olur.                               |
| KDV                                     | Her fiyatın yanında "+KDV" (Yusuf, 22 Ekim 2026) | Yapılandırılmış veride `valueAddedTaxIncluded: false`. Ticari Reklam Yönetmeliği m.13/2 tüketiciye vergiler dahil fiyat ister: KDV dahil tutar da yazılabilir (11.998,80 / 54.000 / 78.000 / 2.878,80).        |
| Yenileme ne zaman başlar                | belirtilmedi                                     | İlk yılın barındırması paket fiyatının içinde mi, yenileme ikinci yıldan mı başlıyor?                                                                                                                          |
| Yenilemeye dahil olanlar                | taslak                                           | Sunucu, SSL, güncelleme, yedekleme, izleme, küçük değişiklik desteği (`YENILEMEYE_DAHIL`). Alan adı ücreti yazılmadı.                                                                                          |
| Paket özellikleri                       | taslak                                           | Listeler Claude'un önerisi (`PAKETLER`, `HIZMETLER[].ozellikler`). Örn. tek sayfada "içeriği biz güncelleriz", QR'da "başlangıç fiyatı tek dilli standart menü için" birer taahhüt.                            |
| Pakette olmayanlar                      | kısmen yazıldı                                   | Kurumsal e-posta, çeviri, metin yazımı, fotoğraf, logo, QR baskısı; ödeme bölünmesi, teslim süresi, değişiklik hakkı, kaynak kodun kimde kalacağı. Karar verilince paketlere ve sorulara eklenir.              |
| QR menüde içerik, alerjen, kalori alanı | bilinmiyor                                       | "QR menü zorunlu mu" yazısı müşteriye bunu sordurtuyor; bizdeki cevap da yazılı olmalı.                                                                                                                        |

## Yayın sonrası incelemeden çıkan sorular (26 Aralık 2026)

- **Alan adı ücreti** yenilemeye dahil mi? Fiyatlar sayfası "bize yılda bir yenileme ödersiniz" diyor, alan adını söylemiyor.
- **Düzeltme hakkı**: "Beğenene kadar düzeltiriz" sınırsız söz olduğu için "Siz onaylamadan kodlamaya geçmeyiz" oldu. Tur sayısı?
- QR menüde ürün sınırı yok (Yusuf, 26 Aralık 2026). Fiyatlara revize gelecek (Yusuf); o zamana kadar bugünkü hâli kalır.
- **PatiSkor** ortak ürün olarak mı yazılsın? NFC QR Kartım artık "Kendi ürünümüz" diye geçiyor.

## İçerik bekleyenler

- **Hakkımızda**: kim yapıyor, kaç yıldır, varsa ekip ve fotoğraf. Sitenin en zayıf yanı güven.
- **Müşteri sözü**: izinli tek bir cümle bile iş sayfalarını güçlendirir.
- **Yeni işler**: Düzpor, İspir Cafe, Cahit Vuruş Kuyumculuk, Zensori Home, The Mono Atelier, Cahit Vuruş Yapı; müşterileriyle
  konuşulunca eklenir.
- **Instagram** ve KVKK sayfası (Yusuf 24 Aralık'ta "şimdilik yok" dedi).

## Referans sitelerde görülen sorunlar (25 Aralık 2026)

- **menu.emrepide.com.tr ve emrepide.com.tr**: menüde 20, sitede 1 ürün fotoğrafı açılmıyor. Next görsel iyileştiricisi,
  adında Türkçe harf ve boşluk olan dosyalara (`kavurmalı pide.png` gibi) 400 dönüyor. Dosya adları sade harfle yazılırsa
  (`kavurmali-pide.png`) düzelir. Buradaki ekran görüntülerinde fotoğraflar sitenin kendi ham dosyasıyla gösterildi
  (`scripts/referans-gorselleri.mjs`, `scripts/yakin-cekim.mjs`). Düzelene kadar QR menü sayfasındaki "Menüyü burada açın"
  düğmesi kaldırıldı (`CanliTelefon.tsx`).
