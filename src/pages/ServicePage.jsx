import "../styles/pages/service.css";
import { useRef } from "react";
import PropTypes from "prop-types";
import { services } from "../services";
import { projects, films, shotsFor, testimonials } from "../content";
import { flyerFor } from "../flyers";
import {
  CtaBand, DirectContact, FlyerShare, Kicker, PageHero, Panel, Photo, Section, SectionHead, Testimonials, TextLink, servicePic,
} from "../ui";
import { DeviceSlideshow, FilmCard, fromPrice } from "../shared";

// Field colours of a page, in reading order. Services take turns, so
// neighbouring pages never open the same way.
const palettes = [
  { ask: "sky", askPlane: "tan", get: "black", getPanel: "red", proof: "cream", proofPlane: "tan", price: "tan", pricePanel: "green", more: "cocoa" },
  { ask: "cream", askPlane: "sky", get: "green", getPanel: "tan", proof: "sand", proofPlane: "cocoa", price: "red", pricePanel: "cream", more: "black" },
  { ask: "tan", askPlane: "red", get: "cocoa", getPanel: "sky", proof: "cream", proofPlane: "green", price: "sky", pricePanel: "black", more: "cocoa" },
  { ask: "sand", askPlane: "green", get: "red", getPanel: "black", proof: "sky", proofPlane: "cocoa", price: "cocoa", pricePanel: "tan", more: "black" },
];

// Where the service's own picture is needed as proof further down, the
// question gets a photograph of the people it is about.
const askPhoto = { "mobile-apps": "contact-phone", "payroll-and-staff-systems": "meeting" };

const briefLink = (service) => "/contact?service=" + encodeURIComponent(service.name) + "#start";

/** The build that backs the service: large picture, details on a panel across it. */
function BuildProof({ media, plane, name, kind, summary, children }) {
  return (
    <div className="svc-build">
      <Panel tone={plane} className="svc-build-plane" aria-hidden="true" />
      <div className="svc-build-media">{media}</div>
      <Panel tone="white" className="svc-build-note" data-reveal>
        <h3>{name}</h3>
        <p className="svc-build-kind">{kind}</p>
        <p>{summary}</p>
        <div className="st-actions">{children}</div>
      </Panel>
    </div>
  );
}
BuildProof.propTypes = {
  media: PropTypes.node.isRequired, plane: PropTypes.string.isRequired, name: PropTypes.string.isRequired,
  kind: PropTypes.string.isRequired, summary: PropTypes.string.isRequired, children: PropTypes.node,
};

/** The other seven services as pictures to swipe or step through. */
function MoreServices({ current, tone }) {
  const rail = useRef(null);
  const move = (by) => rail.current?.scrollBy({ left: by * rail.current.clientWidth * 0.6, behavior: "smooth" });
  return (
    <Section tone={tone} className="svc-more">
      <SectionHead
        kicker="More services"
        title={<>Other ways <strong>we can help.</strong></>}
        action={
          <div className="st-arrows">
            <button type="button" aria-label="Previous services" onClick={() => move(-1)}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M21 12H4M10.5 5.5 4 12l6.5 6.5" /></svg>
            </button>
            <button type="button" aria-label="Next services" onClick={() => move(1)}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 12h17M13.5 5.5 20 12l-6.5 6.5" /></svg>
            </button>
          </div>
        }
      />
      <ul ref={rail}>
        {services.filter((s) => s.slug !== current).map((s) => (
          <li key={s.slug}>
            <a href={"/services/" + s.slug}>
              <Photo name={servicePic(s.slug)} alt="" sizes="(max-width: 899px) 110vw, 640px" />
              <strong>{s.name}</strong>
              <span>{s.short}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
MoreServices.propTypes = { current: PropTypes.string.isRequired, tone: PropTypes.string.isRequired };

export default function ServicePage({ service }) {
  const project = projects.find((item) => item.slug === service.projectSlug);
  const film = films.find((item) => item.id === service.film);
  const work = service.work;
  const flyer = flyerFor(service.slug);
  const at = services.findIndex((s) => s.slug === service.slug);
  const look = palettes[at % palettes.length];
  const flip = at % 2 === 1;
  const amount = service.price && fromPrice(service).replace("From ", "");
  return (
    <div className={flip ? "pg-service is-flip" : "pg-service"}>
      <PageHero
        image={servicePic(service.slug)}
        back={["/services", "All services"]}
        kicker={service.name}
        title={service.title}
        lead={service.summary}
        figure={
          flyer && (
            <a className="svc-hero-flyer" href={`/images/flyers/${flyer.key}.jpg`}>
              <img
                src={`/images/flyers/${flyer.key}-640.webp`} srcSet={`/images/flyers/${flyer.key}-640.webp 640w, /images/flyers/${flyer.key}-1000.webp 1000w`}
                sizes="(max-width: 899px) 70vw, 380px" alt={flyer.alt} width="640" height="800" decoding="async"
              />
            </a>
          )
        }
      >
        <DirectContact topic={service.name} />
      </PageHero>

      <Section tone={look.ask} className="svc-ask">
        <div className="svc-ask-text" data-reveal>
          <Kicker>Start here</Kicker>
          <h2>{service.heading}</h2>
          <p className="st-lead">{service.example}</p>
          {service.reviews && <TextLink href={service.proof}>{service.proofLabel}</TextLink>}
        </div>
        <div className="svc-ask-art">
          <Panel tone={look.askPlane} className="svc-ask-plane" aria-hidden="true" />
          <Photo name={askPhoto[service.slug] || servicePic(service.slug)} ratio="1 / 1" sizes="(max-width: 899px) 130vw, 70vw" wipe />
        </div>
      </Section>

      <Section tone={look.get} className="svc-get">
        <Panel tone={look.getPanel} className="svc-get-panel">
          <div data-reveal>
            <h2>What <strong>you receive.</strong></h2>
            <a className="st-btn st-btn--ink" href={briefLink(service)}>Write a project brief</a>
          </div>
        </Panel>
        <ol>
          {service.deliverables.map((item, i) => (
            <li key={item} style={{ "--step": Math.min(i, 2) }} data-reveal>
              <span aria-hidden="true">{"0" + (i + 1)}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </Section>

      {service.reviews ? (
        <div className="svc-after-panel"><Testimonials items={testimonials} /></div>
      ) : (
        <Section tone={look.proof} className={film && !project && !work ? "svc-proof svc-proof--film" : "svc-proof"}>
          {project && (
            <>
              <SectionHead kicker="Proof" title={/client/i.test(project.kind) ? <>Built for <strong>a real business.</strong></> : <>Our own <strong>product.</strong></>} />
              <BuildProof
                plane={look.proofPlane} name={project.name} kind={project.kind} summary={project.summary}
                media={<DeviceSlideshow shots={shotsFor(project.slug)} alt={`Pages of ${project.name}`} url={project.url} sizes="(max-width: 899px) 100vw, 66vw" />}
              >
                <a className="st-btn st-btn--ink" href={"/work/" + project.slug}>Read the case study</a>
                <TextLink href={project.url}>Live site</TextLink>
              </BuildProof>
            </>
          )}
          {!project && work && (
            <>
              <SectionHead kicker="Proof" title={<>Work <strong>we have built.</strong></>} />
              <BuildProof
                plane={look.proofPlane} name={work.name} kind={work.kind} summary={work.summary}
                media={
                  work.gallery ? (
                    <DeviceSlideshow shots={shotsFor(work.gallery)} alt={`Screens of ${work.name}`} url={work.url} sizes="(max-width: 899px) 100vw, 66vw" />
                  ) : (
                    <Photo name={servicePic(service.slug)} alt={`Screens of ${work.name}`} ratio="16 / 10" sizes="(max-width: 899px) 100vw, 66vw" wipe />
                  )
                }
              >
                <a className="st-btn st-btn--ink" href={work.url}>{work.cta}</a>
              </BuildProof>
            </>
          )}
          {!project && !work && film && (
            <>
              <Panel tone={look.proofPlane} className="svc-films-plane" aria-hidden="true" />
              <div className="svc-films-text" data-reveal>
                <Kicker>Proof</Kicker>
                <h2>Films made <strong>for phones.</strong></h2>
                <p className="st-lead">Two short films, one for PerkOS and one for Zira Forex. Press play to watch them here.</p>
                <a className="st-btn st-btn--ink" href={service.proof}>{service.proofLabel}</a>
              </div>
              <div className="svc-films">
                {[film, ...films.filter((f) => f !== film)].map((f, i) => <FilmCard key={f.id} film={{ ...f, portrait: true }} index={i} />)}
              </div>
            </>
          )}
        </Section>
      )}

      <Section tone={look.price} id="price" className="svc-price">
        <div className="svc-price-main" data-reveal>
          <Kicker>What it costs</Kicker>
          <h2 className={amount ? "svc-price-n" : "svc-price-n is-words"}>
            {amount ? <><span>From</span> {amount}</> : fromPrice(service)}
          </h2>
          <p className="svc-price-tag">{service.price ? "Published price" : "Agreed in writing before work starts"}</p>
          <p className="st-lead">{service.budget}</p>
        </div>
        <Panel tone={look.pricePanel} className="svc-price-panel" data-reveal>
          <h3>What to bring to the first chat</h3>
          <p>{service.prepare}</p>
          <a className="st-btn st-btn--ink" href={briefLink(service)}>Write a project brief</a>
        </Panel>
      </Section>

      {flyer && <FlyerShare flyer={flyer} path={"/services/" + service.slug} title={service.title} />}

      <MoreServices current={service.slug} tone={look.more} />
      <CtaBand topic={service.name} />
    </div>
  );
}

ServicePage.propTypes = {
  service: PropTypes.shape({
    slug: PropTypes.string,
    projectSlug: PropTypes.string,
    film: PropTypes.string,
    title: PropTypes.string,
    summary: PropTypes.string,
    name: PropTypes.string,
    heading: PropTypes.string,
    example: PropTypes.string,
    deliverables: PropTypes.arrayOf(PropTypes.string),
    proof: PropTypes.string,
    proofLabel: PropTypes.string,
    budget: PropTypes.string,
    prepare: PropTypes.string,
    price: PropTypes.arrayOf(PropTypes.number),
    reviews: PropTypes.bool,
    work: PropTypes.shape({
      name: PropTypes.string,
      kind: PropTypes.string,
      summary: PropTypes.string,
      url: PropTypes.string,
      cta: PropTypes.string,
      image: PropTypes.string,
      gallery: PropTypes.string,
    }),
  }).isRequired,
};
