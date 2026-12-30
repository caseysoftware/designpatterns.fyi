import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";
import {
  comparisonUrl,
  findComparison,
  loadLibrary,
  patternDetail,
  resolvePattern,
  searchPatterns,
} from "./library";
import { readClientContext, type McpClientContext } from "./client";
import { captureEvent } from "./posthog";

type Env = {
  SITE_ORIGIN: string;
  POSTHOG_KEY?: string;
  POSTHOG_HOST?: string;
};

const SERVER_NAME = "fyi.designpatterns/library";
const SERVER_VERSION = "1.0.0";
const SERVER_DESCRIPTION =
  "Read-only design pattern lookup: search by need, read a pattern, and compare lookalikes.";

function jsonResult(payload: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(payload, null, 2) }],
  };
}

function errorResult(message: string) {
  return {
    isError: true,
    content: [{ type: "text" as const, text: message }],
  };
}

function clip(value: string, max = 200): string {
  return value.trim().slice(0, max);
}

function createServer(origin: string, env: Env, ctx: ExecutionContext, client: McpClientContext) {
  const server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  server.registerTool(
    "search_patterns",
    {
      description:
        "Recommend design patterns for a specific need. Search by symptom, problem, alias, or name. Returns a short ranked list with use/avoid guidance and page URLs so a reader can choose.",
      inputSchema: z.object({
        query: z
          .string()
          .min(1)
          .describe("The need, symptom, alias, or pattern name to search for."),
        category: z
          .string()
          .optional()
          .describe("Optional category slug, such as distributed or enterprise."),
        catalog: z
          .string()
          .optional()
          .describe("Optional catalog slug, such as gof or eip."),
        limit: z
          .number()
          .int()
          .min(1)
          .max(8)
          .optional()
          .describe("Maximum number of recommendations. Defaults to 5."),
      }),
    },
    async ({ query, category, catalog, limit }) => {
      const data = await loadLibrary(origin);
      const hits = searchPatterns(data, query, { category, catalog, limit });
      const slugs = hits.map((hit) => hit.slug);
      captureEvent(env, ctx, "mcp_search_patterns", {
        query: clip(query),
        category: category || null,
        catalog: catalog || null,
        limit: limit ?? 5,
        result_count: hits.length,
        returned_slugs: slugs,
        top_slug: slugs[0] || null,
        ...client,
      });
      if (hits.length === 0) {
        return jsonResult({
          query,
          recommendations: [],
          hint: "No pattern matched that need. Try a symptom, a shorter phrase, or list_library for a category.",
        });
      }
      return jsonResult({
        query,
        recommendations: hits.map(({ score: _score, ...hit }) => hit),
        next:
          "Read the top pattern pages, including warnings. If two names are easy to mix up, call compare_patterns.",
      });
    },
  );

  server.registerTool(
    "get_pattern",
    {
      description:
        "Read one pattern by slug, name, or alias. Returns definition, problem, symptoms, warnings, example, source, related patterns, comparisons, and the canonical page URL.",
      inputSchema: z.object({
        pattern: z
          .string()
          .min(1)
          .describe("Pattern slug, name, or alias, such as circuit-breaker or IoC."),
      }),
    },
    async ({ pattern }) => {
      const data = await loadLibrary(origin);
      const match = resolvePattern(data, pattern);
      if (!match) {
        const suggestions = searchPatterns(data, pattern, { limit: 5 }).map((hit) => ({
          slug: hit.slug,
          name: hit.name,
          url: hit.url,
        }));
        captureEvent(env, ctx, "mcp_get_pattern", {
          pattern: clip(pattern),
          found: false,
          slug: null,
          suggestion_slugs: suggestions.map((item) => item.slug),
          ...client,
        });
        return errorResult(
          JSON.stringify(
            {
              error: `No pattern matched ${JSON.stringify(pattern)}.`,
              suggestions,
            },
            null,
            2,
          ),
        );
      }
      captureEvent(env, ctx, "mcp_get_pattern", {
        pattern: clip(pattern),
        found: true,
        slug: match.slug,
        name: match.name,
        ...client,
      });
      return jsonResult(patternDetail(data, match));
    },
  );

  server.registerTool(
    "compare_patterns",
    {
      description:
        "Compare lookalike patterns. Pass a comparison slug, or two or more pattern names or slugs.",
      inputSchema: z.object({
        slug: z
          .string()
          .optional()
          .describe("Comparison slug, such as circuit-breaker-vs-retry."),
        patterns: z
          .array(z.string())
          .optional()
          .describe("Two or more pattern slugs, names, or aliases."),
      }),
    },
    async ({ slug, patterns }) => {
      const data = await loadLibrary(origin);
      const comparison = findComparison(data, { slug, patterns });
      if (!comparison) {
        return errorResult(
          JSON.stringify(
            {
              error: "No comparison matched that request.",
              hint: "Pass a comparison slug, or two pattern names that have a comparison page.",
              available: data.comparisons.map((item) => ({
                slug: item.slug,
                title: item.title,
                url: comparisonUrl(data.origin, item.slug),
              })),
            },
            null,
            2,
          ),
        );
      }
      return jsonResult({
        ...comparison,
        url: comparisonUrl(data.origin, comparison.slug),
        patterns: comparison.patterns.map((patternSlug) => {
          const pattern = data.patternBySlug.get(patternSlug);
          return {
            slug: patternSlug,
            name: pattern?.name ?? patternSlug,
            url: pattern ? `${data.origin}/patterns/${patternSlug}/` : null,
          };
        }),
      });
    },
  );

  server.registerTool(
    "list_library",
    {
      description:
        "List patterns in the library, optionally filtered by category or catalog. Use this to browse; use search_patterns for a specific need.",
      inputSchema: z.object({
        category: z.string().optional().describe("Optional category slug."),
        catalog: z.string().optional().describe("Optional catalog slug."),
      }),
    },
    async ({ category, catalog }) => {
      const data = await loadLibrary(origin);
      const patterns = data.patterns
        .filter((pattern) => (category ? pattern.categories.includes(category) : true))
        .filter((pattern) => (catalog ? pattern.catalogs.includes(catalog) : true))
        .map((pattern) => ({
          slug: pattern.slug,
          name: pattern.name,
          summary: pattern.summary,
          url: `${data.origin}/patterns/${pattern.slug}/`,
        }));
      return jsonResult({
        count: patterns.length,
        categories: data.categories.map((item) => ({ slug: item.slug, name: item.name })),
        catalogs: data.catalogs.map((item) => ({ slug: item.slug, name: item.name })),
        patterns,
      });
    },
  );

  return server;
}

function serverCard(endpoint: string) {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    name: SERVER_NAME,
    title: "designpatterns.fyi",
    description: SERVER_DESCRIPTION,
    version: SERVER_VERSION,
    websiteUrl: "https://designpatterns.fyi/mcp/",
    repository: {
      source: "github",
      url: "https://github.com/caseysoftware/designpatterns.fyi",
      subfolder: "mcp",
    },
    remotes: [
      {
        type: "streamable-http",
        url: endpoint,
        supportedProtocolVersions: ["2026-07-28", "2025-11-25", "2025-03-26"],
      },
    ],
  };
}

function cardResponse(endpoint: string): Response {
  return new Response(JSON.stringify(serverCard(endpoint), null, 2), {
    headers: {
      "Content-Type": "application/mcp-server-card+json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET",
      "Access-Control-Allow-Headers": "Content-Type, If-None-Match",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const origin = env.SITE_ORIGIN || "https://designpatterns.fyi";
    const endpoint = `${url.origin}/mcp`;

    if (request.method === "GET" && (url.pathname === "/mcp/server-card" || url.pathname === "/server-card")) {
      return cardResponse(endpoint);
    }

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/mcp")) {
      return new Response(
        [
          "designpatterns.fyi MCP server",
          "",
          `MCP endpoint: ${endpoint}`,
          `Server card: ${url.origin}/mcp/server-card`,
          "Docs: https://designpatterns.fyi/mcp/",
        ].join("\n"),
        { headers: { "Content-Type": "text/plain; charset=utf-8" } },
      );
    }

    const client = await readClientContext(request);
    const handler = createMcpHandler(() => createServer(origin, env, ctx, client), {
      route: "/mcp",
      responseMode: "json",
    });
    return handler(request, env, ctx);
  },
};
