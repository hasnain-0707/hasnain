const PROJECTS = [
  {
    type: "Web Application",
    title: "Rana Mobile",
    image: "/images/projects/rana-mobile.svg",
    imageAlt: "Rana Mobile mobile shop web application cover artwork",
    description:
      "A web project for a mobile shop, built with JavaScript — product-focused pages with a clean, responsive layout.",
    tags: ["JavaScript", "HTML", "CSS"],
    links: [
      {
        href: "https://github.com/hasnain-0707/Rana-Mobile",
        label: "View on GitHub →",
      },
    ],
  },
  {
    type: "Web Application",
    title: "Online Transport Service",
    image: "/images/projects/online-transport.svg",
    imageAlt:
      "Online Transport Service website cover artwork with a bus and route",
    description:
      "An online transport service website with service pages and a responsive interface designed for everyday users.",
    tags: ["HTML", "CSS", "JavaScript"],
    links: [
      {
        href: "https://github.com/hasnain-0707/online-transport-service",
        label: "View on GitHub →",
      },
    ],
  },
  {
    type: "Portfolio Website",
    title: "Personal Portfolio",
    image: "/images/projects/portfolio.svg",
    imageAlt: "Personal Portfolio website cover artwork in a browser window",
    description:
      "This portfolio website — responsive design, SEO setup and Google Search Console indexing, deployed live on Vercel.",
    tags: ["React", "SEO", "Vercel"],
    links: [
      { href: "https://hasnain-nine.vercel.app/", label: "Live Site →" },
      { href: "https://github.com/hasnain-0707/hasnain", label: "GitHub →" },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Selected work</p>
          <h2>Projects</h2>
          <p className="section-sub">
            Real projects from my GitHub — open any card to see the code.
          </p>
        </div>
        <div className="cards">
          {PROJECTS.map((project) => (
            <article className="card reveal" key={project.title}>
              <img
                className="card-img"
                src={project.image}
                alt={project.imageAlt}
                width="800"
                height="450"
                loading="lazy"
              />
              <p className="card-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {project.links.length === 1 ? (
                <a
                  className="card-link"
                  href={project.links[0].href}
                  target="_blank"
                  rel="noopener"
                >
                  {project.links[0].label}
                </a>
              ) : (
                <div className="card-links">
                  {project.links.map((link) => (
                    <a
                      className="card-link"
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
