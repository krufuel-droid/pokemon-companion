"use client";

import { useEffect, useMemo, useRef } from "react";
import { getAllSpecies } from "@/lib/pokedex";
import { GAME_HTML } from "./markup";
import { initSpriteDuel } from "./game";
import "./sprite-duel.css";

/**
 * Sprite Duel Pokémon — a real-rules Pokémon TCG duel in the style of the
 * old handheld games: play a Pokémon card and its sprite stands on it.
 *
 * The game itself is a self-contained DOM app (see game.ts / markup.ts,
 * ported from the Sprite Duel artifact). This page renders its markup
 * inside #sprite-duel-root (all of the game's CSS is scoped to that root)
 * and starts the engine once on mount, handing it the site's own sprite
 * map — National Dex number -> sprites.regular from lib/pokedex, the same
 * sprites the Pokédex pages use.
 */
export default function SpriteDuelPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  const sprites = useMemo(() => {
    const map: Record<number, string> = {};
    for (const s of getAllSpecies()) map[s.id] = s.sprites.regular;
    return map;
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || root.dataset.sdInit) return;
    root.dataset.sdInit = "1";
    initSpriteDuel(sprites);
  }, [sprites]);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
        Sprite Duel Pokémon
      </h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">
        A real-rules Pokémon TCG duel in the style of the old handheld
        games — play a Pokémon card and its sprite stands right on it.
        60-card decks built from real classic-era cards, 6 Prizes, a Bench
        of 5, evolution, retreating, and floating Energy orbs, just like
        TCG Live. Build your own deck or grab a famous one from Top Decks.
      </p>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Nunito:wght@600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <div
        id="sprite-duel-root"
        ref={rootRef}
        className="mt-8"
        dangerouslySetInnerHTML={{ __html: GAME_HTML }}
      />
    </div>
  );
}
