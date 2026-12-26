# Çizilen ham ışığı görsele çevirir: python rotus.py <ham önek> <çıktı.webp>  (ciz.mjs çağırır)
#   Geçişlerin ortalamasını alır, parlak yerlere hafif bir ışıma ekler, taşan ışığı yumuşatır, kalan greni temizler.
#   Gerekenler: Pillow, NumPy, OpenCV.
import glob
import sys

import cv2
import numpy as np
from PIL import Image

ham, cikti = sys.argv[1:3]
cv2.setNumThreads(3)


def png(yol):
    return np.array(Image.open(yol).convert("RGB")).astype(np.float32)


def isik(yol):
    """İki PNG'deki 16 bitlik değer karekök ölçeğinde saklanır, en parlak nokta 16"""
    return ((png(yol + "-y.png") * 256 + png(yol + "-d.png")) / 65535) ** 2 * 16


gecisler = [d[: -len("-y.png")] for d in glob.glob(ham + "-*-y.png")]
L = sum(isik(g) for g in gecisler) / len(gecisler)

isima = np.zeros_like(L)
for bolen, pay in ((200, 0.5), (60, 0.3), (20, 0.2)):
    isima += cv2.GaussianBlur(np.minimum(L, 3.0), (0, 0), L.shape[1] / bolen) * pay
L = L * 0.88 + isima * 0.12

# Yalnız camın parıltısı sıkışır: ekranlar 0,9'un altında kalır ve sitelerin kendi rengini taşır
L = np.where(L > 0.9, 0.9 + 0.1 * (1 - np.exp(-(L - 0.9) / 0.225)), L)
S = np.where(L <= 0.0031308, L * 12.92, 1.055 * np.maximum(L, 1e-9) ** (1 / 2.4) - 0.055)
resim = (S.clip(0, 1) * 255 + 0.5).astype(np.uint8)
resim = cv2.fastNlMeansDenoisingColored(resim, None, 2.4, 2.4, 5, 13)
Image.fromarray(resim).save(cikti, quality=95, method=5)
