// Which page an address opens. Each page lives in its own file and is
// downloaded only when a visitor opens it, so no page pays for the others.
// The same function runs when the pages are built (scripts/prerender.mjs) and
// in the browser (src/main.jsx), so both always agree.
import { services } from "./services";
import { projects } from "./content";

const pageFiles = import.meta.glob("./pages/*.jsx");
const open = (name) => pageFiles[`./pages/${name}.jsx`]();

const fixed = {
  "/": "Home",
  "/about": "About",
  "/services": "Services",
  "/contact": "Contact",
  "/work": "Work",
  "/work-with-me": "WorkWithMe",
  "/engineering": "Engineering",
  "/notes/lease-based-push": "Note",
  "/privacy": "Privacy",
};

/**
 * Finds the page for an address.
 * Resolves to `{ name, element, minimal }`: the page file's name, the page
 * ready to render, and whether it uses the short ad-page header and footer.
 * An address that matches nothing gets the not-found page.
 */
export async function resolvePage(path) {
  const address = path.replace(/\/$/, "") || "/";
  if (fixed[address]) {
    const { default: Page } = await open(fixed[address]);
    return { name: fixed[address], element: <Page />, minimal: false };
  }
  if (address === "/start" || address.startsWith("/start/")) {
    const { default: AdLanding, adPages } = await open("AdLanding");
    const page = adPages.find((p) => address === "/start" + (p.slug ? "/" + p.slug : ""));
    if (page) return { name: "AdLanding", element: <AdLanding page={page} />, minimal: true };
  }
  const service = services.find((item) => address === "/services/" + item.slug);
  if (service) {
    const { default: ServicePage } = await open("ServicePage");
    return { name: "ServicePage", element: <ServicePage service={service} />, minimal: false };
  }
  const project = projects.find((p) => address === `/work/${p.slug}`);
  if (project) {
    const { default: CaseStudy } = await open("CaseStudy");
    return { name: "CaseStudy", element: <CaseStudy project={project} />, minimal: false };
  }
  const { default: NotFound } = await open("NotFound");
  return { name: "NotFound", element: <NotFound />, minimal: false };
}
