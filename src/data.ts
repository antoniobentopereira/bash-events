// The Demo's data: facts only, no rules. The Marketplace's suppliers and venues are in marketplace.ts.
// The rules that act on this data live in src/event-state/.

/** The Platform's "today" when the Demo opens (the day the Tour starts). */
export const OPENING_DATE = "2035-03-07";

/** The day the suppliers confirm in the Tour (step 8). */
export const CONFIRMATION_DATE = "2035-03-14";

/** The one role the sign-in offers. */
export const ORGANISER_LABEL = "Ana / Organiser";

/** Ana's full name, as she signs contracts. */
export const ORGANISER_NAME = "Ana Ribeiro";

export const ACTIVE_EVENT = {
  name: "Sofia's festa de 15 anos",
  guests: 250,
  place: "Barra da Tijuca, Rio de Janeiro",
  /** Where suppliers must work and the venue must be, for the Marketplace's fit. */
  area: "West Zone" as Area,
  budget: 130_000,
  /** Party day and local wall-clock times, so the visitor's time zone never shifts them. */
  date: "2035-04-21",
  startTime: "20:00",
  endTime: "03:00",
  draftBanner: "Drafted on Bash by your Agent, please review",
};

/** Ana's finished events. The cover is a photo of that party: one of Antonio's AI images (critique F26). */
export const PAST_EVENTS = [
  { id: "ana-40", name: "Ana's 40th birthday", date: "2031-06-14", guests: 80, total: 46_800, cover: "past-ana-40" },
  { id: "pedro-baptism", name: "Pedro's baptism", date: "2033-09-03", guests: 60, total: 31_200, cover: "past-pedro-baptism" },
] as const;

/**
 * What Ana lets her Agent do on Bash for this event (ticket 32). Static: the Demo has no way to change it.
 * The spending limit is her budget; signing happens only once she approves, so the contracts read
 * "Signed by Ana Ribeiro via Ana's agent mandate".
 */
export const MANDATE = {
  /** The day Ana gave her Agent the brief and the Mandate, before it drafted the event. */
  grantedOn: "2035-03-03",
  spendingLimit: ACTIVE_EVENT.budget,
  may: [
    "Search venues and suppliers on Bash",
    "Draft the event and change the draft",
    "Ask suppliers if your date is free, without holding it",
    "Sign Standard contracts within the limit, once you approve them",
  ],
  alwaysNeedsYou: [
    "Choosing the venue",
    "Anything over the spending limit",
    "Any contract that is not a Standard contract",
    "Paying from the Wallet",
    "Cancelling a contract",
    "Withdrawing money",
  ],
};

/** Ana's event is over about R$50k on the Personal Bash plan, so her Guardian is a named person. */
export const GUARDIAN = {
  name: "Juliana Costa",
  /** When she takes calls; Bash's ops centre covers the night. */
  callHours: "9:00 to 18:00",
};

/** "JC" for Juliana Costa: her avatar in the sidebar and on the Guardian card. */
export const GUARDIAN_INITIALS = GUARDIAN.name
  .split(" ")
  .map((word) => word[0])
  .join("");

/** The Guardian's one tip in the Demo: keep the sound supplier, switch to its smaller Package. */
export const GUARDIAN_TIP = {
  text: "The sound system is too big; reducing it won't hurt the experience and frees budget for decoration.",
  featureId: "sound",
  packageId: "sound-onda-small",
};

/**
 * Supplier commission: Bash's share of a supplier's price, already inside the price Ana sees.
 * The repeat-client rate applies only to a supplier's own returning clients, never to Ana.
 */
export const COMMISSION_RATES = {
  standard: 0.12,
  verifiedOrHighVolume: 0.1,
  repeatClient: 0.05,
};

/** Share of the price a sinal costs, where a supplier requires one. */
export const SINAL_RATE = 0.3;

/** "Before" and the first half of "Split" fall due this many days before the party (T−7). */
export const DAYS_BEFORE_PARTY = 7;

/** Share of the price in the first half of a "Split" Payment rule. */
export const SPLIT_FIRST_SHARE = 0.5;

/** What cancelling costs, as each Standard contract states it. Placeholder wording. */
export const CANCELLATION_RULES = {
  withSinal: "Up to 30 days before the party: the sinal is kept, nothing else is owed. Later: 50% of the price is owed.",
  withoutSinal: "Up to 30 days before the party: free. Later: 50% of the price is owed.",
  includedWithVenue: "Covered by the venue's contract.",
};

/** Placeholder clauses every Standard contract shares beside cancellation (the contract drawer shows them). */
export const CONTRACT_CLAUSES = {
  changes:
    "Changes to the Package, guest count or times are agreed through Bash up to 14 days before the party. A change in price needs both signatures.",
  forceMajeure:
    "If the party cannot happen for reasons outside either party's control, such as a civil defence alert or a public authority's order, the Wallet gets back what was paid, less costs the supplier can show.",
};

/** The party night's run sheet. Each line names the feature whose chosen supplier it shows. Placeholder wording. */
export const RUN_SHEET: { time: string; text: string; featureId: string }[] = [
  { time: "18:00", text: "Suppliers set up; sound check", featureId: "sound" },
  { time: "20:00", text: "Doors open, QR check-in starts", featureId: "venue" },
  { time: "21:00", text: "Sofia's entrance and the valsa", featureId: "ceremonialist" },
  { time: "22:00", text: "Dinner is served", featureId: "buffet" },
  { time: "23:00", text: "Dance floor opens", featureId: "dj-1" },
  { time: "00:00", text: "Cake and parabéns", featureId: "cake" },
  { time: "01:00", text: "Second set", featureId: "dj-2" },
  { time: "03:00", text: "Party ends", featureId: "cleaning" },
];

/**
 * What the party night shows once it arrives. Static, not event state: the demo has no clock, so the
 * night is always seen at `now`, after the ice alert is solved.
 */
export const PARTY_NIGHT = {
  checkedIn: 231,
  /** Where the run sheet's "now" marker sits on the party night. */
  now: "23:20",
  /** The ice alert as a timeline; the screen puts the chosen Bar supplier in place of {bar}. */
  alert: [
    { time: "22:40", step: "Reported", text: "{bar} reports the ice will run out before midnight." },
    { time: "22:42", step: "Ops centre acts", text: `Bash's Ops centre orders a backup ice delivery and keeps ${GUARDIAN.name} posted.` },
    { time: "23:05", step: "Solved", text: "The delivery arrives; {bar} never runs dry." },
    { time: "23:06", step: "You're told", text: `${GUARDIAN.name} lets you know it happened and that it is solved: nothing for you to do.` },
  ] as { time: string; step: AlertStep; text: string }[],
};

export type AlertStep = "Reported" | "Ops centre acts" | "Solved" | "You're told";

/** Ana's ratings after the party, by feature id (out of 5). Static placeholder text. */
export const RATINGS: { featureId: string; stars: number; comment: string }[] = [
  { featureId: "venue", stars: 5, comment: "Beautiful, and the team was ready early." },
  { featureId: "buffet", stars: 5, comment: "Everyone asked for the caterer's name." },
  { featureId: "sound", stars: 5, comment: "Loud enough, and nobody missed the bigger system." },
  { featureId: "dj-1", stars: 4, comment: "Kept the dance floor full." },
  { featureId: "bar", stars: 4, comment: "Ice ran low, but the Ops centre fixed it fast." },
];

/** The sound rating's comment when Ana kept the bigger system the Guardian's tip would have swapped. */
export const SOUND_KEPT_COMMENT = "Clear sound all night, from the waltz to the last song.";

export type PaymentRule = "Before" | "At the start" | "After" | "Split";

/** The parts of Rio (and the mountains above it) a supplier serves; a venue sits in one. */
export type Area = "West Zone" | "South Zone" | "Centre" | "North Zone" | "Serra";

export type CategoryId =
  | "venue"
  | "buffet"
  | "bar"
  | "dj"
  | "live-band"
  | "sound"
  | "lighting"
  | "decoration"
  | "cake"
  | "photo-video"
  | "photo-booth"
  | "security"
  | "ceremonialist"
  | "generator"
  | "cleaning"
  | "valet"
  | "hostesses"
  | "furniture"
  | "tents"
  | "transport";

/** A Marketplace category: its tile's name, and what a feature added from it is called. */
export interface Category {
  id: CategoryId;
  name: string;
  featureName: string;
}

/** One offer a supplier sells: what it includes and its price. Price, sinal and Payment rule are the Package's. */
export interface Package {
  /** Unique across the Marketplace, so a Package id also names its supplier. */
  id: string;
  name: string;
  /** In reais. 0 for features included with the venue. */
  price: number;
  requiresSinal: boolean;
  paymentRule: PaymentRule;
  includes: string[];
  /** Out of 5, from organisers who booked this Package. */
  rating: number;
  /** The most guests it serves; absent where size does not matter (a van shuttle). */
  maxGuests?: number;
}

export type VenueType =
  | "Party hall"
  | "Beachfront house"
  | "Beach club"
  | "Rooftop"
  | "Floating deck"
  | "Event centre"
  | "Meeting room"
  | "Hotel function room"
  | "Loft"
  | "Mansion"
  | "Ranch"
  | "Garden venue"
  | "Museum";

/** What a venue is, beyond its Rental package. */
export interface VenueFacts {
  type: VenueType;
  neighbourhood: string;
  capacity: number;
  style: string;
  /** Has a Venue twin: the 3D Studio can show the event in it (the 5 venues that fit Ana's event). */
  hasVenueTwin: boolean;
}

export interface Supplier {
  id: string;
  name: string;
  category: CategoryId;
  /** Bash's Supplier commission on this supplier's price: one of COMMISSION_RATES, or 0 for Included with venue. */
  commissionRate: number;
  /** Where it works; a venue's one area is where it is. */
  areas: Area[];
  /** Days it is already booked (YYYY-MM-DD). */
  bookedDates: string[];
  packages: Package[];
  /** Venues only. */
  venue?: VenueFacts;
}

/** A supplier and one of its Packages: an Event feature's choice. */
export interface SupplierAndPackage {
  supplierId: string;
  packageId: string;
}

/** Bash's Choice: the supplier and Package Bash's AI recommends, with a match score and a one-line reason. */
export type BashsChoice = SupplierAndPackage & { match: number; reason: string };

/** One Event feature of the Agent's draft: its category and the Package the Agent picked. */
export interface DraftFeature {
  id: string;
  name: string;
  category: CategoryId;
  /** Provided by the venue: no supplier to book, Ready from the start. */
  includedWithVenue: boolean;
  /** The Package the Agent's draft picked (a Package id names its supplier). */
  packageId: string;
}

/**
 * Ana's event as her Agent drafted it: exactly 14 Event features, in display order. Every pick is
 * Bash's Choice except Sound, where the Agent played safe on size: the same supplier's bigger Package.
 */
export const DRAFT_FEATURES: DraftFeature[] = [
  bookable("venue", "Venue", "venue", "venue-amendoeira-rental"),
  bookable("buffet", "Buffet", "buffet", "buffet-quintal-complete"),
  bookable("bar", "Bar", "bar", "bar-gelo-complete"),
  bookable("dj-1", "DJ 1", "dj", "dj-lia-headline"),
  bookable("dj-2", "DJ 2", "dj", "dj-caio-set"),
  bookable("sound", "Sound", "sound", "sound-onda-large"),
  bookable("lighting", "Lighting", "lighting", "lighting-luz-dancefloor"),
  bookable("decoration", "Decoration", "decoration", "decoration-flor-complete"),
  bookable("cake", "Cake and sweets", "cake", "cake-brigadeiro-complete"),
  bookable("photographer", "Photographer", "photo-video", "photo-clique-photo"),
  bookable("security", "Security (3 people)", "security", "security-leal-three"),
  bookable("ceremonialist", "Ceremonialist", "ceremonialist", "ceremonialist-laco-complete"),
  included("generator", "Generator", "generator"),
  included("cleaning", "Cleaning", "cleaning"),
];

function bookable(id: string, name: string, category: CategoryId, packageId: string): DraftFeature {
  return { id, name, category, includedWithVenue: false, packageId };
}

function included(id: string, name: string, category: CategoryId): DraftFeature {
  return { id, name, category, includedWithVenue: true, packageId: `${category}-venue-included` };
}
