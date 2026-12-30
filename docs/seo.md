# fanussoft SEO

Hedef (17 Aralık 2026, Yusuf): Türkiye'nin herhangi bir yerinden "web sitesi yaptırma", "e-ticaret sitesi yaptırma",
"kurumsal web sitesi fiyatları", "QR menü", "mobil uygulama yaptırma", "yazılım yaptırmak" gibi arayan kişinin
karşısına fanussoft çıksın; yapay zekâ aramalarında da (ChatGPT, Claude, Perplexity, Gemini, Google'ın yapay zekâ
özetleri). **Şehir hedeflenmez**: "Düzce" hiçbir sayfada geçmez, hizmet bölgesi bütün Türkiye. Ziyaret edilecek ofis
yok, iş uzaktan yürür.

Sıralamayı teknik taraftan sonra en çok üç şey belirler: başka sitelerden gelen bağlantılar ve marka anılmaları,
düzenli yeni içerik, sitenin yaşı. Alan adı Ekim 2026'da alındı; ülke genelindeki rekabetçi aramalarda yükselmek
aylar sürer.

**SEO sistemi** (24 Aralık 2026'dan beri): `C:\Users\yusuf\Projeler\seo-sistemi` (bütün projelerin ortak SEO rehberi,
sektör ve mevzuat dosyaları, denetim aracı). fanussoft'un sektörü hizmet/ajans, denetim türü `kurumsal`. Kayıtlar
(tanışma formu, kontrol listesi, ölçüm tablosu, denetim raporları) [seo/](../seo/OKU.md) klasöründe. İlk kontrol
listesi 17 Aralık'ta [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)'dan alınmıştı (yalnız
okundu).

## Anahtar kelime planı

Her sayfa tek bir arama niyetine bakar; iki sayfa aynı ana kelimeye yarışmaz. Kelimeler Google'ın Türkiye otomatik
tamamlamasından (17 Aralık 2026). Başlık ve açıklama `src/site/seo.ts` › `sayfaMetasi` ile yazılır; hizmet
sayfalarınınki `src/site/icerik.ts` › `seoBasligi`, `seoAciklamasi`, rehberinki `src/site/rehber/<yazı>.ts`, iş
sayfalarınınki `src/site/isler/<iş>.ts`.

| Sayfa                                 | Ana arama                                          | Başlık                                             |
| ------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `/`                                   | web sitesi yaptırma                                | Web Sitesi Yaptırma, E-ticaret ve Özel Yazılım     |
| `/hizmetler`                          | web tasarım ve yazılım hizmetleri                  | Web Tasarım ve Yazılım Hizmetleri                  |
| `/hizmetler/e-ticaret`                | e-ticaret sitesi yaptırma, fiyatları               | E-ticaret Sitesi Yaptırma ve Fiyatı                |
| `/hizmetler/kurumsal-site`            | kurumsal web sitesi yaptırma, fiyatları, paketleri | Kurumsal Web Sitesi Yaptırma ve Fiyatları          |
| `/hizmetler/ozel-yazilim`             | yazılım yaptırmak, özel yazılım, otomasyon         | Özel Yazılım Yaptırma ve İş Otomasyonu             |
| `/hizmetler/mobil-uygulama`           | mobil uygulama yaptırma                            | Mobil Uygulama Yaptırma: iOS ve Android            |
| `/fiyatlar`                           | web sitesi fiyatları (yıl)                         | Web Sitesi Fiyatları (yıl): Kurumsal ve E-ticaret  |
| `/isler`                              | web sitesi örnekleri, referanslar                  | Web Sitesi Örnekleri ve Referanslar                |
| `/rehber`                             | web sitesi, e-ticaret ve yazılım rehberi           | Web Sitesi, E-ticaret ve Yazılım Rehberi           |
| `/isler/ayyildiz-robotics`            | üretici firma sitesi, parça kataloğu örneği        | Üretici Firma Sitesi Örneği: Ayyıldız Robotics     |
| `/isler/dijital-baski-merkezim`       | e-ticaret sitesi örneği                            | E-ticaret Sitesi Örneği: Dijital Baskı Merkezim    |
| `/isler/emre-pide`                    | restoran web sitesi, QR menü örneği                | Restoran Web Sitesi ve QR Menü Örneği: Emre Pide   |
| `/rehber/<yazı>`                      | bilgi arayan sorular ("ne kadar", "neler gerekir") | yazının kendi başlığı                              |
| `/rehber/etbis-kaydi`                 | etbis kaydı, etbis kayıt zorunluluğu               | ETBİS Kaydı Nasıl Yapılır, Kimlere Zorunlu? (2027) |
| `/rehber/trendyol-komisyon-hesaplama` | trendyol komisyon hesaplama                        | Trendyol Komisyon Hesaplama ve Kâr Hesabı          |
| `/rehber/kdv-hesaplama`               | kdv hesaplama, kdv dahil / hariç                   | KDV Hesaplama: KDV Dahil ve Hariç Tutar Bulma      |
| `/rehber/desi-hesaplama`              | desi hesaplama                                     | Desi Hesaplama: Kargo Desisi Nasıl Hesaplanır?     |
| `/rehber/barkod-olusturma`            | barkod oluşturma                                   | Barkod Oluşturma: Ücretsiz EAN-13 ve Code 128      |
| `/iletisim`                           | teklif                                             | İletişim ve Teklif Al                              |

Kurallar:

- Başlık 60, açıklama 160 karakteri geçmez (denetim uyarır); hedef açıklama 130-155.
- Açıklama başlığı tekrar ederek başlamaz; sayfada yazmayan bir iddia başlığa ya da açıklamaya girmez; fiyat varsa
  PAKETLER'den gelir (`paketFiyati`).
- Ana kelime başlıkta, H1'in ilk satırında, açıklamada ve sayfanın ilk paragrafında geçer.
- **Şehir sayfası açılmaz** ("İstanbul web tasarım", "Ankara web sitesi" gibi): şehir adı değiştirilince de aynı
  kalan sayfalar Google'ın "kapı sayfası" (doorway) saydığı spam türüdür; ülke geneline hizmet sayfaları ve rehber
  yazılarıyla çıkılır.
- Fiyat sayfası, fiyat rehberi ve kurumsal site sayfası ayrı niyete bakar: `/fiyatlar` "web sitesi fiyatları",
  rehber yazısı "fiyat neye göre değişir", kurumsal sayfa "kurumsal web sitesi yaptırma / fiyatları".

## Sitede olanlar

- **H1'de anahtar kelime**: her sayfada H1'in küçük ilk satırı aranan kelime, büyük satırı slogan. İç sayfalarda
  `SayfaBasi` › `ustBaslik` (hizmetlerde `icerik.ts` › `ustBaslik`); ana sayfada (17 Aralık 2026) "Web sitesi,
  e-ticaret ve özel yazılım · Türkiye'nin her yerine" (`AnaSahne.tsx`).
- **Hizmet sayfalarında kısa tanım** (17 Aralık 2026, `icerik.ts` › `nedir`): sayfa başının hemen altında "E-ticaret
  sitesi nedir, kimler yaptırmalı?" gibi bir soru ve ilk cümlesinde cevap veren iki paragraf. Google ve yapay zekâ
  aramaları sayfanın başındaki, kendi başına anlaşılan bu tür bölümleri alıntılar. Her hizmette 5 soru-cevap;
  bölüm başlıklarında hizmetin adı ("Kurumsal web sitesi fiyatları.").
- **Rehber** (`/rehber`, `src/site/rehber/`, her yazı ayrı dosya): 14 yazı (30 Aralık 2026'da dört araç ve ETBİS yazısı eklendi; 28 Aralık 2026'da iki QR menü yazısı menu.fanussoft.com'a yönlendi). 25 Aralık 2026'da beşi eklendi (QR menü
  zorunlu mu, e-ticaret sitesi maliyeti, üretici firma sitesi, yaptırırken dikkat edilecekler, site yenileme), altı
  eskisi güçlendirildi: her yazı başlıktaki soruya cevap veren "Kısa cevap" kutusuyla açılır, tablo ve gerçek
  işlerden ekran görüntüsü taşır, sonunda bir hizmete ve bir işe bağlanır. Yasal bilgiler resmî kaynaklı; kaynak
  listesi ve "son kontrol" günü sayfada görünür, yapılandırılmış veride `citation`. Article verisi rehbere bağlı
  (`isPartOf`), değişen yazının `guncelleme` tarihi hem sayfada hem veride.
- **İş sayfaları** (25 Aralık 2026, `/isler/<iş>`, `src/site/isler/`): üç yayındaki işin nasıl çalıştığı, sitenin kendi
  ekranlarıyla. Yalnız sitede görünen şey yazılır; ziyaret, satış ya da süre gibi ölçülmemiş sonuç yazılmaz. "Bu
  sitede olan / sizin sitenizde" tablosu standart paketi özel işten ayırır. Article verisi, `about` müşterinin sitesi.
- **Adres**: "Özel yazılım ve otomasyon" sayfası `/hizmetler/ozel-yazilim` (eski `/hizmetler/web-otomasyonu` kalıcı
  yönlenir, `next.config.ts`).
- **Başlık, açıklama, kanonik adres, paylaşım etiketleri** her sayfada ayrı (Next bu alanları birleştirmiyor).
- **Yapılandırılmış veri** (schema.org, `src/site/seo.ts`): her sayfada işletme (ProfessionalService: ad, logo,
  adres yalnız ülke, hizmet bölgesi Türkiye `HIZMET_BOLGESI`, fiyat aralığı, hizmet kataloğu) ve web sitesi; her
  sayfanın kendi düğümü; kırıntı yolu; hizmet sayfalarında Service + fiyatlı Offer + SSS (FAQPage); rehberde
  Article; işlerde WebSite ve MobileApplication (ücretsiz uygulamada fiyat 0). SSS zengin sonucu 7 Mayıs 2026'da
  tamamen kalktı: eski FAQPage verisi zarar vermez, kalır; yeni sayfaya bunun için eklenmez. HowTo kullanılmaz.
  Kendi sitemizde yorum ya da puan verisi (Review, AggregateRating) yazılmaz.
- **Site haritası** `/sitemap.xml`: her sayfa, içeriğinin son değiştiği gün (`seo.ts` › `SAYFALARIN_GUNCELLENMESI`;
  rehber yazılarında kendi tarihleri), sayfadaki görseller. Derleme tarihi yazılmaz: Google lastmod'u ancak doğruysa
  dikkate alır. priority ve changefreq yok (Google okumuyor). **Sayfa metni değişince `SAYFALARIN_GUNCELLENMESI`'ni
  güncelleyin.**
- **robots.txt**: her arayıcıya açık (yapay zekâ arayıcıları dahil), site haritası adresi.
- **/llms.txt**: yapay zekâ aramaları için sitenin düz metin özeti; `src/app/llms.txt/route.ts`, bilgiler src/site'tan.
  Google'a göre yapay zekâ aramaları için gerekmez (seo-sistemi bölüm 11); zararı yok, kalır, emek harcanmaz.
- **Arama motoru ayarları**: büyük görsel önizlemesi, sınırsız alıntı, dil `tr`, logo `/logo.png` (512), Apple
  simgesi, `manifest.webmanifest`; HSTS; hreflang tr-TR ve x-default. Site simgesi `src/app/favicon.ico` (16-96 px;
  Google arama sonucunda SVG simge göstermiyor) ve `icon.svg`.
- **İç bağlantı**: her rehber yazısına başka yazılardan metnin içinden en az 3 bağlantı (24 Aralık 2026); yeni yazı
  eklenince eski yazılardan da ona bağlantı verilir.
- **IndexNow**: `public/<anahtar>.txt` ve `npm run indexnow` (Bing, Yandex, Seznam, Naver).
- **Doğrulama etiketleri**: `src/site/ayarlar.ts` › `dogrulama` (Google, Bing, Yandex). Boşken yazılmaz.
- **Hız**: sitede animasyon kütüphanesi ve 3B yok (25 Aralık 2026), hareket CSS; yazı tipleri kendi sunucumuzdan ve
  küçültülmüş; görseller önceden boylanmış AVIF ve WebP. Ayrıntı CLAUDE.md'de.

## Trafik sayfaları (30 Aralık 2026)

Hizmet aramalarının Türkiye'deki toplamı küçük; gösterimi büyütmek için e-ticaret yapacak işletmenin zaten aradığı
hesaplara sayfa açıldı (Google Trends, son 12 ay: "kdv hesaplama" "web tasarım"ın yaklaşık dört katı aranıyor;
"etbis" 18 Aralık'ta haberlerle birden arttı). Dört araç tarayıcıda çalışır, veri göndermez.

**Ayda bir yeniden okunacaklar**: Trendyol hizmet bedeli ve kargo baremi (`trendyol-komisyon-hesaplama.ts`), her Aralık
ETBİS cezaları ve KEP ücreti (`etbis-kaydi.ts`), KDV oranları. Tutar değişince `guncelleme` ve `kaynaklar.kontrol` de değişir.

## Sıradaki site işleri (bilgi ya da onay gerektirir)

1. **Hakkımızda sayfası**: kim olduğumuz, deneyim, çalışma şekli, gerçek adla imza (en az 400 kelime). Google'ın
   güven ölçütlerinde (E-E-A-T) en ağır eksik bu; rehber yazılarına da yazar olarak bağlanır (Person verisi). Yusuf'un
   bilgisi gerekir.
2. **Gizlilik ve KVKK sayfası**: güven sinyali ve denetim bulgusu. Sitede çerez ve analitik yok, form sunucuya veri
   göndermiyor; aydınlatma metninde veri sorumlusunun adı ya da unvanı ve adresi gerekir. 24 Aralık: Yusuf "şimdilik
   açma" dedi.
3. **Proje sayfalarının eksikleri**: üç sayfa yazıldı (25 Aralık 2026). İşin ne kadar sürdüğü, ölçülmüş sonuç ve
   müşterinin izinli sözü Yusuf'un bilgisini bekliyor; gelince ilgili `src/site/isler/<iş>.ts` dosyasına eklenir.
   Yalnız müşterinin onayladığı gerçek bilgi yazılır. Yeni işler (Düzpor, İspir Cafe, Zensori Home…) izinle eklenir.
4. **Rehbere düzenli yazı**: ayda bir. Adaylar (otomatik tamamlamadan): "mobil uygulama yaptırma ücreti", "web sitesi
   kurmak ne kadar sürer". Yeni yazı ancak eskilerin cevaplamadığı bir soru varsa açılır; bir hizmet sayfasına ve iki
   kardeş yazıya bağlanır.

## Yusuf'un yapacakları (hesap gerektirir; önem sırasıyla)

1. **Google Search Console** (26 Ekim 2026'da kuruldu: softfanus@gmail.com, mülk `https://fanussoft.com/`, HTML
   etiketiyle doğrulandı, site haritası gönderildi). Yeni sayfa eklenince URL denetimi › dizine eklenmesini iste.
   Performans raporu, hangi kelimelerle göründüğümüzün tek ölçülmüş kaynağı; ayda bir bakılır.
2. **Bing Webmaster Tools**: bing.com/webmasters › Search Console'dan içe aktar (tek tık). Copilot ve
   ChatGPT'nin arama özelliği Bing'in dizininden de yararlanır. **Yandex Webmaster**: webmaster.yandex.com › site ekle › meta etiketi kodunu
   `dogrulama.yandex`'e yaz.
3. **Bağlantılar ve anılmalar** (ülke genelinde en etkili adım; 24 Aralık'ta adımız hiçbir dış sayfada geçmiyor,
   "fanussoft" araması benzer adlı yabancı firmalara çıkıyor): müşteri sitelerinde yalnız firma adıyla "fanussoft"
   bağlantısı, `rel="nofollow"`, müşterinin onayıyla (anahtar kelimeli "web tasarım" bağlantısı konmaz); LinkedIn /
   YouTube / GitHub'da aynı ad ve fanussoft.com bağlantısı; haber değeri olan bir iş olursa yerel basın. Tanıtım
   yazısı satın alınmaz (Google'da ihlal, Türk hukukunda örtülü reklam).
4. **Yorumlar**: İşletme Profili olmadığı için Google yorumu toplanamaz. Müşterinin izinli sözü proje sayfasında
   yazılır, yıldız olarak işaretlenmez (Ticari Reklam Yönetmeliği m.28/B).
5. **Google İşletme Profili**: yalnız internetten çalışan işletme profil açamaz (seo-sistemi bölüm 10); fanussoft'un
   ofisi ve yüz yüze hizmeti yok, iş uzaktan. 26 Ekim'de açılan doğrulanmamış profil (bölgesi Türkiye + Düzce)
   sürdürülmez. Profil yalnız harita aramalarına yarardı; ülke genelindeki aramalar yukarıdaki adımlarla gelir.
6. **Telefon ve sosyal hesap**: `ayarlar.ts` › `telefon`, `whatsapp`, `instagram` dolunca hem sitede görünür hem
   yapılandırılmış veriye (telephone, sameAs) girer. Ad her yerde aynı yazılır: "fanussoft". 24 Aralık: şimdilik
   numara yok.
7. **E-posta**: merhaba@fanussoft.com kendi sunucumuzda çalışıyor (26 Aralık 2026). Kalan adım ters DNS (PTR): o olmadan
   Gmail'e giden postalar spam'e düşebilir.
8. **Coolify'da http → https yönlendirmesi** 302 (geçici); 301/308 olmalı. Sunucu vekilinin ayarı, Ahmet'in onayıyla.
   HSTS açık olduğu için etkisi küçük.

## Her yayından sonra

```bash
npm run indexnow
```
