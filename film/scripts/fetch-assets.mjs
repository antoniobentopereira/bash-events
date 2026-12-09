/*
 * Downloads the film's CC0 assets from Poly Haven (polyhaven.com, licence CC0: free, no credit needed) into
 * public/polyhaven/ (git-ignored: they are fetched, not committed). Run once: `npm run assets`.
 * The list is in src/festa/assets.json, which the film reads too; docs/film-2.md lists each one and its licence.
 */
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const list = JSON.parse(await readFile(join(root, "src/festa/assets.json"), "utf8"));
const out = join(root, "public/polyhaven");

// Poly Haven's map names for the three maps the film uses.
const MAPS = { diff: "Diffuse", nor: "nor_gl", rough: "Rough" };

const exists = (p) => access(p).then(() => true, () => false);

async function get(url, file) {
  if (await exists(file)) return;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  console.log("fetched", file.slice(root.length + 1));
}

const files = async (id) => (await fetch(`https://api.polyhaven.com/files/${id}`)).json();

for (const [name, t] of Object.entries(list.textures)) {
  const f = await files(t.id);
  for (const [map, key] of Object.entries(MAPS)) {
    await get(f[key][t.res].jpg.url, join(out, `${name}_${map}.jpg`));
  }
}
for (const [name, h] of Object.entries(list.hdris)) {
  const f = await files(h.id);
  await get(f.hdri[h.res].hdr.url, join(out, `${name}.hdr`));
}
console.log("done");
