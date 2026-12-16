const SKILL_GROUPS = [
  {
    title: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Bootstrap",
      "Responsive Design",
    ],
  },
  { title: "Backend", skills: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Database", skills: ["MongoDB", "MySQL"] },
  { title: "Tools", skills: ["Git", "GitHub", "VS Code", "Postman"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">My toolkit</p>
          <h2>Skills</h2>
        </div>
        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-group reveal" key={group.title}>
              <h3>{group.title}</h3>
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
