import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  buildJrsFormEmail,
  type JrsFormData,
} from "@/lib/emailTemplates/jrsFormEmail";

// Nodemailer needs the Node.js runtime (not edge). On Netlify this route is
// deployed as a Node serverless function by the Next.js runtime plugin.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_TYPES = new Set(["contact", "supply-inquiry", "newsletter"]);

const MAX_BODY_BYTES = 25_000;

// Per-type required-field rules. Each inner array is an OR group: at least one
// key in the group must have a value.
const REQUIRED: Record<string, string[][]> = {
  contact: [["fullName"], ["phone", "email"]],
  "supply-inquiry": [["fullName"], ["phone", "email"]],
};

function hasValue(v: unknown): boolean {
  return v !== undefined && v !== null && String(v).trim() !== "";
}

function fail(message: string, status: number) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

export async function POST(req: Request) {
  // Read raw body first so we can enforce a size cap before parsing.
  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return fail("invalid_request", 400);
  }
  if (raw.length > MAX_BODY_BYTES) {
    return fail("payload_too_large", 413);
  }

  let data: JrsFormData;
  try {
    data = JSON.parse(raw);
  } catch {
    return fail("invalid_json", 400);
  }
  if (typeof data !== "object" || data === null) {
    return fail("invalid_payload", 400);
  }

  // Honeypot: bots fill this hidden field. Silently accept without sending.
  if (hasValue((data as Record<string, unknown>).companyWebsite)) {
    return NextResponse.json({ ok: true });
  }

  const formType = String(data.formType ?? "").toLowerCase();
  if (!ALLOWED_TYPES.has(formType)) {
    return fail("invalid_form_type", 400);
  }

  // Server-side required-field validation.
  const rules = REQUIRED[formType];
  if (rules) {
    for (const group of rules) {
      if (!group.some((key) => hasValue((data as Record<string, unknown>)[key]))) {
        return fail("missing_required_fields", 422);
      }
    }
  }

  const { subject, html, text } = buildJrsFormEmail({ ...data, formType });

  // Reply directly to the person who submitted, when we have their address.
  const replyTo = (hasValue(data.email) && String(data.email)) || undefined;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 465),
      secure: String(process.env.SMTP_SECURE ?? "true") === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from:
        process.env.MAIL_FROM ||
        `Jupiter Research Services Website <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO || "projects@jrsllc.com",
      replyTo,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    // Log only a safe technical message — never the submission contents.
    console.error(
      `[forms/submit] email send failed for "${formType}":`,
      err instanceof Error ? err.message : "unknown error",
    );
    return fail("send_failed", 502);
  }
}
