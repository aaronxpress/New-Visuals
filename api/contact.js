// POST /api/contact: handles the inquiry form. Runs as a Vercel serverless function in
// production and through vite.config.js on localhost. Uses Brevo (brevo.com) to:
//   1. email the inquiry to the studio (reply goes straight to the sender),
//   2. send the sender a confirmation email (a Brevo template the client can edit),
//   3. save the sender as a contact in Brevo (optionally in an "inquiries" list),
//   4. if they opted in, start Brevo's double opt-in for the newsletter list.
// Configuration lives in environment variables: see .env.example.

const BREVO = "https://api.brevo.com/v3";
const env = (key, fallback = "") => process.env[key] || fallback;

const clean = (value, max = 500) =>
  String(value ?? "")
    .trim()
    .slice(0, max);

const escapeHtml = (text) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

async function brevo(path, body) {
  const res = await fetch(`${BREVO}${path}`, {
    method: "POST",
    headers: {
      "api-key": env("BREVO_API_KEY"),
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Brevo ${path} ${res.status}: ${await res.text()}`);
  return res.status === 204 ? null : res.json().catch(() => null);
}

// Simple, on-brand email layout (inline styles, as email clients require).
function layout(title, rows, intro = "") {
  const cells = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 0;border-top:1px solid #e6e1d8;color:#6b645a;font-size:12px;width:140px;vertical-align:top">${label}</td>
          <td style="padding:10px 0;border-top:1px solid #e6e1d8;color:#1c1a17;font-size:14px;white-space:pre-wrap">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#f8f7f3;font-family:Helvetica,Arial,sans-serif">
    <div style="max-width:560px;margin:0 auto;padding:40px 24px">
      <p style="margin:0;color:#723636;font-size:11px;letter-spacing:.2em;text-transform:uppercase">New Visuals</p>
      <h1 style="margin:12px 0 0;color:#1c1a17;font-size:28px;font-weight:500;letter-spacing:-.02em">${escapeHtml(title)}</h1>
      ${intro ? `<p style="margin:16px 0 0;color:#1c1a17;font-size:15px;line-height:1.6">${intro}</p>` : ""}
      <table style="width:100%;margin-top:28px;border-collapse:collapse">${cells}</table>
    </div></body></html>`;
}

// Service names as shown in the Dutch confirmation email.
const SERVICE_NL = { Weddings: "Huwelijk", Family: "Familie", Business: "Zakelijk" };

const numberEnv = (key) => {
  const n = Number(env(key));
  return Number.isInteger(n) && n > 0 ? n : null;
};

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  let body = req.body ?? {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body || "{}");
    } catch {
      return res.status(400).json({ error: "Invalid request" });
    }
  }

  // Honeypot: real visitors never see or fill the "company" field.
  if (body.company) return res.status(200).json({ ok: true });

  const data = {
    first: clean(body.first, 80),
    last: clean(body.last, 80),
    email: clean(body.email, 200).toLowerCase(),
    phone: clean(body.phone, 40),
    service: clean(body.service, 40),
    date: clean(body.date, 120),
    location: clean(body.location, 160),
    heard: clean(body.heard, 80),
    message: clean(body.message, 5000),
    newsletter: body.newsletter === true,
    lang: body.lang === "en" ? "en" : "nl",
  };

  if (!data.first || !/^\S+@\S+\.\S+$/.test(data.email) || !data.message) {
    return res.status(400).json({ error: "Please fill in your name, email and message." });
  }
  if (!env("BREVO_API_KEY") || !env("MAIL_TO") || !env("MAIL_FROM")) {
    console.error("Contact form: BREVO_API_KEY, MAIL_TO or MAIL_FROM is not set.");
    return res.status(500).json({ error: "The form isn't set up yet." });
  }

  const name = [data.first, data.last].filter(Boolean).join(" ");
  const sender = { email: env("MAIL_FROM"), name: env("MAIL_FROM_NAME", "New Visuals") };
  const rows = [
    ["Name", name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Service", data.service],
    ["Date or period", data.date],
    ["Location", data.location],
    ["Found us via", data.heard],
    ["Language", data.lang === "en" ? "English" : "Dutch"],
    ["Newsletter", data.newsletter ? "Yes, opted in (double opt-in email sent)" : "No"],
    ["Message", data.message],
  ];

  // 1. The inquiry itself: if this fails, the visitor is told to email directly.
  try {
    await brevo("/smtp/email", {
      sender,
      to: [{ email: env("MAIL_TO") }],
      replyTo: { email: data.email, name },
      subject: `New inquiry: ${[data.service, data.date, name].filter(Boolean).join(" – ")}`,
      htmlContent: layout("New inquiry", rows),
      textContent: rows
        .filter(([, v]) => v)
        .map(([l, v]) => `${l}: ${v}`)
        .join("\n"),
      tags: ["website-inquiry"],
    });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "Your message couldn't be sent." });
  }

  // 2–4. Nice to have: failures are logged but don't fail the request.
  const inquiryList = numberEnv("BREVO_INQUIRY_LIST_ID");
  const newsletterList = numberEnv("BREVO_NEWSLETTER_LIST_ID");
  const doiTemplate = numberEnv("BREVO_DOI_TEMPLATE_ID");
  const confirmTemplate = numberEnv("BREVO_CONFIRM_TEMPLATE_ID");
  const attributes = { FIRSTNAME: data.first, LASTNAME: data.last };

  const tasks = [
    brevo("/smtp/email", {
      to: [{ email: data.email, name }],
      replyTo: { email: env("MAIL_TO"), name: sender.name },
      tags: ["website-confirmation"],
      ...(confirmTemplate && data.lang === "nl"
        ? // Dutch visitors: the client edits this email in Brevo → Templates; we fill in the details.
          {
            templateId: confirmTemplate,
            params: {
              FIRSTNAME: data.first,
              LASTNAME: data.last,
              SERVICE: SERVICE_NL[data.service] || data.service,
              DATE: data.date,
              MESSAGE: data.message,
            },
          }
        : // English visitors (or no template set): built-in English email.
          {
            sender,
            subject: "Thanks for your message",
            htmlContent: layout(
              `Thank you, ${data.first}.`,
              [
                ["Service", data.service],
                ["Date or period", data.date],
                ["Your message", data.message],
              ],
              "We've received your message and will get back to you within two working days. Here's a copy of what you sent.",
            ),
          }),
    }),
    brevo("/contacts", {
      email: data.email,
      attributes,
      ...(inquiryList && { listIds: [inquiryList] }),
      updateEnabled: true,
    }),
  ];

  if (data.newsletter && newsletterList && doiTemplate) {
    tasks.push(
      brevo("/contacts/doubleOptinConfirmation", {
        email: data.email,
        attributes,
        includeListIds: [newsletterList],
        templateId: doiTemplate,
        redirectionUrl: `${env("SITE_URL", "https://newvisualsfotografie.be")}/newsletter-confirmed`,
      }),
    );
  } else if (data.newsletter) {
    console.warn(
      "Newsletter opt-in received, but BREVO_NEWSLETTER_LIST_ID or BREVO_DOI_TEMPLATE_ID is not set.",
    );
  }

  for (const result of await Promise.allSettled(tasks)) {
    if (result.status === "rejected") console.error(result.reason);
  }

  return res.status(200).json({ ok: true });
}
