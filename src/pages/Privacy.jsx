import "../styles/pages/privacy.css";
import {
  PageHero, Panel, Photo, Section, TextLink,
  backupEmail, callDisplay, callLink, resetCookieChoice, whatsapp, whatsappDisplay,
} from "../ui";
import { email } from "../shared";

const contents = [
  ["who-we-are", "Who we are"],
  ["what-we-collect", "What this website collects"],
  ["if-you-contact-us", "If you contact us"],
  ["chat", "The chat on this website"],
  ["advertising", "Advertising"],
  ["meta-pixel", "Meta pixel"],
  ["how-long", "How long we keep it"],
  ["your-rights", "Your rights"],
];

export default function Privacy() {
  return (
    <div className="pg-privacy">
      <PageHero
        size="short"
        image="hero-phone"
        kicker="Privacy"
        title={<>How we handle <strong>your information.</strong></>}
        lead="Last updated 30 December 2026. Plain answers about what this website collects and what we do with your messages."
      />
      <Section tone="cream" className="pv-page">
        <Panel tone="cocoa" as="aside" className="pv-side" aria-label="On this page and how to reach us">
          <nav aria-label="On this page">
            <p className="pv-side-title">On this page</p>
            <ol>
              {contents.map(([id, name]) => <li key={id}><a href={"#" + id}>{name}</a></li>)}
            </ol>
          </nav>
          <div className="pv-reach">
            <p className="pv-side-title">Ask us anything</p>
            <TextLink href={callLink}>Call {callDisplay}</TextLink>
            <TextLink href={whatsapp}>WhatsApp {whatsappDisplay}</TextLink>
            <TextLink href={"mailto:" + email}>{email}</TextLink>
          </div>
        </Panel>

        <article className="pv-article">
          <section id="who-we-are">
            <h2>Who we are</h2>
            <p>Perkins_Creatives Tech is a software, website and AI company based in Accra, Ghana. You can call us on {callDisplay}, reach us on WhatsApp at {whatsappDisplay} or email us at {email} or {backupEmail}.</p>
          </section>
          <section id="what-we-collect">
            <h2>What this website collects</h2>
            <p>This website has no accounts. The project brief and quick forms do not store anything you type: they only prepare a message in your own email or WhatsApp app. <strong>Nothing is sent until you send it yourself.</strong> The chat is different, and is explained below.</p>
            <p>We count visits and clicks on our WhatsApp and email buttons to understand which pages help people. These counts use Vercel Web Analytics, which does not use cookies and does not collect names, email addresses or anything you type.</p>
            <p>Our hosting provider, Vercel, keeps standard technical logs such as IP addresses and browser type to keep the website secure and running.</p>
          </section>
          <Panel tone="white" as="section" id="if-you-contact-us" className="pv-contact">
            <h2>If you contact us</h2>
            <p>When you message us on WhatsApp, email us, or answer one of our ad forms, we receive your name, contact details and what you tell us about your project. We use this only to reply, prepare a quote and deliver work you agree to. <strong>We do not sell your information.</strong></p>
          </Panel>
          <section id="chat">
            <h2>The chat on this website</h2>
            <p>The chat button opens Perkins AI, our own assistant. <strong>It is an AI, not a person.</strong> It answers from what is on this website and asks our team when it does not know. The chat only opens when you tap its button.</p>
            <p>What you write in the chat, and the answers, are stored in our database, hosted by Supabase in Frankfurt, Germany. The answers are written by Claude, an AI model from Anthropic, so the messages of your chat are sent to Anthropic for this. Perkins AI may note the first name you give, a phone number if you leave one, and small details about what you need. Our team can read the chat so we can follow up.</p>
            <p>To stop abuse we keep a scrambled form of your internet address, not the address itself. Your browser keeps a chat pass and any unsent message, so the chat can go on later. You can clear the chat from its menu, and you can ask us to delete what you wrote by emailing {email}.</p>
          </section>
          <section id="advertising">
            <h2>Advertising</h2>
            <p>If you reach us through a Facebook or Instagram ad, Meta may share with us the details you choose to submit in an ad form. Ad forms are covered by this page and by Meta’s own privacy policy.</p>
          </section>
          <Panel tone="sky" as="section" id="meta-pixel" className="pv-pixel">
            <h2>Meta pixel</h2>
            <p>We use the Meta pixel to see which of our Facebook and Instagram ads lead to enquiries, and to show our ads to people who have visited this website. It only loads if you choose Allow on the cookie choice bar. When it is on, Meta receives the pages you view and whether you tapped our WhatsApp, phone or email buttons, together with technical details such as your browser and IP address, and Meta may set cookies. We never send Meta your name, number or anything you type. We remember your choice in your browser only.</p>
            <button type="button" className="st-btn st-btn--ink" onClick={resetCookieChoice}>
              Change my cookie choice
            </button>
          </Panel>
          <section id="how-long">
            <h2>How long we keep it</h2>
            <p>We keep enquiry and chat messages for as long as needed to reply and to keep records of work we deliver. You can ask us to delete your messages at any time unless we must keep them by law.</p>
          </section>
        </article>
      </Section>

      <Section tone="sand" id="your-rights" className="pv-rights">
        <Photo className="pv-rights-pic" name="hero-city" alt="" sizes="(max-width: 899px) 140vw, 60vw" wipe />
        <Panel tone="green" data-reveal>
          <h2>Your rights</h2>
          <p>Under Ghana’s Data Protection Act, 2012 (Act 843), you can ask to see, correct or delete the personal information we hold about you. Email {email} or {backupEmail}, or message us on WhatsApp and we will respond.</p>
          <div className="st-actions">
            <a className="st-btn st-btn--cream" href={"mailto:" + email + "?cc=" + backupEmail}>Email us</a>
            <a className="st-btn st-btn--line" href={whatsapp}>Message us on WhatsApp</a>
          </div>
        </Panel>
      </Section>
    </div>
  );
}
