(async () => {
  await new Promise((r) => setTimeout(r, 1400));
  const nav = performance.getEntriesByType("navigation")[0] || {};
  const paints = {};
  for (const p of performance.getEntriesByType("paint")) paints[p.name] = Math.round(p.startTime);
  let lcpMs = 0;
  try {
    lcpMs = await new Promise((resolve) => {
      let value = 0;
      let po;
      try {
        po = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          value = entries[entries.length - 1].startTime;
        });
        po.observe({ type: "largest-contentful-paint", buffered: true });
      } catch {}
      setTimeout(() => {
        try {
          po && po.disconnect();
        } catch {}
        resolve(Math.round(value));
      }, 350);
    });
  } catch {}

  const resources = performance.getEntriesByType("resource");
  const byType = { js: 0, css: 0, image: 0, font: 0, video: 0, other: 0 };
  let transferBytes = 0;
  for (const r of resources) {
    const size = r.transferSize || 0;
    transferBytes += size;
    const t = r.initiatorType;
    const url = r.name;
    if (t === "script" || /\.m?js(\?|$)/.test(url)) byType.js += size;
    else if (t === "link" || t === "css" || /\.css(\?|$)/.test(url)) byType.css += size;
    else if (t === "img" || /\.(png|jpe?g|webp|avif|gif|svg)(\?|$)/.test(url)) byType.image += size;
    else if (/\.(woff2?|ttf|otf)(\?|$)/.test(url)) byType.font += size;
    else if (t === "video" || /\.(mp4|webm)(\?|$)/.test(url)) byType.video += size;
    else byType.other += size;
  }

  const imgs = [...document.images];
  const badImgs = imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute("src"));
  const missingAlt = imgs.filter((i) => !i.hasAttribute("alt")).length;
  const ldNodes = [...document.querySelectorAll('script[type="application/ld+json"]')];
  const ldTypes = [];
  let ldOk = ldNodes.length > 0;
  for (const s of ldNodes) {
    try {
      const data = JSON.parse(s.textContent);
      const graph = data["@graph"] || [data];
      for (const node of graph) ldTypes.push(...[].concat(node["@type"]));
    } catch {
      ldOk = false;
    }
  }

  return JSON.stringify({
    url: location.pathname,
    status: nav.responseStatus || 0,
    title: document.title,
    descLen: (document.querySelector('meta[name="description"]')?.content || "").length,
    canonical: document.querySelector('link[rel="canonical"]')?.href || "",
    robots: (document.querySelector('meta[name="robots"]')?.content || "").includes("index"),
    ogImageAbsolute: (document.querySelector('meta[property="og:image"]')?.content || "").startsWith("https://"),
    h1: document.querySelectorAll("h1").length,
    h2: document.querySelectorAll("h2").length,
    ldOk,
    ldTypes,
    prerendered: document.getElementById("app")?.dataset.prerender === "1",
    headerMounted: (document.getElementById("site-header")?.children.length || 0) > 0,
    headerLinks: document.querySelectorAll("#site-header a").length,
    mainText: (document.getElementById("page-main")?.innerText || "").trim().length,
    images: imgs.length,
    badImgs,
    missingAlt,
    faqItems: document.querySelectorAll("details.faq-item").length,
    canvases: [...document.querySelectorAll("canvas")].map((c) => ({
      id: c.id,
      w: c.width,
      h: c.height,
      hidden: c.classList.contains("hidden"),
    })),
    links: document.querySelectorAll("a[href]").length,
    transferKB: Math.round(transferBytes / 1024),
    byTypeKB: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024)])),
    requests: resources.length,
    dclMs: Math.round(nav.domContentLoadedEventEnd || 0),
    loadMs: Math.round(nav.loadEventEnd || 0),
    fcpMs: paints["first-paint"] || 0,
    fcpContentMs: paints["first-contentful-paint"] || 0,
    lcpMs,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    visibility: document.visibilityState,
  });
})();
