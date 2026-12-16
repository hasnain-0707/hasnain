// Real email delivery for the feedback + contact forms.
//
// The browser posts to this site's own /api/send-email serverless
// function, which forwards the submission to FormSubmit server-side
// (see api/send-email.js). A client-side timeout guarantees the
// "Sending..." state can never hang forever — on timeout or failure
// the forms show an error plus an email-app fallback link.

export const EMAIL = "hasnanrao50@gmail.com";

const ENDPOINT = "/api/send-email";
const TIMEOUT_MS = 15000;

/**
 * Send a form payload via /api/send-email.
 * `fields` is a plain object of label -> value shown in the email;
 * `subject` becomes the email subject line.
 * Resolves with the API response ({ success, activation, message })
 * only when delivery is confirmed (or activation is pending);
 * throws on timeout/failure so callers can show the fallback.
 */
export async function sendEmail(fields, subject) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ fields, subject }),
      signal: controller.signal,
    });
  } catch (error) {
    if (error && error.name === "AbortError") {
      throw new Error("Sending timed out. Please try again.");
    }
    throw new Error("Could not reach the email service. Please try again.");
  } finally {
    clearTimeout(timer);
  }
  let data = null;
  try {
    data = await response.json();
  } catch (e) {
    data = null;
  }
  if (!response.ok || !data || data.success !== true) {
    throw new Error(
      (data && data.message) || "Email service did not confirm delivery."
    );
  }
  return data;
}

/** Fallback: a mailto link with the same content pre-filled. */
export function mailtoFallback(subject, bodyLines) {
  return (
    "mailto:" +
    EMAIL +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(bodyLines.join("\n"))
  );
}
