import type { NextConfig } from "next";

/**
 * Retired standalone tools, folded into hub tools in the Dec 2026 Team
 * Tools consolidation. Each redirect lands on the hub view/mode/section
 * that absorbed it. /tools/rental-teams is handled by its route page
 * instead, because its ?team= payload has to be renamed to ?fullteam=.
 */
const RETIRED_TOOL_REDIRECTS: Array<{ source: string; destination: string }> = [
  { source: "/tools/team-weakness", destination: "/tools/team-builder?view=weakness" },
  { source: "/tools/coverage", destination: "/tools/team-builder?view=move-coverage" },
  { source: "/tools/team-coverage", destination: "/tools/team-builder?view=coverage-check" },
  { source: "/tools/team-archetype", destination: "/tools/team-builder?view=archetype" },
  { source: "/tools/complete-my-core", destination: "/tools/team-builder?view=partners" },
  { source: "/tools/counter-finder", destination: "/tools/matchup-lab?mode=counter" },
  { source: "/tools/meta-matchups", destination: "/tools/matchup-lab?mode=matrix" },
  { source: "/tools/lead-matchups", destination: "/tools/matchup-lab?mode=leads" },
  { source: "/tools/ev-optimizer", destination: "/tools/pokemon-workshop?section=ev" },
  { source: "/tools/tera-advisor", destination: "/tools/pokemon-workshop?section=tera" },
  { source: "/tools/move-coverage", destination: "/tools/pokemon-workshop?section=moves" },
  { source: "/tools/popular-sets", destination: "/tools/pokemon-workshop?section=sets" },
  { source: "/tools/speed-tiers", destination: "/tools/pokemon-workshop?section=speed" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return RETIRED_TOOL_REDIRECTS.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
