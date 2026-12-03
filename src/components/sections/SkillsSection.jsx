import { skillGroups } from "../../data/portfolio.js";

function SkillsSection() {
  return (
    <section className="skills-section section-wrap" id="skills" aria-labelledby="skills-title">
      <div className="section-title">
        <p className="eyebrow">02 / TECHNICAL SKILLS</p>
        <h2 id="skills-title">Tools I use to <span>get it done.</span></h2>
      </div>
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <article className="skill-group" key={group.label}>
            <h3>{group.label}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
