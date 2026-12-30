// Shared building blocks for the company site. The look is set in
// docs/design-direction.md (v2, "cinematic studio"); styles live in
// src/styles/components.css. Pages compose these.
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { services } from "./services";
import { photos } from "./photos";
import { SlideControls, useSlides } from "./slides";
import { startChat } from "./chat";

export const email = "hello@perkinscreatives.com";
// Backup inbox, copied on every enquiry so a message still arrives if one address fails.
export const backupEmail = "francisannor212@gmail.com";
export const whatsapp = "https://wa.me/233200214147";
export const whatsappDisplay = "+233 20 021 4147";
// The calls line printed on the flyers. WhatsApp stays on the number above.
export const callDisplay = "053 871 3916";
export const callLink = "tel:+233538713916";
export const siteUrl = "https://perkinscreatives.com";

const cx = (...names) => names.filter(Boolean).join(" ");
const chatLink = (topic) =>
  whatsapp + "?text=" + encodeURIComponent("Hello Perkins_Creatives Tech, I’d like to discuss " + (topic || "a project") + ".");
const mailLink = (topic) =>
  "mailto:" + email + "?cc=" + backupEmail + "&subject=" + encodeURIComponent(topic || "Project enquiry");

/** A thin arrow. Decorative; only for old text links. */
export const ArrowIcon = () => (
  <span className="st-arrow" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 12h17M13.5 5.5 20 12l-6.5 6.5" />
    </svg>
  </span>
);

/** Bold text link whose underline grows on hover. `<TextLink href="/work">View all work</TextLink>` */
export function TextLink({ href, children, className, ...rest }) {
  return (
    <a className={cx("st-link", className)} href={href} {...rest}>
      <span>{children}</span>
    </a>
  );
}
TextLink.propTypes = { href: PropTypes.string.isRequired, children: PropTypes.node.isRequired, className: PropTypes.string };

/** The small uppercase label above a heading. Words only, never a bar or dash before it. `<Kicker>Who we are</Kicker>` */
export function Kicker({ children, as: Tag = "p" }) {
  return <Tag className="st-kicker">{children}</Tag>;
}
Kicker.propTypes = { children: PropTypes.node.isRequired, as: PropTypes.elementType };

/** The red underscore that blinks like a cursor after a headline. Decorative. */
export const Cursor = () => <span className="st-cursor" aria-hidden="true" />;

/* ------------------------------------------------------------ photographs */
// Photo keys used before the new photography, for pages not yet converted.
const oldKeys = {
  "hero-home": "hero-studio", "hero-about": "about-studio", "hero-contact": "contact-phone",
  "hero-engineering": "engineering-rack", "hero-note": "code-screen", "hero-pricing": "prices-still",
  "hero-services": "meeting", "hero-work": "desk-dark", "accra-glass": "city-night",
  "svc-business": "svc-pos", "svc-brand": "svc-ads",
};

/**
 * A picture from the manifest (src/photos.js) in a square frame. The frame is
 * cocoa until the file arrives, and stays cocoa if it is missing.
 * `ratio` is any CSS aspect-ratio; without one the picture fills its parent.
 * `wipe` opens it on scroll; `drift` lets it lag the page a little on laptops.
 * `alt=""` marks it decorative; without `alt` the manifest text is used.
 * Pictures keep their natural colour. `mono` quietens the colour of an
 * atmosphere picture (a hero, a closing scene); never use it on a product.
 * `<Photo name="team-table" ratio="4 / 5" sizes="(max-width: 899px) 92vw, 40vw" wipe />`
 */
export function Photo({ name, alt, sizes = "(max-width: 899px) 92vw, 50vw", ratio, focus, eager = false, wipe = false, drift = false, mono = false, className }) {
  const key = photos[name] ? name : oldKeys[name];
  const entry = photos[key];
  const img = useRef(null);
  const [failed, setFailed] = useState(false);
  // An error can happen before React attaches, so look once after mounting too.
  useEffect(() => {
    const el = img.current;
    if (el?.complete && el.currentSrc && el.naturalWidth === 0) setFailed(true);
  }, []);
  const base = "/images/bg/" + key;
  const full = Math.min(2000, entry?.width || 2000);
  return (
    <div
      className={cx("st-photo", !ratio && "st-photo--fill", drift && "st-photo--drift", mono && "st-photo--mono", className)}
      style={ratio ? { aspectRatio: ratio } : undefined}
      data-reveal={wipe ? "wipe" : undefined}
    >
      {entry && !failed && (
        <img
          ref={img}
          src={`${base}-1400.webp`}
          srcSet={[full > 800 && `${base}-800.webp 800w`, full > 1400 && `${base}-1400.webp 1400w`, `${base}-2000.webp ${full}w`].filter(Boolean).join(", ")}
          sizes={sizes}
          alt={alt ?? entry.alt ?? ""}
          width={entry.width}
          height={entry.height}
          loading={eager ? "eager" : "lazy"}
          fetchpriority={eager ? "high" : undefined}
          decoding="async"
          style={{ objectPosition: focus || entry.focus }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
Photo.propTypes = {
  name: PropTypes.string.isRequired,
  alt: PropTypes.string,
  sizes: PropTypes.string,
  ratio: PropTypes.string,
  focus: PropTypes.string,
  eager: PropTypes.bool,
  wipe: PropTypes.bool,
  drift: PropTypes.bool,
  mono: PropTypes.bool,
  className: PropTypes.string,
};

// Files in public/images/photos, still used by pages that build their own `img`.
export const servicePhoto = {
  "ai-workflow-automation": "svc-ai",
  "business-management-systems": "svc-business",
  "websites-and-ecommerce": "svc-web",
  "custom-software-development": "svc-custom",
  "mobile-apps": "svc-mobile",
  "payroll-and-staff-systems": "svc-payroll",
  "systems-for-forex-traders": "svc-forex",
  "branding-social-media-and-video": "svc-brand",
};
/** The manifest key of a service's photograph, for `Photo`. `<Photo name={servicePic(service.slug)} />` */
export const servicePic = (slug) => oldKeys[servicePhoto[slug]] || servicePhoto[slug];

/** "From GHS 2,000", or "Priced per project" when a service has no published price. */
export const fromPrice = (service) =>
  service.price ? "From GHS " + service.price[0].toLocaleString("en-GB") : "Priced per project";

/**
 * A figure that counts up once when it comes into view. The final value is in
 * the HTML. `<Counter value={20} suffix="+" />`
 */
export function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    const io = new window.IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = window.performance.now();
      const tick = (now) => {
        const t = Math.min(1, Math.max(0, now - start) / 1500);
        setShown(Math.round(value * (1 - (1 - t) ** 3)));
        if (t < 1) raf = window.requestAnimationFrame(tick);
      };
      raf = window.requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref} className="st-count">
      {shown}
      {suffix}
    </span>
  );
}
Counter.propTypes = { value: PropTypes.number.isRequired, suffix: PropTypes.string };

/* ------------------------------------------------------------------- hero */
/**
 * Full-bleed photographs behind a hero: slow push-in, cross-fade. The first is
 * eager, the others load after the page. `show` is the `useSlides` state;
 * `PageHero` draws the controls.
 */
export function HeroSlides({ slides, show }) {
  return (
    <div className={cx("st-hero-slides", show.playing && "is-playing")} aria-hidden="true">
      {slides.map((name, k) => (
        <div key={name} className={cx("st-hero-slide", k === show.index && "is-on", (k === show.index || k === show.was) && "is-live")}>
          {(k === 0 || show.ready) && <Photo name={name} alt="" sizes="100vw" eager={k === 0} mono={!name.startsWith("svc-")} />}
        </div>
      ))}
    </div>
  );
}
HeroSlides.propTypes = { slides: PropTypes.arrayOf(PropTypes.string).isRequired, show: PropTypes.object.isRequired };

/**
 * The opening scene of a page, under the transparent header.
 * `slides`: photo keys for a slideshow, or `image`: one photo key, or
 * `imageSrc`: any file. `title` may be a node with one `<strong>` phrase.
 * `figure`: the feature at the right (the film, a flyer, a panel). `figures`:
 * [[value, suffix, label], ...] for the counted strip. `back`: [href, text].
 * `size`: "home" fills the screen, "page" is shorter, "short" shorter still.
 * `<PageHero kicker="Our work" title={<>Built here. <strong>Live today.</strong></>} lead="..." image="desk-dark" />`
 */
export function PageHero({ kicker, title, lead, slides, image, imageSrc, figure, aside, figures, back, children, size = "page" }) {
  const list = slides || (image ? [image] : []);
  const [ref, show] = useSlides(Math.max(1, list.length));
  const feature = figure || aside;
  return (
    <header ref={ref} className={cx("st-hero st-on--black", `st-hero--${size}`, feature && "has-figure")}>
      {list.length > 0 ? (
        <HeroSlides slides={list} show={show} />
      ) : (
        imageSrc && (
          <div className="st-hero-slides" aria-hidden="true">
            <div className="st-hero-slide is-on"><div className="st-photo st-photo--fill"><img src={imageSrc} alt="" width="1600" height="1000" fetchpriority="high" /></div></div>
          </div>
        )
      )}
      <div className="st-hero-scrim" aria-hidden="true" />
      <div className="st-wrap st-hero-in">
        <div className="st-hero-copy">
          {back && <a className="st-back" href={back[0]}>{back[1]}</a>}
          {kicker && <Kicker>{kicker}</Kicker>}
          <h1 className={typeof title === "string" && title.length > 34 ? "is-long" : undefined}>
            <span className="st-rise">{title}</span>
          </h1>
          {lead && <p className="st-lead">{lead}</p>}
          {children && <div className="st-actions">{children}</div>}
        </div>
        {feature && <div className="st-hero-figure">{feature}</div>}
        {list.length > 1 && <SlideControls show={show} noun="Background picture" seconds={7} />}
      </div>
      {figures && (
        <div className="st-hero-figures">
          <ul className="st-wrap">
            {figures.map(([value, suffix, label]) => (
              <li key={label}>
                <strong><Counter value={value} suffix={suffix} /></strong>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
PageHero.propTypes = {
  kicker: PropTypes.node,
  title: PropTypes.node.isRequired,
  lead: PropTypes.node,
  slides: PropTypes.arrayOf(PropTypes.string),
  image: PropTypes.string,
  imageSrc: PropTypes.string,
  video: PropTypes.array,
  figure: PropTypes.node,
  aside: PropTypes.node,
  figures: PropTypes.arrayOf(PropTypes.array),
  back: PropTypes.arrayOf(PropTypes.string),
  children: PropTypes.node,
  size: PropTypes.oneOf(["home", "page", "short"]),
};

/* --------------------------------------------------------------- sections */
const tones = ["cream", "white", "sand", "tan", "cocoa", "black", "sky", "red", "green"];
const oldTones = { light: "cream", mist: "sand", dark: "black", sea: "sky", photo: "black" };
const field = (tone) => "st-on--" + (oldTones[tone] || tone);
const toneType = PropTypes.oneOf([...tones, ...Object.keys(oldTones)]);

/**
 * A full-width section on one colour field. Text, rules and buttons inside take
 * their colours from the field. `flush` drops the padding and the inner wrap.
 * `<Section tone="sky" id="how">...</Section>`
 */
export function Section({ tone = "cream", id, className, label, flush = false, children }) {
  return (
    <section id={id} className={cx("st-sec", field(tone), flush && "st-sec--flush", className)} aria-label={label}>
      {flush ? children : <div className="st-wrap">{children}</div>}
    </section>
  );
}
Section.propTypes = {
  tone: toneType, id: PropTypes.string, className: PropTypes.string, label: PropTypes.string, flush: PropTypes.bool, children: PropTypes.node,
};
/** Old name for `Section`; the old tone names still work. */
export { Section as Band };

/** A square panel in another field colour, set into a section. `<Panel tone="green">...</Panel>` */
export function Panel({ tone = "white", className, children, as: Tag = "div", ...rest }) {
  return <Tag className={cx("st-panel", field(tone), className)} {...rest}>{children}</Tag>;
}
Panel.propTypes = { tone: toneType, className: PropTypes.string, children: PropTypes.node, as: PropTypes.elementType };

/**
 * Half photograph to the page edge, half field with text. On phones the
 * picture goes on top. `side` is where the picture sits.
 * `<Split tone="red" photo="handover" side="right"><Kicker>...</Kicker></Split>`
 */
export function Split({ tone = "cream", photo: name, media, side = "left", id, className, label, children }) {
  return (
    <section id={id} className={cx("st-split", `st-split--${side}`, field(tone), className)} aria-label={label}>
      <div className="st-split-media">{media || <Photo name={name} sizes="(max-width: 899px) 100vw, 50vw" wipe />}</div>
      <div className="st-split-text">{children}</div>
    </section>
  );
}
Split.propTypes = {
  tone: toneType, photo: PropTypes.string, media: PropTypes.node, side: PropTypes.oneOf(["left", "right"]),
  id: PropTypes.string, className: PropTypes.string, label: PropTypes.string, children: PropTypes.node,
};

/**
 * Kicker, light title with one bold phrase, optional lead and link.
 * `action` is [href, text] or a node.
 * `<SectionHead kicker="Work" title={<>Four projects. <strong>All live.</strong></>} action={["/work", "View all work"]} />`
 */
export function SectionHead({ kicker, title, lead, action, className }) {
  return (
    <div className={cx("st-head", className)} data-reveal>
      <div>
        {kicker && <Kicker>{kicker}</Kicker>}
        <h2>{title}</h2>
      </div>
      {(lead || action) && (
        <div className="st-head-side">
          {lead && <p className="st-lead">{lead}</p>}
          {Array.isArray(action) ? <TextLink href={action[0]}>{action[1]}</TextLink> : action}
        </div>
      )}
    </div>
  );
}
SectionHead.propTypes = {
  kicker: PropTypes.node,
  title: PropTypes.node.isRequired,
  lead: PropTypes.node,
  action: PropTypes.oneOfType([PropTypes.node, PropTypes.arrayOf(PropTypes.string)]),
  className: PropTypes.string,
};
/** Old name for `SectionHead`. */
export { SectionHead as Heading };

/**
 * A band of words drifting sideways, parted by small square dots. Pauses on hover;
 * still and wrapped with reduced motion.
 * `<Strip items={["Websites", "Mobile apps"]} tone="red" label="What we build" />`
 */
export function Strip({ items, tone = "red", label }) {
  return (
    <section className={cx("st-strip", field(tone))} aria-label={label}>
      <div className="st-strip-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined}>
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ))}
      </div>
    </section>
  );
}
Strip.propTypes = { items: PropTypes.arrayOf(PropTypes.string).isRequired, tone: toneType, label: PropTypes.string };

/**
 * The WhatsApp button and the email button. `topic` fills in the message.
 * `light` is accepted for old pages; the field sets the colours now.
 * `<DirectContact topic="a booking website" />`
 */
export function DirectContact({ topic }) {
  return (
    <div className="st-actions">
      <a className="st-btn st-btn--wa" href={chatLink(topic)}>Chat on WhatsApp</a>
      <a className="st-btn st-btn--line" href={mailLink(topic)}>Email our team</a>
    </div>
  );
}
DirectContact.propTypes = { topic: PropTypes.string, light: PropTypes.bool };

/* --------------------------------------------------------------- services */
/**
 * The eight services beside one picture that follows the active name. It walks
 * down the list by itself and waits while someone points at it. On phones it is
 * a row of picture cards that moves along until it is touched. No prices. `except` leaves one service out.
 * `<ServiceShowcase />`
 */
export function ServiceShowcase({ except }) {
  const list = services.filter((s) => s.slug !== except);
  const [ref, show] = useSlides(list.length);
  const { onPointerEnter, onPointerLeave, onFocus, onBlur } = show.bind;
  // On phones the row of cards follows the active service.
  useEffect(() => {
    const row = ref.current;
    if (!row || !show.auto || show.stopped || row.scrollWidth <= row.clientWidth + 4) return;
    row.scrollTo({ left: row.children[show.index].offsetLeft - row.children[0].offsetLeft, behavior: "smooth" });
  }, [ref, show.index, show.auto, show.stopped]);
  return (
    <ul
      ref={ref}
      className={cx("st-show", show.playing && "is-playing", !show.auto && "is-still")}
      {...{ onPointerEnter, onPointerLeave, onFocus, onBlur }}
      onPointerDown={(e) => e.pointerType !== "mouse" && show.stop()}
    >
      {list.map((s, k) => {
        const on = k === show.index;
        return (
          <li key={s.slug} className={on ? "is-on" : undefined}>
            <a href={"/services/" + s.slug} onPointerEnter={(e) => e.pointerType === "mouse" && show.go(k)} onFocus={() => show.go(k)}>
              <span className="st-show-pic"><Photo name={servicePic(s.slug)} alt="" sizes="(max-width: 899px) 78vw, 800px" /></span>
              <span className="st-show-text">
                <span className="st-show-name">{s.name}</span>
                <span className="st-show-short"><span>{s.short}</span></span>
              </span>
              <span className="st-show-line" aria-hidden="true">{on && <i onAnimationEnd={show.next} />}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
ServiceShowcase.propTypes = { except: PropTypes.string };
/** Old name for `ServiceShowcase`. */
export { ServiceShowcase as ServiceTiles };

/* --------------------------------------------------------------- projects */
/**
 * One project: a framed screenshot, then name, kind, summary, stack, actions.
 * `media` replaces the picture (a `DeviceSlideshow`). `featured` puts media
 * and text side by side. `tile` shows picture, name, kind and links only.
 * `ratio` and `focus` crop the picture. `caseStudy` links to `/work/{slug}`.
 * `project.image` is a path without its size, or a full `.webp` path.
 * `<ProjectCard tile caseStudy ratio="4 / 5" project={project} />`
 */
export function ProjectCard({ project, media, featured = false, tile = false, caseStudy = false, ratio = "16 / 10", focus = "50% 0", index = 0, cta, className }) {
  const image = project.image || `/images/projects/${project.slug}`;
  const primary = caseStudy ? `/work/${project.slug}` : project.url;
  const single = image.endsWith(".webp");
  return (
    <article className={cx("st-project", featured && "st-project--featured", tile && "st-project--tile", className)} style={{ "--i": index }}>
      {media ? (
        <div className="st-project-media">{media}</div>
      ) : (
        <a className="st-project-media st-photo" href={primary} tabIndex={-1} aria-hidden="true" style={{ aspectRatio: ratio }} data-reveal="wipe">
          <img
            src={single ? image : `${image}-1200.webp`}
            srcSet={single ? undefined : `${image}-640.webp 640w, ${image}-1200.webp 1200w`}
            sizes={single ? undefined : featured ? "(max-width: 899px) 92vw, 60vw" : "(max-width: 899px) 92vw, 48vw"}
            alt=""
            width={single ? 420 : 1200}
            height={single ? 909 : 750}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: focus }}
          />
        </a>
      )}
      <div className="st-project-text" data-reveal>
        <h3><a href={primary}>{project.name}</a></h3>
        <p className="st-project-kind">{project.kind}</p>
        {!tile && <p className="st-project-sum">{project.summary}</p>}
        {!tile && project.stack && <p className="st-project-stack">{project.stack.split(" · ").join(", ")}</p>}
        <div className="st-actions">
          {tile ? (
            <>
              {caseStudy && <TextLink href={primary}>Case study</TextLink>}
              <TextLink href={project.url}>Live site</TextLink>
            </>
          ) : caseStudy ? (
            <>
              <a className="st-btn st-btn--ink" href={primary}>Read the case study</a>
              <TextLink href={project.url}>Live site</TextLink>
            </>
          ) : (
            <a className="st-btn st-btn--ink" href={project.url}>{cta || "Visit the live website"}</a>
          )}
        </div>
      </div>
    </article>
  );
}
ProjectCard.propTypes = {
  project: PropTypes.shape({
    slug: PropTypes.string.isRequired, name: PropTypes.string.isRequired, kind: PropTypes.string, summary: PropTypes.string,
    url: PropTypes.string.isRequired, stack: PropTypes.string, tag: PropTypes.string, image: PropTypes.string,
  }).isRequired,
  media: PropTypes.node,
  featured: PropTypes.bool,
  tile: PropTypes.bool,
  caseStudy: PropTypes.bool,
  ratio: PropTypes.string,
  focus: PropTypes.string,
  index: PropTypes.number,
  cta: PropTypes.string,
  className: PropTypes.string,
};

/* ---------------------------------------------------------- closing, faq */
/**
 * The closing scene: a photograph across the page with a green panel on it.
 * `topic` fills in the message; `title` may hold one `<strong>` phrase.
 * `<CtaBand topic="a website" image="city-night" />`
 */
export function CtaBand({ title = <>Tell us <strong>what you need built.</strong></>, topic, image = "city-night", kicker = "Start a project", tone = "green" }) {
  return (
    <section className="st-cta st-on--black" aria-label="Start a project">
      <Photo name={image} alt="" sizes="100vw" drift mono={!image.startsWith("svc-")} />
      <div className="st-wrap">
        <Panel tone={tone} data-reveal>
          <Kicker>{kicker}</Kicker>
          <h2>{title}</h2>
          <p>Send one message on WhatsApp or email. We reply personally and agree the scope and price with you before any work starts.</p>
          <a className="st-btn st-btn--cream" href={chatLink(topic)}>Chat on WhatsApp</a>
          <div className="st-cta-links">
            <TextLink href={callLink}>Call {callDisplay}</TextLink>
            <TextLink href={mailLink(topic)}>Email our team</TextLink>
          </div>
        </Panel>
      </div>
    </section>
  );
}
CtaBand.propTypes = { title: PropTypes.node, topic: PropTypes.string, image: PropTypes.string, kicker: PropTypes.string, tone: toneType };

/** Questions as a ruled accordion. `items` is [[question, answer], ...]. `<Faq items={faqs} />` */
export function Faq({ items }) {
  return (
    <div className="st-faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary><span>{q}</span><span className="st-plus" aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
Faq.propTypes = { items: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired };

/* --------------------------------------------------------- client reviews */
/**
 * One large quote at a time on a panel that runs to the page edge, with
 * underscores, arrows and swipe. `limit` keeps the first few.
 * `<Testimonials items={testimonials} />`
 */
export function Testimonials({ items, tone = "cocoa", limit, kicker = "What clients say", panel = "black" }) {
  const list = limit ? items.slice(0, limit) : items;
  const [ref, show] = useSlides(list.length);
  return (
    <Section tone={tone} className="st-quotes" label="Client reviews">
      <h2 className="sr-only">What our clients say.</h2>
      <Panel tone={panel}>
        <div ref={ref} {...show.bind}>
          <Kicker>{kicker}</Kicker>
          <ul>
            {list.map((t, k) => (
              <li key={t.by} className={k === show.index ? "is-on" : undefined} aria-hidden={k !== show.index}>
                <blockquote><p>{t.quote}</p></blockquote>
                <p className="st-quote-by">{t.by}</p>
              </li>
            ))}
          </ul>
          <SlideControls show={show} noun="Review" arrows seconds={9} />
        </div>
      </Panel>
    </Section>
  );
}
Testimonials.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({ quote: PropTypes.string, by: PropTypes.string })).isRequired,
  tone: toneType,
  limit: PropTypes.number,
  kicker: PropTypes.string,
  panel: toneType,
};

/* ----------------------------------------------------------------- footer */
/** The black footer. `minimal` is the one-line version used on ad pages. */
export function SiteFooter({ Wordmark, minimal = false }) {
  if (minimal)
    return (
      <footer className="st-footer st-footer--min st-on--black">
        <div className="st-wrap st-footer-print">
          <span>© 2026 Perkins_Creatives Tech, Accra, Ghana</span>
          <span className="st-footer-pair">
            <a href="/">Website</a>
            <a href="/privacy">Privacy</a>
          </span>
        </div>
      </footer>
    );
  return (
    <footer className="st-footer st-on--black">
      <div className="st-wrap">
        <div className="st-footer-top">
          <p className="st-footer-about">
            Software, website and AI company in Accra, Ghana. We build websites, online stores, business systems,
            mobile apps, payroll systems, AI chatbots and Meta ads for businesses in Ghana and abroad.
          </p>
          <DirectContact />
        </div>
        <div className="st-footer-cols">
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={"/services/" + s.slug}>{s.name}</a>
                </li>
              ))}
              <li><a href="/services">All services</a></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              <li><a href="/about">About and team</a></li>
              <li><a href="/work">Our work</a></li>
              <li><a href="https://scholaris.perkinscreatives.com">Scholaris school management system</a></li>
              <li><a href="/work-with-me">Prices in GHS</a></li>
              <li><a href="/engineering">Engineering</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/privacy">Privacy</a></li>
            </ul>
          </nav>
          <div className="st-footer-contact">
            <h2>Contact</h2>
            <ul>
              <li><a href={callLink}>Call {callDisplay}</a></li>
              <li><a href={whatsapp}>WhatsApp {whatsappDisplay}</a></li>
              <li><a href={"mailto:" + email}>{email}</a></li>
              <li><a href={"mailto:" + backupEmail}>{backupEmail}</a></li>
              <li><span>Accra, Ghana</span></li>
              <li><span>Working with clients in Ghana and abroad</span></li>
            </ul>
          </div>
          <div>
            <h2>Follow</h2>
            <ul>
              <li><a href="https://www.instagram.com/perkins_creative/">Instagram</a></li>
              <li><a href="https://www.facebook.com/profile.php?id=61588510061817">Facebook</a></li>
              <li><a href="https://linkedin.com/in/francis-annor-649a0a26a">LinkedIn</a></li>
              <li><a href="https://github.com/AnnorFrancis">GitHub</a></li>
            </ul>
          </div>
        </div>
        <a className="st-footer-mark" href="/">
          <Wordmark />
        </a>
        <div className="st-footer-print">
          <span>© 2026 Perkins_Creatives Tech. All rights reserved.</span>
          <a href="#main">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
SiteFooter.propTypes = { Wordmark: PropTypes.elementType.isRequired, minimal: PropTypes.bool };

/* ------------------------------------------------------------ cookie choice */
// Asks once before the Meta pixel runs. The choice is remembered in this browser only.
// Nothing renders on the server, so prerendered pages stay identical for every visitor.
const CONSENT_KEY = "pct-ads-consent";

function readChoice() {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function startPixel() {
  import("./meta-pixel.js").then((m) => m.startPixel());
}

export function resetCookieChoice() {
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    /* storage blocked: the bar simply shows again next visit */
  }
  window.location.reload();
}

export function CookieChoice() {
  const [open, setOpen] = useState(false);
  const bar = useRef(null);
  // While the bar is open the chat button sits above it, whatever height the
  // bar takes on this screen.
  useEffect(() => {
    const el = bar.current;
    if (!open || !el) return undefined;
    const root = document.documentElement;
    const lift = () => root.style.setProperty("--perkins-chat-lift", el.offsetHeight + "px");
    lift();
    const watch = "ResizeObserver" in window ? new window.ResizeObserver(lift) : null;
    watch?.observe(el);
    return () => {
      watch?.disconnect();
      root.style.removeProperty("--perkins-chat-lift");
    };
  }, [open]);
  useEffect(() => {
    if (!import.meta.env.PROD) return;
    const choice = readChoice();
    if (choice === "granted") startPixel();
    if (choice) {
      startChat();
      return;
    }
    // First visit: the opening screen stays clear for the page's own buttons.
    // The chat button arrives once the visitor scrolls on or answers the bar.
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.4) return;
      window.removeEventListener("scroll", onScroll);
      startChat();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    // Shown a moment after load so it never competes with the first paint.
    const timer = window.setTimeout(() => setOpen(true), 1200);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  function decide(granted) {
    try {
      window.localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
    } catch {
      /* storage blocked: honour the choice for this visit only */
    }
    setOpen(false);
    if (granted) startPixel();
    startChat();
  }
  if (!open) return null;
  return (
    <section ref={bar} className="st-consent" aria-label="Cookie choice">
      <p>
        May we use a Meta pixel to see which ads bring enquiries?{" "}
        <a href="/privacy">Privacy</a>
      </p>
      <div className="st-actions">
        <button type="button" className="st-btn st-btn--ink" onClick={() => decide(true)}>
          Allow
        </button>
        <button type="button" className="st-btn st-btn--line" onClick={() => decide(false)}>
          No thanks
        </button>
      </div>
    </section>
  );
}

// A service's flyer with two ways to pass it on. "Share on WhatsApp" sends the
// page link; the page's share preview is the same flyer, so the flyer is what
// the other person sees. The download is the full-size flyer.
// Usage: <FlyerShare flyer={flyer} path="/services/mobile-apps" title="Mobile apps" />
export function FlyerShare({ flyer, path, title }) {
  const link = siteUrl + path + "?utm_source=whatsapp&utm_medium=share&utm_campaign=flyer";
  const file = "/images/flyers/" + flyer.key;
  return (
    <Section tone="white" className="st-share" label="Share this flyer">
      <div className="st-flyer">
        <a className="st-flyer-print" href={file + ".jpg"} data-reveal>
          <img
            src={file + "-1000.webp"}
            srcSet={file + "-640.webp 640w, " + file + "-1000.webp 1000w"}
            sizes="(max-width: 700px) 86vw, 440px"
            alt={flyer.alt}
            width="1000"
            height="1250"
            loading="lazy"
            decoding="async"
          />
        </a>
        <div className="st-flyer-copy" data-reveal>
          <h2>Know someone <strong>who needs this?</strong></h2>
          <p className="st-lead">
            Send this page on WhatsApp and the flyer shows up as the preview. Or download the flyer and post it
            to your status.
          </p>
          <div className="st-actions">
            <a className="st-btn st-btn--wa" href={"https://wa.me/?text=" + encodeURIComponent(title + ": " + link)}>
              Share on WhatsApp
            </a>
            <a className="st-link" href={file + ".jpg"} download={"Perkins-Creatives-Tech-" + flyer.key + ".jpg"}>
              <span>Download the flyer</span>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
FlyerShare.propTypes = {
  flyer: PropTypes.shape({ key: PropTypes.string.isRequired, alt: PropTypes.string.isRequired }).isRequired,
  path: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

// The company film in the home page hero, framed like a phone.
// A silent 12-second preview loops in place (never with reduced motion or data
// saving, and only while it is on screen). "Watch with sound" plays the full
// film; that file (6 MB) loads only after the tap. The source is set directly
// on the element inside the tap, so phones allow playback with sound.
const film = {
  full: "/videos/master-film.mp4",
  preview: "/videos/master-film-preview.mp4",
  poster: "/videos/master-film.webp",
};
export function HeroFilm() {
  const ref = useRef(null);
  const [watching, setWatching] = useState(false);
  useEffect(() => {
    const video = ref.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saving = window.navigator.connection?.saveData;
    if (!video || calm || saving || !("IntersectionObserver" in window)) return undefined;
    const observer = new window.IntersectionObserver(([entry]) => {
      if (video.dataset.mode === "full") return observer.disconnect();
      if (entry.isIntersecting) {
        if (!video.dataset.mode) {
          video.dataset.mode = "preview";
          video.muted = true;
          video.loop = true;
          video.src = film.preview;
        }
        video.play().catch(() => {});
      } else video.pause();
    }, { threshold: 0.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  function watch() {
    const video = ref.current;
    if (!video) return;
    video.dataset.mode = "full";
    video.loop = false;
    video.muted = false;
    video.controls = true;
    video.src = film.full;
    video.play().catch(() => {});
    setWatching(true);
    window.fbq?.("trackCustom", "WatchFilm");
  }
  return (
    <figure className="st-film">
      <video
        ref={ref}
        className="st-film-video"
        poster={film.poster}
        playsInline
        preload="none"
        width="540"
        height="960"
        aria-label="Perkins_Creatives Tech film: the websites, business systems, apps, AI assistants and ads we build"
      />
      {!watching && (
        <button type="button" className="st-film-play" onClick={watch} aria-label="Watch with sound 1:04, our one-minute film">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
          </svg>
          Watch with sound <span>1:04</span>
        </button>
      )}
      <figcaption className="sr-only">
        A one-minute film about what we build: websites that convert, booking and sales systems, mobile apps,
        payments, AI assistants, custom software and ads.
      </figcaption>
    </figure>
  );
}
