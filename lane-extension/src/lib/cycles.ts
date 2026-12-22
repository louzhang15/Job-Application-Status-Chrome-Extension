// Lane keeps two recruitment cycles per year: Winter and Summer.
// Other season names that reach the tracker from emails, Gmail labels, CSV
// files or typing are folded into a Winter cycle, so they do not become
// separate tabs:
//   Spring 2027          -> Winter 2027
//   Winter/Spring 2027   -> Winter 2027
//   Fall 2026, Autumn 2026 -> Winter 2027 (the Winter that follows)
// Summer and Winter names, and anything that is not a plain season + year,
// are returned exactly as given.

const SINGLE_SEASON = /^\s*(spring|summer|fall|autumn|winter)\s+(20\d{2})\s*$/i;
const WINTER_SPRING_PAIR = /^\s*(winter|spring)\s*[/&-]\s*(winter|spring)\s+(20\d{2})\s*$/i;

export function normalizeCycleName(cycle: string): string {
  if (!cycle) return cycle;

  const pair = cycle.match(WINTER_SPRING_PAIR);
  if (pair) return `Winter ${pair[3]}`;

  const single = cycle.match(SINGLE_SEASON);
  if (!single) return cycle;

  const season = single[1].toLowerCase();
  const year = Number(single[2]);
  if (season === 'spring') return `Winter ${year}`;
  if (season === 'fall' || season === 'autumn') return `Winter ${year + 1}`;
  return cycle;
}

export function normalizeCycleOrNull(cycle: string | null | undefined): string | null | undefined {
  return cycle ? normalizeCycleName(cycle) : cycle;
}

// True when the name is one that gets folded into another cycle.
export function isCycleAlias(cycle: string): boolean {
  return normalizeCycleName(cycle) !== cycle;
}
