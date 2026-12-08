// Stills of the Hero world (ticket 73), made once and committed:
// - Home's scale strip (critique F15): the four finished scenes, a few seconds into each scene's moment (crowd in,
//   the moment playing), framed 16:10 about the scene;
// - Sign in's backdrop (critique F23): the festa de 15 (Ana's event) as a blueprint, every wireframe line drawn,
//   nothing solid, no cursors, with the stage's slab and floor grid.
//
//   npm run dev                       (in another terminal; the script reads http://localhost:5173/, or $APP)
//   node scripts/hero-stills.mjs
//   -> src/assets/site/scale-<scene>.webp, 720 px wide, and src/assets/signin/blueprint-festa.webp, 1600 px wide
//      (needs Python 3 with Pillow, as scripts/webp.py)
//
// It drives a headless Chrome (installed at the usual Windows path) through its DevTools port: it opens the Site Home
// at 1920 x 1080, waits for the Hero world, hides the hero's words and the caption, pauses the world's timeline in
// each scene's moment (the dev-only `__heroWorld` hook) and captures it. Run it again when a scene or its moment
// changes.

import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const APP = process.env.APP ?? "http://localhost:5173/";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9335;
const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "src/assets/site");
const BLUEPRINT = join(ROOT, "src/assets/signin/blueprint-festa.webp");
/** The scenes in the Hero world's order (scene.ts SCENES), and how far into each one's moment the still is taken. */
const STILLS = [
  { name: "festa", at: 3.4 },
  { name: "wedding", at: 4.2 },
  { name: "tennis", at: 3.2 },
  { name: "convention", at: 3.5 },
];
/** The frame's shape, and how much room is left around the scene's box, in screen pixels. */
const ASPECT = 16 / 10;
const MARGIN = 24;

const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const work = mkdtempSync(join(tmpdir(), "scale-stills-"));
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
/** Turns a PNG into a WebP at most `size` px wide. */
function webp(png, target, size) {
  const python = spawnSync("python", ["-c", "import sys; from PIL import Image; im = Image.open(sys.argv[1]).convert('RGB'); im.thumbnail((int(sys.argv[3]), int(sys.argv[3]))); im.save(sys.argv[2], 'WEBP', quality=82, method=6)", png, target, String(size)], { stdio: "inherit" });
  if (python.status !== 0) throw new Error("Pillow could not write " + target);
  console.log("wrote", target);
}
const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.result.value;

try {
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: APP + "#/" });
  // The Hero world loads lazily with Home: wait for its timeline.
  let ready = false;
  for (let i = 0; i < 60 && !ready; i++) {
    await wait(500);
    ready = await run("Boolean(window.__heroWorld)");
  }
  if (!ready) throw new Error("No Hero world (is this the dev server?)");
  await run(`(() => {
    for (const s of [".hero-copy", ".hw-caption", ".site-nav"]) document.querySelector(s)?.style.setProperty("visibility", "hidden");
    window.__heroWorld.tl.pause();
  })()`);
  mkdirSync(OUT, { recursive: true });
  for (const [index, still] of STILLS.entries()) {
    // The scene's box (its SVG group, at the camera's scale for it during its moment), framed 16:10 about its middle.
    const box = await run(`(async () => {
      const h = window.__heroWorld;
      h.tl.seek(h.moments[${index}] + ${still.at});
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const r = document.querySelector('[data-scene="${index}"]').getBoundingClientRect();
      return { x: r.left, y: r.top, width: r.width, height: r.height };
    })()`);
    await wait(600);
    let width = box.width + 2 * MARGIN;
    let height = box.height + 2 * MARGIN;
    if (width / height > ASPECT) height = width / ASPECT;
    else width = height * ASPECT;
    const clip = { x: box.x + box.width / 2 - width / 2, y: box.y + box.height / 2 - height / 2, width, height, scale: 1 };
    const shot = await send("Page.captureScreenshot", { format: "png", clip });
    const png = join(work, `${still.name}.png`);
    writeFileSync(png, Buffer.from(shot.result.data, "base64"));
    webp(png, join(OUT, `scale-${still.name}.webp`), 720);
  }

  // The blueprint: the festa's moment (so the camera frames its floor), every line drawn and shown, the solids, the
  // other scenes and the canvas hidden. CSS beats the timeline's presentation attributes.
  const stage = await run(`(async () => {
    const h = window.__heroWorld;
    h.tl.seek(h.moments[0] + 1);
    const style = document.createElement("style");
    style.textContent = ".hw-canvas, .hw-solid, [data-scene]:not([data-scene='0']) { visibility: hidden; } [data-scene='0'], [data-scene='0'] .hw-wire, [data-scene='0'] .hw-wire > * { opacity: 1 !important; stroke-dashoffset: 0 !important; }";
    document.head.append(style);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const r = document.querySelector(".hero-stage").getBoundingClientRect();
    return { x: r.left, y: r.top, width: Math.min(r.width, 1920 - r.left), height: r.height };
  })()`);
  await wait(600);
  const shot = await send("Page.captureScreenshot", { format: "png", clip: { ...stage, scale: 1 } });
  const png = join(work, "blueprint.png");
  writeFileSync(png, Buffer.from(shot.result.data, "base64"));
  mkdirSync(dirname(BLUEPRINT), { recursive: true });
  webp(png, BLUEPRINT, 1600);
} finally {
  socket.close();
  chrome.kill();
  await wait(1000);
  // Chrome can still hold its profile for a moment: a leftover temp folder is harmless.
  try {
    rmSync(work, { recursive: true, force: true });
  } catch {}
}
