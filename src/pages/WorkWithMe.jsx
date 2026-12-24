import { projects } from "../content";
import { PageHero } from "../ui";
import { I, Arrow, Glass, ProjectBrief } from "../shared";

const plans = [
  ["Starter website", "2,000 to 3,500", "A simple website that explains your business and brings in enquiries.", ["Up to 4 pages", "Responsive design", "Basic search setup", "1 month support"], "Usually ready in 1 to 2 weeks"],
  ["Business website", "5,000 to 8,000", "A bigger website you can update yourself, with forms and visitor stats.", ["Up to 10 pages", "Content management", "Forms & analytics", "3 months support"], "Usually ready in 3 to 4 weeks"],
  ["Custom web application", "10,000 to 15,000", "A custom system for your orders, stock, bookings or payments.", ["Web app or e-commerce", "Reporting", "Agreed integrations", "6 months support"], "Usually ready in 6 to 10 weeks"],
];

const addons = [
  ["Landing page", "GHS 1,500 to 4,000", "One focused page for a launch, offer or campaign."],
  ["Website care", "GHS 300 to 1,200 per month", "Updates, checks and small changes after launch."],
  ["AI chatbot & automation", "GHS 1,500 to 6,000", "The price depends on which tools it connects to."],
  ["Social media management", "GHS 600 to 2,500 per month", "Planned, designed and published for you."],
  ["Brand & flyer design", "GHS 80 to 600", "Flyers, posts and simple brand pieces."],
  ["CV / SOP writing", "GHS 150 to 400", "Clear documents, written for each application."],
  ["IT support", "Scoped on request", "Setup and troubleshooting, quoted per job."],
  ["Mobile apps", "From GHS 5,000", "One app for iPhone and Android."],
  ["Payroll & staff systems", "From GHS 8,000", "Priced by the number of staff, sites and devices."],
  ["Systems for forex traders", "Priced per project", "Journals, alerts and apps for trading groups."],
  ["Meta ads & UGC video ads", "Priced per campaign", "The ad budget you pay Meta is separate."],
];

export default function WorkWithMe() {
  return (
    <>
      <PageHero
        image="hero-pricing"
        title="A better way to run your day-to-day."
        lead="We build websites, stores, and the systems behind them. Start with the bottleneck: the booking that gets missed, the stock that doesn’t add up, or the tools that don’t talk to each other."
        aside={
          <div className="glance-v2 glass" aria-label="At a glance">
            <h2 className="glance-title">At a glance</h2>
            <ul>
                  {[
                    ["Projects from", "GHS 2,000"],
                    ["Typical build", "1 to 10 weeks"],
                    ["Payments", "Card and Mobile Money"],
                    ["Scope", "Agreed in writing before work begins"],
                  ].map(([k, v]) => (
                    <li key={k}>
                      <span className="check" aria-hidden="true">{I.check}</span>
                      <span>
                        <small>{k}</small>
                        {v}
                      </span>
                    </li>
                  ))}
                </ul>
          </div>
        }
      >
        <a className="button button-primary" href="#start">
          Discuss your project
        </a>
        <a className="button button-outline-light" href="#pricing">
          See the prices
        </a>
      </PageHero>
      <section className="offer-section aura wrap">
        <div className="section-heading" data-reveal>
          <h2>
            Three parts. One connected system.
          </h2>
          <p>
            Your customers need a good experience. Your team needs a reliable
            way to deliver it.
          </p>
        </div>
        <div className="offer-grid">
          {[
            ["A public front", "Fast, clear websites and online stores that help people understand your business, book, buy, or get in touch."],
            ["The working back office", "Stock, tills, calendars, customer records, staff permissions, and reporting designed around the way your team works."],
            ["The connections", "Card and Mobile Money payments, notifications, existing calendars, and training for the people who will use it."],
          ].map(([t, p], k) => (
            <Glass key={t} className="offer" style={{ "--i": k }} data-reveal>
              <h3>{t}</h3>
              <p>{p}</p>
            </Glass>
          ))}
        </div>
      </section>
      <section className="proof-links wrap">
        <h2 className="plain-heading">See it in practice</h2>
        {projects.slice(0, 2).map((p, k) => (
          <Glass as="a" key={p.slug} href={`/work/${p.slug}`} className="proof-row" max={2} style={{ "--i": k }} data-reveal>
            <img src={`/images/projects/${p.slug}-640.webp`} width="640" height="400" loading="lazy" decoding="async" alt="" />
            <span className="proof-name">{p.name}</span>
            <span className="proof-description">{p.summary}</span>
            <Arrow />
          </Glass>
        ))}
      </section>
      <section id="pricing" className="pricing-section aura">
        <div className="wrap">
          <div className="section-heading" data-reveal>
            <div>
              <h2>
                Clear prices. In Ghana cedis.
              </h2>
            </div>
            <p>
              Use these ranges to plan your budget. The final scope,
              delivery dates, integrations, and recurring costs are agreed in
              writing before work begins.
            </p>
          </div>
          <div className="price-grid">
            {plans.map(([name, price, desc, features, time], k) => (
              <Glass
                as="article"
                key={name}
                className={k === 1 ? "price-card popular" : "price-card"}
                style={{ "--i": k }}
                data-reveal
              >
                <h3>
                  {name}
                  {k === 1 && " (recommended)"}
                </h3>
                <p className="price">
                  <small>GHS</small>
                  {price}
                </p>
                <p className="price-desc">{desc}</p>
                <ul className="price-features">
                  {features.map((f) => (
                    <li key={f}>
                      <span className="check" aria-hidden="true">{I.check}</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="price-time">{time}</p>
                <a className={k === 1 ? "button button-light" : "button button-primary"} href="#start">
                  Discuss this scope
                </a>
              </Glass>
            ))}
          </div>
          <h3 className="addons-title" data-reveal>Other services and prices</h3>
          <div className="addon-grid">
            {addons.map(([name, price, note], k) => (
              <Glass key={name} className="addon" style={{ "--i": k }} data-reveal>
                <h4>{name}</h4>
                <p className="addon-price">{price}</p>
                <p>{note}</p>
              </Glass>
            ))}
          </div>
          <div className="systems-note glass" data-reveal>
            <p>
              <strong>Large systems are scoped individually.</strong> Hosting,
              payment-provider fees, paid tools, and ongoing care are quoted
              separately.
            </p>
          </div>
        </div>
      </section>
      <section className="process wrap">
        <div className="section-heading" data-reveal>
          <div>
            <h2>
              Three steps, no surprises.
            </h2>
          </div>
        </div>
        <div className="process-grid" data-reveal>
          {[
            ["Understand", "We map the problem, the people using the system, and the tools you already rely on."],
            ["Build and test", "We agree the scope in writing. You then test the working system on your real daily tasks before launch."],
            ["Launch and hand over", "We set up payments, staff access and backups, then train your team. Ongoing care is agreed separately."],
          ].map(([t, p], i) => (
            <Glass key={t} className="step" style={{ "--i": i }}>
              <h3>{t}</h3>
              <p>{p}</p>
            </Glass>
          ))}
        </div>
      </section>
      <ProjectBrief />
    </>
  );
}
