const SOCIALS = [
  { href: "https://github.com/hasnain-0707", label: "GitHub" },
  { href: "https://www.linkedin.com/in/rao-hasnain", label: "LinkedIn" },
  { href: "https://wa.me/923413500838", label: "WhatsApp" },
  { href: "mailto:hasnanrao50@gmail.com", label: "Email" },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text reveal">
          <p className="eyebrow">Hello, I am</p>
          <h1>Hasnain Tahir</h1>
          <p className="hero-role">MERN Stack Developer</p>
          <p className="hero-intro">
            I build fast, responsive web applications with React, Node.js,
            Express.js and MongoDB — clean interfaces on the frontend,
            reliable APIs and databases on the backend.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#projects">
              View Projects
            </a>
            <a className="btn btn-outline" href="#contact">
              Contact Me
            </a>
          </div>
          <ul className="socials" aria-label="Social links">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-photo reveal">
          <img
            src="/images/pick/hasnain.png"
            alt="Hasnain Tahir — MERN Stack Developer"
            width="559"
            height="683"
          />
          <p className="hero-badge">React &middot; Node.js &middot; MongoDB</p>
        </div>
      </div>
    </section>
  );
}
