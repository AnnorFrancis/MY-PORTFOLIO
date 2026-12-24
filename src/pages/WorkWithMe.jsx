import "../styles/pages/prices.css";
import { projects, shotsFor } from "../content";
import { CtaBand, Kicker, PageHero, Panel, Photo, Section, SectionHead, Split, TextLink } from "../ui";
import { DeviceSlideshow, processSteps, ProjectBrief } from "../shared";
import { SlideControls, useSlides } from "../slides";

// `tone` is the panel each plan stands on; the recommended one is the tall green panel.
const plans = [
  { id: "plan-starter", tone: "cream", name: "Starter website", from: "2,000", to: "3,500", desc: "A simple website that explains your business and brings in enquiries.", features: ["Up to 4 pages", "Responsive design", "Basic search setup", "1 month support"], time: "Usually ready in 1 to 2 weeks" },
  { id: "plan-business", tone: "green", name: "Business website", from: "5,000", to: "8,000", desc: "A bigger website you can update yourself, with forms and visitor stats.", features: ["Up to 10 pages", "Content management", "Forms & analytics", "3 months support"], time: "Usually ready in 3 to 4 weeks", recommended: true },
  { id: "plan-custom", tone: "sand", name: "Custom web application", from: "10,000", to: "15,000", desc: "A custom system for your orders, stock, bookings or payments.", features: ["Web app or e-commerce", "Reporting", "Agreed integrations", "6 months support"], time: "Usually ready in 6 to 10 weeks" },
];

// `pic` is a photograph of that service; lines without a matching one have none.
const addons = [
  { name: "Landing page", price: "GHS 1,500 to 4,000", note: "One focused page for a launch, offer or campaign.", pic: "svc-web" },
  { name: "Website care", price: "GHS 300 to 1,200 per month", note: "Updates, checks and small changes after launch." },
  { name: "AI chatbot & automation", price: "GHS 1,500 to 6,000", note: "The price depends on which tools it connects to.", pic: "svc-ai" },
  { name: "Social media management", price: "GHS 600 to 2,500 per month", note: "Planned, designed and published for you." },
  { name: "Brand & flyer design", price: "GHS 80 to 600", note: "Flyers, posts and simple brand pieces." },
  { name: "CV / SOP writing", price: "GHS 150 to 400", note: "Clear documents, written for each application." },
  { name: "IT support", price: "Scoped on request", note: "Setup and troubleshooting, quoted per job." },
  { name: "Mobile apps", price: "From GHS 5,000", note: "One app for iPhone and Android.", pic: "svc-mobile" },
  { name: "Payroll & staff systems", price: "From GHS 8,000", note: "Priced by the number of staff, sites and devices.", pic: "svc-payroll" },
  { name: "Systems for forex traders", price: "Priced per project", note: "Journals, alerts and apps for trading groups.", pic: "svc-forex" },
  { name: "Meta ads & UGC video ads", price: "Priced per campaign", note: "The ad budget you pay Meta is separate.", pic: "svc-ads" },
];
const pictured = addons.filter((a) => a.pic);

const glance = [
  ["Projects from", "GHS 2,000"],
  ["Typical build", "1 to 10 weeks"],
  ["Payments", "Card and Mobile Money"],
  ["Scope", "Agreed in writing before work begins"],
];

const parts = [
  ["white", "A public front", "Fast, clear websites and online stores that help people understand your business, book, buy, or get in touch."],
  ["sky", "The working back office", "Stock, tills, calendars, customer records, staff permissions, and reporting designed around the way your team works."],
  ["cocoa", "The connections", "Card and Mobile Money payments, notifications, existing calendars, and training for the people who will use it."],
];

/** The price list. The picture plays through the services and lights the matching line. */
function PriceList() {
  const [ref, show] = useSlides(pictured.length);
  const active = pictured[show.index];
  return (
    <div ref={ref} className="pr-list" {...show.bind}>
      <div className="pr-stage">
        <div className="pr-stage-view">
          {pictured.map((a, k) => (
            <div key={a.pic} className={k === show.index ? "pr-stage-pic is-on" : "pr-stage-pic"} aria-hidden={k !== show.index}>
              {(k === 0 || show.ready) && <Photo name={a.pic} sizes="(max-width: 899px) 100vw, 46vw" />}
            </div>
          ))}
        </div>
        <Panel tone="black" className="pr-stage-text">
          <p className="pr-stage-name" aria-hidden="true">{active.name}</p>
          <SlideControls show={show} noun="Service picture" arrows seconds={5} />
        </Panel>
      </div>
      <ul className="pr-lines">
        {addons.map((a) => {
          const k = pictured.indexOf(a);
          return (
            <li
              key={a.name}
              className={a === active ? "is-on" : undefined}
              onPointerEnter={(e) => k >= 0 && e.pointerType === "mouse" && show.go(k)}
            >
              <h3>{a.name}</h3>
              <p className="pr-line-price">{a.price}</p>
              <p className="pr-line-note">{a.note}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function WorkWithMe() {
  return (
    <div className="pg-prices">
      <PageHero
        image="prices-still"
        kicker="Prices"
        title={<>Clear prices. <strong>In Ghana cedis.</strong></>}
        lead="Use these ranges to plan your budget. The final scope, delivery dates, integrations, and recurring costs are agreed in writing before work begins."
        figure={
          <Panel tone="white" as="nav" className="pr-jump" aria-label="Go to a price">
            <p>What do you need?</p>
            <ul>
              {plans.map((p) => <li key={p.id}><a href={"#" + p.id}>{p.name}</a></li>)}
              <li><a href="#other-prices">Something else</a></li>
            </ul>
          </Panel>
        }
      >
        <a className="st-btn st-btn--cream" href="#start">Discuss your project</a>
        <a className="st-btn st-btn--line" href="#pricing">See the prices</a>
      </PageHero>

      <Section tone="white" id="pricing" className="pr-plans">
        <SectionHead kicker="Websites and web apps" title={<>Three plans <strong>to start from.</strong></>} />
        <div className="pr-stagger">
          {plans.map((p, k) => (
            <Panel
              key={p.id}
              as="article"
              id={p.id}
              tone={p.tone}
              className={p.recommended ? "pr-plan is-main" : "pr-plan"}
              style={{ "--i": k }}
              data-reveal
            >
              <h3>{p.name}{p.recommended && " (recommended)"}</h3>
              <p className="pr-price">
                <small>GHS</small> <span className="pr-from">{p.from}</span> <span className="pr-to"><i>to</i> {p.to}</span>
              </p>
              <p className="pr-desc">{p.desc}</p>
              <ul>
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <p className="pr-time">{p.time}</p>
              <a className={p.recommended ? "st-btn st-btn--cream" : "st-btn st-btn--ink"} href="#start">Discuss this scope</a>
            </Panel>
          ))}
        </div>
      </Section>

      <Section tone="sky" className="pr-glance">
        <h2>At a glance</h2>
        <dl>
          {glance.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="tan" id="other-prices" className="pr-other">
        <SectionHead kicker="Price list" title={<>Other services <strong>and prices</strong></>} />
        <PriceList />
        <Panel tone="white" className="pr-note" data-reveal>
          <p>
            <strong>Large systems are scoped individually.</strong> Hosting, payment-provider fees, paid tools, and
            ongoing care are quoted separately.
          </p>
        </Panel>
      </Section>

      <Split tone="cocoa" photo="hero-retail" side="right" className="pr-better">
        <div data-reveal>
          <Kicker>Where to start</Kicker>
          <h2>A better way to run <strong>your day-to-day.</strong></h2>
          <p className="st-lead">
            We build websites, stores, and the systems behind them. Start with the bottleneck: the booking that gets
            missed, the stock that doesn’t add up, or the tools that don’t talk to each other.
          </p>
        </div>
      </Split>

      <Section tone="cream" className="pr-parts">
        <div className="pr-parts-head" data-reveal>
          <Kicker>What you get</Kicker>
          <h2>Three parts. <strong>One connected system.</strong></h2>
          <p className="st-lead">
            Your customers need a good experience. Your team needs a reliable way to deliver it.
          </p>
        </div>
        <div className="pr-rise">
          {parts.map(([tone, t, p], k) => (
            <Panel key={t} tone={tone} style={{ "--i": k }} data-reveal>
              <h3>{t}</h3>
              <p>{p}</p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section tone="black" className="pr-builds">
        <SectionHead kicker="Two live builds" title={<>See it <strong>in practice</strong></>} />
        {projects.slice(0, 2).map((p) => (
          <article key={p.slug} className="pr-build">
            <DeviceSlideshow shots={shotsFor(p.slug)} alt={`Pages of ${p.name}`} url={p.url} sizes="(max-width: 899px) 92vw, 62vw" />
            <div className="pr-build-text" data-reveal>
              <h3><a href={`/work/${p.slug}`}>{p.name}</a></h3>
              <p>{p.summary}</p>
              <TextLink href={`/work/${p.slug}`}>Read the case study</TextLink>
            </div>
          </article>
        ))}
      </Section>

      <Section tone="white" className="pr-steps">
        <div className="pr-steps-head" data-reveal>
          <Kicker>How it runs</Kicker>
          <h2>Three steps, <strong>no surprises.</strong></h2>
        </div>
        <Photo className="pr-steps-pic" name="code-screen" sizes="(max-width: 899px) 100vw, 62vw" wipe />
        <Panel tone="cream" as="ol" className="pr-steps-panel">
          {processSteps.map(([t, p], i) => (
            <li key={t} style={{ "--i": i }} data-reveal>
              <span className="pr-step-n" aria-hidden="true">{"0" + (i + 1)}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </li>
          ))}
        </Panel>
      </Section>

      <div className="pr-brief">
        <ProjectBrief />
        <Photo className="pr-brief-pic" name="contact-phone" alt="" sizes="42vw" />
      </div>

      <CtaBand tone="red" />
    </div>
  );
}
