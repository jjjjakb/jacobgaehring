import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";
import { getSettings } from "@/lib/content";

export const runtime = "nodejs";

const MIN_FILL_MS = 2500; // reject submissions faster than a human could fill the form

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
  }

  const data = parsed.data;

  // Spam protection: honeypot must be empty
  if (data.website) {
    return NextResponse.json({ ok: true }); // silently accept to avoid tipping off bots
  }
  // Time-trap: too-fast submissions are likely bots
  if (data.ts) {
    const elapsed = Date.now() - Number(data.ts);
    if (Number.isFinite(elapsed) && elapsed < MIN_FILL_MS) {
      return NextResponse.json({ ok: true });
    }
  }

  const to = process.env.CONTACT_TO_EMAIL ?? getSettings().email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "site@jacobgaehring.com";
  const subject = `Project inquiry — ${data.name}${data.company ? ` (${data.company})` : ""}`;

  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.company ? `Company: ${data.company}` : null,
    `Services: ${data.services.length ? data.services.join(", ") : "—"}`,
    data.budget ? `Budget: ${data.budget}` : null,
    data.timing ? `Timing: ${data.timing}` : null,
    data.referral ? `Referral: ${data.referral}` : null,
    "",
    "What they're trying to accomplish:",
    data.goal,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <h2>New project inquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    ${data.company ? `<p><strong>Company:</strong> ${escapeHtml(data.company)}</p>` : ""}
    <p><strong>Services:</strong> ${data.services.length ? escapeHtml(data.services.join(", ")) : "—"}</p>
    ${data.budget ? `<p><strong>Budget:</strong> ${escapeHtml(data.budget)}</p>` : ""}
    ${data.timing ? `<p><strong>Timing:</strong> ${escapeHtml(data.timing)}</p>` : ""}
    ${data.referral ? `<p><strong>Referral:</strong> ${escapeHtml(data.referral)}</p>` : ""}
    <p><strong>Goal:</strong></p>
    <p>${escapeHtml(data.goal).replace(/\n/g, "<br/>")}</p>
  `;

  // Delivery: prefer Resend; fall back to logging if no provider configured.
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from,
        to,
        reply_to: data.email,
        subject,
        text,
        html,
      });
      if (error) {
        console.error("Resend error:", error);
        return NextResponse.json({ error: "Failed to send." }, { status: 502 });
      }
      return NextResponse.json({ ok: true });
    } catch (e) {
      console.error("Send error:", e);
      return NextResponse.json({ error: "Failed to send." }, { status: 502 });
    }
  }

  // No provider configured — log so the message isn't lost and report success in dev.
  console.warn("RESEND_API_KEY not set; logging inquiry instead of sending email.");
  console.log("---- PROJECT INQUIRY ----\n" + text + "\n-------------------------");
  return NextResponse.json({ ok: true, delivered: "logged" });
}
