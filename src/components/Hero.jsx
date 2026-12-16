const SOCIALS = [
  { href: "https://github.com/hasnain-0707", label: "GitHub" },
  { href: "https://www.linkedin.com/in/rao-hasnain", label: "LinkedIn" },
  { href: "https://wa.me/923413500838", label: "WhatsApp" },
  { href: "mailto:hasnanrao50@gmail.com", label: "Email" },
];

const STACK = [
  "React", "Node.js", "Express.js", "MongoDB",
  "JavaScript", "REST APIs", "Responsive UI", "Git & GitHub",
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text reveal">
          <p className="availability">
            <span className="availability-dot" aria-hidden="true"></span>
            Available for freelance projects
          </p>
          <p className="eyebrow">Hello, I&rsquo;m</p>
          <h1>
            Hasnain <span className="grad-text">Tahir</span>
          </h1>
          <p className="hero-role">MERN Stack Developer</p>
          <p className="hero-intro">
            I build fast, responsive web applications with React, Node.js,
            Express.js and MongoDB — polished interfaces on the frontend,
            reliable APIs and databases on the backend.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#projects">
              View My Work <span aria-hidden="true">&rarr;</span>
            </a>
            <a className="btn btn-outline" href="#contact">
              Let&rsquo;s Talk
            </a>
          </div>
          <ul className="socials" aria-label="Social links">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener">
                  {social.label}
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-photo reveal">
          <div className="portrait-frame">
            <img
              src="/images/pick/hasnain.png"
              alt="Hasnain Tahir — MERN Stack Developer"
              width="559"
              height="683"
            />
            <p className="chip chip-react">React</p>
            <p className="chip chip-node">Node.js</p>
            <p className="chip chip-mongo">MongoDB</p>
          </div>
        </div>
      </div>
      <div className="stack-strip" aria-hidden="true">
        <div className="stack-track">
          {[...STACK, ...STACK].map((item, i) => (
            <span key={i}>
              {item} <i>&#10022;</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
