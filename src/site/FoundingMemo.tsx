import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ChevronDown, Download } from "lucide-react";
import { Wordmark } from "../brand/Wordmark";
import { HeroStage } from "./HeroStage";
import { ScenePieces } from "./heroWorld/ScenePieces";
import { TENNIS } from "./heroWorld/scene";
import { Band, ClosingActions, useScrollFrame } from "./blocks";
import { MEMO, type MemoBlock } from "./memo/memoContent";
import { plainText, type Run } from "./memo/memoMarkdown";
import { MEMO_VISUALS } from "./memo/MemoVisuals";

/*
 * The Founding memo (ticket 68, stage 8): the founders' memo of January 2027, published on the Site in 2035, then
 * "Bash in 2035". Words from docs/founding-memo.md through memo/memoContent.ts; styles in src/styles/memo.css.
 * Band rhythm: a full-screen night cover (a Hero world blueprint drawing itself in behind), the 2-minute summary on
 * paper, the memo on white beside a sticky contents card (a menu on phones), the sources, and "Bash in 2035" on
 * night blue, then the red band with the ways in that ends every Site page, titled with the memo's one line. The
 * five visuals are drawn in code (memo/MemoVisuals.tsx, ticket 69); "Download PDF" serves the file that
 * scripts/memo-pdf.mjs prints from this page at release (its print layout is at the end of memo.css).
 */

/** The PDF scripts/memo-pdf.mjs prints from the built page at release, next to index.html. */
const PDF = "bash-founding-memo.pdf";

const SUMMARY_ID = "memo-summary";

/** The contents, in page order: the summary, the sixteen sections, the sources, then Bash in 2035. */
const CONTENTS = [
  { id: SUMMARY_ID, number: "", title: "The memo in two minutes" },
  ...MEMO.sections.map(({ id, number, title }) => ({ id, number, title })),
  { id: MEMO.sources.id, number: "", title: "Sources" },
  { id: MEMO.bash2035.id, number: "", title: MEMO.bash2035.title },
];

/** Scrolls to a part of the memo and puts focus on its heading (instant under reduced motion). */
function goTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

export default function FoundingMemo() {
  return (
    <div className="memo">
      <MemoCover />
      <MemoSummary />
      <MemoBody />
      <Band tone="red" className="band-memo-close" title={plainText(MEMO.oneLine.body).trim()}>
        <ClosingActions />
      </Band>
    </div>
  );
}

/* --- Cover --- */

function MemoCover() {
  const { cover } = MEMO;
  return (
    <section className="memo-cover" aria-labelledby="memo-title">
      <CoverBlueprint />
      <div className="memo-cover-inner">
        <Wordmark onDark />
        <p className="memo-cover-eyebrow">{cover.eyebrow}</p>
        <h1 id="memo-title" className="memo-cover-title" data-screen-title={cover.eyebrow}>
          {cover.title}
        </h1>
        <p className="memo-cover-place">{cover.placeAndDate}</p>
        <p className="memo-cover-tagline">{cover.tagline}</p>
        <div className="memo-cover-actions">
          <button type="button" className="btn btn-primary site-pill" onClick={() => goTo(SUMMARY_ID)}>
            <ArrowDown size={18} aria-hidden="true" />
            {cover.buttons[0]}
          </button>
          <a href={PDF} download className="btn btn-on-dark site-pill">
            <Download size={18} aria-hidden="true" />
            {cover.buttons[1]}
          </a>
          <span className="memo-cover-time">{cover.readingTime}</span>
        </div>
      </div>
      <p className="memo-cover-fiction">{cover.fiction}</p>
    </section>
  );
}

/** Seconds over which the blueprint's lines start drawing, and how long each line takes. */
const DRAW = { spread: 3.6, line: 1.1 };

/**
 * The cover's picture: the Hero world's tennis open as a blueprint, its wireframe drawing itself in line by line
 * (each line's start set here, in the scene's own order). Under reduced motion the lines stand drawn and still
 * (memo.css).
 */
function CoverBlueprint() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const lines = ref.current?.querySelectorAll<SVGElement>(".hw-wire > *") ?? [];
    lines.forEach((line, i) => {
      line.style.setProperty("--draw-at", `${0.4 + (i / lines.length) * DRAW.spread}s`);
      line.style.setProperty("--draw-for", `${DRAW.line}s`);
    });
  }, []);
  return (
    <div ref={ref} className="memo-cover-world" aria-hidden="true">
      <HeroStage>
        <ScenePieces scene={TENNIS} index={0} />
      </HeroStage>
    </div>
  );
}

/* --- Summary --- */

function MemoSummary() {
  const { summary: blocks, oneLine } = MEMO;
  return (
    <section className="memo-summary" aria-labelledby={SUMMARY_ID}>
      <div className="memo-summary-inner">
        <aside className="memo-published" aria-label="A note from 2035">
          <span className="memo-published-label">Published by Bash, 2035</span>
          {MEMO.publishedNote.map((runs, i) => (
            <p key={i}>
              <Runs runs={runs} />
            </p>
          ))}
        </aside>
        <h2 id={SUMMARY_ID} className="memo-summary-title">
          The memo in two minutes
        </h2>
        <dl className="memo-summary-blocks">
          {blocks.map((block) => (
            <div key={block.lead}>
              <dt>{withoutStop(block.lead)}</dt>
              <dd>
                <Runs runs={block.body} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="memo-one-line">
          <span>{withoutStop(oneLine.lead)}</span>
          <Runs runs={oneLine.body} />
        </p>
      </div>
    </section>
  );
}

/* --- The memo, its contents and Bash in 2035 --- */

function MemoBody() {
  const current = useCurrentPart();
  return (
    <div className="memo-body">
      <MemoContents current={current} />
      <article className="memo-article" aria-label="The founding memo">
        {MEMO.sections.map((section) => (
          <section key={section.id} className="memo-section" aria-labelledby={section.id}>
            <h2 id={section.id} className="memo-section-title">
              <span className="memo-section-number">{twoDigits(section.number)}</span>
              {section.title}
            </h2>
            <Blocks blocks={section.blocks} />
          </section>
        ))}

        <section className="memo-section memo-sources" aria-labelledby={MEMO.sources.id}>
          <h2 id={MEMO.sources.id} className="memo-sources-title">
            Sources
          </h2>
          <ol>
            {MEMO.sources.list.map((source) => (
              <li key={source.number}>
                {source.links.map((link, i) => (
                  <Fragment key={link.url}>
                    {i > 0 && "; "}
                    <a href={link.url} target="_blank" rel="noreferrer">
                      {link.text}
                    </a>
                  </Fragment>
                ))}
              </li>
            ))}
          </ol>
        </section>

        <section className="memo-2035" aria-labelledby={MEMO.bash2035.id}>
          <h2 id={MEMO.bash2035.id} className="memo-2035-title">
            {MEMO.bash2035.title}
          </h2>
          <p className="memo-2035-lead">
            <Runs runs={MEMO.bash2035.lead} />
          </p>
          <Blocks blocks={MEMO.bash2035.blocks} />
        </section>
      </article>
    </div>
  );
}

/** Which part of the memo is being read: the last whose heading has passed a line a third of the way down. */
function useCurrentPart() {
  const [current, setCurrent] = useState(CONTENTS[0].id);
  useScrollFrame(() => {
    const line = window.innerHeight / 3;
    let found = CONTENTS[0].id;
    for (const part of CONTENTS) {
      const el = document.getElementById(part.id);
      if (el && el.getBoundingClientRect().top <= line) found = part.id;
    }
    setCurrent(found);
  });
  return current;
}

/**
 * The contents: a sticky card beside the memo on desktop; on phones and tablets a sticky bar under the nav that
 * names the current part and opens the list.
 */
function MemoContents({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const currentPart = CONTENTS.find((part) => part.id === current) ?? CONTENTS[0];
  const pick = (id: string) => {
    setOpen(false);
    goTo(id);
  };

  // The phone menu closes on Escape (focus back on its button) and on a tap outside it.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      navRef.current?.querySelector<HTMLElement>(".memo-contents-toggle")?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <nav ref={navRef} className={open ? "memo-contents is-open" : "memo-contents"} aria-label="Memo contents">
      <button type="button" className="memo-contents-toggle" aria-expanded={open} aria-controls="memo-contents-list" onClick={() => setOpen(!open)}>
        <span className="memo-contents-label">Contents</span>
        <span className="memo-contents-current">{currentPart.title}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      <p className="memo-contents-heading">Contents</p>
      <ol id="memo-contents-list" className="memo-contents-list">
        {CONTENTS.map((part) => (
          <li key={part.id} className={part.id === MEMO.bash2035.id ? "memo-contents-2035" : undefined}>
            <a
              href={`#${part.id}`}
              aria-current={part.id === current ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault(); // the page's own hash is its route
                pick(part.id);
              }}
            >
              {part.number && <span className="memo-contents-number">{twoDigits(part.number)}</span>}
              {part.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* --- Blocks and runs --- */

function Blocks({ blocks }: { blocks: MemoBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <Fragment key={i}>{renderBlock(block)}</Fragment>
      ))}
    </>
  );
}

function renderBlock(block: MemoBlock): ReactNode {
  switch (block.kind) {
    case "heading":
      return <h3 className="memo-subtitle">{block.text}</h3>;
    case "claim":
      return (
        <p className="memo-claim">
          <span className="memo-claim-label">Our claim</span>
          <Runs runs={block.runs} />
        </p>
      );
    case "paragraph":
      return (
        <p>
          <Runs runs={block.runs} />
        </p>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className="memo-list">
          {block.items.map((item, i) => (
            <li key={i}>
              <Runs runs={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div className="memo-table" role="region" aria-label={`Table: ${block.head.map((cell) => plainText(cell)).join(", ")}`} tabIndex={0}>
          <table>
            <thead>
              <tr>
                {block.head.map((cell, i) => (
                  <th key={i} scope="col">
                    <Runs runs={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row">
                        <Runs runs={cell} />
                      </th>
                    ) : (
                      <td key={c}>
                        <Runs runs={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "visual":
      return <MemoVisual number={block.number} title={block.title} />;
    case "signature":
      return <p className="memo-signature">{block.text}</p>;
  }
}

/** One of the five visuals (memo/MemoVisuals.tsx): the drawing, hidden from screen readers, and its text alternative. */
function MemoVisual({ number, title }: { number: number; title: string }) {
  const visual = MEMO_VISUALS[number];
  return (
    <figure className="memo-visual" data-visual={number}>
      <div className="memo-visual-frame" aria-hidden="true">
        {visual && <visual.Drawing />}
      </div>
      {visual && <p className="visually-hidden">{visual.alt}</p>}
      <figcaption>
        <span className="memo-visual-number">Figure {number}</span> {title.charAt(0).toUpperCase() + title.slice(1)}
      </figcaption>
    </figure>
  );
}

/** A lead without its full stop: "The problem." → "The problem". */
const withoutStop = (lead: string) => lead.replace(/\.$/, "");

/** A section's number as the page sets it: "2" → "02". */
const twoDigits = (number: string) => number.padStart(2, "0");

function Runs({ runs }: { runs: Run[] }) {
  return (
    <>
      {runs.map((run, i) =>
        run.bold ? <strong key={i}>{run.text}</strong> : run.italic ? <em key={i}>{run.text}</em> : <Fragment key={i}>{run.text}</Fragment>,
      )}
    </>
  );
}
