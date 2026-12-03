import { profile } from "../../data/portfolio.js";

function Brand() {
  return (
    <a className="brand" href="#top" aria-label={`${profile.name}, home`}>
      <span className="brand-mark" aria-hidden="true">{profile.initials}</span>
      <span>{profile.name}</span>
    </a>
  );
}

export default Brand;
