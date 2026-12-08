// The Tour closing card's picture (ticket 72, critique F3): the Hero world's festa de 15 at its cake moment, the
// sparklers lit and every moving head's beam on the cake, made once and committed (the Platform loads no GSAP).
//
//   npm run dev                       (in another terminal; the script reads http://localhost:5173/, or $APP)
//   node scripts/closing-still.mjs
//   -> src/assets/tour/festa-cake.webp, 880 px wide (needs Python 3 with Pillow, as scripts/webp.py)
//
// It drives a headless Chrome (installed at the usual Windows path) through its DevTools port: it opens the Site Home
// at 1920 x 1080, waits for the Hero world, shifts it left so the whole room is on screen, hides the hero's words,
// pauses the world's timeline at the cake moment (the dev-only `__heroWorld` hook) and captures the room.
// Run it again when the festa scene or its moment change.

import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const APP = process.env.APP ?? "http://localhost:5173/";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9334;
const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "src/assets/tour");
/** Seconds after the festa's moment starts: the cake beat (scene.ts CAKE_AT, 3.9 s) and 1.4 s more, sparklers lit. */
const CAKE_MOMENT = 3.9 + 1.4;
/** How far left the world moves so the room fits, and the part of the screen kept: cake, DJ and dance floor. */
const SHIFT = 560;
const CLIP = { x: 760, y: 392, width: 500, height: 430 };

const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const work = mkdtempSync(join(tmpdir(), "closing-still-"));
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
  await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 2, mobile: false });
  await send("Page.navigate", { url: APP + "#/" });
  // The Hero world loads lazily with Home: wait for its timeline.
  let ready = false;
  for (let i = 0; i < 60 && !ready; i++) {
    await wait(500);
    ready = await run("Boolean(window.__heroWorld)");
  }
  if (!ready) throw new Error("No Hero world (is this the dev server?)");
  await run(`(() => {
    document.querySelector(".hw-view").style.transform = "translateX(-${SHIFT}px)";
    document.querySelector(".hw-caption").style.display = "none";
    const h = window.__heroWorld;
    h.tl.pause();
    h.tl.seek(h.moments[0] + ${CAKE_MOMENT});
  })()`);
  await wait(1000);
  const shot = await send("Page.captureScreenshot", { format: "png", clip: { ...CLIP, scale: 1 } });
  const png = join(work, "festa-cake.png");
  writeFileSync(png, Buffer.from(shot.result.data, "base64"));
  mkdirSync(OUT, { recursive: true });
  const target = join(OUT, "festa-cake.webp");
  const python = spawnSync("python", ["-c", "import sys; from PIL import Image; im = Image.open(sys.argv[1]).convert('RGB'); im.thumbnail((880, 880)); im.save(sys.argv[2], 'WEBP', quality=82, method=6)", png, target], { stdio: "inherit" });
  if (python.status !== 0) throw new Error("Pillow could not write " + target);
  console.log("wrote", target);
} finally {
  socket.close();
  chrome.kill();
  await wait(1000);
  // Chrome can still hold its profile for a moment: a leftover temp folder is harmless.
  try {
    rmSync(work, { recursive: true, force: true });
  } catch {}
}
