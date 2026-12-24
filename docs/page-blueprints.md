# Page blueprints and the owner's second review (24 December 2026)

Read `docs/design-direction.md` first (direction, tokens, devices, component API in section 9).
This file overrides it wherever the two disagree.

## A. What the owner said after seeing the new home page (binding for every page)

He accepted the direction of the home page and then looked at the pages that were not yet
converted. His reactions tell you exactly what he will reject:

1. "That dash before the section name: remove it. It is a sign of an AI built system."
   The kicker has NO leading bar, line or dash. It is the small uppercase label alone. Strip
   separators are not dashes either. Never put a dash, bar or rule in front of a label.
2. Pictures must correspond to what they label. "The AI workflow: show AI in a workflow. The
   business system: show a business management system with stocks." A picture that does not
   match its text gets removed. The `svc-*` photographs now come from each service's own flyer
   and are in full colour; real screenshots show real builds. Decorative stock is not proof.
3. He hates "lined up in a straight line" with text written under each item, and he hates
   "a huge space left beside them". Plain rows, plain grids of same-size items, and content
   that occupies one half of a wide screen while the other half sits empty are all failures.
   Every section fills its width with a deliberate composition.
4. "What happened to slideshows?" Where there are several of something (flyers, builds, team,
   reviews, plans, screenshots), consider a slideshow, a carousel with snap and arrows, a
   picture that changes with the active item, or a staggered layered arrangement, before a list.
5. "Very basic", "ordinary and boring", "too plain" were his words for the unconverted pages.
   Each page must look as considered as the home page: its own cinematic opening, its own
   sequence of field colours, and sections that are each a different composition.
6. He wants the site to show a LOT of work, so the studio looks heavy and capable. Use
   `showcase` from `src/content.js` (17 real builds with honest status labels: client system,
   our own product, live product, sample build). Do not invent builds, clients or results,
   and do not relabel a sample build as client work.
7. No prices in any opening section. Prices appear on the Prices page and in a clearly named
   price section lower down a service or ad page.
8. Montserrat only. Phone first. Smooth.

Before you finish a section ask: would he call this "a straight line with a huge space beside
it"? If yes, redesign it.

## B. Ground rules for page builders

- You own only your page files: `src/pages/{Page}.jsx` and `src/styles/pages/{page}.css`
  (scope everything under `.pg-{page}`). Do NOT edit `src/ui.jsx`, `src/shared.jsx`,
  `src/slides.jsx`, `src/App.jsx`, `src/styles/tokens.css`, `base.css`, `components.css`,
  `src/content.js`, `src/services.js`, `src/photos.js` or another builder's page. If a shared
  component does not do what you need, compose your own inside your page file with
  `useSlides`, `Photo`, `Panel`, `Section` and your page CSS. If you believe a shared file has
  a bug, report it instead of fixing it.
- Another builder is changing the shared kicker (removing its bar) and the home page at the
  same time. Hot reload may flicker; that is expected.
- Keep every piece of content, every link, form field name, id used as a link target, and the
  `.brief-form` class. Tests must pass at the end (the lead will run the full suite; you run
  `npx eslint src/pages/{Page}.jsx` and look at your pages).
- Use the field tokens through `Section`/`Panel` so text colours follow the field. At least
  five different field colours per long page, in an order that is not the home page's order.
- Each page opens with `PageHero` (cinematic photograph or slides, kicker without a bar, light
  title with one bold phrase, lead, actions). Choose a different photograph key per page and a
  `figure` where it adds something (a flyer, a device slideshow, a panel of facts).
- Screenshots: dev server at http://localhost:5173 (already running; do not start servers).
  `node C:/Users/DELL/.claude/skills/design-taste-frontend/scripts/inspect.mjs http://localhost:5173/{path} --out .taste-skill/pg-{page} --widths 1440,390 --allow hairline,eyebrow,numbering,outlined-box,card-rows,size-count,no-footage,few-pictures,ragged-edges,off-centre,micro-label`
  then open the JPGs with the Read tool. At least three look-and-fix rounds per page at both
  widths, then check 768 and 320 once. Fix real defects it reports (contrast, covered or
  clipped text, sideways overflow, text under 14px, headlines over three lines).
- No em or en dashes. No new dependencies. No window/document during render. Do not commit.

## C. Blueprints

These name the sections and the device each must use. The compositions are yours to design;
make each one clearly different from its neighbours and from the home page.

### Services (`/services`, Services.jsx)
1. Hero: photograph `team-table` or slides of three `svc-*` pictures; title "Software built
   **around your workflow.**"; the existing lead; WhatsApp and "See prices" link.
2. The eight services as a full-width interactive showcase that is NOT a list with text under
   pictures: for example a large stage where one service is "on" at a time (its flyer-cut
   photograph large, its name huge and light, its `summary`, three deliverables, a "Details"
   button) with a numbered rail 01 to 08 to switch, auto-advancing, swipe on phones. Fields
   change per service or per pair. No prices here.
3. "What it costs" as its own clearly named section lower down (id `prices`): the eight
   starting prices in a composed table on a dark or tan field with a picture or panel beside
   it, linking to `/work-with-me#pricing`. (This is the price section; keep `fromPrice`.)
4. The flyers (id `flyers`): a slideshow or fanned stack, never a straight row: one flyer
   large and tilted slightly, the next ones peeking behind it, arrows and swipe, the active
   flyer's service name, "Download" and "Open the service" beside it. All eight.
5. How we work (three steps) in a composition that differs from the home page's.
6. FAQ with a picture or panel beside it, then the closing band.

### Service page (`/services/{slug}`, ServicePage.jsx; eight pages from one template)
1. Hero: the service's `svc-*` photograph full-bleed; title = `service.title`; lead =
   `service.summary`; WhatsApp and email; `figure`: that service's flyer in a frame.
2. The question (`service.heading`) and the worked example as a split with the photograph.
3. "What you receive": the deliverables as large numbered statements on a coloured field
   with a panel, not a tick list in a box.
4. Proof: the case study (device slideshow), film, or `service.work`, or reviews for AI.
5. Price (clearly named): `fromPrice`, `service.budget`, "Write a project brief" button.
6. `FlyerShare`, then the other services as a horizontal picture carousel, then the close.
   Vary field order by service using an index so the eight pages do not look identical.

### Work (`/work`, Work.jsx)
The owner said this page "is not bad" but must show far more: everything in `showcase`.
1. Hero: slides of real screenshots; title "Seventeen builds. **All of them real.**" (use
   `showcase.length` in words only if you compute it; otherwise "Every build, in one place.").
2. Filter rail: All, Client systems, Our own products, Sample builds (client-side filter with
   buttons; all shown by default; works without JavaScript as a plain full list).
3. The builds in an editorial arrangement of different sizes (a big one, two medium, a row of
   three, repeat), each a screenshot in a frame with name, what it is, status label and link.
   Keep ids `case-studies`, `films`. Case studies keep "Read the case study".
4. Films (existing FilmCards) on a dark field as a carousel.
5. Closing band.

### Case study (`/work/{slug}`, CaseStudy.jsx)
1. Hero with the project screenshot, title, summary, "Visit the live site".
2. Facts as a strip of four on a coloured field. Device slideshow of all screenshots.
3. Article: context, constraints, decisions (each decision a ruled entry with its alternative
   and trade-off in two columns), outcome, with a sticky contents column on laptops; pull one
   sentence out large on a coloured field between parts. Keep the section ids.
4. More builds as a carousel from `showcase`, then the brief form section (id `start`).

### About (`/about`, About.jsx)
The owner hated "people in a straight line with a huge space beside".
1. Hero: `about-studio` or `team-table`; title "The team behind **your system.**".
2. The team as a showcase: one person large (portrait, name, role, what they do) with the
   other four as a rail of smaller portraits that switches the active person (auto, hover and
   tap); on phones a swipe carousel of tall portrait cards. Fill the width.
3. Where the approach comes from (existing text) as a split with a photograph, plus the four
   counted figures on a panel.
4. The eight services as a moving strip or compact showcase linking to Services.
5. Closing band.

### Contact (`/contact`, Contact.jsx)
1. Hero: `contact-phone`; title "Let’s scope **your project.**"; WhatsApp and call.
2. Three large "ways to reach us" panels in three field colours (WhatsApp, Call, Email) of
   different sizes, each with its detail and one action; then office and "Ghana and abroad".
3. The brief form (`ProjectBrief`, id `start`) inside a composed section: form on a white
   panel over a tan field with a photograph or the steps beside it.
4. Three steps and the FAQ in a layout unlike Services.

### Prices (`/work-with-me`, WorkWithMe.jsx)
Keep ids `pricing` and `start`, every price, plan, add-on, sentence and the form.
1. Hero: `prices-still`; title "Clear prices. **In Ghana cedis.**"; no numbers in the hero.
2. The three plans as a staged comparison, not three equal boxes: the recommended plan on a
   black or green panel, larger and raised, the other two on cream and sand at different
   heights; plan features as plain lines; "Discuss this scope" buttons.
3. Other services and prices as a ruled price list in two columns on a tan field with a
   photograph or panel beside it.
4. "Three parts. One connected system." as three overlapping panels of different fields.
5. See it in practice: two builds as device slideshows. Steps. The brief form. Close.

### Ad landing pages (`/start/*`, AdLanding.jsx; nine pages; conversion first)
Minimal header stays. Keep the sticky WhatsApp and Call bar on phones and the QuickBrief form.
1. Hero: the service's `svc-*` photograph; title and lead from `adPages`; the three bullets;
   WhatsApp and Call buttons; `figure`: QuickBrief on a white panel. No price in the hero.
2. Proof strip of four real builds as a small carousel with names.
3. What you get: deliverables with the flyer or photograph. Then a clearly named price
   panel ("What it costs": the page's price line and "price agreed before any work starts").
4. Reviews (three), three steps, FAQ (four), closing band. Short page, strong rhythm.

### Engineering, Note, Privacy
Article pages: `PageHero` size `short` with a fitting photograph, a 62ch reading column with a
side panel (contents, or facts), coloured pull-out panels between parts, engineering entries
as ruled items with their trade-off on a tinted panel. Privacy keeps the "Change my cookie
choice" button and all text.
