import { services } from "../services";
import PropTypes from "prop-types";
import { PageHero, Band, Heading, DirectContact, ServiceTiles } from "../ui";
import { Link, ContactBand, team } from "../shared";

function TeamCard({ member, index }) {
  const [name, role, initials, focus, image] = member;
  return (
    <article className={index === 0 ? "team-card lead" : "team-card"} style={{ "--i": index }} data-reveal>
      <div className="team-card-photo">
        {image ? (
          <img src={image} alt={name} width="360" height="463" loading="lazy" decoding="async" />
        ) : (
          <span className="team-initials" aria-hidden="true">{initials}</span>
        )}
      </div>
      <div className="team-card-body">
        <h3>{name}</h3>
        <p className="team-role">{role}</p>
        <p>{focus}</p>
      </div>
    </article>
  );
}

TeamCard.propTypes = { member: PropTypes.array.isRequired, index: PropTypes.number };

export default function About() {
  return (
    <>
      <PageHero
        image="hero-about"
        title="The team behind your system."
        lead="We are an AI and software development company based in Accra, working with businesses and brands locally and internationally. Design, engineering and marketing sit in the same project conversation."
      >
        <DirectContact light />
      </PageHero>
      <Band tone="light">
        <Heading
          title="Five people across design, engineering and marketing."
          lead="Design, engineering and marketing in one team, based in Accra."
        />
        <div className="team-grid">
          {team.map((m, i) => (
            <TeamCard key={m[0]} member={m} index={i} />
          ))}
        </div>
      </Band>
      <Band tone="dark">
        <div className="split-v2">
          <div data-reveal>
            <h2>Built from real shop floors and salon calendars.</h2>
            <p className="big-text">
              Our founder’s work in retail and salon operations shaped how we deliver. Booking deposits, stock
              corrections and owner-managed content are part of the work from the first design conversation.
            </p>
            <Link className="button button-outline-light" href="/engineering">
              Read Francis’s engineering notes
            </Link>
          </div>
          <ul className="stat-grid">
            {[
              [20, "+", "Live builds shipped"],
              [3, "", "Systems taking live payments"],
              [services.length, "", "Service lines"],
              [30, "+", "Product films produced"],
            ].map(([v, s, l]) => (
              <li key={l}>
                <strong>{v}{s}</strong>
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </Band>
      <Band tone="mist">
        <Heading title="Eight services, one team." />
        <ServiceTiles />
      </Band>
      <ContactBand />
    </>
  );
}
