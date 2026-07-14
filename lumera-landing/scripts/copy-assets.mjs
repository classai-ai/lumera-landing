import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const sourceDir = resolve(process.cwd(), "../source");
const destDir = resolve(process.cwd(), "public/assets");

if (!existsSync(sourceDir)) {
  console.warn(`[copy-assets] Source folder not found: ${sourceDir}`);
  process.exit(0);
}

mkdirSync(destDir, { recursive: true });

const files = readdirSync(sourceDir);
let copied = 0;

for (const file of files) {
  cpSync(join(sourceDir, file), join(destDir, file), { force: true });
  copied += 1;
}

console.log(`[copy-assets] Copied ${copied} files to public/assets`);
