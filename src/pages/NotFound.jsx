import { PageHero } from "../ui";

export default function NotFound() {
  return (
    <PageHero
      size="short"
      image="hero-work"
      title="Let’s get you back on track."
      lead="The page you opened does not exist. These links lead to our services, work and contact details."
    >
      <a className="button button-primary" href="/">
        Return home
      </a>
      <a className="button button-outline-light" href="/services">
        See our services
      </a>
    </PageHero>
  );
}
