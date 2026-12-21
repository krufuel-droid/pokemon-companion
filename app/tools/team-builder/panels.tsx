"use client";

/**
 * Deep-dive analysis panels for the Team Builder hub. These are the former
 * standalone tools — Team Weakness Analyzer, Team Coverage Checker, Coverage
 * Analyzer (move coverage), Team Archetype Analyzer, and Complete My Core —
 * reworked to read the team being built instead of asking for a second
 * pick-list. All computation/rendering logic is carried over from the
 * originals; only the team source changed.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { getSpeciesById, type SpeciesIndex } from "@/lib/pokedex";
import { TYPES, effectiveness } from "@/lib/typechart";
import { TYPE_COLORS } from "@/lib/theme";
import { MOVES, type MoveEntry } from "@/lib/data/moves";
import { createClient } from "@/lib/supabase/client";
import { unlockAchievement } from "@/lib/achievements";
import {
  ABILITY_TYPE_EFFECTS,
  abilityDefenseMult,
  abilityNote,
  getAbilityTypeEffect,
} from "@/lib/data/ability-effects";
import {
  buildCandidatePool,
  type CandidateMon,
} from "../_components/mon-picker";
import { TypePill } from "../_components/species-picker";
import { inputCls, labelCls } from "../damage-calc/shared";
import {
  analyzeTeam,
  type ArchetypeHit,
  type Commitment,
} from "@/lib/team-archetype";

/** Builder species ids >= 100000 are synthetic regional-variant ids. */
function baseSpeciesId(id: number): number {
  return id >= 100000 ? Math.floor(id / 100000) : id;
}

const EMPTY_TEAM_NOTE =
  "Add some Pokémon above and this view will analyze the team as you build it.";

// ---------------------------------------------------------------------------
// Team Weakness Analyzer (formerly /tools/team-weakness)
// ---------------------------------------------------------------------------

export function WeaknessPanel({ team }: { team: SpeciesIndex[] }) {
  const analysis = useMemo(
    () =>
      TYPES.map((atk) => {
        const weak = team.filter((p) => effectiveness(atk, p.types) > 1);
        const immune = team.filter((p) => effectiveness(atk, p.types) === 0);
        const resists = team.filter((p) => {
          const m = effectiveness(atk, p.types);
          return m < 1 && m > 0;
        });
        return { atk, weak, immune, resists };
      }),
    [team],
  );

  const dangers = analysis
    .filter((a) => a.weak.length >= 2)
    .sort((a, b) => b.weak.length - a.weak.length);

  const coverage = useMemo(() => {
    const covered = new Set<string>();
    for (const p of team) {
      for (const stab of p.types) {
        for (const def of TYPES) {
          if (effectiveness(stab, [def]) > 1) covered.add(def);
        }
      }
    }
    return TYPES.map((t) => ({ type: t, covered: covered.has(t) }));
  }, [team]);

  if (team.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <div className="text-4xl">🛡️</div>
        <p className="mt-2 text-slate-500 dark:text-slate-400">{EMPTY_TEAM_NOTE}</p>
      </div>
    );
  }

  return (
    <div>
      {dangers.length > 0 ? (
        <div className="rounded-2xl bg-rose-50 p-6 ring-1 ring-rose-200 dark:bg-rose-950/40 dark:ring-rose-900">
          <h3 className="text-lg font-bold text-rose-700 dark:text-rose-300">⚠️ Danger zone</h3>
          <p className="mt-1 text-sm text-rose-600 dark:text-rose-400">
            These attack types threaten 2+ of your team:
          </p>
          <div className="mt-3 space-y-2">
            {dangers.map(({ atk, weak }) => (
              <div key={atk} className="flex items-center gap-3">
                <span
                  className="w-24 rounded-full px-3 py-1 text-center text-xs font-bold text-white"
                  style={{ backgroundColor: TYPE_COLORS[atk] }}
                >
                  {atk}
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  {weak.length}/6 weak — {weak.map((p) => p.name).join(", ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-emerald-50 p-6 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:ring-emerald-900">
          <p className="font-semibold text-emerald-700 dark:text-emerald-300">
            ✅ No attack type threatens 2+ of your team. Nicely balanced!
          </p>
        </div>
      )}

      <h3 className="mt-8 text-xl font-bold text-slate-700 dark:text-slate-200">
        Full defensive profile
      </h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {analysis.map(({ atk, weak, immune, resists }) => (
          <div
            key={atk}
            className="flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
          >
            <span
              className="w-20 shrink-0 rounded-full px-2 py-1 text-center text-xs font-bold text-white"
              style={{ backgroundColor: TYPE_COLORS[atk] }}
            >
              {atk}
            </span>
            <div className="text-xs">
              {weak.length > 0 && (
                <div className="text-rose-600 dark:text-rose-400">
                  Weak: {weak.map((p) => p.name).join(", ")}
                </div>
              )}
              {resists.length > 0 && (
                <div className="text-slate-500 dark:text-slate-400">
                  Resists: {resists.map((p) => p.name).join(", ")}
                </div>
              )}
              {immune.length > 0 && (
                <div className="text-slate-500 dark:text-slate-400">
                  Immune: {immune.map((p) => p.name).join(", ")}
                </div>
              )}
              {weak.length === 0 && resists.length === 0 && immune.length === 0 && (
                <div className="text-slate-400">All neutral</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-8 text-xl font-bold text-slate-700 dark:text-slate-200">
        Offensive coverage
      </h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Types your team&apos;s STAB moves hit super-effectively:
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {coverage.map(({ type, covered }) => (
          <span
            key={type}
            className={`rounded-full px-3 py-1.5 text-xs font-bold text-white ${covered ? "" : "opacity-25 grayscale"}`}
            style={{ backgroundColor: TYPE_COLORS[type] }}
            title={covered ? "Covered" : "Not covered"}
          >
            {type}
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Team Coverage Checker (formerly /tools/team-coverage)
// ---------------------------------------------------------------------------

interface DefRow {
  atk: string;
  quad: SpeciesIndex[];
  weak: SpeciesIndex[];
  resist: SpeciesIndex[];
  immune: SpeciesIndex[];
  threatened: number;
}

export function CoverageCheckPanel({ team }: { team: SpeciesIndex[] }) {
  const [tab, setTab] = useState<"defense" | "offense">("defense");

  const defensive: DefRow[] = useMemo(
    () =>
      TYPES.map((atk) => {
        const quad: SpeciesIndex[] = [];
        const weak: SpeciesIndex[] = [];
        const resist: SpeciesIndex[] = [];
        const immune: SpeciesIndex[] = [];
        for (const p of team) {
          const m = effectiveness(atk, p.types);
          if (m >= 4) quad.push(p);
          else if (m > 1) weak.push(p);
          else if (m === 0) immune.push(p);
          else if (m < 1) resist.push(p);
        }
        return { atk, quad, weak, immune, resist, threatened: quad.length + weak.length };
      }),
    [team],
  );

  const weaknesses = useMemo(
    () =>
      defensive
        .filter((d) => d.threatened >= 3)
        .sort((a, b) => b.threatened - a.threatened || b.quad.length - a.quad.length),
    [defensive],
  );

  const stabTypes = useMemo(() => [...new Set(team.flatMap((p) => p.types))], [team]);

  const offensive = useMemo(
    () =>
      TYPES.map((def) => {
        const hitters: { type: string; members: string[]; mult: number }[] = [];
        for (const stab of stabTypes) {
          const m = effectiveness(stab, [def]);
          if (m > 1)
            hitters.push({
              type: stab,
              members: team.filter((p) => p.types.includes(stab)).map((p) => p.name),
              mult: m,
            });
        }
        return { def, hitters };
      }),
    [team, stabTypes],
  );

  const gaps = useMemo(() => offensive.filter((o) => o.hitters.length === 0), [offensive]);
  const coveredCount = offensive.length - gaps.length;

  const tabCls = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-bold transition ${
      active
        ? "bg-emerald-500 text-white shadow-sm"
        : "bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700"
    }`;

  if (team.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <div className="text-4xl">🛡️</div>
        <p className="mt-2 text-slate-500 dark:text-slate-400">{EMPTY_TEAM_NOTE}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2">
        <button className={tabCls(tab === "defense")} onClick={() => setTab("defense")}>
          🛡️ Defensive
        </button>
        <button className={tabCls(tab === "offense")} onClick={() => setTab("offense")}>
          ⚔️ Offensive
        </button>
      </div>

      {tab === "defense" ? (
        <>
          {weaknesses.length > 0 && (
            <div className="mt-6 rounded-2xl bg-rose-50 p-6 ring-1 ring-rose-200 dark:bg-rose-950/40 dark:ring-rose-900">
              <h3 className="text-lg font-bold text-rose-700 dark:text-rose-300">
                ⚠️ Team weaknesses
              </h3>
              <p className="mt-1 text-sm text-rose-600 dark:text-rose-400">
                These attack types hit 3+ of your team super-effectively:
              </p>
              <div className="mt-3 space-y-2">
                {weaknesses.map((w) => (
                  <div key={w.atk} className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-3 py-1 text-xs font-bold text-white"
                      style={{ backgroundColor: TYPE_COLORS[w.atk] }}
                    >
                      {w.atk}
                    </span>
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      {w.threatened}/{team.length} threatened
                      {w.quad.length > 0 && (
                        <span className="font-bold text-rose-600 dark:text-rose-400">
                          {" "}
                          · {w.quad.map((p) => p.name).join(", ")} 4x weak!
                        </span>
                      )}
                      {w.weak.length > 0 && (
                        <span className="text-slate-500 dark:text-slate-400">
                          {" "}
                          · {w.weak.map((p) => p.name).join(", ")} 2x
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {defensive.map((d) => (
              <div
                key={d.atk}
                className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: TYPE_COLORS[d.atk] }}
                  >
                    {d.atk}
                  </span>
                  <span className="text-xs text-slate-400">
                    {d.threatened > 0 ? `${d.threatened} weak` : "safe"}
                  </span>
                </div>
                <div className="mt-2 space-y-1 text-xs">
                  {d.quad.length > 0 && (
                    <p className="font-bold text-rose-600 dark:text-rose-400">
                      4x: {d.quad.map((p) => p.name).join(", ")}
                    </p>
                  )}
                  {d.weak.length > 0 && (
                    <p className="text-slate-600 dark:text-slate-300">
                      2x: {d.weak.map((p) => p.name).join(", ")}
                    </p>
                  )}
                  {d.resist.length > 0 && (
                    <p className="text-emerald-600 dark:text-emerald-400">
                      Resists: {d.resist.map((p) => p.name).join(", ")}
                    </p>
                  )}
                  {d.immune.length > 0 && (
                    <p className="text-slate-400">
                      Immune: {d.immune.map((p) => p.name).join(", ")}
                    </p>
                  )}
                  {d.threatened === 0 && d.resist.length === 0 && d.immune.length === 0 && (
                    <p className="text-slate-400">Neutral across the team</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">
              Your team&apos;s STAB types
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {stabTypes.map((t) => (
                <TypePill key={t} type={t} className="px-3 py-1 text-xs" />
              ))}
            </div>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Hitting{" "}
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {coveredCount}/18
              </span>{" "}
              types super-effectively
              {gaps.length > 0 && (
                <>
                  {" "}
                  ·{" "}
                  <span className="font-bold text-rose-600 dark:text-rose-400">
                    {gaps.length} gap{gaps.length === 1 ? "" : "s"}
                  </span>
                </>
              )}
            </p>
          </div>

          {gaps.length > 0 && (
            <div className="mt-4 rounded-2xl bg-amber-50 p-6 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:ring-amber-900">
              <h3 className="text-lg font-bold text-amber-700 dark:text-amber-300">
                🕳️ Coverage gaps
              </h3>
              <p className="mt-1 text-sm text-amber-600 dark:text-amber-400">
                No team member hits these super-effectively with STAB:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {gaps.map((g) => (
                  <TypePill key={g.def} type={g.def} className="px-3 py-1 text-xs" />
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {offensive.map((o) => (
              <div
                key={o.def}
                className={`rounded-xl p-3 shadow-sm ring-1 ${
                  o.hitters.length > 0
                    ? "bg-white ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
                    : "bg-slate-50 ring-slate-200 dark:bg-slate-900/50 dark:ring-slate-800"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: TYPE_COLORS[o.def] }}
                  >
                    {o.def}
                  </span>
                  {o.hitters.length > 0 ? (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      ✓ covered
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-slate-400">gap</span>
                  )}
                </div>
                {o.hitters.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {o.hitters.map((h) => (
                      <p key={h.type} className="text-xs text-slate-600 dark:text-slate-300">
                        <span className="font-semibold" style={{ color: TYPE_COLORS[h.type] }}>
                          {h.type} {h.mult}x
                        </span>{" "}
                        · {h.members.join(", ")}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      <p className="mt-8 text-xs text-slate-400 dark:text-slate-500">
        Pure type-chart math — doesn&apos;t account for abilities, items, Tera types, or
        specific movesets.
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Coverage Analyzer — move coverage (formerly /tools/coverage)
// Moves live on the builder's sets; editing here writes back to the builder
// via onMovesChange, so this view and Set details always agree.
// ---------------------------------------------------------------------------

export interface MoveCoverageEntry {
  species: SpeciesIndex;
  /** Move names from the builder set (may include free-text names). */
  moves: string[];
}

const MOVE_BY_NAME = new Map(MOVES.map((m) => [m.name.toLowerCase(), m]));

function resolveMoves(names: string[]): MoveEntry[] {
  const out: MoveEntry[] = [];
  for (const n of names) {
    const mv = MOVE_BY_NAME.get(n.trim().toLowerCase());
    if (mv && !out.some((x) => x.id === mv.id)) out.push(mv);
  }
  return out;
}

interface CoverageSource {
  pokemon: string;
  move: MoveEntry;
}

function MoveTypePill({ type, dimmed = false }: { type: string; dimmed?: boolean }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-center text-xs font-bold text-white ${dimmed ? "opacity-30 grayscale" : ""}`}
      style={{ backgroundColor: TYPE_COLORS[type] ?? "#A8A77A" }}
    >
      {type}
    </span>
  );
}

function MoveSlotPicker({
  excludeIds,
  onPick,
}: {
  excludeIds: number[];
  onPick: (m: MoveEntry) => void;
}) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return MOVES.filter(
      (m) => m.name.toLowerCase().includes(q) && !excludeIds.includes(m.id),
    ).slice(0, 8);
  }, [query, excludeIds]);
  return (
    <div className="relative">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search moves…"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />
      {results.length > 0 && (
        <div className="absolute z-10 mt-1 max-h-56 w-full overflow-y-auto rounded-xl bg-white shadow-lg ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-600">
          {results.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                onPick(m);
                setQuery("");
              }}
              className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{m.name}</span>
              <span className="ml-auto flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wide text-slate-400">
                  {m.category}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                  style={{ backgroundColor: TYPE_COLORS[m.type] ?? "#A8A77A" }}
                >
                  {m.type}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Attack types that hit `def` super-effectively — used for gap suggestions. */
function suggestedAttackers(def: string): string[] {
  return TYPES.filter((atk) => effectiveness(atk, [def]) > 1);
}

function resultCardClass(best: number): string {
  const base = "rounded-xl bg-white p-3 shadow-sm ring-1 dark:bg-slate-900 ";
  if (best >= 2) return base + "ring-emerald-300 dark:ring-emerald-800";
  if (best === 0.5) return base + "ring-amber-300 dark:ring-amber-800";
  if (best === 0) return base + "ring-slate-200 dark:ring-slate-700 opacity-70";
  return base + "ring-slate-200 dark:ring-slate-700";
}

function bestLabel(best: number): string {
  if (best >= 2) return "2× best";
  if (best === 1) return "1× best";
  if (best === 0.5) return "½× best";
  return "No effect";
}

export function MoveCoveragePanel({
  entries,
  onMovesChange,
}: {
  entries: MoveCoverageEntry[];
  onMovesChange: (index: number, moves: string[]) => void;
}) {
  const [notice, setNotice] = useState<string | null>(null);
  const userIdRef = useRef<string | null>(null);
  const achievementFiredRef = useRef(false);

  useEffect(() => {
    createClient()
      .auth.getUser()
      .then(({ data }: { data: { user?: { id?: string } | null } }) => {
        userIdRef.current = data.user?.id ?? null;
      });
  }, []);

  const resolved = useMemo(
    () => entries.map((e) => ({ species: e.species, moves: resolveMoves(e.moves) })),
    [entries],
  );

  const coverage = useMemo(
    () =>
      TYPES.map((def) => {
        let best = 0;
        const sources: CoverageSource[] = [];
        for (const member of resolved) {
          for (const mv of member.moves) {
            const mult = effectiveness(mv.type, [def]);
            if (mult > best) {
              best = mult;
              sources.length = 0;
              sources.push({ pokemon: member.species.name, move: mv });
            } else if (mult === best && best > 0 && sources.length < 3) {
              sources.push({ pokemon: member.species.name, move: mv });
            }
          }
        }
        return { def, best, sources };
      }),
    [resolved],
  );

  const score = coverage.filter((c) => c.best >= 2).length;
  const gaps = coverage.filter((c) => c.best < 2);
  const hasMoves = resolved.some((m) => m.moves.length > 0);

  // Fire "coverage-pro" once a full 6-Pokémon team with ≥1 move each is analyzed.
  useEffect(() => {
    const full = resolved.length === 6 && resolved.every((m) => m.moves.length >= 1);
    const uid = userIdRef.current;
    if (full && uid && !achievementFiredRef.current) {
      achievementFiredRef.current = true;
      unlockAchievement(uid, "coverage-pro")
        .then((unlocked) => {
          if (unlocked) setNotice("⚔️ Achievement unlocked: Coverage Pro");
        })
        .catch(() => {});
    }
  }, [resolved]);

  const addMove = (index: number, move: MoveEntry) => {
    const names = entries[index]?.moves ?? [];
    if (names.length >= 4) return;
    if (resolveMoves(names).some((x) => x.id === move.id)) return;
    onMovesChange(index, [...names, move.name]);
  };

  const removeMove = (index: number, name: string) => {
    const names = entries[index]?.moves ?? [];
    onMovesChange(
      index,
      names.filter((n) => n !== name),
    );
  };

  if (entries.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <div className="text-4xl">⚔️</div>
        <p className="mt-2 text-slate-500 dark:text-slate-400">{EMPTY_TEAM_NOTE}</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Give each Pokémon moves and see which of the 18 types your team can hit hard.
        Moves edited here update the sets in the builder.
      </p>

      {notice && (
        <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-900">
          {notice}
        </div>
      )}

      <div className="mt-6 space-y-3">
        {entries.map((entry, i) => {
          const memberMoves = resolved[i]?.moves ?? [];
          const rawNames = entry.moves;
          const unresolved = rawNames.filter(
            (n) => !MOVE_BY_NAME.has(n.trim().toLowerCase()),
          );
          return (
            <details
              key={entry.species.id}
              open={i === 0}
              className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="mr-1 inline-block text-slate-400 transition-transform duration-200 [details[open]_&]:rotate-90">
                  ▸
                </span>
                {entry.species.sprites.regular && (
                  <img
                    src={entry.species.sprites.regular}
                    alt={entry.species.name}
                    className="h-10 w-10"
                  />
                )}
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {entry.species.name}
                </span>
                <span className="hidden gap-1 sm:flex">
                  {entry.species.types.map((t) => (
                    <span
                      key={t}
                      className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: TYPE_COLORS[t] ?? "#A8A77A" }}
                    >
                      {t}
                    </span>
                  ))}
                </span>
                <span className="ml-auto rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  {rawNames.length}/4 moves
                </span>
              </summary>
              <div className="border-t border-slate-100 px-4 py-4 dark:border-slate-800">
                <div className="grid gap-2 sm:grid-cols-2">
                  {memberMoves.map((mv) => (
                    <div
                      key={mv.id}
                      className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700"
                    >
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {mv.name}
                      </span>
                      <span className="ml-auto flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-wide text-slate-400">
                          {mv.category}
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                          style={{ backgroundColor: TYPE_COLORS[mv.type] ?? "#A8A77A" }}
                        >
                          {mv.type}
                        </span>
                      </span>
                      <button
                        onClick={() => removeMove(i, mv.name)}
                        className="text-slate-400 hover:text-rose-500"
                        aria-label={`Remove ${mv.name}`}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  {unresolved.map((name) => (
                    <div
                      key={name}
                      className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700"
                    >
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {name}
                      </span>
                      <span className="ml-auto text-[10px] uppercase tracking-wide text-slate-400">
                        not in move database — doesn&apos;t count
                      </span>
                      <button
                        onClick={() => removeMove(i, name)}
                        className="text-slate-400 hover:text-rose-500"
                        aria-label={`Remove ${name}`}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  {rawNames.length < 4 && (
                    <MoveSlotPicker
                      excludeIds={memberMoves.map((m) => m.id)}
                      onPick={(mv) => addMove(i, mv)}
                    />
                  )}
                </div>
                {rawNames.length === 0 && (
                  <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
                    Add at least one move — its type is what counts for coverage.
                  </p>
                )}
              </div>
            </details>
          );
        })}
      </div>

      {!hasMoves ? (
        <div className="mt-8 rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
          <div className="text-4xl">📝</div>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Open a Pokémon above and add at least one move to see your coverage.
          </p>
        </div>
      ) : (
        <>
          <h3 className="mt-8 text-xl font-bold text-slate-700 dark:text-slate-200">
            Coverage score
          </h3>
          <div className="mt-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              {score}
              <span className="text-base font-medium text-slate-400">/18</span>{" "}
              <span className="text-base font-medium text-slate-500 dark:text-slate-400">
                types hit super-effectively
              </span>
            </p>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all"
                style={{ width: `${(score / 18) * 100}%` }}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Super-effective
              </span>
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                Neutral
              </span>
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-amber-400" />
                Resisted
              </span>
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-slate-500" />
                No effect
              </span>
            </div>
          </div>

          {gaps.length > 0 ? (
            <div className="mt-6 rounded-2xl bg-amber-50 p-6 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:ring-amber-900">
              <h3 className="text-lg font-bold text-amber-700 dark:text-amber-300">
                🔍 Coverage gaps
              </h3>
              <div className="mt-3 space-y-3">
                {gaps.map(({ def, best }) => (
                  <div key={def} className="flex flex-wrap items-center gap-2">
                    <MoveTypePill type={def} />
                    <span className="text-sm text-amber-800 dark:text-amber-200">
                      {best === 0
                        ? "Nothing on your team can hit this type at all."
                        : "Nothing hits this type super-effectively."}
                    </span>
                    <span className="flex flex-wrap items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      Try adding:
                      {suggestedAttackers(def)
                        .slice(0, 3)
                        .map((t) => (
                          <span
                            key={t}
                            className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                            style={{ backgroundColor: TYPE_COLORS[t] ?? "#A8A77A" }}
                          >
                            {t}
                          </span>
                        ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl bg-emerald-50 p-6 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:ring-emerald-900">
              <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                🏆 Full coverage! Your team hits all 18 types super-effectively.
              </p>
            </div>
          )}

          <h3 className="mt-8 text-xl font-bold text-slate-700 dark:text-slate-200">
            Type-by-type breakdown
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Your best offensive matchup against each defending type, across every move on
            your team.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {coverage.map(({ def, best, sources }) => (
              <div key={def} className={resultCardClass(best)}>
                <div className="flex items-center justify-between gap-2">
                  <MoveTypePill type={def} dimmed={best === 0} />
                  <span
                    className={`text-sm font-bold ${
                      best >= 2
                        ? "text-emerald-600 dark:text-emerald-400"
                        : best === 0.5
                          ? "text-amber-600 dark:text-amber-400"
                          : best === 0
                            ? "text-slate-400"
                            : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {bestLabel(best)}
                  </span>
                </div>
                {best >= 2 && (
                  <p className="mt-2 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                    {sources.map((s, i) => (
                      <span key={i}>
                        {i > 0 && " · "}
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {s.pokemon}
                        </span>
                        {" — "}
                        {s.move.name}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-400 dark:text-slate-500">
            Based on type matchups only — abilities, stats, and dual-type defenders
            aren&apos;t factored in.
          </p>
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Team Archetype Analyzer (formerly /tools/team-archetype)
// ---------------------------------------------------------------------------

const LEVEL_META: Record<
  Commitment,
  { label: string; bars: number; barCls: string; textCls: string }
> = {
  strong: {
    label: "Strong",
    bars: 3,
    barCls: "bg-emerald-500",
    textCls: "text-emerald-700 dark:text-emerald-300",
  },
  moderate: {
    label: "Moderate",
    bars: 2,
    barCls: "bg-amber-400",
    textCls: "text-amber-700 dark:text-amber-300",
  },
  hint: {
    label: "Hint",
    bars: 1,
    barCls: "bg-slate-300 dark:bg-slate-600",
    textCls: "text-slate-500 dark:text-slate-400",
  },
};

function CommitmentMeter({ level }: { level: Commitment }) {
  const meta = LEVEL_META[level];
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`${meta.label} commitment`}>
      <span className="flex gap-1" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-2 w-6 rounded-full ${i < meta.bars ? meta.barCls : "bg-slate-200 dark:bg-slate-700"}`}
          />
        ))}
      </span>
      <span className={`text-xs font-bold uppercase tracking-wide ${meta.textCls}`}>
        {meta.label}
      </span>
    </span>
  );
}

function HitCard({ hit }: { hit: ArchetypeHit }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">
          <span className="mr-2" aria-hidden>
            {hit.emoji}
          </span>
          {hit.name}
        </h4>
        <CommitmentMeter level={hit.level} />
      </div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{hit.detail}</p>
      <details className="mt-3">
        <summary className="cursor-pointer text-xs font-semibold text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300">
          Why it thinks so
        </summary>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-slate-500 dark:text-slate-400">
          {hit.evidence.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}

const HEURISTICS: { title: string; body: string }[] = [
  {
    title: "Weather (sun / rain / sand / snow)",
    body: "Spots setters by ability — Drought, Drizzle, Sand Stream, Snow Warning — and abusers — Chlorophyll, Solar Power, Swift Swim, Sand Rush, Slush Rush and friends. Strong = a setter plus 2 or more abusers.",
  },
  {
    title: "Terrain",
    body: "Looks for the Surge abilities (Electric, Grassy, Psychic, Misty) and Surge Surfer abusers.",
  },
  {
    title: "Trick Room",
    body: "Counts Trick Room learners and slow teammates (60 base Speed or less). Strong = 2+ setters with 3+ slow Pokémon.",
  },
  {
    title: "Speed control",
    body: "Tailwind, Sticky Web and Thunder Wave users. Tailwind is weighted heaviest — Thunder Wave alone can only ever read as a hint or moderate lean.",
  },
  {
    title: "Stall / hyper offense / balance",
    body: "Compares hazard setters (Stealth Rock, Spikes, Toxic Spikes), recovery-move users and each Pokémon's offensive vs defensive stat lean. Only the strongest playstyle read is shown.",
  },
  {
    title: "Where the data comes from",
    body: "Abilities are the ones actually observed on ~7,000 archived tournament teams — not a guess list. Moves come from the app's learnset database. Pokémon with no observed abilities are skipped for ability checks and flagged above.",
  },
];

export function ArchetypePanel({ team }: { team: SpeciesIndex[] }) {
  const result = useMemo(() => {
    if (team.length < 2) return null;
    return analyzeTeam(
      team.map((s) => ({ id: baseSpeciesId(s.id), label: s.name })),
    );
  }, [team]);

  if (team.length < 2) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <div className="text-4xl">🧭</div>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Add at least 2 Pokémon above and this view will read the team&apos;s game plan —
          weather, terrain, Trick Room, speed control, stall or hyper offense.
        </p>
      </div>
    );
  }

  return (
    <div>
      {result && (
        <section aria-live="polite">
          {result.headline ? (
            <div className="rounded-2xl bg-emerald-50 p-5 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:ring-emerald-800">
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                The read
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-800 dark:text-slate-100">
                This looks like a {result.headline.toLowerCase()} team.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
              <p className="text-lg font-bold text-slate-700 dark:text-slate-200">
                A little bit of everything 🤷
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                No dominant game plan detected — either a flexible good-stuff pile or a
                team still looking for its identity.
              </p>
            </div>
          )}

          {result.notes.length > 0 && (
            <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-800">
              {result.notes.map((n, i) => (
                <p key={i}>⚠️ {n}</p>
              ))}
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {result.hits.map((h) => (
              <HitCard key={h.key} hit={h} />
            ))}
          </div>
        </section>
      )}

      <details className="mt-10 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <summary className="cursor-pointer text-lg font-bold text-slate-700 dark:text-slate-200">
          How it reads your team
        </summary>
        <div className="mt-3 space-y-3">
          {HEURISTICS.map((h) => (
            <div key={h.title}>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{h.title}</p>
              <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{h.body}</p>
            </div>
          ))}
        </div>
      </details>

      <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
        Reads are heuristic, not gospel — a clever pilot can make any six sing.
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Complete My Core — "Suggest partners" (formerly /tools/complete-my-core)
// The core is the team being built; abilities default to each member's set
// ability (mapped to the modeled defensive abilities) and stay adjustable.
// ---------------------------------------------------------------------------

export interface PartnerEntry {
  species: SpeciesIndex;
  ability?: string;
}

const POOL: CandidateMon[] = buildCandidatePool();

interface Hole {
  type: string;
  weakMembers: CandidateMon[];
  has4x: boolean;
  shielded: string[];
}

interface ScoredPartner {
  candidate: CandidateMon;
  total: number;
  patched: { type: string; how: string }[];
  filled: { gap: string; stab: string; mult: number }[];
  newWeak: string[];
}

function fmtMult(m: number): string {
  return m >= 4 ? "4×" : "2×";
}

function toCandidate(species: SpeciesIndex): CandidateMon {
  const baseId = baseSpeciesId(species.id);
  const base = getSpeciesById(baseId);
  return {
    id: baseId,
    label: species.name,
    formName: null,
    types: species.types,
    sprite: species.sprites.regular,
    slug: base?.slug ?? species.slug,
  };
}

export function SuggestPartnersPanel({
  entries,
  onAdd,
}: {
  entries: PartnerEntry[];
  onAdd?: (speciesId: number) => void;
}) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  // Per-member defensive-ability overrides, keyed by builder species id.
  // Default comes from the member's set ability, mapped honestly.
  const [abilityOverrides, setAbilityOverrides] = useState<Record<number, string>>({});

  const core = useMemo(
    () =>
      entries.map((e) => {
        const candidate = toCandidate(e.species);
        const mapped = getAbilityTypeEffect(e.ability)?.name ?? "None";
        const ability = abilityOverrides[e.species.id] ?? mapped;
        return { candidate, ability, builderId: e.species.id };
      }),
    [entries, abilityOverrides],
  );

  const filled = useMemo(() => core.map((c) => c.candidate), [core]);
  const excludeIds = useMemo(() => filled.map((s) => s.id), [filled]);

  const holes: Hole[] = useMemo(() => {
    if (core.length < 2) return [];
    return TYPES.map((atk) => {
      const effOf = (c: { candidate: CandidateMon; ability: string }) =>
        abilityDefenseMult(c.ability, atk, effectiveness(atk, c.candidate.types));
      const weak = core.filter((c) => effOf(c) > 1);
      const shielded = core
        .filter((c) => effectiveness(atk, c.candidate.types) > 1 && effOf(c) <= 1)
        .map((c) => abilityNote(c.ability, atk, effectiveness(atk, c.candidate.types)))
        .filter((n): n is string => n !== null);
      return {
        type: atk,
        weakMembers: weak.map((w) => w.candidate),
        has4x: weak.some((w) => effOf(w) >= 4),
        shielded,
      };
    })
      .filter((h) => h.weakMembers.length >= 2)
      .sort((a, b) => b.weakMembers.length - a.weakMembers.length);
  }, [core]);

  const shieldNotes: string[] = useMemo(
    () => Array.from(new Set(holes.flatMap((h) => h.shielded))),
    [holes],
  );

  const stabUnion = useMemo(
    () => Array.from(new Set(filled.flatMap((m) => m.types))),
    [filled],
  );

  const gaps: string[] = useMemo(() => {
    if (filled.length < 2) return [];
    return TYPES.filter(
      (def) => !stabUnion.some((stab) => effectiveness(stab, [def]) > 1),
    );
  }, [stabUnion, filled]);

  const suggestions: ScoredPartner[] = useMemo(() => {
    if (filled.length < 2) return [];
    const holeTypes = holes.map((h) => h.type);
    return POOL.filter((c) => !excludeIds.includes(c.id))
      .map((c) => {
        const patched: ScoredPartner["patched"] = [];
        const newWeak: string[] = [];
        let def = 0;
        for (const h of holeTypes) {
          const m = effectiveness(h, c.types);
          if (m === 0) {
            def += 3;
            patched.push({ type: h, how: "Immune to" });
          } else if (m < 1) {
            def += 2;
            patched.push({ type: h, how: m <= 0.25 ? "4× resists" : "Resists" });
          } else if (m > 1) {
            def -= 2;
            newWeak.push(h);
          }
        }
        const filledGaps: ScoredPartner["filled"] = [];
        let off = 0;
        for (const g of gaps) {
          let best = 0;
          let bestStab = c.types[0] ?? "Normal";
          for (const t of c.types) {
            const m = effectiveness(t, [g]);
            if (m > best) {
              best = m;
              bestStab = t;
            }
          }
          if (best > 1) {
            off += 2;
            filledGaps.push({ gap: g, stab: bestStab, mult: best });
          }
        }
        return { candidate: c, total: def + off, patched, filled: filledGaps, newWeak };
      })
      .sort((a, b) => b.total - a.total)
      .slice(0, 6);
  }, [filled, holes, gaps, excludeIds]);

  const reasonLine = (s: ScoredPartner): string => {
    const bits: string[] = [];
    if (s.patched.length > 0) {
      bits.push(
        `${s.patched.map((p) => `${p.how} ${p.type}`).join(", ")} — patching ${s.patched.length === 1 ? "a hole" : "holes"} that threaten 2+ of your ${filled.length}`,
      );
    }
    if (s.filled.length > 0) {
      const byStab = new Map<string, string[]>();
      for (const f of s.filled) {
        const arr = byStab.get(f.stab) ?? [];
        arr.push(f.gap);
        byStab.set(f.stab, arr);
      }
      const parts = Array.from(byStab.entries()).map(
        ([stab, gs]) => `${stab} STAB hits ${gs.join("/")} SE`,
      );
      bits.push(`${parts.join("; ")} — types your core can't touch`);
    }
    if (bits.length === 0)
      return "Solid meta pick — your core already covers the holes and gaps.";
    return bits.join(" · ");
  };

  if (entries.length < 2) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <div className="text-4xl">🧩</div>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Add at least <span className="font-semibold">2 Pokémon</span> above and this view
          will find your defensive holes and coverage gaps, then rank partners that patch
          both.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Your team is the core. Defensive abilities default to each member&apos;s set
        ability where the model covers it — adjust them if a set says otherwise.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {core.map((c) => (
          <div
            key={c.builderId}
            className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
          >
            <div className="flex items-center gap-2">
              {c.candidate.sprite && (
                <img
                  src={c.candidate.sprite}
                  alt={c.candidate.label}
                  className="h-10 w-10 shrink-0 object-contain"
                />
              )}
              <span className="min-w-0 flex-1 truncate font-semibold text-slate-700 dark:text-slate-200">
                {c.candidate.label}
              </span>
              <span className="flex gap-0.5">
                {c.candidate.types.map((t) => (
                  <TypePill key={t} type={t} />
                ))}
              </span>
            </div>
            <div className="mt-2">
              <span className={labelCls}>Defensive ability</span>
              <select
                value={c.ability}
                onChange={(e) =>
                  setAbilityOverrides((prev) => ({ ...prev, [c.builderId]: e.target.value }))
                }
                className={`${inputCls} mt-1`}
                aria-label={`Defensive ability for ${c.candidate.label}`}
              >
                <option value="None">None</option>
                {ABILITY_TYPE_EFFECTS.map((a) => (
                  <option key={a.name} value={a.name}>
                    {a.name} — {a.desc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-8 text-xl font-bold text-slate-800 dark:text-slate-100">
        Defensive holes
      </h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Attacking types that hit 2+ of your team super-effectively.
      </p>
      {holes.length === 0 ? (
        <p className="mt-3 text-sm text-emerald-600 dark:text-emerald-400">
          ✅ No shared weaknesses — nothing threatens 2+ of your {filled.length}.
        </p>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {holes.map((h) => (
            <span
              key={h.type}
              className="inline-flex items-center gap-1.5 rounded-full bg-red-50 py-1 pl-1 pr-3 ring-1 ring-red-200 dark:bg-red-950/40 dark:ring-red-800"
            >
              <TypePill type={h.type} />
              <span className="text-xs font-semibold text-red-700 dark:text-red-300">
                threatens {h.weakMembers.length}
                {h.has4x ? " (4×!)" : ""}
              </span>
            </span>
          ))}
        </div>
      )}
      {shieldNotes.length > 0 && (
        <p className="mt-3 text-sm text-sky-700 dark:text-sky-300">
          🛡️ {shieldNotes.join(" · ")}
        </p>
      )}

      <h3 className="mt-8 text-xl font-bold text-slate-800 dark:text-slate-100">
        Coverage gaps
      </h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Defending types none of your team&apos;s STABs hit super-effectively.
      </p>
      {gaps.length === 0 ? (
        <p className="mt-3 text-sm text-emerald-600 dark:text-emerald-400">
          ✅ Your STABs hit every type for SE — no gaps.
        </p>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {gaps.map((g) => (
            <span
              key={g}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 py-1 pl-1 pr-3 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:ring-amber-900"
            >
              <TypePill type={g} />
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                no SE STAB
              </span>
            </span>
          ))}
        </div>
      )}

      <h3 className="mt-8 text-xl font-bold text-slate-800 dark:text-slate-100">
        Suggested partners
      </h3>
      <div className="mt-4 space-y-3">
        {suggestions.map((s, i) => {
          const c = s.candidate;
          const expanded = expandedId === c.id;
          const canAdd = onAdd && entries.length < 6;
          return (
            <div
              key={c.id}
              className={`rounded-2xl shadow-sm ring-1 ${
                i < 3
                  ? "bg-emerald-50/60 ring-emerald-200 dark:bg-emerald-950/30 dark:ring-emerald-800"
                  : "bg-white ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
              }`}
            >
              <div className="flex w-full items-center gap-3 p-4">
                <button
                  type="button"
                  onClick={() => setExpandedId(expanded ? null : c.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  {i < 3 && (
                    <span className="shrink-0 rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-bold text-white">
                      #{i + 1}
                    </span>
                  )}
                  {c.sprite && (
                    <img
                      src={c.sprite}
                      alt={c.label}
                      className="h-12 w-12 shrink-0 object-contain"
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/pokedex/${c.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="font-bold text-slate-800 hover:text-emerald-600 dark:text-slate-100"
                      >
                        {c.label}
                      </Link>
                      {c.types.map((t) => (
                        <TypePill key={t} type={t} />
                      ))}
                    </span>
                    <span className="mt-1 block text-sm text-slate-600 dark:text-slate-300">
                      {reasonLine(s)}
                    </span>
                    {s.newWeak.length > 0 && (
                      <span className="mt-1 block text-xs font-medium text-red-600 dark:text-red-400">
                        ⚠️ Weak to {s.newWeak.join(", ")} — also holes in your core
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-slate-400">{expanded ? "▲" : "▼"}</span>
                </button>
                {canAdd && (
                  <button
                    type="button"
                    onClick={() => onAdd(c.id)}
                    className="shrink-0 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-600"
                  >
                    ＋ Add
                  </button>
                )}
              </div>
              {expanded && (
                <div className="border-t border-slate-200 px-4 py-3 text-sm dark:border-slate-700">
                  <p className="font-semibold text-slate-700 dark:text-slate-200">
                    Defensive vs your holes
                  </p>
                  {holes.length === 0 ? (
                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                      Your core has no holes to patch.
                    </p>
                  ) : (
                    <ul className="mt-1 space-y-0.5 text-slate-600 dark:text-slate-300">
                      {holes.map((h) => {
                        const m = effectiveness(h.type, c.types);
                        const label =
                          m === 0
                            ? "immune"
                            : m < 1
                              ? `resists (${fmtMult(1 / m)} reduction)`
                              : m > 1
                                ? `weak (${fmtMult(m)})`
                                : "neutral";
                        return (
                          <li key={h.type}>
                            <TypePill type={h.type} /> takes {label} —{" "}
                            {h.weakMembers.map((wm) => wm.label).join(", ")} threatened
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  <p className="mt-3 font-semibold text-slate-700 dark:text-slate-200">
                    Offensive vs your gaps
                  </p>
                  {gaps.length === 0 ? (
                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                      Your core has no coverage gaps.
                    </p>
                  ) : (
                    <ul className="mt-1 space-y-0.5 text-slate-600 dark:text-slate-300">
                      {gaps.map((g) => {
                        const best = c.types.reduce(
                          (acc, t) => {
                            const m = effectiveness(t, [g]);
                            return m > acc.mult ? { mult: m, type: t } : acc;
                          },
                          { mult: 0, type: c.types[0] ?? "Normal" },
                        );
                        return (
                          <li key={g}>
                            <TypePill type={g} />{" "}
                            {best.mult > 1 ? (
                              <>
                                hit SE by {best.type} STAB ({fmtMult(best.mult)})
                              </>
                            ) : (
                              <>not hit SE by {c.label}&apos;s STABs</>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700">
        <span className="font-bold">Honest limitations:</span> type matchups only, plus the
        defensive abilities selected above (partner suggestions assume no ability, since
        we won&apos;t guess their sets). This doesn&apos;t account for movesets, items,
        Tera types, stats, or speed. A partner that patches your holes on paper still
        needs the right set. Use it as a starting point, then check the damage calc.
        “Add” adds the base species — re-pick a regional form from the search above if
        that&apos;s the one you want.
      </div>
    </div>
  );
}
