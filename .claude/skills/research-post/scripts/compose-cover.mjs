// 用法：node compose-cover.mjs <背景圖> <官方 logo（SVG / PNG）> <輸出.jpg>
// 把官方 logo 原樣疊在封面背景正中央（1600×640）。
import sharp from "sharp";

const [background, logo, output] = process.argv.slice(2);
if (!background || !logo || !output) {
  console.error("用法：node compose-cover.mjs <背景圖> <logo> <輸出.jpg>");
  process.exit(2);
}

const { width } = await sharp(logo).metadata();
const density = Math.max(72, Math.ceil((72 * 640) / width));

const mark = await sharp(logo, { density })
  .resize(640, 384, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer();

await sharp(background)
  .resize(1600, 640)
  .composite([{ input: mark, gravity: "centre" }])
  .jpeg({ quality: 90 })
  .toFile(output);
