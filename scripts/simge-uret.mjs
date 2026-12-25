// src/app/icon.svg'den öbür simgeleri üretir: npm run simgeler
//   favicon.ico (16, 32, 48; Google arama sonucunda SVG simge göstermiyor), apple-icon.png (180), public/logo.png (512)
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const png = (en) =>
  sharp("src/app/icon.svg", { density: (72 * en) / 32 })
    .resize(en, en)
    .png({ compressionLevel: 9 })
    .toBuffer();

const enler = [16, 32, 48];
const resimler = await Promise.all(enler.map(png));
// ICO: 6 baytlık başlık, her resim için 16 baytlık kayıt, ardından PNG'ler
const baslik = Buffer.alloc(6 + 16 * enler.length);
baslik.writeUInt16LE(1, 2);
baslik.writeUInt16LE(enler.length, 4);
let yer = baslik.length;
resimler.forEach((resim, i) => {
  const k = 6 + 16 * i;
  baslik.writeUInt8(enler[i], k);
  baslik.writeUInt8(enler[i], k + 1);
  baslik.writeUInt16LE(1, k + 4);
  baslik.writeUInt16LE(32, k + 6);
  baslik.writeUInt32LE(resim.length, k + 8);
  baslik.writeUInt32LE(yer, k + 12);
  yer += resim.length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([baslik, ...resimler]));
writeFileSync("src/app/apple-icon.png", await png(180));
writeFileSync("public/logo.png", await png(512));
console.log("favicon.ico, apple-icon.png, logo.png yazıldı");
