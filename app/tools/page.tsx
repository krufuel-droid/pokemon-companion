"use client";

import { useEffect } from "react";
import Link from "next/link";

interface Tool {
  href: string;
  title: string;
  desc: string;
}

const CALCULATORS: Tool[] = [
  {
    href: "/tools/damage-calc",
    title: "Damage Calculator",
    desc: "Pick real attacker and defender Pokémon — stats, typing, and STAB auto-fill. 16-roll min/max damage with KO odds.",
  },
  {
    href: "/tools/damage-calculator",
    title: "Advanced Damage Calc",
    desc: "Manual-entry damage calc with crits, burn, weather, and full stat overrides.",
  },
  {
    href: "/tools/catch-rate",
    title: "Catch Rate Calculator",
    desc: "Gen V+ capture odds from HP, base catch rate, ball choice, and status condition.",
  },
  {
    href: "/tools/shiny-odds",
    title: "Shiny Odds Calculator",
    desc: "Combine a Pokémon's spawn rate with your hunting method for the true shiny odds per encounter.",
  },
  {
    href: "/tools/saved-calcs",
    title: "Saved Calculations",
    desc: "Save your damage-calc setups under a name and reload them anytime — no re-entering everything.",
  },
];

const TEAM_TOOLS: Tool[] = [
  {
    href: "/tools/team-builder",
    title: "Team Builder",
    desc: "Draft a 6-Pokémon team with full sets, then dig into the built-in deep dives — weakness and coverage checks, move coverage, team archetype, and partner suggestions. Save teams, share them with a link, or send a full-set rental link.",
  },
  {
    href: "/tools/matchup-lab",
    title: "Matchup Lab",
    desc: "Three matchup tools in one: Counter Finder ranks answers to a meta threat, the Matchup Matrix grades the 12 meta staples head-to-head, and Lead Matchups scores your opening pair against theirs.",
  },
  {
    href: "/tools/pokemon-workshop",
    title: "Pokémon Workshop",
    desc: "One Pokémon, every tuning tool: EV survival spreads, Tera type rankings, move coverage, the sets real tournament teams run, and speed tiers.",
  },
  {
    href: "/tools/meta-trends",
    title: "Meta Trends",
    desc: "Which Pokémon are rising and falling across tournaments — usage swings from the earliest to the latest archived event.",
  },
  {
    href: "/tools/tournament-prep",
    title: "Tournament Prep Mode",
    desc: "Pick your event, import your team, get a threat report against the meta — and print a cheat sheet for the venue.",
  },
  {
    href: "/tools/draft-assistant",
    title: "Draft League Assistant",
    desc: "Track your draft-league picks as they happen, see what's taken, and get next-pick suggestions that patch your weaknesses.",
  },
];

const PLAYTHROUGH: Tool[] = [
  {
    href: "/tools/breeding",
    title: "Breeding Compatibility",
    desc: "Check whether two Pokémon can breed by egg group — and see the egg moves their offspring could inherit.",
  },
  {
    href: "/tools/randomizer",
    title: "Team Randomizer",
    desc: "Pick a game and get a balanced team of early-route Pokémon for your next playthrough — viable picks spread across types.",
  },
  {
    href: "/tools/gym-run",
    title: "Gym Run Tracker",
    desc: "Pick a game and log its gyms, trials, and titans in order — your team, results, and notes, with a progress bar toward your next achievement.",
  },
  {
    href: "/tools/nuzlocke-encounters",
    title: "Nuzlocke Encounters",
    desc: "Pick a game and location to see every wild encounter — levels, rates, and conditions — for planning that first-encounter-per-area catch.",
  },
];

const REFERENCE: Tool[] = [
  {
    href: "/tools/type-chart",
    title: "Type Chart",
    desc: "Every type matchup in the game — quick lookup for any attack vs. defense, plus the full 18×18 grid.",
  },
  {
    href: "/tools/sandwiches",
    title: "Sandwich Guide",
    desc: "Every sandwich recipe sorted by what it does — shiny hunting, breeding, raids, and more.",
  },
  {
    href: "/tools/sandwich-builder",
    title: "Sandwich Builder",
    desc: "Build a custom Scarlet/Violet sandwich from real ingredients, preview its exact meal powers, and save your favorites.",
  },
  {
    href: "/tools/mystery-gifts",
    title: "Mystery Gift Tracker",
    desc: "Active Mystery Gift codes and distributions for Z-A and Scarlet/Violet — tap a code to copy it.",
  },
  {
    href: "/tools/raid-counters",
    title: "Tera Raid Counters",
    desc: "Best builds for the current 7-star raid events, plus raid fundamentals.",
  },
  {
    href: "/events",
    title: "Events Calendar",
    desc: "Tera raids, Mystery Gifts, distributions, and tournaments on a real calendar — with end dates so nothing slips by.",
  },
];

const FUN: Tool[] = [
  {
    href: "/tools/quiz",
    title: "Who's That Pokémon?",
    desc: "Name the silhouette — build your streak and earn quiz achievements.",
  },
  {
    href: "/tools/cry-quiz",
    title: "Cry Quiz",
    desc: "Hear a cry and name that Pokémon — the audio sequel to Who's That Pokémon?",
  },
  {
    href: "/tools/potd-archive",
    title: "Pokémon of the Day Archive",
    desc: "A calendar of past Pokémon-of-the-Day picks — browse by month, tap any day to visit that Pokémon's page.",
  },
  {
    href: "/tools/sprite-duel",
    title: "Sprite Duel Pokémon",
    desc: "A real-rules Pokémon TCG duel on a playmat, in the style of the old handheld games — play a card and its sprite stands on it. 60-card decks, prizes, evolution, deck building, and famous Top Decks.",
  },
];

const TRACKERS: Tool[] = [
  {
    href: "/tools/marks",
    title: "Mark Tracker",
    desc: "Check off all 50 obtainable marks in Scarlet & Violet — wild, weather, time-of-day, and special marks.",
  },
  {
    href: "/tools/card-database",
    title: "Card Database",
    desc: "Browse and search every Pokémon TCG print — by name or by set — with rarities, variants, and market prices. Reference only; no account needed.",
  },
  {
    href: "/tools/tcg-collection",
    title: "TCG Collection Tracker",
    desc: "Search every Pokémon TCG card, track your collection and want list by set, and watch sets fill up.",
  },
  {
    href: "/tools/deck-builder",
    title: "TCG Deck Builder",
    desc: "Build 60-card decks with format legality checks, cross-reference your collection, export lists, and share them.",
  },
  {
    href: "/tools/player-tracker",
    title: "Player Tracker",
    desc: "Search a player's name and see every archived tournament run — placements, records, and the full teams they brought.",
  },
];

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      key={tool.href}
      href={tool.href}
      className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-emerald-300 dark:bg-slate-900 dark:ring-slate-700 dark:hover:ring-emerald-700"
    >
      <h2 className="text-lg font-semibold text-slate-800 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-300">
        {tool.title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{tool.desc}</p>
      <span className="mt-4 inline-block rounded-full bg-emerald-300/40 px-3 py-1 text-xs font-semibold text-slate-700 group-hover:bg-emerald-300 dark:bg-emerald-600/40 dark:text-slate-300 dark:group-hover:bg-emerald-600">
        Open tool →
      </span>
    </Link>
  );
}

function ToolDropdown({ id, title, tools, defaultOpen = false }: { id: string; title: string; tools: Tool[]; defaultOpen?: boolean }) {
  return (
    <details
      id={id}
      open={defaultOpen || undefined}
      className="scroll-mt-24 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
    >
      <summary className="cursor-pointer list-none px-6 py-4 text-xl font-bold text-slate-700 marker:hidden dark:text-slate-200 [&::-webkit-details-marker]:hidden">
        <span className="mr-2 inline-block transition-transform duration-200 [details[open]_&]:rotate-90">▸</span>
        {title}
        <span className="ml-2 text-sm font-medium text-slate-400 dark:text-slate-500">
          {tools.length} {tools.length === 1 ? "tool" : "tools"}
        </span>
      </summary>
      <div className="grid gap-5 px-6 pb-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.href} tool={tool} />
        ))}
      </div>
    </details>
  );
}

export default function ToolsIndex() {
  // Deep links from the nav Tools dropdown (e.g. /tools#team-tools): open
  // the matching section and scroll it into view, below the sticky header.
  // The nav announces same-page taps via "open-tool-section" because Next.js
  // doesn't fire hashchange for those; direct loads and cross-page navs are
  // covered by the initial hash read.
  useEffect(() => {
    const openSection = (hash: string) => {
      if (!hash) return;
      const el = document.getElementById(hash);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        requestAnimationFrame(() => {
          el.scrollIntoView({ block: "start" });
        });
      }
    };
    const onAnnounce = (e: Event) =>
      openSection((e as CustomEvent<string>).detail);
    const onHashChange = () =>
      openSection(window.location.hash.replace(/^#/, ""));
    openSection(window.location.hash.replace(/^#/, ""));
    window.addEventListener("open-tool-section", onAnnounce);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("open-tool-section", onAnnounce);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Battle &amp; Breeding Tools</h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">
        Quick calculators for the games — no account needed.
      </p>
      <div className="mt-8 space-y-4">
        <ToolDropdown id="calculators" title="Calculators" tools={CALCULATORS} />
        <ToolDropdown id="team-tools" title="Team Tools" tools={TEAM_TOOLS} />
        <ToolDropdown id="playthrough" title="Playthrough" tools={PLAYTHROUGH} />
        <ToolDropdown id="reference" title="Reference" tools={REFERENCE} />
        <ToolDropdown id="trackers" title="Trackers" tools={TRACKERS} />
        <ToolDropdown id="fun" title="Fun" tools={FUN} />
      </div>
    </div>
  );
}
