const q = document.getElementById("q");
const category = document.getElementById("category");
const catalog = document.getElementById("catalog");
const list = document.getElementById("library-list");
const count = document.getElementById("library-count");

let searchTimer = 0;
let lastSearchSignature = "";

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesQuery(haystack, query) {
  if (!query) return true;
  return query.split(/\s+/).every((token) => {
    const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(token)}`);
    return pattern.test(haystack);
  });
}

function visibleSlugs() {
  return [...list.querySelectorAll(".card:not(.hidden)")]
    .map((card) => card.dataset.slug)
    .filter(Boolean);
}

function captureLibrarySearch() {
  if (!window.posthog || typeof window.posthog.capture !== "function") return;

  const query = (q.value || "").trim().slice(0, 200);
  const categoryValue = category.value;
  const catalogValue = catalog.value;
  if (!query && !categoryValue && !catalogValue) return;

  const slugs = visibleSlugs();
  const signature = JSON.stringify({
    query,
    category: categoryValue,
    catalog: catalogValue,
    result_count: slugs.length,
    top_slug: slugs[0] || null,
  });
  if (signature === lastSearchSignature) return;
  lastSearchSignature = signature;

  window.posthog.capture("library_search", {
    query: query || null,
    category: categoryValue || null,
    catalog: catalogValue || null,
    result_count: slugs.length,
    returned_slugs: slugs.slice(0, 20),
    top_slug: slugs[0] || null,
    source: "library",
  });
}

function scheduleLibrarySearchCapture() {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(captureLibrarySearch, 700);
}

function applyFilters() {
  const query = (q.value || "").trim().toLowerCase();
  const categoryValue = category.value;
  const catalogValue = catalog.value;
  let visible = 0;

  for (const card of list.querySelectorAll(".card")) {
    const haystack = card.dataset.search || `${card.dataset.name} ${card.dataset.aliases}`;
    const queryMatch = matchesQuery(haystack, query);
    const matchesCategory =
      !categoryValue || card.dataset.categories.split(" ").includes(categoryValue);
    const matchesCatalog =
      !catalogValue || card.dataset.catalogs.split(" ").includes(catalogValue);
    const show = queryMatch && matchesCategory && matchesCatalog;
    card.classList.toggle("hidden", !show);
    if (show) visible += 1;
  }

  count.textContent = `${visible} pattern${visible === 1 ? "" : "s"}`;
  scheduleLibrarySearchCapture();
}

for (const el of [q, category, catalog]) {
  el.addEventListener("input", applyFilters);
  el.addEventListener("change", applyFilters);
}

const initialQuery = new URLSearchParams(window.location.search).get("q");
if (initialQuery) {
  q.value = initialQuery;
  applyFilters();
}
