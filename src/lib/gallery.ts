import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

export type GalleryImage = { src: string };

const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;
const GALLERY_DIR = path.join(process.cwd(), "public", "images", "gallery");

// Hidden from the gallery on client request. The files stay on disk because the service cards use them.
const GALLERY_EXCLUDE = new Set([
  "karmakand-ganga-aarti.webp",
  "karmakand-private-ganga-aarti.webp",
  "karmakand-wedding-ganga-aarti.webp",
]);

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return IMAGE_EXT.test(entry.name) && !GALLERY_EXCLUDE.has(entry.name) ? [full] : [];
  });
}

// Read at build time; photos come from the root images/gallery/ folder via scripts/sync-assets.mjs.
export function getGalleryImages(): GalleryImage[] {
  if (!existsSync(GALLERY_DIR)) return [];
  return walk(GALLERY_DIR)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((full) => ({
      src: "/images/gallery/" + path.relative(GALLERY_DIR, full).split(path.sep).map(encodeURIComponent).join("/"),
    }));
}
