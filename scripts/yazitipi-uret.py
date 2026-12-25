# Sitenin yazı tiplerini üretir: tek aile, üç dosya (Pathway Extreme).
#
#   python scripts/yazitipi-uret.py        (gerekli: pip install fonttools brotli)
#
# Kaynak: kaynak/yazitipi/pathway-<optik boy>-<kalınlık>.ttf (SIL Open Font License 1.1, lisans metni aynı klasörde
# OFL.txt).
#   Fanus Başlık  Pathway Extreme SemiBold'un büyük boy çizimi (120 punto): ince boğumlar, sıkı aralık
#   Fanus Metin   küçük boy çizimi (14 punto), Regular (400) ve SemiBold (600)
#
# Çıktılar (elle düzenlenmez, bu betik yazar):
#   public/yazitipi/<ad>.<özet>.woff2   dosya adında içerik özeti: tarayıcı bir yıl önbellekte tutar
#   src/app/yazitipleri.css             @font-face kuralları, yedek yazı tipi ölçüleri, --yt-* değişkenleri
#   src/site/yazitipleri.ts             açılışta ön yüklenen dosyalar (layout.tsx)

import hashlib
import io
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

KOK = Path(__file__).resolve().parent.parent
KAYNAK = KOK / "kaynak" / "yazitipi"
CIKTI = KOK / "public" / "yazitipi"
CSS = KOK / "src" / "app" / "yazitipleri.css"
TS = KOK / "src" / "site" / "yazitipleri.ts"
SATIR = "\n"

BASLIK = "pathway-120pt-600"
METIN = [(400, "pathway-14pt-400"), (600, "pathway-14pt-600")]


def aralik(bas, son):
    return list(range(bas, son + 1))


# ASCII, Latin-1, Türkçe harfler, tire ve tırnaklar, … • ₺ € ™, oklar, eksi ve çarpı
KARAKTERLER = (
    aralik(0x20, 0x7E)
    + aralik(0xA0, 0xFF)
    + [0x11E, 0x11F, 0x130, 0x131, 0x15E, 0x15F, 0x20BA, 0x20AC, 0x2122]
    + [0x2010, 0x2011, 0x2012, 0x2013, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E, 0x2022, 0x2026, 0x2032, 0x2033]
    + [0x2190, 0x2191, 0x2192, 0x2193, 0x2212]
)
# Başlıkta daha az harf yeter: ASCII, Türkçe harfler, şapkalılar, tırnak ve tireler, · ₺ × (dosya üçte bir küçülür)
BASLIK_KARAKTERLERI = (
    aralik(0x20, 0x7E)
    + [0xA0, 0xB7, 0xD7, 0xC2, 0xC7, 0xCE, 0xD6, 0xDB, 0xDC, 0xE2, 0xE7, 0xE9, 0xEE, 0xF6, 0xFB, 0xFC]
    + [0x11E, 0x11F, 0x130, 0x131, 0x15E, 0x15F, 0x20BA, 0x2013, 0x2019, 0x201C, 0x201D, 0x2026, 0x2212]
)
# Yedek yazı tipi (Arial) ölçüsü için ortalama Türkçe metin
ORNEK = "Web sitesi, e-ticaret ve özel yazılım. İşinizi yürüten yazılımı kurar, yayında tutarız; fiyatı baştan söyleriz."


def altkume(font, ozellikler, karakterler=KARAKTERLER):
    secenek = subset.Options()
    secenek.layout_features = ozellikler
    secenek.hinting = False
    secenek.glyph_names = True
    secenek.notdef_outline = True
    secenek.name_IDs = ["*"]
    secenek.drop_tables += ["DSIG"]
    alt = subset.Subsetter(options=secenek)
    alt.populate(unicodes=karakterler)
    alt.subset(font)
    ara = io.BytesIO()
    font.save(ara)
    ara.seek(0)
    return TTFont(ara)


def yaz(font, ad):
    font.flavor = "woff2"
    ara = io.BytesIO()
    font.save(ara)
    veri = ara.getvalue()
    dosya = CIKTI / f"{ad}.{hashlib.sha256(veri).hexdigest()[:8]}.woff2"
    dosya.write_bytes(veri)
    print(f"{dosya.name:36} {len(veri) / 1024:6.1f} KB")
    return f"/yazitipi/{dosya.name}"


def en(font, metin):
    esleme, olcu, birim = font.getBestCmap(), font["hmtx"], font["head"].unitsPerEm
    return sum(olcu[esleme[ord(h)]][0] for h in metin if ord(h) in esleme) / birim


def yedek(font, aile, arial):
    """Yazı tipi gelmeden Arial bu oranlarla çizilir; gelince satır boyu ve yüksekliği aynı kalır."""
    birim = font["head"].unitsPerEm
    oran = en(font, ORNEK) / en(arial, ORNEK)
    ust, alt = font["hhea"].ascent / birim / oran, -font["hhea"].descent / birim / oran
    return [
        f'font-family: "{aile} Yedek";',
        'src: local("Arial");',
        f"ascent-override: {ust * 100:.2f}%;",
        f"descent-override: {alt * 100:.2f}%;",
        "line-gap-override: 0%;",
        f"size-adjust: {oran * 100:.2f}%;",
    ]


def kural(satirlar):
    return SATIR.join(["@font-face {"] + [f"  {s}" for s in satirlar] + ["}"])


def main():
    CIKTI.mkdir(parents=True, exist_ok=True)
    for eski in CIKTI.glob("*.woff2"):
        eski.unlink()
    arial = TTFont("C:/Windows/Fonts/arial.ttf")
    kurallar, onyukle = [], []

    ozellikler = ["kern", "tnum", "lnum", "locl", "calt", "liga"]
    adres = yaz(altkume(TTFont(KAYNAK / f"{BASLIK}.ttf"), ozellikler, BASLIK_KARAKTERLERI), "fanus-baslik")
    onyukle.append(adres)
    kurallar.append(
        kural(['font-family: "Fanus Başlık";', f'src: url("{adres}") format("woff2");', "font-weight: 600;", "font-display: swap;"])
    )
    kurallar.append(kural(yedek(TTFont(KAYNAK / f"{BASLIK}.ttf"), "Fanus Başlık", arial)))

    for kalinlik, dosya in METIN:
        adres = yaz(altkume(TTFont(KAYNAK / f"{dosya}.ttf"), ozellikler), f"fanus-metin-{kalinlik}")
        onyukle.append(adres)
        kurallar.append(
            kural(
                ['font-family: "Fanus Metin";', f'src: url("{adres}") format("woff2");', f"font-weight: {kalinlik};"]
                + ["font-display: swap;"]
            )
        )
    kurallar.append(kural(yedek(TTFont(KAYNAK / "pathway-14pt-400.ttf"), "Fanus Metin", arial)))

    not_ = "Bu dosyayı scripts/yazitipi-uret.py yazar; elle düzenlemeyin."
    degisken = SATIR.join(
        [":root {", '  --yt-baslik: "Fanus Başlık", "Fanus Başlık Yedek";', '  --yt-metin: "Fanus Metin", "Fanus Metin Yedek";', "}"]
    )
    CSS.write_text(f"/* {not_} */{SATIR * 2}" + (SATIR * 2).join(kurallar + [degisken]) + SATIR, encoding="utf-8", newline="\n")
    TS.write_text(
        SATIR.join(
            [f"// {not_}", "// Açılışta ön yüklenen yazı tipi dosyaları (layout.tsx).", "export const YAZI_TIPI_DOSYALARI = ["]
            + [f'  "{a}",' for a in onyukle]
            + ["];", ""]
        ),
        encoding="utf-8",
        newline="\n",
    )


if __name__ == "__main__":
    sys.exit(main())
