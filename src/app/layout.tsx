import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { constructMetadata, getOrganizationJsonLd, getWebSiteJsonLd } from "@/lib/seo";
import { CursorFollower } from "@/components/layout/CursorFollower";
import { MobileCta } from "@/components/layout/MobileCta";
import { adsenseClient } from "@/data/jobs";


const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

/* One natural grotesque for headlines and text. */
const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  ...constructMetadata({
    title: "Web Development Company in Hyderabad | Ignivance",
    description:
      "Ignivance is a web development company in Hyderabad building websites, e-commerce, mobile apps, custom software, SEO and AI automation for growing businesses.",
    path: "/",
  }),
  /* Verifies the site for Google AdSense. It loads no ads; ads load only on /jobs/. */
  other: { "google-adsense-account": adsenseClient },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks scripting before first paint so intro states don't flash; reverts after 4s if scripts fail. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__motionReady)document.documentElement.classList.remove('js')},4000)",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getOrganizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebSiteJsonLd()) }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <MobileCta />
        <SmoothScroll />
        <CursorFollower />
      </body>
    </html>
  );
}
