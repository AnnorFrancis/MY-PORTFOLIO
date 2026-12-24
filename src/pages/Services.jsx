import { services } from "../services";
import { flyers } from "../flyers";
import { PageHero, Band, Heading, DirectContact, Faq, servicePhoto } from "../ui";
import { Arrow, ContactBand, fromPrice, faqs, Steps } from "../shared";

export default function Services() {
  return (
    <>
      <PageHero
        image="hero-services"
        title="Software built around your workflow."
        lead="Bring us the task that slows your team down. We work through who uses it, what tools it touches and what a successful first release should do."
      >
        <DirectContact light />
        <a className="hero-link" href="/work-with-me#pricing">See prices in GHS</a>
      </PageHero>
      <Band tone="light" className="svc-rows-band">
        <Heading
          title="What we build, and what it costs."
          lead="Most services have a published starting price. The final scope and price are agreed in writing before work begins."
        />
        <div className="svc-rows">
          {services.map((s, i) => (
            <article key={s.slug} id={"service-" + i} className={i % 2 ? "svc-row flip" : "svc-row"} data-reveal>
              <a className="svc-row-media" href={"/services/" + s.slug} tabIndex={-1} aria-hidden="true">
                <img
                  src={`/images/photos/${servicePhoto[s.slug]}-1000.webp`}
                  srcSet={`/images/photos/${servicePhoto[s.slug]}-640.webp 640w, /images/photos/${servicePhoto[s.slug]}-1000.webp 1000w, /images/photos/${servicePhoto[s.slug]}-1600.webp 1600w`}
                  sizes="(max-width: 900px) 92vw, 50vw"
                  alt=""
                  width="1000"
                  height="667"
                  loading="lazy"
                  decoding="async"
                />
                <span className="svc-row-price">{fromPrice(s)}</span>
              </a>
              <div className="svc-row-copy">
                <h3>{s.name}</h3>
                <p className="svc-row-title">{s.title}</p>
                <p>{s.summary}</p>
                <ul className="ticks">
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <div className="svc-row-actions">
                  <a className="button button-primary" href={"/services/" + s.slug}>
                    {s.name} details
                  </a>
                  <a className="text-link" href={s.proof}>
                    <span>{s.proofLabel}</span> <Arrow />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Band>
      <Band tone="mist" id="flyers" label="Our flyers">
        <Heading
          title="Our flyers."
          lead="Open a flyer to see it full size, or download it to post on your status. Each one links to the service it is about."
        />
        <ul className="flyer-grid">
          {flyers.map((f) => {
            const s = services.find((item) => item.slug === f.service);
            return (
              <li key={f.key} data-reveal>
                <a className="flyer-thumb" href={"/images/flyers/" + f.key + ".jpg"}>
                  <img
                    src={"/images/flyers/" + f.key + "-640.webp"}
                    alt={f.alt}
                    width="640"
                    height="800"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <p>
                  <a href={f.general ? "/services" : "/services/" + s.slug}>{f.general ? "All our services" : s.name}</a>
                  <a className="flyer-download" href={"/images/flyers/" + f.key + ".jpg"} download={"Perkins-Creatives-Tech-" + f.key + ".jpg"}>
                    Download
                  </a>
                </p>
              </li>
            );
          })}
        </ul>
      </Band>
      <Band tone="dark">
        <Heading
          title="From discovery to handover."
          lead="You review the scope, price and delivery stages before development begins. Then we test each workflow against your real daily tasks."
        />
        <Steps light />
      </Band>
      <Band tone="mist">
        <Heading title="Answers before you ask." center />
        <Faq items={faqs} />
      </Band>
      <ContactBand />
    </>
  );
}
