// Deliberate release step (docs/release-to-mysite.md): copies the built dist/ into mysite/public/bash/.
// Run by hand with `npm run sync`; never wired to save or build.
import { cpSync, existsSync, rmSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const mysitePublic = fileURLToPath(new URL("../../mysite/public/", import.meta.url));
const target = mysitePublic + "bash";

if (!existsSync(dist + "index.html")) {
  console.error("dist/ is missing or empty. Run `npm run build` first.");
  process.exit(1);
}
if (!existsSync(dist + "bash-founding-memo.pdf")) {
  console.error("dist/bash-founding-memo.pdf is missing (the memo's Download PDF). Run `npm run pdf` first.");
  process.exit(1);
}
if (!existsSync(mysitePublic)) {
  console.error("mysite/public/ not found next to bash-events/. Nothing copied.");
  process.exit(1);
}
rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync(dist, target, { recursive: true });
console.log(`Synced ${dist} -> ${target}`);
