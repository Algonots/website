import { checkEnquiry, LIMITS, type Enquiry } from "@/lib/contact";

/**
 * Receives the Connect form and emails it to the team through Resend
 * (https://resend.com). Works the same on Vercel and Netlify.
 *
 * Environment variables:
 *   RESEND_API_KEY      required
 *   CONTACT_TO_EMAIL    where enquiries go (default akshaya@algonots.com)
 *   CONTACT_FROM_EMAIL  sender; must be on a domain verified in Resend
 *                       (default "Algonots website <onboarding@resend.dev>",
 *                       which only delivers to the Resend account's own email)
 */

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
const opt = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim().slice(0, LIMITS.option) : null);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Bots fill the hidden "website" field; pretend it worked and drop it.
  if (str(body.website, 200).trim()) return Response.json({ ok: true });

  const enquiry: Enquiry = {
    who: opt(body.who),
    stage: opt(body.stage),
    idea: str(body.idea, LIMITS.idea).trim(),
    when: opt(body.when),
    name: str(body.name, LIMITS.name).trim(),
    email: str(body.email, LIMITS.email).trim(),
    phone: str(body.phone, LIMITS.phone).trim(),
    source: opt(body.source),
  };
  const problems = checkEnquiry(enquiry);
  if (Object.keys(problems).length) return Response.json({ ok: false, errors: problems }, { status: 422 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; enquiry not sent.");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const to = process.env.CONTACT_TO_EMAIL || "akshaya@algonots.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Algonots website <onboarding@resend.dev>";
  const line = (label: string, value: string | null) => `${label}: ${value ?? "—"}`;
  const text = [
    `New enquiry from ${enquiry.name} <${enquiry.email}>`,
    "",
    "What they're working on:",
    enquiry.idea,
    "",
    line("Who they are", enquiry.who),
    line("Where they are today", enquiry.stage),
    line("When they want to start", enquiry.when),
    line("Phone or WhatsApp", enquiry.phone || null),
    line("How they heard about us", enquiry.source),
    "",
    "We promised a reply within 24 hours.",
    "",
    "Reply to this email to answer them directly.",
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: enquiry.email,
      subject: `New enquiry: ${enquiry.name}${enquiry.who ? ` (${enquiry.who})` : ""}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend rejected the email:", res.status, await res.text().catch(() => ""));
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
