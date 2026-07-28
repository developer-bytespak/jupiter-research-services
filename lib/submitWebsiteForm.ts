// Frontend helper: POST a website form payload to the server API route, which
// sends the email via SMTP. Throws a readable error if the request fails so the
// form can show its fallback (call / email) message instead of a false success.

export type WebsiteFormPayload = Record<string, unknown> & { formType: string };

export async function submitWebsiteForm(
  payload: WebsiteFormPayload,
): Promise<void> {
  let res: Response;
  try {
    res = await fetch("/api/forms/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // Network error / offline.
    throw new Error("network_error");
  }

  let body: { ok?: boolean; error?: string } = {};
  try {
    body = await res.json();
  } catch {
    // Non-JSON response — treat as failure unless status was ok.
  }

  if (!res.ok || body.ok !== true) {
    throw new Error(body.error || `request_failed_${res.status}`);
  }
}
