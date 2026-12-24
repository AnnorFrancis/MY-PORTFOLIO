import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import "../styles/pages/case.css";
import { services } from "../services";
import { mobileShotFor, shotsFor, showcase } from "../content";
import { Kicker, PageHero, Panel, Section, SectionHead, Split, TextLink, servicePic } from "../ui";
import { ContactBand, DeviceSlideshow, ProjectBrief } from "../shared";

const lines = (text) => text.split(" · ").join(", ");

// Each story gets its own order of colours and its own opening picture. `pull`
// is a sentence from the story itself, set large between two parts.
const looks = {
  "trendy-norms": {
    hero: { image: "hero-retail" }, facts: "sky", screens: "tan", map: "black", pull: "red", end: "green",
    quote: "One sale changes money, stock, and customer records. All three must always agree.",
  },
  besia: {
    hero: { imageSrc: "/images/projects/besia-1200.webp" }, facts: "tan", screens: "white", map: "cocoa", pull: "green", end: "black",
    quote: "A new photo or a revised description should not require a development task.",
  },
  perkos: {
    hero: { image: "hero-phone" }, facts: "red", screens: "sky", map: "cocoa", pull: "black", end: "green",
    quote: "A till cannot assume an uninterrupted connection just because its database lives in the cloud.",
  },
};
// This PerkOS screenshot is an error page.
const screensOf = (slug) => shotsFor(slug).filter((s) => slug !== "perkos" || s.key !== "c");

/** What the system connects, step by step. */
function Diagram({ project, tone }) {
  return (
    <Panel tone={tone} className="cs-map">
      <p className="cs-map-top">
        <span>{project.visualLabel.split(" / ").join(", ")}</span>
        <span>System map</span>
      </p>
      <p className="cs-map-name">
        <strong>{project.wordmark}</strong>
        <span>{project.visualSubtitle}</span>
      </p>
      <ol>
        {project.flow.map((step, i) => (
          <li key={step} style={{ "--i": i }} data-reveal>
            <span aria-hidden="true">{i + 1}</span>
            <strong>{step}</strong>
          </li>
        ))}
      </ol>
      <p className="cs-map-foot">Public experience ↔ Business operations</p>
    </Panel>
  );
}

const caseSections = [
  ["context", "Context"],
  ["constraints", "Constraints"],
  ["decisions", "Decisions & trade-offs"],
  ["outcome", "Outcome & limits"],
];
const caseIds = caseSections.map(([id]) => id);

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const io = new window.IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setActive(en.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/** The other builds as a row of tall cards: swipe on phones, arrows on laptops. */
function MoreBuilds({ except }) {
  const row = useRef(null);
  const step = (by) => {
    const el = row.current;
    const last = el.scrollWidth - el.clientWidth;
    const to = by > 0 && el.scrollLeft >= last - 8 ? 0 : by < 0 && el.scrollLeft <= 8 ? last : el.scrollLeft + by * el.clientWidth * 0.7;
    el.scrollTo({ left: to });
  };
  return (
    <Section tone="cocoa" className="cs-more">
      <SectionHead
        kicker="More builds"
        title={<>Continue <strong>exploring.</strong></>}
        action={
          <div className="cs-more-side">
            <TextLink href="/work">See all our work</TextLink>
            <div className="st-arrows">
              <button type="button" aria-label="Previous builds" onClick={() => step(-1)}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M21 12H4M10.5 5.5 4 12l6.5 6.5" /></svg>
              </button>
              <button type="button" aria-label="Next builds" onClick={() => step(1)}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 12h17M13.5 5.5 20 12l-6.5 6.5" /></svg>
              </button>
            </div>
          </div>
        }
      />
      <ul ref={row} className="cs-row">
        {showcase.filter((b) => b.slug !== except).map((b) => (
          <li key={b.slug}>
            <a href={b.href}>
              <span className="st-photo">
                <img
                  src={b.shot + "-640.webp"}
                  srcSet={`${b.shot}-640.webp 640w, ${b.shot}-1200.webp 1200w`}
                  sizes="(max-width: 899px) 76vw, 420px"
                  width="640"
                  height="400"
                  loading="lazy"
                  decoding="async"
                  alt=""
                />
              </span>
              <strong>{b.name}</strong>
              <span>{b.what}</span>
              <small>{b.status}</small>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default function CaseStudy({ project }) {
  const relatedService = services.find((service) => service.projectSlug === project.slug);
  const active = useActiveSection(caseIds);
  const look = looks[project.slug] || looks["trendy-norms"];
  const phone = mobileShotFor(project.slug);
  const facts = [
    ["Project", project.name],
    ["Francis Annor’s role", project.role],
    ["Stack", lines(project.stack)],
    ["Status", lines(project.status)],
  ];
  return (
    <article className={`pg-case is-${project.slug}`}>
      <PageHero
        {...look.hero}
        back={["/work#case-studies", "All case studies"]}
        kicker={project.name}
        title={project.title}
        lead={project.summary}
        figure={
          <div className="cs-devices" aria-hidden="true">
            <img className="cs-laptop" src={screensOf(project.slug)[0].large} alt="" width="1200" height="750" decoding="async" />
            {phone && <img className="cs-phone" src={phone} alt="" width="420" height="909" decoding="async" />}
          </div>
        }
      >
        <a className="st-btn st-btn--cream" href={project.url}>Visit the live site</a>
        {relatedService && (
          <a className="st-btn st-btn--line" href={"/services/" + relatedService.slug}>{relatedService.name} service</a>
        )}
      </PageHero>

      <Section tone={look.facts} flush className="cs-facts" label="Project facts">
        <dl className="st-wrap">
          {facts.map(([k, v], i) => (
            <div key={k} style={{ "--i": i }} data-reveal>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone={look.screens} className="cs-screens" label="Screens and system map">
        <div className="cs-screens-show">
          <DeviceSlideshow
            shots={screensOf(project.slug)}
            alt={`Screens from ${project.name}`}
            url={project.url}
            sizes="(max-width: 899px) 100vw, 70vw"
          />
        </div>
        <Diagram project={project} tone={look.map} />
      </Section>

      <Section tone="cream" className="cs-article">
        <aside>
          <nav aria-label="In this case study">
            <h2>In this case study</h2>
            {caseSections.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
            ))}
          </nav>
        </aside>
        <div className="cs-body">
          <section id="context">
            <h2>{project.contextTitle}</h2>
            <div className="cs-prose">
              {project.context.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>

          <Panel tone={look.pull} className="cs-pull" aria-hidden="true">
            <p data-reveal>{look.quote}</p>
          </Panel>

          <section id="constraints">
            <h2>What the system <strong>had to handle.</strong></h2>
            <ol className="cs-limits">
              {project.constraints.map((p, i) => (
                <li key={p} style={{ "--i": i }} data-reveal>
                  <span aria-hidden="true">{"0" + (i + 1)}</span>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="decisions">
            <h2>Key decisions <strong>and their trade-offs.</strong></h2>
            {project.decisions.map((d) => (
              <div className="cs-decision" key={d.title} data-reveal>
                <h3>{d.title}</h3>
                <p>{d.choice}</p>
                <dl>
                  <div>
                    <dt>Alternative</dt>
                    <dd>{d.alternative}</dd>
                  </div>
                  <div>
                    <dt>Trade-off</dt>
                    <dd>{d.tradeoff}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </section>

          <section id="outcome">
            <Panel tone={look.end} className="cs-outcome">
              <h2>{project.outcomeTitle}</h2>
              <p className="st-lead">{project.outcome}</p>
            </Panel>
            <Panel tone="sand" className="cs-next">
              <h3>What I’d improve next</h3>
              <p>{project.limitation}</p>
            </Panel>
            <p className="st-note">
              Project snapshot: 2 November 2026. Outcomes describe what was built and launched, not a measured rise in
              revenue.
            </p>
          </section>
        </div>
      </Section>

      <MoreBuilds except={project.slug} />

      {relatedService && (
        <Split tone="white" photo={servicePic(relatedService.slug)} side="right" className="cs-service">
          <Kicker>The service behind it</Kicker>
          <h2>{relatedService.name} <strong>for your business.</strong></h2>
          <p className="st-lead">{relatedService.summary}</p>
          <a className="st-btn st-btn--ink" href={"/services/" + relatedService.slug}>
            Explore {relatedService.name.toLowerCase()}<span className="sr-only"> for your business</span>
          </a>
        </Split>
      )}
      <ProjectBrief />
      <ContactBand />
    </article>
  );
}

const projectType = PropTypes.shape({
  slug: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  kind: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  stack: PropTypes.string,
  status: PropTypes.string,
  title: PropTypes.string,
  summary: PropTypes.string.isRequired,
  visualLabel: PropTypes.string,
  wordmark: PropTypes.string,
  visualSubtitle: PropTypes.string,
  flow: PropTypes.arrayOf(PropTypes.string),
  contextTitle: PropTypes.string,
  context: PropTypes.arrayOf(PropTypes.string),
  constraints: PropTypes.arrayOf(PropTypes.string),
  decisions: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      choice: PropTypes.string,
      alternative: PropTypes.string,
      tradeoff: PropTypes.string,
    }),
  ),
  outcomeTitle: PropTypes.string,
  outcome: PropTypes.string,
  limitation: PropTypes.string,
});

Diagram.propTypes = { project: projectType.isRequired, tone: PropTypes.string.isRequired };
MoreBuilds.propTypes = { except: PropTypes.string.isRequired };
CaseStudy.propTypes = { project: projectType.isRequired };
