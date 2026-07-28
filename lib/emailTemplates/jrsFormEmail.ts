// Reusable email builder for Jupiter Research Services website form submissions.
// Returns a subject line plus HTML and plain-text bodies. All user-supplied
// values are HTML-escaped to avoid injection in the HTML body.

export type JrsFormData = Record<string, unknown> & { formType?: string };

export interface BuiltEmail {
  subject: string;
  html: string;
  text: string;
}

const SUBJECTS: Record<string, string> = {
  contact: "New Contact Inquiry — Jupiter Research Services",
  "supply-inquiry": "New Supply Inquiry — Jupiter Research Services",
  newsletter: "New Newsletter Signup — Jupiter Research Services",
};
const FALLBACK_SUBJECT = "New Website Form Submission — Jupiter Research Services";
const SOURCE_SITE = "Jupiter Research Services";

// Human labels for known field keys.
const LABELS: Record<string, string> = {
  fullName: "Full Name",
  email: "Email",
  phone: "Phone",
  company: "Company / Organization",
  inquiryType: "Inquiry Type",
  service: "Service of Interest",
  message: "Message",
  pagePath: "Page Path",
  createdAt: "Submitted At",
};

// Field grouping into readable sections.
const SECTIONS: { title: string; keys: string[] }[] = [
  {
    title: "Contact Details",
    keys: ["fullName", "company", "phone", "email"],
  },
  {
    title: "Inquiry",
    keys: ["inquiryType", "service", "message"],
  },
];

// Keys handled internally and never rendered as data rows.
const INTERNAL_KEYS = new Set([
  "formType",
  "companyWebsite",
  "bot-field",
  "form-name",
]);
const TECH_KEYS = ["pagePath", "createdAt"];

function escapeHtml(input: unknown): string {
  return String(input ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function hasValue(v: unknown): boolean {
  return v !== undefined && v !== null && String(v).trim() !== "";
}

function labelFor(key: string): string {
  return (
    LABELS[key] ??
    key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())
  );
}

export function buildJrsFormEmail(data: JrsFormData): BuiltEmail {
  const formType = String(data.formType ?? "").toLowerCase();
  const subject = SUBJECTS[formType] ?? FALLBACK_SUBJECT;
  const typeLabel = formType
    ? formType.charAt(0).toUpperCase() + formType.slice(1)
    : "Website";

  // Collect rendered keys so leftovers can go into an "Additional Details" block.
  const rendered = new Set<string>([...INTERNAL_KEYS, ...TECH_KEYS]);

  const sectionsHtml: string[] = [];
  const sectionsText: string[] = [];

  for (const section of SECTIONS) {
    const rows = section.keys.filter((k) => hasValue(data[k]));
    rows.forEach((k) => rendered.add(k));
    if (rows.length === 0) continue;

    sectionsHtml.push(
      `<h3 style="margin:24px 0 8px;font:600 14px/1.4 Arial,sans-serif;color:#0c2e4e;">${escapeHtml(
        section.title,
      )}</h3>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        ${rows
          .map(
            (k) => `<tr>
              <td style="padding:6px 12px 6px 0;font:600 13px/1.5 Arial,sans-serif;color:#566573;white-space:nowrap;vertical-align:top;">${escapeHtml(
                labelFor(k),
              )}</td>
              <td style="padding:6px 0;font:400 13px/1.5 Arial,sans-serif;color:#14212e;">${escapeHtml(
                data[k],
              )}</td>
            </tr>`,
          )
          .join("")}
      </table>`,
    );

    sectionsText.push(
      `\n${section.title}\n${"-".repeat(section.title.length)}\n` +
        rows.map((k) => `${labelFor(k)}: ${String(data[k])}`).join("\n"),
    );
  }

  // Any remaining user fields not in a defined section.
  const extraKeys = Object.keys(data).filter(
    (k) => !rendered.has(k) && hasValue(data[k]),
  );
  if (extraKeys.length > 0) {
    sectionsHtml.push(
      `<h3 style="margin:24px 0 8px;font:600 14px/1.4 Arial,sans-serif;color:#0c2e4e;">Additional Details</h3>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        ${extraKeys
          .map(
            (k) => `<tr>
              <td style="padding:6px 12px 6px 0;font:600 13px/1.5 Arial,sans-serif;color:#566573;white-space:nowrap;vertical-align:top;">${escapeHtml(
                labelFor(k),
              )}</td>
              <td style="padding:6px 0;font:400 13px/1.5 Arial,sans-serif;color:#14212e;">${escapeHtml(
                data[k],
              )}</td>
            </tr>`,
          )
          .join("")}
      </table>`,
    );
    sectionsText.push(
      `\nAdditional Details\n------------------\n` +
        extraKeys.map((k) => `${labelFor(k)}: ${String(data[k])}`).join("\n"),
    );
  }

  const techRows = [
    ...TECH_KEYS.filter((k) => hasValue(data[k])).map(
      (k) => [labelFor(k), String(data[k])] as [string, string],
    ),
    ["Source Site", SOURCE_SITE] as [string, string],
  ];

  const html = `<!doctype html>
<html><body style="margin:0;background:#eef4f9;padding:24px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid rgba(12,46,78,.12);">
    <tr>
      <td style="background:linear-gradient(135deg,#0c2e4e,#12557e);padding:24px 28px;">
        <p style="margin:0;font:700 18px/1.3 Arial,sans-serif;color:#ffffff;">Jupiter Research Services</p>
        <p style="margin:4px 0 0;font:400 13px/1.4 Arial,sans-serif;color:#bcd6ea;">Website Form Submission</p>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;">
        <p style="margin:0 0 4px;">
          <span style="display:inline-block;padding:4px 12px;border-radius:999px;background:#eef4f9;color:#0c2e4e;font:700 12px/1 Arial,sans-serif;text-transform:uppercase;letter-spacing:.04em;">Form Type: ${escapeHtml(
            typeLabel,
          )}</span>
        </p>
        ${sectionsHtml.join("\n")}
        <h3 style="margin:24px 0 8px;font:600 14px/1.4 Arial,sans-serif;color:#0c2e4e;">Technical</h3>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${techRows
            .map(
              ([k, v]) => `<tr>
                <td style="padding:6px 12px 6px 0;font:600 13px/1.5 Arial,sans-serif;color:#566573;white-space:nowrap;vertical-align:top;">${escapeHtml(
                  k,
                )}</td>
                <td style="padding:6px 0;font:400 13px/1.5 Arial,sans-serif;color:#14212e;">${escapeHtml(
                  v,
                )}</td>
              </tr>`,
            )
            .join("")}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 28px;border-top:1px solid rgba(12,46,78,.1);">
        <p style="margin:0;font:400 12px/1.5 Arial,sans-serif;color:#566573;">This message was sent from the Jupiter Research Services website.</p>
      </td>
    </tr>
  </table>
</body></html>`;

  const text = [
    "Jupiter Research Services — Website Form Submission",
    `Form Type: ${typeLabel}`,
    sectionsText.join("\n"),
    "\nTechnical\n---------",
    ...techRows.map(([k, v]) => `${k}: ${v}`),
    "\nThis message was sent from the Jupiter Research Services website.",
  ].join("\n");

  return { subject, html, text };
}
