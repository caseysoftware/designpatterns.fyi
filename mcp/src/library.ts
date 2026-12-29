const WRITEUP_FILES = [
  "creational-structural.json",
  "behavioral-concurrency.json",
  "architecture-resource-grasp.json",
  "enterprise.json",
  "integration.json",
  "distributed-cloud.json",
  "domain-modeling.json",
] as const;

const STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "how",
  "i",
  "in",
  "into",
  "is",
  "it",
  "my",
  "need",
  "of",
  "on",
  "or",
  "our",
  "should",
  "that",
  "the",
  "this",
  "to",
  "want",
  "we",
  "when",
  "with",
]);

export type Category = {
  slug: string;
  name: string;
  summary: string;
};

export type Catalog = {
  slug: string;
  name: string;
};

export type PatternIndex = {
  slug: string;
  name: string;
  category: string;
  categories: string[];
  summary: string;
  catalogs: string[];
  aliases: string[];
  related: string[];
};

export type Writeup = {
  slug: string;
  definition: string;
  problem: string;
  symptoms: string[];
  warnings: string[];
  source: {
    title: string;
    authors: string;
    year: number;
    note?: string;
  };
};

export type Comparison = {
  slug: string;
  title: string;
  summary: string;
  question: string;
  patterns: string[];
  rows: { label: string; values: string[] }[];
  guidance: string;
};

export type LibraryData = {
  origin: string;
  categories: Category[];
  catalogs: Catalog[];
  patterns: PatternIndex[];
  writeups: Record<string, Writeup>;
  examples: Record<string, string>;
  comparisons: Comparison[];
  patternBySlug: Map<string, PatternIndex>;
  aliasToSlug: Map<string, string>;
  comparisonBySlug: Map<string, Comparison>;
  comparisonsByPattern: Map<string, Comparison[]>;
};

export type SearchHit = {
  slug: string;
  name: string;
  summary: string;
  url: string;
  score: number;
  matchedOn: string[];
  useWhen: string;
  avoidWhen: string;
  categories: string[];
  aliases: string[];
};

type CacheEntry = {
  origin: string;
  loadedAt: number;
  data: LibraryData;
};

const CACHE_TTL_MS = 5 * 60 * 1000;
let cache: CacheEntry | null = null;

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function stem(token: string): string {
  if (token.endsWith("ing") && token.length > 5) return token.slice(0, -3);
  if (token.endsWith("ies") && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token.endsWith("es") && token.length > 4) return token.slice(0, -2);
  if (token.endsWith("s") && token.length > 3) return token.slice(0, -1);
  return token;
}

export function tokenize(query: string): string[] {
  const tokens = normalize(query)
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOPWORDS.has(token))
    .map(stem);
  return [...new Set(tokens)];
}

function haystackHas(haystack: string, token: string): boolean {
  return new RegExp(`(?:^|[^a-z0-9])${token}`).test(haystack);
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Failed to load ${url}: ${response.status}`);
  }
  return (await response.json()) as T;
}

function indexLibrary(
  origin: string,
  library: {
    categories: Category[];
    catalogs: Catalog[];
    patterns: PatternIndex[];
  },
  writeups: Record<string, Writeup>,
  examples: Record<string, string>,
  comparisons: Comparison[],
): LibraryData {
  const patternBySlug = new Map(library.patterns.map((pattern) => [pattern.slug, pattern]));
  const aliasToSlug = new Map<string, string>();
  for (const pattern of library.patterns) {
    aliasToSlug.set(normalize(pattern.slug), pattern.slug);
    aliasToSlug.set(normalize(pattern.name), pattern.slug);
    for (const alias of pattern.aliases) {
      aliasToSlug.set(normalize(alias), pattern.slug);
    }
  }

  const comparisonBySlug = new Map(comparisons.map((item) => [item.slug, item]));
  const comparisonsByPattern = new Map<string, Comparison[]>();
  for (const comparison of comparisons) {
    for (const slug of comparison.patterns) {
      const list = comparisonsByPattern.get(slug) ?? [];
      list.push(comparison);
      comparisonsByPattern.set(slug, list);
    }
  }

  return {
    origin,
    categories: library.categories,
    catalogs: library.catalogs,
    patterns: library.patterns,
    writeups,
    examples,
    comparisons,
    patternBySlug,
    aliasToSlug,
    comparisonBySlug,
    comparisonsByPattern,
  };
}

export async function loadLibrary(origin: string): Promise<LibraryData> {
  const now = Date.now();
  if (cache && cache.origin === origin && now - cache.loadedAt < CACHE_TTL_MS) {
    return cache.data;
  }

  const base = origin.replace(/\/$/, "");
  const [library, examples, comparisons, ...writeupPayloads] = await Promise.all([
    fetchJson<{ categories: Category[]; catalogs: Catalog[]; patterns: PatternIndex[] }>(
      `${base}/data/library.json`,
    ),
    fetchJson<Record<string, string>>(`${base}/data/examples.json`),
    fetchJson<Comparison[]>(`${base}/data/comparisons.json`),
    ...WRITEUP_FILES.map((file) => fetchJson<Writeup[]>(`${base}/data/writeups/${file}`)),
  ]);

  const writeups: Record<string, Writeup> = {};
  for (const payload of writeupPayloads) {
    for (const writeup of payload) {
      writeups[writeup.slug] = writeup;
    }
  }

  const data = indexLibrary(base, library, writeups, examples, comparisons);
  cache = { origin, loadedAt: now, data };
  return data;
}

export function patternUrl(origin: string, slug: string): string {
  return `${origin.replace(/\/$/, "")}/patterns/${slug}/`;
}

export function comparisonUrl(origin: string, slug: string): string {
  return `${origin.replace(/\/$/, "")}/compare/${slug}/`;
}

export function resolvePattern(data: LibraryData, value: string): PatternIndex | undefined {
  const slug = data.aliasToSlug.get(normalize(value));
  return slug ? data.patternBySlug.get(slug) : undefined;
}

function shortLines(pattern: PatternIndex, writeup: Writeup | undefined): {
  useWhen: string;
  avoidWhen: string;
} {
  const symptom = writeup?.symptoms[0] ?? pattern.summary;
  const warning = writeup?.warnings[0] ?? "Read the pattern page before applying it.";
  return {
    useWhen: `Use ${pattern.name} when ${symptom.charAt(0).toLowerCase()}${symptom.slice(1)}`,
    avoidWhen: `Avoid ${pattern.name}: ${warning}`,
  };
}

export function searchPatterns(
  data: LibraryData,
  query: string,
  options: { category?: string; catalog?: string; limit?: number } = {},
): SearchHit[] {
  const tokens = tokenize(query);
  const queryNorm = normalize(query);
  const limit = Math.min(Math.max(options.limit ?? 5, 1), 8);
  const hits: SearchHit[] = [];

  for (const pattern of data.patterns) {
    if (options.category && !pattern.categories.includes(options.category)) continue;
    if (options.catalog && !pattern.catalogs.includes(options.catalog)) continue;

    const writeup = data.writeups[pattern.slug];
    const example = data.examples[pattern.slug] ?? "";
    const fields = {
      name: normalize(`${pattern.name} ${pattern.slug}`),
      aliases: normalize(pattern.aliases.join(" ")),
      summary: normalize(pattern.summary),
      symptoms: normalize((writeup?.symptoms ?? []).join(" ")),
      problem: normalize(writeup?.problem ?? ""),
      example: normalize(example),
      warnings: normalize((writeup?.warnings ?? []).join(" ")),
    };

    let score = 0;
    const matchedOn: string[] = [];
    const nameLookup = tokens.length > 0 && tokens.length <= 3;

    if (
      queryNorm &&
      (fields.name === queryNorm ||
        pattern.aliases.some((alias) => normalize(alias) === queryNorm) ||
        pattern.slug === queryNorm.replace(/\s+/g, "-"))
    ) {
      score += 100;
      matchedOn.push("name");
    }

    const addFieldScore = (field: keyof typeof fields, weight: number, label: string) => {
      const haystack = fields[field];
      if (!haystack) return 0;
      let matched = 0;
      for (const token of tokens) {
        if (haystackHas(haystack, token) || haystack.includes(token)) matched += 1;
      }
      if (matched > 0) {
        score += matched * weight;
        matchedOn.push(label);
      }
      return matched;
    };

    addFieldScore("name", nameLookup ? 18 : 4, "name");
    addFieldScore("aliases", nameLookup ? 16 : 6, "alias");
    addFieldScore("summary", 8, "summary");
    addFieldScore("symptoms", 14, "symptom");
    addFieldScore("problem", 8, "problem");
    addFieldScore("example", 7, "example");
    addFieldScore("warnings", 3, "warning");

    const combined = Object.values(fields).join(" ");
    const covered = tokens.filter((token) => combined.includes(token)).length;
    if (tokens.length > 0) {
      score += covered * 6;
      score += Math.round((covered / tokens.length) * 20);
      if (covered === tokens.length) score += 16;
      if (!nameLookup && covered < 2 && score < 100) continue;
    }

    if (score <= 0) continue;

    const lines = shortLines(pattern, writeup);
    hits.push({
      slug: pattern.slug,
      name: pattern.name,
      summary: pattern.summary,
      url: patternUrl(data.origin, pattern.slug),
      score,
      matchedOn: [...new Set(matchedOn)],
      useWhen: lines.useWhen,
      avoidWhen: lines.avoidWhen,
      categories: pattern.categories,
      aliases: pattern.aliases,
    });
  }

  hits.sort((left, right) => right.score - left.score || left.name.localeCompare(right.name));
  return hits.slice(0, limit);
}

export function patternDetail(data: LibraryData, pattern: PatternIndex) {
  const writeup = data.writeups[pattern.slug];
  const related = pattern.related
    .map((slug) => data.patternBySlug.get(slug))
    .filter((item): item is PatternIndex => Boolean(item))
    .map((item) => ({
      slug: item.slug,
      name: item.name,
      summary: item.summary,
      url: patternUrl(data.origin, item.slug),
    }));
  const comparisons = (data.comparisonsByPattern.get(pattern.slug) ?? []).map((item) => ({
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    url: comparisonUrl(data.origin, item.slug),
  }));

  return {
    slug: pattern.slug,
    name: pattern.name,
    aliases: pattern.aliases,
    summary: pattern.summary,
    categories: pattern.categories,
    catalogs: pattern.catalogs,
    url: patternUrl(data.origin, pattern.slug),
    definition: writeup?.definition ?? "",
    problem: writeup?.problem ?? "",
    symptoms: writeup?.symptoms ?? [],
    warnings: writeup?.warnings ?? [],
    example: data.examples[pattern.slug] ?? "",
    source: writeup?.source ?? null,
    related,
    comparisons,
  };
}

export function findComparison(
  data: LibraryData,
  input: { slug?: string; patterns?: string[] },
): Comparison | undefined {
  if (input.slug) {
    return data.comparisonBySlug.get(input.slug);
  }
  const slugs = (input.patterns ?? [])
    .map((value) => resolvePattern(data, value)?.slug)
    .filter((slug): slug is string => Boolean(slug));
  if (slugs.length < 2) return undefined;
  return data.comparisons.find((comparison) =>
    slugs.every((slug) => comparison.patterns.includes(slug)),
  );
}
