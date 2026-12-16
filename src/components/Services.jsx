import SectionHead from "./SectionHead.jsx";
import BgWord from "./BgWord.jsx";

const ICONS = {
  code: (
    <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" />
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </>
  ),
  devices: (
    <>
      <rect x="2" y="5" width="14" height="11" rx="2" />
      <rect x="17" y="9" width="5" height="10" rx="1.5" />
      <path d="M6 20h7" />
    </>
  ),
};

const SERVICES = [
  {
    num: "01",
    icon: "code",
    title: "Web Development",
    description:
      "Custom websites and web applications with HTML, CSS, JavaScript and React — fast loading and easy to use on every screen.",
    points: ["React single-page apps", "Clean, semantic markup", "Performance-first builds"],
  },
  {
    num: "02",
    icon: "server",
    title: "Backend & API Development",
    description:
      "Reliable server-side features with Node.js and Express.js, REST APIs and database integration with MongoDB or MySQL.",
    points: ["REST API design", "MongoDB & MySQL", "Secure data handling"],
  },
  {
    num: "03",
    icon: "devices",
    title: "Responsive Design",
    description:
      "Interfaces that look and work beautifully on desktop, tablet and mobile, with consistent colours and clear typography.",
    points: ["Mobile-first layouts", "Dark & light themes", "Accessible interfaces"],
  },
];

const PROCESS = [
  { step: "Understand", text: "Listen to the idea, goals and users first — before writing any code." },
  { step: "Design", text: "Plan the layout, colours and flow so the interface feels clear." },
  { step: "Build", text: "Develop clean, responsive code with React, Node.js and databases." },
  { step: "Deploy", text: "Test, polish and publish live — then improve from real feedback." },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <BgWord word="SERVICES" />
      <div className="container">
        <SectionHead
          num="03"
          label="What I Do"
          title="Services"
          sub="From the first sketch to a deployed product — here is how I can help bring your idea online."
        />
        <div className="cards">
          {SERVICES.map((service, i) => (
            <article className="card service-card reveal" key={service.num} style={{ "--d": `${i * 130}ms` }}>
              <div className="service-top">
                <span className="service-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="26"
                    height="26"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {ICONS[service.icon]}
                  </svg>
                </span>
                <span className="card-num">{service.num}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-points">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="process">
          <h3 className="journey-title reveal">
            How I <span className="grad-text">work</span>
          </h3>
          <ol className="process-grid">
            {PROCESS.map((item, index) => (
              <li key={item.step} className="process-step reveal" style={{ "--d": `${index * 140}ms` }}>
                <span className="process-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong>{item.step}</strong>
                <span>{item.text}</span>
                {index < PROCESS.length - 1 && (
                  <span className="process-arrow" aria-hidden="true">&rarr;</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
