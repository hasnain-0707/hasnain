import { useState } from "react";
import SectionHead from "./SectionHead.jsx";
import BgWord from "./BgWord.jsx";

const EMAIL = "hasnanrao50@gmail.com";

const CONTACT_ITEMS = [
  {
    title: "Phone / WhatsApp",
    href: "tel:+923413500838",
    text: "+92 341 3500838",
  },
  {
    title: "GitHub",
    href: "https://github.com/hasnain-0707",
    text: "github.com/hasnain-0707",
    external: true,
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/rao-hasnain",
    text: "linkedin.com/in/rao-hasnain",
    external: true,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSent(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch (e) {
      const area = document.createElement("textarea");
      area.value = EMAIL;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  // Honest behaviour — opens the visitor's email app with the message
  // pre-filled. Nothing is fake-submitted.
  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    const nextErrors = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) nextErrors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "That email does not look complete — check it once.";
    if (!message) nextErrors.message = "Please write a short message.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setNote("");
      setSent(false);
      return;
    }
    const subject = encodeURIComponent("Portfolio contact from " + name);
    const body = encodeURIComponent(
      message + "\n\n— " + name + " (" + email + ")"
    );
    window.location.href =
      "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
    setSent(true);
    setNote(
      "Your email app should open with the message ready — just press Send there. " +
        "If it does not open, copy my email on the left and write to me directly."
    );
  };

  return (
    <section id="contact" className="section">
      <BgWord word="CONTACT" />
      <div className="container">
        <SectionHead
          num="05"
          label="Get In Touch"
          title="Let&rsquo;s build something great"
          sub="Have a project in mind, a question, or an opportunity? Message me on WhatsApp, send an email, or use the form — it opens your email app with the message ready to send."
        />
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item contact-email reveal reveal-left">
              <h3>Email</h3>
              <p>
                <a href={"mailto:" + EMAIL}>{EMAIL}</a>
              </p>
              <button
                type="button"
                className={`copy-btn${copied ? " copied" : ""}`}
                onClick={copyEmail}
                aria-live="polite"
              >
                {copied ? "✓ Copied" : "Copy email"}
              </button>
            </div>
            {CONTACT_ITEMS.map((item, i) => (
              <a className="contact-item reveal reveal-left" style={{ "--d": `${(i + 1) * 110}ms` }} key={item.title} href={item.href} {...(item.external ? { target: "_blank", rel: "noopener" } : {})}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="contact-arrow" aria-hidden="true">&#8599;</span>
              </a>
            ))}
          </div>
          <form className="contact-form reveal reveal-right" onSubmit={handleSubmit} noValidate>
            <label htmlFor="cf-name">Your name</label>
            <input
              id="cf-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={Boolean(errors.name)}
              value={form.name}
              onChange={update("name")}
            />
            {errors.name && <p className="field-error">{errors.name}</p>}
            <label htmlFor="cf-email">Your email</label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              value={form.email}
              onChange={update("email")}
            />
            {errors.email && <p className="field-error">{errors.email}</p>}
            <label htmlFor="cf-message">Message</label>
            <textarea
              id="cf-message"
              name="message"
              rows="5"
              placeholder="Tell me about your project..."
              aria-invalid={Boolean(errors.message)}
              value={form.message}
              onChange={update("message")}
            />
            {errors.message && <p className="field-error">{errors.message}</p>}
            <button className="btn" type="submit">
              Send Message <span aria-hidden="true">&rarr;</span>
            </button>
            <p
              className={`form-note${sent ? " form-note-success" : ""}`}
              role="status"
            >
              {sent && <strong>✓ Ready to send. </strong>}
              {note}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
