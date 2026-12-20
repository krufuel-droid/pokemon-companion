import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllSpecies } from "@/lib/pokedex";
import { MOVES } from "@/lib/data/moves";
import { GUIDES } from "@/lib/data/guides";

const STATIC_PATHS = [
  "",
  "/pokedex",
  "/moves",
  "/abilities",
  "/items",
  "/tools",
  "/guides",
  "/news",
  "/events",
  "/champions",
  "/community",
  "/compare",
  "/feedback",
  "/achievements",
  "/nuzlocke",
  "/shiny-hunts",
  "/collection",
  "/binder",
  "/trainers",
];

const TOOL_SLUGS = [
  "breeding",
  "card-database",
  "catch-rate",
  "complete-my-core",
  "counter-finder",
  "coverage",
  "cry-quiz",
  "damage-calc",
  "damage-calculator",
  "deck-builder",
  "draft-assistant",
  "ev-optimizer",
  "event-calendar",
  "gym-run",
  "lead-matchups",
  "marks",
  "meta-matchups",
  "meta-trends",
  "move-coverage",
  "mystery-gifts",
  "nuzlocke-encounters",
  "player-tracker",
  "popular-sets",
  "potd-archive",
  "quiz",
  "raid-counters",
  "randomizer",
  "rental-teams",
  "sandwich-builder",
  "sandwiches",
  "saved-calcs",
  "shiny-odds",
  "speed-tiers",
  "sprite-duel",
  "tcg-collection",
  "team-archetype",
  "team-builder",
  "team-coverage",
  "team-weakness",
  "tera-advisor",
  "tournament-prep",
  "type-chart",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of STATIC_PATHS) {
    entries.push({
      url: `${SITE_URL}${path}`,
      changeFrequency: path === "" ? "daily" : "weekly",
      priority: path === "" ? 1 : 0.8,
    });
  }

  for (const slug of TOOL_SLUGS) {
    entries.push({
      url: `${SITE_URL}/tools/${slug}`,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  for (const guide of GUIDES) {
    entries.push({
      url: `${SITE_URL}/guides/${guide.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const species of getAllSpecies()) {
    entries.push({
      url: `${SITE_URL}/pokedex/${species.id}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const move of MOVES) {
    entries.push({
      url: `${SITE_URL}/moves/${move.id}`,
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}
