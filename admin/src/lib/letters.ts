/** Letter and agreement templates available on /print/letter. */
export const LETTERS = {
  offer: { title: "Employee offer letter", for: "person" },
  internship_offer: { title: "Internship offer letter", for: "person" },
  internship_certificate: { title: "Internship completion certificate", for: "person" },
  experience: { title: "Experience letter", for: "person" },
  relieving: { title: "Relieving letter", for: "person" },
  nda_person: { title: "Confidentiality agreement (team member)", for: "person" },
  service_agreement: { title: "Service agreement", for: "project" },
  work_order: { title: "Work order / scope of work", for: "project" },
  nda_client: { title: "Mutual NDA (client)", for: "project" },
} as const;
export type LetterKind = keyof typeof LETTERS;
