import { services } from "../services";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { projects, shotsFor } from "../content";
import { PageHero, Band } from "../ui";
import { I, Arrow, Link, Glass, BrowserFrame, Slideshow, ContactBand } from "../shared";

/* -------------------------------------------------------------- case study */
function Diagram({ project }) {
  return (
    <div className={`system-visual ${project.slug}`}>
      <div className="diagram-top">
        <span>{project.visualLabel}</span>
        <span>System map</span>
      </div>
      <div className="diagram-brand">
        {project.wordmark}
        <span>{project.visualSubtitle}</span>
      </div>
      <ol className="system-flow">
        {project.flow.map((step, i) => (
          <li key={step} style={{ "--i": i }}>
            <strong>{step}</strong>
          </li>
        ))}
      </ol>
      <p className="diagram-bottom">Public experience ↔ Business operations</p>
    </div>
  );
}

const caseSections = [
  ["context", "Context"],
  ["constraints", "Constraints"],
  ["decisions", "Decisions & trade-offs"],
  ["outcome", "Outcome & limits"],
];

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

const caseIds = caseSections.map(([id]) => id);

export default function CaseStudy({ project }) {
  const relatedService = services.find(service => service.projectSlug === project.slug);
  const active = useActiveSection(caseIds);
  const facts = [
    ["Project", project.name],
    ["Francis Annor’s role", project.role],
    ["Stack", project.stack],
    ["Status", project.status],
  ];
  return (
    <article>
      <PageHero
        imageSrc={`/images/projects/${project.slug}-1200.webp`}
        back={["/work#case-studies", "All case studies"]}
        title={project.title}
        lead={project.summary}
      >
        <a className="button button-primary" href={project.url}>
          Visit the live site
        </a>
        {relatedService && (
          <a className="button button-outline-light" href={"/services/" + relatedService.slug}>
            {relatedService.name} service
          </a>
        )}
      </PageHero>
      <Band tone="mist" className="facts-band">
        <dl className="project-facts">
          {facts.map(([k, v], i) => (
            <div key={k} className="fact" style={{ "--i": i }} data-reveal>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Band>
      <div className="case-visual wrap" data-reveal>
        <div className="case-visual-inner glass">
          <Diagram project={project} />
          <BrowserFrame url={project.url}>
            <Slideshow
              shots={shotsFor(project.slug)}
              alt={`Screens from ${project.name}`}
              sizes="(max-width: 960px) 92vw, 52vw"
            />
          </BrowserFrame>
        </div>
      </div>
      <div className="article-layout wrap">
        <aside>
          <nav className="toc glass" aria-label="In this case study">
            <h2 className="plain-heading">In this case study</h2>
            {caseSections.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "active" : undefined}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
        </aside>
        <div className="article-body aura">
          <section id="context" data-reveal>
            <h2>{project.contextTitle}</h2>
            {project.context.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
          <section id="constraints" data-reveal>
            <h2>What the system had to handle.</h2>
            <ul className="check-list">
              {project.constraints.map((p) => (
                <li key={p}>
                  <span className="check" aria-hidden="true">{I.check}</span>
                  {p}
                </li>
              ))}
            </ul>
          </section>
          <section id="decisions">
            <h2>Key decisions and their trade-offs.</h2>
            {project.decisions.map((d, i) => (
              <Glass className="decision" key={d.title} max={3} style={{ "--i": i }} data-reveal>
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
              </Glass>
            ))}
          </section>
          <section id="outcome" data-reveal>
            <h2>{project.outcomeTitle}</h2>
            <p>{project.outcome}</p>
            <div className="limitation glass">
              <h3>What I’d improve next</h3>
              <p>{project.limitation}</p>
            </div>
            <p className="small muted">
              Project snapshot: 2 November 2026. Outcomes describe what was
              built and launched, not a measured rise in revenue.
            </p>
          </section>
        </div>
      </div>
      <section className="more-work wrap">
        <h2 className="plain-heading">Continue exploring</h2>
        <div className="more-cards">
          {projects
            .filter((p) => p.slug !== project.slug)
            .map((p, k) => (
              <Glass as="a" key={p.slug} href={`/work/${p.slug}`} className="more-card" style={{ "--i": k }} data-reveal>
                <img
                  src={`/images/projects/${p.slug}-640.webp`}
                  width="640"
                  height="400"
                  loading="lazy"
                  decoding="async"
                  alt=""
                />
                <span>
                  <span className="more-card-kind">{p.kind}</span>
                  <strong>{p.name}</strong>
                </span>
                <Arrow />
              </Glass>
            ))}
        </div>
      </section>
      {relatedService && <div className="wrap related-service"><Link className="button button-glass" href={"/services/" + relatedService.slug}>Explore {relatedService.name.toLowerCase()} for your business</Link></div>}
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

Diagram.propTypes = { project: projectType.isRequired };

CaseStudy.propTypes = { project: projectType.isRequired };
