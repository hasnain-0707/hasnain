import SectionHead from "./SectionHead.jsx";
import BgWord from "./BgWord.jsx";

/* Simple hand-drawn brand marks — no external icons or hotlinks. */
function SkillIcon({ name, color }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: color,
    strokeWidth: 3,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
  };

  switch (name) {
    case "React":
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="3.2" fill={color} stroke="none" />
          <ellipse cx="24" cy="24" rx="19" ry="7.5" />
          <ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(120 24 24)" />
        </svg>
      );
    case "Node.js":
      return (
        <svg {...common}>
          <path d="M24 5 40 14v20L24 43 8 34V14Z" />
          <path d="M17 31V18l14 13V18" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg {...common}>
          <path d="M27 5c7 6 10 13 8 21-2 8-8 13-15 15 1-8 3-15 7-22" fill={color} fillOpacity="0.18" />
          <path d="M27 7C24 18 21 29 17 42" />
          <path d="M17 42c-2 1-4 1-6 0" />
        </svg>
      );
    case "Express.js":
      return (
        <svg {...common}>
          <path d="M10 14h20M10 24h14M10 34h20" />
          <path d="m31 17 8 14M39 17l-8 14" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="34" height="34" rx="7" fill={color} fillOpacity="0.16" />
          <path d="M20 18v13a5 5 0 0 1-8 4M33 18v13a5 5 0 0 1-8 4" />
        </svg>
      );
    case "HTML5":
      return (
        <svg {...common}>
          <path d="M10 6h28l-3 33-11 4-11-4Z" fill={color} fillOpacity="0.14" />
          <path d="M17 16h14M18 24h12l-1 9-5 2-5-2-.5-5" />
        </svg>
      );
    case "CSS3":
      return (
        <svg {...common}>
          <path d="M10 6h28l-3 33-11 4-11-4Z" fill={color} fillOpacity="0.14" />
          <path d="M31 16H17l1 8h12l-1 9-5 2-5-2-.5-4" />
        </svg>
      );
    case "Bootstrap":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="34" height="34" rx="9" fill={color} fillOpacity="0.16" />
          <path d="M18 15h8a6 6 0 0 1 0 12h-8ZM18 27h10a6 6 0 0 1 0 12H18V15" transform="translate(0 -3)" />
        </svg>
      );
    case "Responsive Design":
      return (
        <svg {...common}>
          <rect x="6" y="11" width="27" height="20" rx="3" />
          <path d="M14 39h11M19.5 31v8" />
          <rect x="31" y="20" width="11" height="20" rx="3" fill={color} fillOpacity="0.16" />
        </svg>
      );
    case "REST APIs":
      return (
        <svg {...common}>
          <path d="m17 15-8 9 8 9M31 15l8 9-8 9M27 11l-6 26" />
        </svg>
      );
    case "MySQL":
      return (
        <svg {...common}>
          <ellipse cx="24" cy="12" rx="14" ry="6" fill={color} fillOpacity="0.14" />
          <path d="M10 12v22c0 3.3 6.3 6 14 6s14-2.7 14-6V12M10 24c0 3.3 6.3 6 14 6s14-2.7 14-6" />
        </svg>
      );
    case "Git":
      return (
        <svg {...common}>
          <path d="M24 6 42 24 24 42 6 24Z" fill={color} fillOpacity="0.12" />
          <circle cx="18" cy="18" r="3" fill={color} stroke="none" />
          <circle cx="30" cy="30" r="3" fill={color} stroke="none" />
          <path d="M18 21v6a6 6 0 0 0 6 6h3" />
        </svg>
      );
    case "GitHub":
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="17" fill={color} fillOpacity="0.12" />
          <path d="M17 36c2-1 3-3 3-6M31 36c-2-1-3-3-3-6M17 20c-1-4 1-7 4-8 2 2 4 2 6 0 3 1 5 4 4 8 1 5-2 9-7 9s-8-4-7-9Z" />
        </svg>
      );
    case "VS Code":
      return (
        <svg {...common}>
          <path d="M32 7 17 20l-6-5-5 3v12l5 3 6-5 15 13 8-4V11Z" fill={color} fillOpacity="0.14" />
          <path d="m17 20 15 10M17 28l15-10" />
        </svg>
      );
    case "Postman":
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="17" fill={color} fillOpacity="0.14" />
          <path d="M15 29c6-8 13-12 20-13-3 7-8 13-15 17l-2-6-3 2Z" />
          <path d="m20 33 3-6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="16" />
        </svg>
      );
  }
}

const CORE_STACK = [
  { letter: "M", name: "MongoDB", role: "Database", desc: "Flexible document data for real apps", color: "#47a248" },
  { letter: "E", name: "Express.js", role: "Backend framework", desc: "Fast APIs and server routing", color: "#9fb0c9" },
  { letter: "R", name: "React", role: "Frontend library", desc: "Component-based user interfaces", color: "#22d3ee" },
  { letter: "N", name: "Node.js", role: "Runtime", desc: "JavaScript on the server", color: "#68a063" },
];

const SKILL_GROUPS = [
  {
    title: "Frontend",
    note: "Interfaces users enjoy",
    skills: [
      { name: "HTML5", desc: "Semantic page structure", color: "#e34f26" },
      { name: "CSS3", desc: "Modern layouts & styling", color: "#1572b6" },
      { name: "JavaScript", desc: "Interactive web behaviour", color: "#d9a400" },
      { name: "React", desc: "Reusable UI components", color: "#0899b8" },
      { name: "Bootstrap", desc: "Rapid responsive UI", color: "#7952b3" },
      { name: "Responsive Design", desc: "Mobile-first on every screen", color: "#0d9488" },
    ],
  },
  {
    title: "Backend",
    note: "Logic behind the scenes",
    skills: [
      { name: "Node.js", desc: "Server-side JavaScript", color: "#4c9141" },
      { name: "Express.js", desc: "APIs, routes & middleware", color: "#7d8aa0" },
      { name: "REST APIs", desc: "Clean client–server data flow", color: "#0284c7" },
    ],
  },
  {
    title: "Database",
    note: "Data, stored safely",
    skills: [
      { name: "MongoDB", desc: "Document database for MERN apps", color: "#3f9142" },
      { name: "MySQL", desc: "Relational tables & queries", color: "#00758f" },
    ],
  },
  {
    title: "Tools & Deployment",
    note: "Everyday workflow",
    skills: [
      { name: "Git", desc: "Version control & history", color: "#f05033" },
      { name: "GitHub", desc: "Code hosting & collaboration", color: "#8b98ad" },
      { name: "VS Code", desc: "Daily development editor", color: "#007acc" },
      { name: "Postman", desc: "Testing APIs before shipping", color: "#ff6c37" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <BgWord word="SKILLS" side="right" />
      <div className="container">
        <SectionHead
          num="04"
          label="My Toolkit"
          title="Skills & technologies"
          sub="The MERN stack at the core, with the tools I reach for every day to design, build and ship."
        />

        <div className="core-stack reveal reveal-zoom" aria-label="Core MERN stack">
          <div className="core-stack-head">
            <p className="core-stack-label">Core stack</p>
            <h3>
              MERN, end to end<span className="grad-text">.</span>
            </h3>
            <p>One language — JavaScript — from the database to the browser.</p>
          </div>
          <div className="core-grid">
            {CORE_STACK.map((skill, i) => (
              <article
                className="core-tile reveal"
                key={skill.name}
                style={{ "--brand": skill.color, "--d": `${150 + i * 120}ms` }}
              >
                <span className="core-letter" aria-hidden="true">{skill.letter}</span>
                <span className="skill-icon skill-icon-lg">
                  <SkillIcon name={skill.name} color={skill.color} />
                </span>
                <h4>{skill.name}</h4>
                <p className="core-role">{skill.role}</p>
                <p className="core-desc">{skill.desc}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, gi) => (
            <div className="skill-group reveal" key={group.title} style={{ "--d": `${(gi % 2) * 130}ms` }}>
              <div className="skill-head">
                <h3>{group.title}</h3>
                <p>{group.note}</p>
              </div>
              <ul className="skill-tiles">
                {group.skills.map((skill, si) => (
                  <li
                    className="skill-tile reveal reveal-wave"
                    key={skill.name}
                    style={{
                      "--brand": skill.color,
                      "--d": `${100 + (si + gi) * 85}ms`,
                    }}
                  >
                    <span className="skill-icon">
                      <SkillIcon name={skill.name} color={skill.color} />
                    </span>
                    <span className="skill-tile-text">
                      <strong>{skill.name}</strong>
                      <small>{skill.desc}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
