# Kontrol listesi: fanussoft.com

Kaynak: `seo-sistemi/KONTROL-LISTESI.md`. İşaretleme 24 Aralık 2026. [x] tamam · [ ] eksik · [-] bu siteye uymuyor.

## 0. İşe başlamadan

- [x] Tanışma formu: [tanisma-formu.md](tanisma-formu.md) (sorulacak satırlar var)
- [x] Sektör (hizmet/ajans) ve mevzuat okundu; özel yasak yok, KDV gösterimi ve yorum kuralı tanışma formunda
- [x] Yetkiler: alan adı ve DNS (İHS, Yusuf), Search Console (softfanus@gmail.com). [-] Analytics yok, [-] Merchant gerekmez
- [x] "fanussoft yorumlar / şikayet" arandı: sonuç yok
- [x] İlk denetim raporu: `raporlar/fanussoft.com-2026-12-24.json`

## 1. Google okuyabiliyor mu

- [x] Önemli sayfalarda `noindex` yok, robots.txt açık (yapay zekâ arama botları dahil)
- [x] Asıl metin ve bağlantılar ilk HTML'de (statik üretim)
- [x] Başlık ve canonical `<head>` içinde; `?paket=` adresleri temiz adrese canonical
- [ ] `http` sürümü 302 ile https'e gidiyor (Coolify vekili; 301/308 olmalı). https www ve .com.tr 308 ile tamam. HSTS açık olduğu için etkisi küçük; değişiklik sunucuda, Ahmet'in onayıyla
- [x] Olmayan sayfa 404
- [x] Site haritası temiz, tarihleri gerçek, robots.txt'te yazıyor
- [x] Kırık iç bağlantı yok (`npm run denetim`)
- [-] Güvenlik duvarı yok
- [-] Sepet, giriş, panel yok

## 2. Sayfalar

- [x] Her önemli aramanın tek sayfası var (plan `docs/seo.md`)
- [x] Başlıklar farklı, 60 harf içinde, aranan söz başta; tek H1
- [x] İlk cümle soruyu cevaplıyor (hizmet sayfalarında "nedir" bölümü)
- [ ] Rakipte olmayan gerçek bilgi: fiyatlar ve canlı örnekler var; **proje sayfaları yok** (sorun, yapılan iş, süre, sonuç; Yusuf'un bilgisi gerekir)
- [x] Birbirinin aynısı sayfa yok
- [x] Kaynağı olmayan söz yok (24 Aralık taraması, altbilgi dahil)
- [x] Şehir adı değişen kopya sayfa yok
- [x] Her sayfada sonraki adım (Teklif al)

## 3. Yapısal veri ve görünüm

- [x] Zorunlu alanlar dolu (24 Aralık: uygulama fiyatı eklendi)
- [x] İşletme kendine yıldız vermemiş
- [x] İşaretlenen her bilgi sayfada görünüyor
- [x] ICO simge (24 Aralık: `src/app/favicon.ico`, 16-96 piksel)
- [x] Paylaşım görseli
- [ ] Zengin Sonuçlar Testi önemli sayfalarda (elle)

## 4. Hız ve telefon

- [x] PageSpeed: masaüstü 99-100, telefon 94-97 (27 Ekim - 17 Aralık ölçümleri)
- [x] Görsellerde boyut yazılı
- [x] Telefonda menü ve form rahat
- [x] İçeriği kapatan pencere yok, geri tuşu çalışıyor

## 5. Güven

- [ ] Unvan, adres, telefon görünür: yok (24 Aralık: telefon şimdilik yok; KVKK sayfası şimdilik açılmayacak)
- [-] Yorum düzeni: sitede yorum yok
- [x] Cevapsız yorum ve şikâyet yok
- [x] Paket içerikleri, yıllık yenileme ve KDV notu açık
- [-] Analytics yok

## 6. Site dışı

- [-] Google İşletme Profili: yalnız internetten çalışan işletme için uygun değil
- [-] Yandex ve Apple Haritalar: aynı sebep
- [ ] Sosyal profillerde site adresi (hesap yok)
- [ ] Adı geçen haber ve listelerden bağlantı (henüz adı geçen yer yok)

## 7. Açılış

- [x] Denetim temiz (kritik yok)
- [x] Search Console doğrulandı, site haritası gönderildi
- [x] IndexNow. [ ] Bing Webmaster, [ ] Yandex Webmaster (hesap Yusuf'ta)
- [x] Kayıt isteği (27 Ekim; 17 Aralık: ana sayfa ve iki yeni yazı)
- [x] Eski adresler kendi karşılığına yönleniyor
- [ ] **Formdan deneme mesajı geldi: hayır, merhaba@fanussoft.com kutusu yok**

## 8. Her hafta ve her ay

[olcum-tablosu.md](olcum-tablosu.md). Aylık denetim `--onceki` ile ([OKU.md](OKU.md)).
