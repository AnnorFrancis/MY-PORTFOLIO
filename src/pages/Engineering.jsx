import "../styles/pages/engineering.css";
import { projects, credentials, shotsFor } from "../content";
import { CtaBand, Kicker, PageHero, Panel, Section, SectionHead, TextLink } from "../ui";
import { DeviceSlideshow, shotBase } from "../shared";

/* ------------------------------------------------------------ engineering */
// `title` is the product, then the decision. `tone` colours its trade-off panel.
const engineering = [
  {
    index: "Team project",
    id: "samtec",
    tone: "sky",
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
    id: "weave",
    tone: "red",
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
    id: "poli-443",
    tone: "cocoa",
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
    slug: "letteropedia",
    alt: "Letteropedia public website",
    note: "Delivered client work · Solo developer",
    name: "Letteropedia",
    text: "A quote-request website the owner updates without a developer, with backup contact options if a connected service goes down.",
    cta: "Visit the live website",
  },
  {
    url: "https://meridian-trading-desk.vercel.app",
    slug: "meridian",
    alt: "MERIDIAN trading journal interface with demonstration data",
    note: "Independent product · Solo developer",
    name: "MERIDIAN",
    text: "A browser-local trading journal and analytics tool. Market prices and calendar entries are demo data; live feeds and account sync are not built.",
    cta: "Explore the product",
  },
];

const stack = ["Next.js", "React", "TypeScript", "Node.js", "Supabase", "Postgres", "Flutter", "Paystack", "Redis", "Vitest"];

export default function Engineering() {
  const [mainCredential, ...courses] = credentials;
  return (
    <div className="pg-engineering">
      <PageHero
        size="short"
        kicker="Engineering"
        image="engineering-rack"
        title={<>The interface is <strong>only half the work.</strong></>}
        lead="I build across the application: data models, APIs, payments, permissions, and the interfaces people use. My strongest work is on rules that must not break, like payments, stock and staff permissions."
        figure={
          <Panel tone="tan" className="en-stack" role="group" aria-label="Stack I work in">
            <h2>Where I work</h2>
            <ul>
              {stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p>Data models · APIs · payments · permissions · interfaces</p>
          </Panel>
        }
      >
        <a className="st-btn st-btn--cream" href="/contact">Discuss a technical project</a>
      </PageHero>

      <Section tone="cream" className="en-decisions">
        <div className="en-decisions-head">
          <SectionHead kicker="How I decide" title={<>Selected engineering <strong>decisions</strong></>} />
          <nav aria-label="Decisions on this page">
            {engineering.map((e) => (
              <TextLink key={e.id} href={"#" + e.id}>{e.title.split(" · ")[0]}</TextLink>
            ))}
          </nav>
        </div>
        {engineering.map((e) => {
          const [name, decision] = e.title.split(" · ");
          return (
            <article key={e.id} id={e.id} className="en-entry">
              <header>
                <p className="en-index">{e.index}</p>
                <h3><span>{name}</span><span className="sr-only"> · </span>{decision}</h3>
              </header>
              <div className="en-body">
                {e.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <TextLink href={e.link[0]}>{e.link[1]}</TextLink>
              </div>
              <Panel tone={e.tone} as="aside" className="en-trade" data-reveal>
                <p>{e.tradeoff}</p>
              </Panel>
            </article>
          );
        })}
      </Section>

      <Section tone="black" className="en-proof">
        <SectionHead kicker="Case studies" title={<>Production systems, <strong>with the decisions behind them</strong></>} />
        <div className="en-cascade">
          {projects.map((p, k) => (
            <a key={p.slug} href={`/work/${p.slug}`} style={{ "--k": k }}>
              <span className="en-cascade-bar">
                <strong>{p.name}</strong>
                <span>{p.stack}</span>
              </span>
              <img
                src={`${shotBase(p.slug)}-1200.webp`}
                srcSet={`${shotBase(p.slug)}-640.webp 640w, ${shotBase(p.slug)}-1200.webp 1200w`}
                sizes="(max-width: 899px) 92vw, 54vw"
                width="1200"
                height="750"
                loading="lazy"
                decoding="async"
                alt=""
              />
            </a>
          ))}
        </div>
      </Section>

      <Section tone="tan" className="en-wider">
        <SectionHead
          title={<>Different problems. <strong>The same care.</strong></>}
          action={<a className="st-btn st-btn--ink" href="/work">View more projects</a>}
        />
        {wider.map((w, k) => (
          <article key={w.name} className="en-case">
            <DeviceSlideshow shots={shotsFor(w.slug)} alt={w.alt} url={w.url} sizes="(max-width: 899px) 92vw, 60vw" />
            <Panel tone={k ? "green" : "white"} data-reveal>
              <p className="en-index">{w.note}</p>
              <h3>{w.name}</h3>
              <p>{w.text}</p>
              <TextLink href={w.url}>{w.cta}</TextLink>
            </Panel>
          </article>
        ))}
      </Section>

      <Section tone="sky" className="en-creds">
        <div data-reveal>
          <h2>A foundation in <strong>systems & support.</strong></h2>
        </div>
        <Panel tone="cocoa" className="en-cred-main">
          <Kicker>Certificates</Kicker>
          <a href={mainCredential[1]}>{mainCredential[0]}</a>
        </Panel>
        <ul>
          {courses.map(([name, url]) => (
            <li key={url}><a href={url}>{name}</a></li>
          ))}
        </ul>
      </Section>

      <CtaBand image="desk-dark" tone="red" />
    </div>
  );
}
