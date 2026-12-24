import { PageHero, Band, whatsappDisplay, backupEmail, resetCookieChoice, callDisplay } from "../ui";
import { email } from "../shared";

export default function Privacy() {
  return (
    <>
      <PageHero
        size="short"
        image="hero-contact"
        title="How we handle your information."
        lead="Last updated 14 November 2026. Plain answers about what this website collects and what we do with your messages."
      />
      <Band tone="light">
        <div className="prose-v2">
          <h2>Who we are</h2>
          <p>Perkins_Creatives Tech is a software, website and AI company based in Accra, Ghana. You can call us on {callDisplay}, reach us on WhatsApp at {whatsappDisplay} or email us at {email} or {backupEmail}.</p>
          <h2>What this website collects</h2>
          <p>This website has no accounts and does not store anything you type. The project brief and quick forms only prepare a message in your own email or WhatsApp app. Nothing is sent until you send it yourself.</p>
          <p>We count visits and clicks on our WhatsApp and email buttons to understand which pages help people. These counts use Vercel Web Analytics, which does not use cookies and does not collect names, email addresses or anything you type.</p>
          <p>Our hosting provider, Vercel, keeps standard technical logs such as IP addresses and browser type to keep the website secure and running.</p>
          <h2>If you contact us</h2>
          <p>When you message us on WhatsApp, email us, or answer one of our ad forms, we receive your name, contact details and what you tell us about your project. We use this only to reply, prepare a quote and deliver work you agree to. We do not sell your information.</p>
          <h2>Advertising</h2>
          <p>If you reach us through a Facebook or Instagram ad, Meta may share with us the details you choose to submit in an ad form. Ad forms are covered by this page and by Meta’s own privacy policy.</p>
          <h2>Meta pixel</h2>
          <p>We use the Meta pixel to see which of our Facebook and Instagram ads lead to enquiries, and to show our ads to people who have visited this website. It only loads if you choose Allow on the cookie choice bar. When it is on, Meta receives the pages you view and whether you tapped our WhatsApp, phone or email buttons, together with technical details such as your browser and IP address, and Meta may set cookies. We never send Meta your name, number or anything you type. We remember your choice in your browser only.</p>
          <p>
            <button type="button" className="button button-light" onClick={resetCookieChoice}>
              Change my cookie choice
            </button>
          </p>
          <h2>How long we keep it</h2>
          <p>We keep enquiry messages for as long as needed to reply and to keep records of work we deliver. You can ask us to delete your messages at any time unless we must keep them by law.</p>
          <h2>Your rights</h2>
          <p>Under Ghana’s Data Protection Act, 2012 (Act 843), you can ask to see, correct or delete the personal information we hold about you. Email {email} or {backupEmail}, or message us on WhatsApp and we will respond.</p>
        </div>
      </Band>
    </>
  );
}
