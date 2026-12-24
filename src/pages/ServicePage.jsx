import { services } from "../services";
import PropTypes from "prop-types";
import { projects, films, testimonials } from "../content";
import { flyerFor } from "../flyers";
import {
  PageHero,
  Band,
  Heading,
  DirectContact,
  ProjectCard,
  servicePhoto,
  Testimonials,
  FlyerShare,
} from "../ui";
import { Arrow, Link, FilmCard, ContactBand, shotBase, fromPrice } from "../shared";

export default function ServicePage({ service }) {
  const project = projects.find((item) => item.slug === service.projectSlug);
  const film = films.find((item) => item.id === service.film);
  const others = services.filter((s) => s.slug !== service.slug);
  const work = service.work;
  const flyer = flyerFor(service.slug);
  return (
    <>
      <PageHero
        image={servicePhoto[service.slug]}
        back={["/services", "All services"]}
        title={service.title}
        lead={service.summary}
        aside={
          <div className="hero-price glass">
            <strong>{fromPrice(service)}</strong>
            <span>{service.price ? "Published price" : "Agreed in writing before work starts"}</span>
            <p>{service.budget}</p>
          </div>
        }
      >
        <DirectContact topic={service.name} light />
      </PageHero>
      <Band tone="light">
        <div className="split-v2">
          <div data-reveal>
            <h2>{service.heading}</h2>
            <p className="big-text">{service.example}</p>
          </div>
          <div className="tick-card" data-reveal>
            <h3>What you receive</h3>
            <ul className="ticks">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="button button-primary" href={"/contact?service=" + encodeURIComponent(service.name) + "#start"}>
              Write a project brief
            </a>
          </div>
        </div>
      </Band>
      {service.reviews && <Testimonials items={testimonials} />}
      {!service.reviews && (
      <Band tone="mist">
        <Heading
          title={project ? "Built for a real business." : work ? "Work we have built." : "Made for real launches."}
          lead={service.prepare}
        />
        <div className="proof-v2">
          {!project && work && (
            <ProjectCard
              featured
              cta={work.cta}
              project={{
                slug: service.slug,
                name: work.name,
                kind: work.kind,
                summary: work.summary,
                url: work.url,
                image: work.gallery ? shotBase(work.gallery) : work.image,
              }}
            />
          )}
          {project && (
            <ProjectCard
              featured
              caseStudy
              project={{ ...project, tag: project.visualLabel, image: shotBase(project.slug) }}
            />
          )}
          {!project && film && (
            <div className="film-feature" data-reveal>
              <FilmCard film={film} index={0} />
              <div>
                <h3>{film.title}</h3>
                <p>{service.example}</p>
                <Link className="button button-primary" href={service.proof}>
                  {service.proofLabel}
                </Link>
              </div>
            </div>
          )}
        </div>
      </Band>
      )}
      {flyer && <FlyerShare flyer={flyer} path={"/services/" + service.slug} title={service.title} />}
      <Band tone="dark">
        <Heading title="Other ways we can help." />
        <div className="mini-tiles">
          {others.map((s) => (
            <a key={s.slug} className="mini-tile" href={"/services/" + s.slug} data-reveal>
              <img src={`/images/photos/${servicePhoto[s.slug]}-640.webp`} alt="" width="640" height="427" loading="lazy" decoding="async" />
              <span>
                <strong>{s.name}</strong>
                <small>{s.short}</small>
              </span>
              <Arrow />
            </a>
          ))}
        </div>
      </Band>
      <ContactBand topic={service.name} />
    </>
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
