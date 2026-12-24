import "../styles/pages/home.css";
import { projects, shotsFor, testimonials } from "../content";
import {
  CtaBand,
  Cursor,
  HeroFilm,
  Kicker,
  PageHero,
  Panel,
  Photo,
  ProjectCard,
  Section,
  SectionHead,
  ServiceShowcase,
  Strip,
  Testimonials,
  TextLink,
  whatsapp,
} from "../ui";
import { DeviceSlideshow, shotBase, Steps, team } from "../shared";

const letteropedia = {
  slug: "letteropedia",
  name: "Letteropedia",
  kind: "Delivered client work",
  url: "https://letteropedia.online",
  image: "/images/gallery/letteropedia-m.webp",
};

const figures = [
  [20, "+", "Live builds shipped"],
  [3, "", "Systems taking live payments"],
  [5, "", "Specialists on the team"],
  [30, "+", "Product films produced"],
];

const offer = [
  "Websites", "Online stores", "POS and stock systems", "Mobile apps", "AI chatbots",
  "Payroll and staff systems", "Meta ads and content", "Systems for forex traders",
];

const hello = whatsapp + "?text=" + encodeURIComponent("Hello Perkins_Creatives Tech, I’d like to discuss a project.");

export default function Home() {
  const [trendy, besia, perkos] = projects;
  return (
    <div className="pg-home">
      <PageHero
        size="home"
        slides={["hero-studio", "hero-retail", "hero-city", "hero-phone"]}
        kicker="Software studio in Accra, Ghana"
        title={
          <>
            Websites and apps{" "}
            <strong>
              built in Accra<span className="sr-only">.</span>
              <Cursor />
            </strong>
          </>
        }
        lead="We design and build websites, online stores, booking and stock systems, mobile apps and AI assistants for businesses in Ghana and abroad."
        figure={<HeroFilm />}
        figures={figures}
      >
        <a className="st-btn st-btn--wa" href={hello}>Chat on WhatsApp</a>
        <a className="st-btn st-btn--line" href="#work">See our work</a>
      </PageHero>

      <Strip items={offer} tone="red" label="What we build" />

      <Section tone="cream" className="home-who">
        <Panel tone="tan" className="home-who-grid" aria-hidden="true" />
        <div className="home-who-text" data-reveal>
          <Kicker>Who we are</Kicker>
          <h2>A software studio that builds <strong>what your business runs on.</strong></h2>
          <p className="st-lead">
            We are an AI and software development company based in Accra, working with businesses and brands locally and
            internationally. Design, engineering and marketing sit in the same project conversation.
          </p>
          <TextLink href="/about">Meet the team</TextLink>
        </div>
        <div className="home-who-art">
          <Photo name="team-table" ratio="4 / 5" sizes="(max-width: 899px) 150vw, 70vw" wipe drift />
          <Panel tone="white" className="home-who-note" data-reveal>
            <p>
              Live systems we have built: <strong>Trendy Norms Hub</strong>, <strong>Bēsia Beauty Studio</strong>,{" "}
              <strong>Letteropedia</strong> and <strong>PerkOS</strong>.
            </p>
          </Panel>
        </div>
      </Section>

      <Section tone="black" id="services" className="home-services">
        <SectionHead
          kicker="What we build"
          title={<>Eight services, <strong>one team.</strong></>}
        />
        <ServiceShowcase />
        <p className="home-services-all"><TextLink href="/services">All services</TextLink></p>
      </Section>

      <Section tone="white" id="work" className="home-work">
        <SectionHead
          kicker="Selected work"
          title={<>Four projects. <strong>All live today.</strong></>}
          lead="Built by our founder, Francis Annor. Open the live products and read the decisions behind each one."
        />
        <div className="home-feature">
          <Panel tone="sand" className="home-feature-field" aria-hidden="true" />
          <ProjectCard
            featured
            caseStudy
            project={trendy}
            media={<DeviceSlideshow shots={shotsFor(trendy.slug)} alt="Pages of the Trendy Norms Hub online store" url={trendy.url} />}
          />
        </div>
        <div className="home-three">
          <ProjectCard tile caseStudy ratio="4 / 5" project={{ ...besia, image: shotBase(besia.slug) }} />
          <ProjectCard tile caseStudy ratio="1 / 1" focus="8% 0" project={{ ...perkos, image: shotBase(perkos.slug) }} />
          <ProjectCard tile ratio="3 / 4" project={letteropedia} />
        </div>
        <TextLink href="/work">View all work</TextLink>
      </Section>

      <Section tone="sky" className="home-how">
        <Photo className="home-how-pic" name="meeting" sizes="(max-width: 899px) 120vw, 75vw" wipe />
        <div className="home-how-text">
          <div data-reveal>
            <Kicker>How we work</Kicker>
            <h2>From the first message <strong>to handover.</strong></h2>
          </div>
          <Steps />
          <TextLink href="/work-with-me#pricing">See prices and timelines</TextLink>
        </div>
      </Section>

      <Testimonials items={testimonials} />

      <Section tone="sand" className="home-team">
        <Panel tone="white" className="home-team-field" aria-hidden="true" />
        <div className="home-team-text" data-reveal>
          <Kicker>The team</Kicker>
          <h2>Meet the five people <strong>who build it.</strong></h2>
          <a className="st-btn st-btn--ink" href="/about">Meet the team</a>
        </div>
        <ul className="home-team-row" aria-label="Team members">
          {team.map(([name, role, , , image], i) => (
            <li key={name} style={{ "--i": i }} data-reveal>
              <span className="st-photo"><img src={image} alt="" width="480" height="600" loading="lazy" decoding="async" /></span>
              <strong>{name}</strong>
              <span>{role}</span>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </div>
  );
}
