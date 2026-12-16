// Real email delivery for the feedback + contact forms.
//
// Forms are delivered through FormSubmit's AJAX endpoint, which
// forwards the submission to the inbox below — no backend and no
// API key needed. Note: the very first submission makes FormSubmit
// send a one-time "Activate Form" email to this inbox; delivery
// starts once that activation link is clicked.

export const EMAIL = "hasnanrao50@gmail.com";

const ENDPOINT = "https://formsubmit.co/ajax/" + EMAIL;

/**
 * Send a form payload to EMAIL via FormSubmit.
 * `fields` is a plain object of label -> value shown in the email;
 * `subject` becomes the email subject line.
 * Resolves true only when FormSubmit confirms success.
 */
export async function sendEmail(fields, subject) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ...fields,
      _subject: subject,
      _template: "table",
      _captcha: "false",
    }),
  });
  let data = null;
  try {
    data = await response.json();
  } catch (e) {
    data = null;
  }
  const ok =
    response.ok &&
    data &&
    (data.success === true || data.success === "true");
  if (!ok) {
    throw new Error(
      (data && data.message) || "Email service did not confirm delivery."
    );
  }
  return true;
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
