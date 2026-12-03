import { ArrowUpRight } from "lucide-react";
import { profile, services } from "../../data/portfolio.js";

function ServicesSection() {
  return (
    <section className="services-section section-wrap" id="services" aria-labelledby="services-title">
      <div className="section-title">
        <p className="eyebrow">05 / SERVICE AREAS</p>
        <h2 id="services-title">Ways I can <span>contribute.</span></h2>
        <p className="section-intro">
          Potential project areas based on my documented experience.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service, index) => (
          <article className="service-card" key={service.title}>
            <span className="service-number">0{index + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
      <a className="text-link services-cta" href={`mailto:${profile.email}?subject=Project%20enquiry`}>
        Discuss a project <ArrowUpRight aria-hidden="true" size={16} />
      </a>
    </section>
  );
}

export default ServicesSection;
