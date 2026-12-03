import { ArrowUpRight } from "lucide-react";
import SocialLink from "../shared/SocialLink.jsx";
import { profile, socialLinks } from "../../data/portfolio.js";

function ContactSection() {
  return (
    <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
      <p className="eyebrow">06 / CONTACT</p>
      <h2 id="contact-title">Let’s build something <span>useful.</span></h2>
      <p className="contact-intro">
        For freelance enquiries or conversations about automation, testing, and
        software delivery, get in touch.
      </p>
      <a className="button button-light" href={`mailto:${profile.email}?subject=Portfolio%20enquiry`}>
        Let’s work together <ArrowUpRight aria-hidden="true" size={16} />
      </a>
      <div className="contact-links" aria-label="Contact and social links">
        {socialLinks.map((link) => (
          <SocialLink key={link.kind} link={link} showLabel />
        ))}
      </div>
    </section>
  );
}

export default ContactSection;
