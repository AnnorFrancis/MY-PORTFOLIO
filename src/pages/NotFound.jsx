import { Cursor, PageHero, TextLink } from "../ui";

export default function NotFound() {
  return (
    <PageHero
      image="hero-city"
      kicker="Page not found"
      title={<>Let’s get you <strong>back on track<span className="sr-only">.</span><Cursor /></strong></>}
      lead="The page you opened does not exist. These links lead to our services, work and contact details."
    >
      <a className="st-btn st-btn--cream" href="/">Return home</a>
      <TextLink href="/services">See our services</TextLink>
      <TextLink href="/work">See our work</TextLink>
      <TextLink href="/contact">Contact us</TextLink>
    </PageHero>
  );
}
