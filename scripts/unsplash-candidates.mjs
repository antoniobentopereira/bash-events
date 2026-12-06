// Finds candidate photos on Unsplash for ticket 26, for Claude to sift and Antonio to approve.
// Not part of the build. Needs a free Unsplash access key in .env.local (git-ignored):
//   UNSPLASH_ACCESS_KEY=...
//
//   node scripts/unsplash-candidates.mjs search <name> "<query>" [count]
//     -> .scratch/photo-candidates/<name>/ : small previews and candidates.json (id, author, page, alt)
//   node scripts/unsplash-candidates.mjs get <name> <photo id> <stem>
//     -> .scratch/photo-candidates/picked/<stem>.jpg at 2000 px, and its credit line for src/visuals/credits.ts
//
// Only free photos (no Unsplash+). "get" tells Unsplash about the download, as its API guidelines ask.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((line) => line.includes("="))
    .map((line) => [line.slice(0, line.indexOf("=")).trim(), line.slice(line.indexOf("=") + 1).trim()]),
);
const KEY = env.UNSPLASH_ACCESS_KEY;
if (!KEY) throw new Error("Put UNSPLASH_ACCESS_KEY=... in .env.local");

const OUT = new URL("../.scratch/photo-candidates/", import.meta.url);

async function api(path) {
  const response = await fetch(`https://api.unsplash.com${path}`, { headers: { Authorization: `Client-ID ${KEY}`, "Accept-Version": "v1" } });
  if (!response.ok) throw new Error(`${response.status} ${await response.text()}`);
  return response.json();
}

async function download(url, file) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  writeFileSync(file, Buffer.from(await response.arrayBuffer()));
}

const credit = (photo) => ({
  id: photo.id,
  author: photo.user.name,
  page: photo.links.html,
  alt: photo.alt_description ?? photo.description ?? "",
  size: `${photo.width}x${photo.height}`,
  raw: photo.urls.raw,
  downloadLocation: photo.links.download_location,
});

const [command, ...args] = process.argv.slice(2);

if (command === "search") {
  const [name, query, count = "24"] = args;
  const dir = new URL(`${name}/`, OUT);
  mkdirSync(dir, { recursive: true });
  const { results } = await api(`/search/photos?query=${encodeURIComponent(query)}&per_page=${count}&orientation=landscape&content_filter=high`);
  // A second search for the same name adds to the candidates, numbered on from the first.
  const listFile = new URL("candidates.json", dir);
  const known = existsSync(listFile) ? JSON.parse(readFileSync(listFile, "utf8")) : [];
  const free = results.filter((photo) => !photo.premium && !photo.plus && !known.some((k) => k.id === photo.id));
  for (const [i, photo] of free.entries()) await download(photo.urls.small, new URL(`${String(known.length + i).padStart(2, "0")}-${photo.id}.jpg`, dir));
  writeFileSync(listFile, JSON.stringify([...known, ...free.map(credit)], null, 2));
  console.log(`${name}: ${free.length} new free candidates for "${query}"`);
} else if (command === "get") {
  // From a search's candidates.json, so a pick costs one API request (the download event).
  const [name, id, stem] = args;
  const candidates = JSON.parse(readFileSync(new URL(`${name}/candidates.json`, OUT), "utf8"));
  const photo = candidates.find((c) => c.id === id);
  if (!photo) throw new Error(`${id} is not among ${name}'s candidates`);
  const location = new URL(photo.downloadLocation);
  await api(location.pathname + location.search);
  mkdirSync(new URL("picked/", OUT), { recursive: true });
  await download(`${photo.raw}&w=2000&fm=jpg&q=90`, new URL(`picked/${stem}.jpg`, OUT));
  const { author, page, alt } = photo;
  console.log(JSON.stringify({ [stem]: { alt, source: page, author, licence: "Unsplash License" } }));
} else {
  console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(0, 11).join("\n"));
}
