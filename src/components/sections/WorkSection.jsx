import ProjectCard from "../projects/ProjectCard.jsx";
import { workHighlights } from "../../data/portfolio.js";

function WorkSection() {
  return (
    <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
      <div className="section-title">
        <p className="eyebrow">03 / SELECTED WORK</p>
        <h2 id="work-title">Work shaped by <span>real-world needs.</span></h2>
        <p className="section-intro">
          Resume-backed examples across automation, validation, QA, and web development.
        </p>
      </div>
      <div className="project-grid">
        {workHighlights.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}

export default WorkSection;
