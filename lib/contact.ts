/** Shared by the Connect form (browser) and /api/contact (server). */

export type Enquiry = {
  idea: string;
  who: string | null;
  stage: string | null;
  when: string | null;
  source: string | null;
  name: string;
  email: string;
};

export type EnquiryError = "idea" | "name" | "email";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LIMITS = { idea: 5000, name: 200, email: 320, option: 100 };

/** Returns the first problem with the enquiry, or null when it can be sent. */
export function checkEnquiry(e: Pick<Enquiry, "idea" | "name" | "email">): EnquiryError | null {
  if (!e.idea.trim()) return "idea";
  if (!e.name.trim()) return "name";
  if (!EMAIL.test(e.email.trim())) return "email";
  return null;
}
