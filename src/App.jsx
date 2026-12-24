import { services } from "./services";
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { projects, pages } from "./content";
import { CookieChoice } from "./ui";
import { whatsapp, Arrow, useReveal, Wordmark, Footer } from "./shared";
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
function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty(
        "transform",
        `scaleX(${max > 0 ? window.scrollY / max : 0})`,
      );
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={bar} className="progress" aria-hidden="true" />;
}

const navItems = [
  ["/services", "Services"],
  ["/work", "Work"],
  ["/about", "Team"],
  ["/work-with-me", "Prices"],
];

function Header({ path, minimal = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState(null);
  const toggle = useRef(null);
  const nav = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // The glass pill rests on the current page and glides to whichever item
  // the pointer is over.
  const place = (el) => {
    if (!el || !nav.current) return setPill(null);
    const a = el.getBoundingClientRect();
    const b = nav.current.getBoundingClientRect();
    setPill({ left: a.left - b.left, width: a.width });
  };
  const rest = () => place(nav.current?.querySelector('.nav-link[aria-current]'));
  useEffect(() => {
    rest();
    document.fonts?.ready.then(rest);
    window.addEventListener("resize", rest);
    return () => window.removeEventListener("resize", rest);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);
  function closeOnEscape(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }
  if (minimal)
    return (
      <header className={`site-header lp-header${scrolled ? " scrolled" : " at-top"}`}>
        <div className="header-inner glass">
          <a className="identity" href="/">
            <Wordmark />
          </a>
          <div className="lp-header-actions">
            <a className="lp-call" href="tel:+233200214147">Call</a>
            <a className="button button-primary" href={whatsapp}>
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
      className={`site-header${scrolled ? " scrolled" : " at-top"}${open ? " open" : ""}`}
      onKeyDown={closeOnEscape}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="header-inner glass">
        <a className="identity" href="/">
          <Wordmark />
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className={open ? "burger x" : "burger"} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
        <nav
          id="site-nav"
          ref={nav}
          className={open ? "nav open" : "nav"}
          aria-label="Main navigation"
          onMouseLeave={rest}
          onClick={(event) => {
            if (event.target.closest("a")) setOpen(false);
          }}
        >
          {pill && (
            <span
              className="nav-pill"
              aria-hidden="true"
              style={{ transform: `translateX(${pill.left}px)`, width: pill.width }}
            />
          )}
          {navItems.map(([href, label]) =>
            href === "/services" ? (
              <div className="nav-item has-menu" key={href}>
                <a
                  className="nav-link"
                  href={href}
                  aria-current={current(href)}
                  onMouseEnter={(e) => place(e.currentTarget)}
                >
                  {label}
                  <span className="nav-caret" aria-hidden="true" />
                </a>
                <div className="nav-menu">
                  <ul className="nav-menu-inner" aria-label="Our services">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <a href={"/services/" + s.slug} aria-current={current("/services/" + s.slug)}>
                          <span>
                            <strong>{s.name}</strong>
                            <small>{s.short}</small>
                          </span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a className="nav-menu-all" href="/services">
                        All services <Arrow />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <a
                key={href}
                className="nav-link"
                href={href}
                aria-current={current(href)}
                onMouseEnter={(e) => place(e.currentTarget)}
              >
                {label}
              </a>
            ),
          )}
          <a className="button button-primary nav-cta" href="/contact">
            Contact us
          </a>
        </nav>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------- app */
export default function App({ path = "/" }) {
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#0d1820");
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
      <ScrollProgress />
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
