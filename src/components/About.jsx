import SectionHead from "./SectionHead.jsx";
import BgWord from "./BgWord.jsx";

const FACTS = [
  { label: "Role", value: "MERN Stack Developer" },
  { label: "Location", value: "Pakistan" },
  { label: "Core Stack", value: "React · Node.js · Express.js · MongoDB" },
  { label: "Focus", value: "Responsive web apps & REST APIs" },
];

const JOURNEY = [
  { step: "Web Foundations", text: "HTML & CSS — structure, layout and styling" },
  { step: "JavaScript", text: "Making pages interactive and dynamic" },
  { step: "React", text: "Component-based interfaces with Vite" },
  { step: "Backend", text: "Node.js & Express.js REST APIs" },
  { step: "Database", text: "MongoDB & MySQL data modelling" },
  { step: "Projects & Deployment", text: "GitHub projects, live on Vercel" },
];

const HIGHLIGHTS = [
  { title: "Frontend", text: "Responsive, mobile-first interfaces with React" },
  { title: "Backend", text: "Node.js & Express.js REST APIs" },
  { title: "Database", text: "MongoDB & MySQL data modelling" },
  { title: "Workflow", text: "Git & GitHub, clean structured code" },
];

const SCRUB_TEXT =
  "I am a MERN Stack Developer building responsive and reliable web applications. I create polished interfaces with HTML, CSS, JavaScript and React, then connect them to Node.js, Express.js, REST APIs and databases.";

/* Only numbers that are true on this very page: 3 projects shown,
   15 technologies listed in Skills, 4 core MERN technologies. */
const STATS = [
  { value: 3, label: "Projects Built" },
  { value: 15, label: "Technologies I Use" },
  { value: 4, label: "Core MERN Technologies" },
];

export default function About() {
  const scrubWords = SCRUB_TEXT.split(" ");
  return (
    <section id="about" className="section">
      <BgWord word="ABOUT" />
      <div className="container">
        <SectionHead
          num="01"
          label="About"
          title="Turning ideas into working web products"
        />
        <div className="about-grid">
          <div className="about-photo reveal reveal-left">
            <div className="portrait-frame portrait-frame-sm">
              <img
                src="/images/pick/hasnain.png"
                alt="Hasnain Tahir portrait"
                width="559"
                height="683"
                loading="lazy"
              />
            </div>
          </div>
          <div className="about-text reveal reveal-right">
            <h3>
              A developer who cares about the{" "}
              <span className="grad-text">details</span>
            </h3>
            <p
              className="scrub-text"
              data-scrub
              aria-label={SCRUB_TEXT}
              style={{ "--wn": scrubWords.length }}
            >
              {scrubWords.map((word, i) => (
                <span
                  key={i}
                  className="scrub-word"
                  aria-hidden="true"
                  style={{ "--wi": i }}
                >
                  {word}{" "}
                </span>
              ))}
            </p>
            <p>
              My focus is clean code, practical user experiences and complete
              solutions — from the first screen a visitor sees to the database
              behind it.
            </p>
            <dl className="facts">
              {FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="highlights">
              {HIGHLIGHTS.map((item, i) => (
                <li key={item.title} className="reveal reveal-zoom" style={{ "--d": `${i * 110}ms` }}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <a className="btn" href="#contact">
              Let&rsquo;s Work Together <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
        <ul className="stats-strip reveal reveal-zoom" aria-label="Portfolio numbers">
          {STATS.map((stat) => (
            <li key={stat.label}>
              <strong className="stat-num" data-count={stat.value}>
                {stat.value}
              </strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
        <div className="journey">
          <h3 className="journey-title reveal">
            My learning <span className="grad-text">journey</span>
          </h3>
          <ol className="timeline">
            {JOURNEY.map((item, index) => (
              <li
                key={item.step}
                className="timeline-item reveal"
                style={{ "--d": `${index * 130}ms` }}
              >
                <span className="timeline-dot" aria-hidden="true">
                  {index + 1}
                </span>
                <strong>{item.step}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
