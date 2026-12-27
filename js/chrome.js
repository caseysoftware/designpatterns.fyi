async function loadFragment(path) {
  const response = await fetch(path, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Could not load ${path}`);
  }
  return response.text();
}

async function mountChrome() {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  const [headerHtml, footerHtml] = await Promise.all([
    loadFragment("/header.html"),
    loadFragment("/footer.html"),
  ]);
  if (header) header.innerHTML = headerHtml;
  if (footer) footer.innerHTML = footerHtml;
}

mountChrome();
