import assert from "node:assert/strict";
import { test } from "node:test";
import {
  barkodHazirla,
  desiHesapla,
  ean13Modulleri,
  kdvHesapla,
  kurusla,
  pazaryeriHesapla,
  sayiOku,
} from "../src/site/hesap.ts";

test("sayı Türkçe ve İngilizce yazımla okunur", () => {
  for (const [yazi, deger] of [
    ["1.250,50", 1250.5],
    ["1250,5", 1250.5],
    ["1250.5", 1250.5],
    ["1.250", 1250],
    ["₺ 40", 40],
    ["", null],
    ["-5", null],
    ["abc", null],
    ["1,2,3", null],
  ])
    assert.equal(sayiOku(yazi), deger, yazi);
});

test("KDV iki yönde", () => {
  assert.deepEqual(kdvHesapla(1000, 20, "haric"), { haric: 1000, kdv: 200, dahil: 1200 });
  assert.deepEqual(kdvHesapla(1200, 20, "dahil"), { haric: 1000, kdv: 200, dahil: 1200 });
  assert.deepEqual(kdvHesapla(100, 20, "dahil"), { haric: 83.33, kdv: 16.67, dahil: 100 });
});

test("pazaryeri: yazıdaki örnek; kâr, para akışıyla tutar", () => {
  const g = { fiyat: 600, maliyet: 240, kdvOrani: 20, komisyonOrani: 20, kargo: 100, hizmetBedeli: 10.99, diger: 0 };
  const s = pazaryeriHesapla(g);
  assert.equal(kurusla(s.yatan), 341.81);
  assert.equal(kurusla(s.kar), 89.01);
  assert.ok(Math.abs(s.basabas - 466.485) < 1e-9);
  // Yatan − ürünün parası − devlete ödenen KDV + vergiden düşülen stopaj = kâr
  const odenecekKdv = 100 - 40 - 20 - 20 - 2.198;
  assert.equal(kurusla(s.yatan - 240 - odenecekKdv + s.stopaj), kurusla(s.kar));
  assert.ok(Math.abs(pazaryeriHesapla({ ...g, fiyat: s.basabas }).kar) < 1e-9);
});

test("desi: kilo ile desinin büyüğü", () => {
  assert.deepEqual(desiHesapla(30, 20, 15, 0.5, 3000), { desi: 3, esas: 3 });
  assert.equal(desiHesapla(30, 20, 15, 5, 3000).esas, 5);
});

test("barkod: kontrol basamağı, uzunluk ve hatalar", () => {
  assert.equal(barkodHazirla("ean13", "400638133393").yazi, "4006381333931");
  assert.match(barkodHazirla("ean13", "4006381333932").hata, /1 olmalı/);
  assert.ok("hata" in barkodHazirla("ean13", "123"));
  assert.ok("hata" in barkodHazirla("code128", "ÇANTA"));
  assert.equal(ean13Modulleri("4006381333931").length, 95);
  assert.equal(barkodHazirla("code128", "AB-1").moduller.length, 11 * 6 + 13);
});
