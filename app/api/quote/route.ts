import { facts } from "@/content/site";

/**
 * Quote requests from the § 6 form.
 *
 * Delivery is not configured: the client has not said where requests should go
 * (facts.formDelivery). Until then this refuses honestly instead of pretending
 * the message was sent.
 */
export async function POST(request: Request) {
  const data = await request.formData();
  const coverages = data.getAll("coverage");

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Not sent</title></head>
<body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1.25rem;line-height:1.6;color:#101214">
<h1 style="font-weight:500">This form is not connected yet.</h1>
<p>Nothing was sent. The site is in development and quote requests are not delivered anywhere yet.</p>
<p style="font-family:monospace;font-size:13px">Pending: ${escapeHtml(facts.formDelivery)}. Received ${coverages.length} ticked line(s).</p>
<p><a href="/#signatures">Back to the form</a></p>
</body></html>`;

  return new Response(html, {
    status: 503,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
