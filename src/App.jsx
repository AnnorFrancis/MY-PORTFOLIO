import { services } from "./services";
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { projects, pages } from "./content";
import { TextLink, CookieChoice, callDisplay, callLink, whatsappDisplay } from "./ui";
import { whatsapp, useReveal, Wordmark, Footer } from "./shared";
import ServicePage from "./pages/ServicePage";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdLanding, { adPages } from "./pages/AdLanding";
import Privacy from "./pages/Privacy";
import Home from "./pages/Home";
import Work from "./pages/Work";
import CaseStudy from "./pages/CaseStudy";
import WorkWithMe from "./pages/WorkWithMe";
import Engineering from "./pages/Engineering";
import Note from "./pages/Note";
import NotFound from "./pages/NotFound";

/* ----------------------------------------------------------------- chrome */
const navItems = [
  ["/services", "Services"],
  ["/work", "Work"],
  ["/about", "Team"],
  ["/work-with-me", "Prices"],
];

// Clear over the dark opening scene of a page, solid cream after a little
// scrolling, solid from the start on pages without one. It slides away while the visitor scrolls down and comes back
// on the way up. On phones the menu is a full-screen black panel.
function Header({ path, minimal = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) < 8) return;
      setAway(y > last && y > 320);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // The page behind the open phone menu does not scroll.
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const wide = window.matchMedia("(min-width: 900px)");
    const close = () => wide.matches && setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [open]);
  function closeOnEscape(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }
  const state = `${scrolled ? " is-scrolled" : ""}${away && !open ? " is-away" : ""}${open ? " is-open" : ""}`;
  if (minimal)
    return (
      <header className={`st-header st-header--min${state}`}>
        <div className="st-header-in st-wrap">
          <a className="st-header-mark" href="/">
            <Wordmark />
          </a>
          <div className="st-header-actions">
            <a className="st-header-call" href="tel:+233200214147">Call</a>
            <a className="st-btn st-btn--wa st-btn--small" href={whatsapp}>
              WhatsApp
            </a>
          </div>
        </div>
      </header>
    );
  const current = (href) =>
    path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined;
  return (
    <header
      className={`st-header${state}`}
      onKeyDown={closeOnEscape}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="st-header-in st-wrap">
        <a className="st-header-mark" href="/">
          <Wordmark />
        </a>
        <button
          ref={toggle}
          type="button"
          className="st-menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
        <nav
          id="site-nav"
          className="st-nav"
          aria-label="Main navigation"
          onClick={(event) => {
            if (event.target.closest("a")) setOpen(false);
          }}
        >
          {navItems.map(([href, label]) =>
            href === "/services" ? (
              <div className="st-nav-item" key={href}>
                <a className="st-nav-link" href={href} aria-current={current(href)}>
                  {label}
                  <svg className="st-caret" viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="m2 4 4 4 4-4" />
                  </svg>
                </a>
                <div className="st-drop">
                  <ul aria-label="Our services">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <a href={"/services/" + s.slug} aria-current={current("/services/" + s.slug)}>
                          <strong>{s.name}</strong>
                          <small>{s.short}</small>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <TextLink className="st-drop-all" href="/services">All services</TextLink>
                </div>
              </div>
            ) : (
              <a key={href} className="st-nav-link" href={href} aria-current={current(href)}>
                {label}
              </a>
            ),
          )}
          <a className="st-btn st-btn--nav st-btn--small st-nav-cta" href="/contact" aria-current={current("/contact")}>
            Contact
          </a>
          <div className="st-nav-foot">
            <a href={whatsapp}>WhatsApp {whatsappDisplay}</a>
            <a href={callLink}>Call {callDisplay}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------- app */
export default function App({ path = "/" }) {
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#14110E");
  }, []);
  useReveal();
  const normalized = path.replace(/\/$/, "") || "/";
  const project = projects.find((p) => normalized === `/work/${p.slug}`);
  const service = services.find(item => normalized === "/services/" + item.slug);
  const adPage = adPages.find((p) => normalized === "/start" + (p.slug ? "/" + p.slug : ""));
  let content;
  if (normalized === "/") content = <Home />;
  else if (normalized === "/about") content = <About />;
  else if (normalized === "/services") content = <Services />;
  else if (normalized === "/contact") content = <Contact />;
  else if (normalized === "/work") content = <Work />;
  else if (normalized === "/work-with-me") content = <WorkWithMe />;
  else if (normalized === "/engineering") content = <Engineering />;
  else if (normalized === "/notes/lease-based-push") content = <Note />;
  else if (normalized === "/privacy") content = <Privacy />;
  else if (adPage) content = <AdLanding page={adPage} />;
  else if (service) content = <ServicePage service={service} />;
  else if (project) content = <CaseStudy project={project} />;
  else content = <NotFound />;
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header path={normalized} minimal={Boolean(adPage)} />
      <main id="main" tabIndex={-1}>
        {content}
      </main>
      <Footer minimal={Boolean(adPage)} />
      <CookieChoice />
    </>
  );
}

Header.propTypes = { path: PropTypes.string.isRequired, minimal: PropTypes.bool };

export { pages };

App.propTypes = { path: PropTypes.string };
