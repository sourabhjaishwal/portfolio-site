import { BriefcaseBusiness, Code2, Mail } from "lucide-react";

const icons = {
  email: Mail,
  github: Code2,
  linkedin: BriefcaseBusiness,
};

function SocialLink({ link, showLabel = false }) {
  const Icon = icons[link.kind];

  return (
    <a
      className="social-link"
      href={link.href}
      aria-label={
        link.kind === "email" ? link.label : `${link.label} (opens in a new tab)`
      }
      target={link.kind === "email" ? undefined : "_blank"}
      rel={link.kind === "email" ? undefined : "noreferrer"}
    >
      <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
      {showLabel && <span>{link.label}</span>}
    </a>
  );
}

export default SocialLink;
