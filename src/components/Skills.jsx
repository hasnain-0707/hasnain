import SectionHead from "./SectionHead.jsx";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    note: "Interfaces users enjoy",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap", "Responsive Design"],
  },
  {
    title: "Backend",
    note: "Logic behind the scenes",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    note: "Data, stored safely",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools",
    note: "Everyday workflow",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHead
          num="04"
          label="My Toolkit"
          title="Skills & technologies"
          sub="The MERN stack at the core, with the tools I reach for every day to design, build and ship."
        />
        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-group reveal" key={group.title}>
              <div className="skill-head">
                <h3>{group.title}</h3>
                <p>{group.note}</p>
              </div>
              <ul className="tags tags-lg">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
