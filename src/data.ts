// Placeholder data for the Demo: facts only, no rules. Stage 4 swaps in real content.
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
  budget: 130_000,
  /** Party day and local wall-clock times, so the visitor's time zone never shifts them. */
  date: "2035-04-21",
  startTime: "20:00",
  endTime: "03:00",
  draftBanner: "Drafted on Bash by Ana's agent, please review",
  draftReviewedBanner: "Drafted by Ana's agent, reviewed by Ana",
};

export const PAST_EVENTS = ["Ana's 40th birthday (2031)", "Pedro's baptism (2033)"];

/** Ana's event is over about R$50k on the Personal Bash plan, so her Guardian is a named person. */
export const GUARDIAN = {
  name: "Juliana Costa",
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
  packageId: "sound-a-small",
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

/** What the party night shows once it arrives. Static placeholder text, not event state. */
export const PARTY_NIGHT = {
  checkedIn: 231,
  alert: {
    time: "22:40",
    text: "The bar reports it will run out of ice before midnight.",
    handledBy: "the Ops centre called the Bar supplier's backup and kept Juliana posted; a delivery arrived at 23:05. Ana was told once it was solved.",
  },
};

/** Ana's ratings after the party, by feature id (out of 5). Static placeholder text. */
export const RATINGS: { featureId: string; stars: number; comment: string }[] = [
  { featureId: "venue", stars: 5, comment: "Beautiful, and the team was ready early." },
  { featureId: "buffet", stars: 5, comment: "Everyone asked for the caterer's name." },
  { featureId: "sound", stars: 5, comment: "Loud enough, and nobody missed the bigger system." },
  { featureId: "dj-1", stars: 4, comment: "Kept the dance floor full." },
  { featureId: "bar", stars: 4, comment: "Ice ran low, but the Ops centre fixed it fast." },
];

export type PaymentRule = "Before" | "At the start" | "After" | "Split";

/** One offer a supplier sells: what it includes and its price. Price, sinal and Payment rule are the Package's. */
export interface Package {
  /** Unique across the catalogue, so a Package id also names its supplier. */
  id: string;
  name: string;
  /** In reais. 0 for features included with the venue. */
  price: number;
  requiresSinal: boolean;
  paymentRule: PaymentRule;
  includes?: string[];
}

export interface Supplier {
  id: string;
  name: string;
  /** Venues only. */
  capacity?: number;
  /** Bash's Supplier commission on this supplier's price: one of COMMISSION_RATES, or 0 for Included with venue. */
  commissionRate: number;
  packages: Package[];
}

/** A supplier and one of its Packages: an Event feature's choice. */
export interface SupplierAndPackage {
  supplierId: string;
  packageId: string;
}

/** Bash's Choice: the supplier and Package Bash's AI recommends, with a match score and a one-line reason. */
export type BashsChoice = SupplierAndPackage & { match: number; reason: string };

export interface FeatureData {
  id: string;
  name: string;
  /** Provided by the venue: no supplier to book, Ready from the start. */
  includedWithVenue: boolean;
  /** The supplier and Package the Agent's draft picked. */
  draft: SupplierAndPackage;
  suppliers: Supplier[];
  /** Only where there is more than one Package to choose from (every category from release 4b). */
  bashsChoice?: BashsChoice;
}

const VENUE_INCLUDES = ["Generator", "Cleaning", "Tables and chairs"];

/** Every Event feature of Ana's event, in display order. */
export const FEATURES: FeatureData[] = [
  {
    id: "venue",
    name: "Venue",
    includedWithVenue: false,
    draft: { supplierId: "venue-a", packageId: "venue-a-rental" },
    suppliers: [
      venue("venue-a", "Venue A", 280, 30_000, "Split", VENUE_INCLUDES, COMMISSION_RATES.verifiedOrHighVolume),
      venue("venue-b", "Venue B", 320, 36_000, "Split", [...VENUE_INCLUDES, "Garden"]),
      venue("venue-c", "Venue C", 250, 26_000, "Before", VENUE_INCLUDES),
    ],
    bashsChoice: {
      supplierId: "venue-a",
      packageId: "venue-a-rental",
      match: 94,
      reason: "Room for 250 guests with 30 to spare, and the Split rule spreads the cost until after the party.",
    },
  },
  single("buffet", "Buffet", 32_000, true, "Before", COMMISSION_RATES.verifiedOrHighVolume),
  single("bar", "Bar", 12_000, false, "After"),
  single("dj-1", "DJ 1", 4_000, true, "At the start"),
  single("dj-2", "DJ 2", 3_000, false, "At the start"),
  {
    id: "sound",
    name: "Sound",
    includedWithVenue: false,
    // The Agent played safe on size: the same supplier's bigger Package.
    draft: { supplierId: "sound-a", packageId: "sound-a-large" },
    suppliers: [
      {
        id: "sound-a",
        name: "Sound A",
        commissionRate: COMMISSION_RATES.standard,
        packages: [
          { id: "sound-a-large", name: "Large system", price: 10_000, requiresSinal: false, paymentRule: "Before" },
          { id: "sound-a-small", name: "Small system", price: 6_000, requiresSinal: false, paymentRule: "Before" },
        ],
      },
    ],
    bashsChoice: {
      supplierId: "sound-a",
      packageId: "sound-a-small",
      match: 97,
      reason: "Plenty for 250 guests in this venue, and R$ 4.000 less than the large system.",
    },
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

/** A venue: one Rental package. */
function venue(
  id: string,
  name: string,
  capacity: number,
  price: number,
  paymentRule: PaymentRule,
  includes: string[],
  commissionRate = COMMISSION_RATES.standard,
): Supplier {
  return { id, name, capacity, commissionRate, packages: [{ id: `${id}-rental`, name: "Rental", price, requiresSinal: true, paymentRule, includes }] };
}

/** A feature with one supplier selling one Standard package. */
function single(
  id: string,
  name: string,
  price: number,
  requiresSinal: boolean,
  paymentRule: PaymentRule,
  commissionRate = COMMISSION_RATES.standard,
): FeatureData {
  const supplierId = `${id}-a`;
  const packageId = `${supplierId}-standard`;
  return {
    id,
    name,
    includedWithVenue: false,
    draft: { supplierId, packageId },
    suppliers: [{ id: supplierId, name: `${name} A`, commissionRate, packages: [{ id: packageId, name: "Standard", price, requiresSinal, paymentRule }] }],
  };
}

function included(id: string, name: string): FeatureData {
  const supplierId = `${id}-venue`;
  const packageId = `${supplierId}-included`;
  return {
    id,
    name,
    includedWithVenue: true,
    draft: { supplierId, packageId },
    suppliers: [
      {
        id: supplierId,
        name: "Included with venue",
        // Part of the venue's price: no commission of its own.
        commissionRate: 0,
        packages: [{ id: packageId, name: "Included", price: 0, requiresSinal: false, paymentRule: "Before" }],
      },
    ],
  };
}
