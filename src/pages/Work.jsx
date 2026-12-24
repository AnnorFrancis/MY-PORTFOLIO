import { projects, moreSystems, moreSites, films, shotsFor } from "../content";
import { PageHero, Band, Heading, ProjectCard } from "../ui";
import { FilmCard, ContactBand, shotBase } from "../shared";

/* ------------------------------------------------------------------- work */
const buildCard = (item) => {
  const shot = shotsFor(item.slug)[0];
  return {
    slug: item.slug,
    name: item.name,
    kind: item.sector,
    summary: item.blurb,
    url: item.url,
    tag: item.status,
    image: shot ? shot.small.replace(/-640\.webp$/, "") : `/images/projects/${item.slug}`,
  };
};

export default function Work() {
  return (
    <>
      <PageHero
        image="hero-work"
        title="More builds, chosen with care."
        lead="Case studies, systems, websites and product films. Every card opens the real, working build."
      >
        <nav className="hero-chips" aria-label="On this page">
          <a href="#case-studies">Case studies</a>
          <a href="#systems">Systems</a>
          <a href="#websites">Websites & stores</a>
          <a href="#films">Films</a>
        </nav>
      </PageHero>
      <Band tone="dark" id="case-studies">
        <Heading
          title="The full story, decision by decision."
          lead="Delivered systems and our founder’s own product, with the constraints, choices and trade-offs behind each."
        />
        <div className="project-grid three">
          {projects.map((p, k) => (
            <ProjectCard key={p.slug} caseStudy index={k} project={{ ...p, tag: p.visualLabel, image: shotBase(p.slug) }} />
          ))}
        </div>
      </Band>
      <Band tone="light" id="systems">
        <Heading
          title="Software a business runs every day."
          lead="School management, trading desks, course platforms, stock and sales, and back offices tied to the website."
        />
        <div className="project-grid two">
          {moreSystems.map((item, k) => (
            <ProjectCard key={item.slug} index={k} project={buildCard(item)} cta="Visit the build" />
          ))}
        </div>
      </Band>
      <Band tone="mist" id="websites">
        <Heading
          title="First impressions, built to sell."
          lead="Storefronts and brand sites with the tools behind them."
        />
        <div className="project-grid two">
          {moreSites.map((item, k) => (
            <ProjectCard key={item.slug} index={k} project={buildCard(item)} cta="Visit the build" />
          ))}
        </div>
      </Band>
      <Band tone="dark" id="films">
        <Heading
          title="Launch and teaser films."
          lead="Short films made to launch and explain the products. Press play to watch."
        />
        <div className="film-grid">
          {films.map((film, k) => (
            <FilmCard key={film.id} film={film} index={k} />
          ))}
        </div>
      </Band>
      <ContactBand />
    </>
  );
}
