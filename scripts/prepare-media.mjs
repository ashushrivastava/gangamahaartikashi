// One-off generator for optimized delivery copies. Original assets are never modified.
// Usage: npm run media
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const root = process.cwd();
const out = path.join(root, "public", "media");
mkdirSync(out, { recursive: true });

const src = path.join(root, "hero_background.mp4");
const ff = (...args) => execFileSync(ffmpegPath, ["-v", "error", "-y", ...args], { stdio: "inherit" });

const encode = (width, crf, name) =>
  ff("-i", src, "-an", "-vf", `scale=${width}:-2`, "-c:v", "libx264", "-profile:v", "main", "-preset", "slow",
    "-crf", String(crf), "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(out, name));

const frame = async (seconds, name, width) => {
  const tmp = path.join(out, `_${name}.png`);
  ff("-ss", String(seconds), "-i", src, "-frames:v", "1", tmp);
  await sharp(tmp).resize({ width }).webp({ quality: 78 }).toFile(path.join(out, name));
  rmSync(tmp);
};

encode(1280, 25, "hero-1280.mp4");
encode(854, 28, "hero-854.mp4");
await frame(0, "hero-poster.webp", 1600);

await sharp(path.join(root, "preloader.png")).resize({ width: 320 }).webp({ quality: 85 }).toFile(path.join(out, "preloader-diya.webp"));

// lotus-divider-gold.webp ships with a baked-in checkerboard; key out the neutral grey/white pixels.
const { data, info } = await sharp(path.join(root, "decorations", "lotus-divider-gold.webp"))
  .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const chroma = Math.max(r, g, b) - Math.min(r, g, b);
  if (chroma < 28) data[i + 3] = 0;
  else if (chroma < 48) data[i + 3] = Math.round(((chroma - 28) / 20) * 255);
}
await sharp(data, { raw: info }).trim().resize({ width: 900 }).webp({ quality: 85 }).toFile(path.join(out, "lotus-divider.webp"));

// Favicons: the full logo's lettering is unreadable at tab sizes, so small icons use the diya mark only.
const logo = path.join(root, "final_logo.webp");
const appDir = path.join(root, "src", "app");
const mark = await sharp(logo).extract({ left: 301, top: 90, width: 652, height: 652 }).png().toBuffer();
const markPng = (size) => sharp(mark).resize(size, size).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer();

const icoSizes = [16, 32, 48];
// ICO decoders require RGBA PNG entries, so no palette here.
const icoImages = await Promise.all(icoSizes.map((s) => sharp(mark).resize(s, s).ensureAlpha().png({ compressionLevel: 9 }).toBuffer()));
const header = Buffer.alloc(6 + 16 * icoSizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = header.length;
icoSizes.forEach((size, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(size, e);
  header.writeUInt8(size, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(icoImages[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += icoImages[i].length;
});
writeFileSync(path.join(appDir, "favicon.ico"), Buffer.concat([header, ...icoImages]));
writeFileSync(path.join(appDir, "icon.png"), await markPng(192));
await sharp(logo).resize(180, 180).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(path.join(appDir, "apple-icon.png"));
writeFileSync(path.join(out, "icon-512.png"), await markPng(512));

console.log("Media prepared in public/media");
