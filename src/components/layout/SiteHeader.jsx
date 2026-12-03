import { ArrowUpRight } from "lucide-react";
import Brand from "./Brand.jsx";
import { navigationItems } from "../../data/portfolio.js";

function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <Brand />
      <nav className="main-nav" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="#contact">
        Hire me <ArrowUpRight aria-hidden="true" size={16} />
      </a>
    </header>
  );
}

export default SiteHeader;
