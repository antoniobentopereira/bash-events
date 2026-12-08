// The share preview's picture (ticket 70): what WhatsApp, LinkedIn or a form shows when the link is pasted.
// The Site's Home hero (the nav, the title, the buttons and the Hero world at the festa de 15's cake moment),
// 1200 x 630 as link previews expect, made once and committed.
//
//   npm run dev                       (in another terminal; the script reads http://localhost:5173/, or $APP)
//   node scripts/share-image.mjs
//   -> public/share.jpg (Vite copies public/ into the build as is, so the file keeps its name)
//      (needs Python 3 with Pillow, as scripts/webp.py)
//
// It drives a headless Chrome (installed at the usual Windows path) through its DevTools port, as
// scripts/hero-stills.mjs does: it opens Home at 1600 x 840 (the preview's shape, drawn larger, then scaled down),
// pauses the Hero world's timeline in the festa's moment (the dev-only `__heroWorld` hook) and captures the screen.

import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const APP = process.env.APP ?? "http://localhost:5173/";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9336;
const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "public/share.jpg");
/** Drawn at this size, saved at 1200 x 630 (the same shape). */
const SHOT = { width: 1600, height: 840 };
/** Seconds into the festa's moment: Sofia at the cake, the beams on it, the sparklers lit. */
const AT = 4.6;

const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const work = mkdtempSync(join(tmpdir(), "share-image-"));
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${work}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });

let page;
for (let i = 0; i < 120 && !page; i++) {
  try {
    page = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === "page");
  } catch {}
  if (!page) await wait(250);
}
if (!page) throw new Error("Chrome did not start");
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((open) => (socket.onopen = open));
let id = 0;
const pending = new Map();
socket.onmessage = (message) => {
  const data = JSON.parse(message.data);
  pending.get(data.id)?.(data);
  pending.delete(data.id);
};
const send = (method, params = {}) => new Promise((done) => {
  pending.set(++id, done);
  socket.send(JSON.stringify({ id, method, params }));
});
const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.result.value;

try {
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { ...SHOT, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: APP + "#/" });
  let ready = false;
  for (let i = 0; i < 60 && !ready; i++) {
    await wait(500);
    ready = await run("Boolean(window.__heroWorld)");
  }
  if (!ready) throw new Error("No Hero world (is this the dev server?)");
  // The caption and the pause button belong to a moving hero, not to a still.
  await run(`(async () => {
    for (const s of [".hw-caption", ".hw-pause"]) document.querySelector(s)?.style.setProperty("visibility", "hidden");
    const h = window.__heroWorld;
    h.tl.pause();
    h.tl.seek(h.moments[0] + ${AT});
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`);
  await wait(800);
  const shot = await send("Page.captureScreenshot", { format: "png" });
  const png = join(work, "share.png");
  writeFileSync(png, Buffer.from(shot.result.data, "base64"));
  mkdirSync(join(ROOT, "public"), { recursive: true });
  const python = spawnSync("python", ["-c", "import sys; from PIL import Image; Image.open(sys.argv[1]).convert('RGB').resize((1200, 630), Image.LANCZOS).save(sys.argv[2], 'JPEG', quality=84, optimize=True, progressive=True)", png, OUT], { stdio: "inherit" });
  if (python.status !== 0) throw new Error("Pillow could not write " + OUT);
  console.log("wrote", OUT);
} finally {
  socket.close();
  chrome.kill();
  await wait(1000);
  // Chrome can still hold its profile for a moment: a leftover temp folder is harmless.
  try {
    rmSync(work, { recursive: true, force: true });
  } catch {}
}
