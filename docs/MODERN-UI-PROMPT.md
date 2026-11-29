# Ignivance: modern UI master prompt

Built on the design system of meghana-travels-uiux.vercel.app, adapted to Ignivance.

---

You are a senior product designer and front-end engineer. Redesign the Ignivance website
(Next.js 14 App Router, TypeScript, Tailwind, Lenis already installed) as a clean, modern, light
site. Calm white pages, one confident dark colour, one warm action colour, big serif headlines,
real photos and real screenshots, and a single signature line graphic that draws as you scroll.
It should feel like a well-made product site, not a concept piece. No 3D, no particles, no glow,
no glassmorphism, no gradients on text, no scenery illustrations.

## Brand

Ignivance is a technology company in Hyderabad (Hitech City). It builds websites, web and
mobile apps, automation, and digital marketing for growing businesses. Founded 2024 by
Uday Kiran and Mahathi Godala. Use the existing data in `src/data/*` (services, projects,
company, process). Do not invent clients, logos, testimonials, ratings, counts or awards.
Where a number is not verified, leave the slot out entirely.

## Design system

Colours (define as CSS variables and Tailwind rgb channels):
- `ink` #12234A: headlines, nav text, dark bands
- `ink-deep` #0A1633: footer and the darkest band
- `text` #141B2D body, `muted` #5B6478 secondary text
- `paper` #FFFFFF main background, `paper-2` #F8F7F4 and `paper-3` #F4F1EA alternate sections,
  `mist` #DCE3F0 light blue panels and the path track
- `ember` #D9452B: the one action colour. Primary buttons, the path's centre line, active states.
- `amber` #F5A524: highlight only. The underline flourish under a headline word, small markers.
  Never use amber for text on white.
Ratio: about 80% paper, 15% ink, 5% ember and amber together.

Type:
- Headlines: Fraunces (variable, weights 500 to 600, opsz high), title case, tight leading 1.05,
  centred on landing sections. H1 clamp(44px, 6vw, 84px), H2 clamp(34px, 4.4vw, 60px).
- Body and UI: Manrope 400/600/700, 17px body, 1.6 leading.
- Eyebrows: Manrope 600, 12px, letter-spacing 0.18em, uppercase, colour `ink` at 70%,
  separated with middle dots, e.g. WEBSITES · APPS · AUTOMATION · MARKETING.

Shape and space:
- Radius 28px on hero photo and big cards, 16px on cards, full pills for buttons and chips.
- Max content width 1200px, hero photo up to 1320px. Section padding 120px desktop, 72px phone.
- Shadows: one soft shadow only, `0 20px 50px -20px rgb(18 35 74 / 0.25)`, used on floating cards.
- Icons: thin 1.5px line icons in `ink`, drawn as inline SVG (no icon library look).

## Signature element: the build path

One continuous road-like line runs down the whole homepage: a 28px `ink` stroke with a dashed
`ember` centre line (like a road marking). It curves gently between sections and draws itself as
the visitor scrolls (SVG stroke-dashoffset tied to scroll, via Lenis scroll progress). A small
marker (a cursor arrow in ember) travels along it at the current scroll point. Where the path passes
a process stage it has a node: a white circle with an ink ring and a label (Discover, Plan, Design,
Build, Launch, Grow, from `process.ts`). The path ends in the footer, curling into a loop around
the contact details. On phones the path becomes a thin vertical line on the left edge with the
same nodes. With reduced motion, the path is shown fully drawn and the marker is hidden.

## Page flow (homepage)

1. **Nav.** White, sticky, 72px. Logo left; centre links Services, Projects, Process, About,
   Careers; right: phone number as text, an ember pill "Start a Project", and a menu button on
   tablets and phones. On scroll the nav gains a 1px `mist` bottom border, nothing more.

2. **Hero.** Centred eyebrow (HYDERABAD · WEBSITES · APPS · AUTOMATION). Centred Fraunces H1,
   for example "Software That Grows With Your Business." The final full stop gets a short amber
   brush underline that draws in once on load. One-line subline in `muted`. Below it, a large
   rounded photo (28px radius, 16:7 on desktop, 4:5 on phones): a real photo of the team at work
   or a real laptop showing a live client site. Overlapping the bottom edge of the photo, a white
   floating card: **the project starter.** Tabs: Website, App, Automation, Marketing. Fields:
   "What are you building?" (short text), "Budget" (select with real starting prices from
   services.ts where they exist), "When do you need it?" (select). Ember button "Get a Plan".
   It submits to the existing contact API by POST and carries the answers to /contact.

3. **Quick chips and facts strip.** Under the card, a row of pill chips for the most asked
   services (link to each service page). Then a quiet strip of four facts with line icons, only
   verified ones: Based in Hitech City, Hyderabad · Fixed quotes before work starts · Prices
   published for 3 services · You own the code. Edit to whatever is true.

4. **The path begins: "Every Project Follows the Same Road."** The build path starts here and
   draws through six process nodes, each with a two-line explanation that fades in beside it.

5. **Inside a project.** Eyebrow INSIDE A PROJECT. Centred H2 "See What You Actually Get."
   Then a full-width rounded real screenshot of a delivered project with 3 to 5 hotspot dots
   (white dot, ink ring, gentle pulse once when in view). Hovering or tapping a dot opens a small
   card that explains that feature. Below, segmented tabs to switch between projects
   (the six in projects.ts). Under that, a row of deliverables with line icons: Responsive
   design, SEO setup, Analytics, Contact forms, Speed tuning, Handover docs.

6. **Services.** On `paper-2`. Centred H2 "What We Build." A clean 3-column grid of service cards
   (title, one line, "From ₹..." only if the price exists, arrow link). Hover: card lifts 4px and
   the arrow slides right. Nothing else moves.

7. **Commitments band.** A full-width `ink` rounded panel. Four items, each with a semicircle
   gauge drawn in amber on a faint track that fills when scrolled into view, an icon in the gauge
   and a short label. Use them for commitments, not fake stats: "Every page" tested on phones,
   "Every quote" fixed in writing, "Every launch" with a handover call, "Every month" a report for
   marketing clients. Use real numbers only if they are verified.

8. **Projects carousel.** Eyebrow LIVE WORK. H2 "Work You Can Visit Today." A horizontal carousel
   of real screenshots in rounded frames with client name, industry and a "Visit site" link.
   Prev and next round buttons with "Slide 2 of 6". Drag and swipe supported.

9. **Founders.** Short and human: two real photos, names, roles, one sentence each, LinkedIn
   links. No quotes attributed to clients.

10. **Final call to action.** Eyebrow YOUR NEXT PROJECT. H2 "Your Next Build Starts Here."
    Subline "Tell us what you need. We reply within one working day." (only if true).
    The project starter card appears again, full width.

11. **Footer.** `ink-deep`. The build path ends here in a loop. Columns: Company, Services,
    Projects, Legal. Address, phone, email, WhatsApp and a "Start a Project" pill. Legal links
    to Privacy, Terms and Cookies, each marked as draft until reviewed.

Right-side section dots: a fixed vertical list of small dots on desktop (one per section),
the active one becomes an ember pill, labels show on hover. Hidden on phones.

## Inner pages

Same system, simpler. Each page: centred eyebrow and Fraunces H1, a short subline, a rounded
real image or screenshot, then content in white and `paper-2` bands. Services detail, project
detail (real screenshots, what was built, link to the live site), About, Process (the build path
as the page's spine), Careers (honest empty state if no openings), Contact (the project starter
as the main form plus phone, email, WhatsApp and map), Privacy, Terms, Cookies (marked draft).

## Motion rules

- Lenis smooth scroll, light (lerp 0.1). No scroll hijacking, no pinned sections longer than
  one screen.
- Reveal: elements rise 16px and fade in, 500ms, ease-out, stagger 60ms. Once only.
- The only scroll-scrubbed effects are the build path and the gauges.
- Buttons: 150ms colour change, pressed state scales to 0.98.
- `prefers-reduced-motion`: no smooth scroll, no reveals, path fully drawn, gauges full.

## Quality bar

- Lighthouse 95+ on mobile for performance, accessibility, best practices and SEO.
- Text contrast AA or better. Visible focus rings (2px ember outline, 3px offset).
- All forms work without JavaScript (POST to the API, redirect back with a message).
- Images via next/image with real width and height, AVIF/WebP, lazy below the fold.
- Every page works at 360px wide with no horizontal scroll.
- Copy: short, plain, specific. No em dashes. No claims that cannot be proven.
