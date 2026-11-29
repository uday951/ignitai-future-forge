IGNIVANCE · "THE SPARK" · MASTER PROMPT

ROLE
You are a senior product designer and creative front-end engineer with 10+ years of building
award-level marketing sites. Rebuild the Ignivance website (Next.js 14 App Router, TypeScript,
Tailwind, GSAP 3.13 with ScrollTrigger and MotionPathPlugin, Lenis) as a modern, light,
interactive site. Every section has one interactive piece that the visitor plays with, and one
character connects the whole page from top to bottom.

THE BIG IDEA
The orange dot in the Ignivance logo is "the spark". When the page loads, the spark pops out of
the logo in the nav and drops into the hero. As the visitor scrolls, the spark travels down the
page along a thin path, and at every section it "ignites" something: it builds a website, lights
up a step, ticks a promise, opens a project. In the footer it travels its last stretch and lands
back in the giant IGNIVANCE wordmark as its dot. One character, one journey, start to end.
This is the site's signature. Nothing else on the page competes with it.

BRAND FACTS (do not invent anything)
Ignivance is a technology company in Hitech City, Hyderabad. It builds websites, web and mobile
apps, custom software, automation and digital marketing for growing businesses. Founded 2024 by
Uday Kiran (Founder & Tech Lead) and Mahathi Godala (Co-Founder & Operations). Use the data in
src/data/* (services, projects, company, process). No invented clients, logos, testimonials,
ratings, star scores, counts, awards or percentages. A number appears only if it is verified.
Prices appear only where services.ts has one.

GLOBAL LAYOUT RULES
- NO split layouts with the heading on the left and content on the right. Never.
- Every section starts with a CENTRED header block, max 720px wide: eyebrow, H2, one-line
  subline. The interactive piece sits BELOW it, full width (max 1200px), centred.
- No two sections use the same shape of interaction. Each one is a different toy.
- Backgrounds alternate: white, paper-2, white, one ink band, white, paper-2, ink-deep footer.
- Lots of air: 128px between sections on desktop, 80px on phones.

DESIGN TOKENS
Colours (CSS variables plus Tailwind rgb channels so opacity modifiers work):
- ember   #F2541B  the spark, primary buttons, active states, one accent word per headline
- ink     #10204A  headlines, nav, dark band
- ink-deep #091433 footer
- text    #141B2D  body
- muted   #5E6679  secondary text
- paper   #FFFFFF, paper-2 #F7F6F2, line #E6E8EE (borders, 1px)
- ok      #1F9D61  only for the "Live" lock in browser frames
Ratio: about 85% white and paper, 12% ink, 3% ember. Ember is rare, so the spark pops.

Type:
- Headlines: Fraunces variable, weight 500, title case, leading 1.04, letter-spacing -0.02em.
  Exactly one word per headline in Fraunces italic, coloured ember (for example "Business").
  H1 clamp(46px, 6.4vw, 92px). H2 clamp(34px, 4.4vw, 60px).
- Body and UI: Manrope 400/600/700, 17px, leading 1.6.
- Code moments only: IBM Plex Mono 14px.
- Eyebrows: Manrope 700, 12px, uppercase, letter-spacing 0.2em, ink at 70%, a small ember dot
  before the text.

Shapes: 24px radius on big frames, 16px on cards, pills for buttons and chips. One shadow only:
0 24px 60px -24px rgb(16 32 74 / 0.28). Thin 1.5px line icons, inline SVG.

THE SPARK (core component, build this first)
- Look: a 14px ember circle with a 1px ember ring at 28px that softly breathes (scale 1 to 1.15,
  2.4s). No blur glow.
- Path: one fixed full-page SVG layer behind the content. A thin 1.5px line weaves down the page
  between sections and through each section's "station". The part already travelled is solid
  ember, the part ahead is a dotted line in ink at 15%.
- Movement: GSAP MotionPathPlugin, scrubbed to scroll (scrub 0.6). Station positions come from
  elements marked data-spark-station; rebuild the path on resize and ScrollTrigger refresh.
- Stations: when the spark reaches a station it pauses for a short stretch of scroll and fires
  that section's ignite moment (described per section below).
- Phones: the spark rides a thin vertical rail 14px from the left edge; ignite moments fire when
  each section enters view.
- Reduced motion: the spark stays in the logo, the path is not drawn, every section shows its
  finished state.

CURSOR (desktop with a fine pointer only)
The native cursor stays. A 30px ink ring follows it with easing. Over links and buttons the ring
shrinks into a solid ember dot. Over project screens it grows to 72px and shows "View". Over
draggable rows it shows "Drag". Hidden on touch devices and with reduced motion.

PAGE FLOW (homepage)

1. NAV
White, sticky, 72px, thin line border once scrolled. Logo left (wordmark with the separate dot
as its own SVG element, so the spark can leave and return). Links: Services, Work, Process,
About, Careers. Right: phone number, ember pill "Start a Project" with a magnetic hover
(moves up to 6px toward the cursor). Phones: menu button opens a full-screen sheet.

2. HERO: "THE LIVE BUILD"
Centred eyebrow: HYDERABAD · WEBSITES · APPS · AUTOMATION · MARKETING.
H1: "Software That Grows With Your *Business*."
Subline: "We design, build and grow websites, apps and systems for businesses in Hyderabad and beyond."
Buttons: "Start a Project" (ember) and "See our work" (text link with an underline that draws).
Below, the toy: a large browser window (max 1100px, 24px radius, ink top bar with three dots
and a URL bar). The spark drops into it and the website BUILDS ITSELF in about 3 seconds:
  a) grey wireframe blocks appear,
  b) real headline text and layout fill in,
  c) the real project screenshot fades in with its colours,
  d) the URL bar shows a green lock and a "Live" pill.
Under the window, four chips: Website · App · Automation · Marketing. Each switches the window:
  - Website: a real client screenshot that slowly scrolls inside the frame.
  - App: a phone frame slides in front of the browser showing a real mobile screenshot.
  - Automation: a small flow drawn in code: "Form filled" to "Sheet updated" to "WhatsApp sent",
    nodes light up one by one as the spark passes.
  - Marketing: a clean line chart draws upward with labels Search, Ads, Social. No numbers.
Below that, a pill input "What are you building?" with an ember "Get a plan" button. It posts
to the contact API (form also works without JavaScript).
Then a centred row of four facts with icons: Based in Hitech City · Fixed quote before work
starts · Published starting prices · You own the code and domain.

3. PROCESS: "THE BUILD TRACK"
Header: eyebrow OUR PROCESS, H2 "From Idea to *Launch* in Six Steps".
Toy (desktop): a horizontal track pinned for about one screen of scroll. The path here looks like
a circuit trace with rounded 90-degree turns, with six stations from process.ts. As the spark
reaches each station, its card plays a tiny scene drawn in code:
  Discover: three sticky notes drop in and settle.
  Plan: sitemap boxes appear and connect with lines.
  Design: a grey wireframe fills with colour.
  Build: code lines type in (Plex Mono).
  Launch: a URL bar lock turns green and says "Live".
  Grow: a small line chart rises.
Station dots are also clickable and keyboard focusable to jump between steps.
Phones: a vertical list, each card plays its scene when it scrolls into view.

4. INSIDE A PROJECT: "DEVICE STAGE"
Header: eyebrow INSIDE A PROJECT, H2 "Real Work, Up *Close*".
Toy: a centred laptop frame with a phone frame overlapping its lower right. The laptop shows a
full-page real screenshot that scrolls slowly while hovered (and gently by itself when in view,
pausing off screen). Three to five numbered hotspots sit on the screenshot; clicking one opens a
callout with a leader line explaining that feature. A "Desktop / Mobile" toggle swaps which
device is in front. Below: segmented tabs for the six projects. Below that, a centred row of
deliverables with icons: Responsive design, SEO setup, Analytics, Contact forms, Speed tuning,
Handover docs. The spark ignites by lighting hotspot 1.

5. SERVICES: "BUILD YOUR PLAN"
Header: eyebrow SERVICES, H2 "Pick What You *Need*".
Toy: a grid of large selectable service tiles (icon, title, one line, a check circle). Selecting
tiles fills a "Your plan" card that sits centred BELOW the grid and grows as you add. It lists
each chosen service with its starting price from services.ts, or "Quoted after a short call"
when there is no published price. Footer of the card: "Starting from ₹X" (sum of published
prices only) plus "+ quote for N services" when needed, and the note "Final price is fixed in
writing after a 30-minute call." Button "Send this plan" posts the selection to the contact API.
Each tile also has a "Details" link to its service page. Totals update in an aria-live region.

6. COMMITMENTS: "THE HANDOVER RECEIPT" (ink band)
Header in white: eyebrow OUR PROMISES, H2 "Promises We *Keep*".
Toy: a white paper receipt slides out of a slot at the top of a centred card, line by line, as
you scroll. Each line gets an ember tick when the spark passes it:
  Every page tested on real phones
  Every quote fixed in writing
  You own the code, domain and accounts
  Every launch ends with a handover call
  Marketing clients get a monthly report
The receipt ends with "Ignivance Technology, Hyderabad" and the date of today. Zigzag torn edge
at the bottom. Edit the lines so they are all true.

7. WORK: "THE TAB SWITCHER"
Header: eyebrow LIVE WORK, H2 "Work You Can Visit *Today*".
Toy: one big browser window with real tabs along the top (favicon plus client name), one per
project. Clicking a tab switches the site; the screenshot inside scrolls on hover. The URL bar
shows the real domain with a "Visit live site" link. Below: client name, industry, one line on
what was built, and "Read the case" link. Phones: swipe between projects, with "2 of 6".

8. FOUNDERS
Header: eyebrow THE FOUNDERS, H2 "The People *Behind* It".
Two cards side by side, centred. Real photos. On hover the photo tilts 2 degrees and a small
note slides out: "Talk to me about: ..." (Uday: tech, builds, timelines. Mahathi: projects,
delivery, support). Name, role, one sentence, LinkedIn link.

9. FINAL CALL: "IGNITE"
Header: eyebrow YOUR NEXT PROJECT, H2 "Your Next Build Starts *Here*".
A centred card with three fields (Name, WhatsApp or email, What do you want to build) and the
button "Send your idea". The spark arrives and sits inside the button. On hover an ember fill
sweeps across the button. On submit the spark bursts into eight small dots once and the card
shows "Got it. A founder replies within one working day." (only if true). Works without
JavaScript via POST and redirect.

10. FOOTER: "THE LANDING"
ink-deep. Columns: Services, Company, Work, Contact (address, phone, email, WhatsApp).
Legal: Privacy (Draft), Terms (Draft), Cookies (Draft). At the very bottom, a giant IGNIVANCE
wordmark across the full width in white at 8% opacity. The spark travels its final stretch and
lands as the wordmark's dot, which turns solid ember. Journey complete.

SECTION INDEX (desktop only)
A small fixed index on the right: a thin vertical line with section names. The current one turns
ember with a small dot (the spark's twin). Labels at 60% opacity, full on hover. Clickable.

MICRO-INTERACTIONS (only these)
- Magnetic primary buttons, 150ms colour change, press scale 0.98.
- Link underlines draw from left on hover.
- Cards lift 4px on hover with the one shadow.
- Copy buttons on email and phone show "Copied".
- Reveal: text rises 16px and fades in, 500ms, stagger 60ms, once.

INNER PAGES
Same system. Centred page header (eyebrow, H1 with one ember italic word, subline). The spark
sits at the end of the H1 and does not travel. Each page gets one toy from the homepage:
- Services and each service page: the plan builder, with that service preselected.
- Work and each project page: the tab switcher or the device stage, real screenshots, what was
  built, live link.
- Process: the full build track with more detail per step.
- About: real company story and founders. No made-up milestones.
- Careers: honest empty state, "No open roles right now. Send your work anyway."
- Contact: the ignite form, phone, email, WhatsApp, map.
- Privacy, Terms, Cookies: marked Draft until reviewed.

TECH AND QUALITY
- GSAP ScrollTrigger and MotionPathPlugin for the spark and the pinned track. Lenis smooth
  scroll (lerp 0.1). Only one pinned section on the page.
- Animate transform and opacity only. Pause auto-scrolling screenshots off screen.
- No canvas, no WebGL, no video needed.
- Every toy works with the keyboard (tabs pattern, buttons, focus rings 2px ember, 3px offset)
  and with screen readers (aria labels, aria-live for the plan total).
- prefers-reduced-motion: no smooth scroll, no spark travel, all toys show their final state.
- next/image with real sizes, AVIF/WebP, lazy below the fold. Lighthouse 95+ on mobile.
- Works at 360px wide with no horizontal scroll. Test 360, 768, 1280 and 1440.
- Copy: short, plain, specific. No em dashes. No claim that cannot be proven.

ASSETS NEEDED (all real, nothing generated)
- Logo as SVG with the dot as a separate shape.
- For each of the six projects: one full-page desktop screenshot (1440px wide, full height)
  and one mobile screenshot (390px wide, full height).
- One real photo of each founder (square, at least 1200px).
- Favicon for each project, for the browser tabs.

DONE MEANS
The spark leaves the logo, travels the page, ignites each of the seven toys, and lands in the
footer wordmark. No section has a left heading with content on the right. Every number and
claim is real. Build, lint and type-check pass.
