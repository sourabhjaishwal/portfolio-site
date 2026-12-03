import { experience } from "../../data/portfolio.js";

function ExperienceSection() {
  return (
    <section className="experience-section section-wrap" id="experience" aria-labelledby="experience-title">
      <div className="section-title">
        <p className="eyebrow">04 / EXPERIENCE</p>
        <h2 id="experience-title">Learning through <span>every role.</span></h2>
      </div>
      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-item" key={`${item.company}-${item.period}`}>
            <p className="experience-period">{item.period}</p>
            <div className="experience-content">
              <h3>{item.role}</h3>
              <p className="experience-company">{item.company}</p>
              <ul>
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
