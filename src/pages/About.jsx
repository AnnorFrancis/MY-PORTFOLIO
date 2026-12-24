import "../styles/pages/about.css";
import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { services } from "../services";
import { Counter, CtaBand, DirectContact, PageHero, Panel, Photo, Section, SectionHead, TextLink, servicePic } from "../ui";
import { SlideControls, useSlides } from "../slides";
import { team } from "../shared";

// Each person has a colour field of their own, in the order of `team`.
const fields = ["green", "sky", "cocoa", "red", "sand"];

/**
 * The team as a wall of portraits. On laptops one person stands open (portrait
 * and words) and the others are narrow slices that open on hover, tap or focus,
 * or by themselves. Below 1100px it is a row of tall cards to swipe.
 */
function TeamWall() {
  const [ref, show] = useSlides(team.length);
  const wall = useRef(null);
  const [card, setCard] = useState(0);

  // Which card is in view while swiping. The laptop wall never scrolls.
  useEffect(() => {
    if (!wall.current || !("IntersectionObserver" in window)) return undefined;
    const cards = [...wall.current.children];
    const seen = new Set();
    const io = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen[e.isIntersecting ? "add" : "delete"](cards.indexOf(e.target)));
        if (!seen.size) return;
        // Tablets show two cards: mark the first, or the last at the end of the row.
        const first = Math.min(...seen);
        setCard(first > 0 && seen.has(cards.length - 1) ? cards.length - 1 : first);
      },
      { root: wall.current, threshold: 0.75 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const bring = (k) => {
    const row = wall.current;
    row.scrollTo({ left: row.children[k].offsetLeft - row.children[0].offsetLeft, behavior: "smooth" });
  };

  return (
    <div ref={ref} className="about-stage" {...show.bind}>
      <ul ref={wall} className="about-wall">
        {team.map(([name, role, , focus, image], k) => {
          const [first, ...rest] = name.split(" ");
          const src = image.replace("portrait-360", "portrait-720");
          return (
            <li
              key={name}
              className={`about-person st-on--${fields[k]}${k === show.index ? " is-on" : ""}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && show.go(k)}
            >
              <div className="about-pic">
                <img src={src} alt={name} width="480" height="600" loading="lazy" decoding="async" />
              </div>
              <div className="about-words">
                <h3>{rest.length ? <>{first} <strong>{rest.join(" ")}</strong></> : <strong>{first}</strong>}</h3>
                <p className="about-role">{role}</p>
                <p className="about-focus">{focus}</p>
              </div>
              <button
                type="button"
                className="about-open"
                aria-label={`Show ${name}`}
                aria-current={k === show.index ? "true" : undefined}
                onClick={() => show.go(k)}
                onFocus={() => show.go(k)}
              >
                <span aria-hidden="true">{name}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="st-wrap about-wall-controls">
        <SlideControls show={show} noun="Team member" arrows seconds={7} />
      </div>
      <div className="st-wrap about-pager">
        {team.map(([name], k) => (
          <button key={name} type="button" aria-label={`Show ${name}`} aria-current={k === card ? "true" : undefined} onClick={() => bring(k)}>
            <span />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Service names in large type with their pictures, drifting; every name is a link. */
function ServiceDrift({ list }) {
  return (
    <div className="about-drift">
      <div className="about-drift-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined}>
            {list.map((s) => (
              <li key={s.slug}>
                <a href={"/services/" + s.slug} tabIndex={copy === 1 ? -1 : undefined}>
                  <Photo name={servicePic(s.slug)} alt="" sizes="260px" />
                  <span>{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

ServiceDrift.propTypes = { list: PropTypes.arrayOf(PropTypes.object).isRequired };

const [mainFigure, ...figures] = [
  [20, "+", "Live builds shipped"],
  [3, "", "Systems taking live payments"],
  [services.length, "", "Service lines"],
  [30, "+", "Product films produced"],
];

export default function About() {
  return (
    <div className="pg-about">
      <PageHero
        kicker="The team"
        title={<>The team behind <strong>your system.</strong></>}
        lead="We are an AI and software development company based in Accra, working with businesses and brands locally and internationally. Design, engineering and marketing sit in the same project conversation."
        slides={["about-studio", "handover", "meeting"]}
      >
        <DirectContact />
      </PageHero>

      <Section tone="cream" flush className="about-team">
        <div className="st-wrap">
          <SectionHead
            kicker="Who you will work with"
            title={<>Five people across <strong>design, engineering and marketing.</strong></>}
            lead="Design, engineering and marketing in one team, based in Accra."
          />
        </div>
        <TeamWall />
      </Section>

      <Section tone="tan" className="about-origin">
        <div className="about-origin-text" data-reveal>
          <h2>Built from real <strong>shop floors and salon calendars.</strong></h2>
          <p className="st-lead">
            Our founder’s work in retail and salon operations shaped how we deliver. Booking deposits, stock
            corrections and owner-managed content are part of the work from the first design conversation.
          </p>
          <a className="st-btn st-btn--ink" href="/engineering">Read Francis’s engineering notes</a>
        </div>
        <Photo className="about-origin-pic" name="hero-retail" sizes="(max-width: 899px) 100vw, 60vw" wipe />
        <Panel tone="black" className="about-figures">
          <p className="about-figure-main">
            <strong><Counter value={mainFigure[0]} suffix={mainFigure[1]} /></strong>
            <span>{mainFigure[2]}</span>
          </p>
          <ul>
            {figures.map(([value, suffix, label]) => (
              <li key={label}>
                <strong><Counter value={value} suffix={suffix} /></strong>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </Section>

      <Section tone="sky" flush className="about-services">
        <div className="st-wrap">
          <SectionHead title={<>Eight services, <strong>one team.</strong></>} action={<TextLink href="/services">All services</TextLink>} />
        </div>
        <ServiceDrift list={services.slice(0, 4)} />
        <ServiceDrift list={services.slice(4)} />
      </Section>

      <CtaBand image="hero-studio" tone="red" />
    </div>
  );
}
