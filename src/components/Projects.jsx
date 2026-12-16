import SectionHead from "./SectionHead.jsx";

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
      { href: "https://github.com/hasnain-0707/Rana-Mobile", label: "View on GitHub" },
    ],
  },
  {
    type: "Web Application",
    title: "Online Transport Service",
    image: "/images/projects/online-transport.svg",
    imageAlt: "Online Transport Service website cover artwork with a bus and route",
    description:
      "An online transport service website with service pages and a responsive interface designed for everyday users.",
    tags: ["HTML", "CSS", "JavaScript"],
    links: [
      {
        href: "https://github.com/hasnain-0707/online-transport-service",
        label: "View on GitHub",
      },
    ],
  },
  {
    type: "Portfolio Website",
    title: "Personal Portfolio",
    image: "/images/projects/portfolio.svg",
    imageAlt: "Personal Portfolio website cover artwork in a browser window",
    description:
      "This portfolio website — React with Vite, responsive design, SEO setup and Google Search Console indexing, deployed live on Vercel.",
    tags: ["React", "SEO", "Vercel"],
    links: [
      { href: "https://hasnain-nine.vercel.app/", label: "Live Site" },
      { href: "https://github.com/hasnain-0707/hasnain", label: "GitHub" },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <SectionHead
          num="02"
          label="Selected Work"
          title="Projects I have built"
          sub="Real projects from my GitHub — open any card to explore the code and see how each one is put together."
        />
        <div className="cards">
          {PROJECTS.map((project, index) => (
            <article className="card project-card reveal" key={project.title}>
              <div className="card-media">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width="800"
                  height="450"
                  loading="lazy"
                />
                <span className="card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="card-body">
                <p className="card-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="card-links">
                  {project.links.map((link) => (
                    <a
                      className="card-link"
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener"
                    >
                      {link.label} <span aria-hidden="true">&#8599;</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
