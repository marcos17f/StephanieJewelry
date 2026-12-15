// Converte as fotos escolhidas do Instagram para WebP (a pasta original não é alterada).
const sharp = require("sharp");
const fs = require("fs"), path = require("path");
const dir = "C:/Users/okiss/Downloads/instagram/stephaniejewelry";
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".jpg")).sort();
const wide = [1, 2, 79, 80, 35, 19, 20, 21];
const ids = [1,2,79,80,35,19,20,21,3,91,37,29,30,31,32,33,34,5,7,8,9,10,22,24,78,95,64,65,66,67,68,69,70,11,12,85,86,89,90,13,92,93,17,18,97,98,99,100,101,102,103,104,105,4,96,14,48,49,53,56,52,54,27];
(async () => {
  for (const i of ids) {
    await sharp(path.join(dir, files[i])).rotate().resize({ width: wide.includes(i) ? 1400 : 1000, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`public/media/i${i}.webp`);
  }
  // logo: texto claro sobre preto -> texto preto-quente com transparência
  const { data, info } = await sharp(path.join(dir, files[0])).greyscale().raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let p = 0; p < data.length; p++) { rgba[p*4]=0x17; rgba[p*4+1]=0x14; rgba[p*4+2]=0x12; rgba[p*4+3]=data[p]; }
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).trim().png().toFile("public/media/logo.png");
  console.log("ok", ids.length, info.width, info.height);
})();
