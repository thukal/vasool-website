/**
 * Genuine, verified customer testimonials — kept deliberately separate from the
 * customer-name showcase (src/data/customers.ts).
 *
 * Nothing is generated from customer names. Only add an entry once the
 * customer has actually given and approved the feedback. No UI renders this
 * yet; when one does, it should render nothing while the list is empty.
 */
export interface Testimonial {
  customerName: string;
  companyName: string;
  /** The customer's own, verified words. */
  feedback: string;
  /** 1–5, only when the customer actually gave one. */
  rating?: number;
  /** /testimonials/… path, only with the customer's permission. */
  photo?: string;
  /** Video URL, optional. */
  videoUrl?: string;
}

export const TESTIMONIALS: readonly Testimonial[] = [];
