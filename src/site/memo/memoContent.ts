import memoMarkdown from "../../../docs/founding-memo.md?raw";
import { parseBlocks, plainText, type Block, type Run } from "./memoMarkdown";

/*
 * The Founding memo's words (ticket 68), read from docs/founding-memo.md, the text Antonio approved in ticket 67.
 * Edit the words there; this module only sorts them into the page's parts. Notes for the build (whole-italic
 * paragraphs) and the `---` rules are dropped; the two sign-offs, also in italics, are kept as signatures. The doc's
 * own preface (before "## Cover") and its build-only tail ("Visual notes", "Check against the Platform and the
 * Site") are left out. The sources' links live here, from the founding document's Sources list.
 */

/**
 * A block as the page shows it: the doc's blocks with notes and rules gone, the sign-offs as signatures, and each
 * section's opening "**Our claim.** ..." as a claim.
 */
export type MemoBlock =
  | Exclude<Block, { kind: "note" } | { kind: "rule" }>
  | { kind: "signature"; text: string }
  | { kind: "claim"; runs: Run[] };

export type MemoSection = { id: string; number: string; title: string; blocks: MemoBlock[] };

/** The sign-offs: italic in the doc like the notes, but meant for the page. */
const SIGNATURE = /^(The founders of Bash|Bash, Rio de Janeiro)/;

/**
 * The sources' links, in the memo's numbering: 1 to 28 from the founding document's list; 29 names four laws
 * ("; " between them in the doc), one link each.
 */
const SOURCE_URLS: (string | string[])[] = [
  "https://www.abrape.com.br/abrape-preve-r-141-bilhoes-em-consumo-e-forte-expansao-de-empregos-no-setor-de-eventos-em-2025/",
  "https://www.abrape.com.br/geracao-de-empregos-do-setor-de-eventos-e-tres-vezes-maior-que-a-media-nacional/",
  "https://diariodorio.com/agenda/2026/09/13/rock-in-rio-confirma-volta-em-2028-apos-edicao-de-chuva.html",
  "https://news.livenationentertainment.com/news/live-nation-entertainment-full-year-and-fourth-quarter-2025-results",
  "https://www.investegate.co.uk/announcement/eqs/cts-eventim-ag-co-kgaa--0eee/eqs-news-cts-eventim-exceeds-eur-3-billion-i-/9494538",
  "https://www.cvent.com/en/press-release/cvent-group-sourcing-volume-sets-new-record-2024",
  "https://www.cvent.com/en/blog/hospitality/hotel-group-sales",
  "https://www.hotel-online.com/news/20-stats-every-hotel-group-sales-team-should-know-to-prepare-for-2027",
  "https://explorer.amexglobalbusinesstravel.com/rs/346-POJ-129/images/ME-Forecast-2026.pdf",
  "https://www.theknotww.com/press-releases/the-knot-worldwide-unveils-2026-real-weddings-study",
  "https://cnm.fr/wp-content/uploads/2025/07/CNM_Economie-des-festivals-2024_Publication.pdf",
  "https://www.pcma.org/eic-global-economic-significance-business-events/",
  "https://worldofexpos.com/wp-content/uploads/2026/04/Global_Exhibition_Industry_Report_2026_Real_Data_v2.pdf",
  "https://lumency.co/2025/01/22/global-sponsorship-trends-report/",
  "https://www.sec.gov/Archives/edgar/data/1337634/000162828026014844/stub-20251231.htm",
  "https://business.ticketmaster.com/ticketmaster-drives-a-new-era-of-ai-powered-event-discovery-with-app-in-chatgpt/",
  "https://stellagent.ai/insights/visa-intelligent-commerce-vic-explained",
  "https://agenticplug.ai/current-state-of-agentic-commerce",
  "https://ajuda.sympla.com.br/hc/pt-br/articles/360026413972-Meia-entrada-confira-tudo-o-que-voc%C3%AA-precisa-saber-para-produzir-seu-evento",
  "https://www.tikzet.com/blog/taxa-de-servico-ingressos-brasil/",
  "http://institutoitinerante.com.br/blog/vender-ingressos-online-sem-sympla-alternativas/",
  "https://www.cvent.com/en/press-release/cvent-unveils-more-70-product-innovations-cvent-connect-2026-backed-1-billion",
  "https://secure.businesswire.com/news/home/20260714846533/en/Cvent-Unveils-More-Than-70-Product-Innovations-at-Cvent-CONNECT-2026-Backed-by-%241-Billion-Technology-Investment",
  "https://www.businesstravelnewseurope.com/Meetings/Cvent-tech-roadmap-Candy-Land-of-AI-upgrades-2146504646",
  "https://www.cvent.com/en/press-release/cvent-event-diagramming-proves-its-value-planners-gain-confidence-and-venues-get-more",
  "https://cvent.com/en/company-overview",
  "https://finance.yahoo.com/news/blackstone-acquires-cvent-stake-vista-164940982.html",
  "https://www.wikiwand.com/en/articles/Cvent",
  [
    "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12865.htm",
    "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12933.htm",
    "https://www25.senado.leg.br/web/atividade/materias/-/materia/157233",
  ],
];

/** A source's linked parts: the whole line, or (source 29) each law on its own link. */
function sourceLinks(runs: Run[], urls: string | string[]) {
  if (typeof urls === "string") return [{ text: plainText(runs), url: urls }];
  const parts = plainText(runs).replace(/\.$/, "").split("; ");
  if (parts.length !== urls.length) throw new Error("founding-memo.md: a source's parts and links differ in number");
  return parts.map((text, i) => ({ text, url: urls[i] }));
}

/** A section id from its title: "The market" → "memo-the-market". */
const slug = (title: string) =>
  "memo-" +
  title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // accents off
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The doc's `## ` parts, in order, each with the blocks under it. */
function chapters(blocks: Block[]) {
  const out: { title: string; blocks: Block[] }[] = [];
  for (const block of blocks) {
    if (block.kind === "heading" && block.level === 2) out.push({ title: block.text, blocks: [] });
    else out.at(-1)?.blocks.push(block);
  }
  return out;
}

/** The blocks the page shows: notes and rules dropped, sign-offs kept. */
function forPage(blocks: Block[]): MemoBlock[] {
  return blocks.flatMap((block): MemoBlock[] => {
    if (block.kind === "rule") return [];
    if (block.kind === "note") return SIGNATURE.test(block.text) ? [{ kind: "signature", text: block.text }] : [];
    if (block.kind === "paragraph" && block.runs[0]?.bold && block.runs[0].text === "Our claim.") {
      return [{ kind: "claim", runs: block.runs.slice(1) }];
    }
    return [block];
  });
}

/** A paragraph that opens with a bold lead: "**The problem.** A 300-person party..." */
function leadAndBody(block: MemoBlock) {
  if (block.kind !== "paragraph" || !block.runs[0]?.bold) throw new Error("founding-memo.md: expected a paragraph with a bold lead");
  return { lead: block.runs[0].text, body: block.runs.slice(1) };
}

function readMemo(markdown: string) {
  const parts = chapters(parseBlocks(markdown));
  const part = (title: string) => {
    const found = parts.find((p) => p.title === title);
    if (!found) throw new Error(`founding-memo.md: no "## ${title}"`);
    return found;
  };

  // The cover: "- **Key:** value" lines, then the published note under its "###".
  const coverBlocks = part("Cover").blocks;
  const fields = new Map<string, string>();
  for (const block of coverBlocks) {
    if (block.kind !== "list") continue;
    for (const item of block.items) fields.set(item[0].text.replace(/:$/, ""), plainText(item.slice(1)).trim());
  }
  const field = (prefix: string) => {
    const key = [...fields.keys()].find((k) => k.startsWith(prefix));
    if (!key) throw new Error(`founding-memo.md: no cover field "${prefix}"`);
    return fields.get(key) as string;
  };
  const noteAt = coverBlocks.findIndex((b) => b.kind === "heading" && b.text.startsWith("Published note"));
  const publishedNote = forPage(coverBlocks.slice(noteAt + 1)).flatMap((b) => (b.kind === "paragraph" ? [b.runs] : []));

  // The summary's blocks, and its last, "In one line.", which the page sets apart.
  const summaryBlocks = forPage(part("The memo in two minutes").blocks).map(leadAndBody);
  const oneLine = summaryBlocks.pop();
  if (!oneLine) throw new Error("founding-memo.md: an empty summary");

  const sections: MemoSection[] = parts.flatMap((p) => {
    const numbered = /^(\d+)\.\s+(.*)$/.exec(p.title);
    return numbered ? [{ id: slug(numbered[2]), number: numbered[1], title: numbered[2], blocks: forPage(p.blocks) }] : [];
  });

  const sourceList = part("Sources").blocks.find((b) => b.kind === "list");
  const sourceItems = sourceList?.kind === "list" ? sourceList.items : [];
  if (sourceItems.length !== SOURCE_URLS.length) throw new Error("founding-memo.md: the sources and their links differ in number");
  const sources = sourceItems.map((runs, i) => ({ number: i + 1, links: sourceLinks(runs, SOURCE_URLS[i]) }));

  const [leadBlock, ...bash2035Blocks] = forPage(part("Bash in 2035").blocks);
  const bash2035 = { id: "memo-bash-in-2035", title: "Bash in 2035", lead: leadAndBody(leadBlock).body, blocks: bash2035Blocks };

  return {
    cover: {
      eyebrow: field("Eyebrow"),
      title: field("Title"),
      placeAndDate: field("Place and date"),
      tagline: field("Tagline"),
      readingTime: field("Reading time"),
      fiction: field("Fiction line"),
      buttons: field("Buttons").split(" · "),
    },
    publishedNote,
    summary: summaryBlocks,
    oneLine,
    sections,
    sources: { id: "memo-sources", list: sources },
    bash2035,
  };
}

export const MEMO = readMemo(memoMarkdown);
