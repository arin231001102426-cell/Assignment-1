function Skills() {
  const skills = [
    "Python",
    "C",
    "Data Visualization",
    "sql",
    "Looker studios ",
    "BigQuery"
  ];

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      <div className="skills">
        {skills.map((skill) => (
          <div className="skill" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;