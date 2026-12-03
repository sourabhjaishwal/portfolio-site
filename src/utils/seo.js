import { experience, profile, skillGroups } from "../data/portfolio.js";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }

  element.setAttribute("content", content);
}

export function initializeSeo() {
  const siteBase = import.meta.env.VITE_SITE_URL || window.location.origin;
  const canonicalUrl = new URL(import.meta.env.BASE_URL, siteBase).href;
  const pageTitle = `${profile.name} — ${profile.role}`;

  document.title = pageTitle;
  setMeta("name", "description", profile.description);
  setMeta("property", "og:type", "website");
  setMeta("property", "og:title", pageTitle);
  setMeta("property", "og:description", profile.description);
  setMeta("property", "og:url", canonicalUrl);
  setMeta("name", "twitter:card", "summary");
  setMeta("name", "twitter:title", pageTitle);
  setMeta("name", "twitter:description", profile.description);

  let canonicalLink = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    document.head.append(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;

  const sameAs = [profile.linkedin, profile.github].filter(Boolean);
  const knownTechnologies = [...new Set(skillGroups.flatMap((group) => group.skills))];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${canonicalUrl}#person`,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.description,
        email: profile.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: experience[0].company,
        },
        knowsAbout: knownTechnologies,
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${canonicalUrl}#website`,
        name: `${profile.name} — Portfolio`,
        url: canonicalUrl,
        inLanguage: "en",
        publisher: { "@id": `${canonicalUrl}#person` },
      },
    ],
  };

  let structuredData = document.getElementById("structured-data");
  if (!structuredData) {
    structuredData = document.createElement("script");
    structuredData.id = "structured-data";
    structuredData.type = "application/ld+json";
    document.head.append(structuredData);
  }
  structuredData.textContent = JSON.stringify(schema);
}
