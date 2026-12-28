# designpatterns.fyi

A clearing house of software design patterns.

## Site

- Home, about, and why pages
- Category index and category pages
- Searchable pattern library
- Catalog pages for each source
- Human sitemap and `sitemap.xml`
- A page for every cataloged pattern

Each pattern page includes a definition, the problem, symptoms, warnings, an original diagram, a worked example, and the earliest or best-known source. Write-ups live in `data/writeups/`.

## Build

```bash
python3 scripts/build.py
```

The source of truth is `data/catalog.mjs`. GitHub Pages can serve the generated files from the repository root.

The shared header and footer live in `header.html` and `footer.html`. The build writes those fragments into every page, so a nav change needs a rebuild and does not require editing every generated page by hand.

## Local preview

```bash
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173`.
