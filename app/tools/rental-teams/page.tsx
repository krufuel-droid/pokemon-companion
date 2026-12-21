import { redirect } from "next/navigation";

export const metadata = {
  title: "Rental Team | Poké Companion",
  description: "A shared rental team — opens in the Team Builder.",
};

/**
 * Rental Team Sharing folded into the Team Builder hub: old rental links
 * (/tools/rental-teams?team=<payload>) land in the builder with the full
 * team loaded via its ?fullteam= param, which carries the same payload.
 */
export default async function RentalTeamsPage({
  searchParams,
}: {
  searchParams: Promise<{ team?: string | string[] }>;
}) {
  const sp = await searchParams;
  const team = Array.isArray(sp.team) ? sp.team[0] : sp.team;
  redirect(
    team
      ? `/tools/team-builder?fullteam=${encodeURIComponent(team)}`
      : "/tools/team-builder",
  );
}
