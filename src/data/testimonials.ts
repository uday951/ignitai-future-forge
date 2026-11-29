/*
 * Client testimonials. The homepage section stays hidden while this list is empty.
 * Only add real quotes, with the client's written permission, a real name and company.
 */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  projectSlug?: string;
  /** Optional approved photo or logo path in /public */
  image?: string;
}

export const testimonials: Testimonial[] = [];
