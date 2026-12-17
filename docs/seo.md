# fanussoft SEO

Hedef (17 Aralık 2026, Yusuf): Türkiye'nin herhangi bir yerinden "web sitesi yaptırma", "e-ticaret sitesi yaptırma",
"kurumsal web sitesi fiyatları", "QR menü", "mobil uygulama yaptırma", "yazılım yaptırmak" gibi arayan kişinin
karşısına fanussoft çıksın; yapay zekâ aramalarında da (ChatGPT, Claude, Perplexity, Gemini, Google'ın yapay zekâ
özetleri). **Şehir hedeflenmez**: "Düzce" hiçbir sayfada geçmez, hizmet bölgesi bütün Türkiye. Ziyaret edilecek ofis
yok, iş uzaktan yürür.

Sıralamayı teknik taraftan sonra en çok üç şey belirler: başka sitelerden gelen bağlantılar ve marka anılmaları,
düzenli yeni içerik, sitenin yaşı. Alan adı Ekim 2026'da alındı; ülke genelindeki rekabetçi aramalarda yükselmek
aylar sürer.

Kontrol listesinin kaynağı: [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) (GitHub'daki
claude-code-skill konusunun en çok kullanılan SEO skill'i; 17 Aralık 2026'da yalnız okundu, kurulmadı).

## Anahtar kelime planı

Her sayfa tek bir arama niyetine bakar; iki sayfa aynı ana kelimeye yarışmaz. Kelimeler Google'ın Türkiye otomatik
tamamlamasından (17 Aralık 2026). Başlık ve açıklama `src/site/seo.ts` › `sayfaMetasi` ile yazılır; hizmet
sayfalarınınki `src/site/icerik.ts` › `seoBasligi`, `seoAciklamasi`, rehberinki `src/site/rehber.ts`.

| Sayfa                       | Ana arama                                          | Başlık                                            |
| --------------------------- | -------------------------------------------------- | ------------------------------------------------- |
| `/`                         | web sitesi yaptırma                                | Web Sitesi Yaptırma, E-ticaret ve Özel Yazılım    |
| `/hizmetler`                | web tasarım ve yazılım hizmetleri                  | Web Tasarım ve Yazılım Hizmetleri                 |
| `/hizmetler/e-ticaret`      | e-ticaret sitesi yaptırma, fiyatları               | E-ticaret Sitesi Yaptırma ve Fiyatı               |
| `/hizmetler/kurumsal-site`  | kurumsal web sitesi yaptırma, fiyatları, paketleri | Kurumsal Web Sitesi Yaptırma ve Fiyatları         |
| `/hizmetler/qr-menu`        | qr menü, qr menü fiyatları                         | QR Menü Sistemi ve Fiyatları: Restoran ve Kafe    |
| `/hizmetler/ozel-yazilim`   | yazılım yaptırmak, özel yazılım, otomasyon         | Özel Yazılım Yaptırma ve İş Otomasyonu            |
| `/hizmetler/mobil-uygulama` | mobil uygulama yaptırma                            | Mobil Uygulama Yaptırma: iOS ve Android           |
| `/fiyatlar`                 | web sitesi fiyatları (yıl)                         | Web Sitesi Fiyatları (yıl): Kurumsal ve E-ticaret |
| `/isler`                    | web sitesi örnekleri, referanslar                  | Web Sitesi Örnekleri ve Referanslar               |
| `/rehber`                   | web sitesi, e-ticaret ve yazılım rehberi           | Web Sitesi, E-ticaret ve Yazılım Rehberi          |
| `/rehber/<yazı>`            | bilgi arayan sorular ("ne kadar", "neler gerekir") | yazının kendi başlığı                             |
| `/iletisim`                 | teklif                                             | İletişim ve Teklif Al                             |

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
  e-ticaret ve özel yazılım · Türkiye'nin her yerine" (`Giris.tsx`).
- **Hizmet sayfalarında kısa tanım** (17 Aralık 2026, `icerik.ts` › `nedir`): sayfa başının hemen altında "E-ticaret
  sitesi nedir, kimler yaptırmalı?" gibi bir soru ve ilk cümlesinde cevap veren iki paragraf. Google ve yapay zekâ
  aramaları sayfanın başındaki, kendi başına anlaşılan bu tür bölümleri alıntılar. Her hizmette 5 soru-cevap;
  bölüm başlıklarında hizmetin adı ("Kurumsal web sitesi fiyatları.").
- **Rehber** (`/rehber`, `src/site/rehber.ts`): 6 yazı (e-ticaret, QR menü, web sitesi fiyatları, tek sayfa mı
  kurumsal mı, mobil uygulama, özel yazılım). Her hizmetin en az bir yazısı var; yazılar hizmet sayfasına ve
  birbirine metin içinden bağlanır. Article verisi rehbere bağlı (`isPartOf`), değişen yazının `guncelleme` tarihi
  hem sayfada hem yapılandırılmış veride. Yasal ve mağaza bilgileri resmi kaynaklı (kaynaklar dosyanın başında).
- **Adres**: "Özel yazılım ve otomasyon" sayfası `/hizmetler/ozel-yazilim` (eski `/hizmetler/web-otomasyonu` kalıcı
  yönlenir, `next.config.ts`).
- **Başlık, açıklama, kanonik adres, paylaşım etiketleri** her sayfada ayrı (Next bu alanları birleştirmiyor).
- **Yapılandırılmış veri** (schema.org, `src/site/seo.ts`): her sayfada işletme (ProfessionalService: ad, logo,
  adres yalnız ülke, hizmet bölgesi Türkiye `HIZMET_BOLGESI`, fiyat aralığı, hizmet kataloğu) ve web sitesi; her
  sayfanın kendi düğümü; kırıntı yolu; hizmet sayfalarında Service + fiyatlı Offer + SSS (FAQPage); rehberde
  Article. Google SSS zengin sonuçlarını 2023'ten beri yalnız devlet ve sağlık sitelerinde gösteriyor; FAQPage
  verisi yine kalır (yapay zekâ aramaları ve anlam için), yeni sayfaya yalnız bunun için eklenmez. HowTo kullanılmaz.
  Kendi sitemizde yorum ya da puan verisi (Review, AggregateRating) yazılmaz.
- **Site haritası** `/sitemap.xml`: her sayfa, içeriğinin son değiştiği gün (`seo.ts` › `SAYFALARIN_GUNCELLENMESI`;
  rehber yazılarında kendi tarihleri), sayfadaki görseller. Derleme tarihi yazılmaz: Google lastmod'u ancak doğruysa
  dikkate alır. priority ve changefreq yok (Google okumuyor). **Sayfa metni değişince `SAYFALARIN_GUNCELLENMESI`'ni
  güncelleyin.**
- **robots.txt**: her arayıcıya açık (yapay zekâ arayıcıları dahil), site haritası adresi.
- **/llms.txt**: yapay zekâ aramaları için sitenin düz metin özeti; `src/app/llms.txt/route.ts`, bilgiler src/site'tan.
  Google bu dosyayı kullanmaz; yapay zekâ arayıcıları için düşük maliyetli bir ek.
- **Arama motoru ayarları**: büyük görsel önizlemesi, sınırsız alıntı, dil `tr`, logo `/logo.png` (512), Apple
  simgesi, `manifest.webmanifest`; HSTS; hreflang tr-TR ve x-default.
- **IndexNow**: `public/<anahtar>.txt` ve `npm run indexnow` (Bing, Yandex, Seznam, Naver).
- **Doğrulama etiketleri**: `src/site/ayarlar.ts` › `dogrulama` (Google, Bing, Yandex). Boşken yazılmaz.
- **Hız**: ana sayfada 3B sahne yok (17 Aralık 2026); yazı tipleri kendi sunucumuzdan ve küçültülmüş; GSAP
  gerektiğinde yüklenir. Ayrıntı CLAUDE.md'de.

## Sıradaki site işleri (bilgi ya da onay gerektirir)

1. **Hakkımızda sayfası**: kim olduğumuz, deneyim, çalışma şekli, gerçek adla imza (en az 400 kelime). Google'ın
   güven ölçütlerinde (E-E-A-T) en ağır eksik bu; rehber yazılarına da yazar olarak bağlanır (Person verisi). Yusuf'un
   bilgisi gerekir.
2. **Gizlilik ve KVKK sayfası**: teklif formu kişisel veri topluyor; sayfa güven sinyalidir. Veri sorumlusunun unvanı
   ve adresi gerekir.
3. **İş hikâyeleri**: her referans için ayrı sayfa (müşteri, ihtiyaç, ne yapıldı, sonuç). Yalnız müşterinin
   onayladığı gerçek sonuçlar; uydurma sayı yok.
4. **Rehbere düzenli yazı**: ayda bir-iki. Adaylar (otomatik tamamlamadan): "e ticaret sitesi kurmak maliyeti",
   "qr menü nasıl yapılır", "kurumsal web sitesi nasıl olmalı", "mobil uygulama yaptırma ücreti", "web sitesi kurmak
   ne kadar sürer". Her yazı bir hizmet sayfasına ve iki kardeş yazıya bağlanır.

## Yusuf'un yapacakları (hesap gerektirir; önem sırasıyla)

1. **Google Search Console** (26 Ekim 2026'da kuruldu: softfanus@gmail.com, mülk `https://fanussoft.com/`, HTML
   etiketiyle doğrulandı, site haritası gönderildi). Yeni sayfa eklenince URL denetimi › dizine eklenmesini iste.
   Performans raporu, hangi kelimelerle göründüğümüzün tek ölçülmüş kaynağı; ayda bir bakılır.
2. **Bing Webmaster Tools**: bing.com/webmasters › Search Console'dan içe aktar (tek tık). Copilot ve
   ChatGPT'nin arama özelliği Bing'in dizininden de yararlanır. **Yandex Webmaster**: webmaster.yandex.com › site ekle › meta etiketi kodunu
   `dogrulama.yandex`'e yaz.
3. **Bağlantılar ve anılmalar** (ülke genelinde en etkili adım): müşteri sitelerinde tek bir "Tasarım ve yazılım:
   fanussoft" bağlantısı (müşterinin onayıyla; her sayfanın altbilgisinde değil, tek sayfada, marka adıyla), sektör
   rehberleri ve listeler, LinkedIn / YouTube / GitHub'da aynı ad ve fanussoft.com bağlantısı.
4. **Yorumlar**: müşterilerden Google'da yorum. Seçmeden herkesten istenir, her yoruma cevap verilir.
5. **Google İşletme Profili**: ziyaret edilecek ofis olmadığı için yalnız hizmet bölgesi işletmesi olabilir; Google
   hizmet bölgesinin işletmenin bulunduğu yerden yaklaşık iki saatlik yolu geçmemesini istiyor, bütün Türkiye
   seçilmez. Profil yalnız harita aramalarına
   yarar; ülke genelindeki aramalar yukarıdaki adımlarla gelir. Doğrulama yüz yüze hizmet ve belge isteyebilir.
6. **Telefon ve sosyal hesap**: `ayarlar.ts` › `telefon`, `whatsapp`, `instagram` dolunca hem sitede görünür hem
   yapılandırılmış veriye (telephone, sameAs) girer. Ad her yerde aynı yazılır: "fanussoft".

## Her yayından sonra

```bash
npm run indexnow
```
