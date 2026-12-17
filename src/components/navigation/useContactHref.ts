import { usePathname } from "next/navigation";

export const CONTACT_FORM_ANCHOR = "#contact-form";

/** "/contact", or the form anchor when already on the contact page. */
export function useContactHref(href = "/contact") {
  return usePathname() === "/contact" ? CONTACT_FORM_ANCHOR : href;
}
