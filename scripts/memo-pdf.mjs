// The Founding memo's PDF (ticket 69): prints the built memo page into dist/bash-founding-memo.pdf, the file the
// page's "Download PDF" links to. Part of the release (`npm run release`: tests, build, this, sync), so the PDF
// always matches the page; on its own: `npm run build` then `npm run pdf`.
//
// It serves dist/ under /bash/ (as antoniobento.me/bash/ does) from a small local server, opens the memo in a
// headless Chrome (installed at the usual Windows path) through its DevTools port, with reduced motion so the
// cover's blueprint stands drawn and still, waits for the fonts and the five visuals, and prints it with the page's
// own print layout (the end of src/styles/memo.css: A4, the cover as page 1, no nav). Nothing leaves the machine.

import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve, sep } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");
const OUT = join(DIST, "bash-founding-memo.pdf");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".json": "application/json",
  ".glb": "model/gltf-binary",
  ".mp4": "video/mp4",
};

if (!existsSync(join(DIST, "index.html"))) {
  console.error("dist/ is missing. Run `npm run build` first.");
  process.exit(1);
}
if (!existsSync(CHROME)) {
  console.error(`Chrome not found at ${CHROME}.`);
  process.exit(1);
}

// dist/ served under /bash/, the way the personal site serves it.
const server = createServer((request, response) => {
  let path;
  try {
    path = decodeURIComponent(new URL(request.url, "http://x").pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (!path.startsWith("/bash/")) {
    response.writeHead(404).end();
    return;
  }
  let file = normalize(join(DIST, path.slice("/bash/".length)));
  if (file !== DIST && !file.startsWith(DIST + sep)) {
    response.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
  response.end(readFileSync(file));
});
await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
const url = `http://127.0.0.1:${server.address().port}/bash/#/founding-memo`;

const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const profile = mkdtempSync(join(tmpdir(), "memo-pdf-"));
// Port 0: Chrome picks a free port and writes it into DevToolsActivePort in its profile.
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "about:blank"], {
  stdio: "ignore",
});

let failed = false;
try {
  let page;
  for (let i = 0; i < 120 && !page; i++) {
    try {
      const port = readFileSync(join(profile, "DevToolsActivePort"), "utf8").split("\n")[0].trim();
      page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    } catch {}
    if (!page) await wait(250);
  }
  if (!page) throw new Error("Chrome did not start");

  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((open) => (socket.onopen = open));
  let id = 0;
  const pending = new Map();
  const errors = [];
  socket.onmessage = (message) => {
    const data = JSON.parse(message.data);
    if (data.method === "Runtime.exceptionThrown") errors.push(data.params.exceptionDetails.text);
    pending.get(data.id)?.(data);
    pending.delete(data.id);
  };
  // Every DevTools call gives up after a minute, so a stuck Chrome fails the release instead of hanging it.
  const send = (method, params = {}) =>
    new Promise((done, fail) => {
      const callId = ++id;
      const timer = setTimeout(() => {
        pending.delete(callId);
        fail(new Error(`Chrome did not answer ${method}`));
      }, 60_000);
      pending.set(callId, (data) => {
        clearTimeout(timer);
        done(data);
      });
      socket.send(JSON.stringify({ id: callId, method, params }));
    });
  socket.onclose = () => pending.forEach((answer) => answer({ error: { message: "Chrome closed the connection" } }));
  const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.result?.value;

  await send("Runtime.enable");
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url });

  // The memo loads lazily: wait for its five visuals and the fonts.
  let ready = false;
  for (let i = 0; i < 80 && !ready; i++) {
    await wait(250);
    ready = await run(`document.querySelectorAll(".memo-visual-frame > *").length === 5`);
  }
  if (!ready) throw new Error("The memo page did not render its visuals");
  await run("document.fonts.ready.then(() => true)");
  await wait(800);
  if (errors.length) throw new Error("The memo page threw: " + errors.join("; "));

  const { result } = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
  if (!result?.data) throw new Error("Chrome did not print the page");
  writeFileSync(OUT, Buffer.from(result.data, "base64"));
  console.log(`wrote ${OUT} (${Math.round(statSync(OUT).size / 1024)} kB)`);
  socket.close();
} catch (error) {
  console.error(error.message);
  failed = true;
} finally {
  // Wait for Chrome to let go of its profile before deleting it; a leftover temp folder never fails the release.
  const exited = new Promise((done) => chrome.once("exit", done));
  chrome.kill();
  server.close();
  await Promise.race([exited, wait(5000)]);
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  } catch {
    console.warn(`Could not delete Chrome's temporary profile at ${profile}; it is safe to delete by hand.`);
  }
}
process.exit(failed ? 1 : 0);
