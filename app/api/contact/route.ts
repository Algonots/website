import { checkEnquiry, LIMITS, type Enquiry } from "@/lib/contact";

/**
 * Receives the Connect form, emails it to the team through Resend
 * (https://resend.com) and adds a row to a Google Sheet. Either one is enough:
 * the visitor sees "Thanks" if the email or the sheet row went through.
 *
 * Environment variables:
 *   RESEND_API_KEY      for the email
 *   CONTACT_TO_EMAIL    where enquiries go (default akshaya@algonots.com)
 *   CONTACT_FROM_EMAIL  sender; must be on a domain verified in Resend
 *                       (default "Algonots website <onboarding@resend.dev>",
 *                       which only delivers to the Resend account's own email)
 *   SHEET_WEBHOOK_URL   for the sheet: the Google Apps Script web app URL
 *   SHEET_SECRET        shared secret; must match SECRET in the Apps Script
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

  const [emailed, saved] = await Promise.all([sendEmail(enquiry), saveToSheet(enquiry)]);
  if (!emailed && !saved) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}

/** Emails the enquiry through Resend. Returns false if it is not set up or fails. */
async function sendEmail(enquiry: Enquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; no email sent.");
    return false;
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

  try {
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
      return false;
    }
    return true;
  } catch (err) {
    console.error("[contact] Could not reach Resend:", err);
    return false;
  }
}

/** Adds the enquiry as a row in the Google Sheet. Returns false if it is not set up or fails. */
async function saveToSheet(enquiry: Enquiry): Promise<boolean> {
  const url = process.env.SHEET_WEBHOOK_URL;
  const secret = process.env.SHEET_SECRET;
  if (!url || !secret) {
    console.error("[contact] SHEET_WEBHOOK_URL or SHEET_SECRET is not set; nothing saved to the sheet.");
    return false;
  }
  try {
    // Apps Script answers with a redirect to the script's output; fetch follows it.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, ...enquiry }),
      signal: AbortSignal.timeout(8000),
    });
    const reply = (await res.text().catch(() => "")).trim();
    if (!res.ok || reply !== "ok") {
      console.error("[contact] The sheet did not accept the row:", res.status, reply.slice(0, 200));
      return false;
    }
    return true;
  } catch (err) {
    console.error("[contact] Could not reach the sheet:", err);
    return false;
  }
}
