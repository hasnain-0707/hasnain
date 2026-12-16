const HIGHLIGHTS = [
  { title: "Frontend", text: "Responsive, mobile-first interfaces" },
  { title: "Backend", text: "Node.js & Express.js REST APIs" },
  { title: "Database", text: "MongoDB & MySQL data modelling" },
  { title: "Workflow", text: "Git & GitHub, clean structured code" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Get to know me</p>
          <h2>About Me</h2>
        </div>
        <div className="about-grid">
          <div className="about-photo reveal">
            <img
              src="/images/pick/hasnain.png"
              alt="Hasnain Tahir portrait"
              width="559"
              height="683"
              loading="lazy"
            />
          </div>
          <div className="about-text reveal">
            <h3>MERN Stack Developer</h3>
            <p>
              I am a MERN Stack Developer building responsive and reliable web
              applications. I create polished interfaces with HTML, CSS,
              JavaScript and React, then connect them to Node.js, Express.js,
              REST APIs and databases.
            </p>
            <p>
              My focus is clean code, practical user experiences and complete
              solutions — from the first screen a visitor sees to the database
              behind it.
            </p>
            <ul className="highlights">
              {HIGHLIGHTS.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <a className="btn" href="#contact">
              Let&rsquo;s Work Together
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
