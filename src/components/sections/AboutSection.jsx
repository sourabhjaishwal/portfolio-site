import { profileFacts } from "../../data/portfolio.js";

function AboutSection() {
  return (
    <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
      <div className="section-title">
        <p className="eyebrow">01 / ABOUT</p>
        <h2 id="about-title">A practical engineer, <span>curious by nature.</span></h2>
      </div>
      <div className="about-grid">
        <p className="about-lead">
          I’m Sourabh, an automation engineer with experience across software
          quality, enterprise workflows, and infrastructure operations.
        </p>
        <div className="about-copy">
          <p>
            I build reusable automation with Ansible, Python, and PowerShell,
            then validate it across real environments. My QA background helps
            me think carefully about reliability, test coverage, and the people
            who depend on the result.
          </p>
          <p>
            Earlier full-stack development training introduced me to responsive
            interfaces, REST API integrations, and PostgreSQL. I also use
            Microsoft Copilot to assist development work while reviewing and
            validating the resulting code.
          </p>
        </div>
      </div>
      <dl className="profile-facts">
        {profileFacts.map((fact) => (
          <div className="profile-fact" key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default AboutSection;
