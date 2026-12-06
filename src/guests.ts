/**
 * Ana's guest list: 250 generated guests, static data, not event state (spec, "Guests and run sheet").
 * Generated the same way every time, so the list never changes between visits.
 */

export type Rsvp = "Confirmed" | "Pending" | "Declined";
export const RSVPS: Rsvp[] = ["Confirmed", "Pending", "Declined"];

export type Guest = {
  id: number;
  name: string;
  group: string;
  rsvp: Rsvp;
  /** Where the guest sits; null for a guest who declined. */
  table: number | null;
};

/** How many guests sit at one table. */
export const SEATS_PER_TABLE = 10;

// 50 first names and 31 surnames: i mod 50 and i mod 31 together tell every i under 1550 apart, so no
// two of the 250 guests share a name.
const FIRST_NAMES = [
  "Beatriz", "Lucas", "Mariana", "Gabriel", "Julia", "Pedro", "Larissa", "Rafael", "Camila", "Thiago",
  "Isabela", "Bruno", "Fernanda", "Matheus", "Leticia", "Gustavo", "Amanda", "Felipe", "Carolina", "Diego",
  "Helena", "Vinicius", "Luiza", "Rodrigo", "Manuela", "Eduardo", "Valentina", "Marcelo", "Alice", "Caio",
  "Laura", "Andre", "Giovanna", "Ricardo", "Livia", "Fabio", "Yasmin", "Daniel", "Clara", "Leonardo",
  "Renata", "Joao", "Patricia", "Henrique", "Bianca", "Otavio", "Debora", "Samuel", "Lorena", "Murilo",
].map(accent);

const SURNAMES = [
  "Silva", "Santos", "Oliveira", "Souza", "Lima", "Pereira", "Ferreira", "Almeida", "Carvalho", "Gomes",
  "Martins", "Araujo", "Ribeiro", "Barbosa", "Rocha", "Dias", "Nascimento", "Moreira", "Cardoso", "Teixeira",
  "Correia", "Mendes", "Freitas", "Castro", "Pinto", "Monteiro", "Campos", "Vieira", "Nunes", "Machado", "Lopes",
].map(accent);

/** The names above are typed without accents; these get theirs back. */
function accent(name: string): string {
  const accents: Record<string, string> = {
    Julia: "Júlia", Leticia: "Letícia", Andre: "André", Livia: "Lívia", Fabio: "Fábio", Joao: "João",
    Patricia: "Patrícia", Otavio: "Otávio", Debora: "Débora", Araujo: "Araújo", Vinicius: "Vinícius",
  };
  return accents[name] ?? name;
}

/** Who invited whom, in the order the guests are seated (family first, at the tables nearest Sofia). */
const GROUPS: { group: string; count: number }[] = [
  { group: "Family", count: 40 },
  { group: "Sofia's school", count: 100 },
  { group: "Ana's friends", count: 60 },
  { group: "Neighbours", count: 30 },
  { group: "Ana's work", count: 20 },
];

function rsvpOf(i: number): Rsvp {
  if (i % 31 === 7) return "Declined"; // 8 guests
  if (i % 62 === 20) return "Pending"; // 4 guests
  return "Confirmed";
}

function generateGuests(): Guest[] {
  const guests: Guest[] = [];
  let seat = 0;
  let i = 0;
  for (const { group, count } of GROUPS) {
    for (let n = 0; n < count; n++, i++) {
      const rsvp = rsvpOf(i);
      // Pending guests keep their seat until they answer.
      const table = rsvp === "Declined" ? null : Math.floor(seat++ / SEATS_PER_TABLE) + 1;
      guests.push({
        id: i,
        name: `${FIRST_NAMES[(i * 7) % FIRST_NAMES.length]} ${SURNAMES[(i * 11) % SURNAMES.length]}`,
        group,
        rsvp,
        table,
      });
    }
  }
  return guests.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

/** All 250 guests, by name. */
export const GUESTS: Guest[] = generateGuests();

/** How many guests have each RSVP. */
export function rsvpCounts(guests: Guest[]): Record<Rsvp, number> {
  const counts: Record<Rsvp, number> = { Confirmed: 0, Pending: 0, Declined: 0 };
  for (const g of guests) counts[g.rsvp]++;
  return counts;
}

/** Lower case without accents, so "joao" finds "João". */
function fold(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

/**
 * The guests matching a search (in the name or the group, accents ignored) and the RSVP filters
 * (any of them; no filter means every RSVP).
 */
export function filterGuests(guests: Guest[], query: string, rsvps: readonly Rsvp[]): Guest[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return guests.filter(
    (g) =>
      (rsvps.length === 0 || rsvps.includes(g.rsvp)) &&
      words.every((w) => fold(`${g.name} ${g.group}`).includes(w)),
  );
}
