import {
  PageHero,
  Band,
  Heading,
  DirectContact,
  Faq,
  whatsappDisplay,
  backupEmail,
  callDisplay,
  callLink,
} from "../ui";
import { email, whatsapp, faqs, Steps, ProjectBrief } from "../shared";

export default function Contact() {
  return (
    <>
      <PageHero
        image="hero-contact"
        title="Let’s scope your project."
        lead="Send us a message about what you want to build. A sentence is enough to start."
        aside={
          <ul className="contact-card glass">
            <li>
              <span>Call</span>
              <a href={callLink}>{callDisplay}</a>
            </li>
            <li>
              <span>WhatsApp</span>
              <a href={whatsapp}>{whatsappDisplay}</a>
            </li>
            <li>
              <span>Email</span>
              <a href={`mailto:${email}`}>{email}</a>
            </li>
            <li>
              <span>Backup email</span>
              <a href={`mailto:${backupEmail}`}>{backupEmail}</a>
            </li>
            <li>
              <span>Office</span>
              <strong>Accra, Ghana</strong>
            </li>
            <li>
              <span>Clients</span>
              <strong>Ghana and abroad</strong>
            </li>
          </ul>
        }
      >
        <DirectContact light />
      </PageHero>
      <ProjectBrief />
      <Band tone="dark">
        <Heading title="Three steps, no surprises." />
        <Steps light />
      </Band>
      <Band tone="mist">
        <Heading title="Before you message us." center />
        <Faq items={faqs} />
      </Band>
    </>
  );
}
