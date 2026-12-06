// Where every bundled picture comes from. A photo is bundled only with its credit here; the test
// in visuals.test.ts fails otherwise.

export interface PhotoCredit {
  /** What the photo shows, for screen readers. */
  alt: string;
  /** The photo's page on Unsplash or Pexels, or where else it comes from. */
  source: string;
  author: string;
  /** "Used with permission": gathered from the supplier's own gallery, with the owner's OK (Antonio, 2026-12-06). */
  licence: "Unsplash License" | "Pexels License" | "Used with permission" | "Original artwork";
}

/** Keyed by file stem: the supplier id, or <venue id>-<n> for a venue's gallery. */
export const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  "venue-amendoeira-1": { alt: "Round banquet tables with floral centrepieces in a hall with a view", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-amendoeira-2": { alt: "Bar counter and palm trees lit in teal in the hall", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-amendoeira-3": { alt: "The hall at night, tables lit by candles", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-terraco-lagoa-1": { alt: "Wooden terrace with lounge seating above the lagoon and mountains", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-terraco-lagoa-2": { alt: "Bright preparation room with a chandelier, mirror and armchairs", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-terraco-lagoa-3": { alt: "Tiered white cake on lit tables under a hanging arrangement of flowers", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-galpao-recreio-1": { alt: "Warm-lit hall with lounge sets and a buffet", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-galpao-recreio-2": { alt: "Hall in blue light with lounge furniture and a mirrored table", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-galpao-recreio-3": { alt: "Lounge corner with a navy wall, lemon trees and a buffet", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-sitio-bromelias-1": { alt: "Swimming pool with a small castle among palm trees", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-sitio-bromelias-2": { alt: "Pool in a palm garden with mountains behind", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-sitio-bromelias-3": { alt: "Palm trees around a pool with a rock waterfall", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-centro-atlantico-1": { alt: "Auditorium with red chairs set in rows", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-centro-atlantico-2": { alt: "Hall set with white lounge sofas and high tables", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-centro-atlantico-3": { alt: "Round table with a white cloth and red chairs", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-clube-pontal-1": { alt: "Ceremony on the beach with a flower arch and a wooden walkway", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-clube-pontal-2": { alt: "Wooden pavilion set for dinner", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-clube-pontal-3": { alt: "Open wooden beams and shelves of the pavilion under a blue sky", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-sala-marapendi-1": { alt: "Meeting room with long wooden tables", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-sala-marapendi-2": { alt: "Room with glass walls and long tables facing a screen", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-sala-marapendi-3": { alt: "Terrace lounge at sunset", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-mirante-leblon-1": { alt: "Rooftop ceremony with rows of chairs and a red aisle by the sea", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-mirante-leblon-2": { alt: "Rooftop lounge at night with hanging lamps and palm decor", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-mirante-leblon-3": { alt: "Rooftop party at night with stage lights", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-areia-leblon-1": { alt: "Sea-view terrace with high tables and a lounge", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-areia-leblon-2": { alt: "Lounge with armchairs by the pool on the terrace", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-areia-leblon-3": { alt: "Colourful dance floor on the terrace over the sea", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-salao-copacabana-1": { alt: "Ballroom with chairs in rows and a patterned carpet", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-salao-copacabana-2": { alt: "Lounge with armchairs and a view of trees and the bay", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-salao-copacabana-3": { alt: "Foyer with a column and chairs set in rows", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-flutuante-enseada-1": { alt: "Floating venue with a canopy on the bay", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-flutuante-enseada-2": { alt: "Floating venue at sunset", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-flutuante-enseada-3": { alt: "Deck with flowers and a pergola over the water", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-casarao-mangueiras-1": { alt: "Hall with wooden floor, plants and hanging lights", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-casarao-mangueiras-2": { alt: "Terrace of the mansion with tables and a view of the city", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-casarao-mangueiras-3": { alt: "Aerial view of the mansion among trees", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-jardins-palacete-1": { alt: "Palm trees and a pond in the palace gardens", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-jardins-palacete-2": { alt: "Palace seen across a pond and lawns", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-jardins-palacete-3": { alt: "Guests on the lawn by the pond", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-recanto-serra-1": { alt: "Lawn and pool in a garden among tall trees", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-recanto-serra-2": { alt: "Wooden house with plants beside the pool", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "venue-recanto-serra-3": { alt: "Lounge with sofas and shelves in a wooden room", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "buffet-quintal": { alt: "Trays of grilled meats and a salad on a buffet", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "buffet-mesa-farta": { alt: "Buffet table with heated dishes and side dishes", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "buffet-chef-em-casa": { alt: "Platters of cold cuts, fruit and cheese", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "buffet-maresia": { alt: "Dessert cups and tiered stands on a wooden table", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "buffet-tempero": { alt: "Silver dish of baked potatoes with cheese", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "bar-gelo": { alt: "Bartender pouring a flaming cocktail at a decorated bar", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "bar-balcao-alto": { alt: "Bartenders behind a long wooden bar in a garden hall", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "bar-copo-cheio": { alt: "Three bartenders at a bar with copper bowls", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "bar-mirante": { alt: "Four colourful long drinks on a counter", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "bar-drinks-areia": { alt: "Bartender shaking a drink at a marble-look bar", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "dj-lia": { alt: "DJ playing at a booth under red light", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "dj-caio": { alt: "DJ with arms open in front of pink and blue lights", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "dj-bruna": { alt: "DJ with a laptop in front of a patterned wall (black and white)", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "dj-baile-solto": { alt: "DJ gesturing at the camera behind his decks", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "dj-tavinho": { alt: "Guests dancing and posing in a party hall", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "band-pe-na-areia": { alt: "Singer smiling at the microphone with a drum kit behind", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "band-mare-cheia": { alt: "A band of six musicians posing in black outfits", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "band-batuque": { alt: "Samba group with drums in matching blue shirts", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "band-lapa-nova": { alt: "Five band members in sunglasses and dark clothes", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "decoration-flor": { alt: "Pink and white flower arrangement on a cake stand", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "decoration-cenario": { alt: "Round table with warm string lights and pink napkins", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "decoration-botanica": { alt: "Garden dessert table with flowers and wooden furniture", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "decoration-arte": { alt: "Sweets cart with flowers and blue and yellow details", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "decoration-glitter": { alt: "Long table of flowers and cake with a view of the bay", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "cake-brigadeiro": { alt: "Chocolate brigadeiros in a glass bowl", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "cake-vovo-tereza": { alt: "Yellow cake with piped flowers and ribbons", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "cake-docaria-imperial": { alt: "Tiered white cake with flowers on a sweets table", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "cake-acucar-arte": { alt: "Sweets table with red roses and a cake in a salon with chandeliers", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "photo-clique": { alt: "Photographer capturing a couple dancing in a park", source: "https://unsplash.com/photos/woman-in-red-and-black-floral-dress-carrying-black-leather-shoulder-bag-ayc1G5wV3aA", author: "Mariah Krafft", licence: "Unsplash License" },
  "photo-lente-viva": { alt: "Bride in a long veil on a terrace over the sea", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "photo-frame": { alt: "Photographer with a camera at a garden party", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "photo-retrato": { alt: "Couple kissing inside a flower and pampas ring", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "photo-foco": { alt: "Videographer with a gimbal filming a couple at night", source: "https://unsplash.com/photos/a-man-standing-next-to-a-woman-holding-a-camera-rj3LKtFaW9g", author: "Anastase Maragos", licence: "Unsplash License" },
  "booth-sorria": { alt: "Balloon arch and lit number 18 backdrop", source: "https://unsplash.com/photos/illuminated-number-18-with-balloon-decorations-V-yhwaT6JrY", author: "Gabriel Tudor", licence: "Unsplash License" },
  "booth-espelho": { alt: "Guests posing in front of a sequin backdrop", source: "https://unsplash.com/photos/four-women-posing-at-birthday-party-Gc0DaRn8Fl4", author: "Mikhail Seleznev", licence: "Unsplash License" },
  "booth-giro": { alt: "Guests dancing in confetti in front of a camera", source: "https://unsplash.com/photos/a-group-of-people-standing-next-to-each-other-fmb9TDUHIFw", author: "Rendy Novantino", licence: "Unsplash License" },
  "booth-flash": { alt: "Decorated vintage van used as a photo booth", source: "https://unsplash.com/photos/a-vintage-van-with-a-neon-photos-sign-LfFOKMgV3fM", author: "Josip Ivanković", licence: "Unsplash License" },
  "ceremonialist-laco": { alt: "Logo of Assessoria Laço de Fita: a ribbon bow", source: "Drawn for the Demo", author: "Bash", licence: "Original artwork" },
  "ceremonialist-bem-me-quer": { alt: "Logo of Cerimonial Bem-Me-Quer: a daisy", source: "Drawn for the Demo", author: "Bash", licence: "Original artwork" },
  "ceremonialist-roteiro": { alt: "Logo of Roteiro Perfeito: a checklist", source: "Drawn for the Demo", author: "Bash", licence: "Original artwork" },
  "ceremonialist-ancora": { alt: "Logo of Cerimonial Âncora: an anchor", source: "Drawn for the Demo", author: "Bash", licence: "Original artwork" },
  "hostesses-elegance": { alt: "Logo of Recepção Elegance: two rings", source: "Drawn for the Demo", author: "Bash", licence: "Original artwork" },
  "hostesses-boas-vindas": { alt: "Logo of Boas-Vindas Recepcionistas: a sun", source: "Drawn for the Demo", author: "Bash", licence: "Original artwork" },
  "hostesses-prime": { alt: "Logo of Hostess Prime: a crown", source: "Drawn for the Demo", author: "Bash", licence: "Original artwork" },
  "hostesses-sorriso": { alt: "Logo of Sorriso Recepção: a smile", source: "Drawn for the Demo", author: "Bash", licence: "Original artwork" },
  "furniture-mobilia": { alt: "Flower arches and chairs set for an outdoor ceremony", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "furniture-lounge": { alt: "Navy velvet lounge with sofas and stools", source: "https://unsplash.com/photos/cozy-lounge-area-with-modern-elegant-seating-ie7v-9EUbf4", author: "Haim Charbit", licence: "Unsplash License" },
  "furniture-atelier": { alt: "Blue bar stools and a table under a flower canopy", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
  "furniture-tiffany": { alt: "Round table with wooden Tiffany chairs by a pool", source: "Private reference collection", author: "The business and its photographer", licence: "Used with permission" },
};

export type AiImageId =
  | "ana"
  | "juliana"
  | "sofia-moodboard"
  | "decoration-concept-1"
  | "decoration-concept-2"
  | "decoration-concept-3"
  | "past-ana-40"
  | "past-pedro-baptism";

export interface AiImage {
  alt: string;
  /** Shown on the placeholder until Antonio's image is in. */
  label: string;
}

/**
 * Images Antonio makes by hand with an image tool (no image API, no key in the code). The prompts
 * are in ticket 26's comments (the past-event covers: ticket 40's); he drops each as src/assets/ai/<id>.webp and it replaces the
 * placeholder.
 */
export const AI_IMAGES: Record<AiImageId, AiImage> = {
  ana: { alt: "Ana Ribeiro, the organiser", label: "Ana" },
  juliana: { alt: "Juliana Costa, Ana's Guardian", label: "Juliana" },
  "sofia-moodboard": { alt: "Sofia's moodboard for her festa de 15 anos", label: "Sofia's moodboard" },
  "decoration-concept-1": { alt: "Decoration concept: the entrance and the photo backdrop", label: "Concept 1" },
  "decoration-concept-2": { alt: "Decoration concept: the guest tables and the lounges", label: "Concept 2" },
  "decoration-concept-3": { alt: "Decoration concept: the sweets table and the dance floor", label: "Concept 3" },
  "past-ana-40": { alt: "Ana's 40th birthday: an evening party under string lights in a mansion's garden", label: "Ana's 40th" },
  "past-pedro-baptism": { alt: "Pedro's baptism: a family lunch at a long table under trees in the mountains", label: "Pedro's baptism" },
};
