"use client";

import { useState } from "react";
import { CounterFinder } from "./_components/counter-finder";
import { MetaMatchups } from "./_components/meta-matchups";
import { LeadMatchups } from "./_components/lead-matchups";

type Mode = "counter" | "matrix" | "leads";

const MODES: { key: Mode; label: string; blurb: string }[] = [
  {
    key: "counter",
    label: "Counter Finder",
    blurb:
      "Pick a meta threat (forms included) and get ranked type-based answers — who resists it and hits back super-effectively.",
  },
  {
    key: "matrix",
    label: "Matchup Matrix",
    blurb:
      "The 12 most-used Regulation M-C Pokémon in a 12×12 grid — who holds the type edge, cell by cell.",
  },
  {
    key: "leads",
    label: "Lead Matchups",
    blurb:
      "Your 2 leads vs their 2 leads — type verdicts for every pairing, speed notes, and which lead to open with.",
  },
];

function initialMode(): Mode {
  if (typeof window === "undefined") return "counter";
  const m = new URLSearchParams(window.location.search).get("mode");
  return m === "matrix" || m === "leads" ? m : "counter";
}

export default function MatchupLab() {
  const [mode, setMode] = useState<Mode>(initialMode);
  const active = MODES.find((m) => m.key === mode) ?? MODES[0];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Matchup Lab</h1>
      <p className="mt-2 max-w-3xl text-slate-500 dark:text-slate-400">
        Every head-to-head matchup tool in one place. Switch modes below —
        each keeps its own picks while you bounce between them.
      </p>

      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Matchup tools">
        {MODES.map((m) => (
          <button
            key={m.key}
            type="button"
            role="tab"
            aria-selected={mode === m.key}
            onClick={() => setMode(m.key)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              mode === m.key
                ? "bg-emerald-500 text-white shadow-sm"
                : "bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{active.blurb}</p>

      {/* All three stay mounted so switching modes never loses your picks. */}
      <div className="mt-6">
        <div hidden={mode !== "counter"}>
          <CounterFinder />
        </div>
        <div hidden={mode !== "matrix"}>
          <MetaMatchups />
        </div>
        <div hidden={mode !== "leads"}>
          <LeadMatchups />
        </div>
      </div>
    </div>
  );
}
