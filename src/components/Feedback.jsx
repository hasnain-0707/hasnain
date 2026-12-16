import { useEffect, useRef, useState } from "react";
import { EMAIL, sendEmail, mailtoFallback } from "../lib/email.js";
const CATEGORIES = ["Design", "Projects", "Skills", "Overall"];
const RATING_LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

function StarIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="30"
      height="30"
      aria-hidden="true"
      focusable="false"
      className={filled ? "star-filled" : "star-empty"}
    >
      <path
        d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47L2.6 9.45l6.5-.95L12 2.6z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Feedback() {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [category, setCategory] = useState("Overall");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const tabRef = useRef(null);
  const closeRef = useRef(null);
  const wasOpenRef = useRef(false);

  const close = () => setOpen(false);

  // Focus management, Escape to close, body scroll lock.
  // The backdrop carries .modal-backdrop so App's Lenis watcher
  // stops smooth scrolling while the panel is open, same as the
  // project modal, and resumes it on close.
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        if (tabRef.current) tabRef.current.focus();
        if (sent) {
          setSent(false);
          setSendError("");
          setRating(0);
          setHoverRating(0);
          setCategory("Overall");
          setForm({ name: "", email: "", message: "" });
          setErrors({});
        }
      }
      return undefined;
    }
    wasOpenRef.current = true;
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (closeRef.current) closeRef.current.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSendError("");
  };

  const onStarKeyDown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      setRating((r) => Math.min(5, (r || 0) + 1));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setRating((r) => Math.max(1, (r || 2) - 1));
    }
  };

  // Delivered straight to Hasnain's Gmail via FormSubmit (see
  // src/lib/email.js). If delivery fails, the visitor gets an
  // email-app fallback link so the feedback is never lost.
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    const nextErrors = {};
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "That email does not look complete — check it once.";
    if (!message) nextErrors.message = "Please write your feedback first.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSending(true);
    setSendError("");
    try {
      await sendEmail(
        {
          name: name || "Anonymous visitor",
          email: email || "Not provided",
          rating: rating
            ? rating + " / 5 (" + RATING_LABELS[rating] + ")"
            : "Not rated",
          category,
          message,
        },
        "Portfolio Feedback"
      );
      setSent(true);
    } catch (error) {
      setSendError(
        "Sorry, the feedback could not be sent just now. Please try again, or send it with your email app below."
      );
    } finally {
      setSending(false);
    }
  };

  const fallbackHref = mailtoFallback("Portfolio Feedback", [
    "Rating: " +
      (rating ? rating + " / 5 (" + RATING_LABELS[rating] + ")" : "Not rated"),
    "Category: " + category,
    "",
    form.message.trim(),
    "",
    "— " +
      (form.name.trim() || "Anonymous visitor") +
      (form.email.trim() ? " (" + form.email.trim() + ")" : ""),
  ]);

  const shownRating = hoverRating || rating;

  return (
    <>
      <button
        ref={tabRef}
        type="button"
        className="feedback-tab"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Open feedback panel"
        onClick={() => setOpen(true)}
      >
        <svg
          viewBox="0 0 24 24"
          width="17"
          height="17"
          aria-hidden="true"
          focusable="false"
          className="feedback-tab-icon"
        >
          <path
            d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.45l-5.8 3.05 1.1-6.47L2.6 9.45l6.5-.95L12 2.6z"
            fill="currentColor"
          />
        </svg>
        <span>Feedback</span>
      </button>

      {open && (
        <div
          className="modal-backdrop feedback-backdrop"
          onClick={close}
          role="presentation"
        >
          <div
            className="feedback-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="feedback-close"
              aria-label="Close feedback panel"
              onClick={close}
            >
              &times;
            </button>

            {sent ? (
              <div className="feedback-success">
                <span className="feedback-success-icon" aria-hidden="true">
                  ✓
                </span>
                <h2 id="feedback-title">Feedback sent — thank you!</h2>
                <p>
                  Your feedback has been sent to my Gmail. I read every
                  message and use it to make the portfolio better.
                </p>
                <p className="feedback-success-note">
                  Want to say more? Write to me directly at{" "}
                  <a href={"mailto:" + EMAIL}>{EMAIL}</a>.
                </p>
                <button type="button" className="btn" onClick={close}>
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="feedback-eyebrow">Your opinion matters</p>
                <h2 id="feedback-title">Share your feedback</h2>
                <p className="feedback-sub">
                  How does the portfolio look? Rate it and tell me what you
                  think — it helps me make it better.
                </p>

                <form
                  className="feedback-form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <span className="feedback-label" id="feedback-rating-label">
                    Your rating
                  </span>
                  <div
                    className="feedback-stars"
                    role="radiogroup"
                    aria-labelledby="feedback-rating-label"
                    onKeyDown={onStarKeyDown}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={value + (value === 1 ? " star" : " stars")}
                        className={`feedback-star${
                          shownRating >= value ? " active" : ""
                        }`}
                        onClick={() => setRating(value)}
                        onMouseEnter={() => setHoverRating(value)}
                        onFocus={() => setHoverRating(value)}
                        onBlur={() => setHoverRating(0)}
                      >
                        <StarIcon filled={shownRating >= value} />
                      </button>
                    ))}
                    <span className="feedback-rating-text" aria-live="polite">
                      {shownRating ? RATING_LABELS[shownRating] : "Tap a star"}
                    </span>
                  </div>

                  <span className="feedback-label" id="feedback-category-label">
                    Feedback about
                  </span>
                  <div
                    className="feedback-chips"
                    role="group"
                    aria-labelledby="feedback-category-label"
                  >
                    {CATEGORIES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={category === item}
                        className={`feedback-chip${
                          category === item ? " active" : ""
                        }`}
                        onClick={() => setCategory(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  <label htmlFor="fb-name">
                    Your name <span className="feedback-optional">(optional)</span>
                  </label>
                  <input
                    id="fb-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={update("name")}
                  />

                  <label htmlFor="fb-email">
                    Your email <span className="feedback-optional">(optional)</span>
                  </label>
                  <input
                    id="fb-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    value={form.email}
                    onChange={update("email")}
                  />
                  {errors.email && (
                    <p className="field-error feedback-error">{errors.email}</p>
                  )}

                  <label htmlFor="fb-message">Your feedback</label>
                  <textarea
                    id="fb-message"
                    name="message"
                    rows="4"
                    placeholder="What did you like? What should I improve?"
                    aria-invalid={Boolean(errors.message)}
                    value={form.message}
                    onChange={update("message")}
                  />
                  {errors.message && (
                    <p className="field-error feedback-error">
                      {errors.message}
                    </p>
                  )}

                  {sendError && (
                    <p className="field-error feedback-send-error" role="alert">
                      {sendError}{" "}
                      <a href={fallbackHref}>Send with your email app</a>
                    </p>
                  )}
                  <button
                    className="btn feedback-submit"
                    type="submit"
                    disabled={sending}
                    aria-busy={sending}
                  >
                    {sending ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Feedback <span aria-hidden="true">&rarr;</span>
                      </>
                    )}
                  </button>
                  <p className="feedback-note">
                    Your feedback goes straight to my Gmail inbox.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
