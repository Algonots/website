/** Shared by the Connect form (browser) and /api/contact (server). */

export type Enquiry = {
  who: string | null;
  stage: string | null;
  idea: string;
  when: string | null;
  name: string;
  email: string;
  phone: string;
  source: string | null;
};

/** Which fields are wrong: left empty (`missing`) or filled in wrongly (`format`). */
export type EnquiryErrors = Partial<Record<"who" | "stage" | "idea" | "name" | "email" | "phone", "missing" | "format">>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

export const LIMITS = { idea: 5000, name: 200, email: 320, phone: 30, option: 100 };

/** Every problem with the enquiry; an empty object means it can be sent. */
export function checkEnquiry(e: Enquiry): EnquiryErrors {
  const out: EnquiryErrors = {};
  if (!e.who) out.who = "missing";
  if (!e.stage) out.stage = "missing";
  if (!e.idea.trim()) out.idea = "missing";
  if (!e.name.trim()) out.name = "missing";
  const email = e.email.trim();
  if (!email) out.email = "missing";
  else if (!EMAIL.test(email)) out.email = "format";
  const phone = e.phone.trim();
  if (phone && !PHONE.test(phone)) out.phone = "format";
  return out;
}
