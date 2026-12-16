import { useEffect, useRef, useState } from "react";
import SectionHead from "./SectionHead.jsx";
import BgWord from "./BgWord.jsx";

const PROJECTS = [
  {
    type: "Web Application",
    title: "Rana Mobile",
    image: "/images/projects/rana-mobile.svg",
    imageAlt: "Rana Mobile mobile shop web application cover artwork",
    description:
      "A web project for a mobile shop, built with JavaScript — product-focused pages with a clean, responsive layout.",
    features: [
      "Product-focused pages for a mobile phone shop",
      "Clean, responsive layout for mobile and desktop",
      "Simple navigation so visitors find products quickly",
      "Built with plain JavaScript, HTML and CSS",
    ],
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
    features: [
      "Service pages explaining the transport offering",
      "Responsive interface designed for everyday users",
      "Clear sections that are easy to scan on any screen",
      "Built with HTML, CSS and JavaScript",
    ],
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
    features: [
      "React components built with Vite",
      "Dark and light themes, saved between visits",
      "SEO metadata, sitemap and Google Search Console setup",
      "Splash screen, scroll animations and project detail views",
      "Deployed live on Vercel",
    ],
    tags: ["React", "SEO", "Vercel"],
    links: [
      { href: "https://hasnain-nine.vercel.app/", label: "Live Site" },
      { href: "https://github.com/hasnain-0707/hasnain", label: "GitHub" },
    ],
  },
];

const FILTERS = ["All", "Web Application", "Portfolio Website"];

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (closeRef.current) closeRef.current.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title + " details"}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          aria-label="Close project details"
          onClick={onClose}
        >
          &times;
        </button>
        <div className="modal-media">
          <img src={project.image} alt={project.imageAlt} width="800" height="450" />
        </div>
        <div className="modal-body">
          <p className="card-type">{project.type}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <h4 className="modal-features-title">What&rsquo;s inside</h4>
          <ul className="modal-features">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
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
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <section id="projects" className="section section-alt">
      <BgWord word="WORK" side="right" />
      <div className="container">
        <SectionHead
          num="02"
          label="Selected Work"
          title="Projects I have built"
          sub="Real projects from my GitHub — click any card to see the details, or open the code and explore how each one is put together."
        />
        <div className="filter-tabs reveal" role="tablist" aria-label="Filter projects">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={`filter-tab${filter === item ? " active" : ""}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="cards">
          {visible.map((project, index) => (
            <article
              className="card project-card reveal"
              key={project.title}
              style={{ "--d": `${index * 130}ms` }}
              onClick={() => setSelected(project)}
            >
              <div className="card-media">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width="800"
                  height="450"
                  loading="lazy"
                />
                <span className="card-index">
                  {String(PROJECTS.indexOf(project) + 1).padStart(2, "0")}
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
                  <button
                    type="button"
                    className="card-link card-details-btn"
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelected(project);
                    }}
                  >
                    View Details <span aria-hidden="true">&rarr;</span>
                  </button>
                  {project.links.map((link) => (
                    <a
                      className="card-link"
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener"
                      onClick={(event) => event.stopPropagation()}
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
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
