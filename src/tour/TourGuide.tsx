import { useEffect, useRef, type RefObject } from "react";
import { centre, inflate, placeCallout, spotlightPath, union, type Box, type CalloutPlace } from "./guide";
import type { TourTarget } from "./tourScript";

/** The red ring itself (the "ring" target also takes in what comes with it). */
const RING = ".choice-target";

/** Where each Tour target is on screen. A target can be several elements: the spotlight takes them all. */
const SELECTORS: Record<TourTarget, string> = {
  introClip: ".tour-popup.intro-clip",
  nextStep: ".next-step",
  // The ringed element, the other options of the same choice (in the spotlight, not ringed) and a Bash's Choice tag
  // riding a card's top edge, so a scroll never leaves it under the top bar (critique 4c F7).
  // And the cost line above a ringed Choose, which says what the choice does to the budget (critique 4c F4).
  ring: ".choice-target, .choice-option, :is(.choice-target, .choice-option) > .bashs-choice-tag, .choose-cost:has(+ .package-actions .choice-target)",
  activeEvent: ".event-card-active",
  // The pills and the lines that explain them: the choice depends on both (critique 4c F3).
  paymentMode: '.segmented[aria-label="Payment mode"], .mode-notes',
  guardianCard: ".guardian-card",
  // The canvas, or the line standing in for it (not scanned, no WebGL).
  studioCanvas: ".studio-stage",
  featureStatus: "table.features th:nth-child(4), table.features td:nth-child(4)",
  walletBalance: ".wallet-balance-card",
  checkIn: ".live-card",
  commission: ".commission",
  studioToolbar: ".studio-toolbar",
  contractsTable: '.table-scroll[aria-label="Contracts"]',
  financialsVitals: "dl.vitals",
  financialsChart: 'section[aria-labelledby="budget-heading"]',
};

/** Room between the target and the edge of the spotlight's hole (outside the ring's 9px pulse). None
    around the Tour's own night blue pop-ups, which would otherwise sit in a frame of undimmed page. */
const HOLE_PADDING = 12;
const UNPADDED: TourTarget[] = ["introClip"];
const HOLE_RADIUS = 20;
/** Room between the hole and the callout, and between the callout and the screen's edges. */
const GAP = 16;
/** How fast the callout and the hole glide: the time constant of an exponential ease-out (about 0.3 s to settle). */
const GLIDE_TAU_MS = 70;
/** How long the guide keeps measuring after the last sign of change (a scroll, a resize, the page changing, a glide step). */
const AWAKE_MS = 400;
/**
 * How long the spotlight stays on after arriving at a step (or when the step's target changes): long enough to
 * show where to look, then it fades so the screen reads as itself (Antonio, 2026-12-06). The closing card keeps its dim.
 */
const SPOTLIGHT_MS = 2500;
/** How long after arriving at a step a focus lost to the page goes to the caption (the Tour moved the screen under it). */
const REFOCUS_MS = 2000;

const PHONE = "(max-width: 56.24rem)";
const REDUCED = "(prefers-reduced-motion: reduce)";

function rectOf(element: Element): Box {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { left, top, width, height };
}

/** The first of the step's targets on screen, as its elements (a ring inside a dialog does not count). */
function findTarget(targets: TourTarget[]): { name: TourTarget | null; elements: Element[] } {
  for (const name of targets) {
    const found = new Set<Element>();
    for (const element of document.querySelectorAll(SELECTORS[name])) {
      if (element.closest("dialog")) continue;
      // A ringed button in an action line is shown with its sentence, which says what it does (the
      // line's parts, not the full-width line, so the hole fits them).
      const line = name === "ring" ? element.closest(".action-line") : null;
      for (const shown of line ? line.children : [element]) {
        const { width, height } = shown.getBoundingClientRect();
        if (width > 0 && height > 0) found.add(shown);
      }
    }
    if (found.size > 0) return { name, elements: [...found] };
  }
  return { name: null, elements: [] };
}

const sameElements = (a: Element[], b: Element[]) => a.length === b.length && a.every((element, i) => element === b[i]);

const shift = (box: Box, dx: number, dy: number): Box => ({ ...box, left: box.left + dx, top: box.top + dy });

/** One step of the exponential glide from `from` towards `to`; lands exactly once within half a pixel. */
function glide(from: number, to: number, k: number): number {
  const next = from + (to - from) * k;
  return Math.abs(to - next) < 0.5 ? to : next;
}

/** The same glide for every number of a box or a point. */
function glideAll<T extends { [K in keyof T]: number }>(from: T, to: T, k: number): T {
  const next = { ...to };
  for (const key in to) next[key] = glide(from[key], to[key], k) as T[typeof key];
  return next;
}

/**
 * The Tour as a guide (ticket 37): a spotlight that dims everything but the step's target, and the
 * caption as a callout beside it that glides when the target moves or changes. Runs one animation
 * frame loop while the Tour shows, measuring and drawing directly (no React render per frame). A step
 * with no target shows the caption centred with no spotlight. On phones the caption stays at the bottom
 * (CSS) and the page keeps room for it. Under reduced motion nothing glides or scrolls smoothly.
 */
export function TourGuide({
  caption,
  targets,
  place = [],
  clear = [],
  stepKey,
  dimAll = false,
}: {
  caption: RefObject<HTMLElement | null>;
  targets: TourTarget[];
  /** The step's preferred places for the caption (tourScript.ts). */
  place?: CalloutPlace[];
  /** What the caption stays clear of besides the target, though the spotlight leaves it dimmed (tourScript.ts). */
  clear?: TourTarget[];
  /** Dim the whole page, with no hole (the closing card, so the screen behind does not compete: critique 4c F15). */
  dimAll?: boolean;
  /** Changes on every arrival at a step (and on the closing card), so the guide finds its target afresh. */
  stepKey: string;
}) {
  const spotlight = useRef<HTMLDivElement>(null);
  const current = useRef({ targets, place, clear, stepKey, dimAll });
  current.current = { targets, place, clear, stepKey, dimAll };

  useEffect(() => {
    const phone = matchMedia(PHONE);
    const reduced = matchMedia(REDUCED);
    let frame = 0;
    let lastTime = performance.now();
    let elements: Element[] = [];
    let elementsStep = "";
    let padding = HOLE_PADDING;
    /** The step, target and screen last scrolled to, so a re-rendered target is not scrolled to again. */
    let scrolledFor = "";
    let reserveWritten = "";
    let clipWritten = "";
    let lastTargetBox: Box | null = null;
    let position: { left: number; top: number } | null = null;
    let hole: Box | null = null;
    /** Measuring runs only until then (critique 4c N5): anything that can move the target or the callout wakes it. */
    let awakeUntil = 0;
    let arrivedAt = performance.now();
    /** When the spotlight last came on, and for which target: a new step or a new target lights it again. */
    let litAt = performance.now();
    let litFor = "";
    /** The visitor's last press: a focus they moved themselves (a click on the page) is theirs to keep. */
    let pressedAt = 0;
    const press = () => {
      pressedAt = performance.now();
    };
    const wake = () => {
      awakeUntil = performance.now() + AWAKE_MS;
    };
    // The page changing (a screen, a dialog, a row), scrolling anywhere, the window, focus.
    const observer = new MutationObserver(wake);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributeFilter: ["class", "open", "hidden"] });
    addEventListener("scroll", wake, { capture: true, passive: true });
    addEventListener("resize", wake);
    addEventListener("focusin", wake);
    addEventListener("load", wake, true); // a picture arriving moves what is below it
    addEventListener("pointerdown", press, true);
    phone.addEventListener("change", wake);
    reduced.addEventListener("change", wake);
    wake();

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const callout = caption.current;
      const spot = spotlight.current;
      if (!callout || !spot) return;
      const k = reduced.matches ? 1 : 1 - Math.exp(-Math.min(now - lastTime, 100) / GLIDE_TAU_MS);
      lastTime = now;

      // The step's target. A ring that goes once the visitor acted keeps its spot until the step moves on.
      const { targets, place, clear, stepKey, dimAll } = current.current;
      if (stepKey !== elementsStep) {
        arrivedAt = now;
        wake();
      }
      if (now > awakeUntil) return;
      const target = findTarget(targets);
      let found = target.elements;
      if (found.length === 0 && stepKey === elementsStep && elements.length > 0 && elements.every((e) => e.isConnected)) found = elements;
      else padding = target.name && UNPADDED.includes(target.name) ? 0 : HOLE_PADDING;
      const changed = stepKey !== elementsStep || !sameElements(found, elements);
      const targetBoxes = found.map(rectOf);
      const targetBox = union(targetBoxes);

      // While the same target moves (the page scrolls), the callout and the hole move with it.
      if (!changed && targetBox && lastTargetBox) {
        const dx = targetBox.left - lastTargetBox.left;
        const dy = targetBox.top - lastTargetBox.top;
        if (position) position = { left: position.left + dx, top: position.top + dy };
        if (hole) hole = shift(hole, dx, dy);
      }
      elements = found;
      elementsStep = stepKey;
      lastTargetBox = targetBox;

      // The free area: below the sticky top bar and beside the sidebar on desktop; above the caption on phones.
      const onPhone = phone.matches;
      const reserve = onPhone ? callout.offsetHeight + 2 * GAP : 0;
      if (reserveWritten !== `${reserve}px`) {
        reserveWritten = `${reserve}px`;
        document.documentElement.style.setProperty("--tour-caption-space", reserveWritten);
      }
      const topBar = onPhone ? 0 : (document.querySelector(".platform-top-bar")?.getBoundingClientRect().bottom ?? 0);
      const sideEdge = onPhone ? 0 : (document.querySelector(".platform-main")?.getBoundingClientRect().left ?? 0);
      const area: Box = {
        left: sideEdge + GAP,
        top: Math.max(0, topBar) + GAP,
        width: innerWidth - sideEdge - 2 * GAP,
        height: innerHeight - Math.max(0, topBar) - 2 * GAP - reserve,
      };
      const modalOpen = !!document.querySelector("dialog[open]");

      // A new target is brought into the free area once per step, target and screen: centred, or its
      // top first when it is taller.
      const scrollKey = `${stepKey} ${target.name} ${location.hash}`;
      if (changed && targetBox && !modalOpen && scrollKey !== scrolledFor) {
        scrolledFor = scrollKey;
        const above = targetBox.top < area.top;
        const below = targetBox.top + targetBox.height > area.top + area.height;
        if (above || below) {
          const by =
            targetBox.height <= area.height
              ? targetBox.top + targetBox.height / 2 - (area.top + area.height / 2)
              : targetBox.top - area.top;
          window.scrollBy({ top: by, behavior: reduced.matches ? "auto" : "smooth" });
        }
      }

      // The spotlight: dim everywhere but the hole, which glides from the last target to this one.
      const holeTarget = targetBox && inflate(targetBox, padding);
      const before = hole;
      if (holeTarget) {
        // After a step with no spotlight the hole fades in where it belongs, not gliding from the last target.
        hole = hole && spot.dataset.on === "true" ? glideAll(hole, holeTarget, k) : holeTarget;
        const clip = spotlightPath({ width: spot.clientWidth, height: spot.clientHeight }, hole, HOLE_RADIUS);
        if (clip !== clipWritten) spot.style.clipPath = clipWritten = clip;
      }
      if (!holeTarget && dimAll) {
        if (clipWritten !== "none") spot.style.clipPath = clipWritten = "none";
        // The next hole fades in where it belongs, not gliding from the step before the card.
        hole = null;
      }
      const litKey = `${stepKey} ${target.name ?? ""}`;
      if (target.name && litKey !== litFor) {
        litFor = litKey;
        litAt = now;
      }
      const lit = now - litAt < SPOTLIGHT_MS;
      // Keep measuring while lit, so the spotlight turns off on time.
      if (lit) wake();
      const dim = (dimAll || (!!holeTarget && lit)) && !modalOpen;
      if (spot.dataset.on !== String(dim)) spot.dataset.on = String(dim);

      // The callout, on desktop: in the step's preferred place or beside the target, clear of it, of what the step
      // names and of whatever has focus; with no target, centred unless that covers what the step names.
      if (onPhone) {
        position = null;
        callout.style.transform = "";
      } else {
        const size = { width: callout.offsetWidth, height: callout.offsetHeight };
        // The target's own elements, not the box around them: a gap in a grid of venues can hold the callout.
        const avoid = holeTarget ? targetBoxes.map((b) => inflate(b, padding)) : [];
        for (const name of clear) {
          for (const element of document.querySelectorAll(SELECTORS[name])) {
            const box = rectOf(element);
            if (box.width > 0 && box.height > 0) avoid.push(inflate(box, HOLE_PADDING));
          }
        }
        let desired: { left: number; top: number };
        if (holeTarget || avoid.length > 0) {
          // Any ring on screen too (Approve, while the time jump still shows): the visitor's turn is never covered.
          for (const ring of document.querySelectorAll(RING)) {
            const ringBox = rectOf(ring);
            if (!ring.closest("dialog") && ringBox.width > 0) avoid.push(inflate(ringBox, HOLE_PADDING));
          }
          const focused = document.activeElement;
          if (focused && focused !== document.body && !callout.contains(focused) && !found.some((e) => e.contains(focused))) {
            const focusBox = rectOf(focused);
            if (focusBox.width > 0 && focusBox.height > 0) avoid.push(inflate(focusBox, 4));
          }
          desired = placeCallout(holeTarget, size, area, avoid, GAP, place);
        } else {
          desired = centre(size, area);
        }
        const from = position;
        position = position ? glideAll(position, desired, k) : desired;
        // Still gliding: keep measuring until it lands.
        if (!from || from.left !== position.left || from.top !== position.top) wake();
        const transform = `translate(${Math.round(position.left)}px, ${Math.round(position.top)}px)`;
        if (callout.style.transform !== transform) callout.style.transform = transform;
      }
      if (hole !== before && (!hole || !before || hole.left !== before.left || hole.top !== before.top || hole.width !== before.width || hole.height !== before.height)) wake();
      if (!callout.hasAttribute("data-placed")) callout.setAttribute("data-placed", "");

      // The Tour moved the screen under the focus (a button that went, a screen that changed, the caption shown
      // before it was placed): soon after arriving at a step, focus lost to the page goes to the caption
      // (critique 4c N1 to N3), where Next and Back are.
      const focused = document.activeElement;
      const lost = !focused || focused === document.body;
      if (lost && now - arrivedAt < REFOCUS_MS && pressedAt < arrivedAt && !modalOpen) callout.focus({ preventScroll: true });
    }

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", wake, { capture: true });
      removeEventListener("resize", wake);
      removeEventListener("focusin", wake);
      removeEventListener("load", wake, true);
      removeEventListener("pointerdown", press, true);
      phone.removeEventListener("change", wake);
      reduced.removeEventListener("change", wake);
      document.documentElement.style.removeProperty("--tour-caption-space");
    };
  }, [caption]);

  return <div ref={spotlight} className="tour-spotlight" aria-hidden="true" />;
}
