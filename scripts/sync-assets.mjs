// Mirrors the original root-level assets into public/ so Next.js can serve them.
// The root folders stay the source of truth; drop new gallery photos into images/gallery/.
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const pub = path.join(root, "public");
mkdirSync(pub, { recursive: true });

for (const dir of ["decorations", "images"]) {
  const from = path.join(root, dir);
  const to = path.join(pub, dir);
  if (!existsSync(from)) continue;
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

if (existsSync(path.join(root, "final_logo.webp"))) {
  cpSync(path.join(root, "final_logo.webp"), path.join(pub, "final_logo.webp"));
}

console.log("Assets synced to public/");
