// The Marketplace: fictional Rio suppliers and venues, modelled on the research in
// docs/research/suppliers.md. Facts only, no rules: what fits an event and Bash's Choice are
// event state reads (src/event-state/). No name here is a real business.

import { ACTIVE_EVENT, COMMISSION_RATES, type Area, type Category, type CategoryId, type Package, type PaymentRule, type Supplier, type VenueFacts } from "./data";

export const CATEGORIES: Category[] = [
  { id: "venue", name: "Venues", featureName: "Venue" },
  { id: "buffet", name: "Buffet", featureName: "Buffet" },
  { id: "bar", name: "Open bar", featureName: "Bar" },
  { id: "dj", name: "DJs", featureName: "DJ" },
  { id: "live-band", name: "Live bands", featureName: "Live band" },
  { id: "sound", name: "Sound", featureName: "Sound" },
  { id: "lighting", name: "Lighting", featureName: "Lighting" },
  { id: "decoration", name: "Decoration and scenography", featureName: "Decoration" },
  { id: "cake", name: "Cake and sweets", featureName: "Cake and sweets" },
  { id: "photo-video", name: "Photo and video", featureName: "Photo and video" },
  { id: "photo-booth", name: "Photo booths", featureName: "Photo booth" },
  { id: "security", name: "Security and fire brigade", featureName: "Security" },
  { id: "ceremonialist", name: "Ceremonialists", featureName: "Ceremonialist" },
  { id: "generator", name: "Generators", featureName: "Generator" },
  { id: "cleaning", name: "Cleaning", featureName: "Cleaning" },
  { id: "valet", name: "Valet", featureName: "Valet" },
  { id: "hostesses", name: "Hostesses", featureName: "Hostesses" },
  { id: "furniture", name: "Furniture and lounges", featureName: "Furniture" },
  { id: "tents", name: "Tents", featureName: "Tent" },
  { id: "transport", name: "Transport", featureName: "Transport" },
];

/** The four zones of the city: most suppliers work in all of them. */
const RIO: Area[] = ["West Zone", "South Zone", "Centre", "North Zone"];
/** Ana's party day, for the suppliers and venues already booked on it. */
const PARTY_DAY = ACTIVE_EVENT.date;

/** [slug, name, price, sinal required, Payment rule, rating, most guests (null: any), what it includes] */
type PackageSpec = [string, string, number, boolean, PaymentRule, number, number | null, string[]];

interface SupplierOptions {
  areas?: Area[];
  /** Already booked on Ana's party day. */
  booked?: boolean;
  commissionRate?: number;
}

function supplier(category: CategoryId, id: string, name: string, options: SupplierOptions, packages: PackageSpec[]): Supplier {
  return {
    id,
    name,
    category,
    commissionRate: options.commissionRate ?? COMMISSION_RATES.standard,
    areas: options.areas ?? RIO,
    bookedDates: options.booked ? [PARTY_DAY] : [],
    packages: packages.map(([slug, packageName, price, requiresSinal, paymentRule, rating, maxGuests, includes]) => ({
      id: `${id}-${slug}`,
      name: packageName,
      price,
      requiresSinal,
      paymentRule,
      rating,
      ...(maxGuests === null ? {} : { maxGuests }),
      includes,
    })),
  };
}

interface VenueSpec extends Omit<VenueFacts, "hasVenueTwin"> {
  area: Area;
  price: number;
  paymentRule: PaymentRule;
  rating: number;
  includes: string[];
  hasVenueTwin?: boolean;
  booked?: boolean;
  commissionRate?: number;
}

/** A venue sells one Rental package, for up to its capacity, with a sinal. */
function venue(id: string, name: string, spec: VenueSpec): Supplier {
  const { area, price, paymentRule, rating, includes, booked, commissionRate, hasVenueTwin = false, ...facts } = spec;
  const rental: Package = { id: `${id}-rental`, name: "Rental", price, requiresSinal: true, paymentRule, rating, maxGuests: facts.capacity, includes };
  return {
    id,
    name,
    category: "venue",
    commissionRate: commissionRate ?? COMMISSION_RATES.standard,
    areas: [area],
    bookedDates: booked ? [PARTY_DAY] : [],
    packages: [rental],
    venue: { ...facts, hasVenueTwin },
  };
}

const VERIFIED = COMMISSION_RATES.verifiedOrHighVolume;

export const VENUES: Supplier[] = [
  venue("venue-amendoeira", "Casa Amendoeira", {
    type: "Party hall", neighbourhood: "Barra da Tijuca", area: "West Zone", capacity: 280,
    style: "A garden hall under a glass roof, with a dance floor opening onto the lawn",
    price: 30_000, paymentRule: "Split", rating: 4.9, commissionRate: VERIFIED,
    hasVenueTwin: true,
    includes: ["Generator", "Cleaning", "Tables and chairs", "Air-conditioning", "Until 04:00"],
  }),
  venue("venue-terraco-lagoa", "Terraço da Lagoa", {
    type: "Beachfront house", neighbourhood: "Barra da Tijuca", area: "West Zone", capacity: 300,
    style: "A beachfront house with a deck and pool, ending at 02:00",
    price: 42_000, paymentRule: "Split", rating: 4.8,
    hasVenueTwin: true,
    includes: ["Generator", "Cleaning", "Tables and chairs", "Pool deck"],
  }),
  venue("venue-galpao-recreio", "Galpão Recreio", {
    type: "Loft", neighbourhood: "Recreio dos Bandeirantes", area: "West Zone", capacity: 350,
    style: "A converted warehouse with exposed brick and a mezzanine",
    price: 26_000, paymentRule: "Before", rating: 4.6,
    hasVenueTwin: true,
    includes: ["Generator", "Cleaning", "Tables and chairs", "Loading bay"],
  }),
  venue("venue-sitio-bromelias", "Sítio das Bromélias", {
    type: "Ranch", neighbourhood: "Vargem Grande", area: "West Zone", capacity: 500,
    style: "A hillside ranch with lawns, pools and a covered hall in the trees",
    price: 22_000, paymentRule: "Before", rating: 4.7,
    hasVenueTwin: true,
    includes: ["Generator", "Cleaning", "Covered hall", "No end time"],
  }),
  venue("venue-centro-atlantico", "Centro de Eventos Atlântico", {
    type: "Event centre", neighbourhood: "Barra da Tijuca", area: "West Zone", capacity: 300,
    style: "Four air-conditioned halls on one business-centre floor, open to outside suppliers",
    price: 9_000, paymentRule: "Split", rating: 4.4,
    hasVenueTwin: true,
    includes: ["Cleaning", "Tables and chairs", "Air-conditioning", "Until 06:00"],
  }),
  venue("venue-clube-pontal", "Clube do Pontal", {
    type: "Beach club", neighbourhood: "Barra da Tijuca", area: "West Zone", capacity: 300, booked: true,
    style: "A club hall by the beach with its own buffet kitchen",
    price: 38_000, paymentRule: "Split", rating: 4.8,
    includes: ["Generator", "Cleaning", "Tables and chairs", "House buffet kitchen"],
  }),
  venue("venue-sala-marapendi", "Sala Marapendi", {
    type: "Meeting room", neighbourhood: "Barra da Tijuca", area: "West Zone", capacity: 120,
    style: "A small corporate room with a lagoon view, for dinners and launches",
    price: 4_500, paymentRule: "Before", rating: 4.5,
    includes: ["Cleaning", "Tables and chairs", "Projector"],
  }),
  venue("venue-mirante-leblon", "Mirante Leblon", {
    type: "Rooftop", neighbourhood: "Leblon", area: "South Zone", capacity: 600,
    style: "A rooftop above the beach with an acoustic tent, two bars and a stage",
    price: 55_000, paymentRule: "Split", rating: 4.9,
    includes: ["Generator", "Cleaning", "Security", "Two bars", "Stage"],
  }),
  venue("venue-areia-leblon", "Clube Areia", {
    type: "Beach club", neighbourhood: "Leblon", area: "South Zone", capacity: 300,
    style: "A beach club with a pool and beach access, closing at 23:59",
    price: 48_000, paymentRule: "Split", rating: 4.8,
    includes: ["Generator", "Cleaning", "Security", "Kitchen"],
  }),
  venue("venue-salao-copacabana", "Salão Copacabana", {
    type: "Hotel function room", neighbourhood: "Copacabana", area: "South Zone", capacity: 410,
    style: "A hotel ballroom on the seafront, sold as a per-guest package with the hotel's own food and drink",
    price: 60_000, paymentRule: "Before", rating: 4.7,
    includes: ["Hotel food and drink for 250", "Cleaning", "Tables and chairs", "Valet"],
  }),
  venue("venue-flutuante-enseada", "Flutuante Enseada", {
    type: "Floating deck", neighbourhood: "Botafogo", area: "South Zone", capacity: 150,
    style: "A floating deck with a canopy on Botafogo Bay, facing Sugarloaf Mountain",
    price: 18_000, paymentRule: "Before", rating: 4.6,
    includes: ["Cleaning", "Lounge furniture", "Bar counter"],
  }),
  venue("venue-casarao-mangueiras", "Casarão das Mangueiras", {
    type: "Mansion", neighbourhood: "Santa Teresa", area: "Centre", capacity: 500,
    style: "A colonial house among mango trees with a view of the bay, no hour limit",
    price: 25_000, paymentRule: "Before", rating: 4.9,
    includes: ["Cleaning", "Dimmable lighting", "Property guards", "Coordinator"],
  }),
  venue("venue-jardins-palacete", "Jardins do Palacete", {
    type: "Museum", neighbourhood: "Catete", area: "Centre", capacity: 300,
    style: "The gardens of a historic palace museum: no alterations, sound kept low",
    price: 6_000, paymentRule: "Before", rating: 4.7,
    includes: ["Gardens", "Museum staff on site"],
  }),
  venue("venue-recanto-serra", "Recanto da Serra", {
    type: "Garden venue", neighbourhood: "Itaipava", area: "Serra", capacity: 250,
    style: "A garden in the mountains with a pool and a buffet kitchen, until 06:00",
    price: 6_000, paymentRule: "Before", rating: 4.8,
    includes: ["Cleaning", "Kitchen", "Pool"],
  }),
];

export const SUPPLIERS: Supplier[] = [
  // Buffet: per guest for 250, 4 to 6 hours.
  supplier("buffet", "buffet-quintal", "Sabor de Quintal", { commissionRate: VERIFIED }, [
    ["essential", "Essential", 27_500, true, "Before", 4.7, 400, ["Savoury snacks and finger food", "One hot dish", "4 hours", "1 waiter per 25 guests"]],
    ["complete", "Complete", 32_000, true, "Before", 4.9, 400, ["Cocktail and a walking dinner", "Sweets table support", "5 hours", "1 waiter per 20 guests"]],
    ["premium", "Premium", 55_000, true, "Before", 4.8, 400, ["Plated dinner", "Chef stations", "Late-night station", "6 hours"]],
  ]),
  supplier("buffet", "buffet-mesa-farta", "Mesa Farta Eventos", {}, [
    ["essential", "Essential", 25_000, true, "Before", 4.6, 350, ["Finger food", "One hot dish", "4 hours"]],
    ["complete", "Complete", 42_500, true, "Split", 4.7, 350, ["Cocktail", "Seated mini-tasting", "5 hours"]],
    ["premium", "Premium", 60_000, true, "Split", 4.8, 350, ["Plated dinner", "Chef stations", "6 hours"]],
  ]),
  supplier("buffet", "buffet-chef-em-casa", "Chef em Casa Gastronomia", { areas: ["South Zone", "Centre"] }, [
    ["complete", "Complete", 45_000, true, "Before", 4.9, 300, ["Chef's tasting menu", "5 hours"]],
    ["premium", "Premium", 65_000, true, "Before", 5.0, 300, ["Plated dinner", "Sommelier", "6 hours"]],
  ]),
  supplier("buffet", "buffet-maresia", "Buffet Maresia", { booked: true }, [
    ["essential", "Essential", 24_000, true, "Before", 4.8, 400, ["Finger food", "One hot dish", "4 hours"]],
    ["complete", "Complete", 38_000, true, "Before", 4.9, 400, ["Walking dinner", "Seafood station", "5 hours"]],
  ]),
  supplier("buffet", "buffet-tempero", "Tempero Carioca", {}, [
    ["essential", "Essential", 22_500, true, "Before", 4.5, 300, ["Savoury snacks", "Feijoada station", "4 hours"]],
    ["complete", "Complete", 36_000, true, "Before", 4.6, 300, ["Cocktail", "Two hot dishes", "5 hours"]],
  ]),

  // Open bar: per guest for 5 hours.
  supplier("bar", "bar-gelo", "Gelo e Limão Bar", {}, [
    ["essential", "Essential", 9_000, false, "After", 4.6, 400, ["Caipirinhas and caipivodkas", "Soft drinks and water", "5 hours", "1 bartender per 50 guests"]],
    ["complete", "Complete", 12_000, false, "After", 4.9, 400, ["Everything in Essential", "4 classic cocktails", "Non-alcoholic menu"]],
    ["premium", "Premium", 20_000, false, "After", 4.8, 400, ["Premium spirits", "A signature drink", "Styled bar counter", "Overtime pre-booked"]],
  ]),
  supplier("bar", "bar-balcao-alto", "Balcão Alto Drinks", {}, [
    ["essential", "Essential", 10_000, true, "At the start", 4.7, 300, ["Caipirinhas", "Soft drinks", "5 hours"]],
    ["complete", "Complete", 15_000, true, "At the start", 4.8, 300, ["Classic cocktails", "Mocktails"]],
    ["premium", "Premium", 28_000, true, "At the start", 4.8, 300, ["Premium spirits", "Signature drink"]],
  ]),
  supplier("bar", "bar-copo-cheio", "Copo Cheio Open Bar", {}, [
    ["essential", "Essential", 8_500, false, "After", 4.4, 500, ["Caipirinhas", "Beer", "Soft drinks"]],
    ["complete", "Complete", 13_500, false, "After", 4.5, 500, ["Classic cocktails", "Beer", "Soft drinks"]],
  ]),
  supplier("bar", "bar-mirante", "Mirante Mixologia", { areas: ["South Zone"] }, [
    ["complete", "Complete", 18_000, true, "Before", 4.9, 300, ["Mixologist", "Classic cocktails"]],
    ["premium", "Premium", 35_000, true, "Before", 5.0, 300, ["Mixologist team", "Signature menu", "Styled bar"]],
  ]),
  supplier("bar", "bar-drinks-areia", "Drinks na Areia", { booked: true }, [
    ["essential", "Essential", 9_500, false, "After", 4.8, 400, ["Caipirinhas", "Soft drinks"]],
    ["complete", "Complete", 14_000, false, "After", 4.9, 400, ["Classic cocktails", "Fruit bar"]],
  ]),

  // DJs: per event; the venue or the Sound supplier provides the PA.
  supplier("dj", "dj-lia", "DJ Leo Marés", {}, [
    ["set", "Set", 3_500, true, "At the start", 4.7, null, ["4 hours", "Venue's sound"]],
    ["headline", "Headline set", 4_000, true, "At the start", 4.9, null, ["5 hours", "His own controller", "MC on the mic for the valsa"]],
    ["show", "Show", 8_000, true, "At the start", 4.8, null, ["6 hours", "VJ and LED screen", "Smoke and laser"]],
  ]),
  supplier("dj", "dj-caio", "DJ Caio Neon", {}, [
    ["set", "Set", 3_000, false, "At the start", 4.8, null, ["4 hours", "Venue's sound"]],
    ["set-lights", "Set with lights", 5_500, true, "At the start", 4.7, null, ["5 hours", "Dance-floor lighting"]],
  ]),
  supplier("dj", "dj-bruna", "DJ Bruno Vinil", {}, [
    ["set", "Set", 2_000, false, "At the start", 4.5, null, ["4 hours", "Venue's sound"]],
    ["complete", "Complete", 4_500, true, "At the start", 4.6, null, ["5 hours", "Own sound and lights"]],
  ]),
  supplier("dj", "dj-baile-solto", "Coletivo Baile Solto", { booked: true }, [
    ["set", "Set", 3_500, true, "At the start", 4.9, null, ["Two DJs back to back", "5 hours"]],
    ["show", "Show", 7_000, true, "At the start", 4.9, null, ["Two DJs", "Percussionist", "6 hours"]],
  ]),
  supplier("dj", "dj-tavinho", "DJ Tavinho", { areas: ["Serra"] }, [
    ["set", "Set", 1_500, false, "At the start", 4.8, null, ["4 hours", "Venue's sound"]],
    ["complete", "Complete", 3_000, true, "At the start", 4.7, null, ["5 hours", "Own sound"]],
  ]),

  // Live bands: per show, plus setup.
  supplier("live-band", "band-pe-na-areia", "Trio Pé na Areia", {}, [
    ["one-set", "One set", 5_000, true, "At the start", 4.7, 300, ["Trio", "One 2-hour set", "Venue's sound"]],
    ["two-sets", "Two sets", 7_500, true, "At the start", 4.8, 300, ["Trio", "Two sets", "Venue's sound"]],
  ]),
  supplier("live-band", "band-mare-cheia", "Banda Maré Cheia", {}, [
    ["five-piece", "Five-piece", 9_000, true, "Split", 4.8, 600, ["5 musicians", "Own sound and lights", "Two sets with a DJ between"]],
    ["big-band", "Big band", 12_000, true, "Split", 4.9, 600, ["7 musicians with brass", "Stage and LED screen", "DJ between sets"]],
  ]),
  supplier("live-band", "band-batuque", "Batuque da Vila", {}, [
    ["entrance", "Samba entrance", 3_500, false, "At the start", 4.6, null, ["8 percussionists", "20-minute entrance"]],
    ["entrance-set", "Entrance and set", 7_000, true, "At the start", 4.7, null, ["Samba entrance", "1-hour samba circle"]],
  ]),
  supplier("live-band", "band-lapa-nova", "Big Band Lapa Nova", { areas: ["Centre", "South Zone"] }, [
    ["show", "Show", 16_000, true, "Split", 4.9, 800, ["12 musicians", "Stage", "Two sets"]],
    ["show-dj", "Show and DJ", 20_000, true, "Split", 5.0, 800, ["12 musicians", "Stage", "Resident DJ"]],
  ]),

  // Sound: rider-based packages sized by audience.
  supplier("sound", "sound-onda", "Onda Sonora Áudio", {}, [
    ["speech", "Speech system", 3_000, false, "Before", 4.6, 120, ["Two speakers", "Two microphones", "Background music"]],
    ["small", "Small system", 6_000, false, "Before", 4.9, 300, ["DJ-grade PA for up to 300", "Two subwoofers", "Technician"]],
    ["large", "Large system", 10_000, false, "Before", 4.8, 600, ["Line array for up to 600", "Four subwoofers", "Monitor mix", "Operator"]],
  ]),
  supplier("sound", "sound-decibel", "Decibel Locações", {}, [
    ["essential", "Essential", 3_500, false, "Before", 4.5, 150, ["Two speakers", "Microphones"]],
    ["complete", "Complete", 7_500, false, "Before", 4.7, 400, ["DJ-grade PA", "Subwoofers", "Technician"]],
    ["premium", "Premium", 12_000, true, "Before", 4.8, 800, ["Full band PA", "Monitor mix", "Operator"]],
  ]),
  supplier("sound", "sound-som-na-caixa", "Som na Caixa", { booked: true }, [
    ["complete", "Complete", 6_500, false, "Before", 4.9, 400, ["DJ-grade PA", "Subwoofers"]],
    ["premium", "Premium", 11_500, false, "Before", 4.8, 800, ["Line array", "Operator"]],
  ]),
  supplier("sound", "sound-ressoar", "Ressoar Sonorização", {}, [
    ["complete", "Complete", 8_000, false, "Before", 4.6, 400, ["DJ-grade PA", "Subwoofers", "Technician"]],
    ["premium", "Premium", 11_000, false, "Before", 4.7, 800, ["Band PA", "Monitor mix", "Operator"]],
  ]),

  // Lighting.
  supplier("lighting", "lighting-luz", "Luz de Festa Iluminação", {}, [
    ["wash", "LED wash", 2_500, false, "Before", 4.6, null, ["Coloured LED wash on the walls"]],
    ["dancefloor", "Dance floor", 6_000, false, "Before", 4.9, null, ["Truss over the dance floor", "Moving heads", "Strobe", "Operator"]],
    ["scenic", "Scenic", 12_000, false, "Before", 4.8, null, ["Facade and tables lit", "Lasers and effects", "Operator"]],
  ]),
  supplier("lighting", "lighting-feixe", "Feixe Cênico", {}, [
    ["wash", "LED wash", 2_000, false, "Before", 4.5, null, ["Coloured LED wash"]],
    ["dancefloor", "Dance floor", 5_500, false, "Before", 4.7, null, ["Truss", "Moving heads"]],
    ["scenic", "Scenic", 11_000, true, "Before", 4.8, null, ["Scenic lighting", "Lasers"]],
  ]),
  supplier("lighting", "lighting-lumen", "Lumen Rio", { areas: ["South Zone"] }, [
    ["dancefloor", "Dance floor", 7_000, false, "Before", 4.9, null, ["Truss", "Moving heads", "Haze"]],
    ["scenic", "Scenic", 14_000, false, "Before", 5.0, null, ["Lighting design", "Lasers"]],
  ]),
  supplier("lighting", "lighting-spot", "Spot e Strobe", { booked: true }, [
    ["wash", "LED wash", 1_800, false, "Before", 4.7, null, ["LED wash"]],
    ["dancefloor", "Dance floor", 5_000, false, "Before", 4.9, null, ["Truss", "Strobe"]],
  ]),

  // Decoration and scenography: per project.
  supplier("decoration", "decoration-flor", "Ateliê Flor de Sal", {}, [
    ["essential", "Essential", 8_000, true, "Split", 4.7, 400, ["Table centrepieces", "Sweets table"]],
    ["complete", "Complete", 12_000, true, "Split", 4.9, 400, ["Centrepieces and sweets table", "Two lounges", "Photo backdrop", "Floral entrance"]],
    ["premium", "Premium", 30_000, true, "Split", 4.8, 400, ["Themed scenography", "Custom structures", "Lighting design"]],
  ]),
  supplier("decoration", "decoration-cenario", "Cenário Encantado", {}, [
    ["essential", "Essential", 7_500, true, "Split", 4.6, 300, ["Centrepieces", "Sweets table"]],
    ["complete", "Complete", 15_000, true, "Split", 4.8, 300, ["Lounges", "Photo backdrop"]],
    ["premium", "Premium", 40_000, true, "Split", 4.8, 300, ["Full scenography", "Custom structures"]],
  ]),
  supplier("decoration", "decoration-botanica", "Casa Botânica Décor", { areas: ["South Zone", "Centre"] }, [
    ["complete", "Complete", 16_000, true, "Split", 4.9, 300, ["Botanical installations", "Lounges"]],
    ["premium", "Premium", 35_000, true, "Split", 5.0, 300, ["Hanging gardens", "Custom structures"]],
  ]),
  supplier("decoration", "decoration-arte", "Arte em Festa", {}, [
    ["essential", "Essential", 9_000, true, "Before", 4.5, 400, ["Centrepieces", "Balloon arch"]],
    ["complete", "Complete", 18_000, true, "Before", 4.6, 400, ["Lounges", "Photo backdrop", "Balloon ceiling"]],
  ]),
  supplier("decoration", "decoration-glitter", "Studio Glitter 15", { booked: true }, [
    ["complete", "Complete", 13_000, true, "Split", 4.9, 300, ["15 anos themes", "Lounges", "Neon sign"]],
    ["premium", "Premium", 26_000, true, "Split", 4.9, 300, ["Themed scenography", "Debutante's entrance set"]],
  ]),

  // Cake and fine sweets: cake by tier, sweets by the hundred.
  supplier("cake", "cake-brigadeiro", "Confeitaria Brigadeiro de Ouro", {}, [
    ["essential", "Essential", 3_500, true, "Before", 4.6, 300, ["Display cake", "1,000 traditional sweets"]],
    ["complete", "Complete", 6_000, true, "Before", 4.9, 300, ["Real 3-tier cake", "1,250 gourmet sweets"]],
    ["premium", "Premium", 9_000, true, "Before", 4.8, 300, ["Sculpted cake", "1,500 fine sweets in custom moulds", "Dessert station"]],
  ]),
  supplier("cake", "cake-vovo-tereza", "Bolos da Vovó Tereza", {}, [
    ["essential", "Essential", 2_800, true, "Before", 4.7, 300, ["Display cake", "1,000 traditional sweets"]],
    ["complete", "Complete", 5_500, true, "Before", 4.8, 300, ["3-tier cake", "1,250 sweets"]],
  ]),
  supplier("cake", "cake-docaria-imperial", "Doçaria Imperial", { areas: ["Centre", "South Zone"] }, [
    ["complete", "Complete", 7_000, true, "Before", 4.9, 300, ["3-tier cake", "Gourmet sweets"]],
    ["premium", "Premium", 9_500, true, "Before", 5.0, 300, ["Sculpted cake", "Fine sweets"]],
  ]),
  supplier("cake", "cake-acucar-arte", "Açúcar e Arte", {}, [
    ["essential", "Essential", 3_200, true, "Before", 4.5, 300, ["Display cake", "Traditional sweets"]],
    ["complete", "Complete", 6_500, true, "Before", 4.6, 300, ["3-tier cake", "Gourmet sweets"]],
    ["premium", "Premium", 8_800, true, "Before", 4.7, 300, ["Sculpted cake", "Dessert station"]],
  ]),

  // Photo and video: per event, by hours of coverage.
  supplier("photo-video", "photo-clique", "Clique Dourado Fotografia", {}, [
    ["photo", "Photo", 5_000, true, "After", 4.9, null, ["1 photographer", "6 hours", "Edited gallery"]],
    ["photo-video", "Photo and video", 8_500, true, "After", 4.8, null, ["Photographer and videographer", "6 hours", "Highlights film"]],
    ["premium", "Premium", 12_000, true, "After", 4.8, null, ["2 photographers", "2 video operators", "Drone", "Same-night reels", "Printed album"]],
  ]),
  supplier("photo-video", "photo-lente-viva", "Lente Viva", {}, [
    ["essential", "Essential", 3_500, true, "After", 4.6, null, ["1 photographer", "4 hours", "Edited gallery"]],
    ["photo-video", "Photo and video", 7_500, true, "After", 4.7, null, ["Photographer and videographer", "6 hours"]],
  ]),
  supplier("photo-video", "photo-frame", "Frame Carioca", { booked: true }, [
    ["photo", "Photo", 4_500, true, "After", 4.9, null, ["1 photographer", "6 hours"]],
    ["photo-video", "Photo and video", 9_000, true, "After", 4.9, null, ["Photographer and videographer", "Highlights film"]],
  ]),
  supplier("photo-video", "photo-retrato", "Retrato Íntimo", { areas: ["South Zone"] }, [
    ["photo", "Photo", 6_000, true, "After", 4.9, null, ["1 photographer", "6 hours", "Film camera portraits"]],
    ["premium", "Premium", 10_000, true, "After", 5.0, null, ["2 photographers", "Printed album"]],
  ]),
  supplier("photo-video", "photo-foco", "Foco Total Filmes", {}, [
    ["essential", "Essential", 4_000, true, "After", 4.5, null, ["1 photographer", "5 hours"]],
    ["photo-video", "Photo and video", 9_000, true, "After", 4.7, null, ["Photographer and videographer", "Highlights film"]],
    ["premium", "Premium", 11_000, true, "After", 4.7, null, ["Drone", "Same-night reels"]],
  ]),

  // Photo booths: 3 or 4 hours.
  supplier("photo-booth", "booth-sorria", "Cabine Sorria", {}, [
    ["classic", "Classic booth", 900, false, "Before", 4.6, null, ["3 hours", "Unlimited prints", "Props"]],
    ["mirror", "Magic mirror", 1_600, false, "Before", 4.8, null, ["4 hours", "Custom print layout"]],
  ]),
  supplier("photo-booth", "booth-espelho", "Espelho Mágico Rio", {}, [
    ["mirror", "Magic mirror", 1_500, false, "Before", 4.7, null, ["4 hours", "Custom print layout"]],
    ["mirror-360", "Mirror and 360", 2_300, true, "Before", 4.9, null, ["Magic mirror", "360 platform", "5 hours", "Instant video sharing"]],
  ]),
  supplier("photo-booth", "booth-giro", "Giro 360", { booked: true }, [
    ["platform", "360 platform", 1_800, false, "Before", 4.9, null, ["4 hours", "Instant video sharing"]],
    ["platform-mirror", "360 and mirror", 2_300, false, "Before", 4.8, null, ["360 platform", "Magic mirror"]],
  ]),
  supplier("photo-booth", "booth-flash", "Flash Retrô", {}, [
    ["classic", "Classic booth", 800, false, "Before", 4.4, null, ["3 hours", "Prints"]],
    ["retro", "Retro booth", 1_400, false, "Before", 4.5, null, ["4 hours", "Film-look prints"]],
  ]),

  // Security and fire brigade: per guard per shift.
  supplier("security", "security-leal", "Guarda Leal Segurança", {}, [
    ["two", "2 guards", 900, false, "After", 4.6, 150, ["2 guards at the door", "6 hours"]],
    ["three", "3 guards", 1_500, false, "After", 4.9, 300, ["3 guards", "9 hours, setup to close", "Supervisor on call", "Guest-list control"]],
    ["four", "4 guards and brigade", 3_000, false, "After", 4.8, 600, ["4 guards and a supervisor", "Parking watch", "2 civil firefighters"]],
  ]),
  supplier("security", "security-vigilia", "Vigília Eventos", {}, [
    ["two", "2 guards", 800, false, "After", 4.7, 150, ["2 guards", "6 hours"]],
    ["three", "3 guards", 1_300, false, "After", 4.8, 300, ["3 guards", "Guest-list controller"]],
  ]),
  supplier("security", "security-escudo", "Escudo Rio", {}, [
    ["three", "3 guards", 1_100, false, "After", 4.5, 300, ["3 guards", "7 hours"]],
    ["five", "5 guards", 2_000, false, "After", 4.6, 600, ["5 guards", "Supervisor"]],
  ]),
  supplier("security", "security-brigada", "Brigada Alerta", {}, [
    ["brigade", "Fire brigade", 1_400, false, "After", 4.8, 300, ["2 civil firefighters", "Extinguisher check"]],
    ["brigade-first-aid", "Brigade and first aid", 2_200, false, "After", 4.7, 600, ["2 civil firefighters", "First-aid post", "Nurse"]],
  ]),
  supplier("security", "security-sentinela", "Sentinela Segurança Patrimonial", { booked: true }, [
    ["three", "3 guards", 1_200, false, "After", 4.9, 300, ["3 guards", "8 hours"]],
    ["four", "4 guards", 1_800, false, "After", 4.8, 500, ["4 guards", "Supervisor"]],
  ]),

  // Ceremonialists: day-of coordination or full planning.
  supplier("ceremonialist", "ceremonialist-laco", "Assessoria Laço de Fita", {}, [
    ["day-of", "Day-of", 2_500, true, "Split", 4.7, null, ["1 coordinator and 1 assistant on the day"]],
    ["complete", "Complete", 5_000, true, "Split", 4.9, null, ["2 months of planning", "3-person team on the day", "Run sheet"]],
    ["full", "Full planning", 7_500, true, "Split", 4.8, null, ["Planning from booking", "Supplier management", "5-person team", "RSVP handling"]],
  ]),
  supplier("ceremonialist", "ceremonialist-bem-me-quer", "Cerimonial Bem-Me-Quer", {}, [
    ["day-of", "Day-of", 2_000, true, "Split", 4.6, null, ["1 coordinator and 1 assistant"]],
    ["complete", "Complete", 4_500, true, "Split", 4.8, null, ["2 months of planning", "3-person team"]],
  ]),
  supplier("ceremonialist", "ceremonialist-roteiro", "Roteiro Perfeito", { booked: true }, [
    ["day-of", "Day-of", 2_200, true, "Split", 4.9, null, ["2 coordinators on the day"]],
    ["complete", "Complete", 5_500, true, "Split", 4.9, null, ["Planning", "4-person team"]],
  ]),
  supplier("ceremonialist", "ceremonialist-ancora", "Cerimonial Âncora", { areas: ["South Zone"] }, [
    ["complete", "Complete", 6_000, true, "Split", 5.0, null, ["Planning", "3-person team"]],
    ["full", "Full planning", 8_500, true, "Split", 4.9, null, ["Full planning", "6-person team"]],
  ]),

  // Generators: per day of 8 hours, with fuel and a technician.
  supplier("generator", "generator-forca", "Força Total Geradores", {}, [
    ["55", "55 kVA", 1_200, false, "Before", 4.6, 200, ["Backup for sound and lights", "Fuel", "8 hours"]],
    ["100", "100 kVA silenced", 1_900, false, "Before", 4.8, 400, ["Silenced", "Fuel and technician", "8 hours"]],
    ["180", "180 kVA silenced", 3_200, false, "Before", 4.7, 800, ["Silenced", "Redundant panel", "Technician", "Extra hours"]],
  ]),
  supplier("generator", "generator-continua", "Energia Contínua", {}, [
    ["100", "100 kVA silenced", 1_700, false, "Before", 4.7, 400, ["Silenced", "Fuel and technician"]],
    ["180", "180 kVA with redundancy", 2_900, false, "Before", 4.9, 800, ["Redundant panel", "Technician", "Extra hours"]],
  ]),
  supplier("generator", "generator-gerar", "Gerar Locações", { booked: true }, [
    ["100", "100 kVA", 1_500, false, "Before", 4.9, 400, ["Fuel and technician"]],
    ["180", "180 kVA", 2_700, false, "Before", 4.8, 800, ["Fuel and technician"]],
  ]),
  supplier("generator", "generator-watt", "Watt Móvel", {}, [
    ["55", "55 kVA", 1_000, false, "Before", 4.5, 200, ["Fuel", "8 hours"]],
    ["100", "100 kVA", 1_600, false, "Before", 4.6, 400, ["Fuel and technician"]],
  ]),

  // Cleaning.
  supplier("cleaning", "cleaning-brilho", "Brilho Pós-Festa", {}, [
    ["after", "After the party", 1_200, false, "After", 4.6, null, ["Post-event cleaning crew"]],
    ["attendants", "With attendants", 2_200, false, "After", 4.8, null, ["2 bathroom attendants during the party", "Post-event cleaning"]],
    ["full", "Full crew", 3_800, false, "After", 4.7, null, ["Before, during and after", "Waste separation", "Materials"]],
  ]),
  supplier("cleaning", "cleaning-limpa-ja", "Limpa Já Serviços", {}, [
    ["after", "After the party", 900, false, "After", 4.5, null, ["Post-event cleaning"]],
    ["attendants", "With attendants", 1_900, false, "After", 4.7, null, ["Bathroom attendants", "Post-event cleaning"]],
  ]),
  supplier("cleaning", "cleaning-casa-em-ordem", "Casa em Ordem", {}, [
    ["after", "After the party", 1_400, false, "After", 4.8, null, ["Post-event cleaning", "Materials"]],
    ["full", "Full crew", 3_500, false, "After", 4.9, null, ["Before, during and after", "Waste separation"]],
  ]),
  supplier("cleaning", "cleaning-express", "Faxina Express", { areas: ["South Zone"], booked: true }, [
    ["after", "After the party", 1_000, false, "After", 4.7, null, ["Post-event cleaning"]],
    ["full", "Full crew", 3_000, false, "After", 4.8, null, ["Before, during and after"]],
  ]),

  // Valet: per valet for the party, sized by expected cars.
  supplier("valet", "valet-manobra", "Manobra Certa", {}, [
    ["three", "3 valets", 1_200, false, "After", 4.6, 150, ["3 valets", "5 hours", "Venue lot"]],
    ["five", "5 valets", 2_200, false, "After", 4.8, 300, ["5 valets and a coordinator", "Insurance"]],
    ["seven", "7 valets", 3_400, false, "After", 4.7, 500, ["7 valets and a coordinator", "Branded tickets", "Umbrella service"]],
  ]),
  supplier("valet", "valet-chave", "Chave na Mão Valet", {}, [
    ["five", "5 valets", 2_000, false, "After", 4.9, 300, ["5 valets and a coordinator", "Insurance"]],
    ["seven", "7 valets", 3_000, false, "After", 4.8, 500, ["7 valets", "Umbrella service"]],
  ]),
  supplier("valet", "valet-park", "Park Express", { booked: true }, [
    ["three", "3 valets", 1_000, false, "After", 4.8, 150, ["3 valets"]],
    ["five", "5 valets", 1_900, false, "After", 4.9, 300, ["5 valets", "Insurance"]],
  ]),
  supplier("valet", "valet-rio-sul", "Valet Rio Sul", { areas: ["South Zone"] }, [
    ["five", "5 valets", 2_100, false, "After", 4.9, 300, ["5 valets", "Insurance"]],
    ["seven", "7 valets", 3_200, false, "After", 5.0, 500, ["7 valets", "Coordinator"]],
  ]),

  // Hostesses: per person per shift.
  supplier("hostesses", "hostesses-elegance", "Recepção Elegance", {}, [
    ["two", "2 hostesses", 800, false, "After", 4.5, 150, ["2 hostesses", "4 hours"]],
    ["three", "3 hostesses", 1_400, false, "After", 4.7, 300, ["3 bilingual hostesses", "Tablet check-in"]],
  ]),
  supplier("hostesses", "hostesses-boas-vindas", "Boas-Vindas Recepcionistas", {}, [
    ["three", "3 hostesses", 1_300, false, "After", 4.9, 300, ["3 bilingual hostesses", "Tablet check-in", "5 hours"]],
    ["four", "4 hostesses", 2_000, false, "After", 4.8, 500, ["4 hostesses", "Cloakroom", "Gift handling"]],
  ]),
  supplier("hostesses", "hostesses-prime", "Hostess Prime", {}, [
    ["two", "2 hostesses", 900, false, "After", 4.6, 150, ["2 hostesses", "4 hours"]],
    ["four", "4 hostesses", 2_200, false, "After", 4.7, 500, ["4 hostesses", "Cloakroom"]],
  ]),
  supplier("hostesses", "hostesses-sorriso", "Sorriso Recepção", { booked: true }, [
    ["three", "3 hostesses", 1_200, false, "After", 4.9, 300, ["3 hostesses", "Tablet check-in"]],
    ["four", "4 hostesses", 1_900, false, "After", 4.9, 500, ["4 hostesses", "Cloakroom"]],
  ]),

  // Furniture and lounges: per piece or set, delivery and setup included.
  supplier("furniture", "furniture-mobilia", "Mobília Festa Locações", {}, [
    ["tables", "Tables and chairs", 4_500, true, "Before", 4.6, 300, ["Tables and chairs for 250", "Linen", "Delivery and setup"]],
    ["lounges", "With lounges", 8_000, true, "Before", 4.8, 300, ["Tables and chairs", "3 lounge sets", "High tables"]],
  ]),
  supplier("furniture", "furniture-lounge", "Lounge e Cia", {}, [
    ["lounges", "With lounges", 7_500, true, "Before", 4.9, 300, ["Tables and chairs for 250", "3 lounge sets", "High tables"]],
    ["designer", "Designer", 15_000, true, "Before", 4.8, 400, ["Designer lounges", "Custom bars", "Linen in your colours"]],
  ]),
  supplier("furniture", "furniture-atelier", "Atelier Móvel", { areas: ["South Zone", "Centre"] }, [
    ["lounges", "With lounges", 9_000, true, "Before", 4.9, 300, ["Vintage lounges", "High tables"]],
    ["designer", "Designer", 18_000, true, "Before", 5.0, 400, ["Designer lounges", "Custom bars"]],
  ]),
  supplier("furniture", "furniture-tiffany", "Cadeira Tiffany Rio", {}, [
    ["tables", "Tables and chairs", 4_000, false, "Before", 4.5, 300, ["Tiffany chairs and tables for 250"]],
    ["linen", "With linen", 6_500, false, "Before", 4.6, 300, ["Tables and chairs", "Linen in your colours"]],
  ]),

  // Tents: per structure, set up 1 to 2 days before.
  supplier("tents", "tents-forte", "Tenda Forte", {}, [
    ["10x10", "10 x 10 m white tent", 1_800, true, "Split", 4.6, 80, ["One 10 x 10 m tent", "Setup the day before"]],
    ["10x20", "10 x 20 m crystal tent", 6_500, true, "Split", 4.8, 200, ["Crystal roof", "Floor"]],
    ["clear-span", "Clear-span tent", 18_000, true, "Split", 4.7, 400, ["15 x 30 m clear span", "Side walls", "Floor"]],
  ]),
  supplier("tents", "tents-cristal", "Cristal Estruturas", {}, [
    ["10x20", "10 x 20 m crystal tent", 6_000, true, "Split", 4.7, 200, ["Crystal roof", "Floor"]],
    ["clear-span", "Clear-span tent", 22_000, true, "Split", 4.9, 450, ["Clear span with side walls", "Air-conditioning", "Lighting design"]],
  ]),
  supplier("tents", "tents-serra", "Toldos da Serra", { areas: ["Serra"] }, [
    ["10x10", "10 x 10 m white tent", 1_500, true, "Split", 4.8, 80, ["One 10 x 10 m tent"]],
    ["clear-span", "Clear-span tent", 16_000, true, "Split", 4.9, 400, ["Clear span", "Side walls"]],
  ]),
  supplier("tents", "tents-lona-azul", "Lona Azul Tendas", { booked: true }, [
    ["10x20", "10 x 20 m tent", 5_500, true, "Split", 4.8, 200, ["Tent", "Floor"]],
    ["clear-span", "Clear-span tent", 19_000, true, "Split", 4.9, 400, ["Clear span", "Side walls"]],
  ]),

  // Transport: per vehicle per period, licensed charter companies only.
  supplier("transport", "transport-rota", "Rota Carioca Fretamento", {}, [
    ["van", "1 van", 900, false, "Before", 4.5, null, ["1 van shuttle", "2 trips"]],
    ["vans-loop", "2 vans on a loop", 2_400, false, "Before", 4.7, null, ["2 vans", "6 hours on a loop"]],
  ]),
  supplier("transport", "transport-executivo", "Executivo Transfers", {}, [
    ["bus", "1 bus", 3_800, true, "Before", 4.8, null, ["1 executive bus", "Two hotels", "Late return"]],
    ["buses", "2 buses with a host", 6_500, true, "Before", 4.9, null, ["2 executive buses", "Two hotels", "Host on board", "Late return"]],
  ]),
  supplier("transport", "transport-leva-traz", "Leva e Traz", { booked: true }, [
    ["van", "1 van", 800, false, "Before", 4.9, null, ["1 van shuttle"]],
    ["vans-loop", "2 vans on a loop", 2_200, false, "Before", 4.8, null, ["2 vans", "6 hours"]],
  ]),
  supplier("transport", "transport-serra-tur", "Serra Tur", { areas: ["Serra"] }, [
    ["van", "1 van", 1_200, false, "Before", 4.8, null, ["Van up the mountain", "2 trips"]],
    ["bus", "1 bus", 4_200, false, "Before", 4.9, null, ["Bus up the mountain", "Late return"]],
  ]),
];

/** Every venue and supplier in the Marketplace. */
export const MARKETPLACE: Supplier[] = [...VENUES, ...SUPPLIERS];

/** The stand-in "supplier" behind an Included with venue feature: part of the venue's price, no commission. */
export function includedWithVenue(category: CategoryId): Supplier {
  const id = `${category}-venue`;
  return {
    id,
    name: "Included with venue",
    category,
    commissionRate: 0,
    areas: [],
    bookedDates: [],
    packages: [{ id: `${id}-included`, name: "Included", price: 0, requiresSinal: false, paymentRule: "Before", rating: 0, includes: [] }],
  };
}
