const FOOTER_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <p className="brand">
          Hasnain Tahir<span>.</span>
        </p>
        <ul className="footer-links">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="footer-note">
          &copy; {new Date().getFullYear()} Hasnain Tahir — MERN Stack
          Developer
        </p>
      </div>
    </footer>
  );
}
