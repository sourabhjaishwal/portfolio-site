import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import AboutSection from "./components/sections/AboutSection.jsx";
import ContactSection from "./components/sections/ContactSection.jsx";
import ExperienceSection from "./components/sections/ExperienceSection.jsx";
import HeroSection from "./components/sections/HeroSection.jsx";
import ServicesSection from "./components/sections/ServicesSection.jsx";
import SkillsSection from "./components/sections/SkillsSection.jsx";
import WorkSection from "./components/sections/WorkSection.jsx";

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <WorkSection />
        <ExperienceSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
