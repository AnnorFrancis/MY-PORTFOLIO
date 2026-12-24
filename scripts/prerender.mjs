import { createServer, transformWithEsbuild } from "vite";
import { renderToString } from "react-dom/server";
import React from "react";
import { readFile, writeFile, mkdir, readdir, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

const configuredOrigin = process.env.SITE_URL || "https://perkinscreatives.com";
const parsedOrigin = new URL(configuredOrigin);
if (parsedOrigin.protocol !== "https:" || parsedOrigin.pathname !== "/" || parsedOrigin.search || parsedOrigin.hash) throw new Error("SITE_URL must be an HTTPS origin without a path, query or fragment");
const origin = parsedOrigin.origin;
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { default: App, pages } = await server.ssrLoadModule("/src/App.jsx");
  const { resolvePage } = await server.ssrLoadModule("/src/routes.jsx");
  const template = await readFile("dist/index.html", "utf8");
  const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));

  // Styles. Each page gets the shared styles (the ones src/main.jsx imports)
  // plus its own (the ones its file in src/pages imports), written into the
  // page so nothing blocks the first paint and no page carries another's styles.
  const styleImports = async (file) =>
    [...(await readFile(file, "utf8")).matchAll(/^import\s+"(\.[^"]+\.css)";?\s*$/gm)].map((m) => resolve(dirname(file), m[1]));
  const sharedStyles = await styleImports("src/main.jsx");
  const usedStyles = new Set(sharedStyles);
  const pageCss = new Map();
  async function stylesFor(name) {
    if (!pageCss.has(name)) {
      const own = await styleImports(`src/pages/${name}.jsx`);
      own.forEach((file) => usedStyles.add(file));
      const source = (await Promise.all([...sharedStyles, ...own].map((file) => readFile(file, "utf8")))).join("\n");
      const { code } = await transformWithEsbuild(source, `${name}.css`, { loader: "css", minify: true, charset: "utf8", target: "es2020", sourcemap: false });
      pageCss.set(name, code.trim());
    }
    return pageCss.get(name);
  }
  const styleLink = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (!styleLink) throw new Error("The built page has no stylesheet link to replace");

  // Scripts. The page's own script file, and anything it imports, is announced
  // in the head so the browser fetches it alongside the main script.
  function scriptsFor(name) {
    const files = new Set();
    const visit = (key) => {
      const chunk = manifest[key];
      if (!chunk || files.has(chunk.file)) return;
      files.add(chunk.file);
      (chunk.imports || []).forEach(visit);
    };
    visit(`src/pages/${name}.jsx`);
    if (!files.size) throw new Error(`No built script found for the page ${name}`);
    return [...files]
      .filter((file) => !template.includes(`/${file}"`))
      .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`)
      .join("");
  }
  for (const page of pages) {
    const url = `${origin}${page.path === "/" ? "/" : page.path}`;
    const image = `${origin}/images/og/${page.image}.png`;
    // The business as search engines should understand it: a professional
    // service in Accra that serves Ghana and clients abroad.
    const organization = {
      "@type": "ProfessionalService",
      "@id": `${origin}/#organization`,
      name: "Perkins_Creatives Tech",
      alternateName: ["Perkins Creatives Tech", "Perkins Creatives"],
      url: `${origin}/`,
      logo: `${origin}/apple-touch-icon.png`,
      image: `${origin}/images/og/home.png`,
      description:
        "Software, website and AI company in Accra, Ghana. Websites, online stores, POS systems, mobile apps, payroll systems, AI chatbots and Meta ads.",
      email: "hello@perkinscreatives.com",
      telephone: "+233200214147",
      priceRange: "GHS 1,500 to GHS 15,000",
      address: { "@type": "PostalAddress", addressLocality: "Accra", addressRegion: "Greater Accra", addressCountry: "GH" },
      areaServed: [{ "@type": "Country", name: "Ghana" }, "Worldwide"],
      contactPoint: [
        { "@type": "ContactPoint", contactType: "sales", telephone: "+233538713916", email: "hello@perkinscreatives.com", availableLanguage: ["English"], areaServed: ["GH", "Worldwide"] },
        { "@type": "ContactPoint", contactType: "customer support", telephone: "+233200214147", availableLanguage: ["English"], areaServed: ["GH", "Worldwide"] },
      ],
      knowsAbout: ["Website design", "E-commerce", "Point of sale systems", "Inventory management software", "Custom software development", "AI chatbots", "Workflow automation", "Paystack and Mobile Money payments"],
      founder: { "@type": "Person", name: "Francis Annor", url: `${origin}/about` },
      sameAs: ["https://www.instagram.com/perkins_creative/", "https://www.facebook.com/profile.php?id=61588510061817", "https://linkedin.com/in/francis-annor-649a0a26a", "https://github.com/AnnorFrancis"],
    };
    const website = {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      url: `${origin}/`,
      name: "Perkins_Creatives Tech",
      alternateName: ["Perkins Creatives Tech", "Perkins Creatives"],
      inLanguage: "en",
      publisher: { "@id": organization["@id"] },
    };
    const schema = { "@context":"https://schema.org", "@graph": [organization, { "@type": page.path === "/about" ? "AboutPage" : page.path === "/contact" ? "ContactPage" : "WebPage", "@id": `${url}#webpage`, name:page.title, description:page.description, url, inLanguage: "en", isPartOf: { "@id": website["@id"] }, publisher:{"@id":`${origin}/#organization`}, ...(page.path.startsWith("/notes/") ? {author:{"@type":"Person",name:"Francis Annor"}} : {}) }, website] };
    if (page.path === "/")
      schema["@graph"].push({
        "@type": "VideoObject",
        name: "Perkins_Creatives Tech: what we build",
        description: "A one-minute film of the websites, business systems, mobile apps, AI assistants and ads we build for businesses in Ghana.",
        thumbnailUrl: `${origin}/videos/master-film.webp`,
        contentUrl: `${origin}/videos/master-film.mp4`,
        uploadDate: "2026-11-19",
        duration: "PT1M4S",
        publisher: { "@id": `${origin}/#organization` },
      });
    // Breadcrumbs for nested pages, so results show "Services > ..." or "Work > ...".
    const [, section, leaf] = page.path.split("/");
    if (leaf && (section === "services" || section === "work")) {
      const crumbs = [
        ["Home", `${origin}/`],
        [section === "services" ? "Services" : "Work", `${origin}/${section}`],
        [page.title.split(" | ")[0], url],
      ];
      schema["@graph"][1].breadcrumb = { "@id": `${url}#breadcrumb` };
      schema["@graph"].push({
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      });
    }
    if (page.path.startsWith("/services/")) {
      const serviceId = url + "#service";
      schema["@graph"][1].mainEntity = { "@id": serviceId };
      schema["@graph"].push({
        "@type": "Service",
        "@id": serviceId,
        name: page.title.split(" | ")[0],
        description: page.description,
        url,
        serviceType: page.title.split(" | ")[0],
        provider: { "@id": organization["@id"] },
        areaServed: [{ "@type": "Country", name: "Ghana" }, "Worldwide"],
        ...(page.price
          ? { offers: { "@type": "Offer", url, priceSpecification: { "@type": "PriceSpecification", priceCurrency: "GHS", minPrice: page.price[0], maxPrice: page.price[1] } } }
          : {}),
      });
    }
    const head = `<meta name="description" content="${escape(page.description)}" />
<link rel="canonical" href="${url}" />${page.path === "/" ? '<link rel="preload" as="image" href="/videos/master-film.webp" fetchpriority="high" />' : ""}
<meta property="og:type" content="${page.path.startsWith("/notes/") ? "article" : "website"}" />
<meta property="og:title" content="${escape(page.title)}" />
<meta property="og:description" content="${escape(page.description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${image}" />
<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${escape(page.title)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escape(page.title)}" />
<meta name="twitter:description" content="${escape(page.description)}" />
<meta name="twitter:image" content="${image}" />
${page.path === "/404" || page.noindex ? '<meta name="robots" content="noindex" />' : ""}
<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`;
    const view = await resolvePage(page.path);
    const body = renderToString(React.createElement(App, { path: page.path, page: view.element, minimal: view.minimal }));
    const css = await stylesFor(view.name);
    // The opening picture is announced before the styles, so its download
    // starts with the first bytes of the page instead of after them.
    const lead = body.match(/<img\b[^>]*fetchpriority="high"[^>]*>/i)?.[0];
    const leadAttr = (name) => lead.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];
    const leadPreload = lead
      ? `\n<link rel="preload" as="image" href="${leadAttr("src")}"${leadAttr("srcset") ? ` imagesrcset="${leadAttr("srcset")}" imagesizes="${leadAttr("sizes") || "100vw"}"` : ""} fetchpriority="high" />`
      : "";
    const html = template
      .replace(styleLink[0], () => `${scriptsFor(view.name)}<style>${css}</style>`)
      .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
      .replace("<!--page-head-->", () => head + leadPreload)
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    const output =
      page.path === "/"
        ? "dist/index.html"
        : page.path === "/404"
          ? "dist/404.html"
          : `dist${page.path}.html`;
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, html);
    console.log(
      `Prerendered ${page.path}: ${body.replace(/<[^>]*>/g, "").length} text characters`,
    );
  }
  // Every stylesheet in src must belong to the shared set or to a page, or its
  // rules would silently go missing from the built pages.
  const allStyles = (await readdir("src", { recursive: true })).filter((file) => file.endsWith(".css")).map((file) => resolve("src", file));
  const orphans = allStyles.filter((file) => !usedStyles.has(file));
  if (orphans.length) throw new Error(`Stylesheets no page imports: ${orphans.join(", ")}`);
  // The combined stylesheet and the build manifest have done their job.
  await rm(join("dist", styleLink[1]));
  await rm("dist/.vite", { recursive: true });
  await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages
      .filter((p) => p.path !== "/404" && !p.noindex)
      .map((p) => `<url><loc>${origin}${p.path}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`)
      .join("")}</urlset>`,
  );
} finally {
  await server.close();
}
