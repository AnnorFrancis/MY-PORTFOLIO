import { services } from "../services";
import { useState } from "react";
import PropTypes from "prop-types";
import { projects, testimonials } from "../content";
import {
  PageHero,
  Band,
  Heading,
  ProjectCard,
  CtaBand,
  Faq,
  Testimonials,
  callDisplay,
  callLink,
} from "../ui";
import { whatsapp, shotBase, processSteps, faqs, Steps } from "../shared";

/* ------------------------------------------------------- ad landing pages */
// One page per ad: a headline that matches the ad, the starting price, proof
// and a direct WhatsApp route. No menu to wander off into. Hidden from search.
export const adPages = [
  {
    slug: "",
    service: null,
    title: "A website or system that brings you customers.",
    lead: "Websites, online stores, POS systems, mobile apps, payroll systems, AI chatbots and Meta ads for businesses in Ghana. Tell us what you need on WhatsApp and get a clear price.",
    bullets: ["Published prices in Ghana cedis", "Paystack and Mobile Money payments", "Scope and price agreed before work starts"],
    price: "From GHS 2,000",
    image: "hero-home",
    project: "trendy-norms",
  },
  {
    slug: "websites",
    service: "websites-and-ecommerce",
    title: "Get a website that brings in enquiries.",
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
    lead: "POS, stock, sales, bookings and customers, all in one place. Every sale updates your stock, your cash and the report you see at close of day.",
    bullets: ["Point of sale and stock in one place", "Staff roles and approvals", "Daily figures for the owner"],
    price: "From GHS 10,000",
    image: "svc-business",
    project: "trendy-norms",
  },
  {
    slug: "custom-software",
    service: "custom-software-development",
    title: "Software built around how your team works.",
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
    lead: "Meta ads, UGC video ads, flyers and social media, each one pointing customers to your WhatsApp, your shop or your website.",
    bullets: ["Meta ads on Facebook and Instagram", "UGC video ads cut for phones", "Flyers, posts and a monthly plan"],
    price: "From GHS 80",
    image: "svc-brand",
    project: null,
  },
  {
    slug: "mobile-apps",
    service: "mobile-apps",
    title: "Mobile apps for your business.",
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
    <form className="lp-quick glass brief-form" onSubmit={submit}>
      <p className="lp-quick-title">Get a price in one message</p>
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
      <label className="lp-field">
        Your name <span>(optional)</span>
        <input name="name" type="text" autoComplete="name" maxLength={60} placeholder="e.g. Ama" />
      </label>
      <label className="lp-field">
        Budget
        <select name="budget" defaultValue={budgets[0]}>
          {budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <button className="button button-primary lp-send" type="submit">
        Send on WhatsApp
      </button>
      <p className="lp-note">Opens WhatsApp with your message ready. Nothing is stored on this website.</p>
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

export default function AdLanding({ page }) {
  const service = services.find((s) => s.slug === page.service);
  const project = page.project ? projects.find((p) => p.slug === page.project) : null;
  const topic = service ? service.name : "a project";
  const chat = whatsapp + "?text=" + encodeURIComponent("Hello Perkins_Creatives Tech, I saw your ad and I’d like to discuss " + topic + ".");
  return (
    <>
      <PageHero
        image={page.image}
        title={page.title}
        lead={page.lead}
        aside={<QuickBrief preset={service ? service.name : undefined} slug={page.slug} />}
      >
        <ul className="lp-bullets">
          {page.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="lp-actions">
          <a className="button button-primary button-large" href={chat}>
            Chat on WhatsApp now
          </a>
          <a className="button button-outline-light button-large" href={callLink}>
            Call {callDisplay}
          </a>
        </div>
        <p className="lp-price">
          {page.price}
          {page.price.startsWith("From") && " · price agreed before any work starts"}
        </p>
      </PageHero>
      <Band tone="light" className="trust-band" label="Clients">
        <div className="trust-v2" data-reveal>
          <h2>
            Live systems we have built: <strong>Trendy Norms Hub</strong>, <strong>Bēsia Beauty Studio</strong>,{" "}
            <strong>Letteropedia</strong> and <strong>PerkOS</strong>.
          </h2>
        </div>
        <ul className="proof-strip" data-reveal>
          {liveWork.map(([slug, name, what]) => (
            <li key={slug}>
              <img src={`/images/projects/${slug}-640.webp`} alt={`${name} home page`} width="640" height="400" loading="lazy" decoding="async" />
              <strong>{name}</strong>
              <span>{what}</span>
            </li>
          ))}
        </ul>
      </Band>
      <Band tone="mist">
        <div className={project ? "split-v2" : "split-v2 single"}>
          <div>
            <h2>{service ? service.title : "Software and websites that work for your business."}</h2>
            <ul className="ticks">
              {(service ? service.deliverables : processSteps.map(([t, p]) => t + ": " + p)).map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          {project && (
            <ProjectCard
              caseStudy
              project={{ ...project, tag: project.visualLabel, image: shotBase(project.slug) }}
            />
          )}
        </div>
      </Band>
      <Testimonials items={testimonials} tone="light" limit={3} />
      <Band tone="dark">
        <Heading title="Three steps, no surprises." />
        <Steps light />
      </Band>
      <Band tone="light">
        <Heading title="Before you message us." center />
        <Faq items={faqs.slice(0, 4)} />
      </Band>
      <CtaBand title="Ready when you are. Send one message." topic={topic} />
      <div className="lp-sticky" aria-label="Contact us">
        <a className="button button-primary" href={chat}>WhatsApp</a>
        <a className="button button-light" href={callLink}>Call</a>
      </div>
    </>
  );
}

AdLanding.propTypes = { page: PropTypes.object.isRequired };
