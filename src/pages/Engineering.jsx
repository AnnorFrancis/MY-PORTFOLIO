import { projects, credentials } from "../content";
import { PageHero } from "../ui";
import { I, Arrow, Link, Glass, BrowserFrame, Shot, ContactBand } from "../shared";

/* ------------------------------------------------------------ engineering */
const engineering = [
  {
    index: "Team project",
    title: "SAMTEC · Contract before implementation.",
    body: [
      "I own the API and database; Samuel owns the dashboard. An OpenAPI contract and generated-type drift checks let us develop the two halves against the same agreement.",
      "CI checks lint, contracts, types, tests, and builds. Actions are pinned to commit SHAs with read-only default permissions. A dependency policy checks publishing age and trust changes before accepting new packages.",
    ],
    tradeoff:
      "The trade-off: a contract needs maintaining. The benefit is catching a broken agreement before it reaches the other developer.",
    link: ["https://github.com/TEAM-DEVV/samtec-security-system", "Explore the public repository"],
  },
  {
    index: "In development",
    title: "Weave · A worker must know when it no longer owns the work.",
    body: [
      "My Flutter and Supabase app includes a push sender with lease-token batch claiming, renewal during processing, and a conditional finish. If another run takes over a row, the old worker cannot mark it complete.",
      "A fake-clock test runs two workers concurrently. Retryable provider errors and a bounded execution time are part of the design, rather than happy-path assumptions.",
    ],
    tradeoff:
      "The trade-off: retries can duplicate delivery. Lease ownership protects state; it does not create an exactly-once guarantee at an external provider.",
    link: ["/notes/lease-based-push", "Read the engineering note"],
  },
  {
    index: "Live learning product",
    title: "POLI 443 · A course that shows every step of the working.",
    body: [
      "I built an interactive statistics course with worked examples, guided attempts, saved notes, and practice scoring. Plain JavaScript modules keep the teaching experience independent of a UI framework.",
      "Personal-key access uses per-lesson AES-256-GCM keys derived with HMAC, signed tokens, timing-safe comparisons, and a Redis mutex around device slots. Rate limits account for campus Wi-Fi and carrier NAT, where many legitimate students share an IP.",
    ],
    tradeoff:
      "The trade-off: custom access control keeps dependencies low but increases review responsibility. Encryption alone does not prevent an authorized reader from copying content; device limits also need a humane recovery path.",
    link: ["https://poli443.perkos.app", "Explore the live course"],
  },
];

const wider = [
  {
    url: "https://letteropedia.online",
    base: "/images/projects/letteropedia",
    alt: "Letteropedia public website",
    note: "Delivered client work · Solo developer",
    name: "Letteropedia",
    text: "A quote-request website the owner updates without a developer, with backup contact options if a connected service goes down.",
    cta: "Visit the live website",
  },
  {
    url: "https://meridian-trading-desk.vercel.app",
    base: "/images/projects/meridian",
    alt: "MERIDIAN trading journal interface with demonstration data",
    note: "Independent product · Solo developer",
    name: "MERIDIAN",
    text: "A browser-local trading journal and analytics tool. Market prices and calendar entries are demo data; live feeds and account sync are not built.",
    cta: "Explore the product",
  },
];

export default function Engineering() {
  return (
    <>
      <PageHero
        image="hero-engineering"
        title="The interface is only half the work."
        lead="I build across the application: data models, APIs, payments, permissions, and the interfaces people use. My strongest work is on rules that must not break, like payments, stock and staff permissions."
        aside={
          <div className="glance-v2 glass" aria-label="Stack I work in">
            <h2 className="glance-title">Where I work</h2>
            <ul className="chips chips-light">
              {["Next.js", "React", "TypeScript", "Node.js", "Supabase", "Postgres", "Flutter", "Paystack", "Redis", "Vitest"].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="glance-note">Data models · APIs · payments · permissions · interfaces</p>
          </div>
        }
      >
        <a className="button button-primary" href="/contact">
          Discuss a technical project
        </a>
      </PageHero>
      <section className="engineering-list aura wrap">
        <h2 className="plain-heading">Selected engineering decisions</h2>
        <div className="eng-grid">
          {engineering.map((e, k) => (
            <Glass as="article" key={e.title} className="eng" max={3} style={{ "--i": k }} data-reveal>
              <div className="eng-head">
                <span className="engineering-index">{e.index}</span>
                <h2>{e.title}</h2>
              </div>
              <div className="eng-body">
                {e.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="engineering-tradeoff">{e.tradeoff}</p>
                <Link className="text-link" href={e.link[0]}>
                  {e.link[1]}
                </Link>
              </div>
            </Glass>
          ))}
        </div>
      </section>
      <section className="proof-links wrap">
        <h2 className="plain-heading">Production systems, with the decisions behind them</h2>
        {projects.map((p, k) => (
          <Glass as="a" key={p.slug} href={`/work/${p.slug}`} className="proof-row" max={2} style={{ "--i": k }} data-reveal>
            <img src={`/images/projects/${p.slug}-640.webp`} width="640" height="400" loading="lazy" decoding="async" alt="" />
            <span className="proof-name">{p.name}</span>
            <span className="proof-description">{p.stack}</span>
            <Arrow />
          </Glass>
        ))}
      </section>
      <section className="other-work wrap">
        <div className="section-heading" data-reveal>
          <div>
            <h2>
              Different problems. The same care.
            </h2>
          </div>
          <Link className="button button-glass" href="/work">
            View more projects
          </Link>
        </div>
        <div className="secondary-projects">
          {wider.map((w, k) => (
            <Glass as="article" key={w.name} className="secondary" style={{ "--i": k }} data-reveal>
              <a href={w.url} tabIndex={-1} aria-hidden="true">
                <BrowserFrame url={w.url}>
                  <Shot base={w.base} alt="" sizes="(max-width: 860px) 92vw, 45vw" />
                </BrowserFrame>
              </a>
              <h3>{w.name}</h3>
              <p className="card-note">{w.note}</p>
              <p>{w.text}</p>
              <Link className="text-link" href={w.url}>
                {w.cta}
              </Link>
            </Glass>
          ))}
        </div>
      </section>
      <section className="credentials wrap">
        <div className="section-heading" data-reveal>
          <div>
            <h2>
              A foundation in systems & support.
            </h2>
          </div>
        </div>
        <div className="cred-grid">
          {credentials.map(([name, url], k) => (
            <Glass as="a" key={url} href={url} className="cred" max={3} style={{ "--i": k }} data-reveal>
              <span className="check" aria-hidden="true">{I.check}</span>
              <span>{name}</span>
              <Arrow />
            </Glass>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
