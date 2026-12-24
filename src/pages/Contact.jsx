import "../styles/pages/contact.css";
import { useState } from "react";
import PropTypes from "prop-types";
import { Kicker, PageHero, Panel, Photo, Section, TextLink, backupEmail, callDisplay, callLink, whatsappDisplay } from "../ui";
import { email, faqs, processSteps, ProjectBrief, whatsapp } from "../shared";

// The words WhatsApp opens with, shown on the panel and sent with the link.
const firstWords = "Hello Perkins_Creatives Tech, I’d like to discuss a project.";
const chat = whatsapp + "?text=" + encodeURIComponent(firstWords);
const mail = `mailto:${email}?cc=${backupEmail}&subject=${encodeURIComponent("Project enquiry")}`;
const stairs = ["white", "sand", "red"];

/**
 * Questions with one answer open. On laptops the answer shows large on the
 * panel beside the list; on phones it opens under its question.
 */
function Questions({ items }) {
  const [open, setOpen] = useState(0);
  // The laptop panel always holds an answer, so closing only happens on phones.
  const pick = (k) => setOpen((now) => (now === k && !window.matchMedia("(min-width: 900px)").matches ? -1 : k));
  return (
    <ul className="contact-faq">
      {items.map(([q, a], k) => (
        <li key={q} className={k === open ? "is-on" : undefined}>
          <h3>
            <button type="button" aria-expanded={k === open} aria-controls={"answer-" + k} onClick={() => pick(k)}>
              <span>{q}</span>
              <span className="st-plus" aria-hidden="true" />
            </button>
          </h3>
          <div id={"answer-" + k} className="contact-answer"><p>{a}</p></div>
        </li>
      ))}
    </ul>
  );
}

Questions.propTypes = { items: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired };

export default function Contact() {
  return (
    <div className="pg-contact">
      <PageHero
        kicker="Contact"
        title={<>Let’s scope <strong>your project.</strong></>}
        lead="Send us a message about what you want to build. A sentence is enough to start."
        image="contact-phone"
      >
        <a className="st-btn st-btn--wa" href={chat}>Chat on WhatsApp</a>
        <a className="st-btn st-btn--line" href={callLink}>Call {callDisplay}</a>
      </PageHero>

      <Section tone="cream" flush className="contact-ways" label="Ways to reach us">
        <Panel tone="green" className="contact-wa">
          <Kicker as="h2">WhatsApp</Kicker>
          <p className="contact-big"><a href={whatsapp}>{whatsappDisplay}</a></p>
          <div className="contact-draft">
            <p>Your message opens with these words. Add a sentence and send it.</p>
            <p className="contact-bubble">{firstWords}</p>
          </div>
          <a className="st-btn st-btn--wa" href={chat}>Chat on WhatsApp</a>
        </Panel>
        <Panel tone="red" className="contact-call">
          <Kicker as="h2">Call</Kicker>
          <p className="contact-big"><a href={callLink}>{callDisplay}</a></p>
          <a className="st-btn st-btn--cream" href={callLink}>Call us</a>
        </Panel>
        <Panel tone="sky" className="contact-mail">
          <Kicker as="h2">Email</Kicker>
          <p className="contact-big"><a href={`mailto:${email}`}>{email}</a></p>
          <a className="st-btn st-btn--ink" href={mail}>Email our team</a>
          <p className="contact-backup">
            <span>Backup email</span>
            <a href={`mailto:${backupEmail}`}>{backupEmail}</a>
          </p>
        </Panel>
        <dl className="contact-place">
          <div>
            <dt>Office</dt>
            <dd>Accra, <strong>Ghana</strong></dd>
          </div>
          <div>
            <dt>Clients</dt>
            <dd>Ghana <strong>and abroad</strong></dd>
          </div>
        </dl>
      </Section>

      <div className="contact-brief">
        <Photo className="contact-brief-pic" name="team-table" sizes="(max-width: 899px) 100vw, 70vw" wipe />
        <ProjectBrief />
      </div>

      <Section tone="cocoa" className="contact-steps">
        <h2 data-reveal>Three steps, <strong>no surprises.</strong></h2>
        <ol>
          {processSteps.map(([title, text], k) => (
            <Panel as="li" key={title} tone={stairs[k]} style={{ "--i": k }} data-reveal>
              <span className="contact-step-n" aria-hidden="true">{"0" + (k + 1)}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Panel>
          ))}
        </ol>
      </Section>

      <Section tone="cream" className="contact-questions">
        <div className="contact-questions-head" data-reveal>
          <h2>Before you <strong>message us.</strong></h2>
          <TextLink href={chat}>Ask something else on WhatsApp</TextLink>
        </div>
        <Questions items={faqs} />
      </Section>
    </div>
  );
}
