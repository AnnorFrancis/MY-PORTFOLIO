import { projects, testimonials } from "../content";
import {
  PageHero,
  Band,
  Heading,
  DirectContact,
  ServiceTiles,
  ProjectCard,
  Testimonials,
  HeroFilm,
} from "../ui";
import { Arrow, ContactBand, shotBase, Steps, team } from "../shared";

/* ------------------------------------------------------------------- home */
const letteropedia = {
  slug: "letteropedia",
  name: "Letteropedia",
  kind: "Delivered client work",
  summary:
    "A quote-request website the owner updates without a developer, with backup contact options if a connected service goes down.",
  role: "Solo developer",
  url: "https://letteropedia.online",
};

export default function Home() {
  const [trendy, besia, perkos] = projects;
  return (
    <>
      <PageHero
        size="home"
        image="hero-home"
        title="Websites and apps built in Accra."
        lead="We design and build websites, online stores, booking and stock systems, and AI assistants for businesses in Ghana. Websites start from GHS 2,000."
        aside={<HeroFilm />}
      >
        <DirectContact light />
      </PageHero>

      <Band tone="light" className="trust-band" label="Clients">
        <div className="trust-v2" data-reveal>
          <h2>
            Live systems we have built: <strong>Trendy Norms Hub</strong>, <strong>Bēsia Beauty Studio</strong>,{" "}
            <strong>Letteropedia</strong> and <strong>PerkOS</strong>.
          </h2>
        </div>
        <ul className="stat-row">
          {[
            [20, "+", "Live builds shipped"],
            [3, "", "Systems taking live payments"],
            [5, "", "Specialists on the team"],
            [30, "+", "Product films produced"],
          ].map(([v, s, l]) => (
            <li key={l}>
              <strong>{v}{s}</strong>
              <span>{l}</span>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="mist" id="services">
        <Heading
          title="What we can build for you."
          lead="Eight services. Most have a published starting price in Ghana cedis."
          action={
            <a className="text-link" href="/services">
              <span>All services and prices</span> <Arrow />
            </a>
          }
        />
        <ServiceTiles />
      </Band>

      <Band tone="light" id="work">
        <Heading
          title="Four projects. All live today."
          lead="Built by our founder, Francis Annor. Open the live products and read the decisions behind each one."
          action={
            <a className="text-link" href="/work">
              <span>View all work</span> <Arrow />
            </a>
          }
        />
        <div className="project-grid">
          <ProjectCard featured caseStudy index={0} project={{ ...trendy, tag: trendy.visualLabel, image: shotBase(trendy.slug) }} />
          <ProjectCard caseStudy index={1} project={{ ...besia, tag: besia.visualLabel, image: shotBase(besia.slug) }} />
          <ProjectCard caseStudy index={2} project={{ ...perkos, tag: perkos.visualLabel, image: shotBase(perkos.slug) }} />
          <ProjectCard index={3} project={{ ...letteropedia, tag: "Education / Client website", image: shotBase(letteropedia.slug) }} />
        </div>
      </Band>

      <Testimonials items={testimonials} />

      <Band tone="light">
        <div className="split-v2 media-left">
          <figure className="split-media" data-reveal>
            <img
              src="/images/photos/planning-1000.webp"
              srcSet="/images/photos/planning-640.webp 640w, /images/photos/planning-1000.webp 1000w"
              sizes="(max-width: 900px) 92vw, 46vw"
              alt="A team planning a project around a table"
              width="1000"
              height="667"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div>
            <h2>
              From the first message to handover.
            </h2>
            <Steps />
            <a className="text-link" href="/work-with-me#pricing">
              <span>See prices and timelines</span> <Arrow />
            </a>
          </div>
        </div>
      </Band>

      <Band tone="sea">
        <div className="team-teaser" data-reveal>
          <div>
            <h2>Meet the five people who build it.</h2>
            <a className="button button-light" href="/about">
              Meet the team
            </a>
          </div>
          <ul className="avatar-row" aria-label="Team members">
            {team.map(([name, role, initials, , image]) => (
              <li key={name} title={name + ", " + role}>
                {image ? <img src={image} alt={name} width="72" height="72" loading="lazy" /> : <span aria-hidden="true">{initials}</span>}
                <span className="sr-only">{name}, {role}</span>
              </li>
            ))}
          </ul>
        </div>
      </Band>
      <ContactBand />
    </>
  );
}
