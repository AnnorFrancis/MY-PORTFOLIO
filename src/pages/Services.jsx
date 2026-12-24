import "../styles/pages/services.css";
import { useEffect } from "react";
import PropTypes from "prop-types";
import { services } from "../services";
import { flyers } from "../flyers";
import { mobileShotFor, shotsFor, showcase } from "../content";
import { SlideControls, useSlides } from "../slides";
import { CtaBand, Faq, Kicker, PageHero, Panel, Photo, Section, TextLink, servicePic, whatsapp } from "../ui";
import { faqs, fromPrice, processSteps } from "../shared";

const hello = whatsapp + "?text=" + encodeURIComponent("Hello Perkins_Creatives Tech, I’d like to discuss a project.");
const two = (n) => String(n).padStart(2, "0");

// The field each service turns the stage into, and the plane behind its picture.
const scenes = {
  "ai-workflow-automation": ["sky", "tan"],
  "business-management-systems": ["cream", "green"],
  "websites-and-ecommerce": ["green", "tan"],
  "custom-software-development": ["black", "sand"],
  "mobile-apps": ["sand", "red"],
  "payroll-and-staff-systems": ["cocoa", "sky"],
  "systems-for-forex-traders": ["tan", "sky"],
  "branding-social-media-and-video": ["red", "cream"],
};

const heroBuilds = ["trendy-norms", "besia", "meridian"].map((slug) => showcase.find((b) => b.slug === slug));

/** Three real builds on a laptop screen, each with its phone view in step. */
function HeroBuilds() {
  const [ref, show] = useSlides(heroBuilds.length);
  return (
    <div ref={ref} {...show.bind} className="svcs-builds">
      <div className="svcs-builds-stage">
        {heroBuilds.map((b, k) => {
          const [shot] = shotsFor(b.slug);
          return (
            <div key={b.slug} className={k === show.index ? "svcs-build is-on" : "svcs-build"} aria-hidden={k !== show.index}>
              {(k === 0 || show.ready) && (
                <>
                  <p className="svcs-build-name"><strong>{b.name}</strong> <span>{b.what}</span></p>
                  <img
                    className="svcs-build-wide" src={shot.large} srcSet={`${shot.small} 640w, ${shot.large} 1200w`}
                    sizes="(max-width: 899px) 84vw, 42vw" width="1200" height="750" alt={`${b.name} on a laptop`} decoding="async"
                  />
                  <img className="svcs-build-phone" src={mobileShotFor(b.slug)} width="420" height="909" alt={`${b.name} on a phone`} decoding="async" />
                </>
              )}
            </div>
          );
        })}
      </div>
      <SlideControls show={show} noun="Build" seconds={6} />
    </div>
  );
}

/**
 * One service on stage at a time. The numbered tabs switch it, it moves on by
 * itself, and it swipes on phones. The whole section takes the service's field.
 */
function ServiceStage() {
  const [ref, show] = useSlides(services.length);
  const { go } = show;
  useEffect(() => {
    const asked = /^#service-([0-7])$/.exec(window.location.hash);
    if (asked) go(Number(asked[1]));
  }, [go]);
  const [tone] = scenes[services[show.index].slug];
  return (
    <Section tone={tone} id="what-we-build" className="svcs-stage">
      <div ref={ref} {...show.bind} className={show.playing ? "svcs-stage-in is-playing" : show.auto ? "svcs-stage-in" : "svcs-stage-in is-still"}>
        <div className="svcs-stage-top">
          <h2>What we build, <strong>one at a time.</strong></h2>
          {show.auto && (
            <button
              type="button" className={show.stopped ? "st-pause is-paused" : "st-pause"} onClick={show.toggle}
              aria-label={show.stopped ? "Play the services" : "Pause the services"}
            />
          )}
        </div>
        <ol className="svcs-tabs">
          {services.map((s, k) => (
            <li key={s.slug}>
              <button type="button" aria-current={k === show.index ? "true" : undefined} aria-label={s.name} onClick={() => go(k)}>
                <span className="svcs-tab-bar">{k === show.index && <i onAnimationEnd={show.next} />}</span>
                <b>{two(k + 1)}</b>
                <span className="svcs-tab-name">{s.name}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="svcs-scenes">
          {services.map((s, k) => (
            <article key={s.slug} id={"service-" + k} className={k === show.index ? "svcs-scene is-on" : "svcs-scene"} aria-hidden={k !== show.index}>
              <h3>{s.name}</h3>
              <div className="svcs-art">
                <Panel tone={scenes[s.slug][1]} className="svcs-art-plane" aria-hidden="true" />
                <Photo name={servicePic(s.slug)} sizes="(max-width: 899px) 90vw, 52vw" />
                <Panel tone={["black", "cocoa"].includes(tone) ? "cream" : "black"} className="svcs-art-note"><p>{s.title}</p></Panel>
              </div>
              <div className="svcs-scene-text">
                <p className="st-lead">{s.summary}</p>
                <ul>
                  {s.deliverables.slice(0, 3).map((d) => <li key={d}>{d}</li>)}
                </ul>
                <div className="st-actions">
                  <a className="st-btn st-btn--ink" href={"/services/" + s.slug}><span className="sr-only">{s.name} </span>Details</a>
                  <TextLink href={s.proof}>{s.proofLabel}</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

const flyerService = (f) => services.find((s) => s.slug === f.service);

/** The flyers as a dealt hand: one in front, the next ones fanned behind it. */
function FlyerDeck() {
  const count = flyers.length;
  const [ref, show] = useSlides(count);
  return (
    <Section tone="tan" id="flyers" label="Our flyers" className="svcs-flyers">
      <div ref={ref} {...show.bind} className="svcs-flyers-in">
        <div className="svcs-flyers-head" data-reveal>
          <Kicker>To share</Kicker>
          <h2>Our <strong>flyers.</strong></h2>
          <p className="st-lead">
            Open a flyer to see it full size, or download it to post on your status. Each one links to the service it is about.
          </p>
        </div>
        <div className="svcs-deck">
          <Panel tone="red" className="svcs-deck-plane" aria-hidden="true" />
          <ul>
            {flyers.map((f, k) => {
              const place = (k - show.index + count) % count;
              const front = place === 0;
              return (
                <li key={f.key} data-place={place}>
                  <a
                    href={`/images/flyers/${f.key}.jpg`} tabIndex={front ? undefined : -1} aria-hidden={!front}
                    onClick={(e) => {
                      if (front) return;
                      e.preventDefault();
                      show.go(k);
                    }}
                  >
                    <img
                      src={`/images/flyers/${f.key}-640.webp`} srcSet={`/images/flyers/${f.key}-640.webp 640w, /images/flyers/${f.key}-1000.webp 1000w`}
                      sizes="(max-width: 899px) 74vw, 400px" alt={f.alt} width="640" height="800" loading="lazy" decoding="async" draggable="false"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="svcs-flyers-now">
          <ul>
            {flyers.map((f, k) => (
              <li key={f.key} className={k === show.index ? "is-on" : undefined} aria-hidden={k !== show.index}>
                <h3>{f.general ? "All our services" : flyerService(f).name}</h3>
                <div className="st-actions">
                  <a className="st-btn st-btn--ink" href={`/images/flyers/${f.key}.jpg`} download={`Perkins-Creatives-Tech-${f.key}.jpg`}>Download</a>
                  <TextLink href={f.general ? "#what-we-build" :"/services/" + f.service}>{f.general ? "See all services" : "Open the service"}</TextLink>
                </div>
              </li>
            ))}
          </ul>
          <SlideControls show={show} noun="Flyer" arrows seconds={6} />
        </div>
      </div>
    </Section>
  );
}

function Price({ service }) {
  if (!service.price) return <span className="svcs-price">{fromPrice(service)}</span>;
  return <span className="svcs-price">From <b>{fromPrice(service).replace("From ", "")}</b></span>;
}
Price.propTypes = { service: PropTypes.object.isRequired };

const stepTones = ["sand", "sky", "cream"];

export default function Services() {
  return (
    <div className="pg-services">
      <PageHero
        image="desk-dark"
        kicker="Services"
        title={<>Software built <strong>around your workflow.</strong></>}
        lead="Bring us the task that slows your team down. We work through who uses it, what tools it touches and what a successful first release should do."
        figure={<HeroBuilds />}
      >
        <a className="st-btn st-btn--wa" href={hello}>Chat on WhatsApp</a>
        <a className="st-btn st-btn--line" href="#prices">See prices</a>
      </PageHero>

      <ServiceStage />

      <Section tone="black" id="prices" className="svcs-prices">
        <div className="svcs-prices-art">
          <Photo name="prices-still" sizes="(max-width: 899px) 120vw, 75vw" wipe />
          <Panel tone="sky" className="svcs-prices-note" data-reveal>
            <p>Most services have a published starting price. The final scope and price are agreed in writing before work begins.</p>
            <a className="st-btn st-btn--ink" href="/work-with-me#pricing">See prices in GHS</a>
          </Panel>
        </div>
        <div className="svcs-prices-list">
          <div data-reveal>
            <Kicker>Prices</Kicker>
            <h2>What <strong>it costs.</strong></h2>
          </div>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <a href={"/services/" + s.slug}>
                  <span className="svcs-price-name"><strong>{s.name}</strong><small>{s.short}</small></span>
                  <Price service={s} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FlyerDeck />

      <Section tone="cocoa" flush className="svcs-how">
        <div className="svcs-how-head" data-reveal>
          <Kicker>How we work</Kicker>
          <h2>From discovery <strong>to handover.</strong></h2>
          <p className="st-lead">
            You review the scope, price and delivery stages before development begins. Then we test each workflow against your real daily tasks.
          </p>
        </div>
        <ol>
          {processSteps.map(([name, text], i) => (
            <Panel as="li" tone={stepTones[i]} key={name} style={{ "--i": i }} data-reveal>
              {i === 2 && <Photo name="handover" sizes="(max-width: 899px) 90vw, 60vw" />}
              <span className="svcs-how-n" aria-hidden="true">{two(i + 1)}</span>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </Panel>
          ))}
        </ol>
      </Section>

      <Section tone="white" className="svcs-faq">
        <div className="svcs-faq-list">
          <div data-reveal>
            <Kicker>Questions</Kicker>
            <h2>Answers <strong>before you ask.</strong></h2>
          </div>
          <Faq items={faqs} />
        </div>
        <div className="svcs-faq-art">
          <Panel tone="tan" className="svcs-faq-plane" aria-hidden="true" />
          <Photo name="contact-phone" ratio="4 / 5" sizes="(max-width: 899px) 140vw, 65vw" wipe />
          <Panel tone="red" className="svcs-faq-note" data-reveal>
            <p>Is your question not here?</p>
            <a className="st-btn st-btn--cream" href={hello}>Ask on WhatsApp</a>
          </Panel>
        </div>
      </Section>

      <CtaBand />
    </div>
  );
}
