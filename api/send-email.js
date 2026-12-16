// Server-side email delivery for the feedback + contact forms.
//
// The browser posts here (same origin, no CORS), and this Vercel
// serverless function forwards the submission to FormSubmit's AJAX
// endpoint with the site's own Referer/Origin. Doing it server-side
// avoids the browser fetch hanging on FormSubmit, and the timeout
// below guarantees a response either way.
//
// Note: the very first submission makes FormSubmit send a one-time
// "Activate Form" email to the inbox; delivery starts once that
// activation link is clicked. That state is reported back as
// { success: true, activation: true } so visitors are not shown a
// confusing error while activation is pending.

// Recipient is fixed on the server — never taken from the client.
const EMAIL = "hasnanrao50@gmail.com";
const SITE = "https://hasnain-nine.vercel.app/";
const ENDPOINT = "https://formsubmit.co/ajax/" + EMAIL;
const TIMEOUT_MS = 12000;

const MAX_FIELDS = 10;
const MAX_VALUE_LENGTH = 5000;
const MAX_SUBJECT_LENGTH = 200;

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

function parseBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body) {
    try {
      return JSON.parse(req.body);
    } catch (e) {
      return null;
    }
  }
  return null;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return sendJson(res, 405, { success: false, message: "Method not allowed." });
  }

  const body = parseBody(req);
  const fields = body && body.fields;
  const subject = body && body.subject;

  if (!fields || typeof fields !== "object" || Array.isArray(fields)) {
    return sendJson(res, 400, { success: false, message: "Missing form fields." });
  }
  if (typeof subject !== "string" || !subject.trim() || subject.length > MAX_SUBJECT_LENGTH) {
    return sendJson(res, 400, { success: false, message: "Invalid subject." });
  }

  const entries = Object.entries(fields);
  if (!entries.length || entries.length > MAX_FIELDS) {
    return sendJson(res, 400, { success: false, message: "Invalid form fields." });
  }
  const clean = {};
  for (const [key, value] of entries) {
    if (typeof value !== "string" || value.length > MAX_VALUE_LENGTH || key.startsWith("_")) {
      return sendJson(res, 400, { success: false, message: "Invalid form field." });
    }
    clean[key] = value;
  }
  if (!clean.message || !clean.message.trim()) {
    return sendJson(res, 400, { success: false, message: "Message is required." });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let response;
  let data = null;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Referer: SITE,
        Origin: "https://hasnain-nine.vercel.app",
      },
      body: JSON.stringify({
        ...clean,
        _subject: subject.trim(),
        _template: "table",
        _captcha: "false",
        _url: SITE,
      }),
      signal: controller.signal,
    });
    try {
      data = await response.json();
    } catch (e) {
      data = null;
    }
  } catch (error) {
    const timedOut = error && error.name === "AbortError";
    return sendJson(res, 502, {
      success: false,
      message: timedOut
        ? "Email service timed out. Please try again."
        : "Email service could not be reached. Please try again.",
    });
  } finally {
    clearTimeout(timer);
  }

  const message = (data && data.message) || "";
  const confirmed =
    response.ok && data && (data.success === true || data.success === "true");

  if (confirmed) {
    return sendJson(res, 200, { success: true, activation: false, message });
  }
  // First-ever submission: FormSubmit emails an activation link to the
  // inbox instead of delivering. Treat as accepted so the visitor sees
  // the normal thank-you state; delivery begins after activation.
  if (/activat/i.test(message)) {
    return sendJson(res, 200, { success: true, activation: true, message });
  }
  return sendJson(res, 502, {
    success: false,
    message: message || "Email service did not confirm delivery.",
  });
}
