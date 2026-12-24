import { services } from "./services";
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { projects, shotsFor } from "./content";
import { SlideControls, useSlides } from "./slides";
import { ArrowIcon, CtaBand, SiteFooter, backupEmail, email, whatsapp } from "./ui";

export { email, whatsapp, fromPrice } from "./ui";

// Address shown in the browser bar: the host, plus the project folder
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

/** The arrow that ends a text link. */
export { ArrowIcon as Arrow };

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

/* ------------------------------------------------------------- primitives */
/**
 * A link by class name: "button" classes become an ink button (words only),
 * anything else a text link. New code should use `st-btn` or `TextLink`.
 */
export function Link({ href, children, className = "" }) {
  if (/\b(button|st-btn)\b/.test(className))
    return (
      <a className={`st-btn ${/st-btn--/.test(className) ? "" : "st-btn--ink "}${className}`} href={href}>
        {children}
      </a>
    );
  return (
    <a className={`st-link ${className}`.trim()} href={href}>
      <span>{children}</span>
    </a>
  );
}

/** A plain wrapper, kept so older pages still compile. Do not use in new code. */
// eslint-disable-next-line no-unused-vars
export function Glass({ as: Tag = "div", className = "", max, children, ...rest }) {
  return (
    <Tag className={className || undefined} {...rest}>
      {children}
    </Tag>
  );
}

/** The company name in its own typeface; the underscore is drawn as a red bar. */
export function Wordmark() {
  return (
    <span className="st-mark">
      <b>Perkins</b>
      <span className="st-mark-us">
        <span className="sr-only">_</span>
      </span>
      <span>Creatives Tech</span>
    </span>
  );
}

/**
 * A screenshot or slideshow under a plain browser bar.
 * `<BrowserFrame url="https://perkos.app"><Shot base="/images/projects/perkos" alt="..." /></BrowserFrame>`
 */
export function BrowserFrame({ url, children }) {
  return (
    <div className="st-browser">
      <div className="st-browser-bar" aria-hidden="true">
        {domainOf(url)}
      </div>
      <div className="st-browser-view">{children}</div>
    </div>
  );
}

/** A responsive project screenshot: `base` is the path without its size. */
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

/**
 * Screenshots that cross-fade, with underscores, arrows and swipe under them.
 * `shots` comes from `shotsFor(slug)`. Still with reduced motion.
 */
export function Slideshow({ shots, alt, interval = 5000, eager = false, sizes = "(max-width: 899px) 92vw, 56vw" }) {
  const [ref, show] = useSlides(Math.max(1, shots.length));
  if (!shots.length) return null;
  return (
    <div ref={ref} className="st-slides" {...show.bind}>
      <div className="st-slides-view">
        {shots.map((s, k) => (
          <div key={s.key} className={k === show.index ? "st-slide is-on" : "st-slide"} aria-hidden={k !== show.index}>
            {(k === 0 || show.ready) && (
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
      </div>
      <SlideControls show={show} noun="Screenshot" arrows seconds={interval / 1000} />
    </div>
  );
}

/**
 * Real screenshots playing inside a browser or phone frame.
 * `<DeviceSlideshow shots={shotsFor("perkos")} alt="PerkOS screens" url="https://perkos.app" />`
 */
export function DeviceSlideshow({ shots, alt, url, frame = "browser", interval, sizes, eager }) {
  return (
    <div className={`st-device st-device--${frame}`}>
      {frame === "browser" && <p className="st-browser-bar" aria-hidden="true">{url ? domainOf(url) : ""}</p>}
      <Slideshow shots={shots} alt={alt} interval={interval} sizes={sizes} eager={eager} />
    </div>
  );
}

const pad = (n) => String(n).padStart(2, "0");

/**
 * One large slideshow that walks through many builds: the screenshot in a
 * browser frame on a panel, the build's name and details beside it, and a rail
 * of all the names to jump with. `items` is `showcase` from src/content.js. The
 * address bar links to the live build. Arrow keys work while it has focus.
 * `<BuildSlideshow items={showcase} />`
 */
export function BuildSlideshow({ items, tone = "sand" }) {
  const n = items.length;
  const [ref, show] = useSlides(n);
  const rail = useRef(null);
  const { index, was, ready } = show;
  const wanted = (k) => k === index || k === was || (ready && k === (index + 1) % n);
  // Keep the active name in view in the rail, without moving the page.
  useEffect(() => {
    const row = rail.current;
    const chip = row?.children[index];
    if (!chip || row.scrollWidth <= row.clientWidth + 4) return;
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [index]);
  function onKeyDown(event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    if (event.key === "ArrowRight") show.next();
    else show.prev();
  }
  return (
    <div ref={ref} className={`st-builds${show.playing ? " is-playing" : ""}${show.auto ? "" : " is-still"}`} role="group" aria-roledescription="slideshow" aria-label="Our builds" onKeyDown={onKeyDown} {...show.bind}>
      <div className="st-builds-stage">
        <div className={`st-builds-field st-on--${tone}`} aria-hidden="true" />
        <div className="st-builds-media">
          {items.map((b, k) => {
            const live = projects.find((p) => b.href === "/work/" + p.slug)?.url || b.href;
            return (
              <div key={b.slug} className={k === index ? "st-builds-slide is-on" : "st-builds-slide"} aria-hidden={k !== index}>
                <p className="st-browser-bar">
                  <a href={live} rel="noopener" aria-label={`${domainOf(live).replace(/\/$/, "")}, ${b.name} live site`}>{domainOf(live).replace(/\/$/, "")}</a>
                </p>
                <div className="st-builds-shot">
                  {wanted(k) && (
                    <img
                      src={`${b.shot}-1200.webp`}
                      srcSet={`${b.shot}-640.webp 640w, ${b.shot}-1200.webp 1200w`}
                      sizes="(max-width: 899px) 92vw, 62vw"
                      alt={`${b.name} home page`}
                      width="1200"
                      height="750"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
              </div>
            );
          })}
          <span className="st-builds-line" aria-hidden="true"><i key={index} onAnimationEnd={show.next} /></span>
        </div>
        <div className="st-builds-side">
          <p className="st-builds-count"><strong>{pad(index + 1)}</strong> / {n}</p>
          <ul>
            {items.map((b, k) => {
              const study = b.href.startsWith("/");
              return (
                <li key={b.slug} className={k === index ? "is-on" : undefined} aria-hidden={k !== index}>
                  <p className="st-tag">{b.status}</p>
                  <h3>{b.name}</h3>
                  <p className="st-builds-what">{b.what}</p>
                  <a className="st-btn st-btn--ink" href={b.href} rel={study ? undefined : "noopener"}>
                    {study ? "Read the case study" : "Open the live build"}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="st-builds-nav">
            <button type="button" aria-label="Previous build" onClick={show.prev}>{I.left}</button>
            <button type="button" aria-label="Next build" onClick={show.next}>{I.right}</button>
            {show.auto && (
              <button type="button" className={show.stopped ? "st-pause is-paused" : "st-pause"} onClick={show.toggle} aria-label={show.stopped ? "Play slideshow" : "Pause slideshow"} />
            )}
          </div>
        </div>
      </div>
      <div ref={rail} className="st-builds-rail">
        {items.map((b, k) => (
          <button key={b.slug} type="button" aria-current={k === index ? "true" : undefined} onClick={() => show.go(k)}>
            {b.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/** A product film with its poster; plays in place. `<FilmCard film={film} index={0} />` */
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
    <article
      className={film.portrait ? "st-filmcard is-portrait" : "st-filmcard"}
      style={{ "--i": index }}
      data-reveal
    >
      <div className="st-filmcard-media">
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
            className="st-filmcard-play"
            aria-label={`Play ${film.title}`}
            onClick={start}
          >
            {I.play}
          </button>
        )}
      </div>
      <h3>{film.title}</h3>
      <p>{film.kind}</p>
    </article>
  );
}

export function Footer({ minimal = false }) {
  return <SiteFooter Wordmark={Wordmark} minimal={minimal} />;
}

Footer.propTypes = { minimal: PropTypes.bool };

/** The closing scene with a topic. Same as `CtaBand`. */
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

export const faqs = [
  ["How much does a website cost?", "Starter websites range from GHS 2,000 to 3,500, and business websites from GHS 5,000 to 8,000. Custom applications range from GHS 10,000 to 15,000. The final price is agreed in writing before work begins."],
  ["How long does a project take?", "A starter website is usually ready in 1 to 2 weeks, a business website in 3 to 4 weeks, and a custom application in 6 to 10 weeks."],
  ["Can customers pay with Mobile Money?", "Yes. We connect Paystack, which accepts card payments and Mobile Money, and test a real payment and refund before launch."],
  ["Will I be able to update the website myself?", "Yes. Business websites include content management, so you can change text, photos and products without a developer."],
  ["Do you work with clients outside Ghana?", "Yes. We are based in Accra and work with clients in Ghana and abroad. Most of the work happens over WhatsApp, email and video calls."],
  ["What happens after launch?", "Each plan includes support: 1 month for starter websites, 3 months for business websites and 6 months for custom applications. Website care after that ranges from GHS 300 to 1,200 per month."],
];

/** How a project runs: three ruled rows with red numerals 01 to 03. `<Steps />` */
export function Steps() {
  return (
    <ol className="st-steps">
      {processSteps.map(([t, p], i) => (
        <li key={t} style={{ "--i": i }} data-reveal>
          <span className="st-step-n" aria-hidden="true">{"0" + (i + 1)}</span>
          <h3>{t}</h3>
          <p>{p}</p>
        </li>
      ))}
    </ol>
  );
}

export const team = [
  ["Francis Annor", "CEO & Full-stack Developer", "FA", "Leads technical delivery and connects the customer experience to the software behind it.", "/images/portrait-360.webp"],
  ["Yaw Sarkodie Mensah", "AI Engineer", "YSM", "Designs AI integrations and evaluates how they perform on the tasks they are built to handle.", "/images/team/yaw-sarkodie-mensah.webp"],
  ["Ivy Mensah", "Backend Developer", "IM", "Builds the APIs, data models and business rules that support everyday operations.", "/images/team/ivy-mensah.webp"],
  ["Megaleovis", "UI/UX & Front-end Developer", "M", "Designs user journeys and turns them into responsive interfaces.", "/images/team/megaleovis.webp"],
  ["Lizel", "Marketing Officer", "L", "Shapes how the company communicates its services and brings products to market.", "/images/team/lizel.webp"],
];

/* ----------------------------------------------------------- work with me */
/** The email brief form on sand. Its id is the link target `#start`. */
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
    <section id="start" className="brief-section st-sec st-on--sand">
      <div className="st-wrap st-brief">
      <div className="st-brief-copy" data-reveal>
        <h2>
          Tell us <strong>what isn’t working yet.</strong>
        </h2>
        <p className="st-lead">
          For an email brief, describe one task you want to improve. Service and budget are optional.
        </p>
        <div className="st-brief-links">
          <Link href={`mailto:${email}`}>{email}</Link>
          <Link href={whatsapp}>Chat on WhatsApp</Link>
        </div>
      </div>
      <form className="brief-form" onSubmit={submit}>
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
        <button className="st-btn st-btn--ink" type="submit">
          Prepare email brief
        </button>
        <p className="st-note">
          Opens your email app. This form does not upload or store your
          information.
        </p>
        <p role="status" className="st-note">
          {status}
        </p>
      </form>
      </div>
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

BuildSlideshow.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    slug: PropTypes.string, name: PropTypes.string, what: PropTypes.string, status: PropTypes.string, href: PropTypes.string, shot: PropTypes.string,
  })).isRequired,
  tone: PropTypes.string,
};

DeviceSlideshow.propTypes = {
  shots: PropTypes.arrayOf(shotType).isRequired,
  alt: PropTypes.string.isRequired,
  url: PropTypes.string,
  frame: PropTypes.oneOf(["browser", "phone"]),
  interval: PropTypes.number,
  sizes: PropTypes.string,
  eager: PropTypes.bool,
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
