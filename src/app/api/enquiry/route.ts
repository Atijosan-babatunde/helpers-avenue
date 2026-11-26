import { NextResponse } from "next/server";
import { z } from "zod";
import { site } from "@/content/site";

/**
 * Receives website enquiries, checks them, and emails them to the team with Resend.
 * Optionally also records them in HubSpot. Both providers are named in the Privacy Notice.
 *
 * Env: RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM, (optional) HUBSPOT_PRIVATE_APP_TOKEN
 */

const str = (max = 200) => z.string().trim().max(max).optional().default("");

const Enquiry = z
  .object({
    as: z.enum(["support", "family", "professional", "cleaning", "other"]),
    service: str(60),
    area: z.string().trim().min(1).max(80),
    broadNeeds: str(80),
    timescale: str(40),
    funding: str(60),
    propertyType: str(60),
    cleaningType: str(60),
    size: str(200),
    message: str(2000),
    name: z.string().trim().min(1).max(120),
    organisation: str(160),
    role: str(120),
    phone: str(40),
    email: z.union([z.literal(""), z.string().trim().email().max(200)]).optional().default(""),
    contactBy: z.enum(["Phone", "Email"]),
    consent: z.literal("yes"),
    website: str(200), // honeypot
    page: str(200),
  })
  .refine((d) => (d.contactBy === "Phone" ? d.phone.replace(/[^\d]/g, "").length >= 10 : !!d.email), { message: "A way to contact you is required" });

// Simple per-instance rate limit (use Upstash/Vercel KV for multi-region if spam appears).
const hits = new Map<string, { n: number; t: number }>();
const limited = (ip: string) => {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n++;
  return h.n > 5;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const labels: Record<string, string> = { support: "Seeking support", family: "Family", professional: "Professional", cleaning: "Cleaning", other: "Other" };

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const parsed = Enquiry.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Invalid enquiry" }, { status: 422 });
  const d = parsed.data;

  // Bots fill the hidden field. Pretend success so they learn nothing.
  if (d.website) return NextResponse.json({ ok: true });

  const rows: [string, string][] = [
    ["Contacting as", labels[d.as]],
    ["Service", d.as === "cleaning" ? "Specialist Cleaning" : d.service],
    ["Area", d.area],
    ["Broad needs", d.broadNeeds],
    ["Timescale", d.timescale],
    ["Funding route", d.funding],
    ["Property type", d.propertyType],
    ["Cleaning type", d.cleaningType],
    ["Size and scope", d.size],
    ["Message", d.message],
    ["Name", d.name],
    ["Organisation", d.organisation],
    ["Role", d.role],
    ["Phone", d.phone],
    ["Email", d.email],
    ["Best way to reach", d.contactBy],
    ["Sent from page", d.page],
  ].filter(([, v]) => v) as [string, string][];

  const subject = `New ${labels[d.as].toLowerCase()} enquiry: ${d.as === "cleaning" ? "Specialist Cleaning" : d.service || "General"} (${d.area})`;
  const html = `<h2 style="font-family:sans-serif">${esc(subject)}</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#555;vertical-align:top">${esc(k)}</td><td style="padding:6px 12px;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table><p style="font-family:sans-serif;color:#777;font-size:12px">Consent to contact given. Delete after 12 months if this does not lead to support (Privacy Notice).</p>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[enquiry] RESEND_API_KEY not set. Enquiry not emailed:\n" + text);
    return NextResponse.json({ ok: process.env.NODE_ENV !== "production" }, { status: process.env.NODE_ENV === "production" ? 500 : 200 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM ?? `${site.name} website <website@helpersavenue.co.uk>`,
      to: [process.env.ENQUIRY_TO ?? site.email],
      reply_to: d.email || undefined,
      subject,
      html,
      text,
    }),
  });
  if (!res.ok) {
    console.error("[enquiry] Resend error", res.status, await res.text());
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  // Optional: record in HubSpot as a contact with a note. Failure here never blocks the enquiry.
  const hub = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
  if (hub && d.email) {
    const [firstname, ...rest] = d.name.split(" ");
    fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
      method: "POST",
      headers: { Authorization: `Bearer ${hub}`, "Content-Type": "application/json" },
      body: JSON.stringify({ properties: { email: d.email, firstname, lastname: rest.join(" "), phone: d.phone, company: d.organisation, jobtitle: d.role, hs_lead_status: "NEW" } }),
    }).catch((e) => console.error("[enquiry] HubSpot error", e));
  }

  return NextResponse.json({ ok: true });
}
