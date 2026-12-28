import type { NextConfig } from "next";

// Asıl adres (kanonik). Diğer bilinen alan adları buraya kalıcı (301) yönlenir; böylece Google tek adres görür.
// Asıl adres, Coolify'daki NEXT_PUBLIC_SITE_ADRESI'nden gelir: DNS hazır olmadan fanussoft.com'a çevrilmemeli.
const ASIL_ADRES = process.env.NEXT_PUBLIC_SITE_ADRESI ?? "https://fanussoft.com";
const ASIL_HOST = new URL(ASIL_ADRES).host;
const BILINEN_HOSTLAR = [
  "fanussoft.com",
  "www.fanussoft.com",
  "fanussoft.com.tr",
  "www.fanussoft.com.tr",
  "fanustr.ahmcloud.com",
  "www.fanustr.ahmcloud.com",
];
const YONLENECEK_HOSTLAR = BILINEN_HOSTLAR.filter((h) => h !== ASIL_HOST);

const nextConfig: NextConfig = {
  // Coolify için tek klasörlük Node sunucusu (Dockerfile)
  output: "standalone",
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      ...YONLENECEK_HOSTLAR.map((host) => ({
        source: "/:yol*",
        has: [{ type: "host" as const, value: host }],
        destination: `${ASIL_ADRES}/:yol*`,
        permanent: true,
      })),
      // Eski adresler (kalıcı): "Özel yazılım ve otomasyon" sayfası anahtar kelimeli adrese taşındı (26 Ekim 2026)
      { source: "/hizmetler/web-otomasyonu", destination: "/hizmetler/ozel-yazilim", permanent: true },
      // QR menü kendi sitesinde satılıyor (28 Aralık 2026): her sayfa oradaki karşılığına
      { source: "/hizmetler/qr-menu", destination: "https://menu.fanussoft.com", permanent: true },
      {
        source: "/rehber/qr-menu-nedir-nasil-calisir",
        destination: "https://menu.fanussoft.com/qr-menu-nasil-yapilir",
        permanent: true,
      },
      {
        source: "/rehber/qr-menu-zorunlu-mu",
        destination: "https://menu.fanussoft.com/qr-menu-zorunlu-mu",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      // Yazı tipi dosyalarının adında içerik özeti var (scripts/yazitipi-uret.py): değişmez, bir yıl önbellekte kalır
      {
        source: "/yazitipi/:dosya*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      // Görseller bir hafta tarayıcıda kalır, sonra arka planda yenilenir
      {
        source: "/:dosya(.*\\.(?:avif|webp))",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
      },
      {
        source: "/:yol*",
        headers: [
          // Tarayıcı siteyi yalnız https ile açar (ilk ziyaretten sonra http denemesi olmaz)
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
