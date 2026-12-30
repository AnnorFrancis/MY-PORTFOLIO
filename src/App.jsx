import { services } from "./services";
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { pages } from "./content";
import { TextLink, CookieChoice, callDisplay, callLink, whatsappDisplay } from "./ui";
import { whatsapp, useReveal, Wordmark, Footer } from "./shared";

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
// The frame around every page: skip link, header, the page itself, footer and
// the cookie choice (which also brings in the chat button). `page` and `minimal` come from resolvePage in routes.jsx.
export default function App({ path = "/", page, minimal = false }) {
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#14110E");
  }, []);
  useReveal();
  const normalized = path.replace(/\/$/, "") || "/";
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header path={normalized} minimal={minimal} />
      <main id="main" tabIndex={-1}>
        {page}
      </main>
      <Footer minimal={minimal} />
      <CookieChoice />
    </>
  );
}

Header.propTypes = { path: PropTypes.string.isRequired, minimal: PropTypes.bool };

export { pages };

App.propTypes = { path: PropTypes.string, page: PropTypes.node.isRequired, minimal: PropTypes.bool };
