"use client";

import { useState } from "react";
import { getSpeciesById, searchSpecies, type SpeciesIndex } from "@/lib/pokedex";
import { SpeciesPicker } from "../_components/species-picker";
import { EVOptimizer } from "./_components/ev-optimizer";
import { TeraAdvisor } from "./_components/tera-advisor";
import { MoveCoverageRanker } from "./_components/move-coverage";
import { PopularSets } from "./_components/popular-sets";
import { SpeedTiers } from "./_components/speed-tiers";

type Section = "ev" | "tera" | "moves" | "sets" | "speed";

const SECTIONS: { key: Section; label: string; blurb: string }[] = [
  {
    key: "ev",
    label: "EV Survival",
    blurb:
      "How much bulk to survive that hit? Searches every HP/Def EV split for the cheapest spread that lives — 1 hit and 2 hits.",
  },
  {
    key: "tera",
    label: "Tera Advisor",
    blurb:
      "Which Tera type for your Pokémon? All 19 ranked by weaknesses removed, resists gained, and STAB — with the full type-chart breakdown.",
  },
  {
    key: "moves",
    label: "Move Coverage",
    blurb:
      "Every damaging move your Pokémon learns, ranked by super-effective coverage against the 12 meta staples — plus the best 4-move combo.",
  },
  {
    key: "sets",
    label: "Popular Sets",
    blurb:
      "Search any Pokémon and see the items, moves, abilities, and natures real tournament teams run — with usage percentages.",
  },
  {
    key: "speed",
    label: "Speed Tiers",
    blurb:
      "Who outspeeds whom — the 12 meta staples sorted by real Speed stats, with Scarf, Tailwind, paralysis, and Swift Swim toggles.",
  },
];

function initialSection(): Section {
  if (typeof window === "undefined") return "ev";
  const s = new URLSearchParams(window.location.search).get("section");
  return s === "tera" || s === "moves" || s === "sets" || s === "speed" ? s : "ev";
}

export default function PokemonWorkshop() {
  const [section, setSection] = useState<Section>(initialSection);
  // One shared pick drives the whole workshop: the EV defender, the Tera
  // subject, the move-coverage subject, and the popular-sets lookup.
  const [mon, setMon] = useState<SpeciesIndex | null>(null);
  const [formName, setFormName] = useState<string | null>(null);

  const pickMon = (s: SpeciesIndex, form: string | null = null) => {
    setMon(s);
    setFormName(form);
  };

  // Popular Sets searches by name — resolve the name back to a species so
  // every other section follows along.
  const handleNameSearched = (name: string) => {
    const q = name.trim().toLowerCase();
    if (!q) return;
    const results = searchSpecies(name.trim());
    const match =
      results.find((r) => r.name.toLowerCase() === q) ?? results[0] ?? null;
    if (match && match.id !== mon?.id) pickMon(match);
  };

  const active = SECTIONS.find((s) => s.key === section) ?? SECTIONS[0];
  // The EV optimizer needs a defender even before the first pick — it used
  // to default to Incineroar, so keep that as the fallback.
  const defender = mon ?? getSpeciesById(727) ?? null;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Pokémon Workshop</h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">
        Pick one Pokémon and put it through every tuning tool — EV survival,
        Tera types, move coverage, and the sets real teams run. Speed tiers
        live here too.
      </p>

      <div className="mt-6 max-w-md">
        <SpeciesPicker
          onPick={(s) => pickMon(s)}
          placeholder="Search for your Pokémon…"
          label="Workshop Pokémon"
        />
        {mon && (
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Now tuning:{" "}
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {formName ?? mon.name}
            </span>{" "}
            — every section below follows this pick.
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Workshop tools">
        {SECTIONS.map((s) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            aria-selected={section === s.key}
            onClick={() => setSection(s.key)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              section === s.key
                ? "bg-emerald-500 text-white shadow-sm"
                : "bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{active.blurb}</p>

      {/* All sections stay mounted so switching never loses your setup. */}
      <div className="mt-6">
        <div hidden={section !== "ev"}>
          <EVOptimizer defender={defender} onDefenderChange={(s) => s && pickMon(s)} />
        </div>
        <div hidden={section !== "tera"}>
          <TeraAdvisor mon={mon} formName={formName} onPickMon={pickMon} />
        </div>
        <div hidden={section !== "moves"}>
          <MoveCoverageRanker mon={mon} onPickMon={(s) => pickMon(s)} />
        </div>
        <div hidden={section !== "sets"}>
          <PopularSets externalName={mon?.name ?? null} onNameSearched={handleNameSearched} />
        </div>
        <div hidden={section !== "speed"}>
          <SpeedTiers />
        </div>
      </div>
    </div>
  );
}
