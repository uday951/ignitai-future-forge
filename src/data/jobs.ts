/*
 * Job and internship links shown on https://ignivance.in/jobs/
 *
 * The page is not in the menu, footer or sitemap. People reach it only from links you share.
 *
 * DAILY UPDATE: add new jobs at the TOP of the list, then commit and push to main.
 * Render rebuilds the site in about a minute. If you make a typo here the build fails
 * and the old version of the site stays live, so nothing breaks for visitors.
 *
 * Fields:
 *   id        unique short name, letters, numbers and dashes only, e.g. "tcs-nqt-2026"
 *   title     the role, e.g. "Software Engineer Trainee"
 *   company   e.g. "TCS"
 *   category  "Job" | "Internship" | "Off-campus drive" | "Government job"
 *   location  e.g. "Hyderabad", "Bengaluru / Remote", "Pan India"
 *   batch     who can apply, e.g. "2025, 2026 B.Tech / MCA"  (optional)
 *   salary    e.g. "₹4.5 LPA" or "₹25,000/month"            (optional)
 *   lastDate  last date to apply as "YYYY-MM-DD" (optional). After this date the job hides itself.
 *   posted    the day you add it, "YYYY-MM-DD"
 *   applyLink the official apply page (copy it from the company careers site)
 *   note      one short line of your own advice (optional)
 *
 * Example to copy:
 *
 *   {
 *     id: "example-sde-2026",
 *     title: "Software Development Engineer",
 *     company: "Example Corp",
 *     category: "Job",
 *     location: "Hyderabad",
 *     batch: "2025, 2026 B.Tech / B.E.",
 *     salary: "₹8 LPA",
 *     lastDate: "2026-12-31",
 *     posted: "2026-12-05",
 *     applyLink: "https://careers.example.com/job/123",
 *     note: "Online test has aptitude and two coding questions.",
 *   },
 */

export type JobCategory = "Job" | "Internship" | "Off-campus drive" | "Government job";

export interface JobLink {
  id: string;
  title: string;
  company: string;
  category: JobCategory;
  location: string;
  batch?: string;
  salary?: string;
  lastDate?: string;
  posted: string;
  applyLink: string;
  note?: string;
}

export const jobs: JobLink[] = [
  // Add new jobs here, newest first.
];

export const jobCategories: JobCategory[] = ["Job", "Internship", "Off-campus drive", "Government job"];

/* Google AdSense publisher id. Ads load only on the /jobs/ page. */
export const adsenseClient = "ca-pub-1535611501402179";
