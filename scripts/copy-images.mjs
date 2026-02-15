import { copyFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");
const srcDir = join(process.env.USERPROFILE || "", ".cursor", "projects", "c-Users-dlgyq-OneDrive-Test-v003", "assets");
const destDir = join(projectRoot, "public", "images");

const files = [
  "journal-01.jpg", "journal-02.jpg", "journal-03.jpg",
  "texture-cotton.jpg", "texture-down.jpg", "texture-linen.jpg",
];

mkdirSync(destDir, { recursive: true });
for (const f of files) {
  const src = join(srcDir, f);
  if (existsSync(src)) {
    copyFileSync(src, join(destDir, f));
    console.log("Copied:", f);
  } else {
    console.warn("Skip (not found):", f);
  }
}
