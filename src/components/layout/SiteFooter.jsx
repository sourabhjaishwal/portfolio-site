import { profile, socialLinks } from "../../data/portfolio.js";
import SocialLink from "../shared/SocialLink.jsx";

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#top">{profile.name}</a>
      <span>Built with React and Vite.</span>
      <div className="footer-links" aria-label="Social profiles">
        {socialLinks.map((link) => (
          <SocialLink key={link.kind} link={link} />
        ))}
      </div>
    </footer>
  );
}

export default SiteFooter;
