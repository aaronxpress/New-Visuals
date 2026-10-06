import big from "../assets/logo-white.svg?raw";
import small from "../assets/logo-small-white.svg?raw";

// Pull the drawing out of the Illustrator export and let it inherit the text colour.
const inner = (raw) =>
  raw.slice(raw.indexOf("<g>"), raw.lastIndexOf("</svg>")).replace(/\sclass="st0"/g, "");
const BIG = inner(big),
  SMALL = inner(small);

export const Logo = ({ className = "" }) => (
  <svg
    viewBox="0 0 841.9 327.6"
    className={className}
    fill="currentColor"
    role="img"
    aria-label="New Visuals"
    dangerouslySetInnerHTML={{ __html: BIG }}
  />
);
export const SmallLogo = ({ className = "" }) => (
  <svg
    viewBox="0 0 269.7 157.8"
    className={className}
    fill="currentColor"
    role="img"
    aria-label="nv"
    dangerouslySetInnerHTML={{ __html: SMALL }}
  />
);
