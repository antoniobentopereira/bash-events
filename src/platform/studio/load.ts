// Loading the 3D Studio's canvas: the 3D code (three.js, react-three-fiber, drei) is a chunk of its own that only the
// Studio needs (spec story 242). The Studio imports it lazily from here; the Event overview fetches it ahead, once
// the page is idle, so the canvas is ready by the time the visitor (or the Tour, at step 6) opens the Studio.

export const loadStudioCanvas = () => import("./StudioCanvas");

let fetched = false;

/** Fetches the 3D chunk ahead of time, once, in a browser that can show it. */
export function prefetchStudio(): void {
  if (fetched || !canShow3D()) return;
  fetched = true;
  loadStudioCanvas().catch(() => {
    fetched = false;
  });
}

let webgl: boolean | undefined;

/**
 * Whether the browser can draw WebGL: asked once per page and the test context released at once (audit N4), so
 * visits to the Studio do not pile up contexts until the browser drops the live one.
 */
export function canShow3D(): boolean {
  if (webgl !== undefined) return webgl;
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    webgl = Boolean(context);
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webgl = false;
  }
  return webgl;
}
