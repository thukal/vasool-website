import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { CONTACT_PHONE_HREF } from "@/lib/contact";
import { openLeadForm } from "@/lib/leadForm";
import { trackMetaEvent } from "@/lib/analytics";

/**
 * Wrapper for every "Book a Demo" button: opens the enquiry form popup
 * (the same LeadCapturePopup that auto-shows after scrolling) instead of
 * dialling. The tel: href stays as a fallback for no-JS / prerendered HTML
 * and for modified clicks; `data-book-demo` tells App.tsx's delegated
 * click tracker not to log it as a phone "Contact".
 */
const BookDemoLink = ({ onClick, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    trackMetaEvent("Contact", { content_name: "demo_form", content_category: "contact_cta" });
    openLeadForm("demo");
  };

  return (
    <a href={CONTACT_PHONE_HREF} data-book-demo="" {...rest} onClick={handleClick}>
      {children}
    </a>
  );
};

export default BookDemoLink;
