// The Studio preview card's still pictures (ticket 47): one per Venue twin, the venue's 3D Studio at Night from
// Overview with the party in it, made once and committed (the card itself loads no 3D).
//
//   npm run dev                       (in another terminal; the script reads http://localhost:5173/)
//   node scripts/studio-stills.mjs
//   -> src/assets/studio/<venue id>.webp, 960 px wide (needs Python 3 with Pillow, as scripts/webp.py)
//
// It drives a headless Chrome (installed at the usual Windows path) through its DevTools port: for each venue it
// chooses the venue in the Marketplace, opens the Studio, waits for the scene and captures the canvas.
// Run it again when the twins or the Studio's look change.

import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const VENUES = ["venue-amendoeira", "venue-terraco-lagoa", "venue-galpao-recreio", "venue-sitio-bromelias", "venue-centro-atlantico"];
const APP = "http://localhost:5173/";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9333;
const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "src/assets/studio");
/** The picture's shape: the card shows it as a wide band. */
const ASPECT = 16 / 10;

const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const work = mkdtempSync(join(tmpdir(), "studio-stills-"));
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
const go = async (hash) => {
  await send("Page.navigate", { url: APP + hash });
  await wait(1500);
};

try {
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
  mkdirSync(OUT, { recursive: true });
  for (const venue of VENUES) {
    await go(`#/platform/marketplace/venue/${venue}`);
    const chosen = await run(`(() => {
      const choose = [...document.querySelectorAll("main button")].find((b) => b.textContent.trim() === "Choose" && !b.disabled);
      choose?.click();
      return Boolean(choose) || document.body.textContent.includes("In your event as Venue");
    })()`);
    if (!chosen) throw new Error(`Could not choose ${venue}`);
    await wait(800);
    await go("#/platform/studio");
    await wait(7000);
    const box = await run(`(() => { const b = document.querySelector(".studio-canvas canvas").getBoundingClientRect(); return { x: b.left, y: b.top, width: b.width, height: b.height }; })()`);
    // The middle of the canvas at the picture's shape.
    const width = Math.min(box.width, box.height * ASPECT);
    const height = width / ASPECT;
    const clip = { x: box.x + (box.width - width) / 2, y: box.y + (box.height - height) / 2, width, height, scale: 1 };
    const shot = await send("Page.captureScreenshot", { format: "png", clip });
    const png = join(work, `${venue}.png`);
    writeFileSync(png, Buffer.from(shot.result.data, "base64"));
    const target = join(OUT, `${venue}.webp`);
    const python = spawnSync("python", ["-c", "import sys; from PIL import Image; im = Image.open(sys.argv[1]).convert('RGB'); im.thumbnail((960, 960)); im.save(sys.argv[2], 'WEBP', quality=78, method=6)", png, target], { stdio: "inherit" });
    if (python.status !== 0) throw new Error("Pillow could not write " + target);
    console.log("wrote", target);
  }
} finally {
  socket.close();
  chrome.kill();
  await wait(500);
  rmSync(work, { recursive: true, force: true });
}
