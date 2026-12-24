# Design direction v2: cinematic studio (24 December 2026)

Version 1 of this file (flat cream "magazine" pages in a serif) was REJECTED by the owner
after he saw the home page. Everything below replaces it.

## 0. What the owner said (binding)

- The typeface is Montserrat. Do not introduce another typeface.
- "I don't joke with my background images, my animations, my slideshows, my cinematic intro."
  He wants professional, high-end, relevant background photography, real slideshows and real
  animation.
- No prices on the home page and no prices in any page's opening section. Prices live on the
  Prices page and in a clearly named price section lower down a page.
- The colours are for the SECTIONS, not the writing: light cream, brown, black, white, light
  blue, red and a splash of green as section backgrounds.
- He hates "one design background": a whole page on one ground, or a whole section that is one
  flat colour with the same block repeated. Every section on every page must be its own
  carefully composed scene, and no two sections on a page share a layout.
- The quality bar is his own sites (besiabeauty.com, duet.perkos.app) and the best studio
  sites on the web, as INSPIRATION ONLY. His words: "pick inspirations, a little from here, a
  little from here... don't directly copy... be unique, use your own ideas, go all out on
  your creativity." Do not copy any layout, device, texture, wording or image from those
  sites. Screenshots in `.taste-skill/ref-besia/` and `.taste-skill/ref-duet/` exist only so
  you can see the level of finish he expects (image-led, colour changing section to section,
  layered compositions); glance at one, then design something that is clearly this studio's own.
- Phone experience comes first: clean, responsive, smooth.
- Gold or yellowish accents on black read as "AI generic" to him. Never.

## 1. The idea

A studio you can watch working. Cinematic photography, large quiet Montserrat type, and colour
that changes with every section.

The signature that belongs to this studio alone is the UNDERSCORE from its name,
Perkins_Creatives. It is the mark a cursor leaves, and it is already in the logo. Use it as
a cursor and nothing else: the red underscore that blinks after the last word of the home headline
(still under reduced motion), and the one in the wordmark. Beside it, the blueprint grid texture
below, as if the page were a working file.

The owner reads a bar or dash in front of a label as a sign of an AI built page (24 December). So:
no bar, dash, line or underscore before a kicker, a name or any label. Separators are small square
dots. The active item in a list is marked by weight and colour, with a thin progress line under it.

Every section is built from at least two planes: a field colour plus a second plane (a
photograph, a panel in another field colour, a device showing real work) that is offset,
overlaps the section edge, or runs to the page edge. Content sits across them. That layering,
not decoration, is what makes it read as designed.

Left behind for good: white and light blue pages, glass panels, gradient fills, glowing or pill
buttons with icons, rows of identical rounded cards, stock pictures blurred under a wash,
serif type.

## 2. Tokens (src/styles/tokens.css)

Fields (section backgrounds)
- `--cream: #F4EDE0` light cream
- `--white: #FFFFFF`
- `--sand: #DDD0BB` pale brown
- `--tan: #D2B690` light brown (may carry the blueprint grid, see below)
- `--cocoa: #2A1F18` deep brown
- `--black: #14110E` warm black
- `--sky: #BFDCE8` light blue
- `--red: #B9432A` terracotta red
- `--green: #24402E` deep green (the splash: one section or one panel per page)

Text and accents
- `--ink: #14110E` text on cream, white, sand, tan, sky
- `--ink-2: #4B4238` secondary text on light fields
- `--ink-3: #6E6457` captions on light fields (14px or larger)
- `--on-dark: #F4EDE0` text on black, cocoa, green, red
- `--on-dark-2: #B8B0A4` secondary text on dark fields (neutral warm gray, never golden)
- `--leaf: #2A7D4F` small green accent: WhatsApp buttons, "live" dots
- `--leaf-deep: #216440` hover
- `--red-ink: #A93A22` red for text and kicker lines on light fields (passes AA on cream)
- `--sea: #0A5F80` links on the sky field only
- Rules: 1px `rgba(20,17,14,0.16)` on light fields, `rgba(244,237,224,0.2)` on dark.

All text pairings pass WCAG AA. Red field carries cream text at 18px bold or larger only
(check contrast; darken the field a little if needed). Tan field carries ink text.

Texture: the tan field (and only it) may carry a faint blueprint grid, our own device: two
1px line patterns at 32px spacing, ink at 6% opacity, drawn with background-image. That and
neutral black scrims over photographs are the only gradients allowed.

Type: Montserrat only
- One variable file, weights 200 to 800: `/fonts/montserrat.woff2` (plus `/fonts/montserrat-ext.woff2`
  for the "ē" in Bēsia). `font-display: swap`, a metric-matched fallback face, preload the main file.
- Display uses LIGHT weight at large size with one phrase in bold for emphasis. That weight
  contrast is the house style. No italics, no second typeface.
- `--t-hero: clamp(2.6rem, 7.4vw, 6.5rem)` weight 300, line-height 1.0, tracking -0.03em;
  the emphasised phrase is weight 700.
- `--t-title: clamp(2.3rem, 5.6vw, 4.6rem)` weight 300, line-height 1.04, tracking -0.025em.
- `--t-h2: clamp(1.9rem, 4vw, 3.3rem)` weight 300, line-height 1.08, tracking -0.02em.
- `--t-h3: clamp(1.2rem, 1.8vw, 1.5rem)` weight 700, line-height 1.25.
- `--t-lead: clamp(1.08rem, 1.4vw, 1.3rem)` weight 400, line-height 1.6.
- Body 16.5px / 1.7 weight 400 (16px on small phones). Nothing readable under 14px.
- Kicker (the small label above a heading): the words alone, nothing before them, uppercase, 12.5px, weight 600, tracking 0.18em; `--red-ink` on light fields,
  cream at 80% on dark. Component: `Kicker`.
- Big numerals: weight 200 or 300, very large (`clamp(4rem, 12vw, 9rem)`), in red on light
  fields, for step numbers 01 02 03 and counted figures.
- Buttons: rectangular (2px radius), 52px tall, uppercase, 12.5px, weight 700, tracking
  0.14em, no icons. Text links: weight 700, 1px underline that grows on hover.
- Headlines: 3 lines at most on a phone, 2 on a laptop; `text-wrap: balance`. Paragraphs 60ch.

Space, grid, corners
- `--gutter: clamp(20px, 4.5vw, 64px)`; max content width 1360px; 12 columns (4 under 700px).
- Section padding `clamp(72px, 9vw, 140px)`. Sections may overlap: a picture or panel can
  hang up to 120px into the next section (less on phones: 40px).
- All pictures, panels and fields are square-cornered. Only the phone device frame is rounded.

## 3. Photography (public/images/bg/)

A separate builder is sourcing these from Unsplash (free licence) and writing
`docs/image-credits.md` and `src/photos.js` (a manifest: key, alt text, focal point, widths).
Files are `{key}-800.webp`, `{key}-1400.webp`, `{key}-2000.webp`. Code against these keys now;
until a file lands, the picture frame shows the `--cocoa` field (never a broken image icon).

Hero slides (dark, cinematic, landscape, subject clear of the left 55% where the text sits)
- `hero-studio` developers or designers working in a modern studio, moody light
- `hero-retail` a shop or salon owner taking a payment or using a tablet at the counter
- `hero-city` a modern African city skyline at dusk (Accra if a strong one exists)
- `hero-phone` hands using a phone app, dark background

Section and page pictures
- `team-table` people planning around a table, laptops and paper
- `desk-dark` a dark desk from above: laptop, notebook, coffee
- `code-screen` code on a screen, close, shallow focus
- `meeting` two people talking over a laptop
- `handover` a person showing something on a screen to a client
- `svc-web`, `svc-pos`, `svc-ai`, `svc-custom`, `svc-mobile`, `svc-payroll`, `svc-forex`,
  `svc-ads` one strong picture per service (a styled laptop with a site; a retail counter with
  a card reader; someone messaging on a phone; a whiteboard plan; a phone in the hand; staff
  clocking in or an office; trading charts on dark screens; a creator filming with a phone)
- `about-studio`, `contact-phone`, `prices-still`, `engineering-rack`, `city-night`
People shown are Black African wherever people appear, since the studio is in Ghana.
Use the `Photo` component (below) for every one of these.

Real work is shown in device frames: the project screenshots already in
`public/images/gallery/` and `public/images/projects/`, the flyers in `public/images/flyers/`
and the company film in `public/videos/`.

## 4. Signature devices (use them, vary them, never the same one twice on a page)

1. Cinematic hero: a full-bleed slideshow of photographs with a slow push-in on each slide
   and a cross-fade, a neutral black scrim, the kicker, the huge light headline with one bold
   phrase, the lead, two buttons, slide dashes that fill as the slide plays, and a figures
   strip along the bottom edge. The page title is visible at first paint.
2. Moving strip: a full-width band (red, or black) with a line of words drifting sideways,
   separated by 6px square dots. Pauses on hover and focus; static and wrapped under reduced motion.
3. Straddle: a picture or panel that crosses the line between two sections.
4. Split: one half a photograph running to the page edge, the other half a field with text;
   on phones the photograph goes on top at 4:3.
5. Panel on field: a white, black or green panel set into a different field, offset from the
   grid, holding the text, with a picture behind or beside it.
6. Blueprint-grid tan field.
7. Big red numerals and numbered lists (01, 02, 03).
8. Device frames with slideshows of real screenshots (auto-advance with dashes, swipe on
   phones, arrows on laptops, pause on hover).
9. Photo-backed band with a scrim and a coloured panel for the closing call to action.
10. Counted figures: numbers count up once when they enter view.

## 5. Motion

Inside `@media (prefers-reduced-motion: no-preference)`; the still page is complete without it.
- Easing `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Hero: slides push in from scale 1.0 to 1.08 over 7s and cross-fade over 1.2s; the headline
  lines rise 24px with a mask (transform only, never opacity 0, so the title paints at once).
- Scroll: `[data-reveal]` blocks rise 22px and fade once (below the fold only); pictures marked
  `wipe` open with a clip-path; straddling pictures drift a little slower than the page on
  laptops using CSS scroll-driven animation where supported (`animation-timeline: view()`
  inside `@supports`), and stay still elsewhere.
- Slideshows cross-fade; dashes fill; figures count up; strips drift.
- Hover (pointer devices): pictures scale to 1.04 inside their frame over 0.8s; links grow
  their underline; buttons swap ground.
- Pages cross-fade with `@view-transition { navigation: auto; }`.
- Header: transparent with cream text over a dark hero; becomes a solid cream bar with ink
  text after 40px of scroll; hides on scroll down and returns on scroll up. Phone menu: a
  full-screen black panel, large light links that rise in one after another.
- Phones: transform, opacity and clip-path only; IntersectionObserver, no scroll handlers
  doing layout; slideshows pause when off screen; nothing autoplays with data saving on.

## 6. Shared components (src/ui.jsx, src/shared.jsx, src/styles/components.css)

Keep existing export names working (pages not yet converted still import them). New class
names use the `st-` prefix. JSDoc on each: purpose, props, one usage line.

- `Section({ tone, id, className, label, children, flush })`: tones `cream | white | sand |
  tan | cocoa | black | sky | red | green`. Also exported as `Band` (map old tones: light to
  cream, mist to sand, dark to black, sea to sky, photo to black).
- `Kicker({ children })`.
- `SectionHead({ kicker, title, lead, action })`, also exported as `Heading`. `title` may be a
  node so one phrase can be bold: `<>Software that fits <strong>how you work.</strong></>`.
- `Photo({ name, alt, sizes, ratio, eager, wipe, drift, className })`: a picture from the
  manifest in a square frame, cocoa placeholder, width and height set, lazy unless `eager`.
- `HeroSlides({ slides, interval })` and `PageHero({ kicker, title, lead, slides | image,
  figure, children, size: "home" | "page" | "short", back, figures })`: the cinematic hero.
  `figure` is the right-hand feature (the film phone, a flyer, a panel). `figures` is the
  counted strip. Old props (`aside`, `imageSrc`, `video`) are still accepted and mapped.
- `Strip({ items, tone })`: the moving strip.
- `Split`, `Panel`: layout helpers for devices 4 and 5.
- `Counter({ value, suffix })`.
- `DeviceSlideshow({ shots, alt, frame: "browser" | "phone" })` built on the existing
  `Slideshow`/`BrowserFrame` behaviour, restyled, with dashes and swipe.
- Buttons: `.st-btn` with `--wa` (leaf green, white text: every WhatsApp action), `--ink`,
  `--cream`, `--line` (outline, takes the text colour of its field). `DirectContact` keeps its
  links and behaviour.
- `ServiceShowcase` (also exported as `ServiceTiles`): the eight services as an interactive
  list with one large picture that changes with the active service (see home, section 4).
  No prices in it.
- `ProjectCard`, `Testimonials` (a slideshow of quotes, one large quote at a time, dashes,
  swipe), `Steps` (big red numerals 01 to 03), `Faq` (ruled accordion), `CtaBand` (device 9),
  `SiteFooter` (black, link columns, the wordmark very large across the bottom), `HeroFilm`
  (keep every behaviour; black phone frame), `FlyerShare`, `CookieChoice`, `Wordmark`,
  `ContactBand`, `ProjectBrief`, `QuickBrief`: restyle, keep behaviour, links, form names and
  the `.brief-form` class.
- Header in `App.jsx` as described under Motion; keep the services dropdown and the minimal
  ad-page header.

## 7. Home page blueprint (src/pages/Home.jsx, src/styles/pages/home.css)

No prices anywhere on this page.

1. Hero (device 1, black). Slides: hero-studio, hero-retail, hero-city, hero-phone.
   Kicker "Software studio in Accra, Ghana". Title: "Websites and apps" light, then
   "built in Accra" bold, followed by the blinking red underscore in place of a full stop
   (the accessible name of the heading stays "Websites and apps built in Accra."). Lead: "We design and build websites, online stores, booking and
   stock systems, mobile apps and AI assistants for businesses in Ghana and abroad."
   Buttons: "Chat on WhatsApp" (`--wa`), "See our work" (`--line`, to #work). Right: the
   company film in its phone frame. Bottom strip: 20+ live builds shipped, 3 systems taking
   live payments, 5 specialists on the team, 30+ product films produced, counted.
   Phone: kicker, title, lead, buttons, then the film, then the figures 2 by 2.
2. Moving strip (red), parted by square dots: Websites, Online stores, POS and stock systems, Mobile
   apps, AI chatbots, Payroll and staff systems, Meta ads and content, Systems for forex traders.
3. Who we are (cream field with a tan blueprint-grid panel; device 3). Left 6 columns: kicker
   "Who we are", title "A software studio that builds **what your business runs on.**", the
   paragraph "We are an AI and software development company based in Accra, working with
   businesses and brands locally and internationally. Design, engineering and marketing sit
   in the same project conversation.", link "Meet the team". Right: `team-table` tall (4:5)
   on the tan blueprint-grid panel, hanging 96px into the next section, with a small white caption
   panel over its lower left corner: "Live systems we have built: Trendy Norms Hub, Bēsia
   Beauty Studio, Letteropedia and PerkOS." (keep this as the `h2.sr-only` text too if a test
   needs the heading; otherwise a paragraph).
4. What we build (black, id `services`). `ServiceShowcase`: left 5 columns the eight service
   names as a list in light type at `--t-h3` to `--t-h2` size, each a link to its page, with
   its one-line `short` description showing for the active one; the active name is bold with
   a red marker. Right 7 columns: one large picture frame (4:3) showing the active service's
   photograph, cross-fading as the active service changes (hover or focus on laptops; on
   phones the list becomes a horizontal snap carousel of picture cards with the name over a
   scrim). Kicker "What we build", title "Eight services, **one team.**", link "All services".
5. Selected work (white field with a sand panel, id `work`). Kicker "Selected work", title
   "Seventeen builds. **All of them real.**" (the number comes from `showcase.length`). One
   `BuildSlideshow` through every build in `showcase`, and the link "View all work".
6. How we work (sky field; device 7 and 3). Left: `meeting` picture hanging out of the top of
   the section. Right: kicker "How we work", title "From the first message **to handover.**",
   the three steps with numerals 01, 02, 03 and a rule between, link "See prices and
   timelines" (the only mention of prices, as a link).
7. What clients say (cocoa field). Kicker, the `Testimonials` slideshow: one quote at a time in
   light type at `--t-h2` size, the client name in bold under it, dashes, arrows on laptops,
   swipe on phones, a very large red opening quote mark behind the text.
8. The team (sand field with a white panel). Left: kicker "The team", title "Meet the five
   people **who build it.**", button "Meet the team" (`--ink`). Right: the five portraits in a
   row that overlaps the white panel, greyscale to colour on hover or in view, names and
   roles under each.
9. Closing band (device 9): `city-night` photograph full-bleed with a scrim and a green panel
   set to the left holding: kicker "Start a project", title "Tell us **what you need built.**",
   one sentence, "Chat on WhatsApp" (`--cream`), "Call 053 871 3916" and "Email our team".
10. Footer (black).

Field order: black hero, red, cream with tan, black, white with sand, sky, cocoa, sand with
white, photo with green, black. Keep every fact, link and name that is on the page today.
Scholaris stays out of "systems we built" (it is linked in the footer only).

## 8. Rules for everyone building

- Phone first: build and check at 320, 390, 768 and 1440 wide. No sideways scroll. Tap targets
  44px or more. The first phone screen shows the kicker, the title, the lead and the main button.
- Keep all content, links, form field names, ids used as link targets, and SEO output. Tests in
  `tests/` must pass (one `h1` per page, text length floors, no broken local links or images).
- No em dashes or en dashes anywhere. Plain words. No fabricated proof.
- Accessibility: visible focus, AA contrast, headings in order, alt text, labelled fields,
  slideshows with pause and labelled controls, nothing that flashes.
- Performance: width and height on every image, lazy below the fold, hero first slide eager
  with `fetchpriority="high"` and the others loaded after first paint, no new dependencies,
  page CSS in `src/styles/pages/{page}.css` imported by the page file and scoped under
  `pg-{page}`.
- `src/index.css` and `src/site.css` are not loaded. Do not import or copy from them.
- Do not commit, push or deploy.

## 9. Component API as built

Import from `src/ui.jsx` unless noted. Every component has JSDoc with a usage line. Titles may be
a node with one bold phrase: `title={<>Four projects. <strong>All live today.</strong></>}`.

Scenes
- `PageHero({ kicker, title, lead, slides | image | imageSrc, figure, figures, back, children, size })`:
  the cinematic opening. `slides` is a list of photo keys, `image` one key; `figures` is
  `[[20, "+", "Live builds shipped"], ...]`; `back` is `[href, text]`; `children` are the actions;
  `size` is `home`, `page` or `short`. The header turns transparent over it by itself. `video` is
  accepted and ignored. End a title with `<Cursor />` only on the home page and the 404 page.
- `CtaBand({ title, topic, image, kicker, tone })`: closing photograph with a panel. `tone` recolours
  the panel. `ContactBand({ topic })` in `src/shared.jsx` is the same scene.
- `Strip({ items, tone, label })`: the moving band.
- `Split({ tone, photo | media, side, id, className, label, children })`: half picture, half field.
- `Testimonials({ items, limit, tone, panel, kicker })`: quote slideshow.

Building blocks
- `Section({ tone, id, className, label, flush, children })`, also `Band`. `flush` drops the padding
  and inner wrap. `Panel({ tone, className, as, children })`: a square plane in another field colour.
- Both set `--fg`, `--fg-2`, `--fg-3`, `--line`, `--accent`, `--btn-bg`, `--btn-fg`. Use these in page
  CSS instead of fixed colours, so a block works on any field.
- `SectionHead({ kicker, title, lead, action, className })`, also `Heading`. `action`: `[href, text]` or a node.
- `Kicker({ children, as })`, `Cursor()`, `TextLink({ href, children })`, `Counter({ value, suffix })`.
- `Photo({ name, alt, sizes, ratio, focus, eager, wipe, drift, className })`: a manifest picture.
  Without `ratio` it fills its parent. `alt=""` for decoration, otherwise the manifest text is used.
  In a tall crop, give `sizes` about 1.8 times the shown width, or the picture looks soft.
  `servicePic(slug)` gives the key of a service's photograph.
- `ProjectCard({ project, media, featured, tile, caseStudy, ratio, focus, index, cta, className })`:
  `featured` is media 8 columns and text 4; `tile` is picture, name, kind, links; `media` takes a
  `DeviceSlideshow`. `project.image` is a path without its size, or a full `.webp` path.
- `BuildSlideshow({ items, tone })` in `src/shared.jsx`: one large slideshow through every build in
  `showcase` (`src/content.js`), with counter, arrows, pause, progress line and a rail of names.
- `Photo` keeps natural colour. `mono` is opt-in, for atmosphere pictures only (heroes and the closing
  band use it by themselves, except for `svc-*` pictures).
- `ServiceShowcase({ except })`, also `ServiceTiles`; `Faq({ items })`; `DirectContact({ topic })`;
  `FlyerShare({ flyer, path, title })`; `HeroFilm()`; `fromPrice(service)`.
- `src/shared.jsx`: `DeviceSlideshow({ shots, alt, url, frame, interval, sizes, eager })` with
  `shots={shotsFor(slug)}` from `src/content.js` and `frame` `browser` or `phone`; `Slideshow` (same,
  no frame); `Steps()`; `ProjectBrief()`; `BrowserFrame({ url, children })`; `Shot`; `FilmCard({ film, index })`;
  `Wordmark()`; `shotBase(slug)`. `Link` and `Glass` are for old pages only.
- `src/slides.jsx`: `const [ref, show] = useSlides(count)` and `<SlideControls show={show} noun="Photo" arrows seconds={6} />`
  for a new slideshow. Put `ref` and `{...show.bind}` on the wrapper, and `is-on` on item `show.index`.
  It waits for the page to load, plays only on screen, and is still with reduced motion or data saving.

Classes and tokens
- `st-btn` with `--wa`, `--ink`, `--cream`, `--line`, `--small`; `st-actions` (button row); `st-link`;
  `st-lead`; `st-note`; `st-wrap`; `st-grid` (12 columns, 4 on phones).
- `--edge`: distance from the page edge to the content, so `margin-right: calc(-1 * var(--edge))` runs a
  plane off the page. `--hang`: how far a straddling picture hangs (96px, 40px on phones); the next
  section adds it to its top padding.
- Motion: `data-reveal` rises, `wipe` on `Photo`, `--i` for a small stagger. Never above the fold.

Colours changed from section 2 to pass AA: `--red` is `#B9432A`, `--leaf` is `#2A7D4F`, `--leaf-deep` is
`#216440`. `--mark` (`#D6543A`) is the underscore on dark fields and is never used for text.
