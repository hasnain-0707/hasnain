import { useState } from "react";

const CONTACT_ITEMS = [
  {
    title: "Email",
    href: "mailto:hasnanrao50@gmail.com",
    text: "hasnanrao50@gmail.com",
  },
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
  const [note, setNote] = useState("");

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  // Honest behaviour — opens the visitor's email app with the message
  // pre-filled. Nothing is fake-submitted.
  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      setNote("Please fill in all fields first.");
      return;
    }
    const subject = encodeURIComponent("Portfolio contact from " + name);
    const body = encodeURIComponent(
      message + "\n\n— " + name + " (" + email + ")"
    );
    window.location.href =
      "mailto:hasnanrao50@gmail.com?subject=" + subject + "&body=" + body;
    setNote(
      "Your email app should open with the message ready — just press Send there. " +
        "If it does not open, email me directly at hasnanrao50@gmail.com."
    );
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Get in touch</p>
          <h2>Contact Me</h2>
          <p className="section-sub">
            Have a project in mind? Message me on WhatsApp, email me, or use
            the form — it opens your email app with the message ready to send.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal">
            {CONTACT_ITEMS.map((item) => (
              <div className="contact-item" key={item.title}>
                <h3>{item.title}</h3>
                <p>
                  <a
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener" }
                      : {})}
                  >
                    {item.text}
                  </a>
                </p>
              </div>
            ))}
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <label htmlFor="cf-name">Your name</label>
            <input
              id="cf-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={update("name")}
            />
            <label htmlFor="cf-email">Your email</label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={update("email")}
            />
            <label htmlFor="cf-message">Message</label>
            <textarea
              id="cf-message"
              name="message"
              rows="5"
              required
              value={form.message}
              onChange={update("message")}
            />
            <button className="btn" type="submit">
              Send via Email
            </button>
            <p className="form-note" role="status">
              {note}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
