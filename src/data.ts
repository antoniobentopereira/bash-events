// Placeholder data for the Demo: facts only, no rules. Stage 4 swaps in real content.
// The rules that act on this data live in src/event-state/.

/** The Platform's "today" when the Demo opens (the day the Tour starts). */
export const OPENING_DATE = "2035-03-07";

/** The one role the sign-in offers. */
export const ORGANISER_LABEL = "Ana / Organiser";

export const ACTIVE_EVENT = {
  name: "Sofia's festa de 15 anos",
  guests: 250,
  place: "Barra da Tijuca, Rio de Janeiro",
  budget: 130_000,
  /** Party day and local wall-clock times, so the visitor's time zone never shifts them. */
  date: "2035-04-21",
  startTime: "20:00",
  endTime: "03:00",
  draftBanner: "Drafted on Bash by Ana's agent, please review",
};

export const PAST_EVENTS = ["Ana's 40th birthday (2031)", "Pedro's baptism (2033)"];

export const GUARDIAN = {
  name: "Juliana Costa",
  tier: "Dedicated",
};

/** The Guardian's one tip in the Demo: swap the draft's sound system for the smaller one. */
export const GUARDIAN_TIP = {
  text: "The sound system is too big; reducing it won't hurt the experience and frees budget for decoration.",
  featureId: "sound",
  supplierId: "sound-small",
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

export type PaymentRule = "Before" | "At the start" | "After" | "Split";

export interface Supplier {
  id: string;
  name: string;
  /** In reais. 0 for features included with the venue. */
  price: number;
  requiresSinal: boolean;
  paymentRule: PaymentRule;
  /** Venues only. */
  capacity?: number;
  includes?: string[];
}

export interface FeatureData {
  id: string;
  name: string;
  /** Provided by the venue: no supplier to book, Ready from the start. */
  includedWithVenue: boolean;
  /** The supplier the Agent's draft picked. */
  draftSupplierId: string;
  options: Supplier[];
}

const VENUE_INCLUDES = ["Generator", "Cleaning", "Tables and chairs"];

/** Every Event feature of Ana's event, in display order. */
export const FEATURES: FeatureData[] = [
  {
    id: "venue",
    name: "Venue",
    includedWithVenue: false,
    draftSupplierId: "venue-a",
    options: [
      { id: "venue-a", name: "Venue A", price: 30_000, requiresSinal: true, paymentRule: "Split", capacity: 280, includes: VENUE_INCLUDES },
      { id: "venue-b", name: "Venue B", price: 36_000, requiresSinal: true, paymentRule: "Split", capacity: 320, includes: [...VENUE_INCLUDES, "Garden"] },
      { id: "venue-c", name: "Venue C", price: 26_000, requiresSinal: true, paymentRule: "Before", capacity: 250, includes: VENUE_INCLUDES },
    ],
  },
  single("buffet", "Buffet", 32_000, true, "Before"),
  single("bar", "Bar", 12_000, false, "After"),
  single("dj-1", "DJ 1", 4_000, true, "At the start"),
  single("dj-2", "DJ 2", 3_000, false, "At the start"),
  {
    id: "sound",
    name: "Sound",
    includedWithVenue: false,
    draftSupplierId: "sound-large",
    options: [
      { id: "sound-large", name: "Sound: Large", price: 10_000, requiresSinal: false, paymentRule: "Before" },
      { id: "sound-small", name: "Sound: Small", price: 6_000, requiresSinal: false, paymentRule: "Before" },
    ],
  },
  single("lighting", "Lighting", 6_000, false, "Before"),
  single("decoration", "Decoration", 12_000, true, "Split"),
  single("cake", "Cake and sweets", 6_000, true, "Before"),
  single("photographer", "Photographer", 5_000, true, "After"),
  single("security", "Security (3 people)", 3_000, false, "After"),
  single("ceremonialist", "Ceremonialist", 5_000, true, "Split"),
  included("generator", "Generator"),
  included("cleaning", "Cleaning"),
];

function single(id: string, name: string, price: number, requiresSinal: boolean, paymentRule: PaymentRule): FeatureData {
  return {
    id,
    name,
    includedWithVenue: false,
    draftSupplierId: `${id}-a`,
    options: [{ id: `${id}-a`, name: `${name} A`, price, requiresSinal, paymentRule }],
  };
}

function included(id: string, name: string): FeatureData {
  return {
    id,
    name,
    includedWithVenue: true,
    draftSupplierId: `${id}-venue`,
    options: [{ id: `${id}-venue`, name: "Included with venue", price: 0, requiresSinal: false, paymentRule: "Before" }],
  };
}
