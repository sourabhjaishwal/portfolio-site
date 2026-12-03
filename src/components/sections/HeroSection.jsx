import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/portfolio.js";

function HeroSection() {
  return (
    <section className="hero section-wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> {profile.role} · {profile.location}</p>
        <h1 id="hero-title">
          I build reliable
          <br />
          <span>automation & software.</span>
        </h1>
        <p className="hero-summary">
          Enterprise automation, quality engineering, and infrastructure
          operations—with foundations in full-stack web development.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href={`mailto:${profile.email}?subject=Portfolio%20enquiry`}>
            Hire me <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <a className="text-link" href="#work">
            View selected work <ArrowDown aria-hidden="true" size={15} />
          </a>
        </div>
      </div>
      <div className="hero-note">
        <span className="hero-note-index">01 — 06</span>
        <p>{profile.summary}</p>
        <a href="#about">More about my background <ArrowDown aria-hidden="true" size={14} /></a>
      </div>
    </section>
  );
}

export default HeroSection;
