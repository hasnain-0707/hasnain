const SERVICES = [
  {
    num: "01",
    title: "Web Development",
    description:
      "Custom websites and web applications with HTML, CSS, JavaScript and React — fast loading and easy to use on every screen.",
  },
  {
    num: "02",
    title: "Backend & API Development",
    description:
      "Reliable server-side features with Node.js and Express.js, REST APIs and database integration with MongoDB or MySQL.",
  },
  {
    num: "03",
    title: "Responsive Design",
    description:
      "Interfaces that look and work beautifully on desktop, tablet and mobile, with consistent colours and clear typography.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">What I do</p>
          <h2>Services</h2>
        </div>
        <div className="cards">
          {SERVICES.map((service) => (
            <article className="card reveal" key={service.num}>
              <p className="card-num">{service.num}</p>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
