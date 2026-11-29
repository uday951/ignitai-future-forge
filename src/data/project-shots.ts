/*
 * Real full-page screenshots of live client sites (captured 2026-11-29), used by the homepage
 * device stage and tab switcher and by project pages.
 * Desktop images are 1200px wide; hotspot y is in pixels of that image, x is percent of its width.
 * Hotspot text describes only what is visible on the live site.
 * Grand Diva and Sri Sai Deekshitha are missing because their sites returned SSL errors on capture.
 */
import sizes from "./screenshot-sizes.json";

export interface Hotspot {
  x: number;
  y: number;
  title: string;
  text: string;
}

export interface ProjectShots {
  slug: string;
  domain: string;
  desktop: { src: string; w: number; h: number };
  mobile: { src: string; w: number; h: number };
  hotspots: Hotspot[];
}

const s = sizes as Record<string, number[]>;
const shot = (slug: string, kind: "desktop" | "mobile") => ({
  src: `/screenshots/${slug}-${kind}.webp`,
  w: s[`${slug}-${kind}`][0],
  h: s[`${slug}-${kind}`][1],
});

export const projectShots: ProjectShots[] = [
  {
    slug: "pooja-sounds",
    domain: "poojasounds.in",
    desktop: shot("pooja-sounds", "desktop"),
    mobile: shot("pooja-sounds", "mobile"),
    hotspots: [
      { x: 62, y: 300, title: "Real event photography", text: "Full-width photos of real event setups fill the first screen." },
      { x: 20, y: 698, title: "Two clear next steps", text: "Separate buttons for planning an event and viewing past work." },
      { x: 86, y: 33, title: "WhatsApp and quote, always there", text: "Both buttons stay in the header on every page." },
      { x: 48, y: 33, title: "Simple navigation", text: "Services, events, past work and the founder, each one click away." },
    ],
  },
  {
    slug: "best-ambulance-service",
    domain: "bestambulance.in",
    desktop: shot("best-ambulance-service", "desktop"),
    mobile: shot("best-ambulance-service", "mobile"),
    hotspots: [
      { x: 15, y: 692, title: "Call first", text: "Call and WhatsApp buttons sit in the first screen." },
      { x: 18, y: 184, title: "Local, live greeting", text: "Shows the current Hyderabad time to signal 24x7 availability." },
      { x: 45, y: 31, title: "Pages for every question", text: "Services, coverage areas, the fleet and a blog." },
      { x: 87, y: 31, title: "Number in the header", text: "The phone number is one tap away on every page." },
    ],
  },
  {
    slug: "outstation-ambulance",
    domain: "outstationambulance.in",
    desktop: shot("outstation-ambulance", "desktop"),
    mobile: shot("outstation-ambulance", "mobile"),
    hotspots: [
      { x: 73, y: 450, title: "Journey planner", text: "Pickup city, destination and ambulance type in one card." },
      { x: 86, y: 66, title: "Call button everywhere", text: "In the top bar, the header and the first screen." },
      { x: 54, y: 66, title: "Routes and service areas", text: "Separate pages for services, routes, areas and FAQs." },
      { x: 96, y: 686, title: "Floating call and WhatsApp", text: "Both stay on screen while the visitor scrolls." },
    ],
  },
  {
    slug: "dead-body-freezer-box-hyderabad",
    domain: "deadbodyfreezerboxhyd.in",
    desktop: shot("dead-body-freezer-box-hyderabad", "desktop"),
    mobile: shot("dead-body-freezer-box-hyderabad", "mobile"),
    hotspots: [
      { x: 19, y: 656, title: "Call or WhatsApp", text: "Two calm, clear actions right under the headline." },
      { x: 16, y: 17, title: "Open now", text: "The top bar shows the service is open, with the current time." },
      { x: 85, y: 17, title: "Three languages", text: "English, Telugu and Hindi, switchable from the top bar." },
      { x: 84, y: 58, title: "Number in the header", text: "The phone number stays in the header on every page." },
    ],
  },
];

export const getShots = (slug: string) => projectShots.find((p) => p.slug === slug);
