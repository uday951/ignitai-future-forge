/*
 * Open roles shown on /careers. Leave empty when nothing is open: the page then shows
 * an invitation to send a CV instead. Only list positions that are genuinely open.
 */
export interface Position {
  slug: string;
  title: string;
  type: "Full-time" | "Part-time" | "Internship" | "Contract";
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const positions: Position[] = [];

export const careersEmail = "ignivance@zohomail.in";
