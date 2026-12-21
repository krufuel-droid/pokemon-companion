import TeamBuilder from "./team-builder";

export const metadata = {
  title: "Team Builder | Poké Companion",
  description:
    "Draft a 6-Pokémon team with full sets, then run the deep dives — weakness and coverage checks, move coverage, team archetype, and partner suggestions. Save teams and share them with a link or a full-set rental link.",
};

export default function TeamBuilderPage() {
  return <TeamBuilder />;
}
