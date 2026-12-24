import "../styles/pages/ad.css";
import { services } from "../services";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { projects, shotsFor, testimonials } from "../content";
import { flyerFor } from "../flyers";
import {
  CtaBand,
  Faq,
  Kicker,
  PageHero,
  Panel,
  Photo,
  ProjectCard,
  Section,
  Testimonials,
  callDisplay,
  callLink,
  fromPrice,
  servicePic,
} from "../ui";
import { DeviceSlideshow, faqs, processSteps, shotBase, whatsapp } from "../shared";
import { SlideControls, useSlides } from "../slides";

/* ------------------------------------------------------- ad landing pages */
// One page per ad: a headline that matches the ad, a direct WhatsApp route,
// proof, then the starting price. No menu to wander off into. Hidden from search.
// `strong` is the end of `title` that is set in bold.
export const adPages = [
  {
    slug: "",
    service: null,
    title: "A website or system that brings you customers.",
    strong: "brings you customers.",
    lead: "Websites, online stores, POS systems, mobile apps, payroll systems, AI chatbots and Meta ads for businesses in Ghana. Tell us what you need on WhatsApp and get a clear price.",
    bullets: ["Published prices in Ghana cedis", "Paystack and Mobile Money payments", "Scope and price agreed before work starts"],
    price: "From GHS 2,000",
    image: "hero-retail",
    project: "trendy-norms",
  },
  {
    slug: "websites",
    service: "websites-and-ecommerce",
    title: "Get a website that brings in enquiries.",
    strong: "brings in enquiries.",
    lead: "A professional website or online store for your business, built for phones first, with WhatsApp, Paystack and Mobile Money built in.",
    bullets: ["Starter websites usually ready in 1 to 2 weeks", "Customers can book, buy or message you", "Update text and photos yourself"],
    price: "From GHS 2,000",
    image: "svc-web",
    project: "besia",
  },
  {
    slug: "business-systems",
    service: "business-management-systems",
    title: "One system for your whole business.",
    strong: "your whole business.",
    lead: "POS, stock, sales, bookings and customers, all in one place. Every sale updates your stock, your cash and the report you see at close of day.",
    bullets: ["Point of sale and stock in one place", "Staff roles and approvals", "Daily figures for the owner"],
    price: "From GHS 10,000",
    image: "svc-pos",
    project: "trendy-norms",
  },
  {
    slug: "custom-software",
    service: "custom-software-development",
    title: "Software built around how your team works.",
    strong: "how your team works.",
    lead: "Replace spreadsheets and copy and paste with one application your team actually enjoys using.",
    bullets: ["A first release agreed in writing", "Your data, roles and approvals", "Tested on your real daily tasks"],
    price: "From GHS 10,000",
    image: "svc-custom",
    project: "perkos",
  },
  {
    slug: "ai-automation",
    service: "ai-workflow-automation",
    title: "AI chatbots that answer your customers.",
    strong: "answer your customers.",
    lead: "Replies on WhatsApp, Telegram and your website, day and night. It takes bookings and orders, answers questions from your own prices and passes anything important to a person.",
    bullets: ["Answers on WhatsApp, Telegram and your website", "Takes bookings and orders", "A person handles anything important"],
    price: "From GHS 1,500",
    image: "svc-ai",
    project: null,
  },
  {
    slug: "branding",
    service: "branding-social-media-and-video",
    title: "Ads, videos and posts that bring you customers.",
    strong: "bring you customers.",
    lead: "Meta ads, UGC video ads, flyers and social media, each one pointing customers to your WhatsApp, your shop or your website.",
    bullets: ["Meta ads on Facebook and Instagram", "UGC video ads cut for phones", "Flyers, posts and a monthly plan"],
    price: "From GHS 80",
    image: "svc-ads",
    project: null,
  },
  {
    slug: "mobile-apps",
    service: "mobile-apps",
    title: "Mobile apps for your business.",
    strong: "for your business.",
    lead: "Your own app on iPhone and Android, for your customers or your team, with bookings, payments and push notifications.",
    bullets: ["One app for iPhone and Android", "Bookings, payments and push notifications", "Built with Flutter, handed over to you"],
    price: "From GHS 5,000",
    image: "svc-mobile",
    project: null,
  },
  {
    slug: "payroll",
    service: "payroll-and-staff-systems",
    title: "Payroll, staff and security systems.",
    strong: "security systems.",
    lead: "Built around how your company works, from clock-in to payslip. Pay follows verified attendance, and anything that does not add up is flagged for a person to check.",
    bullets: ["Clock-in and attendance by site", "Pay runs with PAYE and SSNIT", "Ghost names and paid absences flagged"],
    price: "From GHS 8,000",
    image: "svc-payroll",
    project: null,
  },
  {
    slug: "forex",
    service: "systems-for-forex-traders",
    title: "Systems and apps for forex traders.",
    strong: "forex traders.",
    lead: "Your setup online day and night, monitored and built around how you trade. We build software; we do not manage money or give trading advice.",
    bullets: ["A trading computer kept online", "Alerts on your phone", "Journals, playbooks and trading group apps"],
    price: "Price agreed in writing after one short call",
    image: "svc-forex",
    project: null,
  },
];

const budgets = ["Let’s discuss", "Under GHS 2,000", "GHS 2,000 to 5,000", "GHS 5,000 to 10,000", "Above GHS 10,000"];

// Turns three quick choices into a ready-to-send WhatsApp message.
function QuickBrief({ preset, slug }) {
  const [need, setNeed] = useState(preset || services[0].name);
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const fromAd = new window.URLSearchParams(window.location.search).has("utm_source");
    const lines = [
      "Hello Perkins_Creatives Tech" + (name ? ", my name is " + name : "") + ".",
      "I’m interested in: " + need + ".",
      "Budget: " + data.get("budget") + ".",
      "I found you through " + (fromAd ? "your ad" : "your website") + " (" + ("/start" + (slug ? "/" + slug : "")) + ").",
    ];
    window.location.href = whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  }
  return (
    <form className="ad-quick st-panel st-on--white brief-form" onSubmit={submit}>
      <p className="ad-quick-title">Get a price in one message</p>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="chip-options">
          {services.map((s) => (
            <label key={s.slug} className={need === s.name ? "on" : undefined}>
              <input type="radio" name="service" value={s.name} checked={need === s.name} onChange={() => setNeed(s.name)} />
              {s.name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="ad-quick-pair">
        <label>
          <span>Your name <small>(optional)</small></span>
          <input name="name" type="text" autoComplete="name" maxLength={60} placeholder="e.g. Ama" />
        </label>
        <label>
          <span>Budget</span>
          <select name="budget" defaultValue={budgets[0]}>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
      </div>
      <button className="st-btn st-btn--wa" type="submit">
        Send on WhatsApp
      </button>
      <p className="st-note">Opens WhatsApp with your message ready. Nothing is stored on this website.</p>
    </form>
  );
}

QuickBrief.propTypes = { preset: PropTypes.string, slug: PropTypes.string };

// Real, live builds shown as proof under the ad page hero.
const liveWork = [
  ["trendy-norms", "Trendy Norms Hub", "Online store and shop back office"],
  ["besia", "Bēsia Beauty Studio", "Booking website and studio manager"],
  ["letteropedia", "Letteropedia", "Quote request website"],
  ["perkos", "PerkOS", "Sales and stock system"],
];

// Four live builds side by side. One is open and the other three are narrow
// slices of the same strip; it moves along by itself. On phones it is a row to swipe.
function LiveBuilds() {
  const [ref, show] = useSlides(liveWork.length);
  return (
    <div ref={ref} className="ad-builds" onPointerEnter={show.bind.onPointerEnter} onPointerLeave={show.bind.onPointerLeave} onFocus={show.bind.onFocus} onBlur={show.bind.onBlur}>
      <ul>
        {liveWork.map(([slug, name, what], k) => (
          <li key={slug} className={k === show.index ? "is-on" : undefined}>
            <img
              src={`/images/projects/${slug}-1200.webp`}
              srcSet={`/images/projects/${slug}-640.webp 640w, /images/projects/${slug}-1200.webp 1200w`}
              sizes="(max-width: 899px) 82vw, 62vw"
              alt={`${name} home page`}
              width="1200"
              height="750"
              loading="lazy"
              decoding="async"
            />
            <p>
              <strong>{name}</strong>
              <span>{what}</span>
            </p>
            <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => show.go(k)} />
          </li>
        ))}
      </ul>
      <SlideControls show={show} noun="Live build" arrows seconds={5} />
    </div>
  );
}

// The general page has no single service, so its picture follows the eight
// services in turn and each name opens the page made for it.
function PickService({ children }) {
  const [ref, show] = useSlides(services.length);
  return (
    <div ref={ref} className="ad-get-in" {...show.bind}>
      <div className="ad-get-pic ad-get-pic--many">
        {services.map((s, k) => (
          <div key={s.slug} className={k === show.index ? "is-on" : undefined} aria-hidden={k !== show.index}>
            {(k === 0 || show.ready) && <Photo name={servicePic(s.slug)} sizes="(max-width: 899px) 100vw, 66vw" />}
          </div>
        ))}
      </div>
      <Panel tone="green" className="ad-get-panel">
        {children}
        <ul className="ad-pick">
          {services.map((s, k) => {
            const match = adPages.find((p) => p.service === s.slug);
            return (
              <li key={s.slug} className={k === show.index ? "is-on" : undefined}>
                <a href={"/start/" + match.slug} onPointerEnter={(e) => e.pointerType === "mouse" && show.go(k)}>
                  <strong>{s.name}</strong>
                  <span>{s.short}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <SlideControls show={show} noun="Service" seconds={5} />
      </Panel>
    </div>
  );
}
PickService.propTypes = { children: PropTypes.node };

// WhatsApp and Call along the bottom of a phone. It waits until the opening
// section, which has the same two buttons and the form, has scrolled away.
function StickyContact({ chat }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".pg-ad .st-hero");
    if (!hero || !("IntersectionObserver" in window)) return undefined;
    const io = new window.IntersectionObserver(([entry]) => setShown(!entry.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <div className={shown ? "ad-sticky is-shown" : "ad-sticky"} role="group" aria-label="Contact us">
      <a className="st-btn st-btn--wa" href={chat}>WhatsApp</a>
      <a className="st-btn st-btn--cream" href={callLink}>Call</a>
    </div>
  );
}
StickyContact.propTypes = { chat: PropTypes.string.isRequired };

const stepTones = ["cocoa", "tan", "red"];

export default function AdLanding({ page }) {
  const service = services.find((s) => s.slug === page.service);
  const project = page.project ? projects.find((p) => p.slug === page.project) : null;
  const flyer = service && !project ? flyerFor(service.slug) : null;
  const topic = service ? service.name : "a project";
  const chat = whatsapp + "?text=" + encodeURIComponent("Hello Perkins_Creatives Tech, I saw your ad and I’d like to discuss " + topic + ".");
  const figure = page.price.startsWith("From");
  const getHead = (
    <>
      <Kicker>What you get</Kicker>
      <h2>{service ? service.title : "Software and websites that work for your business."}</h2>
    </>
  );
  return (
    <div className="pg-ad">
      <PageHero
        image={page.image}
        kicker={service ? service.name : "Software studio in Accra, Ghana"}
        title={<>{page.title.slice(0, -page.strong.length)}<strong>{page.strong}</strong></>}
        lead={page.lead}
        figure={<QuickBrief preset={service ? service.name : undefined} slug={page.slug} />}
      >
        <ul className="ad-bullets">
          {page.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <a className="st-btn st-btn--wa" href={chat}>Chat on WhatsApp now</a>
        <a className="st-btn st-btn--line" href={callLink}>Call {callDisplay}</a>
      </PageHero>

      <Section tone="sand" className="ad-proof" label="Live builds">
        <div className="ad-proof-head" data-reveal>
          <Kicker>Live today</Kicker>
          <h2>
            Live systems we have built: <strong>Trendy Norms Hub</strong>, <strong>Bēsia Beauty Studio</strong>,{" "}
            <strong>Letteropedia</strong> and <strong>PerkOS</strong>.
          </h2>
        </div>
        <LiveBuilds />
      </Section>

      <Section tone="cream" className="ad-get">
        {service ? (
          <div className="ad-get-in">
            <div className="ad-get-pic"><Photo name={page.image} sizes="(max-width: 899px) 100vw, 66vw" wipe /></div>
            <Panel tone="green" className="ad-get-panel">
              {getHead}
              <ol className={service.deliverables.length > 3 ? "ad-list is-many" : "ad-list"}>
                {service.deliverables.map((d, k) => (
                  <li key={d}><span aria-hidden="true">{"0" + (k + 1)}</span>{d}</li>
                ))}
              </ol>
            </Panel>
          </div>
        ) : (
          <PickService>{getHead}</PickService>
        )}
      </Section>

      <Section tone="tan" className="ad-cost">
        <Panel tone="black" className="ad-price">
          <h2>What it costs</h2>
          {figure ? (
            <p className="ad-price-figure"><span>From </span>{page.price.slice(5).replace(" ", "\u00a0")}</p>
          ) : (
            <p className="ad-price-figure is-words">{page.price}</p>
          )}
          {figure && <p className="ad-price-agreed">price agreed before any work starts</p>}
          {service ? (
            <p className="ad-price-more">{service.budget}</p>
          ) : (
            <ul className="ad-price-list">
              {services.map((s) => (
                <li key={s.slug}><span>{s.name}</span><span>{fromPrice(s)}</span></li>
              ))}
            </ul>
          )}
          <a className="st-btn st-btn--cream" href={chat}>Ask for your price</a>
        </Panel>
        {project && (
          <div className="ad-example">
            <Kicker>One we built</Kicker>
            <ProjectCard
              caseStudy
              project={{ ...project, image: shotBase(project.slug) }}
              media={<DeviceSlideshow shots={shotsFor(project.slug)} alt={`Pages of ${project.name}`} url={project.url} sizes="(max-width: 899px) 92vw, 52vw" />}
            />
          </div>
        )}
        {flyer && (
          <div className="ad-first">
            <div className="ad-first-text" data-reveal>
              <Kicker>What to send us first</Kicker>
              <p>{service.prepare}</p>
            </div>
            <img
              className="ad-flyer"
              src={`/images/flyers/${flyer.key}-1000.webp`}
              srcSet={`/images/flyers/${flyer.key}-640.webp 640w, /images/flyers/${flyer.key}-1000.webp 1000w`}
              sizes="(max-width: 899px) 80vw, 420px"
              alt={flyer.alt}
              width="1000"
              height="1250"
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
      </Section>

      <Testimonials items={testimonials} tone="sky" panel="white" limit={3} />

      <Section tone="black" className="ad-steps">
        <div className="ad-steps-head" data-reveal>
          <Kicker>How it works</Kicker>
          <h2>Three steps, <strong>no surprises.</strong></h2>
        </div>
        <ol>
          {processSteps.map(([t, p], k) => (
            <Panel as="li" tone={stepTones[k]} key={t} style={{ "--i": k }} data-reveal>
              <span className="ad-step-n" aria-hidden="true">{"0" + (k + 1)}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </Panel>
          ))}
        </ol>
      </Section>

      <Section tone="white" className="ad-faq">
        <div className="ad-faq-side">
          <div data-reveal>
            <Kicker>Questions</Kicker>
            <h2>Before you <strong>message us.</strong></h2>
          </div>
          <Photo name="contact-phone" ratio="5 / 4" sizes="(max-width: 899px) 100vw, 50vw" wipe />
        </div>
        <Faq items={faqs.slice(0, 4)} />
      </Section>

      <CtaBand title={<>Ready when you are. <strong>Send one message.</strong></>} topic={topic} tone="red" />
      <StickyContact chat={chat} />
    </div>
  );
}

AdLanding.propTypes = { page: PropTypes.object.isRequired };
