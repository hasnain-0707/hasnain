const FOOTER_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const SOCIALS = [
  { href: "https://github.com/hasnain-0707", label: "GitHub" },
  { href: "https://www.linkedin.com/in/rao-hasnain", label: "LinkedIn" },
  { href: "https://wa.me/923413500838", label: "WhatsApp" },
  { href: "mailto:hasnanrao50@gmail.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand reveal">
            <p className="brand">
              <span className="brand-mark" aria-hidden="true">HT</span>
              <span className="brand-name">
                Hasnain Tahir<span>.</span>
              </span>
            </p>
            <p className="footer-tagline">
              MERN Stack Developer building fast, responsive web
              applications with React, Node.js, Express.js and MongoDB.
            </p>
          </div>
          <nav className="footer-col reveal" style={{ "--d": "110ms" }} aria-label="Footer navigation">
            <h3>Explore</h3>
            <ul className="footer-links">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-col reveal" style={{ "--d": "220ms" }}>
            <h3>Connect</h3>
            <ul className="footer-links">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <a className="back-to-top reveal" style={{ "--d": "330ms" }} href="#home" aria-label="Back to top">
            <span aria-hidden="true">&uarr;</span>
            Back to top
          </a>
        </div>
        <p className="footer-giant" data-footer-giant aria-hidden="true">
          HASNAIN TAHIR
        </p>
        <div className="footer-bottom reveal">
          <p>
            &copy; {new Date().getFullYear()} Hasnain Tahir. All rights
            reserved.
          </p>
          <p>Built with React &amp; Vite · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
