import { services } from "./services";
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { shotsFor } from "./content";
import { CtaBand, SiteFooter, backupEmail } from "./ui";

export const email = "hello@perkinscreatives.com";

export const whatsapp = "https://wa.me/233200214147";

// Address shown in the glass browser bar: the host, plus the project folder
// for builds hosted on GitHub Pages.
const domainOf = (url) => {
  const [host, folder] = url.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/");
  return host.endsWith("github.io") && folder ? `${host}/${folder}` : host;
};

const icon = (d, extra) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
    {extra}
  </svg>
);

export const I = {
  arrow: icon("M7 17 17 7M8 7h9v9"),
  right: icon("m9 6 6 6-6 6"),
  left: icon("m15 6-6 6 6 6"),
  web: icon("M3 9h18M8 13h5", <rect x="3" y="4" width="18" height="16" rx="3" />),
  office: icon(
    "M17.5 14v7M14 17.5h7",
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
    </>,
  ),
  link: icon("M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"),
  check: icon("m5 12 4 4L19 6"),
  play: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  ),
};

export const Arrow = () => <span className="arrow-icon">{I.arrow}</span>;

/* ------------------------------------------------------------------ hooks */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return undefined;
    }
    const io = new window.IntersectionObserver(
      (entries) => {
        for (const en of entries)
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((e) => io.observe(e));
    // Safety net: anything already on screen that the observer missed appears
    // instantly (no half-faded text). Sections further down still animate as
    // the visitor scrolls to them.
    const t = window.setTimeout(() => {
      document.documentElement.classList.add("settled");
      els.forEach((e) => {
        if (!e.classList.contains("in") && e.getBoundingClientRect().top < window.innerHeight) {
          e.classList.add("in", "instant");
          io.unobserve(e);
        }
      });
    }, 3500);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);
}

// Pointer-driven tilt and spotlight. Sets --rx/--ry for the 3D tilt and
// --mx/--my for the light that follows the cursor across the glass.
function useTilt(max = 5) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${((x - 0.5) * max * 2).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y) * max * 2).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    };
    const leave = () => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);
  return ref;
}

/* ------------------------------------------------------------- primitives */
// One frame-throttled pointer listener shared by all decorative glass sets.
export function Link({ href, children, className = "" }) {
  return (
    <a className={className} href={href}>
      {/* Buttons carry words only; the arrow belongs to plain text links. */}
      {className.includes("button") ? children : <><span>{children}</span> <Arrow /></>}
    </a>
  );
}

export function Glass({ as: Tag = "div", className = "", max = 5, children, ...rest }) {
  const ref = useTilt(max);
  return (
    <Tag ref={ref} className={`glass tilt ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <b>Perkins</b>
      <span className="us">
        <span className="sr-only">_</span>
      </span>
      <span>Creatives Tech</span>
    </span>
  );
}

export function BrowserFrame({ url, children }) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="address">{domainOf(url)}</span>
      </div>
      <div className="browser-view">{children}</div>
    </div>
  );
}

export function Shot({ base, alt, sizes = "(max-width: 760px) 92vw, 50vw", width = 1200, height = 750, eager = false }) {
  return (
    <img
      src={`${base}-1200.webp`}
      srcSet={`${base}-640.webp 640w, ${base}-1200.webp 1200w`}
      sizes={sizes}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchpriority={eager ? "high" : undefined}
      decoding="async"
      alt={alt}
    />
  );
}

export function Slideshow({ shots, alt, interval = 4200, eager = false, sizes = "(max-width: 760px) 92vw, 50vw" }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only the first slide downloads with the page; the rest wait until the page
  // has loaded, so they never compete with the fonts and headline.
  const [ready, setReady] = useState(false);
  const startX = useRef(null);
  const n = shots.length;
  useEffect(() => {
    let timer;
    const go = () => {
      timer = window.setTimeout(() => setReady(true), 300);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      window.clearTimeout(timer);
    };
  }, []);
  useEffect(() => {
    if (n < 2 || paused || !ready) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const t = window.setInterval(() => setI((v) => (v + 1) % n), interval);
    return () => window.clearInterval(t);
  }, [n, paused, interval, ready]);
  if (!n) return null;
  return (
    <div
      className="slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current == null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) setI((v) => (v + (dx < 0 ? 1 : -1) + n) % n);
      }}
    >
      {shots.map((s, k) => (
        <div
          key={s.key}
          className={k === i ? "slide active" : "slide"}
          aria-hidden={k !== i}
        >
          {(k === 0 || ready) && (
            <img
              src={s.large}
              srcSet={`${s.small} 640w, ${s.large} 1200w`}
              sizes={sizes}
              width="1200"
              height="750"
              loading={eager && k === 0 ? "eager" : "lazy"}
              fetchpriority={eager && k === 0 ? "high" : undefined}
              decoding="async"
              alt={k === 0 ? alt : ""}
            />
          )}
        </div>
      ))}
      {n > 1 && (
        <>
          <button
            type="button"
            className="slide-arrow prev"
            aria-label="Previous slide"
            onClick={() => setI((v) => (v - 1 + n) % n)}
          >
            {I.left}
          </button>
          <button
            type="button"
            className="slide-arrow next"
            aria-label="Next slide"
            onClick={() => setI((v) => (v + 1) % n)}
          >
            {I.right}
          </button>
          <div className="slide-dots">
            {shots.map((s, k) => (
              <button
                key={s.key}
                type="button"
                aria-current={k === i ? "true" : undefined}
                aria-label={`Slide ${k + 1} of ${n}`}
                onClick={() => setI(k)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function FilmCard({ film, index }) {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const start = () => {
    setPlaying(true);
    const v = video.current;
    if (!v) return;
    v.controls = true;
    v.play().catch(() => {});
  };
  return (
    <Glass
      as="article"
      className={`film${film.portrait ? " portrait" : ""}`}
      style={{ "--i": index }}
      data-reveal
    >
      <div className="film-media">
        <video
          ref={video}
          src={`/videos/${film.id}.mp4`}
          poster={`/videos/${film.id}.webp`}
          preload="none"
          playsInline
          aria-label={film.title}
        />
        {!playing && (
          <button
            type="button"
            className="play"
            aria-label={`Play ${film.title}`}
            onClick={start}
          >
            <span>{I.play}</span>
          </button>
        )}
      </div>
      <h3>{film.title}</h3>
      <p>{film.kind}</p>
    </Glass>
  );
}

export function Footer({ minimal = false }) {
  return <SiteFooter Wordmark={Wordmark} minimal={minimal} />;
}

Footer.propTypes = { minimal: PropTypes.bool };

export function ContactBand({ topic }) {
  return <CtaBand topic={topic} />;
}

ContactBand.propTypes = { topic: PropTypes.string };

// Sharpest available screenshot of a project for its card.
export const shotBase = (slug) => {
  const s = shotsFor(slug)[0];
  return s ? s.small.replace(/-640.webp$/, "") : `/images/projects/${slug}`;
};

export const processSteps = [
  ["Understand", "We map the problem, the people using the system, and the tools you already rely on."],
  ["Build and test", "We agree the scope in writing. You then test the working system on your real daily tasks before launch."],
  ["Launch and hand over", "We set up payments, staff access and backups, then train your team. Ongoing care is agreed separately."],
];

export const fromPrice = (service) =>
  service.price ? "From GHS " + service.price[0].toLocaleString("en-GB") : "Priced per project";

export const faqs = [
  ["How much does a website cost?", "Starter websites range from GHS 2,000 to 3,500, and business websites from GHS 5,000 to 8,000. Custom applications range from GHS 10,000 to 15,000. The final price is agreed in writing before work begins."],
  ["How long does a project take?", "A starter website is usually ready in 1 to 2 weeks, a business website in 3 to 4 weeks, and a custom application in 6 to 10 weeks."],
  ["Can customers pay with Mobile Money?", "Yes. We connect Paystack, which accepts card payments and Mobile Money, and test a real payment and refund before launch."],
  ["Will I be able to update the website myself?", "Yes. Business websites include content management, so you can change text, photos and products without a developer."],
  ["Do you work with clients outside Ghana?", "Yes. We are based in Accra and work with clients in Ghana and abroad. Most of the work happens over WhatsApp, email and video calls."],
  ["What happens after launch?", "Each plan includes support: 1 month for starter websites, 3 months for business websites and 6 months for custom applications. Website care after that ranges from GHS 300 to 1,200 per month."],
];

export function Steps({ light = false }) {
  return (
    <ol className={light ? "steps-v2 on-dark" : "steps-v2"}>
      {processSteps.map(([t, p], i) => (
        <li key={t} style={{ "--i": i }} data-reveal>
          <h3>{t}</h3>
          <p>{p}</p>
        </li>
      ))}
    </ol>
  );
}

Steps.propTypes = { light: PropTypes.bool };

export const team = [
  ["Francis Annor", "CEO & Full-stack Developer", "FA", "Leads technical delivery and connects the customer experience to the software behind it.", "/images/portrait-360.webp"],
  ["Yaw Sarkodie Mensah", "AI Engineer", "YSM", "Designs AI integrations and evaluates how they perform on the tasks they are built to handle.", "/images/team/yaw-sarkodie-mensah.webp"],
  ["Ivy Mensah", "Backend Developer", "IM", "Builds the APIs, data models and business rules that support everyday operations.", "/images/team/ivy-mensah.webp"],
  ["Megaleovis", "UI/UX & Front-end Developer", "M", "Designs user journeys and turns them into responsive interfaces.", "/images/team/megaleovis.webp"],
  ["Lizel", "Marketing Officer", "L", "Shapes how the company communicates its services and brings products to market.", "/images/team/lizel.webp"],
];

/* ----------------------------------------------------------- work with me */
export function ProjectBrief() {
  const [status, setStatus] = useState("");
  const serviceField = useRef(null);
  useEffect(() => {
    const requested = new window.URLSearchParams(window.location.search).get(
      "service",
    );
    if (services.some(({name}) => name === requested))
      serviceField.current.value = requested;
  }, []);
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Hello Perkins_Creatives Tech,\n\n${data.get("message")}\n\nService: ${data.get("service")}\nBudget: ${data.get("budget")}`;
    window.location.href = `mailto:${email}?cc=${backupEmail}&subject=${encodeURIComponent("A system for my business")}&body=${encodeURIComponent(body)}`;
    setStatus(
      "Your email app should open with the brief filled in. Nothing is sent until you send it. If it did not open, use the direct email or WhatsApp link in this section.",
    );
  }
  return (
    <section id="start" className="brief-section wrap">
      <div className="brief-copy" data-reveal>
        <h2>
          Tell us what isn’t working yet.
        </h2>
        <p>
          For an email brief, describe one task you want to improve. Service and budget are optional.
        </p>
        <div className="contact-chips">
          <Link className="button button-glass" href={`mailto:${email}`}>
            {email}
          </Link>
          <Link className="button button-glass" href={whatsapp}>
            Chat on WhatsApp
          </Link>
        </div>
      </div>
      <form className="glass brief-form" onSubmit={submit} data-reveal>
        <label>
          Area of interest (optional)
          <select name="service" ref={serviceField}>
            <option>Help me scope it</option>
            {services.map(({name}) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          What should the system help you do?
          <textarea
            name="message"
            rows="5"
            maxLength="2500"
            required
            placeholder="We currently manage… and we need a better way to…"
          />
        </label>
        <label>
          Budget range (optional)
          <select name="budget" defaultValue="Let’s scope it together">
            <option>Let’s scope it together</option>
            <option>GHS 2,000 to 3,500</option>
            <option>GHS 5,000 to 8,000</option>
            <option>GHS 10,000 to 15,000</option>
            <option>GHS 15,000+</option>
          </select>
        </label>
        <button className="button button-primary" type="submit">
          Prepare email brief
        </button>
        <p className="small muted">
          Opens your email app. This form does not upload or store your
          information.
        </p>
        <p role="status" className="form-status">
          {status}
        </p>
      </form>
    </section>
  );
}

const shotType = PropTypes.shape({
  key: PropTypes.string.isRequired,
  small: PropTypes.string.isRequired,
  large: PropTypes.string.isRequired,
});

Link.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

Glass.propTypes = {
  as: PropTypes.elementType,
  className: PropTypes.string,
  max: PropTypes.number,
  children: PropTypes.node,
};

BrowserFrame.propTypes = {
  url: PropTypes.string.isRequired,
  children: PropTypes.node,
};

Shot.propTypes = {
  base: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  sizes: PropTypes.string,
  width: PropTypes.number,
  height: PropTypes.number,
  eager: PropTypes.bool,
};

Slideshow.propTypes = {
  shots: PropTypes.arrayOf(shotType).isRequired,
  alt: PropTypes.string.isRequired,
  interval: PropTypes.number,
  eager: PropTypes.bool,
  sizes: PropTypes.string,
};

FilmCard.propTypes = {
  film: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    kind: PropTypes.string.isRequired,
    portrait: PropTypes.bool,
  }).isRequired,
  index: PropTypes.number.isRequired,
};
