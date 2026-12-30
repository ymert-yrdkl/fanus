@AGENTS.md

# fanussoft (eski adı fanus.tr) — proje bağlamı

Yusuf'un yazılım ve teknoloji çözümleri firmasının tanıtım sitesi: https://fanussoft.com. İşler: e-ticaret, kurumsal
site, QR menü, özel yazılım ve otomasyon, mobil uygulama. Hedef bütün Türkiye (şehir adı ve şehir sayfası yok).
Referanslar: dijitalbaskimerkezim.com, ayyildizrobotics.com, emrepide.com.tr (+ menu.emrepide.com.tr), nfcqrkartim,
PatiSkor (App Store). Hedef seviye: ziyaretçi "keşke bende de olsa" desin.

## Çalışma kuralları

1. Dil: arayüz, metin ve kod adları Türkçe; teknik terimler İngilizce kalabilir. Yusuf TypeScript öğreniyor: sade,
   az soyutlamalı kod.
2. Tasarım dili `docs/tasarim-dili.md` (gece, dolu mavi, beyaz; küçük yerlerde neon yeşil ışık; keskin
   köşe). Renk yalnız `src/app/globals.css` token'larıyla (Tailwind'in hazır paleti kapalı: `bg-zemin`, `text-yazi`, `text-soluk`, `text-vurgu`...); zemini
   `data-zemin="koyu|mavi|gri"` değiştirir. Uzun çizgi (—) yok, şişirme sözcük yok, uydurma sayı, iddia ya da ekran yok:
   gösterilen her ekran yayındaki bir işten. Yeni iddianın kaynağı ilgili içerik dosyasının başına yazılır.
3. İletişim ve kimlik ayarları tek yer: `src/site/ayarlar.ts`; Yusuf'tan beklenenler `docs/acik-kararlar.md`. İki telefon da
   WhatsApp'lı (`telefonlar`); teklif formu ilkine gider, e-posta ikinci yol.
4. Hareket: tek kütüphane Lenis (`src/bilesenler/YumusakKaydirma.tsx`; Yusuf istedi, 26 Aralık 2026: yalnız fareli
   cihazda, ilk fare hareketinde iner). GSAP ve three.js yok. CSS kaydırma zaman çizelgeleri
   (`view-timeline`), `<ViewTransition>`, IntersectionObserver.
   - Her animasyon `@supports` ve `prefers-reduced-motion: no-preference` içinde; ikisi de yoksa içerik durağan ve tam
     görünür. JavaScript kapalıyken de her şey okunur.
   - `overflow: hidden` zaman çizelgesini dondurur, Tab ile gezerken de kutu kendi içinde kayar: yanına `overflow: clip`
     yaz (denetim ölçer).
   - Fiyatı ya da tabloyu taşıyan ızgara sütunu `minmax(0, 1fr)`; 320 piksele kadar taşma olmaz (denetim ölçer).
   - Sınıf adında tek başına "ad" parçası olmaz (reklam engelleyici gizler).
5. Sunucu (Coolify) Ahmet'in; dağıtım ve DNS değişikliği Yusuf/Ahmet onayıyla. Commit mesajları Türkçe.
6. Bu proje bağımsızdır; başka projelerden kod/yapı taşınmaz. ahmcloud.com'un kodu ve metni kopyalanmaz.
7. Depo herkese açık: rakip adı geçen rapor, kişisel bilgi konmaz (`.ekran/` git dışında).

## Komutlar

- `npm run dev` (:3300) · `npm run build` · `npm run lint` · `npm run typecheck` · `npm run format`. Yeni dinamik sayfadan
  sonra tip hatası çıkarsa `npx next typegen`.
- `npm run denetim [-- <adres>] [--hizli | --sayfa=/isler | --senaryo]`: bütün sayfalar 9 genişlikte (320-2560) ve 22
  etkileşim senaryosu, yaklaşık 2-3 dakika; rapor `.denetim/rapor.md`. Yerelde üretim derlemesine karşı: `npm run build` +
  launch.json `fanus-uretim` (:3400). Her değişiklikten sonra 0 hata. `npm run denetim:lighthouse -- <adres>`.
- Görseller: `npm run referanslar [kod]` (yayındaki sitelerin uzun ekranları, `public/isler/`), `npm run yakinlar [ad]` (iş
  sayfalarındaki yakın çekimler, `public/isler/yakin/`), `npm run sahneler` (fanus sahnelerini ışın izlemeyle çizer,
  `scripts/cam/` → `kaynak/sahne/`), `npm run gorseller [sahne|isler]` (AVIF ve WebP boyları), `npm run simgeler`.
  Sitelere yalnız ziyaretçi olarak bakılır; çerez bandı yalnız görüntüde gizlenir, hiçbir şey kabul edilmez.
- `npm run ekran -- <adres> <çıktı.png> [genişlik] [yükseklik] [--tam] [--telefon] [--bekle=ms]` (sistem Chrome'u).
- Yazı tipleri: `python scripts/yazitipi-uret.py`. Yayından sonra `npm run indexnow` (Bing, Yandex).

## Sayfalar

`/` (ilk ekranda içinde gerçek site duran fanus ve beş hizmet, yayındaki işler, hizmet ve fiyat tahtası, süreç, sorular) ·
`/hizmetler` · `/hizmetler/[e-ticaret|kurumsal-site|ozel-yazilim|mobil-uygulama]` · `/fiyatlar` · `/isler` ·
`/isler/[ayyildiz-robotics|dijital-baski-merkezim|emre-pide]` · `/rehber` ve 14 yazı (dördü hesap aracı: `Araclar.tsx`, hesap `src/site/hesap.ts`, `npm test`) · `/iletisim` (`?paket=` ile seçili
gelir) · 404.

İçerik dosyaları: fiyat, paket, hizmet, referans, soru `src/site/icerik.ts`; rehber `src/site/rehber/<yazı>.ts`; iş
sayfaları `src/site/isler/<iş>.ts`; sahneler `src/site/sahneler.ts`; arama ve yapılandırılmış veri `src/site/seo.ts`.
Stil: `globals.css` (token, ortak sınıflar, altbilgi), `ust-menu.css` (üst menü ve telefon menüsü; sayfa listesi
`src/site/menu.ts`), `sahne.css` (fanus sahneleri), `bolumler.css` (ana sayfa), `sayfalar.css` (iç sayfalar), `neon.css`.

## Durum

- Eski durum notları (20 Ekim - 24 Aralık 2026) `docs/gecmis.md`.
- **Yeni tasarım YAYINDA** (25 Aralık 2026, Yusuf: "bitmeye yakınsa yayına al şimdi"): baştan aşağı yeni görünüm, üç iş
  sayfası, rehbere beş yeni yazı, altı eski yazının güçlendirilmesi, animasyon kütüphanelerinin kalkması. Eski tasarımın
  son sürümü `c768545`. Rakip analizi ve çalışma notları git dışında: `.ekran/yeni-tasarim/`.
- SEO kuralı: değişiklikler tek pakette çıkar, sonra bir ay dokunulmaz. Son paket yeni tasarımla 25 Aralık 2026'da çıktı;
  sonraki en erken 28 Ocak 2027 (yanlış bilgi, kırık bağlantı gibi düzeltmeler beklemez). Günlük `seo/olcum-tablosu.md`.
- E-posta: merhaba@fanussoft.com kendi sunucumuzda çalışıyor (26 Aralık 2026, `../posta-sunucusu`). Ters DNS (PTR)
  bekliyor (Yusuf/Ahmet, Hostinger): o olmadan Gmail'e giden postalar spam'e düşebilir.
- Yayına alma: push sonrası Coolify'da elle Deploy, sonra `npm run indexnow` ve PageSpeed; ayrıntı `docs/yayina-alma.md`.
- Google hesapları: softfanus@gmail.com (Chrome'un ayrı profili). Search Console mülkü https://fanussoft.com/; doğrulama
  kodu `ayarlar.ts` › `dogrulama.google`, silinmesin.
- QR menü ayrı ürün: https://menu.fanussoft.com (`../qr-menu`). Buradaki hizmet sayfası, iki rehber yazısı ve ₺9.999'luk
  paket 28 Aralık 2026'da kalktı, adresleri oraya kalıcı yönlenir (`next.config.ts`; Yusuf: "Hepsini yönlendir"). QR menü
  kartları duruyor ve oraya gider: fiyatı `icerik.ts` › `QR_MENU`, orada fiyat değişince burada da değiştirilir.
- Saklanan iş: dinamik QR/NFC hizmeti git stash'te (`git stash list` › "dinamik-qr hizmeti"); eski tasarıma göre yazıldı,
  alınırsa yeniden uyarlanır.
- Neon ışık YAYINDA (26 Aralık 2026, Yusuf: "yayına alsana neonluyu"): tek dosya `src/app/neon.css`, kuralı
  `docs/tasarim-dili.md`. Mavi hâle dönüş: `layout.tsx`'teki import satırı, sekme simgesi ve paylaşım görseli; mavi hâlin son
  sürümü `8db28e8`. `neon` dalı ana dala katıldı, klasörü `../fanus-neon` artık yalnız kopya.
- Tasarım gözden geçirmesi YAYINDA (26 Aralık 2026, Yusuf: "komple gözden geçir", "header'a güzel bir revize", "evet
  yayına al"): hücreli üst menü, eşit şeritler ve dolan bar, yeniden çizilen fanuslar, kaydırma sahneleri. Kuralları
  `docs/tasarim-dili.md`'de; önceki sürüm `02d8668`. Safari ve gerçek iPhone'da henüz denenmedi.
- Sırada: Yusuf'tan beklenenler (`docs/acik-kararlar.md`: ters DNS, Hakkımızda bilgisi, iş sayfaları için izin),
  hesap gerektiren SEO adımları (`docs/seo.md`), sosyal medya görsel dili.
