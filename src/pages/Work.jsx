import { useRef, useState } from "react";
import PropTypes from "prop-types";
import "../styles/pages/work.css";
import { projects, moreSystems, moreSites, films, showcase, shotsFor, mobileShotFor } from "../content";
import { CtaBand, Kicker, PageHero, Panel, Section, SectionHead, TextLink } from "../ui";
import { DeviceSlideshow, FilmCard, useReveal } from "../shared";

// The three honest groups behind the filter. Anything that is neither client
// work nor a sample is a live product.
const groupOf = (status) => (status.startsWith("Client") ? "client" : status === "Sample build" ? "sample" : "live");

// One record per build: the showcase entry with the longer text we hold on it.
const builds = showcase.map((b) => {
  const more = [...moreSystems, ...moreSites].find((m) => m.slug === b.slug);
  const project = projects.find((p) => p.slug === b.slug);
  return {
    ...b,
    group: groupOf(b.status),
    text: more?.blurb || project?.summary,
    sector: more?.sector.split(" · ").join(", ") || project?.visualLabel.split(" / ").join(", "),
    stack: project?.stack.split(" · ").join(", "),
    live: project?.url,
  };
});
const bySlug = Object.fromEntries(builds.map((b) => [b.slug, b]));

const filters = [
  ["all", "All builds"],
  ["client", "Client systems"],
  ["live", "Live products"],
  ["sample", "Sample builds"],
].map(([key, label]) => [key, label, key === "all" ? builds : builds.filter((b) => b.group === key)]);

const numbers = "Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty".split(" ");
const howMany = numbers[builds.length] || builds.length;

// Builds with their own place in the three main sections; the rest go in the reel.
const placed = [...projects, ...moreSystems, ...moreSites].map((p) => p.slug);
const reel = builds.filter((b) => !placed.includes(b.slug));

// Screenshots that show an error page, a sign-in screen or a repeat.
const weak = { perkos: ["c"], torq: ["b"], "xclusive-bms": ["c"], cindys: ["c"] };
const goodShots = (slug) => shotsFor(slug).filter((s) => !weak[slug]?.includes(s.key));

/* ------------------------------------------------------------ opening wall */
// Three columns of real screens drifting past each other. Decorative: every
// build is named and linked further down.
const wall = [0, 1, 2].map((col) => builds.filter((_, k) => k % 3 === col));
function Wall() {
  return (
    <div className="wk-wall" aria-hidden="true">
      {wall.map((col, c) => (
        <div key={c} className="wk-wall-col">
          {[...col, ...col].map((b, k) => (
            <img key={k} src={b.shot + "-640.webp"} alt="" width="640" height="400" decoding="async" loading={k < 3 ? "eager" : "lazy"} />
          ))}
        </div>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------- one build */
/** The words of a build: status, name, what it is, the detail and its links. */
function BuildText({ build }) {
  return (
    <>
      <p className={`wk-status is-${build.group}`}>{build.status}</p>
      <h3><a href={build.href}>{build.name}</a></h3>
      <p className="wk-what">{build.what}</p>
      {build.text && <p className="wk-more">{build.text}</p>}
      {build.sector && <p className="wk-meta">{build.sector}</p>}
      {build.stack && <p className="wk-meta">{build.stack}</p>}
      <div className="st-actions">
        {build.live ? (
          <>
            <a className="st-btn st-btn--ink" href={build.href}>Read the case study<span className="sr-only"> on {build.name}</span></a>
            <TextLink href={build.live}>Live site</TextLink>
          </>
        ) : (
          <TextLink href={build.href}>Visit the build</TextLink>
        )}
      </div>
    </>
  );
}

/** A screenshot that opens the build. The name beside it is the real link. */
function BuildPic({ build, shot = build.shot, sizes = "(max-width: 899px) 100vw, 60vw" }) {
  return (
    <a className="wk-pic st-photo" href={build.href} tabIndex={-1} aria-hidden="true">
      <img
        src={shot + "-1200.webp"}
        srcSet={`${shot}-640.webp 640w, ${shot}-1200.webp 1200w`}
        sizes={sizes}
        alt=""
        width="1200"
        height="750"
        loading="lazy"
        decoding="async"
      />
    </a>
  );
}

/** One build in a composition. `tone` puts its words on a panel; `phone` shows its phone screen. */
function Build({ slug, build = bySlug[slug], tone, phone = false, slides = false, className = "", ...pic }) {
  const Text = tone ? Panel : "div";
  return (
    <article className={`wk-build ${className}`}>
      <div className="wk-media" data-reveal>
        {slides ? (
          <DeviceSlideshow shots={goodShots(build.slug)} alt={`Screens from ${build.name}`} url={build.live || build.href} />
        ) : phone ? (
          <a className="wk-phone" href={build.href} tabIndex={-1} aria-hidden="true">
            <img src={mobileShotFor(build.slug)} alt="" width="420" height="909" loading="lazy" decoding="async" />
          </a>
        ) : (
          <BuildPic build={build} {...pic} />
        )}
      </div>
      <Text className="wk-text" {...(tone ? { tone } : {})}><BuildText build={build} /></Text>
    </article>
  );
}

/* -------------------------------------------------------------------- reel */
/** Large screens side by side: swipe on phones, arrows on laptops. */
function Reel({ items }) {
  const row = useRef(null);
  const step = (by) => {
    const el = row.current;
    const width = el.firstElementChild.getBoundingClientRect().width;
    const last = el.scrollWidth - el.clientWidth;
    const to = by > 0 && el.scrollLeft >= last - 8 ? 0 : by < 0 && el.scrollLeft <= 8 ? last : el.scrollLeft + by * width;
    el.scrollTo({ left: to });
  };
  return (
    <div className="wk-reel">
      <ul ref={row}>
        {items.map((b, k) => (
          <li key={b.slug}>
            <article>
              <BuildPic build={b} sizes="(max-width: 899px) 84vw, 58vw" />
              <Panel tone={["white", "black", "cream"][k % 3]} className="wk-text"><BuildText build={b} /></Panel>
            </article>
          </li>
        ))}
      </ul>
      <div className="st-arrows">
        <button type="button" aria-label="Previous build" onClick={() => step(-1)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M21 12H4M10.5 5.5 4 12l6.5 6.5" /></svg>
        </button>
        <button type="button" aria-label="Next build" onClick={() => step(1)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 12h17M13.5 5.5 20 12l-6.5 6.5" /></svg>
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- page */
function Everything() {
  useReveal(); // these builds are new to the page each time the filter changes
  return (
    <>
      <Section tone="sand" id="case-studies" className="wk-cases">
        <SectionHead
          kicker="Case studies"
          title={<>The full story, <strong>decision by decision.</strong></>}
          lead="Delivered systems and our founder’s own product, with the constraints, choices and trade-offs behind each."
        />
        <Build slug="trendy-norms" slides tone="black" className="wk-trendy" />
        <div className="wk-pair">
          <Build slug="besia" slides tone="white" className="wk-besia" />
          <Build slug="perkos" slides tone="green" className="wk-perkos" />
        </div>
      </Section>

      <Section tone="cocoa" id="systems" className="wk-systems">
        <SectionHead
          kicker="Systems"
          title={<>Software a business <strong>runs every day.</strong></>}
          lead="School management, trading desks, course platforms, stock and sales, and back offices tied to the website."
        />
        <Build slug="meridian" tone="sky" className="wk-meridian" />
        <div className="wk-offset">
          <Build slug="scholaris" />
          <Build slug="poli443" />
        </div>
        <div className="wk-phones">
          <Build slug="torq" phone tone="black" />
          <Build slug="xclusive-bms" phone tone="black" />
        </div>
      </Section>

      <Section tone="tan" id="websites" className="wk-sites">
        <SectionHead
          kicker="Websites & stores"
          title={<>First impressions, <strong>built to sell.</strong></>}
          lead="Storefronts and brand sites with the tools behind them."
        />
        <Build slug="cindys" tone="white" className="wk-cindys" />
        <Build slug="king-ofori" className="wk-king" />
        <Build slug="veloura" tone="cocoa" className="wk-veloura" shot="/images/gallery/veloura-c" />
      </Section>

      <Section tone="sky" className="wk-reel-field">
        <SectionHead
          kicker="More builds"
          title={<>{numbers[reel.length]} more, <strong>open and working.</strong></>}
        />
        <Reel items={reel} />
      </Section>
    </>
  );
}

/** The builds of one filter. */
function Found({ label, list, onAll }) {
  useReveal();
  return (
    <Section tone="sand" className="wk-found">
      <SectionHead kicker="Showing" title={<strong>{label}</strong>} action={<button type="button" className="st-btn st-btn--line" onClick={onAll}>Show all builds</button>} />
      <div className="wk-mix">
        {list.map((b) => <Build key={b.slug} build={b} />)}
      </div>
    </Section>
  );
}

export default function Work() {
  const [filter, setFilter] = useState("all");
  const [, label, list] = filters.find(([key]) => key === filter);
  const showAll = () => setFilter("all");
  return (
    <div className="pg-work">
      <PageHero
        kicker="Our work"
        title={<>{howMany} systems. <strong>All of them real.</strong></>}
        lead="Case studies, systems, websites and product films. Every card opens the real, working build."
        figure={<Wall />}
      >
        <a className="st-btn st-btn--cream" href="#builds">Browse the builds</a>
        <nav className="wk-jump" aria-label="On this page">
          <TextLink href="#case-studies" onClick={showAll}>Case studies</TextLink>
          <TextLink href="#systems" onClick={showAll}>Systems</TextLink>
          <TextLink href="#websites" onClick={showAll}>Websites & stores</TextLink>
          <TextLink href="#films">Films</TextLink>
        </nav>
      </PageHero>

      <Section tone="green" id="builds" className="wk-filter" label="Choose which builds to see" flush>
        <div className="st-wrap">
          <div className="wk-filter-row" role="group" aria-label="Show">
            {filters.map(([key, name, items]) => (
              <button key={key} type="button" aria-pressed={key === filter} onClick={() => setFilter(key)}>
                <span className="wk-filter-n">{items.length}</span>
                <span>{name}</span>
              </button>
            ))}
          </div>
          <p>
            Every build carries an honest label. A sample build is a working site or system we made to show what we can do
            for that kind of business. It is not client work.
          </p>
          <p className="sr-only" role="status">{filter === "all" ? "" : `Showing ${list.length}: ${label}`}</p>
        </div>
      </Section>

      {filter === "all" ? (
        <Everything />
      ) : (
        <Found key={filter} label={label} list={list} onAll={showAll} />
      )}

      <Section tone="black" id="films" className="wk-films">
        <div className="wk-films-text" data-reveal>
          <Kicker>Films</Kicker>
          <h2>Launch and <strong>teaser films.</strong></h2>
          <p className="st-lead">Short films made to launch and explain the products. Press play to watch.</p>
        </div>
        <Panel tone="red" className="wk-films-field" aria-hidden="true" />
        <div className="wk-films-row">
          {films.map((film, k) => <FilmCard key={film.id} film={film} index={k} />)}
        </div>
      </Section>

      <CtaBand tone="red" />
    </div>
  );
}

const buildType = PropTypes.shape({
  slug: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  what: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  group: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  shot: PropTypes.string.isRequired,
  text: PropTypes.string,
  sector: PropTypes.string,
  stack: PropTypes.string,
  live: PropTypes.string,
});
BuildText.propTypes = { build: buildType.isRequired };
BuildPic.propTypes = { build: buildType.isRequired, shot: PropTypes.string, sizes: PropTypes.string };
Build.propTypes = {
  slug: PropTypes.string, build: buildType, tone: PropTypes.string, phone: PropTypes.bool, slides: PropTypes.bool, className: PropTypes.string,
};
Found.propTypes = { label: PropTypes.string.isRequired, list: PropTypes.arrayOf(buildType).isRequired, onAll: PropTypes.func.isRequired };
Reel.propTypes = { items: PropTypes.arrayOf(buildType).isRequired };
