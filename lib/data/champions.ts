/**
 * Pokémon Champions competitive hub data.
 *
 * This is a manually curated snapshot of the Champions competitive scene as
 * of SNAPSHOT_DATE — the current regulation, the meta staples, featured
 * winning teams, players to watch, and upcoming events.
 *
 * Sources:
 * - Meta usage percentages and player rankings: Limitless VGC
 *   (https://limitlessvgc.com) Regulation M-C rankings — numbers are copied
 *   from their published data, never estimated.
 * - Featured winning teams: only use details the linked sources actually
 *   publish (Limitless VGC team lists, tournament coverage, creator
 *   showcases) — never fill in moves/items/natures from memory.
 * - Upcoming tournaments: the official Pokémon event finder
 *   (https://championships.pokemon.com/en-us/events), snapshotted by hand.
 *
 * To update the snapshot:
 *  1. Update SNAPSHOT_DATE and REGULATION if the regulation set changed.
 *  2. Refresh META_PICKS from the Limitless VGC Regulation M-C usage
 *     ranking (top ~12, with usage % in each note).
 *  3. Add new featured winning teams to FEATURED_TEAMS (event, date,
 *     player, placement, team with moves/items/natures, source link).
 *  4. Refresh PLAYERS_TO_WATCH from the Limitless VGC player rankings.
 *     Only include social handles that are publicly listed by the player
 *     (their own bios, tournament profiles, official Pokémon sources) —
 *     never dig up or guess at private accounts. If a handle can't be
 *     verified, omit socials for that player rather than guessing.
 *  5. Refresh UPCOMING_TOURNAMENTS from the official event finder.
 *
 * Pokémon are referenced by base species NAME (as in data/pokedex-full.json)
 * and resolved to Pokédex numbers at module load, so links stay correct.
 * Form labels (e.g. "Mega Dragonite") are display-only; links go to the
 * base species page. To add a Pokémon: use the exact species name.
 */
import { getAllSpecies } from "@/lib/pokedex";

export interface SocialLinks {
  x?: string;
  youtube?: string;
  twitch?: string;
}

export interface TeamMon {
  /** Base species name, e.g. "Dragonite". */
  name: string;
  /** Display label for the form actually used, e.g. "Mega Dragonite". */
  form?: string;
  ability?: string;
  item?: string;
  nature?: string;
  /** EV spread, e.g. "252 HP / 252 Atk / 4 Def". Partial if that's all coverage reported. */
  evs?: string;
  moves?: string[];
}

export interface TeamSource {
  label: string;
  url: string;
}

export interface FeaturedTeam {
  event: string;
  date: string;
  player: string;
  placement: string;
  headline: string;
  team: TeamMon[];
  replicaCode?: string;
  footnote?: string;
  source: TeamSource;
}

export interface PlayerToWatch {
  name: string;
  tagline: string;
  bio: string;
  socials?: SocialLinks;
}

export interface MetaPick {
  /** Display name (may be a form, e.g. "Hisuian Arcanine"). */
  name: string;
  /**
   * Base species name used for the Pokédex link/sprite when `name` is a
   * form (e.g. "Arcanine" for "Hisuian Arcanine"). Omit when identical.
   */
  speciesName?: string;
  note: string;
}

export interface FollowLink {
  label: string;
  handle: string;
  url: string;
  note: string;
}

/** Honest "as of" label shown on the page — this file is updated by hand. */
export const SNAPSHOT_DATE = "December 2026";

export const REGULATION = {
  name: "Regulation M-D",
  dates: "December 2, 2026 – March 3, 2027",
  detail: "254 species legal · 85 Mega Evolutions",
  note: "The third Champions regulation set — additive over M-C, adding 24 Pokémon (including the first sub-legendaries: Heatran, Latias, Latios and the Regis) and four new Mega Evolutions. Megas still define the format — knowing when to Mega Evolve, and which one to choose, is the format's defining skill.",
};

/** Doubles meta staples (Champions' main competitive format), ordered by
 *  Limitless VGC's Regulation M-C usage ranking with the usage % in each note. */
export const META_PICKS: MetaPick[] = [
  {
    name: "Rillaboom",
    note: "Still the #1 most-used Pokémon in the final Regulation M-C rankings at 46.0% usage — Grassy Surge, Fake Out, and priority Grassy Glide; it was on Masahiro Taoka's LAIC-winning team too.",
  },
  {
    name: "Sneasler",
    note: "42.5% usage — holds #2 in the final M-C rankings; Dire Claw and Fake Out pressure every team preview.",
  },
  {
    name: "Incineroar",
    note: "39.9% usage — Fake Out + Intimidate + Parting Shot is still the glue of doubles; holds #3, and anchored Taoka's LAIC-winning team.",
  },
  {
    name: "Kingambit",
    note: "34.6% usage — holds #4; Sucker Punch + Kowtow Cleave win condition, and it was on Raghav Malaviya's Las Vegas-winning team.",
  },
  {
    name: "Garchomp",
    note: "31.0% usage — holds #5; Mega Garchomp Z headlined Frankfurt, Brisbane, and Malaviya's Las Vegas win.",
  },
  {
    name: "Raichu",
    note: "25.8% usage — Mega Raichu Y defined the early format, and Mega Raichu X won Nice on Louis Fontvieille's rain team.",
  },
  {
    name: "Charizard",
    note: "24.3% usage — Mega Charizard Y's Drought sun remains one of the format's defining archetypes; it won Recife and Louisville back-to-back, and won Puebla too (with Mega Froslass).",
  },
  {
    name: "Basculegion",
    note: "22.4% usage — holds #8 in the final M-C rankings; its female form's Swift Swim rain sweeping won Nice alongside Mega Raichu X.",
  },
  {
    name: "Eternal Flower Floette",
    speciesName: "Floette",
    note: "20.0% usage in its Eternal Flower form — a fast Fairy-type special attacker; holds #9.",
  },
  {
    name: "Gholdengo",
    note: "18.5% usage — tied at #10; Make It Rain spread damage with Good as Gold status immunity; part of Javier Varela's Gdańsk-winning team.",
  },
  {
    name: "Salamence",
    note: "18.5% usage — Mega Salamence's Intimidate + Aerilate-boosted attacks; climbs into a tie at #10 in the final M-C rankings after winning Stuttgart.",
  },
  {
    name: "Archaludon",
    note: "17.0% usage — Electro Shot setup tank; slips to #12 in the final M-C rankings; part of both the Nice-winning rain team and Taoka's LAIC-winning team.",
  },
];

/** Where the usage percentages above come from. */
export const META_SOURCE = {
  label: "Limitless VGC — Regulation M-C rankings",
  url: "https://limitlessvgc.com",
};

/** Singles ladder staples (in-game ranked). */
export const SINGLES_PICKS: MetaPick[] = [
  { name: "Garchomp", note: "Singles ladder #1 on the in-game ranked board." },
  { name: "Primarina", note: "Bulky special attacker and terrain-adjacent pivot." },
  { name: "Charizard", note: "Mega Charizard Y sun translates to singles." },
  { name: "Corviknight", note: "Defensive pivot; Bulk Up + Power Trip tech won games in Baltimore." },
  { name: "Archaludon", note: "Electro Shot setup wall." },
  { name: "Hippowdon", note: "Sand setter for singles sand teams." },
  { name: "Gengar", note: "Fast special breaker; Mega Gengar perish-trap variants exist." },
  { name: "Scizor", note: "Priority Bullet Punch revenge killer." },
  { name: "Aegislash", note: "Stance-change mind games and King's Shield." },
  { name: "Dragonite", note: "Mega Dragonite's Multiscale bulk works in singles too." },
];

export const HONORABLE_MENTIONS =
  "Also in the mix: Mimikyu (Trick Room), Aerodactyl (speed control), Rotom (pivot), Meowscarada, Metagross, and Delphox (sun-mode attacker).";

/** Most-held items across top teams. */
export const TOP_ITEMS = [
  "Focus Sash",
  "Sitrus Berry",
  "Life Orb",
  "Leftovers",
  "Choice Scarf",
  "Light Clay",
];

export const FEATURED_TEAMS: FeaturedTeam[] = [

  {
    event: "2026 Pokémon World Championships — Masters",
    date: "August 28–30, 2026 · San Francisco",
    player: "Takuma Yamazaki",
    placement: "World Champion",
    headline:
      "Fifteen-plus years of competing without ever qualifying for Worlds — then he won the whole thing on his first appearance, on Pokémon Champions' biggest stage.",
    team: [
      {
        name: "Dragonite",
        form: "Mega Dragonite",
        ability: "Multiscale",
        item: "Dragoninite",
        nature: "Modest",
        moves: ["Dragon Pulse", "Heat Wave", "Extreme Speed", "Protect"],
      },
      {
        name: "Floette",
        form: "Mega Floette",
        ability: "Flower Veil → Fairy Aura",
        item: "Floettite",
        nature: "Timid",
        moves: ["Moonblast", "Dazzling Gleam", "Light of Ruin", "Protect"],
      },
      {
        name: "Kingambit",
        ability: "Defiant",
        item: "Chople Berry",
        nature: "Adamant",
        evs: "32 HP / 19 SpD",
        moves: ["Sucker Punch", "Kowtow Cleave", "Low Kick", "Iron Head"],
      },
      {
        name: "Basculegion",
        ability: "Adaptability",
        item: "Life Orb",
        nature: "Adamant",
        evs: "25 Spe",
        moves: ["Wave Crash", "Last Respects", "Aqua Jet", "Protect"],
      },
      {
        name: "Sneasler",
        ability: "Poison Touch",
        item: "Focus Sash",
        nature: "Jolly",
        moves: ["Close Combat", "Dire Claw", "Fake Out", "Feint"],
      },
      {
        name: "Garchomp",
        ability: "Rough Skin",
        item: "Choice Scarf",
        nature: "Adamant",
        evs: "27 Spe",
        moves: ["Dragon Claw", "Stomping Tantrum", "Earthquake", "Rock Slide"],
      },
    ],
    replicaCode: "A4RBR NN9YE",
    footnote:
      "Runner-up Hiroshi Onishi brought Mega Charizard Y sun to the final — a clash of the format's two defining Mega archetypes. Partial EV investments as reported in post-tournament coverage (both finalists revealed spreads).",
    source: {
      label: "DevonCorp: Takuma Yamazaki — The Makings of a World Champion",
      url: "https://devoncorp.press/tournament-coverage/takuma-yamazaki-the-makings-of-a-world-champion",
    },
  },

  {
    event: "2026 Indianapolis Regional Championships — Masters",
    date: "May 30, 2026 · Indianapolis",
    player: "Arsal Puri",
    placement: "Regional Champion",
    headline:
      "The first-ever Pokémon Champions Regional: Puri beat 1,000+ players and swept Wolfe Glick 2-0 in the finals with Mega Charizard + Mega Floette.",
    team: [
      {
        name: "Charizard",
        form: "Mega Charizard Y",
        item: "Charizardite Y",
        moves: ["Heat Wave", "Solar Beam", "Weather Ball", "Protect"],
      },
      {
        name: "Sinistcha",
        item: "Kasib Berry",
        moves: ["Matcha Gotcha", "Rage Powder", "Trick Room", "Protect"],
      },
      {
        name: "Floette",
        form: "Mega Floette",
        item: "Floettite",
        moves: ["Moonblast", "Dazzling Gleam", "Calm Mind", "Protect"],
      },
      {
        name: "Garchomp",
        item: "Choice Scarf",
        moves: ["Earthquake", "Rock Slide", "Stomping Tantrum", "Dragon Claw"],
      },
      {
        name: "Incineroar",
        item: "Sitrus Berry",
        moves: ["Fake Out", "Flare Blitz", "Throat Chop", "Parting Shot"],
      },
      {
        name: "Venusaur",
        item: "Focus Sash",
        moves: ["Sleep Powder", "Sludge Bomb", "Earth Power", "Protect"],
      },
    ],
    replicaCode: "7UWGKDSYDT",
    footnote:
      "Wolfe Glick's finals run featured an inventive Mega Steelix + Sharp Beak Talonflame team that troubled the whole field.",
    source: {
      label: "Insider Gaming: The first Pokémon Champions VGC team to win a Regional",
      url: "https://insider-gaming.com/the-first-pokemon-champions-vgc-team-to-win-a-regional/",
    },
  },
];

export const PLAYERS_TO_WATCH: PlayerToWatch[] = [
  {
    name: "Wolfe Glick",
    tagline: "All-time #1 · 918 pts · $91,500 earned",
    bio: "Limitless VGC's all-time points leader and top earner — the 2016 World Champion whose teams and meta reads still shape every format. 15th at Baltimore (Sept 2026) with Incineroar / Sneasler / Gholdengo / Gardevoir / Salamence / Indeedee-F.",
    socials: {
      x: "https://x.com/WolfeyGlick",
      youtube: "https://www.youtube.com/@WolfeyVGC",
    },
  },
  {
    name: "Eric Rios",
    tagline: "All-time #2 · 5x Regional Champion",
    bio: "Went a perfect 17-0 to win Frankfurt (Sept 2026, 1,129 players) — the first Regulation M-C European Regional — with Mega Garchomp Z and Mega Raichu Y. That was his fifth Regional title.",
  },
  {
    name: "Paul Chua",
    tagline: "All-time #4 · 647 pts · $65,000 earned",
    bio: "One of the most consistent competitors in VGC history — top-4 all-time in both points and career earnings.",
  },
  {
    name: "Joseph Ugarte",
    tagline: "All-time #3 · 652 pts · Baltimore & Louisville Regional Champion",
    bio: "Won the first Regulation M-C official event over 1,081 trainers with sand + Psychic Terrain, then won Louisville back-to-back for his fourth Regional title, and regularly breaks down his own tournament runs on his channel.",
    socials: {
      x: "https://x.com/JoeUX9",
      youtube: "https://www.youtube.com/@joeux9",
    },
  },
  {
    name: "Alex Gómez Berna",
    tagline: "All-time #5 · 635 pts",
    bio: "Spain's top-ranked VGC competitor and a fixture of European top cuts.",
  },
  {
    name: "Eduardo Cunha",
    tagline: "All-time #7 · 513 pts · Nice Regional finalist",
    bio: "Took 2nd at Nice (Oct 2026) with a Perish Song core of Primarina + Mega Gengar alongside Mega Garchomp Z, falling to Louis Fontvieille's rain team in the final.",
  },
  {
    name: "Marco Hemantha Kaludura Silva",
    tagline: "#2 all-time earnings · $83,500",
    bio: "The second-highest earner in VGC history (524 all-time points) — a threat at every International he enters.",
  },
  {
    name: "Brady Smith",
    tagline: "Baltimore 3rd · 2x Regional Champion",
    bio: "Took 3rd at Baltimore (Sept 2026), the first Regulation M-C event, and owns Regional titles from Memphis 2017 and Daytona Beach 2019 — 262 career points and $18,250 earned on Limitless VGC.",
  },
  {
    name: "Justin Tang",
    tagline: "3x Regional Champion · 434 pts",
    bio: "Won Knoxville on his tournament debut in 2023, then Fort Wayne the same year and San Antonio in 2025. 14th at Worlds 2026 and a fixture of North American top cuts ever since.",
  },
  {
    name: "Giuseppe Musicco",
    tagline: "Frankfurt Top 8 · EUIC 9th",
    bio: "One of Europe's most consistent top-cut players — 8th at Frankfurt (Sept 2026), 9th at EUIC 2026, Top 4 at Lille 2025, and Top 16 at the 2025 World Championships.",
  },
  {
    name: "Théotime Massaut",
    tagline: "LAIC semifinalist · Gdańsk finalist",
    bio: "France's rising star — 4th at the 2026 Latin America International, 2nd at Gdańsk, Top 16 at the 2025 Worlds, and winner of the Victory Road September Challenge #2 heading into the fall season.",
  },
  {
    name: "Blaik Thompson",
    tagline: "Baltimore Top 4",
    bio: "Broke out with 4th at Baltimore (Sept 2026), the first Regulation M-C event — falling to eventual champion Joseph Ugarte in the semifinals.",
  },
  {
    name: "Dorian Kang",
    tagline: "Baltimore Top 16",
    bio: "Canada's Dorian Kang finished 9th at Baltimore (Sept 2026) and Top 8 at the Victory Road September Challenge — one of the new faces of the M-C format.",
  },
  {
    name: "Sebastian Liu Li",
    tagline: "Frankfurt finalist",
    bio: "The Netherlands' Sebastian Liu Li took 2nd at Frankfurt (Sept 2026), pushing Eric Rios to three games in the final of Europe's first Regulation M-C event.",
  },
];

/** Hand-verified ranking snapshot behind PLAYERS_TO_WATCH (Limitless VGC). */
export const PLAYER_RANKINGS_SOURCE = {
  label: "Limitless VGC — player rankings",
  url: "https://limitlessvgc.com",
};

/** Upcoming Championship Series events, snapshotted from the official
 *  Pokémon event finder (static list — see EVENT_FINDER_URL for the live schedule). */
export interface UpcomingTournament {
  /** Anchor id, e.g. "tourn-louisville" — must match the event id in lib/data/events.ts. */
  id: string;
  name: string;
  dates: string;
  kind: "Regional" | "Special" | "International";
  /** Notable players expected — names link to their profile when one exists. */
  playersToWatch?: { name: string; note: string }[];
  /** Storyline angles for this event. */
  storylines?: string[];
  /** Where to watch the broadcast. */
  broadcast?: string;
}

/** Anchor id for a player's profile card on the Champions page. */
export function playerAnchor(name: string): string {
  return `player-${name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`;
}

/** Names that have a full profile card in PLAYERS_TO_WATCH. */
export function hasPlayerProfile(name: string): boolean {
  return PLAYERS_TO_WATCH.some((p) => p.name === name);
}

export const EVENT_FINDER_URL = "https://championships.pokemon.com/en-us/events";

export const UPCOMING_TOURNAMENTS: UpcomingTournament[] = [
  // ---- 2027 season, announced on the official event finder (checked Oct 2026) ----
  { id: "tourn-atlanta", name: "Atlanta Regional Championships", dates: "Jan 15–17", kind: "Regional" },
  { id: "tourn-sydney", name: "Sydney Regional Championships", dates: "Jan 16–17", kind: "Regional" },
  { id: "tourn-merida", name: "Mérida Regional Championships", dates: "Jan 23–24", kind: "Regional" },
  { id: "tourn-birmingham", name: "Birmingham Regional Championships", dates: "Jan 30–31", kind: "Regional" },
  { id: "tourn-auckland", name: "Auckland Special Championships", dates: "Jan 30–31", kind: "Special" },
  { id: "tourn-seattle", name: "Seattle Regional Championships", dates: "Feb 5–7", kind: "Regional" },
  { id: "tourn-euic", name: "Europe International Championships", dates: "Feb 19–21", kind: "International" },
  { id: "tourn-san-antonio", name: "San Antonio Regional Championships", dates: "Feb 26–28", kind: "Regional" },
  { id: "tourn-johannesburg", name: "Johannesburg Special Championships", dates: "Feb 27–28", kind: "Special" },
  { id: "tourn-santiago", name: "Santiago Regional Championships", dates: "Feb 27–28", kind: "Regional" },
  { id: "tourn-rio-de-janeiro", name: "Rio de Janeiro Regional Championships", dates: "Mar 6–7", kind: "Regional" },
  { id: "tourn-toronto", name: "Toronto Regional Championships", dates: "Apr 2–4", kind: "Regional" },
  { id: "tourn-monterrey", name: "Monterrey Regional Championships", dates: "Apr 10–11", kind: "Regional" },
  { id: "tourn-lisbon", name: "Lisbon Special Championships", dates: "Apr 10–11", kind: "Special" },
  { id: "tourn-milwaukee", name: "Milwaukee Regional Championships", dates: "Apr 16–18", kind: "Regional" },
  { id: "tourn-lima", name: "Lima Special Championships", dates: "Apr 24–25", kind: "Special" },
  { id: "tourn-prague", name: "Prague Regional Championships", dates: "May 8–9", kind: "Regional" },
  { id: "tourn-porto-alegre", name: "Porto Alegre Regional Championships", dates: "May 8–9", kind: "Regional" },
  { id: "tourn-utrecht", name: "Utrecht Regional Championships", dates: "May 22–23", kind: "Regional" },
  { id: "tourn-san-diego", name: "San Diego Regional Championships", dates: "May 28–30", kind: "Regional" },
  { id: "tourn-melbourne", name: "Melbourne Regional Championships", dates: "May 29–30", kind: "Regional" },
  { id: "tourn-bologna", name: "Bologna Special Championships", dates: "Jun 5–6", kind: "Special" },
  { id: "tourn-naic", name: "North America International Championships", dates: "Jun 18–20", kind: "International" },
];

/** Completed tournament results — newest first. Populated by the weekly meta check. */
export interface TournamentResult {
  name: string;
  dates: string;
  kind: "Regional" | "Special" | "International";
  winner: string;
  /** Winner's key Pokémon, e.g. "Mega Salamence + Mega Tyranitar". */
  winningTeam?: string;
  runnerUp?: string;
  /**
   * Pick'em key — set to the tournament's UPCOMING_TOURNAMENTS `id`
   * (e.g. "tourn-louisville") when the result is recorded, so existing
   * picks keep scoring after the event leaves the upcoming list.
   * The weekly meta check must set this when it moves an event here.
   */
  pickKey?: string;
  /** Full winning team (abilities, items, natures, moves) — shown expandable. */
  team?: TeamMon[];
}

export const TOURNAMENT_RESULTS: TournamentResult[] = [
  {
    name: "Las Vegas Regional Championships",
    dates: "Dec 4–6, 2026",
    kind: "Regional",
    winner: "Raghav Malaviya",
    winningTeam: "Mega Garchomp Z + Mega Delphox",
    runnerUp: "Ian Holdeman",
    pickKey: "tourn-las-vegas",
    team: [
      {
        name: "Kingambit",
        ability: "Defiant",
        item: "Life Orb",
        nature: "Adamant",
        moves: ["Kowtow Cleave", "Iron Head", "Low Kick", "Sucker Punch"],
      },
      {
        name: "Garchomp",
        form: "Mega Garchomp Z",
        ability: "Rough Skin",
        item: "Garchompite Z",
        nature: "Modest",
        moves: ["Earth Power", "Power Gem", "Draco Meteor", "Protect"],
      },
      {
        name: "Farigiraf",
        ability: "Armor Tail",
        item: "Sitrus Berry",
        nature: "Sassy",
        moves: ["Psychic", "Trick Room", "Helping Hand", "Protect"],
      },
      {
        name: "Torkoal",
        ability: "Drought",
        item: "Charcoal",
        nature: "Quiet",
        moves: ["Eruption", "Weather Ball", "Heat Wave", "Protect"],
      },
      {
        name: "Delphox",
        form: "Mega Delphox",
        ability: "Blaze",
        item: "Delphoxite",
        nature: "Timid",
        moves: ["Heat Wave", "Nasty Plot", "Psychic", "Protect"],
      },
      {
        name: "Venusaur",
        ability: "Chlorophyll",
        item: "Focus Sash",
        nature: "Modest",
        moves: ["Sleep Powder", "Sludge Bomb", "Leaf Storm", "Protect"],
      },
    ],
  },
  {
    name: "Stuttgart Regional Championships",
    dates: "Nov 28–29, 2026",
    kind: "Regional",
    winner: "Koen van Cann",
    winningTeam: "Mega Salamence + Mega Raichu Y",
    runnerUp: "Frederik Nielsen",
    pickKey: "tourn-stuttgart",
    team: [
      {
        name: "Sneasler",
        ability: "Unburden",
        item: "Grassy Seed",
        nature: "Adamant",
        moves: ["Protect", "Dire Claw", "Close Combat", "Acrobatics"],
      },
      {
        name: "Salamence",
        form: "Mega Salamence",
        ability: "Intimidate",
        item: "Salamencite",
        nature: "Timid",
        moves: ["Protect", "Hyper Voice", "Draco Meteor", "Tailwind"],
      },
      {
        name: "Raichu",
        form: "Mega Raichu Y",
        ability: "Lightning Rod",
        item: "Raichunite Y",
        nature: "Timid",
        moves: ["Protect", "Zap Cannon", "Focus Blast", "Fake Out"],
      },
      {
        name: "Rillaboom",
        ability: "Grassy Surge",
        item: "Miracle Seed",
        nature: "Adamant",
        moves: ["Wood Hammer", "U-turn", "Grassy Glide", "Fake Out"],
      },
      {
        name: "Kingambit",
        ability: "Defiant",
        item: "Life Orb",
        nature: "Adamant",
        moves: ["Protect", "Kowtow Cleave", "Sucker Punch", "Swords Dance"],
      },
      {
        name: "Arcanine",
        form: "Hisuian Arcanine",
        ability: "Rock Head",
        item: "Focus Sash",
        nature: "Jolly",
        moves: ["Protect", "Flare Blitz", "Head Smash", "Extreme Speed"],
      },
    ],
  },
  {
    name: "Latin America International Championships",
    dates: "Nov 20–22, 2026",
    kind: "International",
    winner: "Masahiro Taoka",
    winningTeam: "Mega Gengar + Mega Swampert",
    runnerUp: "Emilio Forbes",
    pickKey: "tourn-laic",
    team: [
      {
        name: "Swampert",
        form: "Mega Swampert",
        ability: "Torrent",
        item: "Swampertite",
        nature: "Adamant",
        moves: ["Wave Crash", "High Horsepower", "Ice Punch", "Protect"],
      },
      {
        name: "Archaludon",
        ability: "Stamina",
        item: "Leftovers",
        nature: "Calm",
        moves: ["Draco Meteor", "Electro Shot", "Snarl", "Protect"],
      },
      {
        name: "Politoed",
        ability: "Drizzle",
        item: "Sitrus Berry",
        nature: "Bold",
        moves: ["Weather Ball", "Perish Song", "Hypnosis", "Protect"],
      },
      {
        name: "Incineroar",
        ability: "Intimidate",
        item: "Chople Berry",
        nature: "Relaxed",
        moves: ["Flare Blitz", "Parting Shot", "Fake Out", "Protect"],
      },
      {
        name: "Rillaboom",
        ability: "Grassy Surge",
        item: "Occa Berry",
        nature: "Relaxed",
        moves: ["Grassy Glide", "U-turn", "Fake Out", "Protect"],
      },
      {
        name: "Gengar",
        form: "Mega Gengar",
        ability: "Cursed Body",
        item: "Gengarite",
        nature: "Modest",
        moves: ["Shadow Ball", "Sludge Bomb", "Perish Song", "Protect"],
      },
    ],
  },
  {
    name: "Buenos Aires Special Championships",
    dates: "Nov 14–15, 2026",
    kind: "Special",
    winner: "Ezequiel Bustamante",
    winningTeam: "Mega Raichu Y + Mega Baxcalibur",
    runnerUp: "Bruno Quiroga",
    pickKey: "tourn-buenos-aires",
  },
  {
    name: "Gdańsk Regional Championships",
    dates: "Oct 31 – Nov 1, 2026",
    kind: "Regional",
    winner: "Javier Varela",
    winningTeam: "Mega Tyranitar + Mega Staraptor",
    runnerUp: "Jude Gerard Lee Wei Cong",
    pickKey: "tourn-gdansk",
    team: [
      {
        name: "Gholdengo",
        ability: "Good as Gold",
        item: "Life Orb",
        nature: "Modest",
        moves: ["Shadow Ball", "Make It Rain", "Nasty Plot", "Protect"],
      },
      {
        name: "Excadrill",
        ability: "Sand Rush",
        item: "Focus Sash",
        nature: "Adamant",
        moves: ["High Horsepower", "Iron Head", "Rock Slide", "Protect"],
      },
      {
        name: "Tyranitar",
        form: "Mega Tyranitar",
        ability: "Sand Stream",
        item: "Tyranitarite",
        nature: "Jolly",
        moves: ["Rock Slide", "Knock Off", "Dragon Dance", "Protect"],
      },
      {
        name: "Staraptor",
        form: "Mega Staraptor",
        ability: "Intimidate",
        item: "Staraptite",
        nature: "Jolly",
        moves: ["Brave Bird", "Close Combat", "Tailwind", "Protect"],
      },
      {
        name: "Sinistcha",
        ability: "Hospitality",
        item: "Rocky Helmet",
        nature: "Bold",
        moves: ["Matcha Gotcha", "Strength Sap", "Rage Powder", "Protect"],
      },
      {
        name: "Milotic",
        ability: "Competitive",
        item: "Sitrus Berry",
        nature: "Calm",
        moves: ["Scald", "Ice Beam", "Icy Wind", "Protect"],
      },
    ],
  },
  {
    name: "Puebla Regional Championships",
    dates: "Oct 24–25, 2026",
    kind: "Regional",
    winner: "Kyle Livinghouse",
    winningTeam: "Mega Charizard Y + Mega Froslass",
    runnerUp: "Renzo Navarro",
    pickKey: "tourn-puebla",
  },
  {
    name: "Nice Regional Championships",
    dates: "Oct 17–18, 2026",
    kind: "Regional",
    winner: "Louis Fontvieille",
    winningTeam: "Mega Raichu X + Mega Golisopod",
    runnerUp: "Eduardo Cunha",
    pickKey: "tourn-nice",
    team: [
      {
        name: "Raichu",
        form: "Mega Raichu X",
        ability: "Lightning Rod",
        item: "Raichunite X",
        nature: "Jolly",
        moves: ["Volt Tackle", "Volt Switch", "Feint", "Fake Out"],
      },
      {
        name: "Golisopod",
        form: "Mega Golisopod",
        ability: "Emergency Exit",
        item: "Golisopite",
        nature: "Adamant",
        moves: ["Leech Life", "Iron Head", "Sucker Punch", "Protect"],
      },
      {
        name: "Archaludon",
        ability: "Stamina",
        item: "Leftovers",
        nature: "Calm",
        moves: ["Electro Shot", "Dragon Pulse", "Snarl", "Protect"],
      },
      {
        name: "Pelipper",
        ability: "Drizzle",
        item: "Damp Rock",
        nature: "Bold",
        moves: ["Weather Ball", "Hurricane", "Wide Guard", "Helping Hand"],
      },
      {
        name: "Basculegion",
        ability: "Swift Swim",
        item: "Focus Sash",
        nature: "Modest",
        moves: ["Muddy Water", "Shadow Ball", "Ice Beam", "Protect"],
      },
      {
        name: "Sneasler",
        ability: "Unburden",
        item: "Electric Seed",
        nature: "Adamant",
        moves: ["Poison Jab", "Close Combat", "Swords Dance", "Protect"],
      },
    ],
  },
  {
    name: "Louisville Regional Championships",
    dates: "Oct 9–11, 2026",
    kind: "Regional",
    winner: "Joseph Ugarte",
    winningTeam: "Mega Charizard Y",
    runnerUp: "Andrew Figueras",
    pickKey: "tourn-louisville",
  },
  {
    name: "Recife Regional Championships",
    dates: "Oct 3–4, 2026",
    kind: "Regional",
    winner: "Juan Salerno",
    winningTeam: "Mega Charizard Y",
    runnerUp: "Luciano Begot",
    pickKey: "tourn-recife",
  },
  {
    name: "Frankfurt Regional Championships",
    dates: "Sept 26–27, 2026",
    kind: "Regional",
    winner: "Eric Rios",
    winningTeam: "Mega Garchomp Z + Mega Raichu Y",
    team: [
      {
        name: "Gholdengo",
        ability: "Good as Gold",
        item: "Life Orb",
        nature: "Modest",
        moves: ["Protect", "Shadow Ball", "Nasty Plot", "Make It Rain"],
      },
      {
        name: "Volcarona",
        ability: "Flame Body",
        item: "Rocky Helmet",
        nature: "Timid",
        moves: ["Overheat", "Struggle Bug", "Rage Powder", "Tailwind"],
      },
      {
        name: "Garchomp",
        form: "Mega Garchomp Z",
        ability: "Rough Skin",
        item: "Garchompite Z",
        nature: "Modest",
        moves: ["Dragon Pulse", "Earth Power", "Power Gem", "Protect"],
      },
      {
        name: "Incineroar",
        ability: "Intimidate",
        item: "Sitrus Berry",
        nature: "Impish",
        moves: ["Parting Shot", "Fake Out", "Flare Blitz", "Darkest Lariat"],
      },
      {
        name: "Rillaboom",
        ability: "Grassy Surge",
        item: "Miracle Seed",
        nature: "Adamant",
        moves: ["Grassy Glide", "Wood Hammer", "Fake Out", "U-turn"],
      },
      {
        name: "Raichu",
        form: "Mega Raichu Y",
        ability: "Lightning Rod",
        item: "Raichunite Y",
        nature: "Timid",
        moves: ["Zap Cannon", "Focus Blast", "Fake Out", "Protect"],
      },
    ],
  },
  {
    name: "Baltimore Regional Championships",
    dates: "Sept 19–20, 2026",
    kind: "Regional",
    winner: "Joseph Ugarte",
    winningTeam: "Mega Salamence + Mega Tyranitar",
    team: [
      {
        name: "Excadrill",
        ability: "Sand Rush",
        item: "Focus Sash",
        nature: "Jolly",
        moves: ["Iron Head", "High Horsepower", "Rock Slide", "Protect"],
      },
      {
        name: "Salamence",
        form: "Mega Salamence",
        ability: "Intimidate → Aerilate",
        item: "Salamencite",
        nature: "Timid",
        moves: ["Hyper Voice", "Draco Meteor", "Flamethrower", "Protect"],
      },
      {
        name: "Indeedee",
        ability: "Psychic Surge",
        item: "Choice Scarf",
        nature: "Modest",
        moves: ["Expanding Force", "Mystical Fire", "Trick", "Protect"],
      },
      {
        name: "Tyranitar",
        form: "Mega Tyranitar",
        ability: "Sand Stream",
        item: "Tyranitarite",
        nature: "Jolly",
        moves: ["Rock Slide", "Knock Off", "Low Kick", "Protect"],
      },
      {
        name: "Corviknight",
        ability: "Mirror Armor",
        item: "Psychic Seed",
        nature: "Careful",
        moves: ["Brave Bird", "Power Trip", "Bulk Up", "Roost"],
      },
      {
        name: "Sneasler",
        ability: "Unburden",
        item: "White Herb",
        nature: "Adamant",
        moves: ["Close Combat", "Dire Claw", "Coaching", "Protect"],
      },
    ],
  },
];

export const FOLLOW_THE_SCENE: FollowLink[] = [
  {
    label: "Victory Road VGC",
    handle: "@VGCVictoryRoad",
    url: "https://x.com/VGCVictoryRoad",
    note: "The longtime home of competitive Pokémon VGC coverage, standings, and event results.",
  },
  {
    label: "Play! Pokémon",
    handle: "@playpokemon",
    url: "https://x.com/playpokemon",
    note: "Official Play! Pokémon account — event news, broadcasts, and Championship Series updates.",
  },
];

// ---- Name → Pokédex number resolution ----
const nameToId = new Map<string, number>(
  getAllSpecies().map((s) => [s.name.toLowerCase(), s.id])
);

/** Pokédex number for a species name. Unmatched names are dropped. */
export function resolveSpeciesId(name: string): number | undefined {
  return nameToId.get(name.toLowerCase());
}

/** Sprite + id for rendering meta picks and team members. */
export function getSpeciesCard(name: string) {
  const species = getAllSpecies().find(
    (s) => s.name.toLowerCase() === name.toLowerCase()
  );
  return species
    ? { id: species.id, name: species.name, sprite: species.sprites.regular }
    : undefined;
}
