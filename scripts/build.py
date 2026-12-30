#!/usr/bin/env python3
"""Generate the static site from data/catalog.mjs."""

from __future__ import annotations

import hashlib
import json
import re
import shutil
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from diagrams import render_diagram
from writeups import assert_writeups, load_writeups

ROOT = Path(__file__).resolve().parent.parent
POSTHOG_TOKEN = "phc_y7eSLwqeG8nnXo7YqC9Ktq3xTdKaE7KEDhySGqnX8Doc"
POSTHOG_HOST = "https://us.i.posthog.com"
CATALOG_PATH = ROOT / "data" / "catalog.mjs"
AFFILIATE_PATH = ROOT / "data" / "affiliate-books.json"
CITATION_PATH = ROOT / "data" / "citations.json"
ALIASES_PATH = ROOT / "data" / "aliases.json"
COMPARISONS_PATH = ROOT / "data" / "comparisons.json"
EXAMPLES_PATH = ROOT / "data" / "examples.json"


def normalize_title(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", value.lower()).strip()


def load_extra_aliases() -> dict[str, list[str]]:
    if not ALIASES_PATH.exists():
        return {}
    payload = json.loads(ALIASES_PATH.read_text())
    return {slug: list(aliases) for slug, aliases in payload.items()}


def merge_aliases(pattern: dict, extra: dict[str, list[str]]) -> None:
    merged: list[str] = []
    seen = {pattern["name"].lower()}
    for alias in [*pattern["aliases"], *extra.get(pattern["slug"], [])]:
        key = alias.lower()
        if key in seen:
            continue
        seen.add(key)
        merged.append(alias)
    pattern["aliases"] = merged


def load_title_index(path: Path) -> dict[str, str]:
    payload = json.loads(path.read_text())
    index: dict[str, str] = {}
    for book in payload["books"]:
        for name in [book["title"], *book.get("aliases", [])]:
            index[normalize_title(name)] = book["url"]
    return index


def load_affiliate_index() -> dict[str, str]:
    return load_title_index(AFFILIATE_PATH)


def load_citation_index() -> dict[str, str]:
    return load_title_index(CITATION_PATH)


def citation_anchor(title: str, citations: dict[str, str]) -> str:
    url = citations.get(normalize_title(title))
    label = escape(title)
    if not url:
        return f"<cite>{label}</cite>"
    return f'<cite><a href="{escape(url)}">{label}</a></cite>'


def buy_anchor(title: str, affiliates: dict[str, str]) -> str:
    url = affiliates.get(normalize_title(title))
    if not url:
        return ""
    return f' <a href="{escape(url)}" rel="sponsored noopener">Buy</a>'


def slugify(name: str) -> str:
    value = name.lower().replace("'", "").replace("’", "")
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-")


def parse_js_string_array(text: str) -> list[str]:
    return re.findall(r'"([^"]*)"', text)


def parse_catalog() -> tuple[list[dict], list[dict], list[dict]]:
    source = CATALOG_PATH.read_text()

    def extract_export_array(name: str) -> str:
        match = re.search(rf"export const {name} = (\[[\s\S]*?\n\]);", source)
        if not match:
            raise SystemExit(f"Could not find export const {name}")
        raw = match.group(1)
        raw = re.sub(r"([{\[,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:", r'\1"\2":', raw)
        raw = re.sub(r",(\s*[}\]])", r"\1", raw)
        return raw

    categories = json.loads(extract_export_array("categories"))
    catalogs = json.loads(extract_export_array("catalogs"))

    patterns = []
    call_re = re.compile(
        r'p\(\s*"([^"]+)"\s*,\s*("([^"]+)"|\[[^\]]*\])\s*,\s*"([^"]+)"\s*,\s*(\[[^\]]*\])\s*(?:,\s*(\{[\s\S]*?\}))?\s*\)',
    )
    for match in call_re.finditer(source):
        name, category_raw, category_str, summary, catalogs_raw, extra_raw = match.groups()
        extra = {}
        if extra_raw:
            extra_json = re.sub(
                r"([{\[,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:",
                r'\1"\2":',
                extra_raw,
            )
            extra_json = re.sub(r",(\s*[}\]])", r"\1", extra_json)
            extra = json.loads(extra_json)
        if extra.get("categories"):
            categories_for_pattern = extra["categories"]
        elif category_str:
            categories_for_pattern = [category_str]
        else:
            categories_for_pattern = parse_js_string_array(category_raw)
        pattern = {
            "slug": extra.get("slug") or slugify(name),
            "name": name,
            "category": categories_for_pattern[0],
            "categories": categories_for_pattern,
            "summary": summary,
            "catalogs": parse_js_string_array(catalogs_raw),
            "aliases": extra.get("aliases") or [],
            "related": extra.get("related") or [],
            "source": extra.get("source") or parse_js_string_array(catalogs_raw)[0],
            "status": "cataloged",
        }
        patterns.append(pattern)
    if not patterns:
        raise SystemExit("No patterns parsed from catalog.mjs")
    return categories, catalogs, patterns


def assert_catalog(categories, catalogs, patterns) -> None:
    category_slugs = {c["slug"] for c in categories}
    catalog_slugs = {c["slug"] for c in catalogs}
    pattern_slugs = set()
    for pattern in patterns:
        if pattern["slug"] in pattern_slugs:
            raise SystemExit(f"Duplicate pattern slug: {pattern['slug']}")
        pattern_slugs.add(pattern["slug"])
        for category in pattern["categories"]:
            if category not in category_slugs:
                raise SystemExit(f"{pattern['slug']} has unknown category {category}")
        for catalog in pattern["catalogs"]:
            if catalog not in catalog_slugs:
                raise SystemExit(f"{pattern['slug']} has unknown catalog {catalog}")
        for related in pattern["related"]:
            if related not in pattern_slugs and related not in {p["slug"] for p in patterns}:
                raise SystemExit(f"{pattern['slug']} related slug missing: {related}")
    missing = []
    slugs = {p["slug"] for p in patterns}
    for pattern in patterns:
        for related in pattern["related"]:
            if related not in slugs:
                missing.append(f"{pattern['slug']} -> {related}")
    if missing:
        raise SystemExit("Missing related slugs:\n  " + "\n  ".join(missing))


SITE_ORIGIN = "https://designpatterns.fyi"
MCP_ENDPOINT = "https://mcp.designpatterns.fyi/mcp"
MCP_SERVER_CARD = "https://mcp.designpatterns.fyi/mcp/server-card"
PUBLISHER = "CaseySoftware, LLC"
PUBLISHED = "2026-12-27"
UPDATED = "2026-12-27"
OG_IMAGE = "/og.png"
UPDATED_LABEL = "27 December 2026"


def catalog_count_label(count: int) -> str:
    noun = "pattern" if count == 1 else "patterns"
    return f"{count} {noun}"


def catalog_membership_sentence(count: int) -> str:
    if count == 1:
        return "1 pattern from this catalog appears in the library."
    return f"{count} patterns from this catalog appear in the library."


def canonical_url(path: str) -> str:
    if path == "/":
        return f"{SITE_ORIGIN}/"
    return f"{SITE_ORIGIN}{path}"


def clip_description(text: str, limit: int = 155) -> str:
    value = " ".join(text.split())
    if len(value) <= limit:
        return value
    clipped = value[: limit - 1].rsplit(" ", 1)[0].rstrip(".,;:")
    return f"{clipped}…"


def pattern_description(pattern: dict) -> str:
    summary = pattern["summary"].rstrip(".")
    return clip_description(
        f"{pattern['name']}: {summary}. Definition, problem, symptoms, warnings, example, and source."
    )


def pattern_title(name: str) -> str:
    if re.search(r"\bpattern\b", name, re.I):
        return f"{name} · designpatterns.fyi"
    return f"{name} pattern · designpatterns.fyi"


def category_title(name: str) -> str:
    if re.search(r"\bpatterns\b", name, re.I):
        return f"{name} · designpatterns.fyi"
    return f"{name} patterns · designpatterns.fyi"


def catalog_title(catalog: dict) -> str:
    return f"{catalog.get('shortName') or catalog['name']} catalog · designpatterns.fyi"


def as_clause(text: str) -> str:
    value = " ".join(text.split()).rstrip(".")
    if not value:
        return value
    first = value.split()[0]
    if first[0].isupper() and (len(first) == 1 or first[1:].islower()) and first != "I":
        return value[0].lower() + value[1:]
    return value


def symptom_clause(text: str) -> str:
    return as_clause(text)


def category_pattern_phrase(name: str) -> str:
    value = name.lower()
    if value.endswith(" patterns"):
        return value[: -len(" patterns")] + " pattern"
    if value.endswith(" pattern"):
        return value
    return f"{value} pattern"


def indefinite_article(phrase: str) -> str:
    return "an" if phrase[:1].lower() in "aeiou" else "a"


def pattern_short_answer_parts(pattern: dict, writeup: dict, category_name: str) -> tuple[str, str, str]:
    category_phrase = category_pattern_phrase(category_name)
    hazard = pattern["summary"].lower().startswith("a failure mode")
    use_verb = "Watch for" if hazard else "Use"
    warning = " ".join(writeup["warnings"][0].split()).rstrip(".")
    lead = (
        f"{pattern['name']} is {indefinite_article(category_phrase)} {category_phrase}. "
        f"{pattern['summary']}"
    )
    use_line = (
        f"{use_verb} {pattern['name']} when {symptom_clause(writeup['symptoms'][0])}."
    )
    avoid_line = f"Avoid {pattern['name']}: {warning}."
    return lead, use_line, avoid_line


def json_ld_script(payload: dict | list) -> str:
    return (
        '<script type="application/ld+json">'
        + json.dumps(payload, ensure_ascii=False)
        + "</script>"
    )


def breadcrumb_ld(items: list[tuple[str, str]]) -> dict:
    return {
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": index,
                "name": name,
                "item": canonical_url(path),
            }
            for index, (name, path) in enumerate(items, start=1)
        ],
    }


def css_href(prefix: str) -> str:
    digest = hashlib.sha256((ROOT / "css" / "site.css").read_bytes()).hexdigest()[:10]
    return f"{prefix}/css/site.css?v={digest}"


def js_href(prefix: str, name: str) -> str:
    digest = hashlib.sha256((ROOT / "js" / name).read_bytes()).hexdigest()[:10]
    return f"{prefix}/js/{name}?v={digest}"


def posthog_snippet() -> str:
    return f"""<script>
    !function(t,e){{var o,n,p,r;e.__SV||(window.posthog&&window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){{function g(t,e){{var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){{t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{{configurable:!0,enumerable:!0,writable:!0,value:function(t){{var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}}}),Object.defineProperty(u.people,"toString",{{configurable:!0,enumerable:!0,writable:!0,value:function(){{return u.toString(1)+".people (stub)"}}}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])}},e.__SV=1)}}(document,window.posthog||[]);
    posthog.init('{POSTHOG_TOKEN}', {{
        api_host: '{POSTHOG_HOST}',
        defaults: '2026-08-30',
        person_profiles: 'identified_only'
    }});
  </script>"""


def publisher_ld() -> dict:
    return {
        "@type": "Organization",
        "name": PUBLISHER,
        "url": canonical_url("/"),
    }


def chrome_fragment(name: str) -> str:
    return (ROOT / name).read_text().strip()


def page(
    title: str,
    description: str,
    path: str,
    body: str,
    extra_head: str = "",
    json_ld: dict | list | None = None,
    og_type: str = "website",
    robots: str = "",
) -> str:
    depth = 0 if path in {"/", "/404.html"} else len([part for part in path.split("/") if part])
    prefix = "." if depth == 0 else "/".join([".."] * depth)
    canonical = canonical_url(path)
    robots_tag = (
        f'  <meta name="robots" content="{escape(robots)}">\n' if robots else ""
    )
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){{w[l]=w[l]||[];w[l].push({{'gtm.start':
  new Date().getTime(),event:'gtm.js'}});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  }})(window,document,'script','dataLayer','GTM-NC6Z2C8H');</script>
  <!-- End Google Tag Manager -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(title)}</title>
  <meta name="description" content="{escape(description)}">
{robots_tag}  <link rel="canonical" href="{escape(canonical)}">
  <link rel="icon" href="{prefix}/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="{escape(og_type)}">
  <meta property="og:site_name" content="designpatterns.fyi">
  <meta property="og:title" content="{escape(title)}">
  <meta property="og:description" content="{escape(description)}">
  <meta property="og:url" content="{escape(canonical)}">
  <meta property="og:image" content="{escape(canonical_url(OG_IMAGE))}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{escape(title)}">
  <meta name="twitter:description" content="{escape(description)}">
  <meta name="twitter:image" content="{escape(canonical_url(OG_IMAGE))}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,650&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{css_href(prefix)}">
  {json_ld_script(json_ld) if json_ld else ""}
  {extra_head}
</head>
<body>
  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NC6Z2C8H"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->
  <a class="skip" href="#content">Skip to content</a>
  <header class="site-header" id="site-header">
    {chrome_fragment("header.html")}
  </header>
  <main id="content" class="wrap">
    {body}
  </main>
  <footer class="site-footer" id="site-footer">
    {chrome_fragment("footer.html")}
  </footer>
</body>
</html>
"""


def write_page(rel_path: str, html: str) -> None:
    full = ROOT / rel_path
    full.parent.mkdir(parents=True, exist_ok=True)
    full.write_text(html)


def in_category(pattern: dict, slug: str) -> bool:
    return slug in pattern["categories"]


def category_labels(pattern: dict, category_by_slug: dict) -> str:
    return " · ".join(category_by_slug[slug]["name"] for slug in pattern["categories"])


def library_search_text(pattern: dict, writeup: dict) -> str:
    parts = [
        pattern["name"],
        *pattern["aliases"],
        pattern["summary"],
        writeup["problem"],
        *writeup["symptoms"],
    ]
    return " ".join(" ".join(str(part).split()) for part in parts).lower()


def build() -> None:
    categories, catalogs, patterns = parse_catalog()
    assert_catalog(categories, catalogs, patterns)
    writeups = load_writeups()
    assert_writeups(patterns, writeups)
    extra_aliases = load_extra_aliases()
    unknown_alias_slugs = sorted(set(extra_aliases) - {p["slug"] for p in patterns})
    if unknown_alias_slugs:
        raise SystemExit("Unknown alias slugs: " + ", ".join(unknown_alias_slugs))
    for pattern in patterns:
        merge_aliases(pattern, extra_aliases)
    names = {p["name"].lower(): p["slug"] for p in patterns}
    collisions = []
    for pattern in patterns:
        for alias in pattern["aliases"]:
            other = names.get(alias.lower())
            if other and other != pattern["slug"]:
                collisions.append(f"{pattern['slug']} alias {alias!r} matches {other}")
    if collisions:
        raise SystemExit("Alias collisions:\n  " + "\n  ".join(collisions))
    affiliates = load_affiliate_index()
    citations = load_citation_index()
    gof_citation = citations[normalize_title("Design Patterns")]
    gof_buy = buy_anchor("Design Patterns", affiliates)

    category_by_slug = {c["slug"]: c for c in categories}
    catalog_by_slug = {c["slug"]: c for c in catalogs}
    pattern_by_slug = {p["slug"]: p for p in patterns}
    related_by_slug = {p["slug"]: list(p["related"]) for p in patterns}
    for pattern in patterns:
        for related_slug in pattern["related"]:
            reverse = related_by_slug[related_slug]
            if pattern["slug"] not in reverse:
                reverse.append(pattern["slug"])

    examples = json.loads(EXAMPLES_PATH.read_text())
    unknown_example_slugs = sorted(set(examples) - {p["slug"] for p in patterns})
    if unknown_example_slugs:
        raise SystemExit("Unknown example slugs: " + ", ".join(unknown_example_slugs))
    missing_example_slugs = sorted({p["slug"] for p in patterns} - set(examples))
    if missing_example_slugs:
        raise SystemExit("Missing examples: " + ", ".join(missing_example_slugs))
    comparisons = json.loads(COMPARISONS_PATH.read_text())
    comparison_by_pattern: dict[str, list[dict]] = {}
    for comparison in comparisons:
        for slug in comparison["patterns"]:
            if slug not in pattern_by_slug:
                raise SystemExit(f"Comparison {comparison['slug']} names unknown pattern {slug}")
            comparison_by_pattern.setdefault(slug, []).append(comparison)

    for rel in ["index.html", "about", "why", "categories", "patterns", "catalogs", "sitemap", "compare", "glossary", ".well-known"]:
        target = ROOT / rel
        if target.is_dir():
            shutil.rmtree(target)
        elif target.exists():
            target.unlink()
    mcp_page = ROOT / "mcp" / "index.html"
    if mcp_page.exists():
        mcp_page.unlink()

    counts = {
        "patterns": len(patterns),
        "categories": len(categories),
        "catalogs": len(catalogs),
    }

    category_cards = "\n".join(
        f"""<article class="card">
                  <p class="kicker">{len([p for p in patterns if in_category(p, category['slug'])])} patterns</p>
                  <h3><a href="./categories/{category['slug']}/">{escape(category['name'])}</a></h3>
                  <p>{escape(category['summary'])}</p>
                </article>"""
        for category in categories
    )

    write_page(
        "index.html",
        page(
            "Software design patterns · designpatterns.fyi",
            clip_description(
                "A clearing house of software design patterns: definitions, problems, symptoms, warnings, diagrams, examples, and sources."
            ),
            "/",
            f"""
        <section class="hero">
          <p class="kicker">Library</p>
          <h1>A clearing house of software design patterns</h1>
          <p class="lede">Named solutions, the problems they solve, the symptoms that call for them, and the catalogs that recorded them.</p>
          <section class="answer">
            <h2>Short answer</h2>
            <p>designpatterns.fyi is a clearing house of software design patterns. Each pattern page states the problem, the symptoms that call for the pattern, the warnings against using it, an original diagram, a worked example, and the earliest or best-known source.</p>
            <p>The library currently holds {counts['patterns']} patterns in {counts['categories']} categories, drawn from {counts['catalogs']} source catalogs.</p>
            <p>A read-only <a href="./mcp/">MCP server</a> lets an agent search that library by need and get recommended patterns to read.</p>
          </section>
          <p class="stats"><strong>{counts['patterns']}</strong> patterns · <strong>{counts['categories']}</strong> categories · <strong>{counts['catalogs']}</strong> source catalogs</p>
          <p class="actions">
            <a class="button" href="./patterns/">Browse the library</a>
            <a class="button secondary" href="./sitemap/">See the sitemap</a>
          </p>
        </section>
        <section>
          <h2>Start here</h2>
          <div class="grid three">
            <article class="card">
              <h3><a href="./about/">What a pattern is</a></h3>
              <p>A reusable solution to a recurring design problem, written so it can be adapted rather than copied.</p>
            </article>
            <article class="card">
              <h3><a href="./why/">Why patterns exist</a></h3>
              <p>They give teams a shared vocabulary and a record of trade-offs that keep showing up.</p>
            </article>
            <article class="card">
              <h3><a href="./categories/">Categories</a></h3>
              <p>Twelve families, from object creation to architecture, cloud, integration, and domain modeling.</p>
            </article>
          </div>
        </section>
        <section>
          <h2>Categories</h2>
          <div class="grid two">
            {category_cards}
          </div>
        </section>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "WebSite",
                        "name": "designpatterns.fyi",
                        "url": canonical_url("/"),
                        "description": "A clearing house of software design patterns.",
                        "publisher": publisher_ld(),
                        "datePublished": PUBLISHED,
                        "dateModified": UPDATED,
                        "potentialAction": {
                            "@type": "SearchAction",
                            "target": {
                                "@type": "EntryPoint",
                                "urlTemplate": f"{SITE_ORIGIN}/patterns/?q={{search_term_string}}",
                            },
                            "query-input": "required name=search_term_string",
                        },
                    },
                    {
                        "@type": "CollectionPage",
                        "name": "Software design patterns",
                        "url": canonical_url("/"),
                        "description": "A clearing house of software design patterns.",
                    },
                ],
            },
        ),
    )

    write_page(
        "about/index.html",
        page(
            "What is a design pattern? · designpatterns.fyi",
            clip_description("What a software design pattern is, how a pattern page is organized, and how designpatterns.fyi chooses sources."),
            "/about/",
            f"""
        <p class="kicker">About</p>
        <h1>What a design pattern is</h1>
        <p class="lede">A software design pattern is a named, reusable approach to a recurring design problem. It is a description and a template, not a library you import or a block of code you paste.</p>
        <section class="answer">
          <h2>Short answer</h2>
          <p>A software design pattern is a named, reusable approach to a recurring design problem. It describes the forces in a situation, the participants, and the shape of a solution that you still adapt to your code.</p>
          <p>A pattern is a description and a template. It is not a library you import or a block of code you paste.</p>
        </section>
        <p>Christopher Alexander used patterns to describe recurring solutions in architecture. Kent Beck and Ward Cunningham brought that idea to software in 1987. The 1994 book <cite><a href="{escape(gof_citation)}">Design Patterns</a></cite>{gof_buy} by Gamma, Helm, Johnson, and Vlissides made the practice widely known.</p>
        <p>A pattern sits between an algorithm and a finished design. An algorithm lists steps. A pattern names the forces in a situation, the participants, and the shape of a solution you still have to fit to your code.</p>
        <h2>How a pattern page reads</h2>
        <p>Every pattern page uses the same sections:</p>
        <ol>
          <li>Name</li>
          <li>Short answer</li>
          <li>Definition</li>
          <li>Problem it solves</li>
          <li>Symptoms that the pattern may be necessary</li>
          <li>Warnings on when not to use it</li>
          <li>An original diagram</li>
          <li>A worked example</li>
          <li>The earliest or best-known source</li>
          <li>Related patterns</li>
          <li>Comparisons, when a lookalike pattern has a comparison page</li>
          <li>FAQ</li>
          <li>Categories and catalogs</li>
        </ol>
        <p>Related patterns and comparison pages sit after the source. Categories and catalogs sit at the bottom of the page.</p>
        <h2>How sources are chosen</h2>
        <p>Each pattern page cites the earliest or best-known published source used to include that pattern in the library. When a book has both a public citation page and a purchase link, the citation is the source and the purchase link is marked as a buy link. Wikipedia is used when it is the catalog that recorded the pattern, including Entity-Attribute-Value.</p>
        <p>designpatterns.fyi is published by {escape(PUBLISHER)}. This edition was updated on {escape(UPDATED_LABEL)}.</p>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "WebPage",
                        "name": "What a design pattern is",
                        "url": canonical_url("/about/"),
                        "description": "What a software design pattern is, and how this site documents one.",
                    },
                    breadcrumb_ld([("Home", "/"), ("About", "/about/")]),
                ],
            },
        ),
    )

    write_page(
        "why/index.html",
        page(
            "Why use design patterns? · designpatterns.fyi",
            clip_description("Why software teams use design patterns: shared vocabulary, proven structure, visible trade-offs, and the cost of applying a pattern by habit."),
            "/why/",
            """
        <p class="kicker">About</p>
        <h1>Why we use design patterns</h1>
        <p class="lede">Patterns earn their keep as a shared language and as a record of trade-offs that keep appearing in real systems.</p>
        <section class="answer">
          <h2>Short answer</h2>
          <p>Teams use design patterns as a shared vocabulary and as a record of trade-offs that keep appearing in real systems. A pattern is useful when it names a recurring problem and the cost of the usual solutions.</p>
          <p>Avoid applying a pattern by habit. Extra indirection, ceremony, and names can hide a simpler design, and some language features make a pattern unnecessary.</p>
        </section>
        <ul>
          <li><strong>Vocabulary.</strong> Saying “this is a Strategy” is shorter than describing interchangeable algorithms every time.</li>
          <li><strong>Proven structure.</strong> The pattern records a shape that has already survived contact with real constraints.</li>
          <li><strong>Trade-offs made visible.</strong> A good pattern write-up says what you gain and what you pay.</li>
          <li><strong>Teaching.</strong> Patterns give newcomers a map of problems they have not yet met.</li>
        </ul>
        <p>Patterns also have costs. Applied by habit, they add indirection, ceremony, and names that hide a simpler design. Some language features make a pattern unnecessary. Each pattern page includes warnings for when not to use it. The <a href="../criticism/">criticism index</a> gathers those warnings in one place.</p>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "WebPage",
                        "name": "Why we use design patterns",
                        "url": canonical_url("/why/"),
                        "description": "Why software teams use design patterns.",
                    },
                    breadcrumb_ld([("Home", "/"), ("Why", "/why/")]),
                ],
            },
        ),
    )

    write_page(
        "categories/index.html",
        page(
            "Categories · designpatterns.fyi",
            clip_description("Twelve families of software design patterns, from object creation to architecture, cloud, integration, and domain modeling."),
            "/categories/",
            f"""
        <p class="kicker">Library</p>
        <h1>Categories</h1>
        <p class="lede">Catalogs do not share one taxonomy. GoF uses creational, structural, and behavioral. Fowler groups by enterprise concern. Hohpe and Woolf group by messaging role. This site uses twelve families so a reader can browse by the kind of problem, while still filtering by source catalog. A pattern may belong to more than one family.</p>
        <div class="grid two">
          {''.join(
            f'''<article class="card">
                <p class="kicker">{escape(category['scale'])} · {len([p for p in patterns if in_category(p, category['slug'])])} patterns</p>
                <h2><a href="./{category['slug']}/">{escape(category['name'])}</a></h2>
                <p>{escape(category['summary'])}</p>
              </article>'''
            for category in categories
          )}
        </div>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "CollectionPage",
                        "name": "Categories",
                        "url": canonical_url("/categories/"),
                        "description": "Categories of software design patterns.",
                    },
                    breadcrumb_ld([("Home", "/"), ("Categories", "/categories/")]),
                ],
            },
        ),
    )

    cloud_catalog_slugs = [
        "ms-cloud-patterns",
        "azure",
        "aws-cloud-patterns",
        "medium-cloud",
    ]

    for category in categories:
        members = sorted(
            [p for p in patterns if in_category(p, category["slug"])],
            key=lambda item: item["name"],
        )
        cards = "\n".join(
            f"""<article class="card">
                  <p class="kicker">{escape(category_labels(pattern, category_by_slug))}</p>
                  <h2><a href="../../patterns/{pattern['slug']}/">{escape(pattern['name'])}</a></h2>
                  <p>{escape(pattern['summary'])}</p>
                </article>"""
            for pattern in members
        )
        extra = ""
        if category["slug"] == "cloud":
            catalog_cards = "\n".join(
                f"""<article class="card">
                  <p class="kicker">{catalog_by_slug[slug]['year']}</p>
                  <h3><a href="../../catalogs/{slug}/">{escape(catalog_by_slug[slug]['name'])}</a></h3>
                  <p>{escape(catalog_by_slug[slug]['summary'])}</p>
                </article>"""
                for slug in cloud_catalog_slugs
            )
            extra = f"""
          <p>Cloud patterns often also belong to distributed systems, integration, or architecture. Each card lists every family the pattern sits in.</p>
          <h2>Catalogs</h2>
          <div class="grid two">
            {catalog_cards}
          </div>
          <h2>Patterns</h2>
            """
        write_page(
            f"categories/{category['slug']}/index.html",
            page(
                category_title(category["name"]),
                clip_description(
                    f"{category['name']} design patterns. {category['summary']}"
                ),
                f"/categories/{category['slug']}/",
                f"""
          <p class="kicker"><a href="../">Categories</a></p>
          <h1>{escape(category['name'])}</h1>
          <p class="lede">{escape(category['summary'])}</p>
          <section class="answer">
            <h2>Short answer</h2>
            <p>The {escape(category['name'])} family currently holds {len(members)} patterns. A pattern in this family may also belong to other families.</p>
          </section>
          {extra}
          <div class="grid two">
            {cards}
          </div>
        """,
                json_ld={
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "CollectionPage",
                            "name": category_title(category["name"]).replace(" · designpatterns.fyi", ""),
                            "url": canonical_url(f"/categories/{category['slug']}/"),
                            "description": category["summary"],
                        },
                        breadcrumb_ld(
                            [
                                ("Home", "/"),
                                ("Categories", "/categories/"),
                                (category["name"], f"/categories/{category['slug']}/"),
                            ]
                        ),
                    ],
                },
            ),
        )

    library = {
        "categories": categories,
        "catalogs": [{"slug": c["slug"], "name": c["name"]} for c in catalogs],
        "patterns": [
            {
                "slug": p["slug"],
                "name": p["name"],
                "category": p["category"],
                "categories": p["categories"],
                "summary": p["summary"],
                "catalogs": p["catalogs"],
                "aliases": p["aliases"],
                "related": related_by_slug[p["slug"]],
            }
            for p in patterns
        ],
    }
    (ROOT / "data").mkdir(exist_ok=True)
    (ROOT / "data" / "library.json").write_text(json.dumps(library, indent=2) + "\n")

    library_cards = "\n".join(
        f"""<article class="card" data-slug="{escape(pattern['slug'])}" data-name="{escape(pattern['name'].lower())}" data-aliases="{escape(' '.join(pattern['aliases']).lower())}" data-search="{escape(library_search_text(pattern, writeups[pattern['slug']]))}" data-categories="{' '.join(pattern['categories'])}" data-catalogs="{' '.join(pattern['catalogs'])}">
                <p class="kicker">{escape(category_labels(pattern, category_by_slug))}</p>
                <h2><a href="./{pattern['slug']}/">{escape(pattern['name'])}</a></h2>
                <p>{escape(pattern['summary'])}</p>
              </article>"""
        for pattern in sorted(patterns, key=lambda item: item["name"])
    )

    write_page(
        "patterns/index.html",
        page(
            "Pattern library · designpatterns.fyi",
            clip_description(
                "Search the designpatterns.fyi library by name, alias, symptom, or problem, then open a pattern page for the definition, problem, symptoms, warnings, diagram, example, and source."
            ),
            "/patterns/",
            f"""
        <p class="kicker">Library</p>
        <h1>Pattern library</h1>
        <p class="lede">{len(patterns)} patterns gathered from the source catalogs. Search by name, alias, symptom, or problem, then filter by category or catalog. Each pattern page covers the definition, problem, symptoms, warnings, diagram, worked example, and source.</p>
        <form class="filters" id="library-filters">
          <label>Search <input type="search" id="q" name="q" placeholder="Name, alias, symptom, or problem"></label>
          <label>Category
            <select id="category">
              <option value="">All categories</option>
              {''.join(f'<option value="{c["slug"]}">{escape(c["name"])}</option>' for c in categories)}
            </select>
          </label>
          <label>Catalog
            <select id="catalog">
              <option value="">All catalogs</option>
              {''.join(f'<option value="{c["slug"]}">{escape(c["name"])}</option>' for c in catalogs)}
            </select>
          </label>
        </form>
        <p id="library-count">{len(patterns)} patterns</p>
        <div class="grid two" id="library-list">
          {library_cards}
        </div>
      """,
            extra_head=f'{posthog_snippet()}<script src="{js_href("..", "library.js")}" defer></script>',
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "CollectionPage",
                        "name": "Pattern library",
                        "url": canonical_url("/patterns/"),
                        "description": "The library of software design patterns.",
                    },
                    breadcrumb_ld([("Home", "/"), ("Library", "/patterns/")]),
                ],
            },
        ),
    )

    for pattern in patterns:
        writeup = writeups[pattern["slug"]]
        related = [pattern_by_slug[slug] for slug in related_by_slug[pattern["slug"]] if slug in pattern_by_slug]
        category_links = ", ".join(
            f'<a href="../../categories/{slug}/">{escape(category_by_slug[slug]["name"])}</a>'
            for slug in pattern["categories"]
        )
        crumb_links = " · ".join(
            f'<a href="../../categories/{slug}/">{escape(category_by_slug[slug]["name"])}</a>'
            for slug in pattern["categories"]
        )
        aliases = (
            f"<p class=\"aliases\">Also known as {', '.join(escape(a) for a in pattern['aliases'])}</p>"
            if pattern["aliases"]
            else ""
        )
        related_html = ""
        if related:
            related_html = (
                "<section><h2>Related patterns</h2><ul class=\"plain\">"
                + "".join(
                    f'<li><a href="../{item["slug"]}/">{escape(item["name"])}</a></li>'
                    for item in related
                )
                + "</ul></section>"
            )
        example_html = ""
        example_nav = ""
        example = examples.get(pattern["slug"])
        if example:
            example_html = (
                f'<section id="example"><h2>Example</h2><p>{escape(example)}</p></section>'
            )
            example_nav = '<a href="#example">Example</a>'
        comparison_html = ""
        linked = comparison_by_pattern.get(pattern["slug"], [])
        if linked:
            comparison_html = (
                "<section><h2>Comparisons</h2><ul class=\"plain\">"
                + "".join(
                    f'<li><a href="../../compare/{item["slug"]}/">{escape(item["title"])}</a></li>'
                    for item in linked
                )
                + "</ul></section>"
            )
        catalog_links = ", ".join(
            f'<a href="../../catalogs/{slug}/">{escape(catalog_by_slug[slug]["name"])}</a>'
            for slug in pattern["catalogs"]
        )
        symptoms = "".join(f"<li>{escape(item)}</li>" for item in writeup["symptoms"])
        warnings = "".join(f"<li>{escape(item)}</li>" for item in writeup["warnings"])
        source = writeup["source"]
        category_phrase = category_pattern_phrase(category_by_slug[pattern["category"]]["name"])
        hazard = pattern["summary"].lower().startswith("a failure mode")
        use_verb = "Watch for" if hazard else "Use"
        warning = " ".join(writeup["warnings"][0].split()).rstrip(".")
        avoid_line = f"Avoid {escape(pattern['name'])}: {escape(warning)}."
        short_answer = f"""
          <section id="answer" class="answer">
            <h2>Short answer</h2>
            <p><strong>{escape(pattern['name'])}</strong> is {indefinite_article(category_phrase)} {escape(category_phrase)}. {escape(pattern['summary'])}</p>
            <p>{use_verb} {escape(pattern['name'])} when {escape(symptom_clause(writeup['symptoms'][0]))}.</p>
            <p>{avoid_line}</p>
          </section>
        """
        faq_items = [
            (f"What is {pattern['name']}?", writeup["definition"]),
            (f"What problem does {pattern['name']} solve?", writeup["problem"]),
            (f"When should I use {pattern['name']}?", writeup["symptoms"]),
            (f"When should I avoid {pattern['name']}?", writeup["warnings"]),
            (
                f"Which source does this page cite for {pattern['name']}?",
                f"{source['title']}, {source['authors']}, {source['year']}.",
            ),
        ]

        def faq_answer_html(answer: str | list[str]) -> str:
            if isinstance(answer, list):
                items = "".join(f"<li>{escape(item)}</li>" for item in answer)
                return f'<ul class="plain">{items}</ul>'
            return f"<p>{escape(answer)}</p>"

        def faq_answer_text(answer: str | list[str]) -> str:
            if isinstance(answer, list):
                return " ".join(answer)
            return answer

        faq_html = (
            '<section id="faq"><h2>FAQ</h2>'
            + "".join(
                f"<h3>{escape(question)}</h3>{faq_answer_html(answer)}"
                for question, answer in faq_items
            )
            + "</section>"
        )
        source_note = (
            f"<p>{escape(source['note'])}</p>" if source.get("note") else ""
        )
        citation_url = citations.get(normalize_title(source["title"]))
        citation_ld = {
            "@type": "CreativeWork",
            "name": source["title"],
            "author": source["authors"],
            "datePublished": str(source["year"]),
        }
        if citation_url:
            citation_ld["url"] = citation_url
        diagram_svg = render_diagram(writeup["diagram"])
        write_page(
            f"patterns/{pattern['slug']}/index.html",
            page(
                pattern_title(pattern["name"]),
                pattern_description(pattern),
                f"/patterns/{pattern['slug']}/",
                f"""
          <p class="kicker"><a href="../">Library</a> · {crumb_links}</p>
          <h1>{escape(pattern['name'])}</h1>
          {aliases}
          <p class="lede">{escape(pattern['summary'])}</p>
          {short_answer}
          <nav class="section-nav" aria-label="On this page">
            <a href="#answer">Short answer</a>
            <a href="#definition">Definition</a>
            <a href="#problem">Problem</a>
            <a href="#symptoms">Symptoms</a>
            <a href="#warnings">Warnings</a>
            <a href="#diagram">Diagram</a>
            {example_nav}
            <a href="#source">Source</a>
            <a href="#faq">FAQ</a>
          </nav>
          <section id="definition">
            <h2>Definition</h2>
            <p>{escape(writeup['definition'])}</p>
          </section>
          <section id="problem">
            <h2>Problem</h2>
            <p>{escape(writeup['problem'])}</p>
          </section>
          <section id="symptoms">
            <h2>Symptoms</h2>
            <p>This pattern may be necessary when:</p>
            <ul>{symptoms}</ul>
          </section>
          <section id="warnings">
            <h2>Warnings</h2>
            <ul>{warnings}</ul>
          </section>
          <section id="diagram">
            <h2>Diagram</h2>
            <figure class="diagram-figure">
              {diagram_svg}
              <figcaption>{escape(writeup['diagram']['caption'])}</figcaption>
            </figure>
          </section>
          {example_html}
          <section id="source">
            <h2>Source</h2>
            <p>{citation_anchor(source['title'], citations)}, {escape(source['authors'])}, {escape(str(source['year']))}.{buy_anchor(source['title'], affiliates)}</p>
            {source_note}
          </section>
          {related_html}
          {comparison_html}
          {faq_html}
          <dl class="meta">
            <div><dt>Categories</dt><dd>{category_links}</dd></div>
            <div><dt>Catalogs</dt><dd>{catalog_links}</dd></div>
          </dl>
          <p class="byline">Published by {escape(PUBLISHER)}. Updated {escape(UPDATED_LABEL)}.</p>
        """,
                json_ld={
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "TechArticle",
                            "headline": pattern["name"],
                            "name": pattern["name"],
                            "description": writeup["definition"],
                            "url": canonical_url(f"/patterns/{pattern['slug']}/"),
                            "image": canonical_url(OG_IMAGE),
                            "datePublished": PUBLISHED,
                            "dateModified": UPDATED,
                            "citation": citation_ld,
                            "publisher": publisher_ld(),
                            "about": {
                                "@type": "DefinedTerm",
                                "name": pattern["name"],
                                "description": writeup["definition"],
                                "alternateName": pattern["aliases"],
                                "inDefinedTermSet": canonical_url("/patterns/"),
                            },
                        },
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                {
                                    "@type": "Question",
                                    "name": question,
                                    "acceptedAnswer": {
                                        "@type": "Answer",
                                        "text": faq_answer_text(answer),
                                    },
                                }
                                for question, answer in faq_items
                            ],
                        },
                        breadcrumb_ld(
                            [
                                ("Home", "/"),
                                ("Library", "/patterns/"),
                                (pattern["name"], f"/patterns/{pattern['slug']}/"),
                            ]
                        ),
                    ],
                },
                og_type="article",
            ),
        )

    write_page(
        "catalogs/index.html",
        page(
            "Catalogs · designpatterns.fyi",
            clip_description(
                "Source catalogs used to build the designpatterns.fyi library, from Gang of Four and POSA to enterprise, messaging, and cloud catalogs."
            ),
            "/catalogs/",
            f"""
        <p class="kicker">Sources</p>
        <h1>Catalogs</h1>
        <p class="lede">The library is a union of these catalogs, with duplicate names merged into one entry.</p>
        <div class="grid two">
          {''.join(
            f'''<article class="card">
                <p class="kicker">{catalog['year']} · {catalog_count_label(len([p for p in patterns if catalog['slug'] in p['catalogs']]))} on this site</p>
                <h2><a href="./{catalog['slug']}/">{escape(catalog['name'])}</a></h2>
                <p>{escape(catalog['summary'])}</p>
              </article>'''
            for catalog in catalogs
          )}
        </div>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "CollectionPage",
                        "name": "Catalogs",
                        "url": canonical_url("/catalogs/"),
                        "description": "Source catalogs used to build the library.",
                    },
                    breadcrumb_ld([("Home", "/"), ("Catalogs", "/catalogs/")]),
                ],
            },
        ),
    )

    for catalog in catalogs:
        members = sorted(
            [p for p in patterns if catalog["slug"] in p["catalogs"]],
            key=lambda item: item["name"],
        )
        items = "\n".join(
            f'<li><a href="../../patterns/{pattern["slug"]}/">{escape(pattern["name"])}</a> — {escape(pattern["summary"])}</li>'
            for pattern in members
        )
        write_page(
            f"catalogs/{catalog['slug']}/index.html",
            page(
                catalog_title(catalog),
                clip_description(
                    f"{catalog.get('shortName') or catalog['name']}: {catalog['summary']}"
                ),
                f"/catalogs/{catalog['slug']}/",
                f"""
          <p class="kicker"><a href="../">Catalogs</a></p>
          <h1>{escape(catalog['name'])}</h1>
          <p class="lede">{escape(catalog['summary'])}</p>
          <p>{escape(catalog['authors'])} · {catalog['year']} · <a href="{escape(catalog['url'])}">Source</a>{buy_anchor(catalog['name'], affiliates)}</p>
          <p>{catalog_membership_sentence(len(members))}</p>
          <ol class="pattern-index">
            {items}
          </ol>
        """,
                json_ld={
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "CollectionPage",
                            "name": catalog["name"],
                            "url": canonical_url(f"/catalogs/{catalog['slug']}/"),
                            "description": catalog["summary"],
                        },
                        breadcrumb_ld(
                            [
                                ("Home", "/"),
                                ("Catalogs", "/catalogs/"),
                                (catalog["name"], f"/catalogs/{catalog['slug']}/"),
                            ]
                        ),
                    ],
                },
            ),
        )

    comparison_cards = "\n".join(
        f"""<article class="card">
              <h2><a href="./{item['slug']}/">{escape(item['title'])}</a></h2>
              <p>{escape(item['summary'])}</p>
            </article>"""
        for item in comparisons
    )
    write_page(
        "compare/index.html",
        page(
            "Pattern comparisons · designpatterns.fyi",
            clip_description("Side-by-side comparisons of software design patterns that are easy to mix up."),
            "/compare/",
            f"""
        <p class="kicker">Library</p>
        <h1>Pattern comparisons</h1>
        <p class="lede">These pages separate patterns that share a vocabulary but solve different problems.</p>
        <div class="grid two">
          {comparison_cards}
        </div>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "CollectionPage",
                        "name": "Pattern comparisons",
                        "url": canonical_url("/compare/"),
                        "description": "Side-by-side comparisons of software design patterns that are easy to mix up.",
                    },
                    breadcrumb_ld([("Home", "/"), ("Comparisons", "/compare/")]),
                ],
            },
        ),
    )

    for comparison in comparisons:
        headers = "".join(
            f'<th><a href="../../patterns/{slug}/">{escape(pattern_by_slug[slug]["name"])}</a></th>'
            for slug in comparison["patterns"]
        )
        rows = "\n".join(
            "<tr><th>"
            + escape(row["label"])
            + "</th>"
            + "".join(f"<td>{escape(value)}</td>" for value in row["values"])
            + "</tr>"
            for row in comparison["rows"]
        )
        names = [pattern_by_slug[slug]["name"] for slug in comparison["patterns"]]
        if len(names) == 2:
            difference_q = f"What is the difference between {names[0]} and {names[1]}?"
        else:
            difference_q = f"What is the difference among {', '.join(names[:-1])}, and {names[-1]}?"
        faq_items = [
            (difference_q, comparison["summary"]),
            (comparison["question"], comparison["guidance"]),
        ]
        use_when = next((row for row in comparison["rows"] if row["label"] == "Use when"), None)
        if use_when:
            faq_items.append(
                (
                    "When should I use each pattern?",
                    " ".join(
                        f"{pattern_by_slug[slug]['name']}: {value}"
                        for slug, value in zip(comparison["patterns"], use_when["values"])
                    ),
                )
            )
        faq_html = (
            '<section id="faq"><h2>FAQ</h2>'
            + "".join(
                f"<h3>{escape(question)}</h3><p>{escape(answer)}</p>"
                for question, answer in faq_items
            )
            + "</section>"
        )
        write_page(
            f"compare/{comparison['slug']}/index.html",
            page(
                f"{comparison['title']} · designpatterns.fyi",
                clip_description(comparison["summary"]),
                f"/compare/{comparison['slug']}/",
                f"""
          <p class="kicker"><a href="../">Comparisons</a></p>
          <h1>{escape(comparison['title'])}</h1>
          <p class="lede">{escape(comparison['summary'])}</p>
          <section class="answer">
            <h2>Short answer</h2>
            <p>{escape(comparison['question'])}</p>
            <p>{escape(comparison['guidance'])}</p>
          </section>
          <table class="compare">
            <thead><tr><th></th>{headers}</tr></thead>
            <tbody>
              {rows}
            </tbody>
          </table>
          {faq_html}
        """,
                json_ld={
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "WebPage",
                            "name": comparison["title"],
                            "url": canonical_url(f"/compare/{comparison['slug']}/"),
                            "description": comparison["summary"],
                        },
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                {
                                    "@type": "Question",
                                    "name": question,
                                    "acceptedAnswer": {
                                        "@type": "Answer",
                                        "text": answer,
                                    },
                                }
                                for question, answer in faq_items
                            ],
                        },
                        breadcrumb_ld(
                            [
                                ("Home", "/"),
                                ("Comparisons", "/compare/"),
                                (comparison["title"], f"/compare/{comparison['slug']}/"),
                            ]
                        ),
                    ],
                },
            ),
        )

    glossary_terms = [
        (
            "Pattern",
            "A named, reusable approach to a recurring design problem. It is a description and a template, not a library.",
        ),
        (
            "Catalog",
            "A published collection that recorded one or more patterns, such as a book, paper, or public reference.",
        ),
        (
            "Category",
            "A family used to browse patterns by the kind of problem they address. A pattern may belong to more than one family.",
        ),
        ("Alias", "Another name people use for the same pattern."),
        ("Short answer", "A compact statement of what the pattern is, when to use it, and when to avoid it."),
        ("Symptom", "A sign that the pattern may be necessary."),
        ("Warning", "A reason not to use the pattern, or a cost it introduces."),
        ("Diagram", "An original figure that shows the participants and how they collaborate."),
        ("Example", "A short worked situation that shows the pattern in use."),
        ("Source", "The earliest or best-known published description cited on the pattern page."),
        ("FAQ", "The questions a pattern or comparison page answers in a form that can be quoted directly."),
        (
            "Related pattern",
            "A neighboring pattern that is often confused with this one or used beside it.",
        ),
    ]
    glossary_html = "\n".join(
        f"          <div><dt>{escape(name)}</dt><dd>{escape(description)}</dd></div>"
        for name, description in glossary_terms
    )
    write_page(
        "glossary/index.html",
        page(
            "Glossary · designpatterns.fyi",
            clip_description(
                "Definitions of the design-pattern terms used on designpatterns.fyi, including short answer, category, catalog, symptom, warning, example, and source."
            ),
            "/glossary/",
            f"""
        <p class="kicker">Site</p>
        <h1>Glossary</h1>
        <p class="lede">These are the terms this site uses on every pattern page.</p>
        <dl class="meta">
{glossary_html}
        </dl>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "DefinedTermSet",
                        "name": "designpatterns.fyi glossary",
                        "url": canonical_url("/glossary/"),
                        "hasDefinedTerm": [
                            {
                                "@type": "DefinedTerm",
                                "name": name,
                                "description": description,
                                "inDefinedTermSet": canonical_url("/glossary/"),
                            }
                            for name, description in glossary_terms
                        ],
                    },
                    breadcrumb_ld([("Home", "/"), ("Glossary", "/glossary/")]),
                ],
            },
        ),
    )

    criticism_items = "\n".join(
        f"""<article class="card">
                <h2><a href="../patterns/{pattern['slug']}/">{escape(pattern['name'])}</a></h2>
                <ul class="plain">
                  {''.join(f'<li>{escape(item)}</li>' for item in writeups[pattern['slug']]['warnings'])}
                </ul>
              </article>"""
        for pattern in sorted(patterns, key=lambda item: item["name"])
    )
    write_page(
        "criticism/index.html",
        page(
            "When not to use a pattern · designpatterns.fyi",
            clip_description(
                "A criticism index of software design patterns, listing the warnings and costs that argue against each pattern."
            ),
            "/criticism/",
            f"""
        <p class="kicker">Library</p>
        <h1>When not to use a pattern</h1>
        <p class="lede">Every pattern page records warnings. This index gathers those warnings so a reader can see when a named pattern is the wrong tool.</p>
        <section class="answer">
          <h2>Short answer</h2>
          <p>A design pattern is the wrong tool when its warnings apply: the problem is simpler than the pattern, the cost of the extra structure is higher than the benefit, or a language feature already solves the problem.</p>
          <p>Use this index to scan the recorded warnings for every pattern in the library.</p>
        </section>
        <div class="grid two">
          {criticism_items}
        </div>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "CollectionPage",
                        "name": "When not to use a pattern",
                        "url": canonical_url("/criticism/"),
                        "description": "A criticism index of software design patterns, listing the warnings and costs that argue against each pattern.",
                    },
                    breadcrumb_ld([("Home", "/"), ("Criticism", "/criticism/")]),
                ],
            },
        ),
    )

    sitemap_sections = [
        (
            "Site",
            [
                ("/", "Home"),
                ("/about/", "What a design pattern is"),
                ("/why/", "Why we use patterns"),
                ("/categories/", "Categories"),
                ("/patterns/", "Pattern library"),
                ("/compare/", "Pattern comparisons"),
                ("/criticism/", "When not to use a pattern"),
                ("/catalogs/", "Catalogs"),
                ("/glossary/", "Glossary"),
                ("/mcp/", "MCP server"),
                ("/sitemap/", "Sitemap"),
            ],
        ),
        ("Categories", [(f"/categories/{c['slug']}/", c["name"]) for c in categories]),
        ("Catalogs", [(f"/catalogs/{c['slug']}/", c["name"]) for c in catalogs]),
    ]

    def sitemap_href(href: str) -> str:
        return "../" if href == "/" else f"..{href}"

    pattern_sitemap = "\n".join(
        f"""<h3>{escape(category['name'])}</h3>
                <ul class="plain columns">
                  {''.join(f'<li><a href="../patterns/{p["slug"]}/">{escape(p["name"])}</a></li>' for p in sorted([item for item in patterns if in_category(item, category['slug'])], key=lambda item: item['name']))}
                </ul>"""
        for category in categories
    )

    write_page(
        "sitemap/index.html",
        page(
            "Sitemap · designpatterns.fyi",
            clip_description(
                "Sitemap for designpatterns.fyi, listing categories, catalogs, comparisons, and every pattern page in the library."
            ),
            "/sitemap/",
            f"""
        <p class="kicker">Site</p>
        <h1>Sitemap</h1>
        <p class="lede">The map of the site. Each pattern page carries a definition, problem, symptoms, warnings, diagram, worked example, and source.</p>
        {''.join(
            f'''<section>
              <h2>{escape(title)}</h2>
              <ul class="plain">
                {''.join(f'<li><a href="{sitemap_href(href)}">{escape(label)}</a></li>' for href, label in links)}
              </ul>
            </section>'''
            for title, links in sitemap_sections
        )}
        <section>
          <h2>Patterns</h2>
          {pattern_sitemap}
        </section>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "WebPage",
                        "name": "Sitemap",
                        "url": canonical_url("/sitemap/"),
                        "description": "Sitemap for designpatterns.fyi.",
                    },
                    breadcrumb_ld([("Home", "/"), ("Sitemap", "/sitemap/")]),
                ],
            },
        ),
    )

    urls = [
        "/",
        "/about/",
        "/why/",
        "/categories/",
        "/patterns/",
        "/compare/",
        "/criticism/",
        "/catalogs/",
        "/glossary/",
        "/mcp/",
        "/sitemap/",
        *[f"/categories/{c['slug']}/" for c in categories],
        *[f"/compare/{item['slug']}/" for item in comparisons],
        *[f"/catalogs/{c['slug']}/" for c in catalogs],
        *[f"/patterns/{p['slug']}/" for p in patterns],
    ]
    xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    xml.extend(
        f"  <url><loc>https://designpatterns.fyi{loc}</loc><lastmod>{UPDATED}</lastmod></url>"
        for loc in urls
    )
    xml.append("</urlset>\n")
    (ROOT / "sitemap.xml").write_text("\n".join(xml))

    llms = [
        "# designpatterns.fyi",
        "",
        f"> A clearing house of software design patterns, published by {PUBLISHER}. Updated {UPDATED}. The library holds {counts['patterns']} patterns in {counts['categories']} categories, drawn from {counts['catalogs']} source catalogs. Each pattern page gives a short answer, a definition, the problem, symptoms, warnings, a diagram, a worked example, an FAQ, and the earliest or best-known source.",
        "",
        "## Site",
        f"- [Home]({canonical_url('/')}): Library overview",
        f"- [What a design pattern is]({canonical_url('/about/')}): Definition and page structure",
        f"- [Why we use patterns]({canonical_url('/why/')}): Vocabulary, trade-offs, and costs",
        f"- [Categories]({canonical_url('/categories/')}): Twelve families of patterns",
        f"- [Pattern library]({canonical_url('/patterns/')}): Searchable list of every pattern by name, alias, symptom, or problem",
        f"- [Comparisons]({canonical_url('/compare/')}): Patterns that are easy to mix up",
        f"- [When not to use a pattern]({canonical_url('/criticism/')}): Warnings and costs for every pattern",
        f"- [Catalogs]({canonical_url('/catalogs/')}): Source catalogs used to build the library",
        f"- [Glossary]({canonical_url('/glossary/')}): Terms used on this site",
        f"- [Sitemap]({canonical_url('/sitemap/')}): Full site map",
        f"- [Full library extract]({canonical_url('/llms-full.txt')}): Short answers for every pattern",
        f"- [MCP server]({canonical_url('/mcp/')}): Read-only tools for searching, reading, and comparing patterns",
        "",
        "## Categories",
    ]
    llms.extend(
        f"- [{category['name']}]({canonical_url('/categories/' + category['slug'] + '/')}): {category['summary']}"
        for category in categories
    )
    llms.extend(["", "## Comparisons"])
    llms.extend(
        f"- [{item['title']}]({canonical_url('/compare/' + item['slug'] + '/')}): {item['summary']}"
        for item in comparisons
    )
    llms.extend(["", "## Catalogs"])
    llms.extend(
        f"- [{catalog['name']}]({canonical_url('/catalogs/' + catalog['slug'] + '/')}): {catalog['summary']}"
        for catalog in catalogs
    )
    llms.extend(["", "## Patterns"])
    llms.extend(
        f"- [{pattern['name']}]({canonical_url('/patterns/' + pattern['slug'] + '/')}): {pattern['summary']}"
        for pattern in sorted(patterns, key=lambda item: item["name"])
    )
    llms.append("")
    (ROOT / "llms.txt").write_text("\n".join(llms))

    llms_full = [
        "# designpatterns.fyi full library",
        "",
        f"> A clearing house of software design patterns, published by {PUBLISHER}. Updated {UPDATED}. The library holds {counts['patterns']} patterns in {counts['categories']} categories, drawn from {counts['catalogs']} source catalogs. Each entry below is the short answer from the pattern page.",
        "",
        "## Patterns",
        "",
    ]
    for pattern in sorted(patterns, key=lambda item: item["name"]):
        lead, use_line, avoid_line = pattern_short_answer_parts(
            pattern, writeups[pattern["slug"]], category_by_slug[pattern["category"]]["name"]
        )
        llms_full.extend(
            [
                f"### {pattern['name']}",
                "",
                canonical_url(f"/patterns/{pattern['slug']}/"),
                "",
                lead,
                "",
                use_line,
                "",
                avoid_line,
                "",
            ]
        )
    (ROOT / "llms-full.txt").write_text("\n".join(llms_full))

    write_page(
        "mcp/index.html",
        page(
            "MCP server · designpatterns.fyi",
            clip_description(
                "Connect an agent to the designpatterns.fyi library. Search by need, read a pattern, and compare lookalikes."
            ),
            "/mcp/",
            f"""
        <p class="kicker">Agents</p>
        <h1>MCP server</h1>
        <p class="lede">A read-only Model Context Protocol server for this library. An agent can ask for patterns that fit a specific need, then read the recommended pages and choose.</p>
        <section class="answer">
          <h2>Short answer</h2>
          <p>Connect a compatible client to <code>{escape(MCP_ENDPOINT)}</code>. The server reads the same JSON that builds this site.</p>
          <p>Use <code>search_patterns</code> for a need, <code>get_pattern</code> for one write-up, <code>compare_patterns</code> for lookalikes, and <code>list_library</code> to browse.</p>
        </section>
        <h2>Connect</h2>
        <p>In Cursor, add this to <code>mcp.json</code>:</p>
        <pre><code>{{
  "mcpServers": {{
    "designpatterns": {{
      "url": "{escape(MCP_ENDPOINT)}"
    }}
  }}
}}</code></pre>
        <h2>Tools</h2>
        <ul class="plain">
          <li><strong>search_patterns</strong> — Recommend patterns for a symptom, problem, alias, or name. Each hit includes use and avoid guidance plus the page URL.</li>
          <li><strong>get_pattern</strong> — Read one pattern by slug, name, or alias, including warnings and the cited source.</li>
          <li><strong>compare_patterns</strong> — Return a comparison page, such as Circuit Breaker vs Retry.</li>
          <li><strong>list_library</strong> — List patterns, optionally filtered by category or catalog.</li>
        </ul>
        <h2>Discovery</h2>
        <ul class="plain">
          <li><a href="/.well-known/ai-catalog.json">AI catalog</a></li>
          <li><a href="{escape(MCP_SERVER_CARD)}">Server card</a></li>
          <li><a href="{escape(MCP_ENDPOINT)}">MCP endpoint</a></li>
        </ul>
      """,
            json_ld={
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "WebPage",
                        "name": "MCP server",
                        "url": canonical_url("/mcp/"),
                        "description": "Read-only MCP server for the designpatterns.fyi library.",
                    },
                    breadcrumb_ld([("Home", "/"), ("MCP server", "/mcp/")]),
                ],
            },
        ),
    )

    well_known = ROOT / ".well-known"
    well_known.mkdir(parents=True, exist_ok=True)
    (well_known / "ai-catalog.json").write_text(
        json.dumps(
            {
                "specVersion": "1.0",
                "entries": [
                    {
                        "identifier": "urn:air:designpatterns.fyi:mcp:library",
                        "type": "application/mcp-server-card+json",
                        "url": MCP_SERVER_CARD,
                    }
                ],
            },
            indent=2,
        )
        + "\n"
    )

    write_page(
        "404.html",
        page(
            "Page not found · designpatterns.fyi",
            clip_description(
                "The requested designpatterns.fyi page was not found. Start from the pattern library or the sitemap."
            ),
            "/404.html",
            """
        <p class="kicker">Missing page</p>
        <h1>That page is not in the library</h1>
        <p class="lede">The address may be mistyped, or the page may have moved. Start from the library or the sitemap.</p>
        <p class="actions">
          <a class="button" href="./patterns/">Browse the library</a>
          <a class="button secondary" href="./sitemap/">See the sitemap</a>
        </p>
      """,
            robots="noindex, follow",
        ),
    )

    print(f"Built {len(patterns)} patterns, {len(categories)} categories, {len(catalogs)} catalogs.")


if __name__ == "__main__":
    build()
