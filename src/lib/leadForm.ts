/**
 * Opens the site-wide enquiry form (LeadCapturePopup) on demand.
 *
 * The popup is mounted once in App.tsx; anything that wants to show it —
 * every "Book a Demo" button, via BookDemoLink — dispatches this window
 * event instead of mounting its own copy of the form.
 */
export const OPEN_LEAD_FORM_EVENT = "vasool:open-lead-form";

export type LeadFormReason = "demo";

export function openLeadForm(reason: LeadFormReason = "demo"): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<LeadFormReason>(OPEN_LEAD_FORM_EVENT, { detail: reason }));
}
